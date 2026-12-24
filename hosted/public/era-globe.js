// The world without edges: what changes when the people of one system live on several continents. Five models share the board of the yard (crew, in era-yard.js).
// They are models: the same choices always give the same answer, and every rule is written here and shown to the learner.
//  map    Copies of the data in several cities. Who accepts the changes, and how far does each person travel?
//  sun    The evening goes around the planet. How many machines does each city keep on, and who helps when one falls?
//  law    Some data may not leave the country of its owner. What travels in its place?
//  film   Films for everybody: where the copies are, how many films each one keeps and in which qualities.
//  chat   Millions of open lines: how many per machine, how often they say “I am still here”, and what happens when one falls.
import {crew,both,nice,table} from './era-yard.js'
// Name and hours of difference with Greenwich. Round trips in ms: rounded values, close to the ones that are measured on public networks.
export const cities={sa:['São Paulo',-3],va:['Virginia',-5],du:['Dublin|Dublín',0],mu:['Mumbai|Bombay',5],si:['Singapore|Singapur',8],sy:['Sydney|Sídney',10]}
const trips={'sa va':115,'sa du':180,'sa mu':300,'sa si':320,'sa sy':310,'va du':70,'va mu':190,'va si':220,'va sy':200,'du mu':120,'du si':175,'du sy':260,'mu si':60,'mu sy':150,'si sy':90}
export const trip=(a,b)=>a===b?10:trips[a+' '+b]||trips[b+' '+a]
const name=(c,es)=>{const t=cities[c][0].split('|');return t[es?1:0]||t[0]}
const flag=v=>v?'Yes|Sí':'No'
const ways=table({all:'It is copied to all the cities|Se copia a todas las ciudades',home:'It stays in the city of the person|Se queda en la ciudad de la persona',veil:'It stays, and a code travels in its place|Se queda, y viaja un código en su lugar',blur:'Only sums of many people leave|Solo salen sumas de mucha gente'})
export const picks={
at:['In which cities is there a copy of the data?|¿En qué ciudades hay una copia de los datos?',v=>both(v.split(' ').map(c=>name(c)).join(', '),v.split(' ').map(c=>name(c,1)).join(', '))],
lead:['Which city commands?|¿Qué ciudad manda?',v=>v?cities[v][0]:'The first of the list|La primera de la lista'],
order:['Who accepts the changes?|¿Quién acepta los cambios?',table({one:'One city commands, and copies to the others afterwards|Una ciudad manda, y copia a las demás después',most:'One city commands, and waits for a majority|Una ciudad manda, y espera a la mayoría',any:'Any city accepts changes|Cualquier ciudad acepta cambios',own:'The city of each person commands over their data|La ciudad de cada persona manda sobre sus datos'})],
read:['Where do people read?|¿Dónde lee la gente?',table({near:'In the nearest copy|En la copia más cercana',boss:'In the city that commands|En la ciudad que manda'})],
size:['Machines that each city can turn on|Máquinas que puede encender cada ciudad',v=>both(v+'% of what its own evening needs',v+' % de lo que pide su propia tarde')],
follow:['Which ones are on?|¿Cuáles están encendidas?',v=>v?both('The ones of this hour, and '+v+'% more','Las de esta hora, y un '+v+' % más'):'All of them, day and night|Todas, de día y de noche'],
spill:['What about the people who do not fit?|¿Y la gente que no cabe?',table({no:'They are refused|Se rechaza',near:'They go to the nearest city|Va a la ciudad más cercana',any:'They go to any city with room, the nearest first|Va a cualquier ciudad con sitio, empezando por la más cercana'})],
name:['The name and the address|El nombre y la dirección',ways],
buy:['What each person buys|Lo que compra cada persona',ways],
move:['Where each person is|Dónde está cada persona',ways],
heal:['What the doctor wrote|Lo que se escribió en la consulta médica',ways],
wipe:['How is a person erased?|¿Cómo se borra a una persona?',table({walk:'Copy by copy, city by city|Copia por copia, ciudad por ciudad',key:'Their data have their own key, and the key is destroyed|Sus datos tienen llave propia, y se destruye la llave'})],
box:['Where are the copies of the films?|¿Dónde están las copias de las películas?',table({core:'Only in the centre|Solo en el centro',edge:'In the large cities|En las grandes ciudades',inside:'Inside the network of each provider|Dentro de la red de cada proveedor'})],
keep:['How much of the catalogue does each box keep?|¿Cuánto del catálogo guarda cada caja?',v=>both(v+'%, the most watched',v+' %, lo más visto')],
fill:['When are the boxes filled?|¿Cuándo se llenan las cajas?',table({ask:'When somebody asks for a film|Cuando alguien pide una película',night:'At night, with what will be watched tomorrow|De noche, con lo que se verá mañana'})],
steps:['In which qualities is each film kept?|¿En qué calidades se guarda cada película?',table({one:'One: 5 Mbps|Una: 5 Mbps',few:'Three: 1, 3 and 8 Mbps|Tres: 1, 3 y 8 Mbps',many:'Six: from 0.3 to 16 Mbps|Seis: de 0.3 a 16 Mbps'})],
link:['How does a telephone find out?|¿Cómo se entera un teléfono?',table({ask:'It asks every 5 seconds|Pregunta cada 5 segundos',open:'It keeps a line open|Mantiene una línea abierta'})],
each:['Open lines in each machine|Líneas abiertas en cada máquina',v=>v+',000|'+v+' 000'],
beat:['How often does a quiet line say “I am still here”?|¿Cada cuánto dice una línea callada «sigo aquí»?',v=>v+' s'],
back:['If a machine falls, when do its people come back?|Si cae una máquina, ¿cuándo vuelve su gente?',table({now:'All at once|Toda a la vez',dice:'Each one at random within a minute|Cada quien al azar, dentro de un minuto'})],
fan:['How does a message to a group travel?|¿Cómo viaja un mensaje a un grupo?',table({each:'One for each person|Uno por cada persona',once:'One for each machine, which shares it out|Uno por cada máquina, que lo reparte'})],
hold:['Is the message kept until the telephone says “received”?|¿Se guarda el mensaje hasta que el teléfono dice «recibido»?',flag]}
const first={map:{at:'va',lead:'',order:'one',read:'near'},sun:{size:100,follow:0,spill:'no'},law:{name:'home',buy:'home',move:'home',heal:'home',wipe:'walk'},film:{box:'core',keep:10,fill:'night',steps:'few'},chat:{link:'open',each:100,beat:60,back:'dice',fan:'once',hold:1}}

