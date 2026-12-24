// The yard: how a system is packed, launched, placed, grown and watched. Five models share one board.
// They are models: the same choices always give the same answer, and every rule is written here and shown to the learner.
//  image  A container image: how big it is, how long it takes to build and what each release moves.
//  ship   A new version goes out: what is lost if it is good, and what is lost if it is bad.
//  pack   Copies are placed on machines. Then the worst machine falls.
//  tend   A rule adds and removes copies while the load changes, every 15 seconds.
//  alarm  A rule wakes a person up. Which bad moments does it hear, and how many times does it ring for nothing?
const yes='Yes|Sí',no='No';export const both=(en,es)=>en+'|'+es
const half=t=>{const [a,b]=String(t).split('|');return [a,b??a]}
export const nice=x=>x===Infinity?'∞':x>=100?Math.round(x).toLocaleString('en-US'):String(+x.toFixed(x<1?2:1))
export const span=m=>m===Infinity?'∞':m===0?'0':m<1?Math.round(m*60)+' s':m<90?+m.toFixed(1)+' min':+(m/60).toFixed(1)+' h'
export const table=o=>v=>o[v]
// A board of decisions: it reads the choices, judges them with the model of the scene and draws everything. The yard and the city (era-city.js) use it.
// picks: every decision and its words · first: their usual values · engines: one function for each model, that returns {got} · goal, unit, faults, silent, times: how a result is said · facts, show: what the board tells before and after.
export function crew({picks,first,engines,goal,unit,faults,silent,times,rules,facts,show,go}){
 function tidy(scene,c){const all={...first[scene.what],...scene.fixed};for(const [k,list] of Object.entries(scene.picks))all[k]=list.find(v=>String(v)===String(c?.[k]))??list[0];return all}
 const choices=scene=>Object.entries(scene.picks).reduce((all,[k,list])=>all.flatMap(c=>list.map(v=>({...c,[k]:v}))),[{}]).map(c=>tidy(scene,c))
 const item=(kind,got,goal)=>({kind,got,goal,ok:got<=goal+1e-9})
 const judge=(s,got)=>Object.entries(s.goals).map(([k,g])=>item(k,got[k],g))

 function verdict(scene,c){const a=tidy(scene,c),r=engines[scene.what](scene,a),items=judge(scene,r.got);return {...r,answer:a,items,pass:items.every(i=>i.ok)}}
 const goalText=(s,i)=>goal[i.kind](i.goal)
 const gotText=i=>silent.includes(i.kind)?'':faults[i.kind]?i.got?both(i.got+' '+faults[i.kind][0],i.got+' '+faults[i.kind][1]):'':times.includes(i.kind)?span(i.got):nice(i.got)+(unit[i.kind]||'')
 const goals=scene=>verdict(scene,{}).items.map(i=>goalText(scene,i))
 const words=(k,v)=>{const t=picks[k][1](v);return t.includes('|')?t:t+'|'+t}
 const say=(scene,c,tr)=>Object.keys(scene.picks).map(k=>tr(picks[k][0]).replace(/…$/,'')+' <b>'+tr(words(k,tidy(scene,c)[k]))+'</b>').join('<br>')
 function clue(scene,ref,c){
  const a=tidy(scene,c||scene.start),b=tidy(scene,ref),k=Object.keys(scene.picks).find(k=>a[k]!==b[k])||Object.keys(scene.picks)[0],q=half(picks[k][0]),v=half(words(k,b[k]));return both('This decision works: '+q[0]+' → '+v[0],'Esta decisión sirve: '+q[1]+' → '+v[1])}
 function board(box,scene,o){
  const {T,tr,esc}=o,e=t=>esc(tr(t));let pick=tidy(scene,scene.start),told=null,read=false
  const note=(title,list)=>'<div class="erNote"><b>'+title+'</b><ul>'+list.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>',li=(cls,html)=>'<li class="'+cls+'">'+html+'</li>',kit={T,e,li,note,S:scene}
  const fixed=Object.entries(scene.fixed||{}).map(([k,v])=>e(picks[k][0])+' <b>'+e(words(k,v))+'</b>')
  function draw(focus){
   read=!!box.querySelector('details')?.open
   box.innerHTML=facts(kit)[scene.what]()+'<div class="erDeal erPicks">'+Object.entries(scene.picks).map(([k,list])=>'<fieldset class="erNote erGuards"><legend>'+e(picks[k][0])+'</legend>'+list.map(v=>'<label><input type="radio" name="p-'+k+'" data-pick="'+k+'" value="'+v+'" '+(pick[k]===v?'checked':'')+'> <span>'+e(words(k,v))+'</span></label>').join('')+'</fieldset>').join('')+'</div>'+
   (fixed.length?note(T('Already decided','Ya decidido'),fixed):'')+'<p class="erRow"><button class="primary" data-sail>'+e(go)+'</button></p><details class="erSmall"'+(read?' open':'')+'><summary>'+T('The rules of this test','Las reglas de esta prueba')+'</summary><ul>'+rules[scene.what].map(t=>'<li>'+e(t)+'</li>').join('')+'</ul></details>'+(told?'<div class="erNote">'+show(kit)[scene.what](told)+'</div>':'')
   if(focus)box.querySelector(focus)?.focus({preventScroll:true})}
  box.onchange=ev=>{const k=ev.target.dataset?.pick;if(k){pick=tidy(scene,{...pick,[k]:ev.target.value});told=null;draw('[data-pick="'+k+'"]:checked')}}
  box.onclick=ev=>{if(!ev.target.closest('[data-sail]'))return;told=verdict(scene,pick);draw('[data-sail]');o.judge?.(structuredClone(pick))}
  draw()
 }
 return {tidy,choices,verdict,goalText,gotText,goals,words,say,clue,board}
}
export const picks={
base:['What does the image start from?|¿De qué parte la imagen?',table({full:'A complete system, 900 MB|Un sistema completo, 900 MB',slim:'A slim system, 120 MB|Un sistema ligero, 120 MB',tiny:'Almost nothing, 20 MB, without a console|Casi nada, 20 MB, sin consola'})],
order:['What is copied first?|¿Qué se copia primero?',table({code:'Your code, and then the libraries are installed|Tu código, y después se instalan las bibliotecas',libs:'The list of libraries. Your code goes last|La lista de bibliotecas. Tu código va al final'})],
stages:['Where is it built?|¿Dónde se construye?',table({1:'In the same image that travels|En la misma imagen que viaja',2:'In another one. Only the result travels|En otra. Solo viaja el resultado'})],
key:['How does the building use the secret key?|¿Cómo usa la construcción la llave secreta?',table({copy:'It is copied inside|Se copia dentro',erase:'It is copied, and erased in a later step|Se copia, y se borra en un paso posterior',mount:'It is lent for one step and never saved|Se presta durante un paso y no se guarda'})],
tag:['Which name do the machines ask for?|¿Qué nombre piden las máquinas?',table({latest:'“latest”|«latest»',exact:'The exact number of the version|El número exacto de la versión'})],
how:['How does the new version go out?|¿Cómo sale la versión nueva?',table({stop:'Stop everything, then start the new one|Parar todo y arrancar la nueva',roll:'Little by little, in turns|Poco a poco, por turnos',two:'A second complete set, and then the switch|Un segundo juego completo, y luego el cambio',few:'First for a few people|Primero para poca gente'})],
surge:['Extra copies during the change|Copias de más durante el cambio',v=>String(v)],
out:['Copies that may be missing|Copias que pueden faltar',v=>String(v)],
ready:['Does each copy say when it is ready?|¿Cada copia avisa cuando está lista?',v=>v?yes:no],
first:['How many people see it first?|¿Cuánta gente la ve primero?',v=>v+'%|'+v+' %'],
look:['How long do we watch them?|¿Cuánto tiempo se observa?',v=>span(v)],
back:['Who undoes a bad version?|¿Quién deshace una versión mala?',table({hand:'A person: 15 minutes|Una persona: 15 minutos',auto:'The system: 1 minute|El sistema: 1 minuto'})],
size:['Which machines are rented?|¿Qué máquinas se alquilan?',table({small:'Small: 2 cores, 4 GB, 20 coins|Pequeñas: 2 núcleos, 4 GB, 20 monedas',medium:'Medium: 4 cores, 8 GB, 40 coins|Medianas: 4 núcleos, 8 GB, 40 monedas',big:'Big: 8 cores, 16 GB, 80 coins|Grandes: 8 núcleos, 16 GB, 80 monedas'})],
count:['How many machines?|¿Cuántas máquinas?',v=>String(v)],
ask:['How much does each copy reserve?|¿Cuánto reserva cada copia?',table({.5:'Half of what it uses|La mitad de lo que usa',1:'What it uses|Lo que usa',2:'Twice what it uses|El doble de lo que usa'})],
spread:['Are equal copies kept apart?|¿Se separan las copias iguales?',v=>v?yes:no],
aim:['How full should each copy be?|¿Qué tan llena debe ir cada copia?',v=>v+'%|'+v+' %'],
min:['Copies, at least|Copias, como mínimo',v=>String(v)],
max:['Copies, at most|Copias, como máximo',v=>String(v)],
calm:['How long does it wait before removing copies?|¿Cuánto espera antes de quitar copias?',v=>span(v)],
boot:['How long does a new copy take to be ready?|¿Cuánto tarda una copia nueva en estar lista?',v=>span(v)],
on:['What does the alarm look at?|¿Qué mira la alarma?',table({cause:'The processor of the machines|El procesador de las máquinas',pain:'The requests that fail|Las peticiones que fallan'})],
at:['It rings when it reaches…|Suena cuando llega a…',v=>v+'% of failures|'+v+' % de fallos'],
win:['It takes the average of…|Hace el promedio de…',v=>span(v)],
slow:['Is there a second alarm, slow and quiet?|¿Hay una segunda alarma, lenta y discreta?',v=>v?'Yes: 0.5% of failures in 6 hours|Sí: 0.5 % de fallos en 6 horas':no]}
const first={image:{base:'full',order:'code',stages:1,key:'mount',tag:'exact'},ship:{how:'roll',surge:1,out:0,ready:1,first:5,look:10,back:'hand'},pack:{size:'medium',count:3,ask:1,spread:1},tend:{aim:70,min:2,max:20,calm:5,boot:.5},alarm:{on:'pain',at:1,win:5,slow:0}}
// ---- image. scene: libs [MB, seconds], code [MB, seconds], tools MB (compiler), every (the libraries change once in so many releases), net MB a second
const bases={full:900,slim:120,tiny:20}
function image(s,a){
 const [lm,ls]=s.libs,[cm,cs]=s.code,far=a.order==='libs'
 // A step that changes throws away the memory of all the steps after it.
 const got={size:bases[a.base]+lm+cm+(a.stages===1?s.tools:0),build:cs+(far?ls/s.every:ls),moved:cm+(far?lm/s.every:lm),leak:a.key==='mount'?0:1,mixed:a.tag==='latest'?1:0};got.pull=got.size/s.net
 return {got,rows:[]}}

