// Level definitions. A level is drawn from a route: the same letters build the map, the rules and the reference program.
import {api,parse,size,print} from './quest-lang.js'
import {solve} from './quest-world.js'
import {record,route,trial} from './quest-check.js'
import {ask,bin,call,carve,doing,during,not,random,shape,side,times,tools,walk,when} from './quest-draw.js'
import {inlined,later,plans,unrolled} from './quest-later.js'
import {crafts,plans7} from './quest-data.js'
import {algos,plan10} from './quest-algo.js'
import {patterns,plan11} from './quest-patterns.js'
import {pair,plan12,squads} from './quest-team.js'
import {plan13,trials} from './quest-trial.js'
import {keys,plan14} from './quest-keys.js'
import {changes,every} from './quest-types.js'
import {concepts,families,worlds,proofs} from './quest-text.js'
export const version=1

// ---------- pieces: a decision or loop, the code that handles it, and every situation it can meet
const sides={L:'turnLeft',R:'turnRight'}
const pieces={
 plain:g=>{const r=walk(g)+side(g)+walk(g);return [doing(r),[r]]},
 puddle:()=>[[when(ask('isPuddleAhead'),doing('J'),doing('FF'))],['J','FF']],
 food:()=>[[when(ask('isOnFood'),doing('E'))],['E','']],
 fork:g=>{const s=side(g);return [[when(ask('isPathClear'),doing('F'),doing(s+'F'))],['F',s+'F']]},
 not:g=>{const s=side(g);return [[when(not(ask('isPathClear')),doing(s)),...doing('F')],['F',s+'F']]},
 side:()=>[[when(ask('isPathClearLeft'),doing('L'),doing('R')),...doing('F')],['LF','RF']],
 three:()=>[[when(ask('isPathClear'),doing('F'),[when(ask('isPathClearLeft'),doing('LF'),doing('RF'))])],['F','LF','RF']],
 lock:g=>{const s=side(g);return [[when(ask('isOnKey'),doing('K')),...doing('F'),when(bin('&&',ask('isDoorAhead'),ask('hasKey')),doing('OF'),doing(s+'F'))],['KFOF','Fd'+s+'F','KF'+s+'F']]},
 either:g=>{const s=side(g);return [[when(bin('||',ask('isPuddleAhead'),ask('isDoorAhead')),doing(s)),...doing('F')],['F','q'+s+'F','d'+s+'F']]},
 // loops
 count:(g,p)=>{const n=g.int(3,p.n||5);return [[times(n,doing(p.body||'F'))],[(p.body||'F').repeat(n)]]},
 clear:g=>{const s=side(g);return [[during(ask('isPathClear'),doing('F')),...doing(s)],g.mix([1,2,3,4]).slice(0,3).map(n=>'F'.repeat(n)+s)]},
 seek:()=>[[during(bin('&&',ask('isPathClear'),not(ask('isOnFood'))),doing('F')),...doing('E')],['FE','FFE','FFFE']],
 wait:g=>[[during(not(ask('isPathClear')),doing('Z')),...doing('F')],[1,g.int(2,3),g.int(4,6)].map(n=>'T'+'Z'.repeat(n)+'F')]
}
// Joins pieces. Every combination of situations becomes one place to test.
function chain(g,names,p={}){
 let tree=[],routes=[p.start??(p.free?g.pick(['F','FF','FLF','FRF','FE','FEF','FJ','LF','RF']):walk(g,1,2))];tree.push(...doing(routes[0]))
 for(const [i,n] of names.entries()){
  const [code,ways]=pieces[n](g,p),glue=i<names.length-1?g.pick(['F','FF',side(g)+'F','F'+side(g)+'F']):p.end??g.pick(['F','FF',side(g)+'F',side(g)+'FF','F'+side(g)+'F'])
  tree.push(...code,...doing(glue));routes=routes.flatMap(r=>ways.map(w=>r+w+glue))
 }
 tree.push(...doing('W'));return routes.length>16?null:{tree,parts:[...new Set(names)].filter(x=>x!=='count'),routes:routes.map(r=>r+'W')}
}
// Loops that finish at the fountain: the body stays the same while the road changes.
function until(g,body,roads,start=''){return {tree:[...doing(start),during(not(ask('hasReachedWater')),body),...doing('W')],routes:roads.map(r=>start+r+'W')}}
function snake(g,turns,letters,most=3){let r='';for(let i=0;i<=turns;i++)r+=(i?letters(i):'')+'F'.repeat(g.int(1,most));return r}

