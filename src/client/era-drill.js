// The drill: what really happens the day something breaks. Three rehearsals share one board.
// They are models: the same choices always give the same numbers, and every rule is written here.
//  plan   Copies and spares against disasters. For each disaster: how much work is lost and how long the doors stay closed.
//  storm  Everybody tries again after a silence. Second by second: who arrives, who is served, who gives up.
//  vote   The same data on several machines. Every way in which some of them can fall is tried.
export const span=m=>m===Infinity?'∞':m===0?'0':m<1?Math.round(m*60)+' s':m<90?+m.toFixed(1)+' min':m<2880?+(m/60).toFixed(1)+' h':+(m/1440).toFixed(1)+' d'
const yes='Yes|Sí',no='No'
// Every choice: its question and the words of each value.
export const picks={
copy:['A full copy every…|Una copia completa cada…',v=>span(v)],
log:['The diary of changes leaves every…|El diario de cambios sale cada…',v=>v?span(v):'It never leaves|Nunca sale'],
keep:['The copies are kept for…|Las copias se guardan…',v=>v+(v===1?' day|':' days|')+v+(v===1?' día':' días')],
where:['Where the copies and the spare live|Dónde viven las copias y el repuesto',v=>({same:'In the same building|En el mismo edificio',near:'In another building of the city|En otro edificio de la ciudad',far:'In another region|En otra región'})[v]],
mirror:['A spare that is always on|Un repuesto siempre encendido',v=>({none:'None|Ninguno',async:'Yes, a moment behind|Sí, un instante por detrás',sync:'Yes, and each write waits for it|Sí, y cada escritura lo espera'})[v]],
auto:['Who changes to the spare?|¿Quién cambia al repuesto?',v=>v?'It changes by itself|Cambia solo':'A person|Una persona'],
seal:['Can somebody delete the copies?|¿Alguien puede borrar las copias?',v=>v?'Nobody, until their time ends|Nadie, hasta que venza su plazo':'Yes, with the same key|Sí, con la misma llave'],
tried:['Is the return rehearsed each month?|¿Se ensaya el regreso cada mes?',v=>v?yes:no],
wait:['Before trying again, each one waits…|Antes de volver a intentar, cada quien espera…',v=>({now:'One second|Un segundo',same:'Always the same time|Siempre el mismo tiempo',double:'Double each time|El doble cada vez',spread:'By chance, up to double each time|Al azar, hasta el doble cada vez'})[v]],
tries:['How many more times?|¿Cuántas veces más?',v=>v?String(v):'None|Ninguna'],
budget:['Of what is sent, retries may be at most…|De lo que se envía, los reintentos son como máximo…',v=>v?v+'% of the new ones|'+v+' % de las nuevas':'No limit|Sin límite'],
cut:['A circuit breaker in who calls?|¿Un cortacircuitos en quien llama?',v=>v?yes:no],
shed:['When it is full, the server…|Cuando está lleno, el servidor…',v=>v?'Says “no” at once to the extra ones|Dice «no» enseguida a las que sobran':'Accepts them all and gets tangled|Las acepta todas y se enreda'],
n:['Machines with the data|Máquinas con los datos',v=>String(v)],
w:['A write is confirmed when it is in…|Una escritura se confirma cuando está en…',v=>String(v)],
r:['A read asks…|Una lectura pregunta a…',v=>String(v)],
homes:['In how many buildings?|¿En cuántos edificios?',v=>String(v)]}
const first={plan:{copy:1440,log:0,keep:7,where:'same',mirror:'none',auto:0,seal:0,tried:1},storm:{wait:'now',tries:3,budget:0,cut:0,shed:0},vote:{n:3,w:2,r:2,homes:1}}
export const disasters={disk:'The disk of the main machine dies|Muere el disco de la máquina principal',house:'The building burns|Se quema el edificio',region:'The whole region goes dark|Toda la región se queda a oscuras',slip:'Somebody deletes a table by mistake|Alguien borra una tabla por error',rot:'A program writes wrong data in silence|Un programa escribe datos equivocados en silencio',thief:'A thief locks the data and deletes the copies within reach|Un ladrón cifra los datos y borra las copias a su alcance'}
const reach={disk:0,house:1,region:2},rank={same:0,near:1,far:2},trip={same:1,near:3,far:70}
export function tidy(scene,c){const all={...first[scene.what],...scene.fixed};for(const [k,list] of Object.entries(scene.picks))all[k]=list.find(v=>String(v)===String(c?.[k]))??list[0];return all}
export const choices=scene=>Object.entries(scene.picks).reduce((all,[k,list])=>all.flatMap(c=>list.map(v=>({...c,[k]:v}))),[{}]).map(c=>tidy(scene,c))
const item=(kind,got,goal,extra)=>({kind,got,goal,ok:got<=goal+1e-9,...extra})

