// Designing the New Era: map, levels, bosses, free laboratory and album. The rules live in the other era files.
import * as L from './era-levels.js'
import * as R from './era-state.js'
import * as M from './era-method.js'
import * as K from './era-talk.js'
import {check,num,traits,traitsOf,build} from './era-check.js'
import {cities,clean,nouns,parts,vendorNames} from './era-parts.js'
import {draw as sketch} from './era-design.js'
import {gaps,health,simulate} from './era-sim.js'
import {brief,lab,picture} from './era-lab.js'
import {crossing,every,scenes} from './era-cross.js'
import {dealing,say as dealt} from './era-deal.js'
import {drilling,goals as drillGoals,goalText,gotText,say as drilled} from './era-drill.js'
import * as Yard from './era-yard.js'
import * as City from './era-city.js'
import * as Globe from './era-globe.js'
import {sealing,goals as sealGoals,goalText as sealGoal,gotText as sealGot,say as sealed} from './era-seal.js'
import {cards,numbers,questions,rooms,sequence,steps} from './era-board.js'
// The boards that judge a list of decisions.
const crews={yard:Yard,city:City,globe:Globe}
let x,s,view=null,visit=0
const T=(a,b)=>x.T(a,b),tr=t=>x.tr(t),esc=t=>x.esc(t),e=t=>esc(tr(t)),$=q=>x.root.querySelector(q)
const save=()=>{const ok=x.save(s);if(!ok)$('#er')?.insertAdjacentHTML('afterbegin','<p class="erNote bad" role="alert">'+T('Your progress could not be saved. Free some space or check your connection.','No se pudo guardar tu progreso. Libera espacio o revisa tu conexión.')+'</p>')}
const face=(h=x.hero)=>'pet-'+K.who[h]+'.webp',friend=()=>K.names[x.hero]
const go=h=>{history.pushState(null,'',location.pathname+location.search+'#era'+(h?'-'+h:''));show(x);scrollTo(0,0)}
const link=(h,text,cls='')=>'<button class="'+cls+'" data-go="'+h+'">'+text+'</button>'
const stars=(r,most=3)=>'<span class="erStars" aria-label="'+R.marks(r)+' / '+most+'">'+[1,2,4].slice(0,most).map(b=>'<i class="'+(r?.s&b?'on':'')+'">★</i>').join('')+'</span>'
const says=(event,text='')=>'<div class="erSay"><img src="'+face()+'" alt=""><p><b>'+esc(friend())+':</b> '+e(K.say(x.hero,event))+(text?' <span>'+text+'</span>':'')+'</p></div>'
function frame(body,cls=''){view?.stop();view=null;x.root.innerHTML='<section id="er" translate="no" class="'+cls+'">'+body+'</section>';$('#er').addEventListener('click',ev=>{const b=ev.target.closest('[data-go]');if(b)go(b.dataset.go)})}
const top=(back,text,right='')=>'<nav class="erTop">'+(back===null?'<button data-hub>← '+T('Archive','Archivo')+'</button>':link(back,'← '+text))+'<span>'+right+'</span></nav>'

export async function show(ctx){
 view?.stop();view=null;x=ctx;s=R.clean(x.load());const v=++visit;if(members.wall(location.hash))return
 const h=location.hash.slice(1).replace(/^era-?/,'')
 const m=/^w(\d+)-(\d{3})$/.exec(h),w=m?+m[1]:/^\d+$/.test(h)?+h:0
 if(w&&L.built.includes(w)){
  let list;try{list=await L.load(w)}catch{frame(top('',T('Map','Mapa'))+'<p role="alert">'+T('This world did not load. Check your connection and try again.','Este mundo no cargó. Revisa tu conexión e intenta de nuevo.')+'</p>');return}
  if(v!==visit)return
  const l=m&&list.find(l=>l.id===h);if(l)return R.open(s,l)?level(l,list):land(w,list,l);return land(w,list)
 }
 if(/^real(-[a-z]+)?$/.test(h))return real(h.slice(5),v)
 if(h==='founders')return founders()
 if(h==='method')return method()
 if(/^cross(-\d+)?$/.test(h))return crossings(+h.slice(6)||0)
 if(h==='album')return album()
 if(/^lab(-\w+)?$/.test(h))return free(h.slice(4),v)
 if(/^compare-\w+-\w+$/.test(h))return compare(...h.split('-').slice(1))
 return map(v)
}
export function leave(){visit++;view?.stop();view=null}

// ---- the map of the worlds
async function map(v){
 const all=L.outline(),open=R.next(s,all),title=open&&await L.load(open.world).then(list=>e(list[open.n-1].title),()=>T('World ','Mundo ')+open.world+' · '+open.n);if(v!==visit)return
 const next=open,done=L.built.reduce((n,w)=>n+R.count(s,w),0)
 frame(top(null)+'<header class="erHome"><div><h1>'+T('Designing the New Era','Diseñar la nueva era')+'</h1><p>'+T('People need systems that keep working. You draw them, set them running and watch what happens. ','La gente necesita sistemas que sigan funcionando. Tú los dibujas, los pones en marcha y miras qué pasa. ')+esc(friend())+T(' works beside you.',' trabaja a tu lado.')+'</p><p class="erRow">'+(next?link(next.id,(done?T('Continue','Continuar'):T('Start here','Empieza aquí'))+': '+title+' →','primary'):'<b>'+T('Every level built so far is solved.','Todos los niveles construidos hasta ahora están resueltos.')+'</b>')+'</p></div></header>'+
 '<div class="erDoors">'+[['lab','lab',T('Free laboratory','Laboratorio libre'),T('Design anything, break it, compare it','Diseña lo que quieras, rómpelo, compáralo')],['real','machine',T('Real laboratories','Laboratorios reales'),T('A real Linux: proxies, containers and failures, with nothing simulated','Un Linux real: proxies, contenedores y fallas, sin nada simulado')],['album','album',T('My designs','Mis diseños'),s.album.length+' / '+R.albumLimit],['cross','cross',T('Crossed steps','Pasos cruzados'),T('Play two hands on the same data, in any order','Juega dos manos sobre los mismos datos, en cualquier orden')],['method','sums',T('Method and sums','Método y cálculos'),T('Eight steps, formulas and sources','Ocho pasos, fórmulas y fuentes')],['founders','column',T('Founding missions','Misiones fundadoras'),T('The ten first designs and the message labs','Los diez primeros diseños y los laboratorios de mensajes')]].map(([h,i,a,b])=>'<button data-go="'+h+'"><i aria-hidden="true">'+icon(i,26)+'</i><b>'+a+'</b><small>'+esc(b)+'</small></button>').join('')+'</div>'+
 '<h2>'+T('The sixteen worlds','Los dieciséis mundos')+'</h2><p class="erSmall">'+done+' / '+all.length+' '+T('levels solved. ','niveles resueltos. ')+all.length+T(' are built and tested. World 16 is open with its first 40 levels.',' están construidos y probados. El mundo 16 está abierto con sus primeros 40 niveles.')+'</p>'+
 '<ol class="erWorlds">'+L.worlds.map(w=>{const has=L.built.includes(w.n),n=has?R.count(s,w.n):0,body='<img loading="lazy" src="'+w.art+'" alt=""><span><b>'+w.n+'. '+e(w.name)+'</b><small>'+e(w.learn)+'</small><em>'+(has?members.mark('era-'+w.n)+n+' / '+L.size(w.n):T('Planned','Planeado'))+'</em></span>';return '<li>'+(has?'<button data-go="'+w.n+'">'+body+'</button>':'<div class="later">'+body+'</div>')+'</li>'}).join('')+'</ol>'+
 '<h2>'+T('What you are becoming','En qué te conviertes')+'</h2><p class="erSmall">'+T('These titles do not change your MOTIFF rank.','Estos títulos no cambian tu rango de MOTIFF.')+'</p><ul class="erHonours">'+R.honours(s,all).map(h=>'<li class="'+(h.done?'done':'')+'"><b>'+(h.done?'✦ ':'')+e(h.name)+'</b><progress max="'+h.need+'" value="'+h.n+'" aria-label="'+e(h.name)+'"></progress><small>'+h.n+' / '+h.need+'</small></li>').join('')+'</ul>')
 $('[data-hub]').onclick=()=>x.hub()
}
function land(w,list,shut){
 const world=L.worlds[w-1]
 frame(top('',T('Worlds','Mundos'),R.count(s,w)+' / '+L.size(w))+'<header class="erHero"><img src="'+world.art+'" alt=""><div><p class="erKick">'+T('World ','Mundo ')+w+'</p><h1>'+e(world.name)+'</h1><p>'+e(world.learn)+'</p></div></header>'+
 (shut?'<p class="erNote" role="status">'+T('That level is still closed. Solve ','Ese nivel sigue cerrado. Resuelve ')+R.missing(s,w,shut.band)+T(' more before it.',' más antes.')+'</p>':'')+
 L.bands.filter(([a])=>a<=list.length).map(([a,z],i)=>{const b=Math.min(z,list.length),need=R.missing(s,w,i);return '<section class="erBand'+(need?' shut':'')+'"><h2>'+e(L.bandNames[i])+' <small>'+a+'–'+b+'</small></h2>'+(need?'<p class="erSmall">'+icon('lock',16)+' '+T('Opens when you solve ','Se abre cuando resuelvas ')+need+T(' more of the levels above.',' más de los niveles de arriba.')+'</p>':'')+'<ol class="erLevels">'+list.filter(l=>l.band===i).map(l=>{const r=s.levels[l.id],ok=R.open(s,l);return '<li><button '+(ok?'data-go="'+l.id+'"':'disabled')+' class="'+(r?.s&1?'done':'')+'"><span>'+l.n+'</span><b>'+e(l.title)+'</b><small>'+e(L.modes[l.mode])+'</small>'+stars(r,l.kind==='build'?l.most||3:1)+'</button></li>'}).join('')+'</ol></section>'}).join(''))
}

