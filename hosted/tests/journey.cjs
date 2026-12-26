const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const root=fs.existsSync(__dirname+'/../public')?__dirname+'/../public/':__dirname+'/../dist/'
const read=f=>fs.readFileSync(root+f,'utf8')
const store=new Map(),preferences={values:{language:'en'}}
const context=vm.createContext({preferences,console,setTimeout,clearTimeout,setInterval,clearInterval,document:{querySelector:()=>null,addEventListener(){}},
 localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)}})
vm.runInContext('const $=()=>null,main={},d={};'+['data.js','kotlin.js','ide.js','topics.js','patterns.js','course.js','resources.js','concepts.js','curriculum.js','mindset.js','journey.js','guides.js','visuals-list.js','visuals.js'].map(read).join('\n;')+
 '\n;globalThis.X={curriculum,journey,journeyLessons,roadmapSource,liveIDE,lessons,course,guides,visuals}',context)
const {curriculum:C,journey:J,journeyLessons:L,roadmapSource:R,liveIDE,lessons,course,guides:G}=context.X

// ---- every roadmap topic has a home, and every reference points to something real
const labels=new Set(R.topics.map(t=>t[1])),mapped=new Set(C.modules.flatMap(m=>Object.keys(m.topics)))
assert.equal(R.topics.length,labels.size,'a topic appears once however many roadmaps list it')
assert.deepEqual([...R.roads.map(x=>x[1])],['backend','system-design','java','kotlin','backend-performance-best-practices','computer-science','software-design-architecture','api-design','typescript','nodejs','shell-bash','design-system',''])
for(const [key] of R.roads)assert(R.topics.filter(t=>t[3].includes(key)).length>=40,key)
assert.equal(R.topics.find(t=>t[1]==='Circuit Breaker')[3],'bsx')
for(const [,label,links] of R.topics)assert(links.length,label+' needs a verified link')
assert.deepEqual([...labels].filter(x=>!mapped.has(x)),[]);assert.deepEqual([...mapped].filter(x=>!labels.has(x)),[])
for(const m of C.modules){
 assert(m.title.includes('|')&&m.why.includes('|')&&m.hours>0,m.id)
 for(const n of m.needs)assert(C.byId[n]&&C.byId[n].stage<=m.stage&&n!==m.id,m.id+' needs '+n)
 for(const u of [...C.units(m),...Object.values(m.topics).flat()]){
  const [k,id]=u.split(':')
  if(k==='g')assert(labels.has(u.slice(2)),u)
  else if(k==='n')assert(J.byId[id],u)
  else if(k==='v')assert(context.X.visuals.byId[id],u)
  else if(k==='l')assert(lessons[id],u)
  else if(k==='c'){const [a,b]=id.split('.');assert(course.catalog[a]?.[b],u)}
  else if(k==='m')assert(+id>=0&&+id<10,u)
  else if(k==='t')assert(+id>=0&&+id<15,u)
  else assert(['w','k'].includes(k),u)
 }
 for(const s of m.src)assert(R.core[s]||s==='linux',m.id+' source '+s)
}
assert.equal(new Set(C.modules.flatMap(m=>m.core)).size,34,'every original lesson keeps a place on the map')

// ---- routing
const ev=(passed=[],proven=[],extra={})=>Object.assign(u=>({passed:passed.includes(u),...extra[u]}),{proven:id=>proven.includes(id),challenges:()=>0})
const beginner=C.route([0,0,0,0,0],ev()),builder=C.route([2,1,1,2,3],ev())
assert.equal(beginner.start,'think');assert.deepEqual([...beginner.prove],[])
assert.deepEqual([...builder.prove],['think','logic','shape','kotlin','internet'])
assert.equal(C.route([2,1,1,2,3],ev([],[...builder.prove])).start,'sql','an experienced developer who shows the basics starts further on')
assert.notEqual(C.route([2,2,1,2,3],ev([],['think','logic','shape','kotlin'])).start,C.route([2,1,1,2,3],ev([],['think','logic','shape','kotlin'])).start)
assert(beginner.weeks>builder.weeks);assert(beginner.required.includes('java'),'Java is part of the combined road');assert(C.route([0,0,3,0,1],ev()).required.includes('rust'));assert(!beginner.required.includes('rust'))
// Following the advice must always end: finish what is recommended until nothing with work is left.
for(const language of [0,2,3]){const proven=[];for(;;){const s=C.route([0,0,language,0,1],ev([],proven)).start;if(proven.includes(s))break;proven.push(s)}
 assert.deepEqual([...C.route([0,0,language,0,1],ev()).required].filter(id=>!proven.includes(id)),[])}
