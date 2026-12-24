// The seal: who may enter, for how long and how far. Four models share one board.
// They are models: the same choices always give the same answer, and every rule is written here.
//  rules   Permission cards. Every person, action and thing is tried: what is needed must open and nothing else may.
//  ticket  A session. For each accident: how many minutes a ticket still opens the door.
//  lock    Passwords. How many can be guessed with a stolen book, at the door or with the book of another site.
//  walls   Doors between rooms. From each broken room, everything that can be reached.
const yes='Yes|Sí',no='No'
export const span=m=>m===0?'0':m<1?Math.round(m*60)+' s':m<90?+m.toFixed(1)+' min':m<2880?+(m/60).toFixed(1)+' h':+(m/1440).toFixed(1)+' d'
export const picks={
life:['A pass opens doors for…|Un pase abre puertas durante…',v=>span(v)],
renew:['Without a new login, passes can be renewed for…|Sin volver a entrar, el pase se renueva durante…',v=>span(v*1440)],
spin:['Is the renewal ticket changed at each use?|¿Se cambia el boleto de renovación en cada uso?',v=>v?yes:no],
list:['When do we look at the list of cancelled passes?|¿Cuándo se mira la lista de pases anulados?',v=>({never:'Never|Nunca',renew:'When the pass is renewed|Al renovar el pase',always:'In every request|En cada petición'})[v]],
tied:['Does the pass work only on its own device?|¿El pase sirve solo en su propio aparato?',v=>v?yes:no],
step:['Is the person asked again before something serious?|¿Se vuelve a preguntar quién es antes de algo serio?',v=>v?yes:no],
grind:['How is the password kept?|¿Cómo se guarda la contraseña?',v=>v===0?'As it is|Tal cual':v<1?'With a fast hash|Con un hash rápido':'With a slow hash of '+v+' ms|Con un hash lento de '+v+' ms'],
salt:['Does each password have its own salt?|¿Cada contraseña tiene su propia sal?',v=>v?yes:no],
tries:['How many wrong attempts can an account receive in an hour?|¿Cuántos intentos fallidos acepta una cuenta por hora?',v=>v?String(v):'As many as they want|Los que quieran'],
ban:['Are the most common passwords refused?|¿Se rechazan las contraseñas más comunes?',v=>v?yes:no],
second:['Is a second proof asked for?|¿Se pide una segunda prueba?',v=>v?yes:no]}
export const acts={r:'read|leer',w:'write|escribir',d:'delete|borrar',s:'sign|firmar',p:'pay|pagar',g:'give permissions|dar permisos'}
const first={ticket:{life:60,renew:30,spin:0,list:'never',tied:0,step:0},lock:{grind:100,salt:1,tries:0,ban:0,second:0}},board=s=>s.what==='rules'||s.what==='walls',size=s=>(s.cards||s.doors).length
// Any saved or invented choice becomes a possible one.
export function tidy(scene,c){
 if(board(scene)){const n=size(scene),keep=scene.keep||[],on=Array.isArray(c?.on)?c.on:[];return {on:Array.from({length:n},(_,i)=>i).filter(i=>keep.includes(i)||on.includes(i))}}
 const all={...first[scene.what],...scene.fixed};for(const [k,list] of Object.entries(scene.picks))all[k]=list.find(v=>String(v)===String(c?.[k]))??list[0];return all}
export function choices(scene){
 if(board(scene)){const free=Array.from({length:size(scene)},(_,i)=>i).filter(i=>!(scene.keep||[]).includes(i));return Array.from({length:2**free.length},(_,b)=>tidy(scene,{on:free.filter((_,i)=>b>>i&1)}))}
 return Object.entries(scene.picks).reduce((all,[k,list])=>all.flatMap(c=>list.map(v=>({...c,[k]:v}))),[{}]).map(c=>tidy(scene,c))}
const item=(kind,got,goal,extra)=>({kind,got,goal,ok:got<=goal+1e-9,...extra})

// ---- rules. who and things: [name, facts]. want[person][thing]: letters of the actions that are needed.
// A card is [text, 'allow' or 'deny', who, actions, thing]. A condition is 'role=baker', 'team=mine' (the same team as the person), 'owner=me', or several joined with &. An empty one is anybody or anything.
function fits(test,facts,me,i){return test.split('&').filter(Boolean).every(t=>{const [k,v]=t.split('='),x=facts[k];return v==='me'?x===i||Array.isArray(x)&&x.includes(i):v==='mine'?x!==undefined&&x===me[k]:String(x)===v||Array.isArray(x)&&x.includes(v)})}
export function may(scene,on,i,act,j){
 const [,me]=scene.who[i],[,thing]=scene.things[j],hit=on.map(k=>scene.cards[k]).filter(c=>c[3].includes(act)&&fits(c[2],me,me,i)&&fits(c[4],thing,me,i))
 return hit.some(c=>c[1]==='allow')&&!hit.some(c=>c[1]==='deny')}