// ---- plan. Time in minutes. scene: gb, speed (GB restored each minute), server (coins of a spare), wake (minutes until a person is ready), events [{kind,found,lost,out}]
// found: minutes until somebody notices (it matters when the data are wrong, because the way back is to a moment before).
function road(s,a,ev){
 const bodily=ev.kind in reach,found=ev.found||0,there=!bodily||rank[a.where]>=reach[ev.kind]||ev.kind==='disk'
 if(bodily&&there&&a.mirror!=='none')return {by:'spare',lost:a.mirror==='sync'?0:s.behind||.1,out:a.auto?1:s.wake+5}
 if(!there||ev.kind==='thief'&&!a.seal||!bodily&&found+a.copy>a.keep*1440)return {by:'none',lost:Infinity,out:Infinity}
 // The worst moment for a fall is just before the next copy.
 return {by:'copy',lost:bodily?a.log||a.copy:found+(a.log?0:a.copy),out:s.wake+(s.gb/s.speed*(a.where==='far'?2:1)+(a.log?a.copy/20:0))*(a.tried?1:3)}
}
function planning(s,a){
 const count=Math.ceil(a.keep*1440/a.copy),copies=count*s.gb*.01*(a.where==='far'?1.5:1)
 const cost=Math.round(copies*(a.seal?1.2:1)+(a.log?10+60/a.log:0)+(a.mirror==='none'?0:s.server*(a.where==='far'?1.3:1)+(a.auto?25:0))+(a.tried?30:0)),delay=a.mirror==='sync'?trip[a.where]:0
 const rows=s.events.map(ev=>({...ev,...road(s,a,ev)})),items=[]
 rows.forEach((r,on)=>{if(r.maxLost!==undefined)items.push(item('lost',r.lost,r.maxLost,{on}));if(r.maxOut!==undefined)items.push(item('out',r.out,r.maxOut,{on}))})
 if(s.goals.delay!==undefined)items.push(item('delay',delay,s.goals.delay));items.push(item('coins',cost,s.goals.coins))
 return {rows,cost,delay,items}
}

