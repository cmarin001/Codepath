// Level definitions. A level is drawn from a route: the same letters build the map, the rules and the reference program.
// Route letters: F walk  L R turn  J jump  E food  K key  O open the door ahead  P parcel  H house  W fountain
// a b c levers  G gate ahead  T timed gate ahead  Z rest  d a door left closed  q a puddle left alone  B bridge ahead
import {size,print} from './quest-lang.js'
import {build,solve} from './quest-world.js'
import {trial} from './quest-check.js'
import {concepts,families,worlds,proofs} from './quest-text.js'
export const version=1

const call=name=>({k:'call',name}),ask=name=>({k:'ask',name}),not=a=>({k:'not',a}),bin=(op,a,b)=>({k:'bin',op,a,b})
const when=(c,then,other=null)=>({k:'if',c,then,else:other}),during=(c,body)=>({k:'while',c,body}),times=(n,body)=>({k:'repeat',n:{k:'num',v:n},body})
const act={F:'moveForward',L:'turnLeft',R:'turnRight',J:'jump',E:'eat',K:'pickUp',O:'openDoor',P:'pickUp',H:'drop',W:'drink',a:'pull',b:'pull',c:'pull',Z:'rest'}
const doing=route=>[...route].filter(c=>act[c]).map(c=>call(act[c]))
function random(text){let h=2166136261;for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619);return ()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
const tools=r=>({int:(a,b)=>a+Math.floor(r()*(b-a+1)),pick:a=>a[Math.floor(r()*a.length)],chance:p=>r()<p,
 // A written-out shuffle. Sorting with a random comparison gives other levels in other browsers.
 mix:a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}})

// Draws one or more routes that share a start. Returns null when a route touches itself, so no shortcut appears by accident.
function carve(routes,{d=1,back=false,bridge=true,flags}={}){
 const cells=new Map([['0,0','.']]),links=new Set(),step=[[0,-1],[1,0],[0,1],[-1,0]]
 let wait=0,order=''
 for(const [ri,route] of routes.entries()){
  const again=ri>0;let x=0,y=0,h=d,t=0,plan=''
  const at=(n=1)=>(x+step[h][0]*n)+','+(y+step[h][1]*n),free=k=>!cells.has(k)
  for(const c of route){
   if(c==='L')h=(h+3)%4;else if(c==='R')h=(h+1)%4
   else if(c==='F'){const k=at(),old=cells.get(k);if(old===undefined)cells.set(k,'.');else if(old==='~'||!back&&!again&&!'DGT=%'.includes(old))return null;links.add([x+','+y,k].sort().join('|'));[x,y]=k.split(',').map(Number);if(old==='T')wait=t}
   else if(c==='J'){const m=at(),k=at(2);if(!(again&&cells.get(m)==='~')&&(!free(m)||!free(k)))return null;cells.set(m,'~');if(free(k))cells.set(k,'.');links.add([x+','+y,m].sort().join('|'));links.add([m,k].sort().join('|'));[x,y]=k.split(',').map(Number)}
   else if('OGTBSdq'.includes(c)){const k=at();if(!free(k)){if(again)continue;return null}cells.set(k,{O:'D',d:'D',G:'G',T:'T',B:'=',S:'%',q:'~'}[c]);links.add([x+','+y,k].sort().join('|'))}
   else if(c!=='Z'){const k=x+','+y,put={E:'f',K:'k',P:'p',H:'H',W:'W'}[c]||c;if(cells.get(k)!=='.'&&!(again&&cells.get(k)===put))return null;cells.set(k,put);if('abc'.includes(c))plan+=c}
   if(act[c])t++
  }
  order=plan||order
 }
 const xs=[...cells.keys()].map(k=>k.split(',').map(Number)),x0=Math.min(...xs.map(p=>p[0])),y0=Math.min(...xs.map(p=>p[1])),w=Math.max(...xs.map(p=>p[0]))-x0+1,h=Math.max(...xs.map(p=>p[1]))-y0+1
 if(w>9||h>8)return null
 for(const [x,y] of xs)for(const [a,b] of [[1,0],[0,1]]){const k=(x+a)+','+(y+b);if(cells.has(k)&&!links.has([x+','+y,k].sort().join('|')))return null}
 const rows=Array.from({length:h+2},()=>Array(w+2).fill('#'));for(const [k,c] of cells){const [x,y]=k.split(',').map(Number);rows[y-y0+1][x-x0+1]=c}
 return {rows:rows.map(r=>r.join('')),x:1-x0,y:1-y0,d,...(wait?{wait}:{}),...(order?{order}:{}),...(flags?{flags,bridge}:{})}
}
const mirror=s=>s.replace(/[LR]/g,c=>c==='L'?'R':'L')
// Two levels are the same exercise when only lengths, side or direction change.
const shape=routes=>{const s=routes.map(r=>r.replace(/F+/g,'F')).join('/'),m=mirror(s);return s<m?s:m}