// ---- ship. scene: copies, per (requests a second that one copy serves), rps, boot (seconds), bad {share, seen (minutes until the numbers show it)} or {dead:1} (it never starts)
function ship(s,a){
 const need=s.rps,wave=a.surge+a.out,turns=wave?Math.ceil(s.copies/wave):Infinity,few=Math.max(1,Math.ceil(s.copies*a.first/100))
 let lost,time,extra
 // Without the notice, nobody waits: all the copies are changed while the new ones are still waking up.
 const blind=()=>{lost=need*s.boot;time=s.boot/60}
 if(a.how==='stop'){blind();extra=0}
 else if(a.how==='two'){extra=s.copies;if(a.ready){lost=0;time=s.boot/60}else blind()}
 else{extra=a.how==='few'?Math.max(few,a.surge):a.surge
  if(!wave){lost=0;time=Infinity}else if(!a.ready)blind();else{lost=Math.max(0,need-(s.copies-a.out)*s.per)*s.boot*turns;time=turns*s.boot/60}
  if(a.how==='few')time+=s.boot/60+a.look}
 const undo=a.how==='two'?.5:(a.back==='auto'?1:15)+s.boot/60,b=s.bad
 let harm=0,seen=0,share=100
 if(b?.dead){
  // It never gets ready. With the notice, the change stays still and the old copies go on working.
  if(a.how==='stop'||!a.ready)harm=need*60*undo
  else if(a.how==='roll'||a.how==='few')harm=Math.max(0,need-(s.copies-(a.how==='few'?0:a.out))*s.per)*60*undo,share=0;else share=0
 }else if(b){
  if(a.how==='few'){const part=a.first/100;if(a.look>=b.seen){harm=need*b.share*part*60*(b.seen+(a.back==='auto'?1:15));share=a.first}else harm=need*b.share*60*(part*a.look+(b.seen-a.look)+undo)}
  else harm=need*b.share*60*(b.seen+undo)
  seen=b.seen}
 return {got:{lost:Math.round(lost),time,extra,harm:Math.round(harm)},undo,turns,share,seen,rows:[]}}

