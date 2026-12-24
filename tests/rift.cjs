// Checks The Fractured Timeline without its machine: words, answers and boards of every level. range/play.mjs plays the laboratories.
const assert=require('node:assert/strict'),fs=require('node:fs'),{pathToFileURL}=require('node:url')
const dir=[__dirname+'/../dist/',__dirname+'/../public/'].find(d=>fs.existsSync(d+'rift-worlds.js')),load=f=>import(pathToFileURL(dir+f).href)
;(async()=>{
const C=await load('rift-check.js'),W=await load('rift-worlds.js'),{image}=await load('range.js'),all=n=>Array.from({length:n},(_,i)=>i)
const both=(t,at)=>{const p=String(t).split('|');assert(p.length===2&&p.every(x=>x.trim())&&!/undefined|NaN/.test(t),at+': two languages in “'+t+'”')}
const count={},plans=[];let total=0
for(const w of Object.keys(W.files)){
 const list=await W.load(w),titles=new Set();assert.equal(list.length,100)
 for(const l of list){
  const at=l.id,d=l.data;total++;count[l.kind]=(count[l.kind]||0)+1
  for(const t of [l.title,l.story,l.learn,d.why,...d.ask,...d.c||[]])both(t,at);assert(!titles.has(l.title),at+' repeats a title');titles.add(l.title)
  if(l.kind==='lab'){
   assert(d.tools.length&&d.set&&d.sol&&d.c.length===2,at);for(const [t] of d.do)both(t,at)
   const known=d.do.map(([,c])=>typeof c==='string'?'42':c[0]),out=d.do.map((_,i)=>i+' 0 42').join('\n')
   assert(C.lab(l,known,out).pass,at+' accepts its answers');assert(!C.lab(l,known.map(()=>''),'').pass,at+' refuses silence')
  }else if(l.kind==='sort'){d.cards.forEach(([t,b])=>{both(t,at);assert(d.bins[b],at)});const ok=d.cards.map(c=>c[1]);assert(C.sort(l,ok).pass,at);ok[0]=(ok[0]+1)%d.bins.length;assert(!C.sort(l,ok).pass,at)}
  else if(l.kind==='pick'){assert(d.need.length&&[...d.need,...d.ok||[]].every(i=>d.lines[i]!==undefined),at);assert(C.pick(d,d.need).pass,at);assert(!C.pick(d,all(d.lines.length)).pass,at+' refuses marking everything');assert(!C.pick(d,d.need.slice(1)).pass,at)}
  else if(l.kind==='order'){const n=d.items.length,s=C.shuffle(n,l.n);assert.deepEqual([...s].sort((a,b)=>a-b),all(n));assert(C.order(l,all(n)).pass&&!C.order(l,s).pass,at+' starts out of order')}
  else if(l.kind==='plan'){const n=d.controls.length,good=all(1<<n).filter(m=>C.plan(l,all(n).filter(i=>m>>i&1)).pass);assert(good.length&&!good.includes(0)&&!good.includes((1<<n)-1),at+' has a plan, and neither nothing nor everything is one');plans.push(good.length)}
  else if(l.kind==='map'){assert(d.stages.length,at);for(const s of d.stages)if(s.need){assert(C.map(s,s.need).pass&&!C.map(s,[]).pass,at)}else assert(C.map(s,s.cards.map(c=>c[1][0])).pass,at)}
  else assert.fail(at+' kind '+l.kind)
 }
}
const parts=fs.readdirSync(dir).filter(n=>/^range-state-\d+\.bin$/.test(n)),bytes=[...parts,'range-cpu.bin'].reduce((n,f)=>n+fs.statSync(dir+f).size,0)
assert.equal(parts.length,image.parts);assert.equal(bytes,image.bytes,'range.js describes the picture that ships')
assert(plans.some(n=>n>1),'some plans have several right answers')
console.log(total+' levels of 2000 checked: '+JSON.stringify(count)+'; right plans per board '+plans.join(' ')+'.')
})().catch(e=>{console.error(e);process.exit(1)})
