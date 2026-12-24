// The case database: PostgreSQL inside a worker, so a query that never ends can be stopped without freezing the page.
import {translate,prelude} from './detective-oracle.js'

const unpack=async(response,type)=>new Response(response.body.pipeThrough(new DecompressionStream('gzip')),{headers:{'Content-Type':type}})
export async function start(PGlite,fetchFile){
 const [engine,init,files]=await Promise.all(['engine','init','files'].map(n=>fetchFile('pglite-'+n+'.bin')))
 const [pgliteWasmModule,initdbWasmModule,fsBundle]=await Promise.all([
  unpack(engine,'application/wasm').then(r=>r.arrayBuffer()).then(b=>WebAssembly.compile(b)),
  unpack(init,'application/wasm').then(r=>r.arrayBuffer()).then(b=>WebAssembly.compile(b)),
  unpack(files,'application/octet-stream').then(r=>r.blob())])
 const text=x=>x
 // Dates stay as PostgreSQL writes them, so the visitor's time zone never moves a clue.
 return caseDb(await PGlite.create({pgliteWasmModule,initdbWasmModule,fsBundle,parsers:{1082:text,1114:text,1184:text}}))
}

const plain=v=>v===null||v===undefined?'∅':typeof v==='object'?JSON.stringify(v):/^-?\d+(\.\d+)?$/.test(String(v))?String(Number(v)):String(v)
// Every expected value must be in the row. Extra columns and other column names are fine.
const holds=(want,got)=>{const left=got.map(plain);return want.every(v=>{const i=left.indexOf(plain(v));if(i<0)return false;left.splice(i,1);return true})}
export function compare(want,got,ordered){
 if(got.length!==want.length)return got.length>want.length?'more':'fewer'
 if(ordered)return want.every((w,i)=>holds(w,got[i]))?'':want.every(w=>got.some(g=>holds(w,g)))?'order':'values'
 const left=[...got]
 return want.every(w=>{const i=left.findIndex(g=>holds(w,g));if(i<0)return false;left.splice(i,1);return true})?'':'values'
}

