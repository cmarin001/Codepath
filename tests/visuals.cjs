// The visual lessons: every frame can be drawn, every model tells the truth, every exercise can be solved and none is solved already.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{pathToFileURL}=require('node:url')
const dir=[__dirname+'/../dist/',__dirname+'/../public/'].find(d=>fs.existsSync(d+'see.js')),load=f=>import(pathToFileURL(path.join(dir,f)).href)
const preferences={values:{language:'en'}},box=vm.createContext({preferences,console,document:{querySelector:()=>null,addEventListener(){}},localStorage:{getItem:()=>null,setItem(){}},setTimeout,clearTimeout})
vm.runInContext('const $=()=>null,main={};'+['data.js','kotlin.js','ide.js','topics.js','patterns.js','course.js','resources.js','concepts.js','curriculum.js','mindset.js','journey.js','guides.js','visuals-list.js','visuals.js'].map(f=>fs.readFileSync(dir+f,'utf8')).join('\n;')+'\n;globalThis.X={runKotlin,liveIDE,journey,curriculum,visuals}',box)
const {runKotlin,liveIDE,journey,curriculum,visuals}=box.X;// As in a browser: names that a module can read, and that are not on globalThis.
vm.runInThisContext('let runKotlin,liveIDE;(a,b)=>{runKotlin=a;liveIDE=b}')(runKotlin,liveIDE)
const en=s=>String(s).split('|')[0],es=s=>String(s).split('|').at(-1),plain=x=>JSON.parse(JSON.stringify(x))
;(async()=>{
const long=visuals.list.slice(0,8),C=await load('see-core.js'),L=Object.fromEntries(await Promise.all(long.map(async v=>[v.id,await load(v.file)]))),of=id=>L[id].default
assert.deepEqual([...long.map(v=>v.id)],['memory','growth','sort','tree','path','join','once','cert'])

// ---- hands: whatever is pressed or dropped gives a value that the form would accept, and a program that still runs
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
async function touched(l,start){
 let used=0;const m=await l.build(start),fit=now=>{for(const c of l.controls)assert.deepEqual(C.clean(c,Array.isArray(now[c.id])?now[c.id].join(','):now[c.id]),{value:now[c.id]},l.id+' '+c.id)}
 for(const [n,f] of m.frames.entries())for(const narrow of [false,true]){
  const items=l.draw(f,{narrow,t:en,hands:true,prev:m.frames[n-1]}).items,held=items.filter(i=>i.grip)
  for(const i of items.filter(i=>i.tap)){const was=JSON.stringify(start),now=l.hands.tap(i.id,start,f);assert.equal(JSON.stringify(start),was,'a press never edits the old data');if(!now)continue;used++;fit(now);if(n<3)assert(!(await l.build(now)).error,l.id+' '+i.id)}
  if(n<3)for(const a of held)for(const b of [null,...items.filter(i=>i.info)]){if(a===b)continue;const now=l.hands.drop(a.id,b?.id,start,f);if(!b)assert(!now,'dropped on the table');if(!now)continue;used++;fit(now);assert(!(await l.build(now)).error,l.id+' '+a.id)}
 }
 return used
}

// ---- the playhead: the same place always shows the same step, in both directions
const p=C.playhead();p.load(4);assert.equal(p.last,3);p.play();assert(p.playing);p.tick();p.tick();assert(p.playing);p.tick();assert.deepEqual([p.at,p.playing],[3,false]);assert.equal(p.tick(),false)
p.play();assert.equal(p.at,0,'play again starts from the beginning');p.seek(99);assert.deepEqual([p.at,p.playing],[3,false]);p.seek(-4);assert.equal(p.at,0);p.next();p.next();p.back();assert.equal(p.at,1);p.seek(NaN);assert.equal(p.at,0)
p.load(1);p.play();assert(!p.playing,'one step cannot play')
p.load(9);p.play();p.stop=2;p.tick();assert(p.playing);p.tick();assert.deepEqual([p.at,p.playing,p.stop],[2,false,null],'a short scene stops at its place')

// ---- inputs
const num={type:'number',min:1,max:9},list={type:'list',least:2,most:4,min:0,max:99}
assert.deepEqual(C.clean(num,'7'),{value:7});for(const bad of ['','x','0','10','Infinity'])assert(C.clean(num,bad).error,bad)
assert.deepEqual(C.clean(list,' 3, 1 ,2,'),{value:[3,1,2]});for(const bad of ['1','1,2,3,4,5','1,a','1,100','1,2.5',''])assert(C.clean(list,bad).error,bad)
assert(C.clean({type:'select',options:[['a','A|A']]},'b').error)

// ---- progress: watching is not enough, and the answer is asked again later
const day=864e5,r=C.blank();assert(!C.finish(r,journey.recall,1000));r.predict={ok:true};assert(!C.finish(r,journey.recall,1000));r.challenge=1000;assert(C.finish(r,journey.recall,1000));assert.equal(r.passed,1000)
assert(r.due>1000&&!C.evidence(r,1001).due&&C.evidence(r,1000+40*day).due);assert(!C.finish(r,journey.recall,2000),'it counts once')
for(const v of visuals.list){assert.deepEqual(plain(visuals.evidence(v.id)),{passed:false,recalled:false,due:false,weak:false});for(const t of v.topics)for(const m of curriculum.modules.filter(m=>m.topics[t]))assert.equal(m.topics[t].filter(u=>u==='v:'+v.id).length,1,t)}
assert(!curriculum.modules.flatMap(m=>curriculum.units(m)).some(u=>u.startsWith('v:')),'a new lesson never reopens a module that was finished')

// ---- every frame of every combination of choices
const ways=l=>l.controls.filter(c=>c.type==='select').reduce((all,c)=>all.flatMap(i=>c.options.map(([v])=>({...i,[c.id]:v}))),[l.start]),extra={
 memory:of('memory').controls.find(c=>c.type==='code').samples.map(s=>({code:s[1]})),sort:[{list:[2,1]},{list:[5,5,5,5]},{list:[1,2,3,4,5,6,7,8]},{list:[99,-9,0,7,7,1,3,2]}],growth:[{max:1},{max:1024}],tree:['build','find','walk'].flatMap(op=>[[5,2],[1,2,3,4,5,6,7,8],[9,1,8,2,7,3],[50,20,70,10,30,99]].map(list=>({op,list,x:30}))),path:[{op:'few',wDF:20},{wAC:20},{wCE:2},{from:'A',to:'C'},{wAB:20,wAC:20}],once:[{losses:3},{losses:3,fault:'crash',mode:'none'},{losses:3,fault:'ack',mode:'none',amount:999}]}
let frames=0
function drawn(l,m,at){
 assert(m.frames?.length,at+' has frames')
 for(const [narrow,t,hands] of [[false,en,true],[false,es,false],[true,en,false],[true,es,true]])m.frames.forEach((f,i)=>{
  const o={narrow,t,hands,prev:m.frames[i-1]},s=l.draw(f,o),where=`${at} frame ${i} ${narrow?'phone':'wide'}`;frames++
  assert.equal(JSON.stringify(s),JSON.stringify(l.draw(f,o)),where+' always looks the same')
  assert(s.w>0&&s.h>0&&s.alt.split('|').length===2,where);assert.equal(new Set(s.items.map(i=>i.id)).size,s.items.length,where+' repeats an id')
  for(const i of s.items){assert(Number.isFinite(i.x)&&Number.isFinite(i.y),where+' '+i.id);assert(!['undefined','NaN','[object','|'].some(x=>i.svg.includes(x)),where+' '+i.id);if(i.tap)assert.equal(i.tap.split('|').length,2,where+' '+i.id);if(i.info)for(const k of ['info','label'])assert.equal(i[k].split('|').length,2,where+' '+i.id+' '+k+': '+i[k])}
  assert.equal(f.say.split('|').length,2,where+': '+f.say);for(const [k] of f.facts||[])assert.equal(k.split('|').length,2,k)
  if(m.code&&f.line)assert(f.line<=m.code.split('\n').length,where+' points to a line that exists')
 })
}
for(const v of long){
 const l=of(v.id);assert.deepEqual(C.flaws(l),[],v.id);assert(l.hands&&await touched(l,{...l.start,...l.steps.explore.set})>2,v.id+' can be touched');assert.equal(l.id,v.id)
 for(const u of l.needs)assert(/^[lm]:\d+$|^n:\w+$|^g:|^v:\w+$/.test(u),u)
 const S=l.steps,combos=[...ways(l),...(extra[v.id]||[]).map(x=>({...l.start,...x}))]
 // Joins have 31,104 combinations: all are built, and an even share is drawn.
 const every=combos.length>2000?101:1
 for(const [n,i] of combos.entries()){const a=await l.build(i);if(a.error)assert.equal(a.error.split('|').length,2);else if(n%every===0)drawn(l,a,v.id+' '+JSON.stringify(i).slice(0,120))}
 for(const k of ['context','picture','predict','watch','explain','explore','challenge']){
  const m=await l.build({...l.start,...S[k].set}),at=S[k].at;assert(!m.error,v.id+' '+k)
  if(typeof at==='function')assert(at(m.frames)>=0,v.id+' '+k+' starts at a step that exists')
  for(const [name,find] of S[k].moments||[]){const n=find(m.frames);assert(n>=0&&n<m.frames.length,v.id+' '+name)}
 }
 // One right answer, all different, each with a reason.
 const m=await l.build({...l.start,...S.predict.set})
 for(const ask of [S.predict.ask,...l.recall]){const q=ask(m);assert(q.opts.length>=3);assert.equal(new Set(q.opts.map(o=>en(o[0]))).size,q.opts.length,en(q.q));for(const s of [q.q,q.why,...q.opts.flat()])assert.equal(s.split('|').length,2,s)}
}

// ---- memory: names, references and copies
const mem=src=>{const a=runKotlin(src,[],{memory:true});assert(!a.error,a.error?.message);return {...a,output:a.output.join('\n')}}
assert.equal(mem('val a = intArrayOf(3, 5)\nval b = a\nb[0] = 9\nprintln(a[0])').output,'9');assert.equal(mem('val a = intArrayOf(3, 5)\nval b = a.copyOf()\nb[0] = 9\nprintln(a[0])').output,'3')
assert.equal(mem('val a = IntArray(3)\na[1] += 4\na[1]++\nval c = a.copyOfRange(1, 3)\nprintln(c[0])\nprintln(c.size)').output,'5\n2')
for(const src of ['val a = listOf(1, 2)\na[0] = 5','val a = intArrayOf(1)\na[1] = 5','val a = intArrayOf(1)\na[-1] = 5'])assert(runKotlin(src,[]).error,src)
const frozen=mem('val a = intArrayOf(1)\na[0] = 2\na[0] = 3').frames.map(f=>f.heap[0]?.[0]).filter(x=>x!==undefined);assert.deepEqual([...new Set(frozen)],[1,2,3],'an old step keeps its old memory')

// ---- growth: the counts are the ones the books give
const A=L.growth.algorithms;for(const n of [1,2,8,64,512]){assert.equal(A.first(n,n),1);assert.equal(A.scan(n,n+1),n);assert.equal(A.pairs(n),n*(n-1)/2);assert.equal(A.half(n,n+1),Math.floor(Math.log2(n))+1);assert(A.merge(n)<=n*Math.log2(n)&&A.merge(n)>=(n/2)*Math.log2(n),'merge '+n)}

// ---- merge sort against the language's own sort, with equal numbers kept in order
let seed=5;const rnd=n=>(seed=(seed*48271)%2147483647)%n
for(let k=0;k<60;k++){
 const input=Array.from({length:2+rnd(7)},()=>rnd(12)),m=of('sort').build({...of('sort').start,list:input}),end=m.frames.at(-1)
 assert.deepEqual([...end.a],[...input].sort((a,b)=>a-b),input+'');assert(end.a.every((v,i)=>!i||end.a[i-1]!==v||end.ids[i-1]<end.ids[i]),'stable '+input);assert.deepEqual(end.ids.map(i=>input[i]),[...end.a],'each block carries its own number')
}

// ---- trees: the shape follows the order, a search takes as many looks as the level, and a walk is sorted
const {grow,tall}=L.tree;assert.equal(tall(grow([4,2,6,1,3,5,7])),3);assert.equal(tall(grow([1,2,3,4,5,6,7])),7)
for(let k=0;k<60;k++){
 const input=[...new Set(Array.from({length:3+rnd(6)},()=>1+rnd(40)))];if(input.length<2)continue
 const tree=grow(input),run=x=>of('tree').build({list:input,x:4,...x});assert.deepEqual([...run({op:'walk'}).frames.at(-1).out],[...input].sort((a,b)=>a-b),input+'')
 for(const x of input){const m=run({op:'find',x});assert(m.found);assert.equal(m.looks,tree[x].deep,input+' '+x)}
 assert(!run({op:'find',x:41}).found)
}

// ---- routes: both searches against every possible route
const P=of('path'),lanes=P.controls.filter(c=>c.id[0]==='w').map(c=>c.id)
for(let k=0;k<60;k++){
 const i={...P.start,from:'ABCDEF'[rnd(6)],to:'ABCDEF'[rnd(6)],...Object.fromEntries(lanes.map(w=>[w,1+rnd(20)]))},all=[]
 const walk=(at,seen,cost)=>{if(at===i.to)return all.push([cost,seen.length-1]);for(const w of lanes){const [a,b]=w.slice(1),to=at===a?b:at===b?a:null;if(to&&!seen.includes(to))walk(to,[...seen,to],cost+i[w])}};walk(i.from,[i.from],0)
 assert.equal(P.build({...i,op:'cheap'}).cost,Math.min(...all.map(a=>a[0])),JSON.stringify(i));assert.equal(P.build({...i,op:'few'}).path.length-1,Math.min(...all.map(a=>a[1])),JSON.stringify(i))
}
assert.equal(P.build(P.start).path.join(''),'ACBDEF');assert.equal(P.build(P.start).cost,13)

// ---- payments: only the rule in the database survives everything
const O=L.once;for(const mode of O.modes)for(const fault of O.faults)for(const losses of [1,2,3]){
 const s=O.simulate({mode,fault,losses,amount:40}),at=[mode,fault,losses]+'';assert.equal(s.frames.at(-1).rows.length,s.charges,at);assert.equal(s.mails,s.charges,at);assert(s.charges>=1,at)
 const want=mode==='unique'||['none','request'].includes(fault)?1:fault==='double'?2:mode==='check'||mode==='memory'&&fault==='ack'?1:losses+1;assert.equal(s.charges,want,at)
}

// ---- certificates: each kind of damage is noticed by its own check, with real signatures
const T=of('cert'),fails=async x=>{const m=await T.build({...T.start,...x});assert(!m.error);return m.fails};assert.deepEqual(await fails({}),[])
for(const [x,want] of [[{edit:'date'},'sign'],[{chain:'missing'},'chain'],[{chain:'rogue'},'trust'],[{today:'2026-09-15'},'date'],[{today:'2026-05-01'},'date'],[{host:'other.example'},'name'],[{server:'thief'},'owner']])assert.deepEqual(await fails(x),[want],JSON.stringify(x))
const {matches}=L.cert;assert(matches('api.shop.example',['*.shop.example'])&&matches('SHOP.example.',['shop.example']));for(const h of ['shop.example','a.b.shop.example','evilshop.example','.shop.example'])assert(!matches(h,['*.shop.example']),h)

// ---- missions: open at the start, and each one can be done
const done=async(id,k,n,x)=>{const l=of(id),i={...l.start,...l.steps[k].set,...x};return l.steps[k][k==='explore'?'missions':'goals'][n].done(await l.build(i),i)}
const ways2={tree:[[{list:[8,3,10,1,6,14,9]},{list:[1,9,2,8,3]},{op:'find',list:[8,3,10,1,6,14],x:9}]],path:[[{to:'C'},{op:'few',wDF:20},{wAC:20,wCE:20,wAB:1,wDE:20},{wCE:2},{wAB:20,wAC:20}]],memory:[[{code:'val a = intArrayOf(1)\nval b = a'}],[{code:'val a = intArrayOf(1)\nval b = a.copyOf()'},{code:'var a = intArrayOf(1)\na = intArrayOf(2)'}],[{code:'fun main() {\n    println(one(1))\n}\n\nfun one(n: Int): Int {\n    return two(n)\n}\n\nfun two(n: Int): Int {\n    val m = n + 1\n    return m\n}'}]],growth:[[{max:1024,show:'all'}],[{place:'first',max:16}],[{show:'most'},{show:'calm'}]]}
for(const v of long)for(const k of ['explore','challenge']){
 const l=of(v.id),goals=l.steps[k].missions||l.steps[k].goals;if(!goals)continue
 const tries=[...ways(l),...(extra[v.id]||[]).map(x=>({...l.start,...x})),...(ways2[v.id]||[]).flat().map(x=>({...l.start,...x})),
  ...(v.id==='cert'?ways(l).flatMap(i=>[{...i,host:'api.shop.example'}]):[]),...(v.id==='sort'?[{list:[1,5,3,7,2,6,4,8]},{list:[8,7,6,5,4,3,2,1]},{list:[2,2,1]}].flatMap(x=>ways(l).map(i=>({...i,...x}))):[]),...(v.id==='growth'?ways(l).map(i=>({...i,max:256})):[]),
  ...(v.id==='join'?ways(l).flatMap(i=>[0,1,2,3].map(b=>({...i,...Object.fromEntries([0,1,2,3,4].map(j=>['o'+j,b===0?'1':b===1?String(j%4+1):b===2?'':'2']))}))):[]) ]
 for(let n=0;n<goals.length;n++){assert(!await done(v.id,k,n,{}),`${v.id} ${k} ${n} is done before it starts`);let hit=false;for(const i of tries){const m=await l.build(i);if(!m.error&&goals[n].done(m,i)){hit=true;break}}assert(hit,`${v.id} ${k} ${n} cannot be done: ${goals[n].say}`)}
}

// ---- exercises: the starter fails, the published solution passes
const fix={memory:(s,x)=>s.replace('val result = prices',x),growth:(s,x)=>x+s.slice(s.indexOf('\n\nfun main')),tree:(s,x)=>s.replace(/at = left\[at\]\n/,()=>x+'\n'),sort:(s,x)=>s.replace('// One list may still have numbers.',x),once:(s,x)=>s.replace('total += amount',x)}
for(const [id,put] of Object.entries(fix)){const c=of(id).steps.challenge,bad=await c.verify(c.starter),good=await c.verify(put(c.starter,c.solution));assert(!bad.ok,id+' starter');assert(good.ok,id+' solution: '+JSON.stringify(good));for(const a of [bad,good])assert.equal(a.say.split('|').length,2,a.say)}

// ---- joins: the drawing and PostgreSQL agree, whatever the data
const [{start},{PGlite}]=await Promise.all([load('detective-db.js'),load('pglite.js')]),db=await start(PGlite,async f=>new Response(fs.readFileSync(dir+f))),J=L.join,who=of('join').controls.find(c=>c.id==='o0').options.map(o=>o[0]);let rows=0
for(let k=0;k<40;k++){
 const i={...of('join').start,type:['INNER','LEFT','RIGHT','FULL'][k%4],...Object.fromEntries([0,1,2,3,4].map(j=>['o'+j,who[rnd(who.length)]]))},m=await of('join').build(i)
 await db.open({seed:J.seed(m.frames[0].os)});const a=await db.run(m.code);assert(!a.error,a.error);assert(J.same(a.tables[0].rows,m.rows),JSON.stringify(i));assert.equal(m.frames.at(-1).rows.length,m.rows.length);rows+=m.rows.length
}
await db.open({seed:J.seed((await of('join').build(of('join').start)).frames[0].os)})
const task=of('join').steps.challenge;assert.equal(await db.check(J.step,J.step.answer,[]),'');assert.equal(await db.check(J.step,task.solution,[]),'');assert(await db.check(J.step,task.starter,[]),'the starter is not the answer')
await db.close?.()

// ---- the short lessons: every scene, in both languages and sizes, with every value of its form and after many presses
{
 const todo=new Set,claimed=new Map,ids=new Set(long.map(v=>v.id));let scenes=0,short=0,pictures=0
 const topics=path.join(__dirname,'..','docs/visual-lessons/topics.txt'),known=(fs.existsSync(topics)?topics:path.join(__dirname,'../../docs/visual-lessons/topics.txt'));for(const l of fs.readFileSync(known,'utf8').split(/\r?\n/))if(/^[a-z]+\//.test(l))todo.add(l.slice(0,l.indexOf(':')))
 const both=(s,at)=>assert(typeof s==='string'&&s.split('|').length===2&&s.split('|').every(x=>x.trim()),at+' needs both languages: '+s),tr=k=>s=>{const p=String(s??'').split('|');return p[k]??p[0]}
 for(const pack of visuals.packs){const {default:all}=await load(pack.file)
  for(const [id,l] of Object.entries(all)){
   short++;assert(!ids.has(id),id+' twice');ids.add(id);both(l.title,id);both(l.line,id);both(l.like[1],id);assert(l.scenes.length&&l.ask.length>=2&&l.ask[0].q!==l.ask[1].q,id+' has two questions');assert.equal(visuals.byId[id].title,l.title)
   for(const c of l.covers){assert(todo.has(c),id+' covers something unknown: '+c);claimed.set(c,id)}
   for(const q of l.ask){both(q.q,id);both(q.why,id);assert(q.opts.length>=3&&new Set(q.opts.map(o=>en(o[0]))).size===q.opts.length,id);for(const o of q.opts){both(o[1],id);if(o[0].includes('|'))both(o[0],id)}}
   for(const [n,s] of l.scenes.entries()){
    scenes++;const at=id+' scene '+(n+1),K=s.kit;both(s.name,at);both(s.key,at);for(const x of s.text)both(x,at);if(K.hands)both(K.hands.say,at)
    let runs=[K.start];for(const c of K.controls){both(c.label,at);const now=K.start[c.id];assert(!C.clean(c,Array.isArray(now)?now.join(','):now).error,at+' '+c.id);const v=c.type==='select'?c.options.map(o=>o[0]):c.type==='number'?[c.min,c.max,now]:[now];runs=runs.flatMap(r=>v.map(x=>({...r,[c.id]:x})))}
    if(runs.length>40)runs=runs.filter((_,i)=>i%Math.ceil(runs.length/40)===0)
    const seen=new Set;let presses=0
    for(let r=0;r<runs.length;r++){
     const i=runs[r],key=JSON.stringify(i);if(seen.has(key))continue;seen.add(key);const m=await K.build(i),where=at+' '+key.slice(0,90)
     if(m.error){both(m.error,where);continue}assert(m.frames.length>(r?0:1),where+' has steps');assert.equal(JSON.stringify(i),key,where+' keeps its inputs')
     for(const [j,f] of m.frames.entries()){both(f.say,where);if(m.code&&f.line)assert(f.line<=m.code.split('\n').length,where+' line')
      for(const narrow of [false,true])for(const lang of [0,1]){
       pictures++;const d=K.draw(f,{narrow,t:tr(lang),hands:true});assert.equal(new Set(d.items.map(o=>o.id)).size,d.items.length,where+' repeats an id');assert(d.h<(narrow?900:620),where+' is too tall')
       for(const o of d.items){assert([0,1,2].includes(o.z??1),where+' '+o.id+' is on a layer that does not exist');assert(Number.isFinite(o.x+o.y)&&!/undefined|NaN|\[object/.test(o.svg),where+' '+o.id);for(const [,c] of o.svg.matchAll(/\bsv-(\w+)/g))assert(/^(hot|good|bad|data|message|safety|ghost|plain|edge|line|real|model)$/.test(c),where+' unknown colour '+c);const w=o.svg.match(/svFace" d="M0 0H([\d.]+)/);assert(o.x>=-6&&o.x<=d.w&&(!w||o.x+ +w[1]<=d.w+2),where+' '+o.id+' leaves the board');if(K.hands&&!narrow&&!lang&&presses<30&&o.tap){const next=K.hands.tap(o.id,i,f);if(next&&!seen.has(JSON.stringify(next))){presses++;runs.push(next)}}}
      }}
    }
    if(K.hands)assert(presses,at+' says that it can be touched')
   }}}
 const open=[...todo].filter(t=>!claimed.has(t));console.log(short+' short lessons, '+scenes+' scenes, '+pictures+' drawings. Topics of the two courses: '+claimed.size+' of '+todo.size+(open.length?', still open: '+[...new Set(open.map(t=>t.split('/')[0]))].map(s=>s+' '+open.filter(t=>t.startsWith(s+'/')).length).join(', '):''))
}
// The parts of the short lessons that calculate, against answers from outside: textbook examples or a second way to compute them.
{
 const {schedule}=await load('see-p-os1.js'),{bankers}=await load('see-p-os2.js'),{replace,seek}=await load('see-p-os3.js'),{crc,subnet}=await load('see-p-net1.js')
 // Silberschatz, Operating System Concepts: bursts 24 3 3; 6 8 7 3; 8 4 9 5 with arrivals 0 1 2 3.
 const wait=(...a)=>+schedule(...a).wait.toFixed(2)
 assert.deepEqual([wait('fcfs',[24,3,3],[0,0,0]),wait('sjf',[6,8,7,3],[0,0,0,0]),wait('srtf',[8,4,9,5],[0,1,2,3]),wait('rr',[24,3,3],[0,0,0],4)],[17,7,6.5,5.67])
 const refs=[7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1];assert.deepEqual(['fifo','lru','opt'].map(r=>replace(r,refs,3).faults),[15,12,9])
 assert.deepEqual([3,4].map(n=>replace('fifo',[1,2,3,4,1,2,5,1,2,3,4,5],n).faults),[9,10],'Belady')
 const want=[98,183,37,122,14,124,65,67];assert.deepEqual(['fcfs','sstf','scan','look','cscan'].map(r=>seek(r,53,want).sum),[640,236,331,299,382])
 assert.deepEqual(bankers([3,3,2],[[0,1,0],[2,0,0],[3,0,2],[2,1,1],[0,0,2]],[[7,5,3],[3,2,2],[9,0,2],[2,2,2],[4,3,3]]).safe,true);assert.equal(bankers([2],[[5],[2],[3]],[[10],[4],[9]]).safe,false)
 for(let m=1;m<128;m++){let a=m<<3;for(let k=9;k>=3;k--)if(a>>k&1)a^=11<<k-3;assert.equal(parseInt(crc(m.toString(2).padStart(7,'0'),'1011').rest,2),a)}
 assert.deepEqual([subnet('192.168.1.130',26).net,subnet('192.168.1.130',26).last,subnet('10.1.77.5',18).net,subnet('10.0.0.9',28).hosts],['192.168.1.128','192.168.1.191','10.1.64.0',14])
 const {groups}=await load('see-p-hard1.js'),{booth,cache,float}=await load('see-p-hard2.js'),{choose,hanoi,euler}=await load('see-p-math.js'),{closure}=await load('see-p-data1.js'),{bplus,depth,leaves,precedence}=await load('see-p-data2.js'),{modpow}=await load('see-p-safe.js'),{critical}=await load('see-p-team.js')
 for(let q=0;q<400;q++){const ones=[...Array(16).keys()].filter(()=>Math.random()<.4),got=new Set(groups(ones).flatMap(g=>g.c));assert.deepEqual([...got].sort((a,b)=>a-b),ones,'the groups cover exactly the ones')}
 for(let a=-7;a<8;a++)for(let b=-8;b<8;b++)assert.equal(booth(a,b).out,a*b+0)
 for(const x of [0.1,-6.25,1,100.5]){const f=float(x);assert.equal((f.sign==='1'?-1:1)*2**(f.e-127)*(1+parseInt(f.frac,2)/2**23),Math.fround(x))}
 assert.deepEqual([1,2,4].map(w=>cache([0,8,0,6,8],4,w).out.filter(x=>x.hit).length),[0,1,2],'Patterson and Hennessy: 5, 4 and 3 misses')
 for(let n=1;n<12;n++){let sum=0;for(let k=0;k<=n;k++)sum+=choose(n,k);assert.equal(sum,2**n)}
 for(let n=1;n<8;n++){const T={A:Array.from({length:n},(_,k)=>n-k),B:[],C:[]};for(const [d,a,b] of hanoi(n)){assert.equal(T[a].pop(),d);assert(!T[b].length||T[b].at(-1)>d);T[b].push(d)}assert.equal(T.C.length,n);assert.equal(hanoi(n).length,2**n-1)}
 {const E=[['a','b'],['a','b'],['a','c'],['a','c'],['a','d'],['b','d'],['c','d']];assert.equal(euler(E,[...'abcd']).path,null,'Königsberg');assert(euler(E.slice(1),[...'abcd']).path)}
 assert.equal(closure('A',[['A','B'],['B','C'],['CD','E']]).all,'ABC')
 for(let q=0;q<100;q++){const ks=Array.from({length:30},()=>1+Math.floor(Math.random()*99)),{root}=bplus(ks);assert.deepEqual(leaves(root).flatMap(l=>l.keys),[...new Set(ks)].sort((a,b)=>a-b));const deep=n=>n.leaf?[1]:n.kids.flatMap(k=>deep(k).map(x=>x+1));assert(deep(root).every(x=>x===depth(root)))}
 assert.equal(modpow(4,13,497),445);assert.equal(modpow(modpow(65,17,3233),2753,3233),65)
 assert.equal(critical({a:[3,[]],b:[2,['a']],c:[4,['a']],d:[1,['b','c']]}).end,8);assert.deepEqual(critical({a:[3,[]],b:[2,['a']],c:[4,['a']],d:[1,['b','c']]}).slack,{a:0,b:2,c:0,d:0})
 // Machines against the plain question; the small compiler against JavaScript itself.
 const {subsets,turing}=await load('see-p-theory.js'),{lex,parse,three,improve}=await load('see-p-compiler.js'),{first,t:D}=subsets({0:{a:'01',b:'0'},1:{a:'2',b:'2'}},'0','ab')
 for(let n=1;n<9;n++)for(let v=0;v<2**n;v++){const w=v.toString(2).padStart(n,'0').replace(/0/g,'a').replace(/1/g,'b');assert.equal([...w].reduce((q,c)=>D[q][c],first).includes('2'),w.at(-2)==='a',w)}
 for(let n=1;n<7;n++)for(let v=0;v<3**n;v++){const w=v.toString(3).padStart(n,'0');assert.equal(turing(w).ok,n%3===0&&w==='0'.repeat(n/3)+'1'.repeat(n/3)+'2'.repeat(n/3),w)}
 {const make=d=>d&&Math.random()<.7?(Math.random()<.5?'('+make(d-1)+' '+'+-*'[Math.floor(Math.random()*3)]+' '+make(d-1)+')':make(d-1)+' '+'+-*'[Math.floor(Math.random()*3)]+' '+make(d-1)):['b','c','1','2','8','0'][Math.floor(Math.random()*6)]
  const run=code=>{const m={b:7,c:5},g=x=>m[x]??+x;for(const [r,a,o,b] of code)m[r]=o?o==='+'?g(a)+g(b):o==='-'?g(a)-g(b):o==='*'?g(a)*g(b):g(a)*2**g(b):g(a);return m.a}
  for(let q=0;q<500;q++){const e=make(3),want=new Function('b','c','return '+e)(7,5),code=three(parse(lex('a = '+e)));assert.equal(run(code)+0,want+0,e);assert.equal(run(improve(code))+0,want+0,'improved: '+e)}}
 {const {line,off,curve,kmeans,gini,soft}=await load('see-p-ml.js'),near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' '+b)
  const {m,b}=line([[1,1],[2,2],[3,2],[4,3]]);near(m,.6);near(b,.5)
  for(let q=0;q<30;q++){const P=Array.from({length:8},(_,k)=>[.5+k*1.2,Math.random()*9]);near(off(P,curve(P,7)),0);const l=line(P);near(off(P,curve(P,1)),off(P,x=>l.m*x+l.b));const R=Array.from({length:12},()=>[Math.random()*10,Math.random()*10]),{log}=kmeans(R,R.slice(0,3)),cost=r=>R.reduce((a,p,i)=>a+Math.hypot(p[0]-r.C[r.who[i]][0],p[1]-r.C[r.who[i]][1])**2,0);log.slice(1).forEach((r,i)=>assert(cost(r)<=cost(log[i])+1e-9,'k-means never gets worse'))}
  near(gini([0,1]),.5);near(gini([1,1]),0);near(soft([3,1,2]).reduce((x,y)=>x+y),1)}
 {const {wrap,layout}=await load('see-p-c.js');for(const v of [300,-1,127,128,-200,70000]){assert.equal(wrap(v,8,1),new Int8Array([v])[0]);assert.equal(wrap(v,8,0),new Uint8Array([v])[0]);assert.equal(wrap(v,16,1),new Int16Array([v])[0])}
  assert.deepEqual([layout([['a',1],['b',8],['c',1],['d',4]]).size,layout([['b',8],['d',4],['a',1],['c',1]]).size],[24,16],'sizes gcc gives on x86-64')}
 {const {hash}=await load('see-p-java2.js'),{race,pool}=await load('see-p-java3.js'),{heapAdd,heapTake,coins,lcs,order,queens,longest}=await load('see-p-dsa.js')
  // Well-known values of String.hashCode.
  assert.deepEqual([hash('hello'),hash('Hello World'),hash('')],[99162322,-862545276,0])
  assert.deepEqual(['ABABAB','AAABBB','AABABB'].map(o=>race(o).c),[1,2,1]);assert.equal(pool([3,1,2],1).end,6);assert.equal(pool([3,1,2],2).end,3)
  for(let q=0;q<60;q++){const a=Array.from({length:12},()=>Math.floor(Math.random()*50));let h=a.reduce((h,v)=>heapAdd(h,v).h,[]);const out=[];while(h.length){const t=heapTake(h);out.push(t.top);h=t.h}assert.deepEqual(out,[...a].sort((x,y)=>x-y))}
  const least=n=>n?1+Math.min(...[1,4,5].filter(c=>c<=n).map(c=>least(n-c))):0;for(let n=0;n<15;n++)assert.equal(coins([1,4,5],n).b[n],least(n))
  const subs=w=>[...Array(2**w.length).keys()].map(m=>[...w].filter((_,k)=>m>>k&1).join(''));for(const [a,b] of [['MANGO','TANGOS'],['PLANT','PLANET'],['CASA','SACA']]){const B=new Set(subs(b));assert.equal(lcs(a,b)[a.length][b.length],Math.max(...subs(a).filter(x=>B.has(x)).map(x=>x.length)))}
  assert.equal(order(['a','b'],[['a','b'],['b','a']]).length,0);assert.deepEqual(order(['c','b','a'],[['a','b'],['b','c']]),['a','b','c'])
  assert.deepEqual([3,4,5,6].map(n=>queens(n).ok),[false,true,true,true]);assert.deepEqual(['abcabcbb','pwwkew','aaaa'].map(x=>{const [a,b]=longest(x).best;return b-a}),[3,3,1])}
}
console.log('Visual lessons passed: '+frames+' drawings, 60 random sorts, 60 trees, 60 maps, 60 payment stories, 40 joins checked by PostgreSQL ('+rows+' rows).')
process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})