// ---- storm. Time in seconds. scene: rps (new requests), cap (what the server can do), at, for, gap (first wait), herd (people who all return at once), low (what is left during the fall), seconds
function storming(s,a){
 const T=s.seconds||150,at=s.at??10,end=at+s.for,due=Array.from({length:T+130},()=>[]),wave=t=>due[t].map((n,k)=>[k,n]).filter(g=>g),rows=[];let lost=0,fresh=0,sick=0,open=-1
 const later=(t,k,n)=>{// n people failed for the k-th time (k=0: their first request)
  if(n<1e-9)return;if(k>=a.tries){lost+=n;return}
  const gap=s.gap||2,far=Math.min(60,gap*2**k),put=(d,m)=>{const x=due[Math.min(due.length-1,t+d)];x[k+1]=(x[k+1]||0)+m}
  if(a.wait==='now')put(1,n);else if(a.wait==='same')put(gap,n);else if(a.wait==='double')put(far,n);else for(let d=1;d<=far;d++)put(d,n/far)
 }
 for(let t=0;t<T;t++){
  const down=t>=at&&t<end,cap=down?(s.low||0):s.cap,herd=s.herd&&t===end?s.herd:0,news=(s.rps||0)+herd;fresh+=news
  let again=wave(t),sum=again.reduce((x,g)=>x+g[1],0)
  if(a.budget){const room=(s.rps||0)*a.budget/100;if(sum>room){lost+=sum-room;again=again.map(([k,n])=>[k,n*room/sum]);sum=room}}
  let send=news+sum,stopped=0
  if(a.cut&&t<open){lost+=send;stopped=send;rows.push({t,all:0,ok:0,want:send,down});continue}
  if(a.cut&&t===open){const test=Math.min(send,s.cap*.1);lost+=send-test;stopped=send-test;again=again.map(([k,n])=>[k,n*test/send]);const f=test/send;rows.push({t,all:test,ok:Math.min(test,cap),want:send,down});if(cap<test){lost+=test-Math.min(test,cap);open=t+10}else open=-1,sick=0;continue}
  // A full server that accepts everything wastes effort on requests that were already abandoned: it finishes cap²/load.
  const ok=send<=cap?send:a.shed?cap:cap*cap/send,bad=send?1-ok/send:0
  later(t,0,news*bad);for(const [k,n] of again)later(t,k,n*bad)
  sick=bad>.5?sick+1:0;if(a.cut&&sick>=5)open=t+10
  rows.push({t,all:send,ok,want:send,down})
 }
 for(let t=T;t<due.length;t++)for(const g of wave(t))lost+=g[1]
 const ill=rows.findLast(r=>r.t>=end&&(r.ok<r.want*.99)),heal=!ill?0:ill.t>=T-2?Infinity:ill.t+1-end,peak=Math.max(...rows.filter(r=>r.t>=at).map(r=>r.all)),gone=fresh?lost/fresh*100:0,items=[]
 if(s.goals.peak!==undefined)items.push(item('peak',Math.round(peak),s.goals.peak));if(s.goals.heal!==undefined)items.push(item('heal',heal,s.goals.heal));if(s.goals.gone!==undefined)items.push(item('gone',+gone.toFixed(1),s.goals.gone))
 return {rows,peak,heal,gone,fresh,lost,end,at,items}
}

// ---- vote. scene: fall (how many machines fall), house (or one whole building), ms (the trip to each building), coin (price of a machine)
const groups=(n,k,from=0)=>k?Array.from({length:n-from},(_,i)=>from+i).flatMap(i=>groups(n,k-1,i+1).map(g=>[i,...g])):[[]]
function voting(s,a){
 const home=Array.from({length:a.n},(_,i)=>i%a.homes),cases=s.house?Array.from({length:a.homes},(_,h)=>home.flatMap((x,i)=>x===h?[i]:[])):groups(a.n,Math.min(a.n,s.fall||0))
 const rows=cases.map(gone=>{const live=a.n-gone.length;return {gone,write:live>=a.w,read:live>=a.r}}),worst=Math.max(...cases.map(g=>g.length))
 const slow=k=>home.map(h=>(s.ms||[1,1,1])[h]).sort((x,y)=>x-y)[k-1]??Infinity
 const facts={write:rows.every(r=>r.write),read:rows.every(r=>r.read),fresh:a.w+a.r>a.n,safe:a.w>worst,one:2*a.w>a.n},items=[]
 for(const k of ['write','read','fresh','safe','one'])if(s.goals[k])items.push({kind:k,ok:facts[k],goal:true,got:facts[k]})
 if(s.goals.wms)items.push(item('wms',slow(a.w),s.goals.wms));if(s.goals.rms)items.push(item('rms',slow(a.r),s.goals.rms));if(s.goals.coins)items.push(item('coins',a.n*(s.coin||50),s.goals.coins))
 return {rows,home,facts,wms:slow(a.w),rms:slow(a.r),cost:a.n*(s.coin||50),items}
}
export function verdict(scene,choice){const a=tidy(scene,choice),r=({plan:planning,storm:storming,vote:voting})[scene.what](scene,a);return {...r,choice:a,pass:r.items.every(i=>i.ok)}}