// ---------- pieces: a decision or loop, the code that handles it, and every situation it can meet
const walk=(g,min=1,max=3)=>'F'.repeat(g.int(min,max)),side=g=>g.pick(['L','R'])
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
function mistakes(tree){
 const out=[],change=(kind,f)=>{const t=clone(tree);f(lists(t));out.push([kind,t])},all=lists(tree)
 all.forEach((l,i)=>l.forEach((s,j)=>{
  if(s.k==='call'){
   if(s.name.startsWith('turn'))change('turn',a=>a[i][j].name=s.name==='turnLeft'?'turnRight':'turnLeft')
   if(s.name!=='drink')change('missing',a=>a[i].splice(j,1))
   if(s.name==='moveForward')change('extra',a=>a[i].splice(j,0,call(s.name)))
   if(l[j+1]?.k==='call'&&l[j+1].name!==s.name&&l[j+1].name!=='drink')change('order',a=>a[i].splice(j,2,a[i][j+1],a[i][j]))
  }
  if(s.k==='if'){if(s.else)change('branches',a=>{const x=a[i][j];[x.then,x.else]=[x.else,x.then]});if(s.c.k==='not')change('not',a=>a[i][j].c=a[i][j].c.a);if(s.c.k==='bin')change('operator',a=>a[i][j].c.op=s.c.op==='&&'?'||':'&&')}
  if(s.k==='repeat'){change('count',a=>a[i][j].n.v++);change('count',a=>a[i][j].n.v--)}
  if(s.k==='while'){change('until',a=>a[i][j].c=s.c.k==='not'?s.c.a:not(a[i][j].c));if(s.body.length>1)change('outside',a=>{const x=a[i][j].body.pop();a[i].splice(j+1,0,x)});if(s.c.k==='bin')change('operator',a=>a[i][j].c.op='||')}
 }))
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
  [['sense',5,{kind:'feast'}]]]
]
export const bands=[20,20,20,20,15,5]

