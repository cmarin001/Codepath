// Families of worlds 4 to 6: nested logic, variables and functions. Each one returns the routes, the program and what the guard and the signs say.
import {parse,size} from './quest-lang.js'
import {build} from './quest-world.js'
import {ask,bin,call,carve,doing,during,mirror,not,side,times,walk,when} from './quest-draw.js'

const V=name=>({k:'var',name}),N=v=>({k:'num',v}),read=ask('readSign')
const val=(name,value,type='int')=>({k:'let',name,mut:false,type,value}),box=(name,value,type='int')=>({k:'let',name,mut:true,type,value})
const set=(name,op,value)=>({k:'set',name,op,value}),many=(n,body)=>({k:'repeat',n,body}),say=arg=>({k:'call',name:'say',arg})
const fn=(name,params,ret,body)=>({k:'fn',name,params:params.map(p=>{const [n,type='int']=p.split(':');return {name:n,type}}),ret,body}),run=(name,...args)=>({k:'run',name,args}),give=value=>({k:'return',value})
export const bare=x=>JSON.parse(JSON.stringify(x,(k,v)=>k==='line'?undefined:v))
// A calculation written once: the text goes to the mission, the tree to the program and the result to the map.
const math=text=>bare(parse(`var n = 0\nvar a = 0\nvar b = 0\nvar c = 0\nvar t = 0\nprintln(${text})`,'kotlin').at(-1).value)
export function calc(e,env){
 if(e.k==='num'||e.k==='bool')return e.v;if(e.k==='var')return env[e.name]
 const a=calc(e.a,env),b=calc(e.b,env)
 return {'+':a+b,'-':a-b,'*':a*b,'/':Math.trunc(a/b),'%':a%b,'>':a>b,'<':a<b,'>=':a>=b,'<=':a<=b,'==':a===b,'!=':a!==b,'&&':a&&b,'||':a||b}[e.op]
}
export const other=s=>s==='L'?'R':'L',spread=(list,n=3)=>new Set(list).size>=Math.min(n,list.length)
const bends=(g,min,max,s)=>Array.from({length:g.int(min,max)},()=>s||side(g))
const turning=(kind,s)=>kind==='both'?[when(ask('isPathClearLeft'),doing('L'),doing('R'))]:doing(s)
const until=c=>during(not(ask(c)),[]),loop=(c,body)=>({...until(c),body})
// Four different roads that fit on the map, drawn one by one.
const roads=(road)=>{const out=[];for(let i=0;i<160&&out.length<4;i++){const r=road();if(r&&!out.includes(r)&&carve([r],{d:0})&&carve([r],{d:1}))out.push(r)}return out.length===4?out:null}
const starts=['','F','FF','L','R','FL','FR','LF','RF','FLF','FRF']

// ---------- world 4
// A maze without loops. Keeping one paw on the wall visits it completely.
function maze(g,w,h){
 const rows=Array.from({length:h*2+1},()=>Array(w*2+1).fill('#')),seen=new Set(['0,0']),stack=[[0,0]];rows[1][1]='.'
 while(stack.length){
  const [x,y]=stack.at(-1),next=g.mix([[1,0],[-1,0],[0,1],[0,-1]]).find(([a,b])=>x+a>=0&&y+b>=0&&x+a<w&&y+b<h&&!seen.has([x+a,y+b]+''))
  if(!next){stack.pop();continue}
  const [a,b]=next;rows[y*2+1+b][x*2+1+a]='.';rows[(y+b)*2+1][(x+a)*2+1]='.';seen.add([x+a,y+b]+'');stack.push([x+a,y+b])
 }
 return rows
}
const wall=s=>{const [near,far]=s==='L'?['isPathClearLeft','isPathClearRight']:['isPathClearRight','isPathClearLeft'],o=other(s);return when(ask(near),doing(s+'F'),[when(ask('isPathClear'),doing('F'),[when(ask(far),doing(o+'F'),doing(o+o))])])}
const calls={L:'turnLeft',R:'turnRight'}