// ---- map. scene: people [[city, share]], mine (each datum is touched only by its owner), adds (the changes can be added in any order)
function map(s,a){
 // The city that commands always has a copy.
 const rule=['one','most'].includes(a.order),homes=[...new Set([...a.at.split(' '),...(rule&&a.lead?[a.lead]:[])])],n=homes.length,lead=rule&&a.lead||homes[0]
 const votes=homes.filter(c=>c!==lead).map(c=>trip(lead,c)).sort((x,y)=>x-y),agree=a.order==='most'&&n>1?votes[Math.floor(n/2)-1]:0
 const rows=s.people.map(([c,share])=>{
  const all=homes.map(h=>trip(c,h)),near=Math.min(...all),far=a.order==='own'&&s.mine?near:Math.max(...all),boss=rule?trip(c,lead):far
  return {c,share,read:a.read==='near'?near:boss,write:a.order==='any'?near:boss+agree}})
 const top=k=>Math.max(...rows.map(r=>r[k]))
 return {homes,lead:rule?lead:null,agree,rows,got:{read:top('read'),write:top('write'),mid:rows.reduce((m,r)=>m+r.share*r.read,0),old:n>1&&a.read==='near'&&!(a.order==='own'&&s.mine)?1:0,clash:a.order==='any'&&n>1&&!s.adds?1:0,gone:a.order==='most'&&n>1?0:1,stop:n===1||a.order==='most'&&n===2?1:0,homes:n}}}