assert.equal(C.route([2,1,1,2],ev()).minutes,150,'profiles saved before the time question still work')
// states
const think=C.byId.think,units=[...C.units(think)]
assert.equal(C.status(C.byId.logic,ev()),'locked');assert.equal(C.status(think,ev(units.slice(0,1))),'started')
assert.equal(C.status(think,ev(units)),'done');assert.equal(C.status(C.byId.logic,ev(units)),'open')
assert.equal(C.status(think,ev(units,[],{[units[0]]:{passed:true,due:true}})),'review')
assert.equal(C.status(think,ev(units,[],Object.fromEntries(units.map(u=>[u,{passed:true,recalled:true}])))),'mastered')
assert.equal(C.status(C.byId.kotlin,ev([],['think','logic','shape'])),'open')
// Modules with guides only can be recommended and finished, but they never block the road and never become mastered.
const git=C.byId.git,pages=[...C.units(git)]
assert.equal(C.kind(git),'guide');assert.equal(C.progress(git,ev()).percent,0);assert(C.cleared(git,ev()));assert.equal(pages[0].slice(0,2),'g:')
assert.equal(C.status(git,ev(pages,[],Object.fromEntries(pages.map(u=>[u,{passed:true,recalled:true}])))),'done')
for(const m of C.modules)assert(C.units(m).length,m.id+' has nothing to do')
// proof
assert(C.provenBy([true,true,false],[true]));assert(!C.provenBy([true,false,false],[true]));assert(!C.provenBy([true,true,true],[false]));assert(!C.provenBy([true],[]))
for(const m of C.modules.filter(m=>m.course!=null)){const x=course.catalog[m.course][43];assert(!liveIDE.check(course.code(x),course.fixtures(x)).every(c=>c.pass),m.id+' placement starter must not pass');assert(liveIDE.check(course.code(x,true),course.fixtures(x)).every(c=>c.pass))}

// ---- lessons: thirteen real steps, two languages, solvable and not already solved
const both=(s,at)=>{assert.equal(typeof s,'string',at);const [a,b]=s.split('|');assert(a.trim(),at);if(/[a-z]{4}/i.test(a)&&!/^(GET|POST|\d|Could|Connection|[45]0\d)/.test(a)&&!a.endsWith('.example')&&!a.endsWith('DNS'))assert(b?.trim(),at+': missing Spanish: '+a);assert(s.split('|').length<=2,at+': '+s)}
assert.equal(J.steps.length,13)
for(const format of [0,1,2])assert.deepEqual([...J.order(format)].sort(),[...J.steps.map(s=>s[0])].sort())
for(const l of L){
 for(const k of ['title','skill','what','why','analogy','reflect'])both(l[k],l.id+'.'+k)
 for(const k of ['where','how'])l[k].forEach(x=>both(x,l.id+'.'+k))
 both(l.demo.intro,l.id);l.demo.steps.forEach(x=>both(x,l.id+'.demo'));[l.compare.a,l.compare.b,...l.compare.rows.flat()].forEach(x=>both(x,l.id+'.compare'))
 assert(l.practice.length>=3&&l.transfer.length===2&&(l.explore.length>=2));assert.equal(C.byId[l.module].lessons.includes(l.id),true)
 if(l.before)assert(J.byId[l.before])
 for(const x of l.explore)assert(x.startsWith('topic:')?labels.has(x.slice(6)):R.core[x],l.id+' explore '+x)
 const checks=[['predict',l.predict],['debug',l.debug],...l.practice.map((c,i)=>['practice'+i,c]),...l.transfer.map((c,i)=>['transfer'+i,c])]
 for(const [name,c] of checks){const at=l.id+'.'+name
  both(c.q,at);c.hints?.forEach(h=>both(h,at));if(c.why)both(c.why,at)
  if(!name.startsWith('transfer'))assert.equal(c.hints.length,2,at)
  if(c.k==='pick'){assert(c.opts.length===3,at);c.opts.forEach(o=>{both(o[0],at);both(o[1],at)});assert(J.correct(c,0)&&!J.correct(c,1)&&!J.correct(c,2))}
  if(c.k==='order'){const all=c.items.map((_,i)=>i);assert(J.correct(c,all),at);assert(!J.correct(c,J.start(c,l.id+'-'+name)),at+' starts solved')}
  if(c.k==='sort'){assert(J.correct(c,c.items.map(x=>x[1])),at);assert(!J.correct(c,[]));assert(c.items.every(x=>x[1]<c.buckets.length));assert.equal(new Set(c.items.map(x=>x[1])).size,c.buckets.length,at+' has an empty box')}
  if(c.k==='truth')assert(J.correct(c,[[true,true],[true,false],[false,true],[false,false]].map(([a,b])=>!!c.rule(a,b))),at)
  if(c.k==='code'){assert(!J.correct(c,c.starter),at+' starter passes');assert(J.correct(c,c.solution),at)}
 }
 // Walk the model through every combination of its inputs.
 let runs=[{}]
 for(const i of l.sim.inputs){const vals=i.type==='bool'?[0,1]:i.type==='pick'?i.options.map((_,j)=>j):Array.from({length:i.max-i.min+1},(_,j)=>i.min+j);runs=runs.flatMap(r=>vals.map(v=>({...r,[i.id]:v})))}
 const told=new Set()
 for(const v of runs){const f=l.sim.run(v);assert(f.length>0,l.id);told.add(JSON.stringify(f));for(const x of f){assert(x.at>=0&&x.at<l.sim.nodes.length,l.id+JSON.stringify(v));both(x.say,l.id+'.sim');for(const [k,y] of Object.entries(x.state||{})){assert.equal(typeof y,'string',l.id+k);assert(!/undefined|NaN/.test(k+y+x.say))}}}
 assert(told.size>1,l.id+' model never changes')
}
const sim=(id,v)=>J.byId[id].sim.run(v).at(-1)
assert(/refund/.test(sim('split',{stock:0,card:1,order:1}).say));assert.equal(sim('request',{path:2,login:0,db:1}).state['status|estado'],'401');assert.equal(sim('request',{path:3,login:1,db:1}).state['status|estado'],'403');assert.equal(sim('request',{path:0,login:0,db:0}).state['status|estado'],'503')
assert.equal(sim('hunt',{leak:8,way:0}).state['checks|revisiones'],'3');assert.equal(sim('pattern',{a:7,b:4,c:6,from:0}).state['answer|respuesta'],'4')