const worlds4={
 // A loop inside a counted loop.
 nest(g,p){
  const s=side(g),o=other(s),b=g.pick(p.inner||['F','FE','FJ','JF']),m=g.int(b.length>1?3:4,b.length>1?3:6),n=g.int(2,4)
  const lanes=p.lanes&&g.chance(.6),a=lanes?'':g.pick(['','','J','E']),c=lanes?'':g.pick([s,s+'F'+o,s+'FF'+o,s+'FE'+o,s+'J'+o,'E'+s,s+'FE'+s,s+'J'+s])
  const start=g.pick(starts),end=g.pick(['F','FF','E F'.replace(' ',''),s+'F',o+'F','FLF','FRF','FE'])
  const body=lanes?[times(m,doing(b)),...doing(s+'FF'+s),times(m,doing(b)),...doing(o+'FF'+o)]:[...doing(a),times(m,doing(b)),...doing(c)]
  const lap=lanes?b.repeat(m)+s+'FF'+s+b.repeat(m)+o+'FF'+o:a+b.repeat(m)+c
  return {tree:[...doing(start),times(lanes?2:n,body),...doing(end+'W')],routes:[start+lap.repeat(lanes?2:n)+end+'W'],about:['nest','repeat'],core:'nest'+(lanes?'lanes':a+'/'+c)+b,flat:true}
 },
 // Straights of unknown length inside a trip of known or unknown laps.
 legs(g,p){
  const s=side(g),laps=g.int(2,4),inner=g.pick(p.inner||['plain','food','stop']),corner=g.pick(p.corner||['one','both','plate','puddle','zigzag','door']),known=p.known??g.chance(.5)
  if(inner==='stop'&&(corner==='plate'||corner==='door')||!known&&(corner==='plate'||corner==='zigzag'||inner==='stop'))return null
  const step=[...doing('F'),...(inner==='food'?[when(ask('isOnFood'),doing('E'))]:[]),...(corner==='door'?[when(ask('isOnKey'),doing('K'))]:[])]
  const go=inner==='stop'?[loop('isOnFood',step),...doing('E')]:[during(ask('isPathClear'),step)]
  const turn={one:doing(s),both:turning('both'),plate:doing('E'+s),puddle:[when(ask('isPuddleAhead'),doing('J'),doing(s))],zigzag:[...doing(s),...go,...doing(other(s))],door:[when(bin('&&',ask('isDoorAhead'),ask('hasKey')),doing('O'),doing(s))]}[corner]
  const start=g.pick(['','F','L','R','FL','FR'])
  const road=()=>{
   let r='',key=0;const n=known?laps:g.int(2,4)
   const straight=()=>{let q='F'.repeat(g.int(1,4));if(inner==='food')q=q.replace(/F(?=F)/g,c=>g.chance(.4)?'FE':c);if(inner==='stop')q+='E';return q}
   for(let i=0;i<n;i++){
    let q=straight();if(corner==='door'&&!key&&g.chance(.6)&&q.length>1){q=q.replace('F','FK');key=1}
    r+=q
    if(!known&&i===n-1)break
    if(corner==='one')r+=s;if(corner==='both')r+=side(g);if(corner==='plate')r+='E'+s;if(corner==='puddle')r+=g.chance(.5)?'J':s
    if(corner==='zigzag')r+=s+straight()+other(s)
    if(corner==='door'){if(key){r+='O';key=0}else r+=(g.chance(.5)?'d':'')+s}
   }
   return start+r+(known?'F':'')+'W'
  }
  const parts=[inner==='food'?'food':inner==='stop'?'plates':'',{one:'corner',both:'snake',plate:'plate',puddle:'puddlebend',zigzag:'zigzag',door:'locked'}[corner]].filter(Boolean)
  const routes=roads(road);if(!routes)return null
  return {tree:[...doing(start),known?times(laps,[...go,...turn]):loop('hasReachedWater',[...go,...turn]),...doing(known?'FW':'W')],routes,notes:known?[[corner==='zigzag'?'pairs':'laps',String(laps)]]:[],parts,about:['legs',inner==='food'||corner!=='one'?'tree':'while'],core:'legs'+known+inner+corner}
 },
 // One decision tree, repeated. f food, p puddles, k a key before every door, m doors that may stay closed, 1 or 2 sides for the bends.
 tree(g,p){
  const kind=g.pick(p.from),has=c=>kind.includes(c),s=side(g),inside=has('f')&&g.chance(.5),both=has('2')
  const food=has('f')?[when(ask('isOnFood'),doing('E'))]:[],key=has('k')||has('m')?[when(ask('isOnKey'),doing('K'))]:[]
  let chain=turning(both?'both':'',s)
  if(has('k')||has('m'))chain=[when(has('m')?bin('&&',ask('isDoorAhead'),ask('hasKey')):ask('isDoorAhead'),doing('O'),chain)]
  if(has('p'))chain=[when(ask('isPuddleAhead'),doing('J'),chain)]
  const body=[...(inside?[]:food),...key,when(ask('isPathClear'),[...doing('F'),...(inside?food:[])],chain)]
  const start=g.pick(starts.slice(0,9))
  const road=()=>{let r='F',bag=0,turns=0,doors=0;const n=g.int(5,8);for(let i=0;i<n;i++){
   const way=g.pick(['F','F',...(has('f')?['FE','FE']:[]),...(has('p')?['J']:[]),'turn','turn',...(has('k')||has('m')?['key','door']:[])])
   if(way==='turn'){if(/[LR]$/.test(r)||bag&&g.chance(.3))continue;r+=(both?side(g):s)+'F';turns++}
   else if(way==='key'){if(bag||!r.endsWith('F'))continue;r+='KF';bag=1}
   else if(way==='door'){if(!/[FJKE]$/.test(r))continue;if(bag){r+='OF';bag=0;doors++}else if(has('m')){r+='d'+(both?side(g):s)+'F';turns++;doors++}}
   else if(way==='J'){if(/J$/.test(r))continue;r+='J'}else r+=way
  }return turns&&(doors||!has('k')&&!has('m'))&&(!has('p')||r.includes('J'))?start+r+'W':null}
  const routes=roads(road);if(!routes)return null
  return {tree:[...doing(start),loop('hasReachedWater',body),...doing('W')],routes,parts:[has('f')&&'food',has('p')&&'puddle',has('k')&&'doors',has('m')&&'locked',both?'snake':'corner'].filter(Boolean),about:['tree','inside',...(has('m')?['and']:[])],core:'tree'+kind+inside}
 },
 maze(g,p){
  const kind=g.pick(p.from),s=side(g),[w,h]=g.pick(kind==='big'?[[5,4]]:[[4,3],[5,3],[4,4],[3,4]])
  const small=[...doing(s),loop('isPathClear',doing(other(s))),...doing('F')]
  const body=kind==='short'?small:[...(kind==='food'?[when(ask('isOnFood'),doing('E'))]:[]),...(kind==='door'?[when(ask('isOnKey'),doing('K')),when(bin('&&',ask('isDoorAhead'),ask('hasKey')),doing('O'))]:[]),wall(s)]
  const places=[]
  for(let i=0;i<(kind==='big'?3:4);i++){
   const rows=maze(g,w,h),ends=[];rows.forEach((r,y)=>r.forEach((c,x)=>{if(c==='.'&&x%2&&y%2&&(x>1||y>1)&&[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>rows[y+b][x+a]!=='#').length===1)ends.push([x,y])}))
   if(ends.length<2)return null
   const [wx,wy]=g.pick(ends);rows[wy][wx]='W'
   const place={rows:rows.map(r=>r.join('')),x:1,y:1,d:g.int(0,3)},walked=[]
   // Follows the wall once to know which squares the walk really visits before the fountain.
   const w_=build(place),paw=s==='L'?['isPathClearLeft','isPathClearRight']:['isPathClearRight','isPathClearLeft'];let dead=0
   for(let k=0;k<400&&!w_.ask('hasReachedWater');k++){for(const c of w_.ask(paw[0])?s+'F':w_.ask('isPathClear')?'F':w_.ask(paw[1])?other(s)+'F':(dead++,other(s)+other(s))){w_.act(c==='F'?'moveForward':calls[c])}walked.push([w_.state.x,w_.state.y])}
   if(!dead||walked.length<8)return null
   const free=walked.filter(([x,y])=>rows[y][x]==='.'&&(x>1||y>1))
   if(kind==='food')for(const [x,y] of g.mix(free).slice(0,g.int(2,3)))rows[y][x]='f'
   if(kind==='door'){const [kx,ky]=g.pick(free.slice(0,Math.ceil(free.length/2)));rows[ky][kx]='k';const gate=walked.findLast(([x,y])=>rows[y][x]==='.'&&(x+y)%2===1);if(!gate)return null;rows[gate[1]][gate[0]]='D'}
   place.rows=rows.map(r=>r.join(''));places.push(place)
  }
  return {tree:[loop('hasReachedWater',body),...doing('W')],routes:[],places,parts:[s==='L'?'leftwall':'rightwall',...(kind==='food'?['food']:kind==='door'?['doors']:kind==='short'?['compact']:[])],about:['hand','tree'],core:'maze'+kind,sig:kind+places[0].rows.join('/'),slack:kind==='short'?1:3}
 }
}