// ---------- logic roads: the bridge is safe only when a rule about the night is true
const facts=['isRaining','isNight','isLanternLit']
function rule(g,n,joins){const names=g.mix(facts).slice(0,n),lits=names.map(q=>g.chance(.5)?not(ask(q)):ask(q));let e=lits[0];const ops=lits.slice(1).map(()=>g.pick(joins))
 // "and" binds first, so a mixed rule always starts with it.
 if(ops[0]==='||'&&ops[1]==='&&')ops.reverse()
 lits.slice(1).forEach((l,i)=>e=bin(ops[i],e,l));return e}
const truth=(e,f)=>e.k==='ask'?f[e.name]:e.k==='not'?!truth(e.a,f):e.op==='&&'?truth(e.a,f)&&truth(e.b,f):truth(e.a,f)||truth(e.b,f)
const used=e=>e.k==='ask'?[e.name]:e.k==='not'?used(e.a):[...used(e.a),...used(e.b)]
function bridge(g,n,joins,extra=[]){
 const e=rule(g,n,joins),head=walk(g,1,2),s=side(g),a='BF'+walk(g)+(g.chance(.5)?side(g)+walk(g):''),b=s+'SF'+walk(g)+(g.chance(.5)?s+walk(g,1,2):''),names=used(e)
 const cases=Array.from({length:1<<n},(_,i)=>Object.fromEntries(names.map((q,j)=>[q,!!(i>>j&1)])))
 if(cases.every(f=>truth(e,f)===truth(e,cases[0])))return null
 const pre=chain(g,extra,{start:head,end:''}),before=pre.routes.map(r=>r.slice(0,-1)),code=pre.tree.slice(0,-1)
 return {rule:e,parts:pre.parts,tree:[...code,when(e,doing(a+'W'),doing(b+'W'))],routes:before.map(r=>r+a+'W|'+r+b+'W'),cases}
}

