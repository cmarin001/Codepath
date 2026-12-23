// The game world: a grid, a companion and rules. No page, no language and no levels here.
// Tiles: # hedge  . path  ~ puddle  D door  G gate that levers open  T gate that opens with time  = bridge  % stone road, open when the bridge is not
// Things on a tile: f food  k key  p parcel  H house  W fountain  a b c levers  n sign with a number  m board with several numbers  Q guard who waits for one number or for several
const steps=[[0,-1],[1,0],[0,1],[-1,0]]
export function build(place){
 const s={rows:place.rows.map(r=>[...r]),x:place.x,y:place.y,d:place.d,t:0,key:0,parcel:0,food:0,drunk:0,given:0,pulled:'',wait:place.wait||0,flags:place.flags||{},bridge:place.bridge!==false,order:place.order||'',last:'',signs:place.signs||{},say:place.say||[],said:0,told:';',heard:null}
 return world(s,{...count(s.rows),said:s.say.length})
}
const count=rows=>{const all=rows.flat();return {food:all.filter(c=>c==='f').length,given:all.filter(c=>c==='p').length,drunk:all.includes('W')?1:0,pulled:all.filter(c=>'abc'.includes(c)).length,guards:all.filter(c=>c==='Q').length}}
function world(s,goal){
 const tile=(x,y)=>s.rows[y]?.[x]??'#',ahead=(n=1,d=s.d)=>[s.x+steps[d][0]*n,s.y+steps[d][1]*n],here=()=>tile(s.x,s.y)
 const gate=()=>s.pulled===s.order&&s.said===s.say.length
 const shut=c=>c==='#'||c==='~'||c==='D'||c==='G'&&!gate()||c==='T'&&s.t<s.wait
 const clear=d=>!shut(tile(...ahead(1,(s.d+d+4)%4)))
 const put=c=>{s.rows[s.y][s.x]=c}
 const acts={
  moveForward(){const c=tile(...ahead());if(c==='~')return 'wet';if(c==='D')return 'door';if(c==='G'&&!gate()||c==='T'&&s.t<s.wait)return 'gate';if(c==='#')return 'wall';if(c==='='&&!s.bridge)return 'bridge';if(c==='%'&&s.bridge)return 'closed';[s.x,s.y]=ahead()},
  turnLeft(){s.d=(s.d+3)%4},turnRight(){s.d=(s.d+1)%4},
  jump(){if(tile(...ahead())!=='~')return 'nojump';if(shut(tile(...ahead(2))))return 'landing';[s.x,s.y]=ahead(2)},
  eat(){if(here()!=='f')return 'nofood';put('.');s.food++},
  drink(){if(here()!=='W')return 'nowater';if(s.food<goal.food)return 'hungry';s.drunk++},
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
  isOnSign:()=>here()==='n',isAtGuard:()=>here()==='Q',readSign:()=>here()==='n'?s.signs[s.x+','+s.y]:'nosign',readList:()=>here()==='m'?s.signs[s.x+','+s.y]:'noboard'
 }
 return {
  goal,state:s,
  act(name,arg){const bad=acts[name](arg);s.last=name;if(!bad)s.t++;return bad||''},
  ask:name=>asks[name](),
  open:c=>c==='G'?gate():c==='T'?s.t>=s.wait:false,
  // What is still missing, in the order the learner should fix it.
  left:()=>[...(s.food<goal.food?['food']:[]),...(s.given<goal.given?['given']:[]),...(s.said<goal.said?['said']:[]),...(s.drunk<goal.drunk?['drunk']:[])],
  copy:()=>world({...s,rows:s.rows.map(r=>[...r])},goal),
  id:()=>[s.x,s.y,s.d,s.key,s.parcel,s.given,s.drunk,s.pulled,s.told,s.said,Math.min(s.t,s.wait),s.rows.map(r=>r.join('')).join('')].join()
 }
}
// An independent solver: it explores the world itself and never reads the reference program.
export function solve(place,allowed,most=60000){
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
