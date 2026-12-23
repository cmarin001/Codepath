// The moonlit garden: three missions with the same animals and the same pieces. Rules of the mouse live in quest-world.js, the 3D stage in garden3d.js.
import {api,parse} from './quest-lang.js'
import {families} from './quest-levels.js'
import {problems,advice} from './quest-text.js'
import {trial,route} from './quest-check.js'
import {solve} from './quest-world.js'

// Words that exist only here. They enter the language when the garden opens and leave with it, so the other levels never change.
const words={
 sneak:['do','sneak one square ahead without a sound','avanzar una casilla sin hacer ruido'],greet:['do','greet the mouse ahead','saludar al ratón de enfrente'],play:['do','push the ball of yarn ahead','empujar la bola de lana de enfrente'],
 isBurrowAhead:['ask','the mouse’s door is ahead','la puerta del ratón está enfrente'],isTrailAhead:['ask','there are paw prints ahead','hay huellas enfrente'],isTrailLeft:['ask','there are paw prints to the left','hay huellas a la izquierda'],isTrailRight:['ask','there are paw prints to the right','hay huellas a la derecha'],
 isToyAhead:['ask','the ball of yarn is ahead','la bola de lana está enfrente'],isMouseNear:['ask','the mouse is right ahead','el ratón está justo enfrente'],isMouseWatching:['ask','the mouse is looking up','el ratón está mirando']
}
export const enter=()=>{Object.assign(api,words)}
export const exit=()=>{for(const w in words)delete api[w]}

// title | mission | first hint | why it works
Object.assign(families,{
 'garden-follow':[['Follow the mouse|Sigue al ratón'],'The mouse runs ahead and waits at every corner. Follow the path to its door and greet it. Eat what {hero} finds on the way, then drink at the fountain.|El ratón corre adelante y espera en cada esquina. Sigue el camino hasta su puerta y salúdalo. Come lo que {hero} encuentre en el camino y luego bebe en la fuente.','The paths bend in different places. Ask before every step: is the square ahead free? If not, which side is?|Los caminos doblan en lugares distintos. Pregunta antes de cada paso: ¿la casilla de enfrente está libre? Si no, ¿qué lado lo está?','The loop repeats one small decision until the door is ahead. It never needs to know how long the path is.|El ciclo repite una decisión pequeña hasta que la puerta está enfrente. Nunca necesita saber cuánto mide el camino.'],
 'garden-trail':[['Three doors in the hedge|Tres puertas en el seto'],'The path splits, and only one way leads to the mouse. It leaves glowing paw prints where it ran. Puddles have to be jumped.|El camino se divide y solo una salida lleva al ratón. Por donde corrió deja huellas que brillan. Los charcos se saltan.','A free path is not always the right path. The paw prints say more than the hedges.|Un camino libre no siempre es el correcto. Las huellas dicen más que los setos.','Each turn is decided by evidence, the paw prints, and not by which path happens to be free. That is why it survives a new garden.|Cada giro se decide con una prueba, las huellas, y no por cuál camino está libre. Por eso resiste un jardín nuevo.'],
 'garden-quiet':[['Quiet paws|Patas silenciosas'],'The mouse is hiding. Push the ball of yarn to make it curious. Then come close without a sound: move only while it nibbles, and stay still while it looks up.|El ratón está escondido. Empuja la bola de lana para darle curiosidad. Luego acércate sin ruido: avanza solo mientras mordisquea y quédate quieto mientras mira.','There are two different waits. One ends when the ball is ahead. The other asks at every moment whether the mouse is looking.|Hay dos esperas distintas. Una termina cuando la bola está enfrente. La otra pregunta en cada momento si el ratón está mirando.','The mouse changes its mind while the program runs, so the question has to be inside the loop. Asking once, before it, would only know the past.|El ratón cambia mientras el programa corre, así que la pregunta tiene que estar dentro del ciclo. Preguntar una sola vez, antes, solo conocería el pasado.']
})
Object.assign(problems,{
 toy:'The ball of yarn was in the way at {line}.|La bola de lana estaba en el camino en {line}.',notoy:'There was no ball of yarn ahead at {line}.|No había una bola de lana enfrente en {line}.',close:'{hero} bumped into the mouse at {line}. It is close enough to greet it.|{hero} tropezó con el ratón en {line}. Ya está cerca para saludarlo.',
 nomouse:'The mouse was not right ahead at {line}.|El ratón no estaba justo enfrente en {line}.',seen:'The mouse was looking up at {line}. It saw {hero} move and ran home.|El ratón estaba mirando en {line}. Vio moverse a {hero} y corrió a su casa.',loud:'Normal steps are loud. At {line} the mouse heard {hero} and ran home.|Los pasos normales suenan. En {line} el ratón oyó a {hero} y corrió a su casa.',
 'left-met':'The program ended before {hero} greeted the mouse.|El programa terminó antes de que {hero} saludara al ratón.'
})
Object.assign(advice,{
 toy:['Which question tells {hero} that the ball is ahead?|¿Qué pregunta le dice a {hero} que la bola está enfrente?'],notoy:['How many steps are there to the ball on this map? And on the next one?|¿Cuántos pasos hay hasta la bola en este mapa? ¿Y en el siguiente?'],close:['Which question stops the loop one square before the mouse?|¿Qué pregunta detiene el ciclo una casilla antes del ratón?'],
 nomouse:['What has to be true before greeting? Let the loop end exactly there.|¿Qué debe ser cierto antes de saludar? Haz que el ciclo termine justo ahí.'],seen:['What can {hero} do in the moment when the mouse looks up?|¿Qué puede hacer {hero} en el momento en que el ratón mira?'],loud:['Which instruction moves without a sound?|¿Qué instrucción avanza sin hacer ruido?']
})