// ---- words
const both=(a,b)=>a+'|'+b,falls=s=>s.house?'one whole building falls|cae un edificio completo':s.fall===1?'any machine falls|cae cualquier máquina':'any '+s.fall+' machines fall|caen '+s.fall+' máquinas cualesquiera'
const name=(s,on)=>disasters[s.events[on].kind].split('|')
export function goalText(s,i){
 const f=falls(s).split('|'),g=i.goal
 switch(i.kind){
  case 'lost':return both(name(s,i.on)[0]+': at most '+span(g)+' of work is lost',name(s,i.on)[1]+': se pierde como máximo '+span(g)+' de trabajo')
  case 'out':return both(name(s,i.on)[0]+': closed for at most '+span(g),name(s,i.on)[1]+': cerrado como máximo '+span(g))
  case 'delay':return both('Each write waits at most '+g+' ms for the spare','Cada escritura espera como máximo '+g+' ms al repuesto')
  case 'coins':return both('At most '+g+' coins a month','Como máximo '+g+' monedas al mes')
  case 'peak':return both('The server never receives more than '+g.toLocaleString('en-US')+' requests a second','El servidor nunca recibe más de '+g.toLocaleString('en-US')+' peticiones por segundo')
  case 'heal':return both('Well again at most '+g+' s after the repair','Bien de nuevo como máximo '+g+' s después de la reparación')
  case 'gone':return both('At most '+g+'% of the requests give up','Como máximo el '+g+' % de las peticiones se rinde')
  case 'write':return both('If '+f[0]+', it is still possible to write','Si '+f[1]+', todavía se puede escribir')
  case 'read':return both('If '+f[0]+', it is still possible to read','Si '+f[1]+', todavía se puede leer')
  case 'fresh':return both('Every read sees the last confirmed write','Toda lectura ve la última escritura confirmada')
  case 'safe':return both('If '+f[0]+' for ever, no confirmed write is lost','Si '+f[1]+' para siempre, no se pierde ninguna escritura confirmada')
  case 'one':return both('Two halves without contact can never both accept writes','Dos mitades sin contacto nunca pueden aceptar escrituras a la vez')
  case 'wms':return both('A write waits at most '+g+' ms','Una escritura espera como máximo '+g+' ms')
  case 'rms':return both('A read waits at most '+g+' ms','Una lectura espera como máximo '+g+' ms')
 }
}
export const gotText=i=>i.kind==='lost'?i.got===Infinity?'everything|todo':span(i.got):i.kind==='out'?i.got===Infinity?'for ever|para siempre':span(i.got):i.kind==='heal'?i.got===Infinity?'never|nunca':i.got+' s':i.kind==='gone'?i.got+' %':['delay','wms','rms'].includes(i.kind)?i.got===Infinity?'never|nunca':i.got+' ms':typeof i.got==='boolean'?'':i.got.toLocaleString('en-US')
export const goals=scene=>verdict(scene,{}).items.map(i=>goalText(scene,i))
export const words=(k,v)=>{const t=picks[k][1](v);return t.includes('|')?t:t+'|'+t}
export const say=(scene,c,tr)=>Object.keys(scene.picks).map(k=>tr(picks[k][0]).replace(/…$/,'')+' <b>'+tr(words(k,tidy(scene,c)[k]))+'</b>').join('<br>')

