// Two or more people do their steps at the same time. This file runs their steps in one order, or in every possible order, over a small shared memory.
// It is a model: one step is never cut in half. What a step does is written in a tiny language, so no code of a level is ever evaluated.
//  r x a        copy the shared x into the private a          w x a-1      write a sum in the shared x
//  add x 1      read, add and write in one go                  if a >= 1    go on only when it is true; if not, this person ends
//  when x >= 1  do the rest of this step only when it is true, and go on in any case
//  wait x >= 1  stay still until it is true                    lock L [t]   take the lock, or stay still; t receives a number that only grows
//  free L       give it back (it is also given back at the end)  drop L 0   the lock of person 0 expires; it waits until they have it
//  mine L t     go on only when the lock is still theirs; if not, this person ends
//  cas x a a-1  write only if x is still a; if not, start again  fresh L t  go on only when t is the newest number of L; if not, start again
//  say          only words, nothing changes
//  once k       go on only the first time that k is noted       snap / rs x a   take a photo of the memory / read from it
export const wordsOf=s=>s.trim().split(/\s+/)
const value=(t,l,v)=>{let sum=0;for(const m of t.matchAll(/([+-]?)([a-z]\w*|\d+)/gi)){const x=/^\d/.test(m[2])?+m[2]:m[2] in l?l[m[2]]:v[m[2]];if(x===undefined)throw Error('unknown '+m[2]);sum+=m[1]==='-'?-x:x}return sum}
const holds=(a,op,b,l,v)=>{const x=value(a,l,v),y=value(b,l,v);return {'==':x===y,'!=':x!==y,'>=':x>=y,'<=':x<=y,'>':x>y,'<':x<y}[op]}
export const rule=(text,v)=>text.split('&').every(t=>{const [a,op,b]=wordsOf(t);return holds(a,op,b,{},v)})
// The steps that exist with the chosen protections. A step says 'lock' (only with it) or '!lock' (only without it); a comma means “any of these”.
export const program=(scene,on=[])=>scene.run.map(list=>list.filter(([when])=>wordsOf(when||'').filter(Boolean).every(w=>w[0]==='!'?!on.includes(w.slice(1)):w.split(',').some(k=>on.includes(k)))))
const start=(scene,runs)=>({v:{...scene.vars},p:runs.map(r=>({at:0,l:{},end:!r.length,hurt:false})),locks:{},count:{},seen:[],})
const copy=s=>structuredClone(s)
const release=(s,i)=>{for(const k in s.locks)if(s.locks[k]===i)delete s.locks[k]}
// One step of person i. It returns null when that person must stay still.
function step(s0,runs,i){
 const s=copy(s0),me=s.p[i];let end=false,again=false
 for(const op of runs[i][me.at][1].split(';')){
  const [k,a,b,c,d]=wordsOf(op)
  if(!k)continue
  if(k==='r')me.l[b]=s.v[a]
  else if(k==='w')s.v[a]=value(b,me.l,s.v)
  else if(k==='add')s.v[a]+=value(b,me.l,s.v)
  else if(k==='if'){if(!holds(a,b,c,me.l,s.v)){end=true;break}}
  else if(k==='when'){if(!holds(a,b,c,me.l,s.v))break}
  else if(k==='wait'){if(!holds(a,b,c,me.l,s.v))return null}
  else if(k==='lock'){if(s.locks[a]!==undefined&&s.locks[a]!==i)return null;s.locks[a]=i;s.count[a]=(s.count[a]||0)+1;if(b)me.l[b]=s.count[a]}
  else if(k==='free'){if(s.locks[a]===i)delete s.locks[a]}
  else if(k==='drop'){if(s.locks[a]!==+b)return null;delete s.locks[a]}
  else if(k==='cas'){if(s.v[a]!==me.l[b]){again=true;break}s.v[a]=value(c,me.l,s.v)}
  else if(k==='fresh'){if(me.l[b]<s.count[a]){again=true;break}}
  else if(k==='mine'){if(me.l[b]<s.count[a]||s.locks[a]!==i){end=true;break}}
  else if(k==='once'){if(s.seen.includes(a)){end=true;break}s.seen.push(a)}
  else if(k==='snap')me.snap={...s.v}
  else if(k==='rs')me.l[b]=me.snap[a]
  else if(k!=='say')throw Error('unknown step '+k)
 }
 if(again){me.at=0;me.l={};release(s,i)}else me.at++
 if(end||me.at>=runs[i].length){me.end=true;release(s,i)}
 return {s,end,again}
}
// The person falls once, at any moment after the first step: the private memory is lost. Either somebody starts the work again, or nobody does.
function fall(s0,i,scene){const s=copy(s0),me=s.p[i];me.hurt=true;me.l={};me.at=0;if(!scene.falls.keeps)release(s,i);if(scene.falls.dies)me.end=true;return s}
export function moves(scene,runs,s){
 const go=[],can=s.p.map((q,i)=>!q.end&&step(s,runs,i));can.forEach((c,i)=>{if(c)go.push(i)})
 const f=scene.falls,q=f&&s.p[f.who];if(q&&!q.end&&!q.hurt&&q.at>0)go.push('x')
 return go
}
const next=(scene,runs,s,m)=>m==='x'?{s:fall(s,scene.falls.who,scene)}:step(s,runs,m)
// The clock of a lock is not a person: it may have nothing left to do.
const verdict=(scene,s)=>s.p.every((q,i)=>q.end||i===scene.clock)?rule(scene.rule,s.v)?'good':'bad':'stuck'
// Follow a list of moves. Unknown or impossible moves are ignored.
export function play(scene,on,list){
 const runs=program(scene,on);let s=start(scene,runs);const log=[]
 for(const m of list){if(!moves(scene,runs,s).includes(m))break;const at=m==='x'?-1:s.p[m].at,r=next(scene,runs,s,m);log.push({m,text:m==='x'?null:runs[m][at][2],end:r.end,again:r.again,v:{...r.s.v}});s=r.s}
 const go=moves(scene,runs,s),free=go.some(m=>m!=='x')
 return {s,runs,log,go,done:!free,result:free?null:verdict(scene,s)}
}
// Every order that can happen. States that repeat are counted once and multiplied, so it is quick.
export function every(scene,on=[]){
 const runs=program(scene,on),memo=new Map()
 const walk=s=>{
  const key=JSON.stringify(s),old=memo.get(key);if(old)return old
  const go=moves(scene,runs,s),r={good:0,bad:0,stuck:0,way:null};if(!go.some(m=>m!=='x')){r[verdict(scene,s)]++;r.way=r.good?null:[]}
  else for(const m of go){const q=walk(next(scene,runs,s,m).s);r.good+=q.good;r.bad+=q.bad;r.stuck+=q.stuck;if(q.way&&(!r.way||q.way.length+1<r.way.length))r.way=[m,...q.way]}
  memo.set(key,r);return r
 }
 const r=walk(start(scene,runs));return {...r,total:r.good+r.bad+r.stuck}
}
export const price=(scene,on)=>on.reduce((n,k)=>n+(scene.guards[k]?.[1]||0),0)