// ---- pack. scene: kinds [[name, copies, cores, GB]]. Copies are placed in the order of the list.
const machine={small:[2,4,20],medium:[4,8,40],big:[8,16,80]}
function place(list,rooms,a){// list: [kind, cores, GB]. It returns what did not fit.
 const [c,g]=machine[a.size],left=[]
 for(const p of list){
  const fits=rooms.map((r,i)=>i).filter(i=>rooms[i].reduce((n,q)=>n+q[1]*a.ask,p[1]*a.ask)<=c+1e-9&&rooms[i].reduce((n,q)=>n+q[2]*a.ask,p[2]*a.ask)<=g+1e-9)
  const same=i=>rooms[i].filter(q=>q[0]===p[0]).length,use=i=>rooms[i].reduce((n,q)=>n+q[1],0)
  if(a.spread)fits.sort((x,y)=>same(x)-same(y)||use(x)-use(y)||x-y)
  if(fits.length)rooms[fits[0]].push(p);else left.push(p)}
 return left}
const burst=(r,a)=>r.reduce((n,q)=>n+q[1],0)>machine[a.size][0]+1e-9||r.reduce((n,q)=>n+q[2],0)>machine[a.size][1]+1e-9
function pack(s,a){
 const all=s.kinds.flatMap(([,n,c,g],k)=>Array.from({length:n},()=>[k,c,g])),rooms=Array.from({length:a.count},()=>[]),left=place(all,rooms,a)
 let gone=0,homeless=0,worst=0
 rooms.forEach((r,i)=>{const rest=rooms.filter((_,j)=>j!==i).map(x=>[...x]),stop=s.kinds.filter((_,k)=>r.some(q=>q[0]===k)&&!rest.some(x=>x.some(q=>q[0]===k))).length,out=place(r,rest,a).length+rest.filter(x=>burst(x,a)).length
  if(stop*1000+out>gone*1000+homeless||!i)gone=stop,homeless=out,worst=i})
 return {got:{waiting:left.length,burst:rooms.filter(r=>burst(r,a)).length,gone,homeless,coins:machine[a.size][2]*a.count},rows:rooms.map(r=>({list:s.kinds.map((_,k)=>r.filter(q=>q[0]===k).length),cores:r.reduce((n,q)=>n+q[1],0),gb:r.reduce((n,q)=>n+q[2],0),bad:burst(r,a)})),worst,left}}