export const home={name:'The Mouse in the Moonlit Garden|El ratón en el jardín bajo la luna',learn:'Conditions, loops and questions about a world that changes while your program runs.|Condiciones, ciclos y preguntas sobre un mundo que cambia mientras corre tu programa.',
 say:{4:['Did you see where it went?|¿Viste por dónde se fue?','It left prints. Look closely.|Dejó huellas. Mira bien.','Slowly. I want to say hello, not scare it.|Despacio. Quiero saludarlo, no asustarlo.'],5:['Curiosity is a fine teacher. Observe first.|La curiosidad es buena maestra. Observa primero.','A free path is only a possibility. A trail is evidence.|Un camino libre es solo una posibilidad. Una huella es una prueba.','Patience is also an instruction.|La paciencia también es una instrucción.']}}

// ---------- gardens grown from a number: the same seed always gives the same garden
const random=seed=>{let a=seed>>>0;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
const dirs=[[0,-1],[1,0],[0,1],[-1,0]]
function canvas(){
 const cells=new Map(),key=(x,y)=>x+','+y
 return {put:(x,y,c)=>cells.set(key(x,y),c),get:(x,y)=>cells.get(key(x,y)),
  // True when a new square would touch another path by its side.
  touches:(x,y,from)=>dirs.some(([a,b])=>cells.has(key(x+a,y+b))&&key(x+a,y+b)!==key(...from)),
  rows(points){
   const all=[...cells.keys()].map(k=>k.split(',').map(Number)),x0=Math.min(...all.map(p=>p[0]))-1,y0=Math.min(...all.map(p=>p[1]))-1,x1=Math.max(...all.map(p=>p[0]))+1,y1=Math.max(...all.map(p=>p[1]))+1
   if(x1-x0>10||y1-y0>9)return null
   return {rows:Array.from({length:y1-y0+1},(_,y)=>Array.from({length:x1-x0+1},(_,x)=>cells.get(key(x+x0,y+y0))||'#').join('')),move:([x,y])=>[x-x0,y-y0]}
  }}
}
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1))
// One path that bends. Returns its squares and the direction of each one.
function wander(r,c,legs,long){
 let x=0,y=0,d=2;const path=[[x,y,d]];c.put(x,y,'.')
 for(let i=0;i<legs;i++){if(i)d=(d+(r()<.5?1:3))%4;for(let k=int(r,...long);k--;){const p=[x,y];x+=dirs[d][0];y+=dirs[d][1];if(c.get(x,y)||c.touches(x,y,p))return null;c.put(x,y,'.');path.push([x,y,d])}}
 return path
}
const finish=(c,path,more)=>{
 const [x,y,d]=path.at(-1),end=[x+dirs[d][0],y+dirs[d][1]];if(c.get(...end)||c.touches(...end,[x,y]))return null
 c.put(...end,'B');const g=c.rows();if(!g)return null
 const [sx,sy]=g.move(path[0]),[mx,my]=g.move(path[3]);return {rows:g.rows,x:sx,y:sy,d:2,mouse:{x:mx,y:my,d:path[3][2]},trail:';'+path.slice(1,3).map(p=>g.move(p)+'').join(';')+';',...more}
}
const grow={
 follow(r){
  const c=canvas(),path=wander(r,c,int(r,3,5),[2,3]);if(!path)return null
  const calm=path.map((p,i)=>i).filter(i=>i>3&&i<path.length-1&&path[i+1][2]===path[i][2]),f=calm[int(r,0,calm.length-1)],w=calm.filter(i=>i>f).at(-1)
  if(f&&r()<.8)c.put(path[f][0],path[f][1],'f');if(w&&r()<.7)c.put(path[w][0],path[w][1],'W')
  return finish(c,path)
 },
 trail(r){
  const c=canvas(),path=wander(r,c,int(r,3,4),[3,4]);if(!path)return null
  let forks=0
  for(let i=2;i<path.length-1;i++)if(path[i+1][2]!==path[i][2]){           // at each bend, false paths leave in the other directions
   const [x,y,d]=path[i],good=path[i+1][2]
   for(const e of [d,(good+2)%4]){let [px,py]=[x,y];for(let k=0;k<2;k++){const n=[px+dirs[e][0],py+dirs[e][1]];if(c.get(...n)||c.touches(...n,[px,py]))break;c.put(...n,'.');[px,py]=n;if(!k)forks++}}
  }
  if(forks<2)return null
  const dry=path.map((p,i)=>i).filter(i=>i>4&&i<path.length-2&&path[i+1][2]===path[i][2]&&path[i-1][2]===path[i][2]&&path[i+2][2]===path[i][2]&&dirs.filter(([a,b])=>c.get(path[i-1][0]+a,path[i-1][1]+b)).length===2)
  if(dry.length){const [x,y]=path[dry[int(r,0,dry.length-1)]];c.put(x,y,'~')}
  return finish(c,path)
 },
 quiet(r){
  const c=canvas(),d=int(r,0,3),before=int(r,2,4),after=int(r,5,7),at=n=>[dirs[d][0]*n,dirs[d][1]*n],total=before+after
  for(let n=0;n<=total;n++)c.put(...at(n),'.');c.put(...at(before),'y')
  // A door in the hedge beside the last squares, and one false way out near the start.
  const side=(d+(r()<.5?1:3))%4,beside=(n,k=1)=>[at(n)[0]+dirs[side][0]*k,at(n)[1]+dirs[side][1]*k];c.put(...beside(total-1),'B');c.put(...beside(1),'.')
  const g=c.rows();if(!g)return null
  const [x,y]=g.move(at(0)),[mx,my]=g.move(beside(total-1)),look=Array.from({length:int(r,5,8)},(_,i)=>i&&r()<.45?'w':'.').join('')
  if(!look.includes('w')||/www/.test(look+look))return null
  return {rows:g.rows,x,y,d,mouse:{x:mx,y:my,d:(side+2)%4,home:true,shy:true,look}}
 }
}
export function garden(level,seed){
 for(let n=0;n<4000;n++){
  const place=grow[level.grow](random(seed*7919+n));if(!place)continue
  if(level.ref&&trial({...level,places:[place],most:0},level.ref).ok)return place
 }
 throw Error('no garden for '+seed)
}

