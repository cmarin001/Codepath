// The game world: a grid, a companion and rules. No page, no language and no levels here.
// Tiles: # hedge  . path  ~ puddle  D door  G gate that levers open  T gate that opens with time  = bridge  % stone road, open when the bridge is not
// In the moonlit garden: B the mouse's burrow  y ball of yarn
// Things on a tile: f food  k key  p parcel  H house  W fountain  a b c levers  n sign with a number  m board with several numbers  Q guard who waits for one number or for several
const steps=[[0,-1],[1,0],[0,1],[-1,0]]
export function build(place){
 const s={rows:place.rows.map(r=>[...r]),x:place.x,y:place.y,d:place.d,t:0,key:0,parcel:0,food:0,drunk:0,given:0,pulled:'',wait:place.wait||0,flags:place.flags||{},bridge:place.bridge!==false,order:place.order||'',last:'',signs:place.signs||{},say:place.say||[],said:0,told:';',heard:null,...(place.friend?{friend:{...place.friend,key:0,parcel:0},sips:';'}:{}),...(place.mouse?{mouse:{...place.mouse,out:-1},trail:place.trail||';',met:0}:{})}
 return world(s,{...count(s.rows),said:s.say.length,...(place.friend?{drunk:s.rows.flat().filter(c=>c==='W').length}:{}),...(place.mouse?{met:1}:{})})
}
const count=rows=>{const all=rows.flat();return {food:all.filter(c=>c==='f').length,given:all.filter(c=>c==='p').length,drunk:all.includes('W')?1:0,pulled:all.filter(c=>'abc'.includes(c)).length,guards:all.filter(c=>c==='Q').length}}
function world(s,goal){
 const tile=(x,y)=>s.rows[y]?.[x]??'#',ahead=(n=1,d=s.d)=>[s.x+steps[d][0]*n,s.y+steps[d][1]*n],here=()=>tile(s.x,s.y)
 const gate=()=>s.pulled===s.order&&s.said===s.say.length
 const shut=c=>c==='#'||c==='~'||c==='D'||c==='B'||c==='y'||c==='G'&&!gate()||c==='T'&&s.t<s.wait
 // friend: the other animal, seen from the one that acts. Two animals never share a square.
 const taken=([x,y])=>!!s.friend&&s.friend.x===x&&s.friend.y===y||!!s.mouse&&!s.mouse.home&&s.mouse.x===x&&s.mouse.y===y,swap=()=>{const o=s.friend;s.friend={x:s.x,y:s.y,d:s.d,key:s.key,parcel:s.parcel};Object.assign(s,o)}
 const as=(who,work)=>{if(!who)return work();if(!s.friend)return 'alone';swap();try{return work()}finally{swap()}}
 const clear=d=>{const to=ahead(1,(s.d+d+4)%4);return !shut(tile(...to))&&!taken(to)}
 const put=c=>{s.rows[s.y][s.x]=c}
 // ---- the mouse. It never moves by chance: it answers to where the cat is, how loud he is and what lies around.
 const spot=c=>{for(const [y,r] of s.rows.entries())for(const [x,t] of r.entries())if(t===c)return [x,y]}
 // The way of a small animal: hedges and the cat stop it, puddles do not.
 function way(from,to,most=99){
  const seen=new Map([[from+'',null]]);let line=[from]
  while(line.length&&!seen.has(to+'')&&most-->0)line=line.flatMap(p=>steps.map(([a,b])=>[p[0]+a,p[1]+b]).filter(q=>{const t=tile(...q);if(seen.has(q+'')||t==='#'||t==='y'||q[0]===s.x&&q[1]===s.y&&q+''!==to+'')return false;seen.set(q+'',p);return true}))
  if(!seen.has(to+''))return null
  const path=[];for(let p=to;p&&p+''!==from+'';p=seen.get(p+''))path.unshift(p);return path
 }
 const far=()=>{const p=way([s.x,s.y],[s.mouse.x,s.mouse.y]);return p?p.length:99}
 const watching=()=>s.mouse.shy&&s.mouse.out>=0&&s.mouse.look[(s.t-s.mouse.out)%s.mouse.look.length]==='w'
 // One moment of its life, after every action of the cat.
 function live(){
  const m=s.mouse;if(m.home||m.shy)return
  if(far()>2)return           // far enough: it waits and looks back
  const path=way([m.x,m.y],spot('B'))||[],n=path[1]&&tile(...path[1])==='~'?3:2;s.run=[[m.x,m.y],...path.slice(0,n)]      // it never rests in the water
  for(const [x,y] of path.slice(0,n)){s.trail+=s.mouse.x+','+s.mouse.y+';';s.mouse={...s.mouse,d:steps.findIndex(([a,b])=>a===x-s.mouse.x&&b===y-s.mouse.y),x,y};if(tile(x,y)==='B')s.mouse={...s.mouse,home:true}}
 }
 const trail=d=>{const q=ahead(1,(s.d+d+4)%4);return s.trail.includes(';'+q+';')||s.mouse.x===q[0]&&s.mouse.y===q[1]}
 const step=quiet=>{
  if(s.mouse?.shy&&s.mouse.out>=0){if(watching()&&far()<=5)return 'seen';if(!quiet&&far()<=4)return 'loud'}
  const c=tile(...ahead());if(c==='~')return 'wet';if(c==='D')return 'door';if(c==='G'&&!gate()||c==='T'&&s.t<s.wait)return 'gate';if(c==='#'||c==='B')return 'wall';if(c==='y')return 'toy';if(c==='='&&!s.bridge)return 'bridge';if(c==='%'&&s.bridge)return 'closed';if(taken(ahead()))return s.friend?'bump':'close';[s.x,s.y]=ahead()
 }
 const acts={
  moveForward:()=>step(),
  sneak:()=>step(true),
  // The ball rolls until something stops it. A shy mouse comes out to look at it and sits down on the side of the cat.
  play(){
   if(tile(...ahead())!=='y')return 'notoy'
   let n=1;while(tile(...ahead(n+1))==='.')n++
   const [x,y]=ahead(),to=ahead(n);s.rows[y][x]='.';s.rows[to[1]][to[0]]='y'
   if(s.mouse?.shy){const [mx,my]=ahead(n-1);s.run=way([s.mouse.x,s.mouse.y],[mx,my]);s.mouse={...s.mouse,x:mx,y:my,d:(s.d+2)%4,home:false,out:s.t+1}}
  },
  greet(){
   const [x,y]=ahead(),m=s.mouse;if(!m||!(m.x===x&&m.y===y&&(m.home||m.out>=0)))return 'nomouse'
   s.met=1;s.mouse={...m,home:false,d:(s.d+2)%4}
  },
  turnLeft(){s.d=(s.d+3)%4},turnRight(){s.d=(s.d+1)%4},
  jump(){if(tile(...ahead())!=='~')return 'nojump';if(shut(tile(...ahead(2))))return 'landing';if(taken(ahead(2)))return 'bump';[s.x,s.y]=ahead(2)},
  eat(){if(here()!=='f')return 'nofood';put('.');s.food++},
  drink(){if(here()!=='W')return 'nowater';if(s.friend){const k=s.x+','+s.y+';';if(s.sips.includes(';'+k))return 'drank';s.sips+=k;s.drunk++;return}if(s.food<goal.food)return 'hungry';s.drunk++},
  pickUp(){if(here()==='k'){put('.');s.key++}else if(here()==='p'){if(s.parcel)return 'full';put('.');s.parcel++}else return 'nothing'},
  drop(){if(!s.parcel)return 'empty';if(here()!=='H')return 'nohouse';s.parcel--;s.given++},
  openDoor(){if(tile(...ahead())!=='D')return 'nodoor';if(!s.key)return 'nokey';s.key--;const [x,y]=ahead();s.rows[y][x]='.'},
  pull(){if(!'abc'.includes(here()))return 'nolever';if(s.order[s.pulled.length]!==here())return 'order';s.pulled+=here()},
  rest(){},
  // The guard forgives nothing: a wrong number stops the trip.
  say(n){if(here()!=='Q')return 'noguard';s.heard=n;if(s.said===s.say.length||goal.guards>1&&s.told.includes(';'+s.x+','+s.y+';'))return 'enough';if(n!==s.say[s.said])return 'wrongsay';s.said++;s.told+=s.x+','+s.y+';'}
 }
 const asks={
  isPathClear:()=>clear(0),isPathClearLeft:()=>clear(-1),isPathClearRight:()=>clear(1),isPuddleAhead:()=>tile(...ahead())==='~',isDoorAhead:()=>tile(...ahead())==='D',
  isOnFood:()=>here()==='f',isOnKey:()=>here()==='k',hasKey:()=>s.key>0,hasReachedWater:()=>here()==='W',isRaining:()=>!!s.flags.isRaining,isNight:()=>!!s.flags.isNight,isLanternLit:()=>!!s.flags.isLanternLit,
  isOnSign:()=>here()==='n',isAtGuard:()=>here()==='Q',readSign:()=>here()==='n'?s.signs[s.x+','+s.y]:'nosign',readList:()=>here()==='m'?s.signs[s.x+','+s.y]:'noboard',
  isBurrowAhead:()=>tile(...ahead())==='B',isToyAhead:()=>tile(...ahead())==='y',isTrailAhead:()=>trail(0),isTrailLeft:()=>trail(-1),isTrailRight:()=>trail(1),
  isMouseNear:()=>s.mouse.out>=0&&ahead()+''===s.mouse.x+','+s.mouse.y,isMouseWatching:()=>!!watching()
 }
 return {
  goal,state:s,
  act(name,arg,who){s.run=null;const bad=as(who,()=>acts[name](arg));s.last=name;if(!bad){s.t++;if(s.mouse){
   // His own steps cover the prints.
   if(name!=='rest'&&!name.startsWith('turn'))for(const q of [[s.x,s.y],ahead(-1)])s.trail=s.trail.replaceAll(';'+q+';',';')
   live()}}return bad||''},
  ask:(name,who)=>as(who,asks[name]),
  open:c=>c==='G'?gate():c==='T'?s.t>=s.wait:false,
  // What is still missing, in the order the learner should fix it.
  left:()=>[...(s.food<goal.food?['food']:[]),...(s.given<goal.given?['given']:[]),...(s.said<goal.said?['said']:[]),...(s.drunk<goal.drunk?['drunk']:[]),...(s.met<goal.met?['met']:[])],
  watching:()=>!!s.mouse&&!!watching(),
  copy:()=>world({...s,rows:s.rows.map(r=>[...r])},goal),
  id:()=>[s.x,s.y,s.d,s.key,s.parcel,s.given,s.drunk,s.pulled,s.told,s.said,Math.min(s.t,s.wait),s.rows.map(r=>r.join('')).join(''),...(s.friend?[...Object.values(s.friend),s.sips]:[]),...(s.mouse?[s.mouse.x,s.mouse.y,s.mouse.home,s.met,s.mouse.out<0?-1:(s.t-s.mouse.out)%s.mouse.look.length]:[])].join()
 }
}
// An independent solver: it explores the world itself and never reads the reference program.
export function solve(place,allowed,most=60000){
 if(place.friend)return pairs(place,allowed,most)
 const first=build(place),seen=new Set([first.id()]);let line=[[first,[]]]
 while(line.length){
  const next=[]
  // All food has to be eaten, so eating on arrival is never worse than coming back for it. That keeps the search small.
  for(const [w,path] of line)for(const a of w.ask('isOnFood')&&allowed.includes('eat')?['eat']:allowed){
   const c=w.copy();if(c.act(a,c.state.say[c.state.said]))continue
   if(!c.left().length)return [...path,a]
   const id=c.id();if(seen.has(id))continue
   seen.add(id);if(seen.size>most)return null
   next.push([c,[...path,a]])
  }
  line=next
 }
 return null
}
// With two animals one of them walks until it changes something the other may be waiting for. Only then can the turn pass. Steps of friend are written friend.name.
function pairs(place,allowed,most){
 const first=build(place),seen=new Set();let line=[]
 const add=(w,path,who,out)=>{const id=who+w.id();if(!seen.has(id)){seen.add(id);out.push([w,path,who])}}
 add(first,[],'',line);add(first,[],'friend',line)
 while(line.length&&seen.size<most){
  const next=[]
  for(const [w,path,who] of line)for(const a of w.ask('isOnFood',who)&&allowed.includes('eat')?['eat']:allowed){
   const c=w.copy();if(c.act(a,c.state.say[c.state.said],who))continue
   const to=[...path,(who?who+'.':'')+a];if(!c.left().length)return to
   add(c,to,who,next);if(['pull','drink','say','eat'].includes(a))add(c,to,who?'':'friend',next)
  }
  line=next
 }
 return null
}