// ---------- world 5
const gate='YG' // the guard and the gate he opens
const tails=(g,s)=>g.pick([s+'F',s+'FF',s+'F'+other(s)+'F',s+'FE'+'F',s+'J',s+'F'+s+'F',s+'FFEF'])
export const pick4=(g,make,ok)=>{const out=[];for(let i=0;i<60&&out.length<4;i++){const x=make();if(x&&!out.some(y=>JSON.stringify(y)===JSON.stringify(x)))out.push(x)}return out.length>2&&ok(out)?out:null}
// Walking code on roads that may bend. The work for one square stays with the step.
const stroll=(kind,s,step,extra=[])=>kind==='none'&&!extra.length?step:kind==='none'?[{...extra[0],else:step}]:[when(ask('isPathClear'),step,extra.length?[{...extra[0],else:turning(kind,s)}]:turning(kind,s))]
export const winding=(g,kind,s,tokens)=>{let r=tokens[0];for(const t of tokens.slice(1))r+=(kind!=='none'&&g.chance(.35)?kind==='both'?side(g):s:'')+t;return r}

const folds={ // before the loop, at each sign, the answer, and the same thing on a list
 sum:[[box('t',N(0))],[set('t','+',read)],'t',l=>l.reduce((a,b)=>a+b,0)],
 max:[[box('t',N(0))],[val('n',read),when(math('n > t'),[set('t','',V('n'))])],'t',l=>Math.max(...l)],
 min:[[box('t',N(100))],[val('n',read),when(math('n < t'),[set('t','',V('n'))])],'t',l=>Math.min(...l)],
 even:[[box('c',N(0))],[when(bin('==',bin('%',read,N(2)),N(0)),[set('c','+',N(1))])],'c',l=>l.filter(n=>n%2===0).length],
 big:[[box('c',N(0))],[when(bin('>',read,N(5)),[set('c','+',N(1))])],'c',l=>l.filter(n=>n>5).length],
 bigsum:[[box('t',N(0))],[val('n',read),when(math('n > 5'),[set('t','+',V('n'))])],'t',l=>l.filter(n=>n>5).reduce((a,b)=>a+b,0)],
 last:[[box('t',N(0))],[set('t','',read)],'t',l=>l.at(-1)],
 product:[[box('t',N(1))],[set('t','*',read)],'t',l=>l.reduce((a,b)=>a*b,1)],
 twice:[[box('t',N(0))],[set('t','+',bin('*',read,N(2)))],'t',l=>l.reduce((a,b)=>a+b*2,0)],
 rise:[[box('c',N(0)),box('t',N(100))],[val('n',read),when(math('n > t'),[set('c','+',N(1))]),set('t','',V('n'))],'c',l=>l.filter((n,i)=>i&&n>l[i-1]).length],
 average:[[box('t',N(0)),box('c',N(0))],[set('t','+',read),set('c','+',N(1))],'t / c',l=>Math.trunc(l.reduce((a,b)=>a+b,0)/l.length)],
 range:[[box('a',N(0)),box('b',N(100))],[val('n',read),when(math('n > a'),[set('a','',V('n'))]),when(math('n < b'),[set('b','',V('n'))])],'a - b',l=>Math.max(...l)-Math.min(...l)],
 second:[[box('a',N(0)),box('b',N(0))],[val('n',read),when(math('n > a'),[set('b','',V('a')),set('a','',V('n'))],[when(math('n > b'),[set('b','',V('n'))])])],'b',l=>{let a=0,b=0;for(const n of l)if(n>a){b=a;a=n}else if(n>b)b=n;return b}],
 share:[[box('a',N(0)),box('b',N(0))],[val('n',read),when(math('n % 2 == 0'),[set('a','+',V('n'))],[set('b','+',V('n'))])],'a * 10 + b',l=>l.filter(n=>n%2===0).reduce((a,b)=>a+b,0)*10+l.filter(n=>n%2).reduce((a,b)=>a+b,0)]
}
const worlds5={
 // One sign, one rule: the number becomes steps.
 sign(g,p){
  const rule=g.pick(p.rules),e=math(rule),b=g.pick(p.moves||['F']),s=side(g),start=g.pick(['','F','FF','LF','RF','FL','FR']),end=tails(g,s),top=b==='F'?7:3
  const maps=pick4(g,()=>{const n=g.int(1,20),r=calc(e,{n});return r>=1&&r<=top?[n,r]:null},l=>spread(l.map(x=>x[1])))
  if(!maps)return null
  return {tree:[...doing(start),val('n',read),many(e,doing(b)),...doing(end+'W')],routes:maps.map(([,r])=>start+'N'+b.repeat(r)+end+'W'),nums:maps.map(m=>[m[0]]),notes:[[b==='F'?'walk':'pattern',rule]],about:rule==='n'?['sign']:['sign','arith'],core:'sign'+rule+b}
 },
 // Counting on the way and telling the answer.
 tally(g,p){
  const what=g.pick(p.what||['food','steps','puddle','work']),bend=g.pick(p.bend||['none']),rule=g.pick(p.rules||['c']),e=math(rule),s=side(g),up=n=>set('c','+',N(n)),start=g.pick(['','F','L','R'])
  const step=what==='food'||what==='work'?[...doing('F'),when(ask('isOnFood'),[...doing('E'),up(1)])]:what==='steps'?[...doing('F'),up(1)]:doing('F')
  const extra=what==='puddle'||what==='work'?[when(ask('isPuddleAhead'),[...doing('J'),up(what==='work'?2:1)])]:[]
  const maps=pick4(g,()=>{const t=Array.from({length:g.int(3,7)},(_,i)=>what==='steps'?'F':what==='food'?g.pick(['F','FE']):what==='puddle'?i?g.pick(['F','J']):'F':i?g.pick(['F','FE','J']):'F');t.push('F');const c=t.reduce((n,x)=>n+({F:what==='steps'?1:0,FE:1,J:what==='work'?2:1}[x]),0);const r=calc(e,{c});return r<0?null:[winding(g,bend,s,t),r]},l=>spread(l.map(x=>x[1])))
  if(!maps)return null
  const end=g.pick(['F','FF','FLF','FRF','FEF'])
  return {tree:[...doing(start),box('c',N(0)),loop('isAtGuard',stroll(bend,s,step,extra)),say(e),...doing(end+'W')],routes:maps.map(m=>start+m[0]+gate+end+'W'),says:maps.map(m=>[m[1]]),notes:[['c-'+what,rule]],parts:bend==='none'?[]:[bend==='both'?'snake':'corner'],about:rule==='c'?['count']:['count','arith'],core:'tally'+what+bend+rule}
 },
 // The way back is as long as the way there. Only the program knows how long that was.
 back(g,p){
  const rule=g.pick(p.rules),e=math(rule),s=side(g),thing=g.pick([['K','OFF'],['E','F'],['a','GF'],['P','FHF'],['K','OFEF'],['E','J']]),t=side(g),start=g.pick(['','F','L','R','FL','FR'])
  const maps=pick4(g,()=>{const n=g.int(2,7),r=calc(e,{n});return r>=1&&r<=n&&(!rule.includes('/')||n%2===0)?[n,r]:null},l=>spread(l.map(x=>x[1])))||(()=>{const l=[2,3,4,5,6,7].map(n=>[n,calc(e,{n})]).filter(([n,r])=>r>=1&&r<=n&&(!rule.includes('/')||n%2===0));return l.length>=3?g.mix(l).slice(0,3):null})()
  if(!maps)return null
  return {tree:[...doing(start),box('n',N(0)),during(ask('isPathClear'),[...doing('F'),set('n','+',N(1))]),...doing(thing[0]+t+t),many(e,doing('F')),...doing(s+thing[1]+'W')],routes:maps.map(([n,r])=>start+'F'.repeat(n)+thing[0]+t+t+'F'.repeat(r)+s+thing[1]+'W'),back:true,notes:[['back',rule]],about:rule==='n'?['remember']:['remember','arith'],core:'back'+rule+thing[0]}
 },
 // Two signs, one answer.
 two(g,p){
  const rule=g.pick(p.rules),how=g.pick(p.how||['say','walk']),s=side(g),start=g.pick(['','F','L','R']),mid=g.pick(['F','FF','FLF','FRF','FFF','FEF','J']),end=how==='say'?g.pick(['F','FF','FLF','FRF']):tails(g,s)
  const pickOne=rule==='big'||rule==='small',e=pickOne?V('t'):math(rule),better={big:'b > t',small:'b < t'}[rule],f=(a,b)=>rule==='big'?Math.max(a,b):rule==='small'?Math.min(a,b):calc(e,{a,b})
  const maps=pick4(g,()=>{const a=g.int(1,9),b=g.int(1,9),r=f(a,b);return Number.isInteger(r)&&r>=(how==='walk'?1:0)&&r<=(how==='walk'?6:99)&&a!==b?[a,b,r]:null},l=>spread(l.map(x=>x[2]))&&(!pickOne||l.some(x=>x[2]===x[0])&&l.some(x=>x[2]===x[1])))
  if(!maps)return null
  const last=how==='say'?[say(e)]:[many(e,doing('F'))],w=how==='say'?g.pick(['F','FF']):''
  return {tree:[...doing(start),val('a',read),...doing(mid),val('b',read),...doing(w),...(pickOne?[box('t',V('a')),when(math(better),[set('t','',V('b'))])]:[]),...last,...doing(end+'W')],routes:maps.map(([,,r])=>start+'N'+mid+'N'+w+(how==='say'?gate:'F'.repeat(r))+end+'W'),nums:maps.map(m=>[m[0],m[1]]),says:how==='say'?maps.map(m=>[m[2]]):undefined,notes:[how==='say'?['two-say',rule]:pickOne?['two-'+rule,'']:['two-walk',rule]],about:['two','arith'],core:'two'+rule+how}
 },
 // A number that is spent and refilled while the road goes on.
 energy(g,p){
  const gain=g.int(1,3),wet=g.chance(p.wet??.5),bend=g.pick(p.bend||['none']),s=side(g),start=g.pick(['','F','L','R']),end=tails(g,s)
  const step=[...doing('F'),set('n','-',N(1)),when(ask('isOnFood'),[...doing('E'),set('n','+',N(gain))])],extra=wet?[when(ask('isPuddleAhead'),[...doing('J'),set('n','-',N(2))])]:[]
  const maps=pick4(g,()=>{const n=g.int(2,6);let e=n,meals=0,wets=0;const t=[];while(e>0&&t.length<9){const x=wet&&e>=2&&t.length&&t.at(-1)!=='J'&&g.chance(.3)?'J':meals<2&&g.chance(.3)?'FE':'F';if(x==='J'){e-=2;wets++}else{e--;if(x==='FE'){e+=gain;meals++}}t.push(x)}return e===0&&meals&&t.at(-1)!=='FE'?[n,winding(g,bend,s,t),wets]:null},l=>spread(l.map(x=>x[0]))&&(!wet||l.some(x=>x[2])))
  if(!maps)return null
  return {tree:[...doing(start),box('n',read),during(math('n > 0'),stroll(bend,s,step,extra)),...doing(end+'W')],routes:maps.map(m=>start+'N'+m[1]+end+'W'),nums:maps.map(m=>[m[0]]),notes:[['energy',String(gain)],...(wet?[['tired','2']]:[])],parts:bend==='none'?[]:[bend==='both'?'snake':'corner'],about:['energy'],core:'energy'+gain+wet+bend}
 },
 // One value that grows with every sign.
 fold(g,p){
  const kind=g.pick(p.from),[first,each,result,f]=folds[kind],bend=g.pick(p.bend||['none']),s=side(g),start=g.pick(['','F','L','R']),end=g.pick(['F','FF','FLF','FRF'])
  const step=[...doing('F'),when(ask('isOnSign'),each)]
  const maps=pick4(g,()=>{const l=Array.from({length:g.int(kind==='product'?2:3,kind==='product'?3:4)},()=>g.int(1,kind==='product'?5:9)),t=l.flatMap(()=>g.chance(.3)?['F','FN']:['FN']);return [winding(g,bend,s,[...t,'F']),l,f(l)]},l=>spread(l.map(x=>x[2])))
  if(!maps)return null
  return {tree:[...doing(start),...first,loop('isAtGuard',stroll(bend,s,step)),say(math(result)),...doing(end+'W')],routes:maps.map(m=>start+m[0]+gate+end+'W'),nums:maps.map(m=>m[1]),says:maps.map(m=>[m[2]]),notes:[['fold',kind]],parts:bend==='none'?[]:[bend==='both'?'snake':'corner'],about:['fold',...(each.some(x=>x.k==='if')?['if']:[])],core:'fold'+kind+bend}
 },
 // Remember yes or no, and use it later.
 flag(g,p){
  const kind=g.pick(p.from),k=g.int(4,6),s=side(g),start=g.pick(['','F','FF','L','R']),yes=V('ok'),flip=v=>[set('ok','',{k:'bool',v})]
  const a='BF'+walk(g,1,2)+g.pick(['',side(g)+'F']),b=s+'SF'+walk(g,1,2)
  const [first,each,test,tokens,f]={
   food:[[box('ok',{k:'bool',v:false},'bool')],[when(ask('isOnFood'),[...doing('E'),...flip(true)])],yes,['F','F','F','FE'],l=>l.includes('FE')],
   nofood:[[box('ok',{k:'bool',v:true},'bool')],[when(ask('isOnFood'),[...doing('E'),...flip(false)])],yes,['F','F','F','FE'],l=>!l.includes('FE')],
   two:[[box('c',N(0))],[when(ask('isOnFood'),[...doing('E'),set('c','+',N(1))])],math('c >= 2'),['F','FE'],l=>l.filter(x=>x==='FE').length>=2],
   high:[[box('ok',{k:'bool',v:false},'bool')],[when(ask('isOnSign'),[when(bin('>',read,N(7)),flip(true))])],yes,['F','FN'],(l,n)=>n.some(x=>x>7)],
   alleven:[[box('ok',{k:'bool',v:true},'bool')],[when(ask('isOnSign'),[when(bin('==',bin('%',read,N(2)),N(1)),flip(false))])],yes,['F','FN'],(l,n)=>n.every(x=>x%2===0)],
   total:[[box('t',N(0))],[when(ask('isOnSign'),[set('t','+',read)])],math('t > 10'),['F','FN'],(l,n)=>n.reduce((x,y)=>x+y,0)>10],
   both:[[box('ok',{k:'bool',v:false},'bool'),box('t',N(0))],[when(ask('isOnFood'),[...doing('E'),...flip(true)]),when(ask('isOnSign'),[set('t','+',read)])],bin('&&',yes,math('t > 5')),['F','FN','FE'],(l,n)=>l.includes('FE')&&n.reduce((x,y)=>x+y,0)>5],
   more:[[box('a',N(0)),box('b',N(0))],[when(ask('isOnFood'),[...doing('E'),set('a','+',N(1))],[set('b','+',N(1))])],math('a > b'),['F','FE'],l=>l.filter(x=>x==='FE').length>l.filter(x=>x==='F').length]
  }[kind]
  const maps=pick4(g,()=>{const t=Array.from({length:k},()=>g.pick(tokens)),n=t.filter(x=>x==='FN').map(()=>kind==='alleven'&&g.chance(.7)?g.int(1,4)*2:g.int(1,9));return tokens.includes('FN')&&!n.length?null:[t.join(''),n,f(t,n)]},l=>l.filter(x=>x[2]).length===2)
  if(!maps)return null
  return {tree:[...doing(start),...first,times(k,[...doing('F'),...each]),when(test,doing(a+'W'),doing(b+'W'))],routes:maps.map(m=>start+m[0]+a+'W|'+start+m[0]+b+'W'),nums:maps.map(m=>m[1]),opens:maps.map(m=>m[2]),notes:[['stretch',String(k)],['flag',kind]],about:['flag','if'],core:'flag'+kind}
 },
 // A pattern that changes a little on every lap.
 grow(g,p){
  const kind=g.pick(p.from),s=side(g),start=g.pick(['','F','L','R']),sign=p.sign??g.chance(.4),stairs=g.chance(.4)&&kind!=='fib',plate=g.chance(.4)?'E':'',laps=g.int(3,kind==='double'?3:4),end=g.pick(['F','FF','FE','FEF'])
  const [o,d]={more:['+',1],most:['+',2],less:['-',1],double:['*',2]}[kind]||[],turn=stairs?s+'F'+other(s):s
  if(kind==='fib'){
   const l=[1,1,2,3,5].slice(0,g.int(4,5)),r=start+l.map(n=>'F'.repeat(n)+plate+s).join('')+end+'W'
   return {tree:[...doing(start),box('a',N(1)),box('b',N(1)),times(l.length,[many(V('a'),doing('F')),...doing(plate+s),val('c',math('a + b')),set('a','',V('b')),set('b','',V('c'))]),...doing(end+'W')],routes:[r],notes:[['grow','fib']],about:['grow'],core:'growfib'+plate}
  }
  const road=n=>{let r=start+(sign?'N':'');for(let i=0;i<laps;i++){if(n<1)return null;r+='F'.repeat(n)+plate+turn;n=calc(bin(o,N(n),N(d)),{})}return r+end+'W'}
  const firsts=sign?g.mix(kind==='less'?[3,4,5,6]:[1,2,3,4]).slice(0,3):[kind==='less'?g.int(laps,6):g.int(1,2)],routes=firsts.map(road);if(routes.includes(null)||sign&&kind==='double'&&firsts.some(n=>n>2)&&firsts.length>2)return null
  return {tree:[...doing(start),box('n',sign?read:N(firsts[0])),times(laps,[many(V('n'),doing('F')),...doing(plate+turn),set('n',o,N(d))]),...doing(end+'W')],routes,nums:sign?firsts.map(n=>[n]):undefined,notes:[...(sign?[['first','n']]:[]),['grow',kind]],about:['grow','nest'],core:'grow'+kind+sign+stairs+plate}
 }
}

