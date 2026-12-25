// Judges an answer. Every kind of level has one function here; none of them looks at the reference solution.
import {clean,kind,parts} from './era-parts.js'
import {every,play,price} from './era-cross.js'
import {verdict} from './era-deal.js'
import {verdict as rehearse} from './era-drill.js'
import {verdict as sailed} from './era-yard.js'
import {verdict as lit} from './era-city.js'
import {verdict as joined} from './era-globe.js'
import {verdict as sealed} from './era-seal.js'
import {gaps,simulate,single} from './era-sim.js'
const num=(x,d=0)=>x.toLocaleString('en-US',{maximumFractionDigits:d})
// The goals of a building level. Each item says what was asked, what was measured and whether it holds.
export function build(level,input,{scale=1,light=false}={}){
 const design=clean(input),load=level.load,g=level.goals,open=gaps(design,load)
 if(open.length)return {ready:false,gaps:open,items:[],pass:false,outcome:'open',stars:0}
 const sim=simulate(design,load,{scale}),items=[],add=(kind,ok,goal,got,on)=>items.push({kind,ok,goal,got,on})
 add('ok',sim.ok*100>=g.ok-1e-9,g.ok,sim.ok*100)
 for(const f of load.flows){const max=typeof g.p95==='number'?g.p95:g.p95?.[f.id];if(max)add('p95',sim.flows[f.id].p95<=max,max,sim.flows[f.id].p95,f.id)}
 if(g.cost)add('cost',sim.cost<=g.cost,g.cost,sim.cost)
 if(g.stale!==undefined)add('stale',sim.stale<=g.stale,g.stale,sim.stale)
 if(g.lag!==undefined)add('lag',sim.lag<=g.lag&&(!sim.left||sim.left<=Math.max(100,sim.rate*g.lag)),g.lag,sim.lag)
 if(g.left!==undefined)add('left',sim.left<=g.left,g.left,Math.round(sim.left))
 if(g.loss!==undefined)add('loss',Math.round(sim.lost)<=g.loss,g.loss,Math.round(sim.lost))
 for(const k of ['missed','twice','mixed'])if(g[k]!==undefined)add(k,Math.round(sim[k])<=g[k],g[k],Math.round(sim[k]))
 if(g.parts)add('parts',design.nodes.filter(a=>!parts[a.type].fixed).length<=g.parts,g.parts,design.nodes.filter(a=>!parts[a.type].fixed).length)
 if(g.spof&&!light){const bad=single(design,load);add('spof',!bad.length,0,bad.length,bad.join(','))}
 const pass=items.every(i=>i.ok),bad=items.find(i=>!i.ok)
 const outcome=pass?'pass':bad.kind==='ok'?'lost':bad.kind==='p95'?'slow':'other'
 // Stars: it works, it is not wasteful, and it still works with a fifth more traffic.
 let stars=pass?1:0
 if(pass&&!light){if(sim.cost<=level.thrift)stars|=2;const more=build(level,design,{scale:1.2,light:true});if(more.items.every(i=>i.ok||i.kind==='cost'))stars|=4}
 return {ready:true,gaps:[],items,pass,outcome,stars,sim}
}
// A call between modules is an arrow: the one that calls must know the other. A contract kept by the caller turns the arrow around.
// The answer is the list of modules, or {box,flip} where flip names the calls that have a contract.
export function split(level,answer){
 const {box,flip=[]}=Array.isArray(answer)?{box:answer}:answer,n=level.cards.length,used=new Set(box),items=[],g=level.goals
 if(box.length!==n||box.some(b=>b==null)||(level.lock||[]).some(([c,r])=>box[c]!==r))return {ready:false,items:[],pass:false}
 const turned=(a,b)=>g.ports!==undefined&&flip.includes(level.uses.findIndex(u=>u[0]===a&&u[1]===b))
 const cross=new Set(),calls=new Set();for(const [a,b] of level.uses)if(box[a]!==box[b]){cross.add(a+'>'+b);calls.add(turned(a,b)?box[b]+'>'+box[a]:box[a]+'>'+box[b])}
 const touch=level.changes.map(c=>new Set(c[1].map(i=>box[i])).size),size=Math.max(...[...used].map(b=>box.filter(x=>x===b).length))
 const reach=(a,b,seen=[])=>[...calls].some(c=>{const [p,q]=c.split('>');return +p===a&&(+q===b||!seen.includes(+q)&&reach(+q,b,[...seen,+q]))}),circle=[...used].some(b=>reach(b,b))
 items.push({kind:'touch',ok:Math.max(...touch)<=g.touch,goal:g.touch,got:Math.max(...touch)})
 items.push({kind:'links',ok:cross.size<=g.links,goal:g.links,got:cross.size})
 items.push({kind:'size',ok:size<=g.size,goal:g.size,got:size})
 if(g.circle===0)items.push({kind:'circle',ok:!circle,goal:0,got:circle?1:0})
 const arrows=[...calls].map(c=>c.split('>').map(Number)),rule=(kind,bad,on)=>{if(g[kind]!==undefined)items.push({kind,ok:!bad,goal:g[kind],got:bad,on})}
 rule('down',arrows.filter(([p,q])=>p>q).length);rule('near',arrows.filter(([p,q])=>Math.abs(p-q)>1).length);rule('free',arrows.filter(([p])=>p===g.free).length,g.free)
 if(g.ports!==undefined){const k=[...cross].filter(c=>turned(...c.split('>').map(Number))).length;items.push({kind:'ports',ok:k<=g.ports,goal:g.ports,got:k})}
 const pass=items.every(i=>i.ok);return {ready:true,items,pass,touch,cross:[...cross],stars:pass?1:0}
}
export function brief(level,box){
 if(level.cards.some((_,i)=>box[i]==null))return {ready:false,items:[],pass:false}
 const wrong=level.cards.map((c,i)=>c[1]===box[i]?-1:i).filter(i=>i>=0)
 return {ready:true,items:[{kind:'cards',ok:!wrong.length,goal:level.cards.length,got:level.cards.length-wrong.length}],pass:!wrong.length,wrong,stars:wrong.length?0:1}
}
// The steps of a sequence. A rule [a,b,why] says that step a must happen before step b, so every order that keeps the rules is right.
export function order(level,list){
 if(new Set(list).size!==level.cards.length)return {ready:false,items:[],pass:false}
 const wrong=level.rules.map((r,i)=>list.indexOf(r[0])<list.indexOf(r[1])?-1:i).filter(i=>i>=0)
 return {ready:true,items:[{kind:'order',ok:!wrong.length,goal:level.rules.length,got:level.rules.length-wrong.length}],pass:!wrong.length,wrong,stars:wrong.length?0:1}
}
// The same shuffled start for everybody, and never one that is already right.
export function mixed(level){
 const list=level.cards.map((_,i)=>i).sort((a,b)=>(a*7+level.n*3)%11-(b*7+level.n*3)%11||b-a);return order(level,list).pass?list.reverse():list
}
export function ask(level,picked){
 const key=level.cards.map((c,i)=>c[2]?i:-1).filter(i=>i>=0),got=key.filter(i=>picked.includes(i)).length
 return {ready:picked.length===level.budget,items:[{kind:'facts',ok:got===key.length,goal:key.length,got}],pass:picked.length<=level.budget&&got===key.length,stars:got===key.length?1:0}
}
export const read=text=>{let s=String(text??'').trim().replace(/[\s_]/g,'');if(/^\d{1,3}([.,]\d{3})+$/.test(s))s=s.replace(/[.,]/g,'');else if(/,\d+$/.test(s)&&!s.includes('.'))s=s.replace(',','.');else s=s.replace(/,/g,'');return /^\d*\.?\d+$/.test(s)?+s:NaN}
// '1.234' can be a thousand or a decimal. Both readings are tried and the closer one is used.
const near=(text,v)=>{const a=read(text),b=/^\d{1,3}[.,]\d{3}$/.test(String(text).trim())?+String(text).trim().replace(',','.'):a;return Math.abs(b-v)<Math.abs(a-v)?b:a}
export function math(level,answers){
 const items=level.ask.map((q,i)=>{const v=near(answers[i],q[2]);return {kind:'sum',ok:Math.abs(v-q[2])<=Math.abs(q[2])*(q[3]??5)/100+1e-9,goal:q[2],got:v,on:i}})
 const ready=items.every(i=>Number.isFinite(i.got)),pass=ready&&items.every(i=>i.ok);return {ready,items,pass,stars:pass?1:0}
}
// Two hands on the same memory: either one order that breaks the rule, or protections that hold in every order.
export function race(level,answer){
 const c=level.scene
 if(c.task==='break'){const g=play(c,c.on||[],answer),ok=g.done&&g.result!=='good';return {ready:g.done,items:[{kind:'break',ok,goal:c.says}],pass:ok,stars:ok?1:0}}
 const r=every(c,answer),spent=price(c,answer),items=[{kind:'guard',ok:!r.way,goal:c.says},{kind:'spend',ok:spent<=c.budget,goal:c.budget,got:spent}],pass=items.every(i=>i.ok)
 return {ready:true,items,pass,stars:pass?1:0,way:r.way}
}
// A rule that deals requests or data among several doors.
export function share(level,answer){const v=verdict(level.scene,answer);return {ready:true,items:v.items,pass:v.pass,stars:v.pass?1:0}}
// A rehearsal of a disaster: the plan, the storm of retries or the vote of the copies.
export function drill(level,answer){const v=rehearse(level.scene,answer);return {ready:true,items:v.items,pass:v.pass,stars:v.pass?1:0}}
// Who may enter: permissions, sessions, passwords or walls.
export function seal(level,answer){const v=sealed(level.scene,answer);return {ready:true,items:v.items,pass:v.pass,stars:v.pass?1:0}}
// The yard: images, launches, machines, growth and alarms.
export function yard(level,answer){const v=sailed(level.scene,answer);return {ready:true,items:v.items,pass:v.pass,stars:v.pass?1:0}}
// The city: slow tails, versions, news between machines, late events and stores on disk.
export function city(level,answer){const v=lit(level.scene,answer);return {ready:true,items:v.items,pass:v.pass,stars:v.pass?1:0}}
// The world: copies on several continents, the turn of the day, laws about data, films near the people and open lines.
export function globe(level,answer){const v=joined(level.scene,answer);return {ready:true,items:v.items,pass:v.pass,stars:v.pass?1:0}}
export const check=(level,answer,o)=>({deal:share,drill,seal,yard,city,globe,build,split,brief,ask,math,order,race})[level.kind](level,answer,o)