// ---- tend. scene: per (requests a second of one full copy), minutes, load [[from minute, rps]], or wave [low, high, minutes of each part]
export const loadAt=(s,m)=>s.wave?s.wave[Math.floor(m/s.wave[2])%2]:s.load.filter(x=>x[0]<=m+1e-9).at(-1)[1]
function tend(s,a){
 const rows=[],asked=[],coming=[];let live=Math.max(a.min,Math.min(a.max,Math.ceil(loadAt(s,0)/(s.per*a.aim/100)))),lost=0,hours=0,cuts=0,all=0,top=0
 for(let m=0;m<s.minutes;m+=.25){
  while(coming.length&&coming[0][0]<=m+1e-9)live+=coming.shift()[1]
  const load=loadAt(s,m),cap=live*s.per,miss=Math.max(0,load-cap);lost+=miss*15;all+=load*15
  const wish=Math.max(a.min,Math.min(a.max,Math.ceil(load/(s.per*a.aim/100)-1e-9)));asked.push([m,wish])
  const due=live+coming.reduce((n,c)=>n+c[1],0),calm=Math.max(...asked.filter(x=>x[0]>=m-a.calm-1e-9).map(x=>x[1]))
  // It adds at once and removes only when nobody has asked for more during the calm time.
  if(wish>due)coming.push([m+a.boot,wish-due]);else if(calm<live&&!coming.length){live=calm;cuts++}
  hours+=live/240;top=Math.max(top,live);rows.push({m,load,cap,miss,live})}
 return {got:{refused:+(lost/all*100).toFixed(2),hours:+hours.toFixed(1),cuts},rows,top}}