// ---------- mistakes to repair
const clone=t=>JSON.parse(JSON.stringify(t))
function lists(tree,out=[]){out.push(tree);for(const s of tree)for(const k of ['then','else','body'])if(s[k])lists(s[k],out);return out}
const swaps={'&&':'||','||':'&&','>':'<','<':'>','>=':'>','==':'!=','!=':'==','-':'+','+':'-'}
function mistakes(tree,rich){
 const out=[],change=(kind,f)=>{const t=clone(tree);f(lists(t));out.push([kind,t])},all=lists(tree)
 all.forEach((l,i)=>l.forEach((s,j)=>{
  if(s.k==='call'){
   if(s.name.startsWith('turn'))change('turn',a=>a[i][j].name=s.name==='turnLeft'?'turnRight':'turnLeft')
   if(s.name!=='drink')change('missing',a=>a[i].splice(j,1))
   if(s.name==='moveForward')change('extra',a=>a[i].splice(j,0,call(s.name)))
   if(s.arg?.b?.k==='num')change('amount',a=>a[i][j].arg.b.v++)
   if(l[j+1]?.k==='call'&&l[j+1].name!==s.name&&l[j+1].name!=='drink')change('order',a=>a[i].splice(j,2,a[i][j+1],a[i][j]))
  }
  if(s.k==='if'){if(s.else)change('branches',a=>{const x=a[i][j];[x.then,x.else]=[x.else,x.then]});if(s.c.k==='not')change('not',a=>a[i][j].c=a[i][j].c.a);if(s.c.k==='bin'&&swaps[s.c.op])change('operator',a=>a[i][j].c.op=swaps[s.c.op])}
  if(s.k==='repeat'&&s.n.k==='bin'&&s.n.b.k==='num')change('amount',a=>a[i][j].n.b.v++)
  if(s.k==='let'&&s.value.k==='num')change('start',a=>a[i][j].value.v+=s.value.v?-1:1)
  if(s.k==='let'&&s.value.k==='bool')change('start',a=>a[i][j].value.v=!s.value.v)
  if(s.k==='set'){change('forgot',a=>a[i].splice(j,1));if(s.op)change('replaced',a=>a[i][j].op='');if(s.value.k==='num')change('amount',a=>a[i][j].value.v++)}
  if(s.k==='run'&&s.args.length===2)change('swapped',a=>a[i][j].args.reverse())
  if(s.k==='run'&&s.args[0]?.k==='num')change('amount',a=>a[i][j].args[0].v++)
  if(s.k==='repeat'&&s.n.k==='run'&&s.n.args.length===1)change('uncalled',a=>a[i][j].n=s.n.args[0])
  if(s.k==='return'&&s.value.k==='var')change('answer',a=>a[i][j].value={k:'num',v:0})
  if(s.k==='return'&&s.value.k==='bin'&&swaps[s.value.op])change('operator',a=>a[i][j].value.op=swaps[s.value.op])
  // Tasks: the care that is missing. Alone, each program would look right.
  if(s.k==='share'&&s.op==='add')change('getset',a=>Object.assign(a[i][j],{op:'set',arg:{k:'bin',op:'+',a:{k:'share',op:'get',name:s.name,type:'int'},b:a[i][j].arg}}))
  if(s.k==='share'&&s.op==='send'&&j<l.length-2)change('late',a=>a[i].push(...a[i].splice(j,1)))
  if(s.k==='guard'){change('unlock',a=>a[i].splice(j,1,...a[i][j].body));if(s.body[0]?.k==='guard')change('lockorder',a=>{const x=a[i][j];[x.name,x.body[0].name]=[x.body[0].name,x.name]})}
  if(s.k==='await')change('nojoin',a=>a[i].splice(j,1))
  if(s.k==='team'){
   if(s.body.some(t=>t.give))change('serial',a=>{const x=a[i][j].body,own=[];x.forEach((t,q)=>{if(t.give){own.push(t.name);x[q]={k:'let',name:t.name,mut:false,type:t.type,value:t.give}}});every(x,n=>{if(n.k==='await'&&own.includes(n.name))n.k='var'})})
   if(l[j+1]&&JSON.stringify(l[j+1]).includes('"op":"get"'))change('early',a=>a[i][j].body.push(...a[i].splice(j+1,1)))
  }
  if(s.k==='repeat'&&s.n.k==='num'){change('count',a=>a[i][j].n.v++);change('count',a=>a[i][j].n.v--)}
  if(s.k==='while'){change('until',a=>a[i][j].c=s.c.k==='not'?s.c.a:not(a[i][j].c));if(s.body.length>1)change('outside',a=>{const x=a[i][j].body.pop();a[i].splice(j+1,0,x)});if(s.c.k==='bin'&&s.c.op==='&&')change('operator',a=>a[i][j].c.op='||');if(s.c.op==='>')change('operator',a=>a[i][j].c.op='>=')}
 }))
 // Programs with collections, objects and lambdas also break inside an expression.
 if(rich){
  const nodes=[],find=(t,i)=>{let n=0,hit;every(t,x=>{if(n++===i)hit=x});return hit},alter=(kind,i,f)=>{const t=clone(tree);f(find(t,i));out.push([kind,t])}
  every(tree,x=>nodes.push(x))
  nodes.forEach((x,i)=>{
   if(x.k==='bin'&&swaps[x.op])alter('operator',i,y=>y.op=swaps[x.op])
   if(x.k==='do'&&x.op==='at'||x.k==='do'&&x.op==='removeAt'){const a=x.args[0];if(a.k==='bin'&&a.op==='-'&&a.b.v===1&&a.a.op==='size')alter('position',i,y=>y.args=[{k:'num',v:0}]);else if(a.k==='num'&&a.v===0)alter('position',i,y=>y.args=[{k:'num',v:1}])}
   if(x.k==='range'&&!x.down&&x.from.k==='num')alter('bounds',i,y=>y.from.v=x.from.v?0:1)
   if(x.k==='range'&&x.down)alter('bounds',i,y=>y.to={k:'num',v:1})
   if(x.k==='step'&&x.op==='filter'&&x.f.k==='lam')alter('nofilter',i,y=>{const {of}=y;for(const k in y)delete y[k];Object.assign(y,of)})
   if(x.k==='step'&&x.of.k==='step')alter('swapsteps',i,y=>{[y.op,y.of.op]=[y.of.op,y.op];[y.f,y.of.f]=[y.of.f,y.f]})
   if(x.k==='end'&&x.op==='fold'&&x.init?.k==='num')alter('start',i,y=>y.init.v=1-y.init.v)
   if(x.k==='end'&&(x.op==='any'||x.op==='all'))alter('anyall',i,y=>y.op=x.op==='any'?'all':'any')
   if(x.k==='class')x.fields.forEach((f,j)=>{if(f.value?.k==='num')alter('start',i,y=>y.fields[j].value.v+=f.value.v?-f.value.v:1);if(f.value?.k==='bool')alter('start',i,y=>y.fields[j].value.v=!f.value.v)})
   if(x.k==='make'&&x.items.length>1)alter('order2',i,y=>y.items.reverse())
  })
  all.forEach((l,i)=>l.forEach((s,j)=>{if(s.k==='do'&&changes.includes(s.op)||s.k==='send')change('forgot',a=>a[i].splice(j,1))}))
 }
 return out
}