// What a design gains and what it pays. Used by the bosses, the notes of a decision and the comparison.
export const traits={
 cache:['Cache|Caché','Repeated reads are fast and the database rests.|Las lecturas repetidas son rápidas y la base descansa.','Some answers are a little old, and a restart empties it.|Algunas respuestas están un poco viejas, y un reinicio la vacía.'],
 queue:['Queue and workers|Cola y trabajadores','The user does not wait for slow work, and bursts are absorbed.|El usuario no espera el trabajo lento, y las ráfagas se absorben.','The work finishes later, so the screen must say it is still in progress.|El trabajo termina después, así que la pantalla debe decir que sigue en curso.'],
 copies:['Several copies behind a balancer|Varias copias tras un balanceador','One copy can fall and the rest keep working.|Una copia puede caer y las demás siguen trabajando.','You pay for servers that are partly idle on quiet days.|Pagas servidores que están medio ociosos en días tranquilos.'],
 replicas:['Database copies|Copias de la base','Reads are shared, and a copy can take over.|Las lecturas se reparten, y una copia puede tomar el mando.','Copies cost as much as the main one and read a moment behind it.|Las copias cuestan como la principal y leen un instante por detrás.'],
 cdn:['CDN','Files start near the user and your servers send less.|Los archivos salen de cerca del usuario y tus servidores envían menos.','When a file changes, some users see the old one until its time ends.|Cuando un archivo cambia, algunos usuarios ven el viejo hasta que vence.'],
 storage:['Separate file storage|Almacén de archivos aparte','Files are cheap to keep and leave the database light.|Guardar archivos sale barato y la base queda ligera.','A record and its file live in two places and can disagree.|Un registro y su archivo viven en dos lugares y pueden no coincidir.'],
 grow:['Copies that grow alone|Copias que crecen solas','You pay for extra copies only when there is traffic.|Pagas copias extra solo cuando hay tráfico.','New copies take seconds to arrive, and the start of a rush is rough.|Las copias nuevas tardan segundos, y el inicio de una avalancha es duro.'],
 regions:['Several regions|Varias regiones','People are near a copy, and one region can go dark.|La gente está cerca de una copia, y una región puede apagarse.','You pay for everything twice, and the far copy is a moment behind.|Pagas todo dos veces, y la copia lejana va un instante atrás.'],
 bus:['Event bus|Bus de eventos','A new listener joins without touching who gives the news.|Un oyente nuevo se suma sin tocar a quien da la noticia.','Nobody sees the whole road of a piece of news in one place.|Nadie ve en un solo lugar todo el camino de una noticia.'],
 pods:['Containers on shared machines|Contenedores en máquinas compartidas','They start in seconds and come back by themselves.|Arrancan en segundos y vuelven por sí solos.','You also look after the machines, and free room costs money.|También cuidas las máquinas, y el lugar libre cuesta dinero.'],
 search:['Search index|Índice de búsqueda','Words are found fast in any text.|Las palabras se encuentran rápido en cualquier texto.','It is one more copy of the data to keep up to date.|Es otra copia de los datos que hay que mantener al día.'],
 breaker:['Circuit breaker|Cortacircuitos','A sick service does not drag yours down.|Un servicio enfermo no arrastra al tuyo.','While it is open, that feature is simply missing.|Mientras está abierto, esa función simplemente falta.'],
 split:['Separate services|Servicios separados','One heavy task does not slow the others.|Una tarea pesada no frena a las demás.','There are more pieces to deploy, watch and pay for.|Hay más piezas que desplegar, vigilar y pagar.'],
 single:['One simple service|Un solo servicio sencillo','It is cheap and one person can understand it.|Es barato y una sola persona lo entiende.','If it stops, everything stops.|Si se detiene, se detiene todo.']
}
export function traitsOf(input){
 const d=clean(input),has=t=>d.nodes.some(a=>kind(a.type)===t),out=[]
 if(new Set(d.nodes.filter(a=>kind(a.type)!=='client').map(a=>a.at).filter(Boolean)).size>1)out.push('regions');if(has('bus'))out.push('bus');if(d.nodes.some(a=>a.type==='pod'))out.push('pods')
 if(has('queue')||has('stream'))out.push('queue');if(has('cdn'))out.push('cdn');if(has('cache'))out.push('cache')
 const s=d.nodes.filter(a=>kind(a.type)==='service');if(s.some(a=>a.props.max>a.props.copies))out.push('grow');if(s.some(a=>a.props.copies>1))out.push('copies')
 if(d.nodes.some(a=>a.props.replicas))out.push('replicas');if(has('storage'))out.push('storage');if(has('search'))out.push('search');if(has('breaker'))out.push('breaker');if(s.length>1)out.push('split')
 if(s.length===1&&s[0].props.copies===1&&!(s[0].props.max>1))out.push('single')
 return out
}
export {num}