// ---- sun. scene: towns [[city, thousands of requests a second at its best hour]]. A machine serves a thousand.
export const evening=(peak,city,h)=>peak*(.6+.4*Math.cos((h+cities[city][1]-20)*Math.PI/12))
function sun(s,a){
 const towns=s.towns,need=(t,h)=>evening(t[1],t[0],h),on=(t,h)=>{const full=t[1]*a.size/100;return a.follow?Math.min(full,need(t,h)*(1+a.follow/100)):full}
 let far=0
 function day(h,down){
  const room=towns.map((t,i)=>i===down?0:on(t,h)),left=towns.map((t,i)=>{const use=Math.min(room[i],need(t,h));room[i]-=use;return need(t,h)-use});let miss=0
  left.forEach((x,i)=>{
   if(x>1e-9&&a.spill!=='no'){const to=towns.map((_,j)=>j).filter(j=>j!==i&&j!==down).sort((p,q)=>trip(towns[i][0],towns[p][0])-trip(towns[i][0],towns[q][0])).slice(0,a.spill==='near'?1:9)
    for(const j of to){const go=Math.min(x,room[j]);if(go>1e-9){room[j]-=go;x-=go;far=Math.max(far,trip(towns[i][0],towns[j][0]))}}}
   miss+=x})
  return miss}
 const rows=[...Array(24).keys()].map(h=>{const load=towns.reduce((n,t)=>n+need(t,h),0),falls=towns.map((_,i)=>day(h,i)/load*100),worst=falls.indexOf(Math.max(...falls));return {h,load,cap:towns.reduce((n,t)=>n+on(t,h),0),miss:day(h,-1),fall:falls[worst],worst}})
 const sum=k=>rows.reduce((n,r)=>n+r[k],0),bad=rows.reduce((b,r)=>r.fall>b.fall+1e-9?r:b)
 return {rows,bad,got:{refused:+(sum('miss')/sum('load')*100).toFixed(1),fall:+bad.fall.toFixed(1),hours:Math.round(sum('cap')),trip:far}}}

// ---- law. scene: count (cities), data {name: 'free' | 'stay' (it may not leave) | 'sum' (not even a code of each person may leave)}, needs [[what for, which datum, 'see' | 'match' | 'count']]
function law(s,a){
 const broken=Object.entries(s.data).filter(([k,r])=>r!=='free'&&a[k]==='all'||r==='sum'&&a[k]==='veil').map(x=>x[0])
 const jobs=s.needs.map(([t,k,how])=>{const w=a[k];return {t,k,how,far:w==='home'||w==='veil'&&how==='see',blind:w==='blur'&&how!=='count'}})
 const places=Object.keys(s.data).reduce((n,k)=>n+(a[k]==='all'?s.count:1),0)
 return {broken,jobs,got:{law:broken.length,blind:jobs.filter(j=>j.blind).length,far:jobs.filter(j=>j.far&&!j.blind).length,erase:a.wipe==='key'?1:places}}}

// ---- film. scene: peak (Gbps at the best hour), tb (the catalogue in one quality of 5 Mbps), towns, nets (large cities, providers), lines [[share of people, Mbps]]
export const ladder={one:[5],few:[1,3,8],many:[.3,.8,1.5,3,6,16]}
const away={core:150,edge:30,inside:8}
function film(s,a){
 // A few films are most of what is watched: the share is the part of the catalogue raised to 0.2.
 const core=a.box==='core',hit=core?0:(a.keep/100)**.2,rungs=ladder[a.steps],places=core?1:a.box==='edge'?s.towns:s.nets
 const rows=s.lines.map(([share,line])=>{const got=rungs.filter(r=>r<=line).at(-1)||0;return {share,line,got}}),part=f=>+(rows.filter(f).reduce((n,r)=>n+r.share,0)*100).toFixed(1)
 return {hit,places,rows,got:{sea:s.peak*(core?1:1-hit+(a.fill==='ask'?.1:0)),start:3*(hit*away[a.box]+(1-hit)*away.core),stall:part(r=>!r.got),soft:part(r=>r.got&&r.got<Math.min(r.line,16)/2),disk:s.tb*rungs.reduce((n,r)=>n+r,0)/5*(core?1:1+places*a.keep/100)}}}