// ---------- world 6
const rules={ // name, parameters, body, and the same thing in plain arithmetic
 half:['half',['n'],[when(math('n % 2 == 0'),[give(math('n / 2'))]),give(math('n + 1'))],n=>n%2?n+1:n/2],
 cap:['limit',['n'],[when(math('n > 4'),[give(N(4))]),give(V('n'))],n=>Math.min(4,n)],
 least:['enough',['n'],[when(math('n < 3'),[give(N(3))]),give(V('n'))],n=>Math.max(3,n)],
 fold:['fold',['n'],[when(math('n > 5'),[give(math('10 - n'))]),give(V('n'))],n=>n>5?10-n:n],
 three:['share',['n'],[when(math('n % 3 == 0'),[give(math('n / 3'))]),give(N(2))],n=>n%3?2:n/3],
 bigger:['bigger',['a','b'],[when(math('a > b'),[give(V('a'))]),give(V('b'))],Math.max],
 smaller:['smaller',['a','b'],[when(math('a < b'),[give(V('a'))]),give(V('b'))],Math.min],
 gap:['gap',['a','b'],[when(math('a > b'),[give(math('a - b'))]),give(math('b - a'))],(a,b)=>Math.abs(a-b)],
 prize:['prize',['a','b'],[when(math('a == b'),[give(math('a * 2'))]),give(math('a + b'))],(a,b)=>a===b?a*2:a+b],
 win:['points',['a','b'],[when(math('a > b'),[give(N(3))]),when(math('a == b'),[give(N(1))]),give(N(0))],(a,b)=>a>b?3:a===b?1:0]
}
const tests={even:'n % 2 == 0',high:'n > 5',middle:'n > 2 && n < 7',third:'n % 3 == 0',edge:'n == 1 || n > 6',odd:'n % 2 != 0',low:'n * 2 < 9',exact:'n == 4 || n == 8'}
const dances=['FJF','FEF','FLFR','FLFRF','JFE','FJLF','FELF','JLJR','FFLFR','FEFLF','JRFE','FEJ','FLFEF']
const letters=['a','b','c','d','e','f']
const worlds6={
 // One name for a group of steps that comes back at uneven moments.
 helper(g,p){
  const d=g.pick(dances),two=!!p.two,d2=two?g.pick(dances):'',start=g.pick(['','F','L','R']),order=two?g.pick(['ABBA','ABAAB','AABB','ABAB','BAAB']):'A'.repeat(g.int(3,4)),glue=['F','L','R','FL','FR','LF','RF','FF','FLF','FRF']
  if(two&&(d===d2||mirror(d)===d2))return null
  const joins=[...order].slice(1).map(()=>g.pick(glue)),end=g.pick(['F','FF','LF','RF']);if(new Set(joins).size<2)return null
  const tree=[fn('dance',[],'nothing',doing(d)),...(two?[fn('march',[],'nothing',doing(d2))]:[]),...doing(start)];let r=start
  ;[...order].forEach((c,i)=>{tree.push(run(c==='A'?'dance':'march'),...doing(joins[i]||''));r+=(c==='A'?d:d2)+(joins[i]||'')})
  return {tree:[...tree,...doing(end+'W')],routes:[r+end+'W'],about:['fn'],core:'helper'+d+d2,fn:'any',inline:true}
 },
 // The same steps with another number.
 param(g,p){
  const s=side(g),unit=g.pick(['F','F','FE','JF']),rest=g.pick([s,'E'+s,'J'+s,s+'F'+other(s),s+'J',s+'FE'+other(s)]),k=g.int(3,4),top=unit==='F'?4:2,ns=Array.from({length:k},()=>g.int(1,top)),glue=Array.from({length:k-1},()=>g.pick(['','','F','L','R'])),start=g.pick(['','F']),end=g.pick(['F','FF','FE','FEF'])
  if(new Set(ns).size<2)return null
  const tree=[fn('leg',['n'],'nothing',[many(V('n'),doing(unit)),...doing(rest)]),...doing(start)];let r=start
  ns.forEach((n,i)=>{tree.push(run('leg',N(n)),...doing(glue[i]||''));r+=unit.repeat(n)+rest+(glue[i]||'')})
  return {tree:[...tree,...doing(end+'W')],routes:[r+end+'W'],about:['param','fn'],core:'param'+unit+mirror(rest).replace(/[LR]/g,'x'),fn:'any',inline:true}
 },
 pair(g){
  const s=side(g),o=other(s),mid=g.pick(['','E','J']),turn=g.pick([o,s,o+'E'.replace('E','')]),k=g.int(3,4),ns=Array.from({length:k},()=>[g.int(1,3),g.int(1,3)]),glue=Array.from({length:k-1},()=>g.pick(['','','F','L','R','E'])),start=g.pick(['','F']),end=g.pick(['F','FF','FE'])
  if(new Set(ns.map(String)).size<3||ns.every(([a,b])=>a===b)||[0,1].some(i=>new Set(ns.map(x=>x[i])).size<2))return null
  const tree=[fn('corner',['a','b'],'nothing',[many(V('a'),doing('F')),...doing(mid+s),many(V('b'),doing('F')),...doing(turn)]),...doing(start)];let r=start
  ns.forEach(([a,b],i)=>{tree.push(run('corner',N(a),N(b)),...doing(glue[i]||''));r+='F'.repeat(a)+mid+s+'F'.repeat(b)+turn+(glue[i]||'')})
  return {tree:[...tree,...doing(end+'W')],routes:[r+end+'W'],about:['param'],core:'pair'+mid+(turn===s)+glue.filter(Boolean).length,fn:'any',inline:true}
 },
 choose(g){
  const a=g.pick(['F','FE','J','FF']),b=g.pick(['F','FF','J','FE']),k=g.int(4,5),ways=Array.from({length:k},()=>g.chance(.5)),start=g.pick(['','F']),end=g.pick(['F','FF','FE'])
  if(new Set(ways).size<2)return null
  return {tree:[fn('bend',['left:bool'],'nothing',[...doing(a),when(V('left'),doing('L'),doing('R')),...doing(b)]),...doing(start),...ways.map(v=>run('bend',{k:'bool',v})),...doing(end+'W')],routes:[start+ways.map(v=>a+(v?'L':'R')+b).join('')+end+'W'],about:['param','if'],core:'choose'+a+b,fn:'any',inline:true}
 },
 // Ask the function, use its answer.
 answer(g,p){
  const kind=g.pick(p.from),[name,params,body,f]=rules[kind],start=g.pick(['','F','L','R']),pairs=params.length===2,stops=pairs?2:3,tree=[fn(name,params,'int',body),...doing(start)],turns=Array.from({length:stops},()=>side(g)),end=g.pick(['F','FF','FE'])
  const maps=pick4(g,()=>{const l=Array.from({length:stops},()=>params.map(()=>g.int(1,8))),r=l.map(x=>f(...x));return pairs?r.every(x=>x>=0)?[l,r]:null:r.every(x=>x>=1&&x<=4)?[l,r]:null},l=>spread(l.map(x=>x[1]+''))&&spread(l.flatMap(x=>x[1]),2))
  if(!maps)return null
  let at=0;const w=turns.map(()=>g.pick(['F','FF']))
  turns.forEach((t,i)=>{const names=params.map(()=>letters[at++]);if(pairs)tree.push(val(names[0],read),...doing('F'),val(names[1],read),...doing('F'),say(run(name,...names.map(V))),...doing(w[i]+t+'F'));else tree.push(val(names[0],read),many(run(name,V(names[0])),doing('F')),...doing(t+'F'))})
  const routes=maps.map(([,r])=>start+turns.map((t,i)=>pairs?'NFNFY'+(i===stops-1?'G':'')+w[i]+t+'F':'N'+'F'.repeat(r[i])+t+'F').join('')+end+'W')
  return {tree:[...tree,...doing(end+'W')],routes,nums:maps.map(m=>m[0].flat()),says:pairs?maps.map(m=>m[1]):undefined,notes:[[pairs?'tell':'steps',kind]],about:['ret',...(pairs?['two']:[])],core:'answer'+kind,fn:'value',slack:3}
 },
 // A question of your own.
 judge(g,p){
  const kind=g.pick(p.from),e=math(tests[kind]),s=side(g),stops=g.int(2,3),start=g.pick(['','F']),after=g.pick(['F','FF','FE']),end=g.pick(['','F','E']),extra=g.pick(['','','E'])
  const maps=pick4(g,()=>{const l=Array.from({length:stops},()=>g.int(1,9));return [l,l.map(n=>calc(e,{n}))]},l=>spread(l.map(x=>x[1]+''),3)&&new Set(l.flatMap(x=>x[1])).size===2)
  if(!maps)return null
  const tree=[fn('good',['n'],'bool',[give(e)]),...doing(start)]
  for(let i=0;i<stops;i++)tree.push(val(letters[i],read),when(run('good',V(letters[i])),doing(s),doing(other(s))),...doing('F'+extra+after))
  return {tree:[...tree,...doing(end+'W')],routes:maps.map(([,r])=>start+r.map(v=>'N'+(v?s:other(s))+'F'+extra+after).join('')+end+'W'),nums:maps.map(m=>m[0]),notes:[[s==='L'?'left':'right',kind]],about:['boolfn','ret'],core:'judge'+kind,fn:'value',slack:3}
 },
 // A function that stands on another one.
 compose(g){
  const s=side(g),o=other(s),unit=g.pick(['F','F','FE','JF']),x=g.pick(['','E','J']),grow=g.pick(unit==='F'?['n','n + 1','n * 2']:['n']),turn=g.pick([o,s,o+'F']),k=g.int(2,3),ns=Array.from({length:k},()=>g.int(1,unit==='F'?3:2)),glue=Array.from({length:k-1},()=>g.pick(['','F','L','R','E'])),start=g.pick(['','F']),end=g.pick(['F','FF','FE'])
  if(new Set(ns).size<2)return null
  const line=n=>unit.repeat(n)+x,corner=n=>line(n)+s+line(calc(math(grow),{n}))+turn
  const tree=[fn('line',['n'],'nothing',[many(V('n'),doing(unit)),...doing(x)]),fn('corner',['n'],'nothing',[run('line',V('n')),...doing(s),run('line',math(grow)),...doing(turn)]),...doing(start)];let r=start
  ns.forEach((n,i)=>{tree.push(run('corner',N(n)),...doing(glue[i]||''));r+=corner(n)+(glue[i]||'')})
  return {tree:[...tree,...doing(end+'W')],routes:[r+end+'W'],about:['compose','param'],core:'compose'+unit+x+grow+(turn===s),fn:'any',inline:true}
 },
 // The function counts with its own variable and hands the result back.
 collect(g,p){
  const what=g.pick(p.what||['food','steps','signs','work']),rule=g.pick(p.rules),known=rules[rule],e=known?null:math(rule),legs=/c/.test(rule)||p.three?3:2,s=Array.from({length:legs-1},()=>side(g)),start=g.pick(['','L','R']),end=g.pick(['F','FF','FLF','FRF'])
  const body={food:[...doing('F'),when(ask('isOnFood'),[...doing('E'),set('n','+',N(1))])],steps:[...doing('F'),set('n','+',N(1))],signs:[...doing('F'),when(ask('isOnSign'),[set('n','+',read)])],work:[...doing('F'),set('n','+',N(1)),when(ask('isOnFood'),[...doing('E'),set('n','+',N(2))])]}[what]
  const f=(...l)=>known?l.slice(1).reduce((x,y)=>known[3](x,y),l[0]):calc(e,{a:l[0],b:l[1],c:l[2]})
  const maps=pick4(g,()=>{const nums=[],totals=[],road=s.concat('').map(t=>{const parts=Array.from({length:g.int(2,4)},()=>what==='steps'?'F':what==='signs'?g.pick(['F','FN']):g.pick(['F','FE']));if(parts.at(-1)!=='F'&&!t)parts.push('F');let n=0;for(const q of parts){if(q==='FN'){const v=g.int(1,9);nums.push(v);n+=v}else if(q==='FE')n+=what==='work'?3:1;else if(what==='steps'||what==='work')n++}totals.push(n);return parts.join('')+t}).join('');const r=f(...totals);return Number.isInteger(r)&&r>=0?[road,nums,r]:null},l=>spread(l.map(x=>x[2])))
  if(!maps)return null
  const names=letters.slice(0,legs),tree=[fn('collect',[],'int',[box('n',N(0)),during(ask('isPathClear'),body),give(V('n'))]),...(known?[fn(known[0],known[1],'int',known[2])]:[]),...doing(start)]
  names.forEach((v,i)=>tree.push(val(v,run('collect')),...doing(s[i]||'')))
  tree.push(say(known?names.slice(1).map(V).reduce((x,y)=>run(known[0],x,y),V('a')):e),...doing(end+'W'))
  return {tree,routes:maps.map(m=>start+m[0]+gate+end+'W'),nums:maps.map(m=>m[1]),says:maps.map(m=>[m[2]]),notes:[['collect-'+what,''],['legs-say',rule+(known&&legs===3?'3':'')]],about:known?['compose','local','ret']:['local','ret'],core:'collect'+what+rule+legs,fn:'value',slack:3}
 }
}
export const later={...worlds4,...worlds5,...worlds6}