// The rules of each model, in the words of the learner. They must say what the functions above do.
export const rules={
plan:['The fall comes at the worst moment: just before the next copy.|La caída llega en el peor momento: justo antes de la siguiente copia.','The spare repeats mistakes and thefts, so it only helps when a machine or a place is lost.|El repuesto repite los errores y los robos, así que solo sirve cuando se pierde una máquina o un lugar.','To undo a mistake you need a copy older than the mistake. What was written after it is lost.|Para deshacer un error hace falta una copia más vieja que el error. Lo escrito después se pierde.','To return: a person gets ready, the copy travels (double time from another region) and the diary is repeated 20 times faster than it was written.|Para volver: una persona se prepara, la copia viaja (el doble de tiempo desde otra región) y el diario se repite 20 veces más rápido de lo que se escribió.','A return that was never rehearsed takes three times longer.|Un regreso que nunca se ensayó tarda el triple.','A spare that changes by itself takes 1 minute. A person takes 5 more than what they need to be ready.|Un repuesto que cambia solo tarda 1 minuto. Una persona tarda 5 más de lo que necesita para estar lista.'],
storm:['Each request that fails comes back after its wait, until it runs out of attempts. Then it gives up.|Cada petición que falla vuelve después de su espera, hasta que se le acaban los intentos. Entonces se rinde.','A full server that accepts everything wastes effort: with double the load it finishes half of what it could.|Un servidor lleno que lo acepta todo desperdicia esfuerzo: con el doble de carga termina la mitad de lo que podría.','The breaker opens after 5 bad seconds, refuses everything for 10 and then tries with a few.|El cortacircuitos se abre tras 5 segundos malos, rechaza todo durante 10 y luego prueba con unas pocas.','No wait is longer than 60 seconds.|Ninguna espera pasa de 60 segundos.'],
vote:['Every way in which the machines can fall is tried.|Se prueban todas las formas en que pueden caer las máquinas.','The machines are shared among the buildings in turns.|Las máquinas se reparten por turnos entre los edificios.','You wait for the slowest of the answers that you need, from the nearest machines.|Esperas a la más lenta de las respuestas que necesitas, de las máquinas más cercanas.']}
// ---- the board
export function drilling(box,scene,o){
 const {T,tr,esc}=o,e=t=>esc(tr(t)),num=x=>Math.round(x).toLocaleString('en-US');let pick=tidy(scene,scene.start),told=null
 const fixed=Object.entries(scene.fixed||{}).map(([k,v])=>'<li>'+e(picks[k][0])+' <b>'+e(words(k,v))+'</b></li>').join('')
 const facts={plan:()=>num(scene.gb)+' GB · '+T('they return at ','vuelven a ')+scene.speed+' GB/min · '+T('a person needs ','una persona tarda ')+span(scene.wake)+T(' to be ready',' en estar lista')+' · '+T('a spare costs ','un repuesto cuesta ')+scene.server,
  storm:()=>(scene.rps?num(scene.rps)+' '+T('new requests a second','peticiones nuevas por segundo')+' · ':'')+T('the server can do ','el servidor puede con ')+num(scene.cap)+' /s · '+T('it falls at second ','cae en el segundo ')+(scene.at??10)+T(' for ',' durante ')+scene.for+' s'+(scene.low?T(' (it can still do ',' (aún puede con ')+scene.low+' /s)':'')+(scene.herd?' · '+T('when it returns, ','cuando vuelve, ')+num(scene.herd)+T(' people come at the same time',' personas llegan a la vez'):'')+((scene.picks.wait||[scene.fixed?.wait]).some(w=>w&&w!=='now')?' · '+T('first wait: ','primera espera: ')+(scene.gap||2)+' s':''),
  vote:()=>T('trip to each building: ','viaje a cada edificio: ')+(scene.ms||[1,1,1]).join(' · ')+' ms'+(scene.goals.coins?' · '+T('each machine costs ','cada máquina cuesta ')+(scene.coin||50):'')}
 const table={
  plan:r=>'<ul class="erDrill">'+r.rows.map(d=>'<li class="'+(d.by==='none'?'bad':'')+'"><b>'+e(disasters[d.kind])+'</b>'+(d.found?' <small>'+T('noticed after ','se nota tras ')+span(d.found)+'</small>':'')+'<br>'+({spare:T('The spare takes over.','El repuesto toma el mando.'),copy:T('Return from a copy.','Regreso desde una copia.'),none:T('There is no way back.','No hay camino de regreso.')})[d.by]+' '+(d.by==='none'?T('Everything is lost.','Se pierde todo.'):T('Work lost: ','Trabajo perdido: ')+'<b>'+span(d.lost)+'</b> · '+T('closed: ','cerrado: ')+'<b>'+span(d.out)+'</b>')+'</li>').join('')+'</ul><p class="erSmall">'+num(r.cost)+' '+T('coins a month','monedas al mes')+(r.delay?' · '+T('each write waits ','cada escritura espera ')+r.delay+' ms':'')+'</p>',
  storm:r=>{const top=Math.max(scene.cap*1.15,...r.rows.map(x=>x.all)),W=600,H=170,w=W/r.rows.length,y=v=>H-v/top*(H-8)
   return '<svg class="erStorm" viewBox="0 0 '+W+' '+(H+18)+'" role="img" aria-label="'+T('Requests that reach the server each second','Peticiones que llegan al servidor cada segundo')+'"><rect class="fall" x="'+r.at*w+'" y="0" width="'+(r.end-r.at)*w+'" height="'+H+'"/>'+r.rows.map(x=>'<rect class="no" x="'+(x.t*w).toFixed(1)+'" y="'+y(x.all).toFixed(1)+'" width="'+(w*.86).toFixed(1)+'" height="'+(H-y(x.all)).toFixed(1)+'"/><rect class="ok" x="'+(x.t*w).toFixed(1)+'" y="'+y(x.ok).toFixed(1)+'" width="'+(w*.86).toFixed(1)+'" height="'+(H-y(x.ok)).toFixed(1)+'"/>').join('')+'<line x1="0" x2="'+W+'" y1="'+y(scene.cap)+'" y2="'+y(scene.cap)+'"/><text x="2" y="'+(H+14)+'">0 s</text><text x="'+W+'" y="'+(H+14)+'" text-anchor="end">'+r.rows.length+' s</text></svg><p class="erSmall">'+T('Green: served. Red: failed. The line is what the server can do. The dark part is the fall.','Verde: atendidas. Rojo: fallidas. La línea es lo que puede el servidor. La parte oscura es la caída.')+'</p><p>'+T('Highest wave: ','Ola más alta: ')+'<b>'+num(r.peak)+' /s</b> · '+T('well again: ','bien de nuevo: ')+'<b>'+(r.heal===Infinity?T('never','nunca'):r.heal+' s')+'</b> · '+T('gave up: ','se rindieron: ')+'<b>'+r.gone.toFixed(1)+' %</b></p>'},
  vote:r=>'<div class="erVotes">'+r.rows.slice(0,12).map(c=>'<div class="erVote '+(c.write&&c.read?'':'bad')+'"><p>'+r.home.map((h,i)=>'<i class="h'+h+(c.gone.includes(i)?' off':'')+'" title="'+T('Building ','Edificio ')+(h+1)+'">'+(c.gone.includes(i)?'✕':h+1)+'</i>').join('')+'</p><small>'+T('write ','escribir ')+(c.write?'✓':'✗')+' · '+T('read ','leer ')+(c.read?'✓':'✗')+'</small></div>').join('')+'</div><p class="erSmall">'+T('Each circle is a machine and its number is the building. ✕: fallen.','Cada círculo es una máquina y su número es el edificio. ✕: caída.')+'</p><p>'+T('A write waits ','Una escritura espera ')+'<b>'+(r.wms===Infinity?'∞':r.wms)+' ms</b> · '+T('a read waits ','una lectura espera ')+'<b>'+(r.rms===Infinity?'∞':r.rms)+' ms</b></p>'}
 let read=false
 function draw(focus){
  read=!!box.querySelector('details')?.open
  box.innerHTML='<div class="erDeal erPicks">'+Object.entries(scene.picks).map(([k,list])=>'<fieldset class="erNote erGuards"><legend>'+e(picks[k][0])+'</legend>'+list.map(v=>'<label><input type="radio" name="p-'+k+'" data-pick="'+k+'" value="'+v+'" '+(pick[k]===v?'checked':'')+'> <span>'+e(words(k,v))+'</span></label>').join('')+'</fieldset>').join('')+'</div>'+
  (fixed?'<div class="erNote"><b>'+T('Already decided','Ya decidido')+'</b><ul>'+fixed+'</ul></div>':'')+
  '<p class="erRow"><button class="primary" data-drill>'+T('Start the drill','Empezar el simulacro')+'</button></p><p class="erSmall">'+facts[scene.what]()+'</p><details class="erSmall"'+(read?' open':'')+'><summary>'+T('The rules of this drill','Las reglas de este simulacro')+'</summary><ul>'+rules[scene.what].map(t=>'<li>'+e(t)+'</li>').join('')+'</ul></details>'+
  (told?'<div class="erNote">'+table[scene.what](told)+'</div>':'')
  if(focus)box.querySelector(focus)?.focus({preventScroll:true})
 }
 box.onchange=ev=>{const k=ev.target.dataset?.pick;if(!k)return;pick=tidy(scene,{...pick,[k]:ev.target.value});told=null;draw('[data-pick="'+k+'"]:checked')}
 box.onclick=ev=>{if(!ev.target.closest('[data-drill]'))return;told=verdict(scene,pick);draw('[data-drill]');o.judge?.({...pick})}
 draw()
}