// ---- alarm. scene: events [{name, fail (% of requests), for (minutes), busy (the processor is full), real}]
const quiet={at:.5,win:360}
const rings=(e,at,win)=>e.fail>=at&&win*at/e.fail<=e.for+1e-9?Math.max(1,win*at/e.fail):Infinity
function alarm(s,a){
 const rows=s.events.map(e=>{const loud=a.on==='cause'?e.busy?1:Infinity:rings(e,a.at,a.win),soft=a.slow?rings(e,quiet.at,quiet.win):Infinity;return {...e,loud,soft,when:Math.min(loud,soft)}})
 const real=rows.filter(r=>r.real)
 return {rows,got:{deaf:real.filter(r=>r.when===Infinity).length,noise:rows.filter(r=>!r.real&&r.loud<Infinity).length,late:Math.max(0,...real.filter(r=>r.when<Infinity).map(r=>r.when))}}}

const engines={image,ship,pack,tend,alarm}
const goal={
size:g=>both('The image weighs at most '+nice(g)+' MB','La imagen pesa como máximo '+nice(g)+' MB'),
build:g=>both('A usual build takes at most '+nice(g)+' s','Una construcción habitual tarda como máximo '+nice(g)+' s'),
moved:g=>both('Each release moves at most '+nice(g)+' MB to each machine','Cada versión mueve como máximo '+nice(g)+' MB a cada máquina'),
pull:g=>both('A new machine downloads it in '+nice(g)+' s or less','Una máquina nueva la descarga en '+nice(g)+' s o menos'),
leak:()=>'The secret key does not travel inside|La llave secreta no viaja dentro',
mixed:()=>'All the machines run the same version|Todas las máquinas ejecutan la misma versión',
lost:g=>g?both('If the version is good, at most '+nice(g)+' requests are lost','Si la versión es buena, se pierden como máximo '+nice(g)+' peticiones'):'If the version is good, no request is lost|Si la versión es buena, no se pierde ninguna petición',
harm:g=>g?both('If the version is bad, at most '+nice(g)+' requests fail','Si la versión es mala, fallan como máximo '+nice(g)+' peticiones'):'If the version is bad, no request fails|Si la versión es mala, no falla ninguna petición',
extra:g=>both('At most '+g+' extra copies','Como máximo '+g+(g===1?' copia':' copias')+' de más'),
time:g=>both('It is finished in '+span(g)+' or less','Termina en '+span(g)+' o menos'),
waiting:()=>'Every copy has a place|Cada copia tiene un sitio',
burst:()=>'No machine is overloaded|Ninguna máquina se sobrecarga',
gone:()=>'If the worst machine falls, every service keeps a copy alive|Si cae la peor máquina, cada servicio conserva una copia viva',
homeless:()=>'After the fall, every copy finds another place, without overloading it|Tras la caída, cada copia encuentra otro sitio, sin sobrecargarlo',
coins:g=>both('It costs at most '+g+' coins','Cuesta como máximo '+g+' monedas'),
refused:g=>both('At most '+g+'% of the requests are refused','Se rechaza como máximo el '+g+' % de las peticiones'),
hours:g=>both('It uses at most '+nice(g)+' hours of copy','Usa como máximo '+nice(g)+' horas de copia'),
cuts:g=>both('It removes copies at most '+g+' times','Quita copias como máximo '+g+' veces'),
deaf:()=>'It hears every real problem|Oye todos los problemas de verdad',
noise:g=>g?both('It wakes somebody for nothing at most '+g+(g===1?' time':' times'),'Despierta a alguien para nada como máximo '+g+(g===1?' vez':' veces')):'It never wakes anybody for nothing|Nunca despierta a nadie para nada',
late:g=>both('It warns in '+span(g)+' or less','Avisa en '+span(g)+' o menos')}
const unit={size:' MB',moved:' MB',build:' s',pull:' s',refused:' %'}
// A count of faults is shown only when there are some, and it says what it counts.
const faults={waiting:['without a place','sin sitio'],burst:['overloaded','con sobrecarga'],gone:['would stop','se detendrían'],homeless:['without a home','sin casa'],deaf:['not heard','sin oír'],noise:['for nothing','para nada']}
// The rules of each model, in the words of the learner. They must say what the functions above do.
export const rules={
image:['An image is made of layers. When one changes, all the ones after it are made again.|Una imagen está hecha de capas. Cuando una cambia, todas las siguientes se hacen otra vez.','A machine downloads only the layers that it does not have.|Una máquina descarga solo las capas que no tiene.','Erasing a file in a later layer hides it, but it still travels inside.|Borrar un archivo en una capa posterior lo esconde, pero sigue viajando dentro.','“latest” can mean one thing today and another tomorrow.|«latest» puede significar una cosa hoy y otra mañana.','The weights are teaching values.|Los pesos son valores para enseñar.'],
ship:['In turns, each turn changes the extra copies plus the ones that may be missing. The next turn waits until the new ones are ready.|Por turnos, cada turno cambia las copias de más y las que pueden faltar. El siguiente espera a que las nuevas estén listas.','If the copies do not say when they are ready, all are changed while the new ones are still waking up.|Si las copias no avisan cuando están listas, se cambian todas mientras las nuevas aún despiertan.','A version that never gets ready stops the change, if somebody waits for the notice.|Una versión que nunca está lista detiene el cambio, si alguien espera el aviso.','A bad version hurts from the moment it is out until the numbers show it and somebody undoes it. With a second set, undoing takes 30 seconds.|Una versión mala hace daño desde que sale hasta que los números lo muestran y alguien la deshace. Con un segundo juego, deshacer tarda 30 segundos.','If you watch a few people for less time than the fault needs to show, it goes on to everybody.|Si observas a poca gente menos tiempo del que la falla tarda en verse, pasa a todo el mundo.'],
pack:['A copy goes to a machine if its reserve fits, in cores and in memory.|Una copia va a una máquina si su reserva cabe, en núcleos y en memoria.','If they are kept apart, it chooses the machine with fewest equal copies, and then the emptiest one. If not, the first one that has room.|Si se separan, elige la máquina con menos copias iguales, y luego la más vacía. Si no, la primera que tenga sitio.','A machine is overloaded when its copies really use more than it has, whatever they reserved.|Una máquina se sobrecarga cuando sus copias usan de verdad más de lo que tiene, reserven lo que reserven.','Then each machine is tried: it falls, and its copies look for another place. The worst case counts.|Después se prueba cada máquina: cae, y sus copias buscan otro sitio. Cuenta el peor caso.'],
tend:['Every 15 seconds: copies = requests ÷ (what a full copy serves × how full it should be), rounded up.|Cada 15 segundos: copias = peticiones ÷ (lo que sirve una copia llena × lo llena que debe ir), redondeado hacia arriba.','A new copy costs from the moment it is ready. Until then it does not help.|Una copia nueva cuesta desde que está lista. Hasta entonces no ayuda.','It removes copies when nobody has asked for more during the waiting time.|Quita copias cuando nadie ha pedido más durante el tiempo de espera.','What does not fit is refused.|Lo que no cabe se rechaza.'],
alarm:['The average grows little by little: with 10% of failures and an alarm at 1% over 60 minutes, it rings after 6.|El promedio crece poco a poco: con 10 % de fallos y una alarma en 1 % durante 60 minutos, suena a los 6.','If the problem ends before, the alarm does not ring.|Si el problema termina antes, la alarma no suena.','The alarm of the processor rings in 1 minute if the processor is full, whether anybody suffers or not.|La alarma del procesador suena en 1 minuto si el procesador está lleno, sufra alguien o no.','The slow alarm leaves a note for the morning. It wakes nobody.|La alarma lenta deja una nota para la mañana. No despierta a nadie.']}