// ---- chat. scene: online (millions), kb (memory of an open line), idle (seconds until the network cuts a quiet line), group [people, messages a second]
function chat(s,a){
 const open=a.link==='open',boxes=open?Math.ceil(s.online*1000/a.each):Math.ceil(s.online*1e6/5/20000),[size,rate]=s.group||[0,0]
 return {got:{boxes,ram:open?a.each*s.kb/1000:0,noise:s.online*1000/(open?a.beat:5),late:open?.1:5,deaf:open&&a.beat>=s.idle?1:0,ghost:open?a.beat*2:10,wave:open?a.each/(a.back==='now'?1:60):0,inner:(a.fan==='each'?size:Math.min(size,boxes))*rate/1000,miss:a.hold?0:1}}}

const engines={map,sun,law,film,chat}
const goal={
read:g=>both('Nobody waits more than '+g+' ms to read','Nadie espera más de '+g+' ms para leer'),
write:g=>both('Nobody waits more than '+g+' ms to save a change','Nadie espera más de '+g+' ms para guardar un cambio'),
mid:g=>both('On average, reading takes '+g+' ms or less','De media, leer tarda '+g+' ms o menos'),
old:()=>'Nobody reads old data|Nadie lee datos viejos',
clash:()=>'Two cities never accept opposite changes|Dos ciudades nunca aceptan cambios contrarios',
gone:()=>'If a city falls, no confirmed change is lost|Si cae una ciudad, no se pierde ningún cambio confirmado',
stop:()=>'If a city falls, the others can go on|Si cae una ciudad, las demás pueden seguir',
homes:g=>both('At most '+g+(g===1?' copy':' copies'),'Como máximo '+g+(g===1?' copia':' copias')),
refused:g=>g?both('On a normal day, at most '+g+'% is refused','En un día normal se rechaza como máximo el '+g+' %'):'On a normal day, nobody is refused|En un día normal no se rechaza a nadie',
fall:g=>g?both('If the worst city falls at the worst hour, at most '+g+'% is refused','Si cae la peor ciudad a la peor hora, se rechaza como máximo el '+g+' %'):'If the worst city falls at the worst hour, nobody is refused|Si cae la peor ciudad a la peor hora, no se rechaza a nadie',
hours:g=>both('At most '+nice(g)+' hours of machine a day','Como máximo '+nice(g)+' horas de máquina al día'),
trip:g=>g?both('Nobody is sent further than '+g+' ms','A nadie se le envía más lejos de '+g+' ms'):'Nobody is sent to another city|A nadie se le envía a otra ciudad',
law:()=>'No law is broken|No se incumple ninguna ley',
blind:()=>'Every job can be done|Todos los trabajos se pueden hacer',
far:g=>g?both('At most '+g+(g===1?' job needs':' jobs need')+' a trip to the city of the person','Como máximo '+g+(g===1?' trabajo necesita':' trabajos necesitan')+' un viaje a la ciudad de la persona'):'No job needs a trip to the city of the person|Ningún trabajo necesita un viaje a la ciudad de la persona',
erase:g=>both('Erasing a person takes at most '+g+(g===1?' action':' actions'),'Borrar a una persona pide como máximo '+g+(g===1?' acción':' acciones')),
sea:g=>both('At the best hour, at most '+nice(g)+' Gbps leave the centre','En la hora punta salen del centro como máximo '+nice(g)+' Gbps'),
start:g=>both('A film begins in '+g+' ms or less, on average','Una película empieza en '+g+' ms o menos, de media'),
stall:g=>g?both('At most '+g+'% of the people have a line too slow to watch','Como máximo el '+g+' % de la gente tiene una línea demasiado lenta para mirar'):'Everybody can watch, even with a slow line|Todo el mundo puede mirar, incluso con una línea lenta',
soft:g=>g?both('At most '+g+'% watch much worse than their line allows','Como máximo el '+g+' % mira mucho peor de lo que permite su línea'):'Nobody watches much worse than their line allows|Nadie mira mucho peor de lo que permite su línea',
disk:g=>both('At most '+nice(g)+' TB of disk in the whole world','Como máximo '+nice(g)+' TB de disco en todo el mundo'),
boxes:g=>both('At most '+nice(g)+' machines','Como máximo '+nice(g)+' máquinas'),
ram:g=>both('Each machine uses at most '+nice(g)+' GB for its lines','Cada máquina usa como máximo '+nice(g)+' GB para sus líneas'),
noise:g=>both('At most '+nice(g)+' thousand empty messages a second','Como máximo '+nice(g)+' mil mensajes vacíos por segundo'),
late:g=>both('A message arrives in '+nice(g)+' s or less','Un mensaje llega en '+nice(g)+' s o menos'),
deaf:()=>'No line is cut in silence|Ninguna línea se corta en silencio',
ghost:g=>both('It notices within '+g+' s that somebody has left','Nota en '+g+' s o menos que alguien se fue'),
wave:g=>both('If a machine falls, at most '+nice(g)+' thousand people a second come back','Si cae una máquina, vuelven como máximo '+nice(g)+' mil personas por segundo'),
inner:g=>both('The groups send at most '+nice(g)+' thousand messages a second between machines','Los grupos envían como máximo '+nice(g)+' mil mensajes por segundo entre máquinas'),
miss:()=>'No message is lost if the telephone is off|No se pierde ningún mensaje si el teléfono está apagado'}
const unit={read:' ms',write:' ms',mid:' ms',trip:' ms',start:' ms',refused:' %',fall:' %',stall:' %',soft:' %',sea:' Gbps',disk:' TB',ram:' GB',late:' s',ghost:' s'}