// ---- passing needs understanding, practice, repair, reflection and an independent transfer
const l=J.byId.need,ok={ok:true,tries:1},r={checks:{predict:ok,practice0:ok,practice1:ok,practice2:ok,debug:ok},note:'My phone forgot to ask why.',level:0,misses:0}
assert.deepEqual([...J.left(l,r)],['transfer']);assert.equal(J.grade(l,r,1000),false)
r.checks.transfer0={ok:true,tries:2};assert.equal(J.grade(l,r,1000),false,'a second try is not transfer')
r.checks.transfer1={ok:true,tries:1,hints:1};assert.equal(J.grade(l,r,1000),false,'a hinted answer is not transfer')
r.checks.transfer1={ok:true,tries:1};assert.equal(J.grade(l,r,1000),true);assert.equal(r.level,1);assert.equal(J.grade(l,r,2000),false)
assert.equal(J.left(l,{...r,note:'   '}).includes('reflect'),true)
const day=86400000;assert(!J.due(r,1000));assert(J.due(r,1000+day))
J.recall(r,true,5000);assert.equal(r.due,5000+3*day);assert.equal(r.level,2);J.recall(r,false,6000);assert(r.weak&&r.due===6000&&r.level===1)
// ---- help grows with repeated misses
const s=J.byId.split
assert.equal(J.support(s,{tries:0}),null);assert.equal(J.support(s,{tries:1}).hint,1);assert(!J.support(s,{tries:1}).model);assert(J.support(s,{tries:2}).model);assert.equal(J.support(s,{tries:3}).back,'need');assert.equal(J.support(s,{tries:4,ok:true}),null)
// ---- topic guides: one per topic, and only the first answer of a visit is evidence
const guides=vm.runInNewContext(read('guides-data.js').replace('export default','(')+')')
assert.deepEqual(Object.keys(guides).sort(),[...labels].sort());assert.equal(G.all.length,labels.size)
for(const [name,g] of Object.entries(guides)){assert(!name.includes('"'),name);assert([8,10].includes(g.length),name);for(const i of [0,1,2,3,7])both(g[i],name);assert.equal(new Set(g.slice(4,7)).size,3,name)}
G.answer('TCP',false,true,1000);assert(!G.evidence('TCP').passed);G.answer('TCP',true,false,1000);assert(G.evidence('TCP').passed&&G.evidence('TCP').weak,'a second try stays on the review list')
let t=G.answer('TCP',true,true,2000);assert(!t.weak&&t.level===1&&t.due===2000+day);t=G.answer('TCP',true,true,3000);assert.equal(t.level,2);t=G.answer('UDP',true,true,1000);assert.equal(t.due,1000+day)
// ---- saved under one key that the server accepts, and only there
J.prove('think',{t:1,right:3,of:3});assert(J.proven('think'));assert.deepEqual([...store.keys()].filter(k=>k.includes('journey')),['codepath-journey-v1'])
console.log(L.length+' lessons, '+C.modules.length+' modules and '+R.topics.length+' roadmap topics verified.')