// ---------- families: how each kind of level is made
const everyday=['moveForward','turnLeft','turnRight']
const seq=(g,route,extra={})=>({tree:doing(route),routes:[route],...extra})
function trip(g,turns,things,most=3){ // a road with things on it, in order
 const parts=Array.from({length:turns+1},()=>walk(g,1,most)),spots=parts.map(()=>'')
 const places=[...things].map(()=>g.int(0,turns)).sort((a,b)=>a-b);[...things].forEach((t,i)=>spots[places[i]]+=t==='J'?'J':t==='O'?'OF':t==='G'?'GF':t+'F')
 let r=g.chance(.2)?side(g):'';parts.forEach((p,i)=>r+=(i?side(g):'')+p+spots[i]);return r+'W'
}
const make={
 ...later,...crafts,...algos,...patterns,...squads,...trials,...keys,
 fountain:(g,p)=>seq(g,trip(g,p.n??g.int(2,4),'')),
 snack:(g,p)=>seq(g,trip(g,p.n??g.int(1,3),'E'.repeat(p.k||1))),
 puddle:(g,p)=>seq(g,trip(g,p.n??g.int(1,3),'J'.repeat(p.k||1))),
 parcel:(g,p)=>seq(g,trip(g,p.n??g.int(1,3),'PH')),
 door:(g,p)=>seq(g,trip(g,p.n??g.int(1,3),'KO')),
 lever:(g,p)=>seq(g,trip(g,p.n??g.int(1,3),g.pick(['abG','aG','baG','abcG','cabG','bcaG']))),
 mix:(g,p)=>{const all=g.mix(['E','J','PH','KO','aG','baG']).slice(0,p.k||2);return seq(g,trip(g,g.int(2,3),all.join(''),2))},
 noleft:g=>{const route=trip(g,g.int(2,3),g.pick(['','E','J']),2);if(!route.includes('L'))return null;return {...seq(g,route.replaceAll('L','RRR')),shape:route,ban:['turnLeft']}},
 // The thing you need is down a side road, so you come back the same way.
 detour:g=>{const n=g.int(1,3),s=side(g),o=s==='L'?'R':'L',thing=g.pick([['K','OFF'],['E','F'],['a','GF'],['P','FHF']]),route=walk(g,1,2)+s+'F'.repeat(n)+thing[0]+'RR'+'F'.repeat(n)+s+thing[1]+g.pick(['','F',side(g)+'F',o+'FF'])+'W';return {...seq(g,route),back:true}},
 // Two roads reach the fountain. Only the short one fits in the budget.
 budget:g=>{const s=side(g),o=s==='L'?'R':'L',w=g.int(2,4),h=g.int(2,3),head=walk(g,1,2),mid=g.pick(['','E','J','EF'+o+'F','J'+o+'F',o+'FE',o+'FJ','KFOF','EFJ','PFHF']);const short=head+mid+s+'F'.repeat(h),end=o+walk(g)+g.pick(['','E','J',s+'F',o+'F'])+'W';return {...seq(g,short+end),routes:[short+end+'|'+head+mid+'F'.repeat(w)+s+'F'.repeat(h)+s+'F'.repeat(w)],budget:true}},
 debug:(g,p)=>{const base=p.of(g);if(!base)return null;return {...base,repair:true}},
 decide:(g,p)=>chain(g,p.use||g.pick(p.from),p),
 bridge:(g,p)=>bridge(g,p.n||2,p.joins||['&&','||'],p.extra?g.pick(p.extra):[]),
 count:(g,p)=>{const body=p.body||g.pick(['FLFR','FRJL','FE','JF','FEF','FLFRF','JLFR','FFLFR','FELFR','FJ','FLFFR','JE','FLJR']);return chain(g,['count'],{...p,n:7,body,start:p.start??g.pick(['','F','L','RF','FL','FR']),end:p.end??g.pick(['F','LF','RF','FF','FLF','EF','FRFF'])})},
 counts:g=>{const a=g.pick(['F','FLFR','FE','JF']),b=g.pick(['F','FRFL','FE','JF']),n=g.int(2,4),m=g.int(2,4),mid=g.pick(['L','R','LF','RF','JL','ER']);return {tree:[times(n,doing(a)),...doing(mid),times(m,doing(b)),...doing('W')],routes:[a.repeat(n)+mid+b.repeat(m)+'W']}},
 until:(g,p)=>{const body=p.body||g.pick(['FLFR','FE','FJ','JF','FELFR','FEF','FFLFR','FJLFR','JLFR','JEF','FLFFR','JLJR']);return until(g,doing(body),[1,2,3].map(n=>body.repeat(n)),g.pick(['','F','L','R','FL']))},
 sense:(g,p)=>{ // one choice inside a loop, on roads nobody has seen before
  const kinds={
   puddle:[[when(ask('isPuddleAhead'),doing('J'),doing('F'))],()=>Array.from({length:g.int(2,4)},()=>g.pick(['F','J','F'])).join('')],
   food:[[...doing('F'),when(ask('isOnFood'),doing('E'))],()=>Array.from({length:g.int(3,5)},()=>g.pick(['F','FE'])).join('')],
   both:[[when(ask('isPuddleAhead'),doing('J'),doing('F')),when(ask('isOnFood'),doing('E'))],()=>Array.from({length:g.int(2,4)},()=>g.pick(['F','FE','J','JE'])).join('')],
   corner:[[when(ask('isPathClear'),doing('F'),doing(p.s))],()=>snake(g,g.int(1,3),()=>p.s,4)],
   snake:[[when(ask('isPathClear'),doing('F'),[when(ask('isPathClearLeft'),doing('L'),doing('R'))])],()=>snake(g,g.int(2,4),()=>side(g),3)],
   feast:[[when(ask('isOnFood'),doing('E')),when(ask('isPathClear'),doing('F'),[when(ask('isPathClearLeft'),doing('L'),doing('R'))])],()=>snake(g,g.int(2,3),()=>side(g),3).replace(/F(?=F|L|R)/g,c=>g.chance(.35)?'FE':c)],
   hop:[[when(ask('isPathClear'),doing('F'),[when(ask('isPuddleAhead'),doing('J'),doing(p.s))])],()=>snake(g,g.int(1,2),()=>p.s,3).replace(/F(?=F|L|R)/g,c=>g.chance(.4)?'FJ':c)]
  }
  const [body,road]=kinds[p.kind],start=g.pick(['','F','L','R','FL','FR','LF','RF','FF'])
  return until(g,body,[road(),road(),road(),road()],start)}
}