// The rules of each model, in the words of the learner. They must say what the functions above do.
export const rules={
map:['Each person asks the nearest copy, or the city that commands. A trip inside the same city takes 10 ms.|Cada persona pregunta a la copia más cercana, o a la ciudad que manda. Un viaje dentro de la misma ciudad tarda 10 ms.','If one city commands, the changes travel to it. If it also waits for a majority, the trip to the nearest cities that complete it is added.|Si manda una ciudad, los cambios viajan hasta ella. Si además espera a la mayoría, se suma el viaje a las ciudades más cercanas que la completan.','A majority is more than half: 2 of 3, or 3 of 5. With only 2 copies, both are needed.|La mayoría es más de la mitad: 2 de 3, o 3 de 5. Con solo 2 copias, hacen falta las dos.','Copying afterwards is quick, but the last changes are lost if the city falls before sending them.|Copiar después es rápido, pero los últimos cambios se pierden si la ciudad cae antes de enviarlos.','If any city accepts changes, two of them can accept opposite ones.|Si cualquier ciudad acepta cambios, dos de ellas pueden aceptar cambios contrarios.','If the city of each person commands, their own data are near and fresh. Touching the data of somebody else means travelling to their city.|Si manda la ciudad de cada persona, sus propios datos están cerca y al día. Tocar los de otra persona obliga a viajar a su ciudad.'],
sun:['The load of each city goes up to 100% at eight in the evening, local time, and down to 20% at eight in the morning.|La carga de cada ciudad sube al 100 % a las ocho de la tarde, hora local, y baja al 20 % a las ocho de la mañana.','A machine serves a thousand requests a second. The ones that are on are paid by the hour.|Una máquina atiende mil peticiones por segundo. Las encendidas se pagan por horas.','First each city attends its own people. The room that is left can be lent.|Primero cada ciudad atiende a su gente. El sitio que sobra se puede prestar.','Then each city falls, at each hour of the day. Only the machines that were already on help: the new ones arrive too late. The worst case counts.|Después cae cada ciudad, a cada hora del día. Solo ayudan las máquinas ya encendidas: las nuevas llegan tarde. Cuenta el peor caso.'],
law:['“It may not leave” allows a code to travel, if nobody outside can turn it back into the person.|«No puede salir» permite que viaje un código, si nadie de fuera puede convertirlo otra vez en la persona.','“Only sums” does not allow even that: a code still follows one person.|«Solo sumas» no permite ni eso: un código sigue a una persona.','To see a datum you need the datum. To recognise somebody a code is enough. To count, a sum is enough.|Para ver un dato hace falta el dato. Para reconocer a alguien basta un código. Para contar basta una suma.','What stays at home can be asked for, with a trip.|Lo que se queda en casa se puede pedir, con un viaje.','Each copy of each datum is one action when erasing, unless one single key opens them all.|Cada copia de cada dato es una acción al borrar, salvo que una sola llave las abra todas.','It is a game about design. Real laws have more cases: ask somebody who knows them.|Es un juego sobre diseño. Las leyes reales tienen más casos: pregunta a quien las conozca.'],
film:['A few films are most of what is watched: 1% of the catalogue is 40% of the evening, and 10% is 63%.|Unas pocas películas son casi todo lo que se mira: el 1 % del catálogo es el 40 % de la tarde, y el 10 %, el 63 %.','To begin, a film needs three round trips: 150 ms each one to the centre, 30 to a large city and 8 inside the provider.|Para empezar, una película pide tres idas y vueltas: 150 ms cada una hasta el centro, 30 hasta una gran ciudad y 8 dentro del proveedor.','If the boxes are filled when somebody asks, 10% more leaves the centre at the busiest hour.|Si las cajas se llenan cuando alguien pide, sale del centro un 10 % más a la hora punta.','Each person receives the best quality that fits in their line. If none fits, the film stops all the time.|Cada persona recibe la mejor calidad que cabe en su línea. Si no cabe ninguna, la película se para sin cesar.','Each quality is another file: disk = the centre + the boxes × the part they keep.|Cada calidad es otro archivo: disco = el centro + las cajas × la parte que guardan.'],
chat:['Asking every 5 seconds gives work even when there is nothing new. A machine answers 20,000 questions a second.|Preguntar cada 5 segundos da trabajo aunque no haya nada nuevo. Una máquina responde 20 000 preguntas por segundo.','An open line uses memory. The networks in between cut a line that stays quiet for too long, and they tell nobody.|Una línea abierta usa memoria. Las redes de en medio cortan una línea callada demasiado tiempo, y no avisan a nadie.','After two missed signals, the person is considered gone.|Tras dos señales sin llegar, se considera que la persona se fue.','When a machine falls, all its people look for another one.|Cuando cae una máquina, toda su gente busca otra.','A message to a group goes once to each person, or once to each machine that has somebody of the group.|Un mensaje a un grupo va una vez a cada persona, o una vez a cada máquina que tenga a alguien del grupo.']}