const facts=({T,e,note,S})=>({
  image:()=>note(T('What goes inside','Lo que va dentro'),[T('Libraries: ','Bibliotecas: ')+S.libs[0]+' MB · '+S.libs[1]+' s',T('Your code: ','Tu código: ')+S.code[0]+' MB · '+S.code[1]+' s',T('Tools for building: ','Herramientas para construir: ')+S.tools+' MB',T('The libraries change once in ','Las bibliotecas cambian una vez cada ')+S.every+T(' releases',' versiones'),T('The network gives ','La red da ')+S.net+' MB/s']),
  ship:()=>note(T('The system today','El sistema hoy'),[S.copies+' '+T('copies. Each one serves ','copias. Cada una sirve ')+S.per+T(' requests a second',' peticiones por segundo'),T('Requests: ','Peticiones: ')+S.rps+T(' a second',' por segundo'),T('A new copy takes ','Una copia nueva tarda ')+S.boot+T(' s to be ready',' s en estar lista'),...(S.bad?[S.bad.dead?T('The bad version never starts','La versión mala nunca arranca'):T('The bad version makes ','La versión mala hace fallar el ')+S.bad.share*100+T('% of its requests fail. The numbers show it after ',' % de sus peticiones. Los números lo muestran tras ')+span(S.bad.seen)]:[])]),
  pack:()=>note(T('What must be placed, in this order','Lo que hay que colocar, en este orden'),S.kinds.map(([n,k,c,g])=>e(n)+': '+k+' × '+c+' '+T(c===1?'core':'cores',c===1?'núcleo':'núcleos')+', '+g+' GB')),
  tend:()=>note(T('The load','La carga'),[S.wave?T('It changes every ','Cambia cada ')+S.wave[2]+' min: '+S.wave[0]+' ↔ '+S.wave[1]+' /s':S.load.map(([m,r])=>T('minute ','minuto ')+m+': '+r+' /s').join(' · '),T('A full copy serves ','Una copia llena sirve ')+S.per+' /s',T('The test lasts ','La prueba dura ')+S.minutes+' min']),
  alarm:()=>note(T('What happened last month','Lo que pasó el mes pasado'),S.events.map(x=>e(x.name)+': '+T('fails ','falla el ')+x.fail+T('% for ',' % durante ')+span(x.for)+' · '+(x.busy?T('processor full','procesador lleno'):T('processor calm','procesador tranquilo'))+' · <b>'+(x.real?T('real problem','problema de verdad'):T('nobody should wake up','nadie debería despertarse'))+'</b>'))})