const refs=[
`while (!cat.isBurrowAhead()) {
    if (cat.isOnFood()) {
        cat.eat()
    }
    if (cat.hasReachedWater()) {
        cat.drink()
    }
    if (cat.isPathClear()) {
        cat.moveForward()
    } else if (cat.isPathClearRight()) {
        cat.turnRight()
    } else {
        cat.turnLeft()
    }
}
cat.greet()`,
`while (!cat.isBurrowAhead()) {
    if (cat.isTrailLeft()) {
        cat.turnLeft()
    } else if (cat.isTrailRight()) {
        cat.turnRight()
    } else if (cat.isPuddleAhead()) {
        cat.jump()
    } else {
        cat.moveForward()
    }
}
cat.greet()`,
`while (!cat.isToyAhead()) {
    cat.moveForward()
}
cat.play()
while (!cat.isMouseNear()) {
    if (cat.isMouseWatching()) {
        cat.rest()
    } else {
        cat.sneak()
    }
}
cat.greet()`]
const plans=[
 ['follow',['moveForward','turnLeft','turnRight','eat','drink','greet','isPathClear','isPathClearLeft','isPathClearRight','isOnFood','hasReachedWater','isBurrowAhead'],['while','if','inside'],[3,12,26,41],6],
 ['trail',['moveForward','turnLeft','turnRight','jump','greet','isTrailAhead','isTrailLeft','isTrailRight','isPuddleAhead','isPathClear','isPathClearLeft','isPathClearRight','isBurrowAhead'],['while','if','inside'],[2,9,17,33],8],
 ['quiet',['moveForward','turnLeft','turnRight','play','sneak','rest','greet','isToyAhead','isMouseNear','isMouseWatching','isPathClear'],['while','if','inside'],[1,8,22,30],8]]
let ready
// Built on the first visit, with the words of the garden already in the language.
export function levels(){
 if(ready)return ready
 ready=plans.map(([kind,allow,concepts,seeds,minutes],i)=>{
  const l={id:'garden-'+(i+1),garden:true,grow:kind,world:3,n:i+1,band:0,family:'garden-'+kind,concepts,allow,forms:['if','repeat','while'],start:null,bug:'',rule:null,parts:[],repair:false,ban:[],minutes,ref:parse(refs[i],'kotlin'),places:[],most:0}
  l.places=seeds.map(n=>garden(l,n));l.par=par(l);return l
 })
 return ready
}
const par=l=>{const r=trial(l,l.ref);return {actions:r.actions,blocks:r.blocks}}
// The same mission in a garden nobody has seen. The level of the page grows, the original stays as it is.
export function another(level,seed){const l={...level,places:[...level.places,garden(level,seed)]};l.par=par(l);return l}
export const proofOf=l=>l.places.every(p=>solve(p,l.allow.filter(a=>api[a][0]==='do'),200000))&&!trial(l,route(l.places[0],solve(l.places[0],l.allow.filter(a=>api[a][0]==='do'),200000))).ok