// The board: the shared memory, one column for each person, and the story as it happens.
export function crossing(box,scene,o){
 const {T,tr,esc}=o,e=s=>esc(tr(s)),guard=scene.task==='guard'||o.free;let list=[],on=[...(scene.on||[])],told=null
 const chip=(k,v,old)=>'<span class="erVar'+(old!==undefined&&old!==v?' new':'')+'"><small>'+e(scene.show[k])+'</small> <b>'+v+'</b></span>'
 const verdictText=r=>r==='good'?'✓ '+T('The rule holds in this order.','La regla se cumple en este orden.'):r==='bad'?'✗ '+T('The rule is broken in this order.','La regla se rompe en este orden.'):'✗ '+T('Nobody can go on: each one waits for another, for ever.','Nadie puede seguir: cada quien espera a otro, para siempre.')
 function draw(focus){
  const g=play(scene,on,list),before=g.log.length>1?g.log.at(-2).v:scene.vars
  box.innerHTML='<p class="erNote"><b>'+T('The rule: ','La regla: ')+'</b>'+e(scene.says)+'</p>'+
  (guard?'<fieldset class="erNote erGuards"><legend>'+T('Protections','Protecciones')+(scene.budget?' · '+T('spent ','gastado ')+price(scene,on)+' / '+scene.budget:'')+'</legend>'+Object.entries(scene.guards).map(([k,[name,cost]])=>'<label><input type="checkbox" data-guard="'+k+'" '+(on.includes(k)?'checked':'')+'> <span>'+e(name)+(scene.budget?' <small>· '+cost+'</small>':'')+'</span></label>').join('')+'<p class="erRow"><button class="primary" data-every>'+T('Try every order','Probar todos los órdenes')+'</button></p></fieldset>':'')+
  (told?'<div class="erNote '+(told.bad+told.stuck?'bad':'good')+'" role="status">'+told.text+'</div>':'')+
  '<div class="erVars" aria-label="'+T('Shared memory','Memoria compartida')+'">'+Object.keys(scene.show).map(k=>chip(k,g.s.v[k],before[k])).join('')+'</div>'+
  '<div class="erActors">'+g.runs.map((run,i)=>{if(!run.length)return '';const q=g.s.p[i],can=g.go.includes(i);return '<section class="erActor k'+i+'"><h3>'+e(scene.who[i])+'</h3><ol>'+run.map((c,j)=>'<li class="'+(j<q.at?'past':j===q.at&&!q.end?'now':'')+'">'+e(c[2])+'</li>').join('')+'</ol><button data-move="'+i+'" '+(can?'':'disabled')+'>'+(q.end?q.hurt&&scene.falls.dies?T('Fell','Se cayó'):T('Finished','Terminó'):can?T('Next step','Siguiente paso')+' ▸':T('Waits','Espera'))+'</button>'+(scene.falls?.who===i?' <button data-move="x" '+(g.go.includes('x')?'':'disabled')+'>⚡ '+T('Falls now','Se cae ahora')+'</button>':'')+'</section>'}).join('')+'</div>'+
  '<p class="erRow"><button data-back '+(list.length?'':'disabled')+'>↶ '+T('One step back','Un paso atrás')+'</button><button data-zero '+(list.length?'':'disabled')+'>'+T('Start again','Empezar de nuevo')+'</button></p>'+
  '<div aria-live="polite">'+(g.done?'<p class="erNote '+(g.result==='good'?'good':'bad')+'"><b>'+verdictText(g.result)+'</b></p>':'')+'</div>'+
  (g.log.length?'<ol class="erLog">'+g.log.map(r=>r.m==='x'?'<li><b>⚡ '+e(scene.who[scene.falls.who])+'</b> '+(scene.falls.dies?T('falls and does not come back','se cae y no vuelve'):T('falls and starts again','se cae y empieza de nuevo'))+'</li>':'<li class="k'+r.m+'"><b>'+e(scene.who[r.m])+':</b> '+e(r.text)+(r.again?' <em>'+T('It changed meanwhile: start again','Cambió entretanto: empezar de nuevo')+'</em>':r.end?' <em>'+T('The answer is no: stop here','La respuesta es no: se detiene aquí')+'</em>':'')+'</li>').join('')+'</ol>':'')
  const f=focus&&box.querySelector(focus);if(f)(f.disabled?box.querySelector('[data-move]:not(:disabled)')||box.querySelector('[data-back]'):f)?.focus({preventScroll:true})
  return g
 }
 box.onclick=ev=>{
  const m=ev.target.closest('[data-move]')
  if(m){list.push(m.dataset.move==='x'?'x':+m.dataset.move);const g=draw('[data-move="'+m.dataset.move+'"]');if(g.done&&!guard)o.judge?.([...list])}
  else if(ev.target.closest('[data-back]')){list.pop();draw('[data-back]')}
  else if(ev.target.closest('[data-zero]')){list=[];draw('[data-zero]')}
  else if(ev.target.closest('[data-every]')){
   const r=every(scene,on),n=x=>x.toLocaleString('en-US').replaceAll(',',' ');list=r.way?[...r.way]:[]
   told={...r,text:'<b>'+n(r.total)+' '+T('possible orders','órdenes posibles')+'.</b> '+(r.way?[r.bad&&T('The rule fails in ','La regla falla en ')+n(r.bad),r.stuck&&T('Nobody can go on in ','Nadie puede seguir en ')+n(r.stuck)].filter(Boolean).join('. ')+'. '+T('Below you can see one of them. Go back step by step.','Abajo puedes ver uno. Retrocede paso a paso.'):T('The rule holds in all of them.','La regla se cumple en todos.'))}
   draw('[data-every]');o.judge?.([...on])
  }
 }
 box.onchange=ev=>{const k=ev.target.dataset?.guard;if(!k)return;on=on.includes(k)?on.filter(x=>x!==k):[...on,k];list=[];told=null;draw('[data-guard="'+k+'"]')}
 draw()
}