const show=({T,e,li,S})=>({
  image:r=>'<p class="erBig">'+nice(r.got.size)+' MB</p><p>'+T('Usual build: ','Construcción habitual: ')+nice(r.got.build)+' s · '+T('each release moves ','cada versión mueve ')+nice(r.got.moved)+' MB · '+T('new machine: ','máquina nueva: ')+nice(r.got.pull)+' s</p>'+(r.got.leak?'<p>✕ '+T('The key can be read by anybody who has the image.','Cualquiera que tenga la imagen puede leer la llave.')+'</p>':'')+(r.got.mixed?'<p>✕ '+T('Two machines that started on different days run different versions.','Dos máquinas que arrancaron en días distintos ejecutan versiones distintas.')+'</p>':''),
  ship:r=>'<ul class="erDrill">'+li(r.got.lost?'bad':'','<b>'+T('A good version','Una versión buena')+'</b><br>'+(r.got.time===Infinity?T('It cannot begin: there is no extra copy and none may be missing.','No puede empezar: no hay copia de más y no puede faltar ninguna.'):T('Lasts ','Dura ')+span(r.got.time)+' · '+T('requests lost: ','peticiones perdidas: ')+'<b>'+nice(r.got.lost)+'</b>'))+(S.bad?li(r.got.harm?'bad':'','<b>'+T('A bad version','Una versión mala')+'</b><br>'+(S.bad.dead?r.share?T('It reaches everybody and nothing answers.','Llega a todo el mundo y nada responde.'):T('It never gets ready, and the change stops there.','Nunca está lista, y el cambio se detiene ahí.'):T('It is seen by ','La ve el ')+r.share+T('% of the people.',' % de la gente.'))+' '+T('Requests that fail: ','Peticiones que fallan: ')+'<b>'+nice(r.got.harm)+'</b>'):'')+'</ul>',
  pack:r=>'<ul class="erDrill">'+r.rows.map((m,i)=>li(m.bad||i===r.worst&&r.got.gone?'bad':'','<b>'+T('Machine ','Máquina ')+(i+1)+'</b> · '+nice(m.cores)+' '+T('cores','núcleos')+', '+nice(m.gb)+' GB '+(m.bad?'<b>'+T('overloaded','sobrecargada')+'</b>':'')+(i===r.worst?' <small>'+T('the worst one to lose','la peor para perder')+(r.got.gone?' · '+T('services that would stop: ','servicios que se detendrían: ')+r.got.gone:'')+'</small>':'')+'<div class="erMay"><p>'+(m.list.map((n,k)=>n?'<span class="yes">'+e(S.kinds[k][0])+' × '+n+'</span>':'').join('')||T('empty','vacía'))+'</p></div>')).join('')+(r.left.length?li('bad',T('Without a place: ','Sin sitio: ')+'<b>'+r.left.length+'</b>'):'')+'</ul>',
  tend:r=>{const top=Math.max(...r.rows.map(x=>Math.max(x.load,x.cap)))*1.05,w=720/r.rows.length,wide=(w+.4).toFixed(2),y=v=>150-v/top*145
   return '<svg class="erStorm" viewBox="0 0 720 170" role="img" aria-label="'+T('Requests and room for them during the test','Peticiones y sitio para ellas durante la prueba')+'">'+r.rows.map((x,i)=>'<rect class="ok" x="'+(i*w).toFixed(1)+'" y="'+y(Math.min(x.load,x.cap)).toFixed(1)+'" width="'+wide+'" height="'+(150-y(Math.min(x.load,x.cap))).toFixed(1)+'"/>'+(x.miss?'<rect class="no" x="'+(i*w).toFixed(1)+'" y="'+y(x.load).toFixed(1)+'" width="'+wide+'" height="'+(y(x.cap)-y(x.load)).toFixed(1)+'"/>':'')+'<rect class="fall" x="'+(i*w).toFixed(1)+'" y="'+(y(x.cap)-1).toFixed(1)+'" width="'+wide+'" height="2.5"/>').join('')+'<text x="4" y="166">0</text><text x="716" y="166" text-anchor="end">'+S.minutes+' min</text></svg><p class="erSmall">'+T('Green: served. Red: refused. Line: room of the copies that are ready.','Verde: atendidas. Rojo: rechazadas. Línea: sitio de las copias listas.')+' '+T('Most copies: ','Máximo de copias: ')+r.top+' · '+T('hours of copy: ','horas de copia: ')+r.got.hours+' · '+T('refused: ','rechazado: ')+r.got.refused+' %</p>'},
  alarm:r=>'<ul class="erDrill">'+r.rows.map(x=>li(x.real?x.when===Infinity?'bad':'':x.loud<Infinity?'bad':'','<b>'+e(x.name)+'</b><br>'+(x.loud<Infinity?T('Wakes somebody after ','Despierta a alguien tras ')+'<b>'+span(x.loud)+'</b>'+(x.real?'':' · '+T('for nothing','para nada')):x.soft<Infinity?T('Leaves a note after ','Deja una nota tras ')+'<b>'+span(x.soft)+'</b>':T('Silence','Silencio')+(x.real?' · '+T('nobody finds out','nadie se entera'):'')))).join('')+'</ul>'})
export const {tidy,choices,verdict,goalText,gotText,goals,words,say,clue,board:yard}=crew({picks,first,engines,goal,unit,faults,silent:['leak','mixed'],times:['time','late'],rules,facts,show,go:'Set sail|Zarpar'})