function ruling(s,a){
 const rows=s.who.map((_,i)=>s.things.map((_,j)=>[...s.acts].map(act=>{const want=s.want[i][j].includes(act),got=may(s,a.on,i,act,j);return {act,want,got}}))),all=rows.flat(2)
 const items=[item('miss',all.filter(c=>c.want&&!c.got).length,0),item('extra',all.filter(c=>c.got&&!c.want).length,0)];if(s.most)items.push(item('cards',a.on.length,s.most))
 return {rows,items}}

// ---- ticket. Time in minutes. scene: rps (requests), users (connected people), risky (serious actions of each person in a month), events [{kind,found,max}]
// leave: somebody loses their permission. log: only the pass was copied. steal: the pass and its renewal were copied. deed: the thief of both tries something serious.
function session(s,a){
 const end=a.renew*1440+a.life,rows=s.events.map(ev=>{
  const seen=ev.found||0,theft=ev.kind!=='leave';let open
  if(theft&&a.tied)open=0
  else if(ev.kind==='deed'&&a.step)open=0
  else{
   const whole=ev.kind==='log'?a.life:end
   open=a.list==='always'?Math.min(whole,seen):ev.kind==='log'?a.life:a.list==='renew'?Math.min(whole,seen+a.life):whole
   // The owner and the thief use the same renewal: the second use gives the thief away.
   if(a.spin&&(ev.kind==='steal'||ev.kind==='deed'))open=Math.min(open,2*a.life)}
  return {...ev,open}})
 const looks=s.users/(a.life*60)+(a.list==='always'?s.rps:0),asks=30/a.renew+(a.step?s.risky||0:0),items=[]
 rows.forEach((r,on)=>items.push(item('open',r.open,r.max,{on})));if(s.goals.asks!==undefined)items.push(item('asks',+asks.toFixed(1),s.goals.asks));if(s.goals.looks!==undefined)items.push(item('looks',Math.ceil(looks),s.goals.looks))
 return {rows,looks,asks,items}}

// ---- lock. What share of the people has a password that appears among the first 10^n guesses. Invented numbers with a real shape.
const curve=[[0,0],[3,5],[6,20],[9,45],[12,70],[15,85],[18,92]],million=20
export function found(guesses,ban){
 const x=Math.log10(Math.max(1,guesses));let y=curve.at(-1)[1];for(let i=1;i<curve.length;i++)if(x<=curve[i][0]){const [a,p]=curve[i-1],[b,q]=curve[i];y=p+(q-p)*(x-a)/(b-a);break}
 return ban?Math.max(0,(y-million)/(100-million)*100):y}
// scene: people, rps (logins in the busiest second), events [{kind,days,machines,reuse,known,opened}]
function keeping(s,a){
 const rows=s.events.map(ev=>{
  let guesses=0,known=0
  if(ev.kind==='book'){const speed=(ev.machines||1)*(a.grind<1?1e10:1e6/a.grind);guesses=speed*ev.days*86400/(a.salt?s.people:1);known=a.grind===0?100:found(guesses,a.ban)}
  if(ev.kind==='door'){const most=ev.machines*3600;guesses=(a.tries?Math.min(a.tries,most):most)*24*ev.days;known=found(guesses,a.ban)}
  if(ev.kind==='reuse')known=ev.reuse
  return {...ev,guesses,found:known,got:a.second?0:known}})
 const cores=s.rps*(a.grind<1?0:a.grind)/1000,ms=a.grind<1?0:a.grind,items=[]
 rows.forEach((r,on)=>{if(r.known!==undefined)items.push(item('known',+r.found.toFixed(1),r.known,{on}));if(r.opened!==undefined)items.push(item('opened',+r.got.toFixed(1),r.opened,{on}))})
 if(s.goals.ms!==undefined)items.push(item('ms',ms,s.goals.ms));if(s.goals.cores!==undefined)items.push(item('cores',+cores.toFixed(1),s.goals.cores))
 return {rows,cores,ms,items}}