// ---- what the board tells before and after
const pct=x=>nice(x*100)
const laws={free:'it may travel|puede viajar',stay:'it may not leave|no puede salir',sum:'only sums may leave|solo pueden salir sumas'},verbs={see:'see the datum|ver el dato',match:'recognise the person|reconocer a la persona',count:'count|contar'}
const facts=({T,e,note,S})=>({
 map:()=>note(T('Where people live','Dónde vive la gente'),[...S.people.map(([c,x])=>e(cities[c][0])+': '+pct(x)+' %'),S.adds?T('The changes can be added in any order','Los cambios se pueden sumar en cualquier orden'):S.mine?T('Each datum is touched only by its owner','Cada dato lo toca solo su dueño o dueña'):T('Anybody can touch any datum','Cualquiera puede tocar cualquier dato')]),
 sun:()=>note(T('The best hour of each city','La mejor hora de cada ciudad'),S.towns.map(([c,x])=>e(cities[c][0])+': '+x+T(' thousand requests a second at ',' mil peticiones por segundo a las ')+((20-cities[c][1]+24)%24)+':00 '+T('of Greenwich','de Greenwich'))),
 law:()=>note(T('What the laws and the jobs ask for','Lo que piden las leyes y los trabajos'),[T('Cities: ','Ciudades: ')+S.count,...Object.entries(S.data).map(([k,r])=>e(picks[k][0])+': <b>'+e(laws[r])+'</b>'),...S.needs.map(([t,k,how])=>'→ '+e(t)+' <small>'+e(picks[k][0])+' · '+e(verbs[how])+'</small>')]),
 film:()=>note(T('The evening of films','La tarde de películas'),[T('Best hour: ','Hora punta: ')+nice(S.peak)+' Gbps',T('Catalogue in one quality of 5 Mbps: ','Catálogo en una calidad de 5 Mbps: ')+nice(S.tb)+' TB',S.towns+T(' large cities, ',' grandes ciudades, ')+S.nets+T(' providers',' proveedores'),T('Lines of the people: ','Líneas de la gente: ')+S.lines.map(([x,m])=>pct(x)+' % '+m+' Mbps').join(' · ')]),
 chat:()=>note(T('The lines','Las líneas'),[nice(S.online)+T(' million people at once',' millones de personas a la vez'),T('An open line uses ','Una línea abierta usa ')+S.kb+' KB',T('The networks cut a line that is quiet for ','Las redes cortan una línea callada durante ')+S.idle+' s',...(S.group?[T('Groups of ','Grupos de ')+nice(S.group[0])+T(' people, ',' personas, ')+nice(S.group[1])+T(' messages a second',' mensajes por segundo')]:[])])})