// ---------- the plan of each world: [family, how many, settings, concept taught first]
const two=['&&','||']
const plan=[
 [[['fountain',1,{n:0},'order'],['fountain',2,{n:1},'turn'],['fountain',2,{n:2}],['snack',4,{},'eat'],['puddle',4,{},'jump'],['parcel',3,{},'carry'],['door',3,{},'door'],['debug',1,{of:g=>make.fountain(g,{n:2})},'debug']],
  [['lever',4,{},'lever'],['fountain',3,{}],['snack',3,{k:2}],['puddle',3,{k:2}],['door',4,{n:3}],['parcel',3,{n:3}]],
  [['mix',8,{k:2}],['noleft',4,{},'limits'],['detour',4,{}],['budget',4,{},'budget']],
  [['debug',10,{of:g=>g.pick([()=>make.mix(g,{k:2}),()=>make.door(g,{}),()=>make.snack(g,{k:2}),()=>make.lever(g,{})])()}],['detour',5,{}],['mix',5,{k:3}]],
  [['budget',5,{}],['noleft',3,{}],['mix',4,{k:3}],['debug',3,{of:g=>make.mix(g,{k:3})}]],
  [['mix',5,{k:4}]]],
 [[['decide',2,{use:['puddle']},'if'],['decide',3,{use:['food']}],['decide',3,{use:['fork']},'else'],['decide',3,{use:['not']},'not'],['decide',2,{use:['side']}],['bridge',4,{joins:['&&']},'and'],['bridge',3,{joins:['||']},'or']],
  [['decide',4,{use:['three']},'elseif'],['decide',4,{from:[['puddle','puddle'],['puddle','food'],['food','puddle']]}],['decide',4,{from:[['fork','side'],['not','side'],['side','fork'],['side','side']]}],['bridge',4,{joins:two}],['decide',4,{from:[['either'],['either','food'],['either','puddle']]}]],
  [['decide',4,{from:[['lock'],['lock','food'],['food','lock']]}],['decide',8,{from:[['food','fork','puddle'],['puddle','side'],['three','food'],['puddle','three'],['fork','food'],['side','puddle','food']]}],['bridge',4,{joins:two,extra:[['food'],['puddle']]}],['bridge',4,{n:3,joins:two},'mixed']],
  [['debug',10,{of:g=>g.pick([()=>make.decide(g,{from:[['puddle','food'],['three'],['fork','food'],['not','puddle'],['either']]}),()=>make.bridge(g,{n:2}),()=>make.bridge(g,{n:3})])()}],['bridge',5,{n:3}],['decide',5,{from:[['three','puddle'],['lock','puddle'],['either','side'],['three','three']]}]],
  [['bridge',5,{n:3,extra:[['food'],['puddle'],['fork']]}],['decide',6,{from:[['puddle','food','side'],['lock','side'],['either','three'],['three','side'],['food','three','food']]}],['debug',4,{of:g=>make.bridge(g,{n:3,extra:[['food'],['side']]})}]],
  [['bridge',5,{n:3,extra:[['side'],['not'],['fork'],['puddle'],['food']]}]]],
 [[['count',1,{body:'F',start:'',end:''},'repeat'],['count',5,{}],['decide',4,{use:['clear'],free:1},'while'],['until',5,{},'until'],['decide',3,{use:['wait'],free:1},'wait'],['decide',2,{use:['seek'],free:1}]],
  [['count',5,{}],['counts',5,{}],['decide',5,{from:[['clear','clear'],['seek','clear'],['clear','seek']]}],['decide',5,{from:[['wait','clear'],['clear','wait'],['wait','seek'],['seek','wait']]}]],
  [['sense',4,{kind:'puddle'},'inside'],['sense',4,{kind:'food'}],['sense',4,{kind:'corner'}],['sense',3,{kind:'both'}],['until',5,{}]],
  [['debug',10,{of:g=>g.pick([()=>make.count(g,{}),()=>make.until(g,{}),()=>make.counts(g,{}),()=>make.sense(g,{kind:g.pick(['puddle','food','both']),s:side(g)}),()=>make.decide(g,{from:[['clear','seek'],['wait','clear']]})])()}],['sense',5,{kind:'snake'}],['decide',5,{from:[['clear','puddle'],['seek','side'],['clear','fork'],['wait','three']]}]],
  [['sense',4,{kind:'hop'}],['sense',4,{kind:'feast'}],['decide',3,{from:[['clear','food','clear'],['seek','puddle'],['wait','side']]}],['debug',4,{of:g=>make.sense(g,{kind:g.pick(['snake','feast','hop']),s:side(g)})}]],
  [['sense',5,{kind:'feast'}]]],
 ...plans,...plans7,plan10,plan11,plan12,plan13,plan14
]
export const bands=[20,20,20,20,15,5]