// ---- walls. rooms: names. doors: [from, to]. roads: [from, to] that must exist. thieves: [from, [rooms that must stay out of reach]]
export function reach(scene,on,from){const seen=new Set([from]),wave=[from];while(wave.length){const a=wave.pop();for(const k of on){const [p,q]=scene.doors[k];if(p===a&&!seen.has(q)){seen.add(q);wave.push(q)}}}return [...seen]}
function walling(s,a){
 const roads=s.roads.map(([p,q])=>({p,q,ok:reach(s,a.on,p).includes(q)})),rows=s.thieves.map(([from,safe])=>{const all=reach(s,a.on,from);return {from,safe,all,bad:safe.filter(r=>all.includes(r))}}),items=[item('roads',roads.filter(r=>!r.ok).length,0)]
 rows.forEach((r,on)=>items.push(item('safe',r.bad.length,0,{on})));if(s.most)items.push(item('doors',a.on.length,s.most));return {roads,rows,items}}
export function verdict(scene,choice){const a=tidy(scene,choice),r=({rules:ruling,ticket:session,lock:keeping,walls:walling})[scene.what](scene,a);return {...r,choice:a,pass:r.items.every(i=>i.ok)}}

// ---- words
const both=(a,b)=>a+'|'+b,half=t=>{const [a,b=a]=t.split('|');return [a,b]},list=(names,i)=>names.map(n=>half(n)[i]).join(', ')
const accident={leave:['Somebody loses their permission|Alguien pierde su permiso'],log:['A pass is copied from a diary of errors|Copian un pase de un diario de errores'],steal:['The pass and its renewal are stolen|Roban el pase y su renovación'],deed:['The thief of both tries something serious|Quien robó ambos intenta algo serio'],book:['The book of passwords is stolen|Roban el libro de contraseñas'],door:['Guesses at the door|Intentos en la puerta'],reuse:['The passwords of another site are tried here|Prueban aquí las contraseñas de otro sitio']}
const event=(s,on)=>half(accident[s.events[on].kind][0])
export function goalText(s,i){
 const g=i.goal
 switch(i.kind){
  case 'miss':return 'Everybody can do what they need|Cada persona puede hacer lo que necesita'
  case 'extra':return 'Nobody can do anything else|Nadie puede hacer nada más'
  case 'cards':return both('At most '+g+' cards','Como máximo '+g+' tarjetas')
  case 'open':{const [a,b]=event(s,i.on);return g?both(a+': the door is closed again in '+span(g)+' or less',b+': la puerta se vuelve a cerrar en '+span(g)+' o menos'):both(a+': nothing opens',b+': no se abre nada')}
  case 'asks':return both('Each person proves who they are at most '+g+' times a month','Cada persona demuestra quién es como máximo '+g+' veces al mes')
  case 'looks':return both('The guard answers at most '+g.toLocaleString('en-US')+' questions a second','El guardia responde como máximo '+g.toLocaleString('en-US')+' preguntas por segundo')
  case 'known':{const [a,b]=event(s,i.on);return both(a+': at most '+g+'% of the passwords are found',b+': se descubre como máximo el '+g+' % de las contraseñas')}
  case 'opened':{const [a,b]=event(s,i.on);return both(a+': at most '+g+'% of the accounts are opened',b+': se abre como máximo el '+g+' % de las cuentas')}
  case 'ms':return both('Checking a password takes at most '+g+' ms','Comprobar una contraseña tarda como máximo '+g+' ms')
  case 'cores':return both('The busiest second uses at most '+g+' cores','El segundo más lleno usa como máximo '+g+' núcleos')
  case 'roads':return 'Every necessary road is open|Todos los caminos necesarios están abiertos'
  case 'safe':{const [from,safe]=s.thieves[i.on];return both('From “'+half(s.rooms[from])[0]+'” a thief never reaches: '+list(safe.map(r=>s.rooms[r]),0),'Desde «'+half(s.rooms[from])[1]+'» un ladrón nunca llega a: '+list(safe.map(r=>s.rooms[r]),1))}
  case 'doors':return both('At most '+g+' doors','Como máximo '+g+' puertas')
 }}