function calls(tree,out=new Set()){const look=x=>{if(!x||typeof x!=='object')return;if((x.k==='call'||x.k==='ask')&&x.name)out.add(x.name);for(const v of Array.isArray(x)?x:Object.values(x))look(v)};look(tree);return out}
const shapes=tree=>new Set(lists(tree).flat().map(s=>s.k).filter(k=>k!=='call'))
function one(world,n,band,[family,,settings,concept],made){
 for(let attempt=0;attempt<6000;attempt++){
  const g=tools(random(`${version}/${world}/${n}/${attempt}`)),p={...settings,s:g.pick(['L','R'])},raw=make[family](g,p);if(!raw)continue
  const d=g.int(0,3),places=[]
  for(const r of raw.routes){
   const roads=r.split('|')
   for(const flags of raw.cases||[null]){const q=carve(roads,{d,back:raw.back,flags,bridge:flags?truth(raw.rule,flags):true});if(!q){places.length=0;break}places.push(q)}
   if(!places.length)break
  }
  if(!places.length||places.length>16)continue
  // Every place must look different, or it would test nothing new.
  if(new Set(places.map(q=>JSON.stringify(q))).size!==places.length)continue
  const level={id:`w${world}-${String(n).padStart(3,'0')}`,v:version,world,n,band,family,places,ref:raw.tree}
  let start=null,bug=''
  if(raw.repair){const bad=mistakes(raw.tree).filter(([,t])=>!trial({...level,most:0},t).ok);if(!bad.length)continue;[bug,start]=g.pick(bad)}
  const key=[raw.repair?'fix-'+bug:raw.ban?'noleft':raw.budget?'budget':'',raw.shape?shape([raw.shape]):shape(raw.routes),world===1?'':print(raw.tree,'kotlin').text.replace(/turn(Left|Right)/g,'turn').replace(/isPathClear(Left|Right)/g,'side').replace(/\d+/g,'n')].join('~')
  if(made.has(key))continue
  const names=calls(raw.tree),doors=[...names].some(x=>['pickUp','openDoor'].includes(x))
  const allow=[...new Set([...everyday,...names,...(world===2&&!raw.cases?['isPathClear']:[])])].filter(a=>!raw.ban?.includes(a))
  if(raw.budget){const best=solve(places[0],allow.filter(a=>!a.startsWith('is')));if(!best||best.length!==trial(level,raw.tree).actions)continue;level.budget=best.length}
  const kinds=shapes(raw.tree),forms=[...(world>1?['if']:[]),...(world>2?['repeat','while']:[])].filter(f=>world<3||kinds.has(f)||f!=='if')
  Object.assign(level,{concept:concept||'',concepts:conceptsOf(raw,family,kinds,names),allow,forms,most:world===3?size(raw.tree)+1:0,start,bug,rule:raw.rule||null,parts:world===1?[]:family==='sense'?[p.kind]:raw.parts||[],repair:!!raw.repair,ban:raw.ban||[],shape:key,minutes:[2,3,5,7,9,12][band]})
  const good=trial(level,raw.tree);if(!good.ok)continue
  level.par={actions:good.actions,blocks:size(raw.tree)}
  // A fixed route copied from one place must not pass a level about choosing or repeating.
  if(world>1){const only=solve(places[0],allow.filter(a=>!/^(is|has)/.test(a)));if(!only||trial(level,only.map(call)).ok)continue}
  made.add(key);return level
 }
 throw Error(`no level for w${world}-${n} ${family} ${JSON.stringify(settings)}`)
}
function conceptsOf(raw,family,kinds,names){
 const out=[],c=JSON.stringify(raw.tree);if(raw.repair)out.push('debug');if(raw.budget)out.push('budget')
 if(kinds.has('repeat'))out.push('repeat');if(kinds.has('while'))out.push(kinds.has('if')?'inside':'while')
 if(kinds.has('if'))out.push('if');if(c.includes('"&&"'))out.push('and');if(c.includes('"||"'))out.push('or');if(c.includes('"not"'))out.push('not')
 if(!kinds.size)out.push('order');if(names.has('openDoor'))out.push('door');if(names.has('pull'))out.push('lever');if(names.has('drop'))out.push('carry')
 return [...new Set(out)].slice(0,4)
}
const ready={}
export function levelsOf(world){
 if(!plan[world-1])return []
 if(!ready[world]){const made=new Set(),out=[];let n=1;plan[world-1].forEach((rows,band)=>{for(const row of rows)for(let i=0;i<row[1];i++)out.push(one(world,n++,band,i?[...row.slice(0,3)]:row,made))});ready[world]=out}
 return ready[world]
}
export const playable=plan.length
export const byId=id=>{const m=/^w(\d+)-(\d+)$/.exec(id);return m&&levelsOf(+m[1])[m[2]-1]}
export {concepts,families,worlds,proofs}
export const demo=route=>carve([route],{d:1})