// ---- one level
const doorsOf=g=>g+' '+(g===1?T('door','puerta'):T('doors','puertas'))
const goal={bear:g=>g?T('No door receives more than ','Ninguna puerta recibe más de ')+num(g)+T(' requests a second',' peticiones por segundo'):T('No door receives more than it can bear','Ninguna puerta recibe más de lo que aguanta'),disk:g=>T('No door keeps more than ','Ninguna puerta guarda más de ')+num(g)+' GB',visit:(g,q)=>'“'+q+'”: '+T('visits at most ','visita como máximo ')+doorsOf(g),move:g=>T('When the number of doors changes, at most ','Cuando cambia el número de puertas, como máximo ')+g+T(' % of the data moves',' % de los datos se muda'),doors:g=>T('At most ','Como máximo ')+doorsOf(g),break:g=>T('Find an order that breaks this rule: ','Encuentra un orden que rompa esta regla: ')+tr(g),guard:g=>T('No order breaks this rule: ','Ningún orden rompe esta regla: ')+tr(g),spend:g=>T('The protections cost at most ','Las protecciones cuestan como máximo ')+g,ok:g=>T('At least ','Al menos ')+num(g,1)+T('% of the requests are answered',' % de las peticiones se responden'),p95:(g,f)=>'“'+f+'”: '+T('95 of 100 in under ','95 de cada 100 en menos de ')+num(g)+' ms',cost:g=>T('At most ','Como máximo ')+num(g)+T(' coins a month',' monedas al mes'),stale:g=>T('An answer is at most ','Una respuesta tiene como máximo ')+g+T(' s old',' s de antigüedad'),lag:g=>T('Work waits at most ','El trabajo espera como máximo ')+g+' s',left:g=>T('At the end, at most ','Al final, como máximo ')+g+T(' tasks still wait',' tareas siguen esperando'),loss:g=>g?T('At most ','Como máximo ')+g+T(' records are lost',' registros perdidos'):T('No record is lost','No se pierde ningún registro'),parts:g=>T('At most ','Como máximo ')+g+T(' pieces of your own',' piezas tuyas'),missed:g=>g?T('At most ','Como máximo ')+num(g)+T(' tasks of the clock are missed',' tareas por reloj se pierden'):T('No task of the clock is missed','No falta ninguna tarea por reloj'),twice:()=>T('No task starts twice','Ninguna tarea empieza dos veces'),mixed:()=>T('The news of each person arrives in order','Las noticias de cada persona llegan en orden'),spof:()=>T('No single piece can stop a request','Ninguna pieza sola puede detener una petición'),touch:g=>T('Each change opens at most ','Cada cambio abre como máximo ')+g+' '+(g===1?T('module','módulo'):T('modules','módulos')),links:g=>T('At most ','Como máximo ')+g+T(' calls between modules',' llamadas entre módulos'),size:g=>T('At most ','Como máximo ')+g+T(' duties in a module',' deberes por módulo'),down:()=>T('Each module only knows the ones after it','Cada módulo solo conoce a los que van después'),near:()=>T('Each module only speaks to the one beside it','Cada módulo solo habla con el de al lado'),free:(g,name)=>T('This module knows no other: ','Este módulo no conoce a ningún otro: ')+name,ports:g=>T('At most ','Como máximo ')+g+' '+(g===1?T('contract','contrato'):T('contracts','contratos')),order:()=>T('Every step comes after the ones it needs','Cada paso va después de los que necesita'),circle:()=>T('No modules that call each other in a circle','Ningún círculo de módulos que se llaman entre sí'),cards:()=>T('Every card is in its place','Cada tarjeta está en su lugar'),facts:g=>T('You find the ','Encuentras los ')+g+T(' facts that decide the design',' datos que deciden el diseño'),sum:()=>T('The results are right, with a small margin','Los resultados son correctos, con un pequeño margen')}
const got={bear:v=>num(v)+' /s',disk:v=>num(v)+' GB',visit:v=>v,move:v=>v+' %',doors:v=>v,ok:v=>num(v,1)+' %',p95:v=>num(v)+' ms',cost:v=>num(v),stale:v=>v+' s',lag:v=>num(v,1)+' s'}
const flowName=(l,id)=>tr(l.load.flows.find(f=>f.id===id)?.name||'')
function goalsOf(l){
 if(l.kind==='build'){const g=l.goals,list=[goal.ok(g.ok)];for(const f of l.load.flows){const m=typeof g.p95==='number'?g.p95:g.p95?.[f.id];if(m)list.push(goal.p95(m,tr(f.name)))}for(const k of ['cost','stale','lag','left','loss','missed','twice','mixed','parts','spof'])if(g[k]!==undefined)list.push(goal[k](g[k]));return list}
 if(l.kind==='split')return ['touch','links','size','circle','down','near','free','ports'].filter(k=>l.goals[k]!==undefined).map(k=>goal[k](l.goals[k],k==='free'?tr(rooms(l)[l.goals.free]):''))
 if(l.kind==='deal'){const c=l.scene,list=[];if(c.bear)list.push(goal.bear(c.power?0:c.bear));if(c.disk)list.push(goal.disk(c.disk));for(const q of c.asks||[])if(q.max)list.push(goal.visit(q.max,tr(q.name)));if(c.goals?.move!==undefined)list.push(goal.move(c.goals.move));if(c.goals?.doors)list.push(goal.doors(c.goals.doors));return list}
 if(l.kind==='drill')return drillGoals(l.scene).map(tr)
 if(l.kind==='seal')return sealGoals(l.scene).map(tr)
 if(crews[l.kind])return crews[l.kind].goals(l.scene).map(tr)
 if(l.kind==='race')return l.scene.task==='break'?[goal.break(l.scene.says)]:[goal.guard(l.scene.says),goal.spend(l.scene.budget)]
 return [goal[{brief:'cards',ask:'facts',math:'sum',order:'order'}[l.kind]](l.kind==='ask'?l.cards.filter(c=>c[2]).length:0)]
}
const faults=l=>(l.load?.events||[]).map(v=>{if(v.kind==='region')return T('Second ','Segundo ')+v.at+': '+T('the whole region of ','toda la región de ')+tr(cities[v.on][0])+T(' goes dark for ',' se apaga durante ')+v.for+' s';const at=v.on&&sketch(l.start).nodes.find(a=>a.id===v.on),n=v.on&&(vendorNames[v.on]||parts[at?.type||v.on]?.name),home=at&&Object.keys(l.load.home||{}).filter(k=>l.load.home[k]===v.on).map(k=>tr(nouns[k])).join(', '),copies=['service','worker'].includes(at?.type||v.on)||v.on[0]==='#',who=v.on[0]==='@'?T('The store of ','El almacén de ')+tr(nouns[v.on.slice(1)]):v.on[0]==='#'?T('The service of ','El servicio de ')+'“'+flowName(l,v.on.slice(1))+'”':n?tr(n)+(home?' ('+home+')':''):'';return T('Second ','Segundo ')+v.at+': '+(v.kind==='traffic'?T('traffic ×','tráfico ×')+v.x+T(' for ',' durante ')+v.for+' s':v.kind==='cold'?who+T(': it restarts empty',': se reinicia vacía'):v.kind==='slow'?who+': '+v.x+T(' times slower for ',' veces más lenta durante ')+v.for+' s':who+': '+(copies?v.one===false?T('all the copies fall for ','caen todas las copias durante '):T('one copy falls for ','cae una copia durante '):T('it falls for ','cae durante '))+v.for+' s'+(v.exact?'':T(' (twice as long if nobody is watching)',' (el doble si nadie vigila)')))})
let L0,list0,clues,guess,second,result,found,last
function level(l,list){
 L0=l;list0=list;clues=0;guess=second=null;result=null;found=!l.find;last=null
 const i=list.indexOf(l),r=s.levels[l.id],f=faults(l)
 frame(top(l.world,T('World ','Mundo ')+l.world,l.n+' / '+list.length+' · '+e(L.modes[l.mode])+' '+stars(r,l.kind==='build'?l.most||3:1))+
 '<header class="erMission"><img src="'+L.picture[l.place]+'" alt=""><div><p class="erKick">'+e(L.bandNames[l.band])+'</p><h1>'+e(l.title)+'</h1><p>'+e(l.story)+'</p></div></header>'+says(l.mode==='Boss'?'boss':'mission')+
 '<div class="erTwo"><section class="erNote"><h2>'+T('Goals','Metas')+'</h2><ul id="erGoals">'+goalsOf(l).map(g=>'<li>'+esc(g)+'</li>').join('')+'</ul></section>'+(f.length?'<section class="erNote warn"><h2>'+T('What will happen during the test','Qué pasará durante la prueba')+'</h2><ul>'+f.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></section>':'<section class="erNote"><h2>'+T('How it works','Cómo funciona')+'</h2><p>'+({build:T('Join the pieces, choose their settings and press Run. The goals are measured at the end.','Une las piezas, elige sus ajustes y pulsa Probar. Las metas se miden al final.'),split:T('Put each duty in a module. Then see how many modules each change opens.','Pon cada deber en un módulo. Luego mira cuántos módulos abre cada cambio.')+(l.tables?' '+T('In this level a module is a table, a duty is a column and a call is a reference between them.','En este nivel un módulo es una tabla, un deber es una columna y una llamada es una referencia entre ellas.'):'')+(l.goals?.ports===undefined?'':' '+T('A module that calls another must know it. If you put a contract on that call, the caller writes what it needs and the other one obeys: the call remains, and now the other one is who must know.','Un módulo que llama a otro debe conocerlo. Si pones un contrato en esa llamada, quien llama escribe lo que necesita y el otro lo cumple: la llamada sigue, y ahora es el otro quien debe conocer.')),deal:T('Choose the rule, the key and the doors. Then deal and look at every door.','Elige la regla, la clave y las puertas. Luego reparte y mira cada puerta.'),city:T('Take the decisions and light the city. You will see what each one costs when there are thousands of machines.','Toma las decisiones y enciende la ciudad. Verás qué cuesta cada una cuando hay miles de máquinas.'),globe:T('Take the decisions and turn the world. You will see what each one costs when people live on several continents.','Toma las decisiones y haz girar el mundo. Verás qué cuesta cada una cuando la gente vive en varios continentes.'),yard:T('Take the decisions of the yard and set sail. You will see what each one costs, on the good day and on the bad one.','Toma las decisiones del astillero y zarpa. Verás qué cuesta cada una, en el día bueno y en el malo.'),seal:T('Decide who may enter, for how long and how far. Then put the seal to the test and look at every case.','Decide quién puede entrar, durante cuánto tiempo y hasta dónde. Luego pon a prueba el sello y mira cada caso.'),drill:T('Choose the plan and start the drill. It shows what happens on the bad day.','Elige el plan y empieza el simulacro. Muestra lo que pasa el día malo.'),race:l.scene?.task==='break'?T('Each person has a list of steps. You decide who takes the next one. A step is never cut in half.','Cada persona tiene una lista de pasos. Tú decides quién da el siguiente. Un paso nunca se corta por la mitad.'):T('Choose the protections and try every order. You can also walk the steps yourself.','Elige las protecciones y prueba todos los órdenes. También puedes recorrer los pasos a mano.'),brief:T('Put each card in its place.','Pon cada tarjeta en su lugar.'),ask:T('Choose carefully. Each question spends part of the interview.','Elige con cuidado. Cada pregunta gasta parte de la entrevista.'),order:T('Put the steps in the order in which they happen. More than one order can be right.','Pon los pasos en el orden en que ocurren. Puede haber más de un orden correcto.'),math:T('Calculate each line. A result close to ours is right.','Calcula cada línea. Un resultado cercano al nuestro es correcto.')})[l.kind]+'</p></section>')+'</div>'+
 '<div id="erAsk"></div><div id="erWork"></div><div id="erResult" tabindex="-1" aria-live="polite"></div>'+
 '<section class="erHints"><button data-clue>'+icon('light')+' '+T('Ask for a clue','Pedir una pista')+'</button><ol id="erClues"></ol></section>'+
 '<nav class="erRow">'+(i?link(list[i-1].id,'← '+T('Previous','Anterior')):'')+(list[i+1]&&R.open(s,list[i+1])?link(list[i+1].id,T('Next','Siguiente')+' →'):'')+'</nav>','level')
 $('[data-clue]').onclick=clue
 const o={T,tr,esc,judge:a=>{const v=check(l,a);if(v.ready)finish(v);return v}},w=$('#erWork')
 if(l.kind==='build')bench()
 else ({split:cards,brief:cards,ask:questions,math:numbers,order:steps,race:(w,l,o)=>crossing(w,l.scene,o),deal:(w,l,o)=>dealing(w,l.scene,o),drill:(w,l,o)=>drilling(w,l.scene,o),seal:(w,l,o)=>sealing(w,l.scene,o),yard:(w,l,o)=>Yard.yard(w,l.scene,o),city:(w,l,o)=>City.city(w,l.scene,o),globe:(w,l,o)=>Globe.globe(w,l.scene,o)})[l.kind](w,l,o)
}
function bench(design){
 const l=L0,draft=s.draft?.id===l.id?s.draft.design:null
 view?.stop()
 view=lab($('#erWork'),{T,tr,esc,load:l.load,design:design||(found&&draft)||sketch(l.start),kit:l.kit,locked:l.locked,only:!found,gap:g=>K.gapText(l,g),change:d=>{if(!found)return;last=null;s.draft={id:l.id,design:d};save()},before,end:d=>{if(!found)return;finish(build(l,d),d)}})
 if(!found)suspect();else if(draft&&!design)view.status(T('Your last work on this level is back. Reset the level with the button below if you prefer.','Tu último trabajo en este nivel está de vuelta. Puedes reiniciar el nivel con el botón de abajo.'))
 if(found&&!$('[data-fresh]'))$('.erHints').insertAdjacentHTML('beforebegin','<p class="erRow"><button data-fresh>'+T('Return to the starting board','Volver al tablero inicial')+'</button><button data-keep>'+T('Save this design in my album','Guardar este diseño en mi álbum')+'</button></p>'),$('[data-fresh]').onclick=()=>{delete s.draft;save();bench(sketch(l.start))},$('[data-keep]').onclick=()=>store(view.design(),tr(l.title),l.id)
}
// First say what is wrong, then repair it.
function suspect(){
 const l=L0,d=sketch(l.start),order=Object.keys(K.causes)
 $('#erAsk').innerHTML='<form class="erNote ask"><h2>'+T('Find the fault first','Primero encuentra la falla')+'</h2><p>'+T('Run the system, read its numbers and mark the piece and the reason.','Pon a funcionar el sistema, lee sus números y marca la pieza y la razón.')+'</p><p class="erRow"><label>'+T('Piece','Pieza')+' <select name="on">'+d.nodes.filter(a=>parts[a.type].like!=='client'&&a.type!=='client').map(a=>'<option value="'+a.id+'">'+e(vendorNames[a.vendor]||parts[a.type].name)+'</option>').join('')+'</select></label><label>'+T('Reason','Razón')+' <select name="why">'+order.map(k=>'<option value="'+k+'">'+e(K.causes[k])+'</option>').join('')+'</select></label><button class="primary">'+T('This is the fault','Esta es la falla')+'</button></p><p id="erSus" role="status"></p></form>'
 $('#erAsk form').onsubmit=ev=>{ev.preventDefault();const on=ev.target.on.value===l.find.on,w=ev.target.why.value===l.find.why
  if(on&&w){found=true;$('#erAsk').innerHTML='<p class="erNote good" role="status">✓ '+T('That is the fault. Now repair it.','Esa es la falla. Ahora repárala.')+'</p>';bench(sketch(l.start))}
  else $('#erSus').textContent=on?T('The piece is right. The reason is another one.','La pieza es la correcta. La razón es otra.'):w?T('That happens here, but in another piece.','Eso pasa aquí, pero en otra pieza.'):T('Not that one. Which piece has a strange number?','Esa no. ¿Qué pieza tiene un número extraño?')}
}
const outcomes=()=>[['pass',T('It meets every goal','Cumple todas las metas')],['slow',T('It answers, but too slowly','Responde, pero demasiado lento')],['lost',T('Too many requests fail','Fallan demasiadas peticiones')],['other',T('It works, but another goal fails: cost, old data or lost data','Funciona, pero falla otra meta: costo, datos viejos o datos perdidos')]]
// Before a run, the companion asks what will happen. Any answer is fine; the surprise is the lesson.
function before(d,play){
 if(!found)return true
 if(guess!==null&&(L0.mode!=='Boss'||second))return true
 const boss=L0.mode==='Boss',order=['cache','cdn','queue','stream','sql','nosql','service'],a=boss&&order.map(t=>d.nodes.find(n=>n.type===t)).find(Boolean)
 $('#erAsk').innerHTML='<form class="erNote ask">'+says('guess')+'<fieldset><legend>'+T('When I press Run…','Cuando pulse Probar…')+'</legend>'+outcomes().map(([k,t])=>'<label><input type="radio" name="g" value="'+k+'" required> '+t+'</label>').join('')+'</fieldset>'+(a?'<fieldset><legend>'+T('And if this piece disappears: ','Y si desaparece esta pieza: ')+e(parts[a.type].name)+'</legend><label><input type="radio" name="b" value="live" required> '+T('Every kind of request still works','Todos los tipos de petición siguen funcionando')+'</label><label><input type="radio" name="b" value="stop"> '+T('At least one kind of request stops','Al menos un tipo de petición se detiene')+'</label></fieldset>':'')+'<p class="erRow"><button class="primary">'+T('Run it','Probar')+'</button>'+(boss?'':'<button type="button" data-skip>'+T('Run without predicting','Probar sin predecir')+'</button>')+'</p></form>'
 const form=$('#erAsk form'),start=()=>{$('#erAsk').innerHTML='';play();$('.erBoard')?.scrollIntoView({block:'center',behavior:'auto'})}
 form.onsubmit=ev=>{ev.preventDefault();guess=form.g.value;if(a){const cut={...d,nodes:d.nodes.filter(n=>n.id!==a.id),links:d.links.filter(k=>!k.includes(a.id))},r=simulate(cut,L0.load,{seconds:8,events:[]}),stops=gaps(cut,L0.load).length>0||L0.load.flows.some(f=>r.flows[f.id].ok<.5);second={ok:(form.b.value==='stop')===stops,stops,type:a.type}}start()}
 const skip=$('[data-skip]');if(skip)skip.onclick=()=>{guess='';start()}
 form.scrollIntoView({block:'center'});form.querySelector('input').focus({preventScroll:true});return false
}
function finish(v,design){
 const l=L0,box=$('#erResult');result=v;last=design||null
 let talk=''
 if(guess){const ok=guess===v.outcome;s.guess.all++;if(ok)s.guess.good++;talk=says(ok?'right':'wrong',T('You said: ','Dijiste: ')+'<i>'+esc(outcomes().find(o=>o[0]===guess)[1])+'</i>.')}
 if(second)talk+='<p class="erSmall">'+(second.ok?'✓ ':'✗ ')+e(parts[second.type].name)+': '+(second.stops?T('without it, at least one kind of request stops.','sin ella, al menos un tipo de petición se detiene.'):T('without it, everything still works, perhaps slower.','sin ella, todo sigue funcionando, quizás más lento.'))+'</p>'
 guess=second=null
 const table='<ul class="erChecks">'+v.items.map(i=>'<li class="'+(i.ok?'good':'bad')+'"><b>'+(i.ok?'✓':'✗')+'</b> '+(l.kind==='drill'?e(goalText(l.scene,i))+(gotText(i)?' <em>'+e(gotText(i))+'</em>':''):crews[l.kind]?e(crews[l.kind].goalText(l.scene,i))+(crews[l.kind].gotText(i)?' <em>'+e(crews[l.kind].gotText(i))+'</em>':''):l.kind==='seal'?e(sealGoal(l.scene,i))+(sealGot(i)?' <em>'+e(sealGot(i))+'</em>':''):esc(goal[i.kind](i.goal,i.kind==='p95'?flowName(l,i.on):i.kind==='free'?tr(rooms(l)[i.on]):i.kind==='visit'?tr(l.scene.asks[i.on].name):''))+(got[i.kind]?' <em>'+got[i.kind](i.got)+'</em>':['links','size','parts','loss','left','missed','twice','mixed','touch','ports'].includes(i.kind)?' <em>'+i.got+'</em>':''))+'</li>').join('')+'</ul>'
 if(!v.pass){R.record(s,l,0,clues,Date.now());save();box.innerHTML=talk+says("fail")+table;show2(box);return}
 if(l.mode==='Boss'&&design&&!box.dataset.told)return explain(v,design,talk+table)
 won(v,design,talk+table)
}
const show2=box=>{box.scrollIntoView({block:'nearest'});box.focus({preventScroll:true})}
// A boss also asks for the price of each decision. The answers come from what is on the board.
function explain(v,design,head){
 const box=$('#erResult'),mine=traitsOf(design).slice(0,3),shelf=[...mine].sort((a,b)=>traits[a][2]<traits[b][2]?-1:1)
 box.innerHTML=head+'<form class="erNote ask"><h2>'+T('It holds. Now explain it.','Aguanta. Ahora explícalo.')+'</h2><p>'+T('Every decision has a price. Choose what each one costs you.','Toda decisión tiene un precio. Elige qué te cuesta cada una.')+'</p>'+mine.map(k=>'<label class="erPrice"><b>'+e(traits[k][0])+'</b><small>'+e(traits[k][1])+'</small><select name="'+k+'" required><option value="">'+T('Its price is…','Su precio es…')+'</option>'+shelf.map(z=>'<option value="'+z+'">'+e(traits[z][2])+'</option>').join('')+'</select></label>').join('')+'<p class="erRow"><button class="primary">'+T('This is my explanation','Esta es mi explicación')+'</button></p><p role="status" id="erTold"></p></form>'
 box.querySelector('form').onsubmit=ev=>{ev.preventDefault();const bad=mine.find(k=>ev.target[k].value!==k);if(bad){$('#erTold').textContent=T('Look again at this one: ','Mira otra vez esta: ')+tr(traits[bad][0]);return}won(v,design,head)}
 show2(box)
}
function won(v,design,head){
 const l=L0,box=$('#erResult'),r=s.levels[l.id]??={s:0,t:0,h:0},again=r.r
 if(again){delete r.r;delete s.draft;save();box.innerHTML=head+says('win')+'<p class="erNote warn">'+T('You saw the solution, so this time it was practice. Build it once more on your own and it will count.','Viste la solución, así que esta vez fue práctica. Hazlo una vez más por tu cuenta y contará.')+'</p><p><button class="primary" data-redo>'+T('Do it on my own','Hacerlo por mi cuenta')+'</button></p>';$('[data-redo]').onclick=()=>level(l,list0);show2(box);return}
 const first=R.record(s,l,v.stars,clues,Date.now());if(s.draft?.id===l.id)delete s.draft;save();if(first)globalThis.saga?.react?.('win')
 const n=list0[list0.indexOf(l)+1],rel=M.related(l),build_=l.kind==='build'
 box.innerHTML=head+'<div class="erWon">'+says('win')+(build_?'<ul class="erGot"><li class="'+(v.stars&1?'on':'')+'">★ '+T('It works','Funciona')+'</li><li class="'+(v.stars&2?'on':'')+'">★ '+T('Not wasteful: ','Sin desperdicio: ')+num(l.thrift)+T(' coins or less',' monedas o menos')+'</li>'+(l.most===2?'':'<li class="'+(v.stars&4?'on':'')+'">★ '+T('Still works with 20% more people','Sigue funcionando con 20 % más de gente')+'</li>')+'</ul>':'')+'<h2>'+T('What this teaches','Qué enseña esto')+'</h2><p>'+e(l.why)+'</p>'+
 (build_&&l.alt?'<details><summary>'+T('Two designs that also work','Dos diseños que también funcionan')+'</summary><div class="erTwo">'+[l.ref,l.alt].map(q=>{const d=sketch(q),k=build(l,d,{light:true});return '<figure>'+picture(d,tr)+'<figcaption>'+num(k.sim.cost)+' '+T('coins','monedas')+' · p95 '+num(Math.max(...Object.values(k.sim.flows).map(f=>f.p95)))+' ms</figcaption></figure>'}).join('')+'</div></details>':'')+
 '<details><summary>'+T('Read more','Leer más')+'</summary><ul>'+rel.src.map(k=>'<li>'+source(k)+'</li>').join('')+(rel.lesson!==null&&rel.lesson!==undefined?'<li><button data-old="'+rel.lesson+'">'+T('A founding mission about this','Una misión fundadora sobre esto')+'</button></li>':'')+'</ul></details>'+
 '<p class="erRow">'+(n&&R.open(s,n)?link(n.id,T('Next level','Siguiente nivel')+' →','primary'):link(l.world,T('Back to the world','Volver al mundo')+' →','primary'))+(design?'<button data-keep2>'+T('Save in my album','Guardar en mi álbum')+'</button>':'')+'</p></div>'
 const old=box.querySelector('[data-old]');if(old)old.onclick=()=>founding(+old.dataset.old)
 const k=box.querySelector('[data-keep2]');if(k)k.onclick=()=>store(design,tr(l.title),l.id,k)
 show2(box)
}
function clue(){
 const l=L0,ol=$('#erClues'),most=l.kind==='build'?4:3,b=$('[data-clue]')
 if(clues===most-1&&!b.dataset.sure){b.dataset.sure=1;b.textContent=T('Show me a solution (you will have to do it once more on your own)','Muéstrame una solución (tendrás que hacerlo una vez más por tu cuenta)');return}
 const d=view?.design(),whole=clues===most-1
 if(whole){const r=s.levels[l.id]??={s:0,t:0,h:0};if(!(r.s&1))r.r=1;save()}
 const html=whole&&l.kind==='build'?picture(sketch(l.ref),tr)+'<ul>'+sketch(l.ref).nodes.filter(a=>brief(a)).map(a=>'<li>'+e(parts[a.type].name)+': '+esc(brief(a))+(a.runs?' · '+a.runs.map(q=>esc(flowName(l,q))).join(', '):'')+Object.entries(a.props).filter(([k,v])=>v===true||k==='timeout'&&v!==3000).map(([k,v])=>' · '+e(parts[a.type].props[k].label)+(v===true?'':' '+v+' ms')).join('')+'</li>').join('')+'</ul>':whole?'<p>'+solution(l)+'</p>':'<p>'+e(K.clue(l,clues,d,result))+'</p>'
 clues++;ol.insertAdjacentHTML('beforeend','<li>'+(clues===1?says('hint'):'')+html+'</li>');if(clues>=most)b.hidden=true
}
const solution=l=>crews[l.kind]?crews[l.kind].say(l.scene,l.ref,tr):l.kind==='seal'?sealed(l.scene,l.ref,tr):l.kind==='drill'?drilled(l.scene,l.ref,tr):l.kind==='deal'?esc(dealt(l.scene,{salt:1,...l.ref},tr)):l.kind==='race'?l.scene.task==='break'?every(l.scene,l.scene.on).way.map((m,i)=>i+1+'. '+(m==='x'?'⚡ '+e(l.scene.who[l.scene.falls.who]):e(l.scene.who[m]))).join('<br>'):l.ref.map(k=>'✓ '+e(l.scene.guards[k][0])).join('<br>'):l.kind==='order'?l.cards.map((c,i)=>i+1+'. '+e(c[0])).join('<br>')+sequence(l,l.cards.map((_,i)=>i),tr,esc):l.kind==='math'?l.ask.map(q=>e(q[4])).join('<br>'):l.kind==='ask'?l.cards.filter(c=>c[2]).map(c=>e(c[0])).join('<br>'):l.kind==='brief'?l.cards.map(c=>e(c[0])+' → <b>'+e(l.bins[c[1]])+'</b>').join('<br>'):l.ref.map((b,i)=>e(l.cards[i])+' → <b>'+e(rooms(l)[b])+'</b>').join('<br>')+(l.flip?.length?'<br>'+T('Contracts on: ','Contratos en: ')+l.flip.map(i=>e(l.cards[l.uses[i][0]])+' → '+e(l.cards[l.uses[i][1]])).join(' · '):'')
const source=k=>{const [n,u,t]=M.sources[k];return (u?'<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+e(n)+'</a>':e(n))+' <small>'+e(t)+'</small>'}

// ---- the album and the free laboratory
function store(design,name,from='',button,own=null){
 if(s.album.length>=R.albumLimit){alert(T('Your album is full. Delete a design first.','Tu álbum está lleno. Borra antes un diseño.'));return null}
 const id='d'+Date.now().toString(36);s.album.unshift({id,name,from,own,design:clean(design),notes:'',at:Date.now()});save();const say=T('Saved in “My designs”','Guardado en «Mis diseños»');if(button){button.textContent='✓ '+say;button.disabled=true}else view?.status('✓ '+say);return id
}
const ownLoad=o=>({flows:[['read','Read|Leer',o.read,8,['r data']],['write','Write|Escribir',o.write,10,['w data']],['job','Slow work|Trabajo lento',o.job,8,['job slow']],['file','Public files|Archivos públicos',o.file,4,['f files'],{open:true}]].filter(f=>f[2]>0||f[0]==='read'&&!o.read&&!o.write&&!o.job&&!o.file).map(([id,name,rps,cpu,needs,z])=>({id,name,rps,cpu,needs,...z})),data:{data:{gb:o.gb,hot:Math.max(.1,o.gb*.2),keys:Math.max(100,o.gb*300),by:['id','owner','place','day'][o.by]},...(o.file?{files:{gb:o.gb*10,files:true,kb:300,hot:o.gb,keys:o.gb*200}}:{})},jobs:{slow:{cpu:300}},...(o.clock?{timed:{slow:{n:o.clock}}}:{}),far:o.far,places:1,keyed:1,crowd:1,seconds:60})
async function workload(a){const l=a.from&&(await L.load(+a.from.slice(1).split('-')[0])).find(l=>l.id===a.from&&l.kind==='build');return l?{load:l.load,level:l}:{load:ownLoad(a.own||R.numbers({})),level:null}}
async function free(id,v){
 const saved=s.album.find(a=>a.id===id),item=saved||{id:'',name:'',from:'',own:R.numbers({}),design:sketch('u:client s:service q:sql | u>s>q'),notes:''},all=(await Promise.all(L.built.map(L.load))).flat().filter(l=>l.kind==='build')
 let {load,level:l}=await workload(item);if(v!==visit)return
 const fields={read:'Reads /s|Lecturas /s',write:'Writes /s|Escrituras /s',job:'Slow tasks /s|Tareas lentas /s',file:'Public files /s|Archivos públicos /s',gb:'Data, GB|Datos, GB',clock:'Tasks by the clock, a minute|Tareas por reloj, por minuto',far:'Distance of the people, ms|Distancia de la gente, ms',by:'People ask for data by|La gente pide los datos por'}
 frame(top('',T('Map','Mapa'),link('album',T('My designs','Mis diseños')))+'<h1>'+T('Free laboratory','Laboratorio libre')+'</h1><p>'+T('No goals here. Choose a workload, build, and break things on purpose.','Aquí no hay metas. Elige una carga, construye y rompe cosas a propósito.')+'</p>'+
 '<form class="erNote" id="erLoad"><p class="erRow"><label>'+T('Workload','Carga')+' <select name="from"><option value="">'+T('My own numbers','Mis propios números')+'</option>'+all.map(q=>'<option value="'+q.id+'"'+(item.from===q.id?' selected':'')+'>'+q.world+'-'+q.n+'. '+e(q.title)+'</option>').join('')+'</select></label></p><p class="erRow" id="erOwn">'+Object.entries(fields).map(([k,t])=>'<label>'+e(t)+' '+(k==='by'?'<select name="by">'+Object.values(parts.sql.props.key.names).map((n,i)=>'<option value="'+i+'"'+((item.own||R.numbers({})).by===i?' selected':'')+'>'+e(n)+'</option>').join('')+'</select></label>':'<input type="number" name="'+k+'" min="'+R.ownFields[k][0]+'" max="'+R.ownFields[k][1]+'" value="'+(item.own||R.numbers({}))[k]+'"></label>')).join('')+'</p></form><div id="erWork"></div><div id="erResult" tabindex="-1"></div>'+
 '<form class="erNote" id="erKeep"><h2>'+T('Keep it','Guárdalo')+'</h2><label class="erPrice"><b>'+T('Name','Nombre')+'</b><input name="name" maxlength="80" value="'+esc(item.name)+'"></label><label class="erPrice"><b>'+T('Decision record','Registro de la decisión')+'</b><small>'+T('What did you decide, what else did you consider and what did you give up?','¿Qué decidiste, qué más consideraste y a qué renunciaste?')+'</small><textarea name="notes" rows="8" maxlength="3000">'+esc(item.notes)+'</textarea></label><p class="erRow"><button type="button" data-adr>'+T('Write a first version from the board','Escribir una primera versión desde el tablero')+'</button><button class="primary">'+(saved?T('Save the changes','Guardar los cambios'):T('Save in my album','Guardar en mi álbum'))+'</button></p><p role="status" id="erKept"></p></form>','level')
 const start=d=>{view?.stop();view=lab($('#erWork'),{T,tr,esc,load,design:d,gap:g=>K.gapText({load},g),end:q=>{const r=simulate(q,load);$('#erResult').innerHTML='<p class="erNote">'+T('Answered: ','Respondidas: ')+num(r.ok*100,1)+' % · p95 '+num(Math.max(...Object.values(r.flows).map(f=>f.p95)))+' ms · '+num(r.cost)+' '+T('coins','monedas')+' · '+T('busiest piece ','pieza más ocupada ')+Math.round(r.top*100)+' %</p>'}})}
 const form=$('#erLoad'),own=()=>R.numbers(Object.fromEntries(new FormData(form))),sync=()=>{$('#erOwn').hidden=!!form.from.value}
 form.onsubmit=ev=>ev.preventDefault();sync()
 form.onchange=()=>{const d=view.design();l=all.find(q=>q.id===form.from.value)||null;const o=own();if(!o.read&&!o.write&&!o.job&&!o.file)o.read=1;load=l?l.load:ownLoad(o);sync()
  // Users and outside companies belong to the workload, so they change with it.
  const want=sketch(l?l.ref:'u:client |').nodes.filter(a=>parts[a.type].fixed),keep=d.nodes.filter(a=>!parts[a.type].fixed||load.crowd&&parts[a.type].user),nodes=[...want,...keep.filter(a=>!want.some(b=>b.id===a.id))];start({nodes,links:d.links})}
 start(item.design)
 const keep=$('#erKeep');$('[data-adr]').onclick=()=>{keep.notes.value=(keep.notes.value?keep.notes.value+'\n\n':'')+adr(view.design(),load)}
 keep.onsubmit=ev=>{ev.preventDefault();const name=keep.name.value.trim()||T('Design without a name','Diseño sin nombre'),data={name,notes:keep.notes.value,from:form.from.value,own:own(),design:view.design(),at:Date.now()};if(saved)Object.assign(saved,data),save();else{const n=store(data.design,name,data.from,null,data.own);if(!n)return;Object.assign(s.album.find(a=>a.id===n),data);save();history.replaceState(null,'','#era-lab-'+n);return show(x)}$('#erKept').textContent='✓ '+T('Saved','Guardado')}
}
// A first decision record written from the facts of the board. The learner completes it.
function adr(design,load){
 const r=gaps(design,load).length?null:simulate(design,load),list=traitsOf(design)
 return [T('Context','Contexto')+': '+load.flows.map(f=>tr(f.name)+' '+num(f.rps,1)+' /s').join(', ')+'.',T('Decision','Decisión')+': '+(list.map(k=>tr(traits[k][0])).join(', ')||'-')+'.',...list.map(k=>'- '+tr(traits[k][0])+'. '+T('We gain: ','Ganamos: ')+tr(traits[k][1])+' '+T('We pay: ','Pagamos: ')+tr(traits[k][2])),r?T('Simulated result','Resultado simulado')+': '+num(r.ok*100,1)+' %, p95 '+num(Math.max(...Object.values(r.flows).map(f=>f.p95)))+' ms, '+num(r.cost)+' '+T('coins a month','monedas al mes')+'.':T('It does not run yet.','Todavía no funciona.'),T('Other options I considered','Otras opciones que consideré')+': …',T('We should review it when','Deberíamos revisarla cuando')+': …'].join('\n')
}
const file=(name,type,text)=>{const u=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}
const slug=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'design'
function album(){
 frame(top('',T('Map','Mapa'),link('lab',T('Free laboratory','Laboratorio libre')))+'<h1>'+T('My designs','Mis diseños')+'</h1><p>'+T('Your portfolio. It belongs to your account and nobody else sees it.','Tu portafolio. Pertenece a tu cuenta y nadie más lo ve.')+'</p>'+
 (s.album.length?'<form id="erPair" class="erRow"><button>'+T('Compare the two that I mark','Comparar los dos que marque')+'</button><span role="status"></span></form><ul class="erAlbum">'+s.album.map(a=>'<li><label><input type="checkbox" data-mark="'+a.id+'"> <b>'+esc(a.name)+'</b></label>'+picture(a.design,tr)+'<p class="erSmall">'+esc(a.notes.slice(0,140))+'</p><p class="erRow">'+link('lab-'+a.id,T('Open','Abrir'))+'<button data-act="copy" data-id="'+a.id+'">'+T('Duplicate','Duplicar')+'</button><button data-act="svg" data-id="'+a.id+'">SVG</button><button data-act="md" data-id="'+a.id+'">'+T('Report','Informe')+'</button><button data-act="json" data-id="'+a.id+'">JSON</button><button data-act="del" data-id="'+a.id+'">'+T('Delete','Borrar')+'</button></p></li>').join('')+'</ul>':'<p class="erNote">'+T('Empty for now. Save a design from any level or from the free laboratory.','Vacío por ahora. Guarda un diseño desde cualquier nivel o desde el laboratorio libre.')+'</p>')+
 '<label class="erNote erPrice"><b>'+T('Bring a design from a JSON file','Traer un diseño desde un archivo JSON')+'</b><input type="file" id="erFile" accept="application/json,.json"><span role="status" id="erIn"></span></label>')
 const pair=$('#erPair');if(pair)pair.onsubmit=ev=>{ev.preventDefault();const m=[...x.root.querySelectorAll('[data-mark]:checked')].map(i=>i.dataset.mark);if(m.length!==2)pair.querySelector('span').textContent=T('Mark exactly two.','Marca exactamente dos.');else go('compare-'+m.join('-'))}
 $('#erFile').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;try{if(f.size>200000)throw 0;const j=JSON.parse(await f.text()),d=clean(j.design||j);if(!d.nodes.length)throw 0;const n=store(d,String(j.name||f.name).slice(0,80),/^w\d{1,2}-\d{3}$/.test(j.from)?j.from:'',null,j.own?R.numbers(j.own):null);if(n)show(x)}catch{$('#erIn').textContent=T('This file does not contain a design.','Este archivo no contiene un diseño.')}}
 $('#er').addEventListener('click',async ev=>{const b=ev.target.closest('[data-act]'),a=b&&s.album.find(a=>a.id===b.dataset.id);if(!a)return
  if(b.dataset.act==='copy'){const n=store(a.design,a.name+' 2',a.from,null,a.own);if(n){s.album.find(q=>q.id===n).notes=a.notes;save();show(x)}}
  if(b.dataset.act==='del'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent=T('Really delete?','¿Borrar de verdad?');return}s.album=s.album.filter(q=>q!==a);save();show(x)}
  if(b.dataset.act==='svg')file(slug(a.name)+'.svg','image/svg+xml',picture(a.design,tr,true))
  if(b.dataset.act==='json')file(slug(a.name)+'.json','application/json',JSON.stringify({name:a.name,from:a.from,own:a.own,notes:a.notes,design:a.design},null,1))
  if(b.dataset.act==='md'){const {load}=await workload(a);file(slug(a.name)+'.md','text/markdown',report(a,load))}})
}
// What a single accident does, for the report.
function weak(design,load,nm,by){
 const h=health(design,load);return '\n\n## '+T('Single points of failure','Puntos únicos de falla')+'\n\n'+(h.single.map(s=>'- '+(s.region?tr(cities[s.region][0]):nm(by[s.id]))).join('\n')||T('None of your pieces.','Ninguna de tus piezas.'))+'\n\n## '+T('Estimated availability','Disponibilidad estimada')+'\n\n'+load.flows.map(f=>{const v=h.flows[f.id];return '- '+tr(f.name)+': '+(v.up===null?'–':Math.floor(v.up*1e5)/1e3+' %')}).join('\n')
}
function report(a,load){
 const r=gaps(a.design,load).length?null:simulate(a.design,load),by=Object.fromEntries(a.design.nodes.map(n=>[n.id,n])),nm=n=>tr(vendorNames[n.vendor]||parts[n.type].name)
 return '# '+a.name+'\n\n> '+T('Simulated numbers from Codepath MOTIFF. They are not measurements of real servers.','Números simulados por Codepath MOTIFF. No son mediciones de servidores reales.')+'\n\n## '+T('Pieces','Piezas')+'\n\n'+a.design.nodes.map(n=>'- '+nm(n)+(n.at?', '+tr(cities[n.at][0]):'')+(brief(n)?' ('+brief(n)+')':'')).join('\n')+'\n\n## '+T('Connections','Conexiones')+'\n\n'+a.design.links.map(([p,q])=>'- '+nm(by[p])+' → '+nm(by[q])+(a.design.wires?.[p+'>'+q]?' (+'+a.design.wires[p+'>'+q]+' ms)':'')).join('\n')+(r?'\n\n## '+T('Results','Resultados')+'\n\n| '+T('Request | /s | Success | Mean | p95 | p99','Petición | /s | Éxito | Media | p95 | p99')+' |\n|---|---|---|---|---|---|\n'+load.flows.map(f=>{const v=r.flows[f.id];return '| '+[tr(f.name),num(v.in,1),num(v.ok*100,1)+' %',num(v.mean)+' ms',num(v.p95)+' ms',num(v.p99)+' ms'].join(' | ')+' |'}).join('\n')+'\n\n'+T('Cost: ','Costo: ')+num(r.cost)+' '+T('coins a month','monedas al mes')+weak(a.design,load,nm,by):'')+'\n\n## '+T('Decision record','Registro de la decisión')+'\n\n'+(a.notes||'-')+'\n'
}
async function compare(p,q){
 const v=visit,two=[p,q].map(i=>s.album.find(a=>a.id===i));if(two.includes(undefined))return album()
 const {load}=await workload(two[0]);if(v!==visit)return
 const r=two.map(a=>{const d=a.design;return gaps(d,load).length?null:simulate(d,load)}),row=(t,f)=>'<tr><th>'+t+'</th>'+r.map(z=>'<td>'+(z?f(z):T('it cannot run with this workload','no puede funcionar con esta carga'))+'</td>').join('')+'</tr>'
 frame(top('album',T('My designs','Mis diseños'))+'<h1>'+T('Side by side','Lado a lado')+'</h1><p>'+T('Both receive the workload of the first one.','Ambos reciben la carga del primero.')+'</p><div class="erScroll"><table class="erPair"><thead><tr><th></th>'+two.map(a=>'<th>'+esc(a.name)+picture(a.design,tr)+'</th>').join('')+'</tr></thead><tbody>'+row(T('Answered','Respondidas'),z=>num(z.ok*100,1)+' %')+load.flows.map(f=>row('p95 · '+e(f.name),z=>num(z.flows[f.id].p95)+' ms')).join('')+row(T('Coins a month','Monedas al mes'),z=>num(z.cost))+row(T('Busiest piece','Pieza más ocupada'),z=>Math.round(z.top*100)+' %')+row(T('Oldest answer','Respuesta más vieja'),z=>z.stale+' s')+row(T('Lost records','Registros perdidos'),z=>num(z.lost))+'<tr><th>'+T('What it gives up','A qué renuncia')+'</th>'+two.map(a=>'<td><ul>'+traitsOf(a.design).map(k=>'<li>'+e(traits[k][2])+'</li>').join('')+'</ul></td>').join('')+'</tr></tbody></table></div>')
}

// ---- real laboratories: the isolated Linux of the security game, with other missions
const dress=()=>document.querySelector('link[href="rift.css"]')||document.head.append(Object.assign(document.createElement('link'),{rel:'stylesheet',href:'rift.css'}))
async function real(id,v){
 let m;try{m=await import('./era-real.js')}catch{frame(top('',T('Map','Mapa'))+'<p role="alert">'+T('This page did not load. Check your connection and try again.','Esta página no cargó. Revisa tu conexión e intenta de nuevo.')+'</p>');return}
 if(v!==visit)return;dress()
 const l=m.labs.find(l=>l.id===id),i=m.labs.indexOf(l),done=m.labs.filter(q=>s.real[q.id]).length
 if(!l){frame(top('',T('Map','Mapa'),done+' / '+m.labs.length)+'<h1>'+T('Real laboratories','Laboratorios reales')+'</h1><p>'+T('Everywhere else in this gate a model does the sums. Here nothing is simulated: a complete Linux runs inside this tab, you type the commands, and the machine itself is measured.','En el resto de esta puerta un modelo hace las cuentas. Aquí nada se simula: un Linux completo corre dentro de esta pestaña, tú escribes los comandos, y se mide la máquina misma.')+'</p><p class="erNote">'+T('The machine has no internet and cannot see your files. It is one small computer, so it shows how the pieces work and not how much a large system can take.','La máquina no tiene internet y no puede ver tus archivos. Es una sola computadora pequeña, así que muestra cómo funcionan las piezas y no cuánto aguanta un sistema grande.')+'</p><ol class="erLevels">'+m.labs.map((q,n)=>'<li><button data-go="real-'+q.id+'" class="'+(s.real[q.id]?'done':'')+'"><span>'+(n+1)+'</span><b>'+e(q.title)+'</b><small>'+e(q.learn)+(s.real[q.id]?' ✓':'')+'</small></button></li>').join('')+'</ol>');return}
 frame(top('real',T('Real laboratories','Laboratorios reales'),(i+1)+' / '+m.labs.length)+'<h1>'+e(l.title)+'</h1><p class="erKick">'+e(l.learn)+'</p><p>'+e(l.story)+'</p><div id="erWork"></div><div id="erResult" tabindex="-1" aria-live="polite"></div><section class="erHints"><button data-clue>'+icon('light')+' '+T('Ask for a clue','Pedir una pista')+'</button><ol id="erClues"></ol></section><nav class="erRow">'+(i?link('real-'+m.labs[i-1].id,'← '+T('Previous','Anterior')):'')+(m.labs[i+1]?link('real-'+m.labs[i+1].id,T('Next','Siguiente')+' →'):'')+'</nav>')
 const clues=[...l.c.map(c=>'<p>'+e(c)+'</p>'),'<pre>'+esc(l.sol)+'</pre>'];let n=0
 $('[data-clue]').onclick=()=>{$('#erClues').insertAdjacentHTML('beforeend','<li>'+clues[n++]+'</li>');const b=$('[data-clue]');if(n===clues.length-1)b.textContent=T('Show me one way to do it','Muéstrame una forma de hacerlo');b.hidden=n>=clues.length}
 try{
  const {lab:room}=await import('./rift-lab.js');if(v!==visit)return
  view=room($('#erWork'),{T,tr,esc,level:m.level(l),judged:r=>{const box=$('#erResult');if(!r.pass){box.innerHTML=says('fail');return}s.real[l.id]??=Date.now();save();box.innerHTML='<div class="erWon">'+says('win')+'<h2>'+T('What this teaches','Qué enseña esto')+'</h2><p>'+e(l.why)+'</p></div>';box.focus({preventScroll:true})}})
 }catch{if(v===visit)$('#erWork').innerHTML='<p role="alert">'+T('The laboratory did not load. Check your connection and reload the page.','El laboratorio no cargó. Revisa tu conexión y recarga la página.')+'</p>'}
}

// ---- method, sums and sources
function method(){
 frame(top('',T('Map','Mapa'))+'<h1>'+T('Method and sums','Método y cálculos')+'</h1><ol class="erSteps">'+M.steps.map(([a,b])=>'<li><b>'+e(a)+'</b><p>'+e(b)+'</p></li>').join('')+'</ol><h2>'+T('Sums you can try','Cálculos para probar')+'</h2><div class="erCalc">'+M.sums.map(([n,f,when,inputs],i)=>'<form data-sum="'+i+'" class="erNote"><h3>'+e(n)+'</h3><p><code>'+e(f)+'</code></p>'+inputs.map(([t,v],j)=>'<label class="erProp"><span>'+e(t)+'</span><input name="i'+j+'" inputmode="decimal" value="'+v+'"></label>').join('')+'<p><b><output></output></b></p><p class="erSmall">'+e(when)+'</p></form>').join('')+'</div><h2>'+T('How the simulation calculates','Cómo calcula la simulación')+'</h2><p>'+T('It is a model for learning. It uses no chance: the same design always gives the same numbers.','Es un modelo para aprender. No usa azar: el mismo diseño siempre da los mismos números.')+'</p><ul>'+M.model.map(t=>'<li>'+e(t)+'</li>').join('')+'</ul><h2>'+T('Sources','Fuentes')+'</h2><p class="erSmall">'+T('The ideas come from these works. The explanations and drawings are ours.','Las ideas vienen de estas obras. Las explicaciones y los dibujos son nuestros.')+'</p><ul>'+Object.keys(M.sources).map(k=>'<li>'+source(k)+'</li>').join('')+'</ul>')
 const run=f=>{const [,,,inputs,calc,unit]=M.sums[f.dataset.sum],v=inputs.map((_,j)=>parseFloat(f['i'+j].value.replace(/\s/g,'').replace(',','.'))),r=v.every(Number.isFinite)?calc(...v):NaN;f.querySelector('output').textContent=Number.isFinite(r)?'= '+num(r,r<10||unit==='%'?3:1)+' '+tr(unit):T('Write a number in each field.','Escribe un número en cada campo.')}
 for(const f of x.root.querySelectorAll('[data-sum]')){run(f);f.oninput=()=>run(f);f.onsubmit=ev=>ev.preventDefault()}
}
// ---- the page to play with steps that cross. It gives no stars.
function crossings(i){
 const c=scenes[i-1]||scenes[0],n=scenes.indexOf(c)
 frame(top('',T('Map','Mapa'))+'<h1>'+T('Crossed steps','Pasos cruzados')+'</h1><p>'+T('Two people, or two servers, work on the same data at the same time. You decide who moves next. Then choose a protection and try every order. There are no goals here.','Dos personas, o dos servidores, trabajan sobre los mismos datos a la vez. Tú decides quién se mueve. Luego elige una protección y prueba todos los órdenes. Aquí no hay metas.')+'</p>'+
 '<nav class="erRow" aria-label="'+T('Scenes','Escenas')+'">'+scenes.map((q,j)=>'<button data-go="cross-'+(j+1)+'" aria-pressed="'+(j===n)+'">'+e(q.name)+'</button>').join('')+'</nav><h2>'+e(c.name)+'</h2><p>'+e(c.story)+'</p><div id="erWork"></div><details class="erNote"><summary>'+T('What to look at','Qué mirar')+'</summary><p>'+e(c.look)+'</p></details>')
 crossing($('#erWork'),c,{T,tr,esc,free:true})
}
// ---- the ten missions that existed before this gate, with the progress they already had
const founding=i=>x.founding(i)
function founders(){
 const old=x.old()
 frame(top('',T('Map','Mapa'))+'<h1>'+T('The founding missions','Las misiones fundadoras')+'</h1><p>'+T('This is where architecture began in Codepath. Your progress in them is intact.','Aquí empezó la arquitectura en Codepath. Tu progreso en ellas sigue intacto.')+'</p><ol class="erFound">'+x.missions().map((m,i)=>'<li><button data-old="'+i+'"><b>'+esc(m.title)+'</b><small>'+esc(m.topic)+'</small><em>'+(old[i]?.level?'✓ '+T('Solved','Resuelta'):old[i]?.attempts?T('Started','Empezada'):'')+'</em></button></li>').join('')+'</ol><h2>'+T('Laboratories','Laboratorios')+'</h2><p class="erRow"><button data-old="flow">'+T('Request flow, breaker and saga','Flujo de peticiones, cortacircuitos y saga')+'</button><button data-old="messages">'+T('Message laboratory','Laboratorio de mensajes')+'</button></p>')
 for(const b of x.root.querySelectorAll('[data-old]'))b.onclick=()=>founding(/^\d+$/.test(b.dataset.old)?+b.dataset.old:b.dataset.old)
}
