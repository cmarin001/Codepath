// Checks The Fractured Timeline without its machine: words, answers and boards of every level. range/play.mjs plays the laboratories.
const assert=require('node:assert/strict'),fs=require('node:fs'),{pathToFileURL}=require('node:url')
const dir=[__dirname+'/../dist/',__dirname+'/../public/'].find(d=>fs.existsSync(d+'rift-worlds.js')),load=f=>import(pathToFileURL(dir+f).href)
;(async()=>{
const C=await load('rift-check.js'),W=await load('rift-worlds.js'),{image}=await load('range.js'),all=n=>Array.from({length:n},(_,i)=>i)
const both=(t,at)=>{const p=String(t).split('|');assert(p.length===2&&p.every(x=>x.trim())&&!/undefined|NaN/.test(t),at+': two languages in “'+t+'”')}
const count={},plans=[];let total=0
for(const w of Object.keys(W.files)){
 const list=await W.load(w),titles=new Set();assert.equal(list.length,W.size(w))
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
// ---- worlds, roadmap, words and rules
const R=await load('rift-state.js'),K=await load('rift-talk.js'),M=await load('rift-method.js'),{tools,ways}=await load('rift-tools.js'),{road}=await load('rift-road.js'),one=await W.load(1),every=(await Promise.all(W.built.map(W.load))).flat()
const first=t=>both(t.includes('|')?t:t+'|'+t,t)
assert.equal(W.worlds.length,20);for(const w of W.worlds){both(w.name,'world '+w.n);both(w.learn,'world '+w.n);assert(fs.existsSync(dir+w.art),w.art);assert(w.after.every(p=>p>=1&&p<=20&&p!==w.n))}
{const done=new Set();for(let k=0;k<20;k++)for(const w of W.worlds)if(w.after.every(p=>done.has(p)))done.add(w.n);assert.equal(done.size,20,'every world can be reached by its prerequisites')}
for(const p of W.paths){first(p.name);both(p.about,p.id);p.worlds.forEach((w,i)=>assert(W.worlds[w-1].after.filter(q=>p.worlds.includes(q)).every(q=>p.worlds.indexOf(q)<i),p.id+' order'))}
for(const w of W.built){assert(W.chapters[w].length<=10);for(const [name,art,refs] of W.chapters[w]){both(name,name);assert(fs.existsSync(dir+art),art);assert(refs.length&&refs.every(k=>M.sources[k]),name)}}
for(const l of every){assert(W.modes[l.mode],l.id);for(const t of l.data.tools||[])assert(tools[t],l.id+' uses a tool without a card: '+t)}
for(const t of Object.values(tools)){for(const k of ['what','when','args','read'])both(t[k],t.name+' '+k);assert(t.example.trim(),t.name)}for(const [k,v] of Object.entries(ways))v.forEach(t=>both(t,k))
for(const [n,u,t] of [...Object.values(M.sources),...M.outside]){first(n);both(t,n);assert(u.startsWith('https://'),u)}
assert.equal(road.cyber.flatMap(g=>g.nodes).length,295);assert.equal(road.ai.flatMap(g=>g.nodes).length,59)
let covered=0;for(const g of [...road.cyber,...road.ai]){first(g.name);for(const n of g.nodes){assert(n.name&&!/[@#]\d/.test(n.name)&&n.world>=0&&n.world<=20&&n.levels.every(([w,q])=>W.built.includes(w)&&q>=1&&q<=W.size(w)),n.name);covered+=n.world&&n.levels.length?1:0}}
for(let h=0;h<6;h++){for(const k of ['mission','boss','win','fail','hint'])both(K.say(h,k),K.names[h]+' '+k);const f=K.film(h);both(f.title,'film');for(const q of f.shots){both(q.text,'film');assert(fs.existsSync(dir+f.pic+q.scene+'.webp'),q.scene)}}
// ---- progress
let s=R.clean(null);assert.equal(R.missing(s,1,1),8);assert(R.open(s,one[0])&&!R.open(s,one[10]));for(let i=0;i<8;i++)assert(R.record(s,one[i],i?0:5,1000+i));assert(R.open(s,one[10])&&!R.open(s,one[20]))
assert.equal(s.levels['w1-001'].s,1,'the worked solution leaves the second star');assert(!R.proven(s,'w1-001')&&R.proven(s,'w1-002'));assert(!R.record(s,one[0],0,9999));assert.equal(s.levels['w1-001'].s,7);assert.equal(s.levels['w1-001'].d,1000);assert.equal(R.next(s,one).n,9)
assert.deepEqual(R.clean(JSON.parse(JSON.stringify(s))),s);for(const bad of [5,[],'x',{levels:3,notes:[1]},{levels:{'w1-001':7,'<b>':{s:1},'w1-002':{s:'999',h:-4}},notes:{'w1-001':{},x:'y','w1-002':'a'.repeat(9000)}}]){const c=R.clean(bad);assert(Object.keys(c.levels).every(k=>/^w1-002$/.test(k)));assert(Object.values(c.notes).every(t=>t.length<=R.noteLimit))}
assert(R.honours(s,one).every(h=>h.n<=h.need))
// ---- wiring
const read=f=>fs.readFileSync(dir+f,'utf8');assert(read('sync.js').includes('|rift-v1|'));assert(read('detective.js').includes("'#rift"));assert(/isRift\(\)\)return fracture/.test(read('archive.js')))
const worker=read('range-worker.js');for(const k of ['fetch','WebSocket','indexedDB','caches','Worker'])assert(worker.includes("'"+k+"'"),'the worker drops '+k);assert(worker.includes("net_device:{type:'none'}"))
const parts=fs.readdirSync(dir).filter(n=>/^range-state-\d+\.bin$/.test(n)),bytes=[...parts,'range-cpu.bin'].reduce((n,f)=>n+fs.statSync(dir+f).size,0)
assert.equal(parts.length,image.parts);assert.equal(bytes,image.bytes,'range.js describes the picture that ships')
assert(plans.some(n=>n>1),'some plans have several right answers')
console.log(total+' levels of 2000 checked: '+JSON.stringify(count)+'; right plans per board '+plans.join(' ')+'. Roadmap topics with levels: '+covered+' of 354.')
})().catch(e=>{console.error(e);process.exit(1)})