// How long the program would be without inner loops or without functions. A level about them must not fit without them.
export const unrolled=(tree,inside=false)=>tree.reduce((n,s)=>s.k==='repeat'&&inside?n+s.n.v*unrolled(s.body,true):n+1+unrolled(s.body||[],s.k==='repeat')+unrolled(s.then||[],inside)+unrolled(s.else||[],inside),0)
export function inlined(tree){
 const fns=Object.fromEntries(tree.filter(s=>s.k==='fn').map(f=>[f.name,f])),grow=body=>body.reduce((n,s)=>n+(s.k==='run'?grow(fns[s.name].body):1+['then','else','body'].reduce((m,k)=>m+grow(s[k]||[]),0)),0)
 return grow(tree.filter(s=>s.k!=='fn'))
}

const L=later,repair=(list,bugs)=>({of:g=>g.pick(list)(g),bugs})
export const plans=[
 [[['nest',1,{inner:['F']},'nest'],['nest',7,{}],['legs',6,{known:true,corner:['one','plate','both','puddle']},'legs'],['tree',6,{from:['f1','p1','k1','fp1']},'tree']],
  [['nest',7,{lanes:true}],['legs',7,{known:false}],['tree',6,{from:['k1','p2','k2','fp1','fp2']}]],
  [['tree',7,{from:['fk1','pk1','k2','m1','fp2']}],['legs',6,{known:true,corner:['zigzag','door','puddle'],inner:['food','plain','stop']}],['maze',3,{from:['plain','food']},'hand'],['tree',4,{from:['m1','m2','fm1','pm1']}]],
  [['debug',10,repair([g=>L.nest(g,{lanes:true}),g=>L.legs(g,{}),g=>L.tree(g,{from:['fp1','k1','p2','m1','fk2']}),g=>L.maze(g,{from:['plain']})])],['tree',5,{from:['fk2','pk2','fpk1','m2','pm1']}],['legs',5,{corner:['door','both','puddle','zigzag']}]],
  [['maze',4,{from:['short','food','plain']}],['tree',6,{from:['fpk1','fpk2','fm2','pm2','fpm1']}],['debug',5,repair([g=>L.tree(g,{from:['fpk1','pm2','fm2']}),g=>L.maze(g,{from:['food','plain']})])]],
  [['tree',3,{from:['fpm1','fpm2','fpk2']}],['maze',2,{from:['big']}]]],
 [[['sign',1,{rules:['n']},'sign'],['sign',2,{rules:['n'],moves:['FE','FJ','JF','FLFR']}],['sign',4,{rules:['n + 1','n - 1','n * 2','n / 2']},'arith'],['tally',1,{what:['food']},'count'],['tally',4,{what:['steps','puddle','food']}],['back',4,{rules:['n']},'remember'],['two',4,{rules:['a + b','a - b','big']},'two']],
  [['two',6,{rules:['a * b','b - a','a % b','small','a / b','a + b - 1','big']}],['tally',5,{rules:['c * 2','c + 1','10 - c'],bend:['none','one','both']}],['back',4,{rules:['n - 1','n / 2','n - 2']}],['energy',5,{},'energy']],
  [['fold',8,{from:['sum','max','min','even','big','last','product','twice']},'fold'],['flag',6,{from:['food','nofood','two','high','alleven','total']},'flag'],['grow',6,{from:['more','most','less','double','fib']},'grow']],
  [['debug',10,repair([g=>L.tally(g,{what:['food','steps','puddle'],rules:['c','c * 2','c + 1']}),g=>L.fold(g,{from:['sum','max','min','even','big']}),g=>L.grow(g,{from:['more','most','less']}),g=>L.energy(g,{}),g=>L.back(g,{rules:['n','n - 1']}),g=>L.flag(g,{from:['food','two','total']})])],['energy',4,{bend:['one','both']}],['fold',4,{from:['bigsum','max','even','rise','sum'],bend:['one','both']}],['sign',2,{rules:['n % 3 + 1','10 - n','(n + 1) / 2','n * n'],moves:['F','FLFR','FE']}]],
  [['fold',4,{from:['average','range','bigsum','rise'],bend:['none','one']}],['flag',4,{from:['both','more','alleven','total']}],['grow',4,{from:['less','most','more','fib'],sign:true}],['debug',3,repair([g=>L.fold(g,{from:['average','range','rise']}),g=>L.flag(g,{from:['both','more']})])]],
  [['fold',5,{from:['second','share','average','range','rise'],bend:['both']}]]],
 [[['helper',7,{},'fn'],['param',6,{},'param'],['pair',4,{}],['choose',3,{}]],
  [['helper',4,{two:true}],['answer',6,{from:['half','cap','least','fold','three']},'ret'],['judge',6,{from:['even','high','middle','third','edge']},'boolfn'],['choose',4,{}]],
  [['compose',7,{},'compose'],['collect',8,{rules:['a + b','a - b','a * b','a + b * 2']},'local'],['answer',5,{from:['bigger','smaller','gap','prize','win']}]],
  [['debug',1,repair([g=>L.answer(g,{from:['half','cap','least','three']})],['uncalled','answer']),'scope'],['debug',9,repair([g=>L.param(g,{}),g=>L.compose(g,{}),g=>L.answer(g,{from:['half','cap','gap','bigger']}),g=>L.judge(g,{from:['even','middle','high']}),g=>L.collect(g,{rules:['a + b','a - b']})])],['collect',5,{rules:['bigger','smaller','gap']}],['compose',5,{}]],
  [['collect',5,{rules:['a + b + c','a * b + c','(a + b + c) / 3','a + b - c']}],['judge',5,{from:['odd','low','exact','edge','third']}],['debug',5,repair([g=>L.collect(g,{rules:['bigger','gap','smaller']}),g=>L.compose(g,{}),g=>L.answer(g,{from:['prize','win','smaller']})])]],
  [['collect',5,{rules:['bigger','smaller','gap','prize'],three:true}]]]
]