const show=({T,e,li,S})=>({
 map:r=>'<ul class="erDrill">'+r.rows.map(x=>li(x.read>S.goals.read||x.write>S.goals.write?'bad':'','<b>'+e(cities[x.c][0])+'</b> · '+T('reads in ','lee en ')+'<b>'+x.read+' ms</b> · '+T('saves in ','guarda en ')+'<b>'+x.write+' ms</b>')).join('')+li('',T('Copies: ','Copias: ')+r.homes.map(c=>e(cities[c][0])).join(', ')+(r.lead?' · '+T('commands: ','manda: ')+e(cities[r.lead][0]):'')+(r.agree?' · '+T('the majority adds ','la mayoría añade ')+r.agree+' ms':''))+(r.got.old?li('',T('The near copy may be a little old.','La copia cercana puede estar un poco vieja.')):'')+(r.got.clash?li('bad',T('Two cities can accept opposite changes at the same time.','Dos ciudades pueden aceptar cambios contrarios a la vez.')):'')+(r.got.stop?li('bad',T('If one city falls, no change can be saved.','Si cae una ciudad, no se puede guardar ningún cambio.')):'')+(r.got.gone?li('',T('If a city falls, its last changes are lost.','Si cae una ciudad, se pierden sus últimos cambios.')):'')+'</ul>',
 sun:r=>{const top=Math.max(...r.rows.map(x=>Math.max(x.load,x.cap)))*1.05,y=v=>150-v/top*145
  return '<svg class="erStorm" viewBox="0 0 720 170" role="img" aria-label="'+T('Requests of the whole world and machines on, hour by hour','Peticiones de todo el mundo y máquinas encendidas, hora a hora')+'">'+r.rows.map((x,i)=>{const good=x.load-x.miss;return '<rect class="ok" x="'+i*30+'" y="'+y(good).toFixed(1)+'" width="28" height="'+(150-y(good)).toFixed(1)+'"/>'+(x.miss>.01?'<rect class="no" x="'+i*30+'" y="'+y(x.load).toFixed(1)+'" width="28" height="'+(y(good)-y(x.load)).toFixed(1)+'"/>':'')+'<rect class="fall" x="'+i*30+'" y="'+(y(x.cap)-1).toFixed(1)+'" width="30" height="2.5"/>'}).join('')+'<text x="4" y="166">0:00</text><text x="716" y="166" text-anchor="end">24:00</text></svg><p class="erSmall">'+T('Green: attended. Red: refused. Line: machines that are on. Hours of Greenwich.','Verde: atendidas. Rojo: rechazadas. Línea: máquinas encendidas. Horas de Greenwich.')+'</p><ul class="erDrill">'+li(r.got.refused?'bad':'',T('A normal day: ','Un día normal: ')+'<b>'+r.got.refused+' %</b> '+T('refused','rechazado'))+li(r.got.fall>5?'bad':'',r.bad.fall>.05?T('The worst fall: ','La peor caída: ')+e(cities[S.towns[r.bad.worst][0]][0])+T(' at ',' a las ')+r.bad.h+':00 · <b>'+r.got.fall+' %</b> '+T('refused','rechazado'):T('Any city can fall at any hour, and the others attend everybody.','Cualquier ciudad puede caer a cualquier hora, y las demás atienden a todo el mundo.'))+li('',T('Hours of machine a day: ','Horas de máquina al día: ')+'<b>'+nice(r.got.hours)+'</b>'+(r.got.trip?' · '+T('longest trip: ','viaje más largo: ')+r.got.trip+' ms':''))+'</ul>'},
 law:r=>'<ul class="erDrill">'+r.broken.map(k=>li('bad',e(picks[k][0])+': <b>'+T('it left when it could not','salió cuando no podía')+'</b>')).join('')+r.jobs.map(j=>li(j.blind?'bad':'',e(j.t)+' · <b>'+(j.blind?T('it cannot be done','no se puede hacer'):j.far?T('with a trip to the city of the person','con un viaje a la ciudad de la persona'):T('done where it is needed','se hace donde hace falta'))+'</b>')).join('')+li('',T('Actions to erase a person: ','Acciones para borrar a una persona: ')+'<b>'+r.got.erase+'</b>')+'</ul>',
 film:r=>'<ul class="erDrill">'+li('',T('The boxes give ','Las cajas dan el ')+'<b>'+nice(r.hit*100)+' %</b>'+T(' of what is watched. ',' de lo que se mira. ')+T('Leave the centre: ','Salen del centro: ')+'<b>'+nice(r.got.sea)+' Gbps</b>')+li(r.got.start>200?'bad':'',T('A film begins in ','Una película empieza en ')+'<b>'+nice(r.got.start)+' ms</b>')+r.rows.map(x=>li(x.got?'':'bad',pct(x.share)+' % · '+T('line of ','línea de ')+x.line+' Mbps → '+(x.got?T('watch at ','mira a ')+'<b>'+x.got+' Mbps</b>':'<b>'+T('it stops all the time','se para sin cesar')+'</b>'))).join('')+li('',T('Disk: ','Disco: ')+'<b>'+nice(r.got.disk)+' TB</b> · '+T(r.places===1?'place':'places',r.places===1?'sitio':'sitios')+': '+r.places)+'</ul>',
 chat:r=>'<ul class="erDrill">'+li('','<b>'+nice(r.got.boxes)+'</b> '+T('machines','máquinas')+(r.got.ram?' · '+nice(r.got.ram)+T(' GB of memory for the lines of each one',' GB de memoria para las líneas de cada una'):''))+li('',T('Empty messages: ','Mensajes vacíos: ')+'<b>'+nice(r.got.noise)+T(' thousand a second',' mil por segundo')+'</b>')+(r.got.deaf?li('bad',T('The networks cut the quiet lines, and nobody notices.','Las redes cortan las líneas calladas, y nadie lo nota.')):'')+(r.got.wave?li(r.got.wave>=100?'bad':'',T('If a machine falls, ','Si cae una máquina, ')+'<b>'+nice(r.got.wave)+T(' thousand people a second</b> come back',' mil personas por segundo</b> vuelven')):'')+(S.group?li('',T('Messages of the groups between machines: ','Mensajes de los grupos entre máquinas: ')+'<b>'+nice(r.got.inner)+T(' thousand a second',' mil por segundo')+'</b>'):'')+(r.got.miss?li('bad',T('If the telephone was off, the message is lost.','Si el teléfono estaba apagado, el mensaje se pierde.')):'')+'</ul>'})
export const {tidy,choices,verdict,goalText,gotText,goals,words,say,clue,board:globe}=crew({picks,first,engines,goal,unit,faults:{law:['broken','sin cumplir'],blind:['impossible','imposibles']},silent:['old','clash','gone','stop','deaf','miss'],times:[],rules,facts,show,go:'Turn the world|Hacer girar el mundo'})