// The words of an order without comments, texts or the inside of a block.
const bare=(sql,blocks)=>sql.replace(blocks?/'(?:[^']|'')*'|--[^\n]*|\/\*[\s\S]*?\*\//g:/'(?:[^']|'')*'|--[^\n]*|\/\*[\s\S]*?\*\/|\$(\w*)\$[\s\S]*?\$\1\$/g,' ')
// Orders that would close the transaction that protects the evidence.
const leaves=sql=>bare(sql).split(';').some(s=>/^\s*(?:commit|end|abort|begin|start|prepare|rollback(?!\s+(?:work\s+|transaction\s+)?to\b))\b/i.test(s))
export function caseDb(pg){
 let oracle=false,night=false,write=false,notices=[]
 const option={rowMode:'array',onNotice:n=>{if(n.severity==='NOTICE'&&!/does not exist, skipping|drop cascades/.test(n.message))notices.push(n.message)}}
 const raw=sql=>pg.exec(sql,option)
 const lines=sql=>oracle?translate(sql):[sql]
 const uncomment=sql=>sql.replace(/^(?:\s|--[^\n]*\n|\/\*[\s\S]*?\*\/)+/,'')
 const isQuery=sql=>/^(?:select|with)\b/i.test(uncomment(sql))
 async function exec(sql){const all=[];for(const s of lines(sql))all.push(...await raw(s));return all}
 const rows=async sql=>(await exec(sql)).at(-1).rows
 // Whatever the learner left open is closed first. A failed transaction is rolled back by the same word.
 const settle=()=>raw('commit')
 async function safely(work){await settle();await raw('begin');try{return await work()}finally{await raw('rollback')}}
 return {
  async open(c){
   await settle();oracle=c.dialect==='oracle';night=!!c.level;write=!!c.write
   const {rows:old}=(await raw("select nspname from pg_namespace where nspname !~ '^pg_' and nspname <> 'information_schema'"))[0]
   for(const [n] of old)await raw('drop schema "'+n.replaceAll('"','""')+'" cascade')
   await raw('create schema public');await raw('set search_path to public')
   if(oracle)for(const s of prelude)await raw(s)
   await exec(c.seed)
  },
  async run(sql,step){
   notices=[]
   try{
    let all
    if(write){
     if(leaves(sql))return {error:'noCommit'}
     await raw('begin')
     try{
      all=await exec(sql)
      // What the order left behind. If it left nothing to look at, the check says so.
      if(step?.sees&&!step.then)try{const t=(await raw(step.sees)).at(-1);t.after=true;all.push(t)}catch{}
     }finally{await raw('rollback')}
    }else if(night){
     // Night cases only ask for a result. Keep the original evidence intact on retries.
     const queries=lines(sql)
     if(queries.length!==1||!isQuery(queries[0]))return {error:'queryOnly'}
     await raw('begin read only')
     try{all=[await pg.query(queries[0],[],option)]}finally{await raw('rollback')}
    }else all=await exec(sql)
    return {tables:all.filter(r=>r.fields.length).map(r=>({fields:r.fields.map(f=>f.name),rows:r.rows.slice(0,200),total:r.rows.length,after:r.after})),changed:all.reduce((n,r)=>n+(r.fields.length?0:r.affectedRows||0),0),notices:notices.slice(0,200)}
   }
   catch(e){return {error:String(e.message),hint:e.hint||''}}
   finally{await settle()}
  },
  // Returns '' when the step is solved, or a word that says what is missing.
  async check(step,sql,printed=[]){
   if(step.must&&!new RegExp(step.must,'i').test(bare(sql,true)))return 'tool'
   if(write&&'sees' in step){
    if(leaves(sql))return 'change'
    const left=(order,twist)=>safely(async()=>{
     if(twist)await exec(twist)
     const said=(await exec(order)).filter(r=>r.fields.length).at(-1)?.rows
     if(step.then)await exec(step.then)
     return JSON.stringify(step.sees?await rows(step.sees):said)
    })
    try{
     if(await left(sql)!==await left(step.answer))return 'change'
     return await left(sql,step.twist)===await left(step.answer,step.twist)?'':'luck'
    }catch{return 'change'}
   }
   if(step.prints)return compare(step.prints.map(x=>[x]),printed.map(x=>[x]),true)
   if(step.probe){
    for(const p of step.probe){
     const bad=await safely(async()=>{
      try{
       for(const s of p.first||[])await exec(s)
       return compare(p.want,await rows(p.sql))
      }catch{return p.fails?'':'missing'}
     })
     // A probe that must fail and did not is a guard that does not guard.
     if(p.fails?!await safely(async()=>{try{for(const s of p.first)await exec(s);return false}catch{return true}}):bad)return p.say||bad
    }
    return ''
   }
   if(!isQuery(sql))return 'select'
   const once=async()=>compare(await rows(step.answer),await rows(uncomment(sql)),step.ordered)
   try{
    const first=await safely(once)
    if(first)return first
    // The same question on a slightly different file. A lucky constant fails here.
    return step.twist&&await safely(async()=>{await exec(step.twist);return once()})?'luck':''
   }catch{return 'values'}
  },
  async tables(){
   return (await raw("select c.table_name, string_agg(c.column_name||' '||c.udt_name, ', ' order by c.ordinal_position) from information_schema.columns c where c.table_schema='public' and c.table_name not in ('dual') group by 1 order by 1"))[0].rows
  }
 }
}

if(typeof WorkerGlobalScope!=='undefined'){
 const ready=import('./pglite.js').then(({PGlite})=>start(PGlite,async name=>{const r=await fetch(new URL(name,import.meta.url));if(!r.ok)throw Error(name+' '+r.status);return r}))
 ready.then(()=>postMessage({ready:true}),e=>postMessage({broken:String(e.message)}))
 onmessage=async({data:{id,call,args}})=>{try{postMessage({id,value:await (await ready)[call](...args)})}catch(e){postMessage({id,error:String(e.message)})}}
}