export const gotText=i=>i.kind==='open'?span(i.got):i.kind==='miss'?i.ok?'':both(i.got+' missing',i.got+' por abrir'):i.kind==='extra'||i.kind==='safe'?i.ok?'':both(i.got+' too many',i.got+' de más'):i.kind==='roads'?i.ok?'':both(i.got+' closed',i.got+' sin abrir'):['known','opened'].includes(i.kind)?i.got+' %':i.kind==='ms'?i.got+' ms':i.got.toLocaleString('en-US')
export const goals=scene=>verdict(scene,{}).items.map(i=>goalText(scene,i))
export const words=(k,v)=>{const t=picks[k][1](v);return t.includes('|')?t:t+'|'+t}
export const cardText=(s,k)=>s.what==='rules'?s.cards[k][0]:half(s.rooms[s.doors[k][0]]).map((a,i)=>a+' → '+half(s.rooms[s.doors[k][1]])[i]).join('|')
export const say=(scene,c,tr)=>board(scene)?tidy(scene,c).on.map(k=>'✓ '+tr(cardText(scene,k))).join('<br>'):Object.keys(scene.picks).map(k=>tr(picks[k][0]).replace(/…$/,'')+' <b>'+tr(words(k,tidy(scene,c)[k]))+'</b>').join('<br>')
// The first difference with an answer that works, for the second clue.
export function clue(scene,ref,c){
 const a=tidy(scene,c||scene.start),b=tidy(scene,ref)
 if(board(scene)){const more=b.on.find(k=>!a.on.includes(k)),less=a.on.find(k=>!b.on.includes(k)),t=half(cardText(scene,more??less??b.on[0])),w=scene.what==='rules'?['card','tarjeta']:['door','puerta'];return less!==undefined&&more===undefined?both('This '+w[0]+' is not needed: “'+t[0]+'”.','Esta '+w[1]+' sobra: «'+t[1]+'».'):both('This '+w[0]+' is part of an answer: “'+t[0]+'”.','Esta '+w[1]+' es parte de una respuesta: «'+t[1]+'».')}
 const k=Object.keys(scene.picks).find(k=>a[k]!==b[k])||Object.keys(scene.picks)[0],q=half(picks[k][0]),v=half(words(k,b[k]));return both('This decision works: '+q[0]+' → '+v[0],'Esta decisión sirve: '+q[1]+' → '+v[1])}

