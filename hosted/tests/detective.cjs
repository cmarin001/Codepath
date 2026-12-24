// Plays every case of the SQL investigation on the real database engine.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const dir=[__dirname+'/../dist/',__dirname+'/../public/'].find(d=>fs.existsSync(d+'detective-db.js')),load=f=>import(pathToFileURL(path.join(dir,f)).href)
;(async()=>{
const [{cases},{start,compare},{translate},{PGlite}]=await Promise.all(['detective-cases.js','detective-db.js','detective-oracle.js','pglite.js'].map(load))
const both=(s,at)=>{const p=s.split('|');assert(p.length===2&&p.every(x=>x.trim()),at+': '+s)}
const text=(s,at)=>/^[A-ZÁ-Ú][\wáéíóúñ]*(?: [A-Z]\w+)?$/.test(s)||both(s,at)
assert.equal(new Set(cases.map(c=>c.id)).size,cases.length)
for(const c of cases){
 for(const k of ['title','where','learn','gain'])both(c[k],c.id+'.'+k)
 for(const [who,line] of [...c.intro,...c.finale]){both(line,c.id);if(who&&who!=='pet')text(who,c.id)}
 assert.equal(c.clues.length,3);for(const x of c.clues){both(x[1],c.id);both(x[2],c.id)}
 both(c.accuse.ask,c.id);assert.equal(c.accuse.options.filter(o=>!o[1]).length,1,c.id+' has one true answer')
 for(const [name,why] of c.accuse.options){text(name,c.id);if(why)both(why,c.id)}
 for(const s of c.steps){both(s.ask,c.id);both(s.found,c.id);assert.equal(s.hints.length,2,c.id)}
}
assert.equal(compare([[1,'a']],[['a','1.0','extra']]),'');assert.equal(compare([[1],[2]],[[2],[1]]),'');assert.equal(compare([[1],[2]],[[2],[1]],true),'order');assert.equal(compare([[1]],[[1],[2]]),'more');assert.equal(compare([[1,1]],[[1,2]]),'values')
// ---- the engine
// Node loads this bundle happily with imports that no browser can resolve.
assert(!/\bimport ?(?:"|(?:\w+|\* ?as \w+|\{[^}]*\}) ?from ?")(?!\.)/.test(fs.readFileSync(dir+'pglite.js','utf8')),'pglite.js has an import a browser cannot load')
const {scene,spots}=await import(pathToFileURL(dir+'detective-scenes.js'))
for(const c of cases){assert(scene(c.scene),c.id+' has a scene');for(const x of c.clues)assert(spots[x[0]],x[0]+' has a place')}
const db=await start(PGlite,async f=>new Response(fs.readFileSync(dir+f)))
let steps=0
for(const c of cases){
 await db.open(c)
 for(const s of c.steps){
  const sql=s.answer||s.show,at=c.id+': '+s.ask.slice(0,50);steps++
  if(s.starter){const r=await db.run(s.starter);assert(await db.check(s,s.starter,r.notices||[]),at+' is solved by its starter');await db.open(c);for(const p of c.steps.slice(0,c.steps.indexOf(s)))await db.run(p.answer||p.show)}
  else if(s.probe)assert(await db.check(s,'select 1',[]),at+' is solved by nothing')
  const r=await db.run(sql);assert(!r.error,at+' '+r.error)
  assert.equal(await db.check(s,sql,r.notices),'',at)
  if(s.answer){
   // Copying what the screen shows must not count.
   const t=r.tables.at(-1),quote=v=>v===null?'null':"'"+String(v).replaceAll("'","''")+"'"
   const fake=t.rows.map(row=>'select '+row.map(quote).join(', ')+(c.dialect==='oracle'?' from dual':'')).join(' union all ')
   if(!s.ordered)assert.equal(await db.check(s,fake),'luck',at+' accepts a constant')
   assert.equal(await db.check(s,'delete from x'),'select')
  }
 }
}
// ---- a learner may break things: nothing leaks into the next query
await db.open(cases[0])
assert.match((await db.run('selec name from staff')).error,/syntax/)
assert.equal((await db.run('begin; delete from notes; select * from missing')).error.includes('missing'),true)
assert.equal((await db.run('select count(*) from notes')).tables[0].rows[0][0],6)
assert.equal((await db.run('begin; delete from staff')).changed,6)
assert.equal((await db.run('select count(*) from staff')).tables[0].rows[0][0],0)
await db.open(cases[0]);assert.equal((await db.run('select count(*) from staff')).tables[0].rows[0][0],6)
assert.deepEqual((await db.tables()).map(r=>r[0]),['door_log','notes','staff'])
// ---- Oracle syntax
await db.open(cases[6])
const say=async sql=>{const r=await db.run(sql);assert(!r.error,sql+'\n'+r.error+'\n'+translate(sql).join('\n'));return r}
assert.deepEqual((await say("declare\n n number := 2; -- it's a comment\nbegin\n if n > 1 then dbms_output.put_line('big; / '||n); elsif n = 1 then null; end if;\n for i in 1..2 loop dbms_output.put_line(i); end loop;\nend;\n/\nselect nvl(null, 'x') from dual;")).notices,['big; / 2','1','2'])
await say("create or replace package tools as\n function twice(p in number) return number;\n procedure note(p varchar2);\nend;\n/\ncreate or replace package body tools as\n function twice(p in number) return number is begin if p is null then return 0; end if; return case when p > 0 then p * 2 else 0 end; end twice;\n procedure note(p varchar2) is begin insert into history values (twice(4), p); end;\nend tools;\n/\nbegin tools.note('it''s'); end;\n/")
assert.deepEqual((await say("select file_id, what from history")).tables[0].rows.map(r=>r.map(String)),[['8',"it's"]])
await say("create or replace trigger t1 before insert or update on files for each row when (new.id > 100)\ndeclare n number;\nbegin\n select count(*) into n from files;\n if inserting then :new.name := upper(:new.name); end if;\nend;\n/\ninsert into files values (101, 'low', 'open');")
assert.equal((await say('select name from files where id = 101')).tables[0].rows[0][0],'LOW')
assert.match((await db.run('drop package public')).error,/oracle:package/)
// Generate every level on each run. Set CODEPATH_ALL_LEVELS=1 for the full database playthrough.
const {level,levelId,total,size,volumes}=await load('detective-levels.js')
assert.equal(total,1500)
assert.equal(volumes.length*size,total)
for(const n of [0,-1,1501,1.5,NaN,'1'])assert.equal(level(n),undefined)
const signatures=new Set(),owners=new Set()
let played=0
for(let n=1;n<=total;n++){
 const c=level(n),where=c.id
 assert.equal(c.id,levelId(n))
 assert(!owners.has(c.gain),where);owners.add(c.gain)
 for(const [,line] of [...c.intro,...c.finale])both(line,where)
 assert.equal(c.steps.length,4);assert.equal(c.clues.length,3);assert.equal(c.accuse.options.length,4)
 assert.equal(new Set(c.clues.map(([spot])=>spot)).size,3)
 for(const [spot,name,detail] of c.clues){assert(spots[spot]);both(name,where);both(detail,where)}
 const alibis=c.steps.slice(1).map(s=>s.found.split(' was at')[0])
 assert.equal(new Set(alibis).size,3)
 for(const [name,why] of c.accuse.options)assert.equal(Boolean(why),alibis.includes(name),where)
 assert.equal(c.accuse.options.filter(o=>!o[1]).length,1)
 for(const s of c.steps){both(s.ask,where);both(s.found,where);assert(s.twist);assert.equal(s.hints.length,2)}
 const signature=c.steps.map(s=>s.answer).join(';')
 assert(!signatures.has(signature),where);signatures.add(signature)
 if(process.env.CODEPATH_ALL_LEVELS!=='1'&&![0,1,2,99].includes((n-1)%size))continue
 assert.deepEqual(level(n),c)
 await db.open(c)
 if(n===1){
  assert.equal((await db.run('delete from roster')).error,'queryOnly')
  assert((await db.run('with stolen as (delete from roster returning *) select * from stolen')).error)
  assert((await db.run('select 1; select 2')).error)
 }
 if(n===1201){
  assert.equal((await db.run('delete from logs; commit')).error,'noCommit');assert.equal((await db.run('/* a */ rollback')).error,'noCommit')
  const kept=await db.run('savepoint a; delete from logs; rollback to savepoint a; select count(*) from logs');assert(Number(kept.tables[0].rows[0][0])>30)
  assert(!(await db.run('delete from logs')).error);assert(Number((await db.run('select count(*) from logs')).tables[0].rows[0][0])>30,'each try starts again')
 }
 for(const [i,s] of c.steps.entries()){
  const msg=where+' '+s.answer
  const result=await db.run(s.answer,s)
  assert(!result.error,msg+' '+result.error)
  // Orders: what they leave behind counts, and a different order does not.
  if('sees' in s){
   both(s.hints[0].includes('|')?s.hints[0]:'a|b',msg);assert.equal(await db.check(s,s.answer),'',msg)
   assert(await db.check(s,'select 1'),msg+' is solved by nothing');if(s.starter)assert(await db.check(s,s.starter),msg+' is solved by its starter')
   if(s.sees&&!s.then)assert(result.tables.at(-1).after,msg)
   for(const [from,to] of [[/ and (?:units|minute_no|note|not) [^;]*$/,''],[/gate = \d+/,'gate > 0'],[/ not null/,''],[/ primary key/,''],[/(token|sector|minute_no|badge)\)$/,'ticket)'],[/ default .*/,''],[/^(create (?:unique )?index \w+) on (\w+).*/,'$1 on $2 (ticket)'],[/>= 0|1440|< 1000/,'< 7'],[/^grant (\w+)/,'grant all'],[/sum/,'max'],[/desc/,'asc'],[/current of c/,'gate > 0']])if(from.test(s.answer)&&s.answer.replace(from,to)!==s.answer)assert(await db.check(s,s.answer.replace(from,to)),msg+' accepts '+s.answer.replace(from,to))
   continue
  }
  const rows=result.tables[0].rows
  assert(rows.length>0,msg)
  if(i===0)assert.deepEqual(rows.map(([badge,name])=>name+' #'+badge).sort(),c.accuse.options.map(([name])=>name).sort(),msg)
  else{
   const [name,id]=alibis[i-1].split(' #'),badge=Number(id)
   const proof=rows.length===1?rows:rows.filter(row=>row.includes('review'))
   assert.equal(proof.length,1,msg)
   const row=proof[0]
   if(row.includes(name))assert(c.accuse.options.some(([label])=>label===name+' #'+badge))
   else if(s.answer.startsWith('select ticket ')){
    const lookup=await db.run('select badge from logs where ticket='+row[0])
    assert.deepEqual(lookup.tables[0].rows,[[badge]],msg)
   }else assert(row.includes(badge),msg+' expected '+badge+' in '+JSON.stringify(row))
  }
  assert.equal(await db.check(s,s.answer),'',msg)
  const literal=rows.map(row=>'select '+row.map(v=>"'"+String(v).replaceAll("'","''")+"'").join(',')+(c.dialect==='oracle'?' from dual':'')).join(' union all ')
  assert.equal(await db.check(s,literal),'luck',msg+' accepts a copied result')
 }
 played++
}
console.log(signatures.size+' unique investigations, '+played+' played on PostgreSQL.')
console.log(cases.length+' cases and '+steps+' steps solved on the real engine.')
process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})