// Scenes of the free page. They are not levels, so they do not give away any answer.
const pair=p=>[p,p]
export const scenes=[
{name:'The last umbrella|El último paraguas',story:'One umbrella is left in the shop. Two people press “buy” at the same moment.|Queda un paraguas en la tienda. Dos personas pulsan «comprar» en el mismo momento.',look:'Between looking and taking there is a gap. Every protection closes that gap in its own way: one big step, a lock, or a check at the moment of writing.|Entre mirar y tomar hay un hueco. Cada protección lo cierra a su manera: un solo paso grande, un candado, o una revisión al momento de escribir.',
vars:{left:1,sold:0},show:{left:'Umbrellas left|Paraguas que quedan',sold:'Umbrellas sold|Paraguas vendidos'},who:['Ana|Ana','Ben|Ben'],rule:'sold <= 1',says:'One umbrella is sold only once.|Un paraguas se vende una sola vez.',
guards:{one:['Look and take in one single step|Mirar y tomar en un solo paso'],lock:['A lock around everything|Un candado alrededor de todo'],ver:['Write only if the number is still the same|Escribir solo si el número sigue igual']},
run:pair([['lock','lock U','Takes the lock|Toma el candado'],['one','if left >= 1;add left -1;add sold 1','If one is left, takes it|Si queda uno, lo toma'],['!one','r left a','Looks how many are left|Mira cuántos quedan'],['!one','if a >= 1','Is there at least one?|¿Hay al menos uno?'],['!one !ver','w left a-1;add sold 1','Writes the new number and sells|Escribe el número nuevo y vende'],['!one ver','cas left a a-1;add sold 1','Writes and sells only if nothing changed|Escribe y vende solo si nada cambió'],['lock','free U','Gives the lock back|Devuelve el candado']])},
{name:'Coins on the way|Monedas en camino',story:'Lia moves 30 coins from one box to another. Meanwhile Omar counts all the coins.|Lia pasa 30 monedas de una caja a otra. Mientras tanto, Omar cuenta todas las monedas.',look:'For a moment the 30 coins are in no box. The count is wrong although nobody lost anything. Try the photo alone, then the single step alone, and then both. A photo helps only when nobody can take it in the middle of a move.|Por un momento las 30 monedas no están en ninguna caja. El conteo sale mal aunque nadie perdió nada. Prueba solo la foto, luego solo el paso único, y luego las dos. Una foto ayuda solo cuando nadie puede tomarla a mitad de un movimiento.',
vars:{x:100,y:0,sum:100},show:{x:'Box A|Caja A',y:'Box B|Caja B',sum:'Count of Omar|Conteo de Omar'},who:['Lia|Lia','Omar|Omar'],rule:'sum == 100',says:'Whoever counts sees 100 coins.|Quien cuenta ve 100 monedas.',
guards:{lock:['Both use one lock|Los dos usan un candado'],photo:['Omar counts from a photo|Omar cuenta desde una foto'],tx:['Lia moves everything in one step|Lia mueve todo en un paso']},
run:[[['lock','lock C','Takes the lock|Toma el candado'],['tx','add x -30;add y 30','Moves 30 from A to B|Pasa 30 de A a B'],['!tx','add x -30','Takes 30 out of A|Saca 30 de A'],['!tx','add y 30','Puts 30 in B|Pone 30 en B'],['lock','free C','Gives the lock back|Devuelve el candado']],
[['lock','lock C','Takes the lock|Toma el candado'],['photo','snap','Takes a photo of both boxes|Toma una foto de las dos cajas'],['photo','rs x a','Reads A in the photo|Lee A en la foto'],['photo','rs y b','Reads B in the photo|Lee B en la foto'],['!photo','r x a','Reads box A|Lee la caja A'],['!photo','r y b','Reads box B|Lee la caja B'],['','w sum a+b','Writes the count|Escribe el conteo'],['lock','free C','Gives the lock back|Devuelve el candado']]]},
{name:'Two lamps|Dos lámparas',story:'The stairs have two lamps and one must stay on. Each neighbour turns off their own lamp if the other one is on.|La escalera tiene dos lámparas y una debe quedar encendida. Cada vecino apaga la suya si la otra está encendida.',look:'They never write on the same data, so watching for “the same number was changed” sees nothing. The danger is in what they read.|Nunca escriben sobre el mismo dato, así que vigilar «si cambió el mismo número» no ve nada. El peligro está en lo que leen.',
vars:{up:1,down:1},show:{up:'Upper lamp|Lámpara de arriba',down:'Lower lamp|Lámpara de abajo'},who:['Upper neighbour|Vecino de arriba','Lower neighbour|Vecina de abajo'],rule:'up+down >= 1',says:'At least one lamp is on.|Al menos una lámpara está encendida.',
guards:{own:['Each one locks their own lamp|Cada quien pone candado a su lámpara'],all:['One lock for the stairs|Un candado para la escalera']},
run:[['up','down'],['down','up']].map(([me,other])=>[['all','lock S','Takes the lock of the stairs|Toma el candado de la escalera'],['own','lock '+me,'Locks their own lamp|Pone candado a su lámpara'],['','r '+other+' a','Looks at the other lamp|Mira la otra lámpara'],['','if a == 1','Is it on?|¿Está encendida?'],['','w '+me+' 0','Turns off their own|Apaga la suya'],['own','free '+me,'Unlocks their lamp|Quita el candado de su lámpara'],['all','free S','Gives the lock of the stairs back|Devuelve el candado de la escalera']])},
{name:'The message that came twice|El mensaje que llegó dos veces',story:'A server adds 10 coins and then notes that the message is done. It may fall in the middle, and then it starts the message again.|Un servidor suma 10 monedas y luego anota que el mensaje está listo. Puede caerse a la mitad, y entonces empieza el mensaje otra vez.',look:'Noting first loses the message. Noting last repeats it. Only when the note and the coins are written together is every fall harmless.|Anotar antes pierde el mensaje. Anotar después lo repite. Solo cuando la nota y las monedas se escriben juntas, ninguna caída hace daño.',
vars:{coins:0,done:0},show:{coins:'Coins|Monedas',done:'Message noted|Mensaje anotado'},who:['Server|Servidor'],falls:{who:0},rule:'coins == 10',says:'The message counts exactly once.|El mensaje cuenta exactamente una vez.',
guards:{first:['Note it before adding|Anotar antes de sumar'],both:['Note and add in one step|Anotar y sumar en un paso']},
run:[[['','r done a','Is it noted already?|¿Ya está anotado?'],['','if a == 0','Goes on only if it is not|Sigue solo si no lo está'],['first !both','w done 1','Notes the message|Anota el mensaje'],['both','add coins 10;w done 1','Adds 10 and notes it together|Suma 10 y lo anota a la vez'],['!both','add coins 10','Adds 10 coins|Suma 10 monedas'],['!first !both','w done 1','Notes the message|Anota el mensaje'],['','say','Answers “done”|Responde «listo»']]]},
{name:'News that overtakes|Noticias que se adelantan',story:'The address of a customer changes twice. Each change travels to the post office with a different messenger.|La dirección de una clienta cambia dos veces. Cada cambio viaja a la oficina de correos con un mensajero distinto.',look:'The network does not promise an order. The number of the change lets the receiver throw away old news.|La red no promete un orden. El número del cambio le permite a quien recibe descartar noticias viejas.',
vars:{copy:0,ver:0},show:{copy:'Address at the post office|Dirección en la oficina'},who:['Messenger of change 1|Mensajero del cambio 1','Messenger of change 2|Mensajero del cambio 2'],rule:'copy == 2',says:'In the end the office has address 2.|Al final la oficina tiene la dirección 2.',
guards:{num:['Accept only a higher number|Aceptar solo un número mayor'],twice:['Each messenger delivers twice|Cada mensajero entrega dos veces']},
run:[1,2].map(n=>[['','say','Leaves with address '+n+'|Sale con la dirección '+n],['!num','w copy '+n,'Delivers address '+n+'|Entrega la dirección '+n],['num','if ver < '+n+';w ver '+n+';w copy '+n,'Delivers address '+n+' if it is newer|Entrega la dirección '+n+' si es más nueva'],['twice !num','w copy '+n,'Delivers it once more|La entrega una vez más']])},
{name:'Brush and paint|Pincel y pintura',story:'To paint, a person needs the brush and the paint. Eva takes the brush first. Teo takes the paint first.|Para pintar hacen falta el pincel y la pintura. Eva toma primero el pincel. Teo toma primero la pintura.',look:'Each one holds what the other needs. If all take things in the same order, the circle cannot close.|Cada quien tiene lo que el otro necesita. Si todos toman las cosas en el mismo orden, el círculo no se puede cerrar.',
vars:{done:0},show:{done:'Finished pictures|Cuadros terminados'},who:['Eva|Eva','Teo|Teo'],rule:'done == 2',says:'Both finish their picture.|Los dos terminan su cuadro.',
guards:{order:['Everybody takes the brush first|Todos toman primero el pincel']},
run:[[['','lock B','Takes the brush|Toma el pincel'],['','lock P','Takes the paint|Toma la pintura'],['','add done 1','Paints|Pinta'],['','free P;free B','Leaves both|Deja las dos cosas']],
[['order','lock B','Takes the brush|Toma el pincel'],['','lock P','Takes the paint|Toma la pintura'],['!order','lock B','Takes the brush|Toma el pincel'],['','add done 1','Paints|Pinta'],['','free P;free B','Leaves both|Deja las dos cosas']]]}
]