// The rules of each model, in the words of the learner. They must say what the functions above do.
export const rules={
rules:['What no card allows is forbidden.|Lo que ninguna tarjeta permite está prohibido.','A card that forbids always wins over one that allows.|Una tarjeta que prohíbe siempre gana a una que permite.','Every person is tried with every action and every thing.|Se prueba cada persona con cada acción y cada cosa.'],
ticket:['A pass is shown in each request. When it ends, a renewal ticket brings a new one without a login.|El pase se enseña en cada petición. Cuando vence, un boleto de renovación trae otro sin volver a entrar.','A cancelled pass still opens until somebody looks at the list.|Un pase anulado sigue abriendo hasta que alguien mira la lista.','If the renewal ticket changes at each use, the second person who uses the same one closes the session. That takes at most two lives of the pass.|Si el boleto de renovación cambia en cada uso, la segunda persona que usa el mismo cierra la sesión. Eso tarda como máximo dos vidas del pase.','A pass that is tied to its device is useless when it is copied.|Un pase atado a su aparato no sirve si lo copian.','Each renewal is one question to the guard. Looking at the list in every request adds one for each request.|Cada renovación es una pregunta al guardia. Mirar la lista en cada petición suma una por petición.'],
lock:['The common passwords are guessed first: 1,000 guesses find 5% of them, a million 20%, a billion (10⁹) 45%, 10¹² 70%. The numbers are invented; the shape is real.|Primero se prueban las contraseñas comunes: 1 000 intentos encuentran el 5 %, un millón el 20 %, mil millones (10⁹) el 45 %, 10¹² el 70 %. Los números son inventados; la forma es real.','With the stolen book, each machine tries ten billion fast hashes a second, or a million divided by the milliseconds of a slow one.|Con el libro robado, cada máquina prueba diez mil millones de hashes rápidos por segundo, o un millón dividido entre los milisegundos de uno lento.','Without salt, one guess is compared with the whole book at once. With salt, the work is divided among all the people.|Sin sal, un intento se compara de una vez con todo el libro. Con sal, el trabajo se divide entre todas las personas.','If the million most common passwords are refused, nobody has one of them.|Si se rechaza el millón de contraseñas más comunes, nadie tiene una de ellas.','A second proof keeps the account closed even if the password is known.|Una segunda prueba deja cerrada la cuenta aunque se conozca la contraseña.'],
walls:['A door opens in one direction: the first one may call the second.|Una puerta abre en una dirección: la primera puede llamar a la segunda.','A thief who controls a room can use all its doors, and then the doors of the next room.|Quien controla una habitación puede usar todas sus puertas, y luego las de la siguiente.','A road is open if you can get there, even through other rooms.|Un camino está abierto si se puede llegar, aunque sea por otras habitaciones.']}
// ---- the board
export function sealing(box,scene,o){
 const {T,tr,esc}=o,e=t=>esc(tr(t)),num=x=>Math.round(x).toLocaleString('en-US');let pick=tidy(scene,scene.start),told=null
 const fixed=Object.entries(scene.fixed||{}).map(([k,v])=>'<li>'+e(picks[k][0])+' <b>'+e(words(k,v))+'</b></li>').join('')
 const facts={rules:()=>T('Without a card, everything is closed.','Sin tarjetas, todo está cerrado.'),walls:()=>T('A closed door is a wall.','Una puerta cerrada es un muro.'),
  ticket:()=>num(scene.users)+' '+T('people connected','personas conectadas')+' · '+num(scene.rps)+' '+T('requests a second','peticiones por segundo')+(scene.risky?' · '+T('serious actions of each person in a month: ','acciones serias de cada persona al mes: ')+scene.risky:''),
  lock:()=>num(scene.people)+' '+T('people','personas')+' · '+T('busiest second: ','segundo más lleno: ')+num(scene.rps)+' '+T('logins','entradas')}
 const needs=()=>scene.what==='rules'?'<div class="erNote"><b>'+T('What each person needs','Lo que necesita cada persona')+'</b><ul>'+scene.who.map((p,i)=>'<li>'+e(p[0])+': '+(scene.things.map((t,j)=>scene.want[i][j]?e(t[0])+' <b>('+[...scene.want[i][j]].map(a=>e(acts[a])).join(', ')+')</b>':'').filter(Boolean).join(' · ')||T('nothing','nada'))+'</li>').join('')+'</ul></div>'
  :scene.what==='walls'?'<div class="erNote"><b>'+T('Necessary roads','Caminos necesarios')+'</b><ul>'+scene.roads.map(([p,q])=>'<li>'+e(scene.rooms[p])+' → '+e(scene.rooms[q])+'</li>').join('')+'</ul></div>':''
 const table={
  rules:r=>'<ul class="erDrill">'+r.rows.map((row,i)=>'<li class="'+(row.flat().some(c=>c.want!==c.got)?'bad':'')+'"><b>'+e(scene.who[i][0])+'</b><div class="erMay">'+row.map((cells,j)=>'<p>'+e(scene.things[j][0])+' '+cells.map(c=>'<span class="'+(c.want===c.got?c.got?'yes':'':'bad')+'">'+(c.got?'✓':'✕')+' '+e(acts[c.act])+(c.want===c.got?'':' · '+(c.got?T('too much','de más'):T('missing','falta')))+'</span>').join('')+'</p>').join('')+'</div></li>').join('')+'</ul>',
  ticket:r=>'<ul class="erDrill">'+r.rows.map(d=>'<li class="'+(d.open>d.max?'bad':'')+'"><b>'+e(accident[d.kind][0])+'</b>'+(d.found?' <small>'+T('noticed after ','se nota tras ')+span(d.found)+'</small>':d.kind!=='leave'?' <small>'+T('noticed at once','se nota al instante')+'</small>':'')+'<br>'+(d.open?T('The door stays open for ','La puerta sigue abierta durante ')+'<b>'+span(d.open)+'</b>':T('Nothing opens.','No se abre nada.'))+'</li>').join('')+'</ul><p class="erSmall">'+T('Questions to the guard: ','Preguntas al guardia: ')+num(Math.ceil(r.looks))+' /s · '+T('proofs of each person: ','pruebas de cada persona: ')+(+r.asks.toFixed(1))+' '+T('a month','al mes')+'</p>',
  lock:r=>'<ul class="erDrill">'+r.rows.map(d=>'<li class="'+(d.found>(d.known??100)+.05||d.got>(d.opened??100)+.05?'bad':'')+'"><b>'+e(accident[d.kind][0])+'</b>'+(d.days?' <small>'+T('during ','durante ')+d.days+T(d.days===1?' day':' days',d.days===1?' día':' días')+(d.kind==='book'?' · '+T('machines: ','máquinas: ')+num(d.machines||1):'')+'</small>':'')+'<br>'+(d.guesses?T('Guesses against each person: ','Intentos contra cada persona: ')+'<b>'+num(d.guesses)+'</b> · ':'')+T('passwords found: ','contraseñas descubiertas: ')+'<b>'+d.found.toFixed(1)+' %</b> · '+T('accounts opened: ','cuentas abiertas: ')+'<b>'+d.got.toFixed(1)+' %</b></li>').join('')+'</ul><p class="erSmall">'+T('Each login waits ','Cada entrada espera ')+r.ms+' ms · '+T('cores in the busiest second: ','núcleos en el segundo más lleno: ')+(+r.cores.toFixed(1))+'</p>',
  walls:r=>'<ul class="erDrill">'+r.roads.map(d=>'<li class="'+(d.ok?'':'bad')+'">'+(d.ok?'✓ ':'✕ ')+e(scene.rooms[d.p])+' → '+e(scene.rooms[d.q])+(d.ok?'':' · '+T('closed','cerrado'))+'</li>').join('')+r.rows.map(d=>'<li class="'+(d.bad.length?'bad':'')+'"><b>'+T('A thief in ','Un ladrón en ')+'“'+e(scene.rooms[d.from])+'”</b><div class="erMay"><p>'+(d.all.length>1?d.all.slice(1).map(k=>'<span class="'+(d.bad.includes(k)?'bad':'')+'">'+(d.bad.includes(k)?'✕ ':'')+e(scene.rooms[k])+'</span>').join(''):T('goes nowhere else','no llega a ningún otro sitio'))+'</p></div></li>').join('')+'</ul>'}
 let read=false
 function draw(focus){
  read=!!box.querySelector('details')?.open
  box.innerHTML=needs()+'<div class="erDeal erPicks'+(board(scene)?' erCards':'')+'">'+(board(scene)?'<fieldset class="erNote erGuards"><legend>'+(scene.what==='rules'?T('Permission cards','Tarjetas de permiso'):T('Doors that stay open','Puertas que siguen abiertas'))+'</legend>'+Array.from({length:size(scene)},(_,k)=>{const kept=(scene.keep||[]).includes(k);return '<label><input type="checkbox" data-card="'+k+'" '+(pick.on.includes(k)?'checked':'')+(kept?' disabled':'')+'> <span>'+(scene.what==='rules'?'<b>'+(scene.cards[k][1]==='allow'?T('Allow','Permitir'):T('Forbid','Prohibir'))+'.</b> ':'')+e(cardText(scene,k))+(kept?' <small>'+T('(cannot be changed)','(no se puede cambiar)')+'</small>':'')+'</span></label>'}).join('')+'</fieldset>'
   :Object.entries(scene.picks).map(([k,list])=>'<fieldset class="erNote erGuards"><legend>'+e(picks[k][0])+'</legend>'+list.map(v=>'<label><input type="radio" name="p-'+k+'" data-pick="'+k+'" value="'+v+'" '+(pick[k]===v?'checked':'')+'> <span>'+e(words(k,v))+'</span></label>').join('')+'</fieldset>').join(''))+'</div>'+
  (fixed?'<div class="erNote"><b>'+T('Already decided','Ya decidido')+'</b><ul>'+fixed+'</ul></div>':'')+
  '<p class="erRow"><button class="primary" data-seal>'+T('Put the seal to the test','Poner a prueba el sello')+'</button></p><p class="erSmall">'+facts[scene.what]()+'</p><details class="erSmall"'+(read?' open':'')+'><summary>'+T('The rules of this test','Las reglas de esta prueba')+'</summary><ul>'+rules[scene.what].map(t=>'<li>'+e(t)+'</li>').join('')+'</ul></details>'+
  (told?'<div class="erNote">'+table[scene.what](told)+'</div>':'')
  if(focus)box.querySelector(focus)?.focus({preventScroll:true})
 }
 box.onchange=ev=>{const {pick:k,card}=ev.target.dataset||{};if(card!==undefined){const n=+card;pick=tidy(scene,{on:ev.target.checked?[...pick.on,n]:pick.on.filter(x=>x!==n)});told=null;draw('[data-card="'+n+'"]')}else if(k){pick=tidy(scene,{...pick,[k]:ev.target.value});told=null;draw('[data-pick="'+k+'"]:checked')}}
 box.onclick=ev=>{if(!ev.target.closest('[data-seal]'))return;told=verdict(scene,pick);draw('[data-seal]');o.judge?.(structuredClone(pick))}
 draw()
}