function calls(tree,out=new Set()){const look=x=>{if(!x||typeof x!=='object')return;if((x.k==='call'||x.k==='ask')&&x.name)out.add(x.name);for(const v of Array.isArray(x)?x:Object.values(x))look(v)};look(tree);return out}
// A change can leave a program that means nothing, such as a number in the place of a list. That is not a mistake to repair.
const fails=(level,t)=>{try{return !trial({...level,most:0},t).ok}catch(e){if(e instanceof TypeError)return false;throw e}}
// A broken program still has to be a program: the three languages must accept it.
const writable=t=>['kotlin','java','rust'].every(l=>{try{parse(print(t,l).text,l);return true}catch(e){if(e.text)return false;if(/no direct translation/.test(e.message))return false;throw e}})
const shapes=tree=>new Set(lists(tree).flat().map(s=>s.k).filter(k=>k!=='call'))
function one(world,n,band,[family,,settings,concept],made){
 for(let attempt=0;attempt<6000;attempt++){
  const g=tools(random(`${version}/${world}/${n}/${attempt}`)),p={...settings,s:g.pick(['L','R'])},raw=make[family](g,p);if(!raw)continue
  const d=g.int(0,3),places=raw.places||[],late=world>3
  for(const [i,r] of raw.routes.entries()){
   const roads=r.split('|')
   for(const flags of raw.cases||[null]){const q=carve(roads,{d,back:raw.back,flags,bridge:flags?truth(raw.rule,flags):true,nums:raw.nums?.[i],say:raw.says?.[i],open:raw.opens?.[i]});if(!q){places.length=0;break}places.push(q)}
   if(!places.length)break
  }
  if(!places.length||places.length>16)continue
  // Every place must look different, or it would test nothing new.
  if(new Set(places.map(q=>JSON.stringify(q))).size!==places.length)continue
  const level={id:`w${world}-${String(n).padStart(3,'0')}`,v:version,world,n,band,family,places,ref:raw.tree,...(raw.looks?{looks:raw.looks}:{})}
  // A clock: working one after the other must take too long on some map. The time allowed is halfway, or one moment more than needed when clock is 2.
  if(raw.clock){let gap=0;for(const q of places){const w=record(q,raw.tree,'kotlin',{keep:false}).world,free=w.work-w.time;gap=Math.max(gap,free);q.time=w.time+(raw.clock===2?1:Math.max(1,free>>1))}if(gap<3)continue}
  if(raw.wrong?.some(f=>trial({...level,most:0},f(raw.tree)).ok))continue
  let start=null,bug=''
  if(raw.repair){const bad=mistakes(raw.tree,world>6).filter(([,t])=>fails(level,t));if(!bad.length)continue
   // Later worlds repair their own ideas. A lost turn is a problem of the first gardens.
   const deep=late?bad.filter(([k])=>settings.bugs?settings.bugs.includes(k):!['turn','missing','extra','order'].includes(k)):bad;if(!deep.length&&(settings.bugs||g.chance(.8)))continue;const pool=deep.length?deep:bad,kind=world>6&&g.pick([...new Set(pool.map(b=>b[0]))]);[bug,start]=g.pick(kind?pool.filter(b=>b[0]===kind):pool);if(world>9&&!writable(start))continue}
  let key=[raw.repair?'fix-'+bug:raw.ban?'noleft':raw.budget?'budget':'',raw.shape?shape([raw.shape]):shape(raw.routes),world===1?'':print(raw.tree,'kotlin').text.replace(/turn(Left|Right)/g,'turn').replace(/isPathClear(Left|Right)/g,'side').replace(/\d+/g,'n')].join('~')
  if(raw.sig)key=raw.sig;if(made.has(key))continue
  // From world 4 on, the same program may open at most a few levels, so the maps are not the only difference.
  const same=raw.repair?'fix'+bug+raw.core:raw.core,times_=late?made.get(same)||0:0;if(late&&times_>=(raw.places&&world<12?5:raw.repair?1:settings.same||2))continue
  const names=calls(raw.tree),doors=[...names].some(x=>['pickUp','openDoor'].includes(x))
  const allow=[...new Set([...everyday,...names,...(world===2&&!raw.cases?['isPathClear']:[])])].filter(a=>!raw.ban?.includes(a))
  if(raw.budget){const best=solve(places[0],allow.filter(a=>api[a][0]==='do'));if(!best||best.length!==trial(level,raw.tree).actions)continue;level.budget=best.length}
  const kinds=shapes(raw.tree),total=size(raw.tree),forms=[...(world>1?['if']:[]),...(world>2?['repeat','while']:[])].filter(f=>world<3||kinds.has(f)||f!=='if')
  Object.assign(level,{concept:concept||'',concepts:conceptsOf(raw,family,kinds,names),allow,forms,most:world===3?total+1:late?total+(raw.slack||(world===4&&kinds.has('if')?3:world===5?2:1)):0,start,bug,rule:raw.rule||null,parts:world===1?[]:family==='sense'?[p.kind]:raw.parts||[],repair:!!raw.repair,ban:raw.ban||(world>4?Object.keys(api).filter(a=>api[a][0]!=='do'&&!names.has(a)&&(a!=='readList'||world>6)):[]),shape:key,minutes:[2,3,5,7,9,12][band],code:world>4||undefined,fn:raw.fn,need:raw.need,notes:late?raw.notes||[]:undefined})
  if(raw.flat&&unrolled(raw.tree)<=level.most||raw.inline&&inlined(raw.tree)<=level.most)continue
  const good=trial(level,raw.tree);if(!good.ok)continue
  // The limit of looks comes from the reference: half a lap to spare, so one whole lap more does not fit.
  if(raw.tight&&!raw.repair){const cost=places.map(q=>record(q,raw.tree,'kotlin',{keep:false}).world.looks||0),laps=places.map(q=>Object.values(q.signs).filter(Array.isArray).at(-1).length);level.looks=Math.max(...cost)+(Math.min(...laps)>>1);level.notes.push(['looks',String(level.looks)])}
  level.par={actions:good.actions,blocks:total}
  // A fixed route copied from one place must not pass a level about choosing or repeating.
  if(world>1){const only=solve(places[0],allow.filter(a=>api[a][0]==='do'));if(!only||trial(level,route(places[0],only)).ok)continue}
  made.set(key,1);if(late)made.set(same,times_+1);return level
 }
 throw Error(`no level for w${world}-${n} ${family} ${JSON.stringify(settings)}`)
}
function conceptsOf(raw,family,kinds,names){
 const out=[],c=JSON.stringify(raw.tree);if(raw.repair)out.push('debug');if(raw.about)return [...new Set([...out,...raw.about])].slice(0,4);if(raw.budget)out.push('budget')
 if(kinds.has('repeat'))out.push('repeat');if(kinds.has('while'))out.push(kinds.has('if')?'inside':'while')
 if(kinds.has('if'))out.push('if');if(c.includes('"&&"'))out.push('and');if(c.includes('"||"'))out.push('or');if(c.includes('"not"'))out.push('not')
 if(!kinds.size)out.push('order');if(names.has('openDoor'))out.push('door');if(names.has('pull'))out.push('lever');if(names.has('drop'))out.push('carry')
 return [...new Set(out)].slice(0,4)
}
const ready={}
export function levelsOf(world){
 if(!plan[world-1])return []
 if(!ready[world]){const made=new Map(),out=[];let n=1;plan[world-1].forEach((rows,band)=>{for(const row of rows)for(let i=0;i<row[1];i++)out.push(one(world,n++,band,i?[...row.slice(0,3)]:row,made))});ready[world]=out}
 return ready[world]
}
export const playable=plan.length
export const byId=id=>{const m=/^w(\d+)-(\d+)$/.exec(id);return m&&levelsOf(+m[1])[m[2]-1]}
export {concepts,families,worlds,proofs}
export const demo=(road,more)=>more?.duo?pair(road,more.duo,more):carve(road.split('|'),{d:1,...more})
