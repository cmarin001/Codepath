// The Fractured Timeline: command center, roadmap, worlds, levels, folder and method. The rules live in the other rift files.
import * as W from './rift-worlds.js'
import * as R from './rift-state.js'
import * as K from './rift-talk.js'
import * as C from './rift-check.js'
import {pages,road} from './rift-road.js'
import {outside,sources} from './rift-method.js'
import {tools,ways} from './rift-tools.js'
import {answer,boards,notes} from './rift-board.js'
let x,s,view=null,visit=0
const T=(a,b)=>x.T(a,b),tr=t=>x.tr(t),esc=t=>x.esc(t),e=t=>esc(tr(t)),$=q=>x.root.querySelector(q)
const save=()=>{if(!x.save(s))$('#er')?.insertAdjacentHTML('afterbegin','<p class="erNote bad" role="alert">'+T('Your progress could not be saved. Free some space or check your connection.','No se pudo guardar tu progreso. Libera espacio o revisa tu conexión.')+'</p>')}
const friend=()=>K.names[x.hero],go=h=>{history.pushState(null,'',location.pathname+location.search+'#rift'+(h?'-'+h:''));show(x);scrollTo(0,0)}
const link=(h,text,cls='')=>'<button class="'+cls+'" data-go="'+h+'">'+text+'</button>',out=(u,t)=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+e(t)+'</a>'
const stars=r=>'<span class="erStars" aria-label="'+R.marks(r)+' / 3">'+[1,2,4].map(b=>'<i class="'+(r?.s&b?'on':'')+'">★</i>').join('')+'</span>'
const says=(event,text='')=>'<div class="erSay"><img src="pet-'+K.who[x.hero]+'.webp" alt=""><p><b>'+esc(friend())+':</b> '+e(K.say(x.hero,event))+(text?' '+text:'')+'</p></div>'
const close=()=>{view?.stop();view=null}
function frame(body){close();x.root.innerHTML='<section id="er" translate="no" class="rift">'+body+'</section>';$('#er').addEventListener('click',ev=>{const b=ev.target.closest('[data-go]');if(b)go(b.dataset.go)})}
const top=(back,text,right='')=>'<nav class="erTop">'+(back===null?'<button data-hub>← '+T('Archive','Archivo')+'</button>':link(back,'← '+text))+'<span>'+right+'</span></nav>',home=()=>top('',T('Command center','Centro de mando'))
const hero=(art,kick,title,text,more='')=>!art?'<header class="erHome"><div><h1>'+title+'</h1><p>'+text+'</p>'+more+'</div></header>':'<header class="erHero"><img src="'+art+'" alt=""><div><p class="erKick">'+kick+'</p><h1>'+title+'</h1><p>'+text+'</p>'+more+'</div></header>'

export async function show(ctx){
 close();x=ctx;s=R.clean(x.load());const v=++visit;if(members.wall(location.hash))return
 const h=location.hash.slice(1).replace(/^rift-?/,''),m=/^w(\d+)-(\d{3})$/.exec(h),w=m?+m[1]:/^\d+$/.test(h)?+h:0
 if(h==='range')return range()
 if(h==='folder')return folder(v)
 if(h==='method')return method()
 if(/^road(-(cyber|ai))?$/.test(h))return roads(h.slice(5)||'cyber')
 if(W.built.includes(w)){
  let list;try{list=await W.load(w)}catch{frame(home()+'<p role="alert">'+T('This world did not load. Check your connection and try again.','Este mundo no cargó. Revisa tu conexión e intenta de nuevo.')+'</p>');return}
  if(v!==visit)return
  const l=m&&list.find(l=>l.id===h);return l&&R.open(s,l)?level(l,list):land(w,list,l)
 }
 return center(v)
}
export function leave(){visit++;close()}

// ---- the command center
let chosen=''
async function film(){
 const {play}=await import('./tutor-tales.js');
 return new Promise(done=>play(x.hero,{lang:T('en','es'),name:friend(),film:K.film(x.hero),enter:T('Go to the watchtower','Ir a la torre'),muted:!!s.mute,onMute:m=>{s.mute=m;save()},done:c=>{if(!s.film){s.film=true;save()}done(c)}}))
}
async function center(v){
 const all=(await Promise.all(W.built.map(W.load))).flat();if(v!==visit)return
 const next=R.next(s,all),done=W.built.reduce((n,w)=>n+R.count(s,w),0),way=W.paths.find(p=>p.id===chosen)
 frame(top(null)+hero('','',T('The Fractured Timeline','La línea del tiempo rota'),(done?T('The command center is awake. The city still needs you and ','El centro de mando está despierto. La ciudad todavía te necesita, y también a '):T('The Great Boss broke time and left you in a dark future with ','El Gran Jefe rompió el tiempo y te dejó en un futuro oscuro con '))+esc(friend())+'.','<p class="erRow">'+(next?'<button class="primary" data-start>'+(done?T('Continue','Continuar'):T('Start here','Empieza aquí'))+': '+e(next.title)+' →</button>':'<b>'+T('Every level built so far is solved.','Todos los niveles construidos hasta ahora están resueltos.')+'</b>')+'<button data-film>▶ '+T('Watch the film','Ver la película')+'</button></p>')+
 '<div class="erDoors">'+[['road','map',T('Roadmap','Mapa de ruta'),T('Every topic, and where you learn it','Cada tema, y dónde lo aprendes')],['range','machine',T('Free machine','Máquina libre'),T('A real Linux, without missions','Un Linux real, sin misiones')],['folder','folder',T('My folder','Mi carpeta'),T('What you proved and what you wrote','Lo que demostraste y lo que escribiste')],['method','scales',T('Rules and sources','Reglas y fuentes'),T('Ethics, laboratories and references','Ética, laboratorios y referencias')]].map(([h,i,a,b])=>'<button data-go="'+h+'"><i aria-hidden="true">'+icon(i,26)+'</i><b>'+a+'</b><small>'+b+'</small></button>').join('')+'</div>'+
 '<h2>'+T('Choose a path','Elige un camino')+'</h2><ul class="rfPaths">'+W.paths.map(p=>'<li><button data-path="'+p.id+'" aria-pressed="'+(p.id===chosen)+'"><i aria-hidden="true">'+icon(p.icon,26)+'</i><b>'+e(p.name)+'</b><small>'+e(p.about)+'</small></button></li>').join('')+'</ul>'+
 '<h2>'+T('The twenty worlds','Los veinte mundos')+'</h2><p class="erSmall">'+done+' / '+all.length+' '+T('levels solved. ','niveles resueltos. ')+all.length+T(' of 2 000 are built and tested. The other worlds are on the map, but they have no levels yet.',' de 2 000 están construidos y probados. Los otros mundos están en el mapa, pero aún no tienen niveles.')+'</p>'+
 '<ol class="erWorlds">'+W.worlds.map(w=>{const has=W.built.includes(w.n),body='<img loading="lazy" src="'+w.art+'" alt=""><span><b>'+w.n+'. '+e(w.name)+'</b><small>'+e(w.learn)+'</small>'+(w.after.length?'<small class="rfNeed">'+T('After world ','Después del mundo ')+w.after.join(', ')+'</small>':'')+'<em>'+(has?members.mark('rift-'+w.n)+R.count(s,w.n)+' / '+W.size(w.n):T('Planned','Planeado'))+'</em></span>',dim=way&&!way.worlds.includes(w.n)?' dim':'';return '<li class="'+dim+'">'+(has?'<button data-go="'+w.n+'">'+body+'</button>':'<div class="later">'+body+'</div>')+'</li>'}).join('')+'</ol>'+
 '<h2>'+T('What you are becoming','En qué te conviertes')+'</h2><p class="erSmall">'+T('Only levels solved without the worked solution count. These titles do not change your MOTIFF rank.','Solo cuentan los niveles resueltos sin la solución explicada. Estos títulos no cambian tu rango de MOTIFF.')+'</p>'+honours(all))
 $('[data-hub]').onclick=()=>x.hub()
 $('[data-film]').onclick=film
 const start=$('[data-start]');if(start)start.onclick=async()=>{if(!s.film)await film();if(v===visit)go(next.id)}
 $('.rfPaths').onclick=ev=>{const b=ev.target.closest('[data-path]');if(!b)return;const y=scrollY;chosen=chosen===b.dataset.path?'':b.dataset.path;center(v).then(()=>{scrollTo(0,y);$('[data-path="'+b.dataset.path+'"]')?.focus({preventScroll:true})})}
}
const honours=all=>'<ul class="erHonours">'+R.honours(s,all).map(h=>'<li class="'+(h.done?'done':'')+'"><b>'+(h.done?'✦ ':'')+e(h.name)+'</b><progress max="'+h.need+'" value="'+h.n+'" aria-label="'+e(h.name)+'"></progress><small>'+h.n+' / '+h.need+'</small></li>').join('')+'</ul>'
function land(w,list,shut){
 const world=W.worlds[w-1]
 frame(home().replace('<span></span>','<span>'+R.count(s,w)+' / '+W.size(w)+'</span>')+hero(world.art,T('World ','Mundo ')+w,e(world.name),e(world.learn))+(W.size(w)<100?'<p class="erNote">'+W.size(w)+T(' of the 100 levels of this world are open today.',' de los 100 niveles de este mundo están abiertos hoy.')+'</p>':'')+
 (shut?'<p class="erNote" role="status">'+T('That level is still closed. Solve ','Ese nivel sigue cerrado. Resuelve ')+R.missing(s,w,shut.band)+T(' more before it.',' más antes.')+'</p>':'')+
 W.chapters[w].map(([name],i)=>{const need=R.missing(s,w,i);return '<section class="erBand'+(need?' shut':'')+'"><h2>'+(i+1)+'. '+e(name)+' <small>'+(i*10+1)+'–'+(i*10+10)+'</small></h2>'+(need?'<p class="erSmall">'+icon('lock',16)+' '+T('Opens when you solve ','Se abre cuando resuelvas ')+need+T(' more of the levels above.',' más de los niveles de arriba.')+'</p>':'')+'<ol class="erLevels">'+list.filter(l=>l.band===i).map(l=>{const r=s.levels[l.id];return '<li><button '+(R.open(s,l)?'data-go="'+l.id+'"':'disabled')+' class="'+(r?.s&1?'done':'')+'"><span>'+l.n+'</span><b>'+e(l.title)+'</b><small>'+icon(l.kind==='lab'?'machine':'puzzle',16)+' '+e(W.modes[l.mode])+'</small>'+stars(r)+'</button></li>'}).join('')+'</ol></section>'}).join(''))
}

// ---- one level
const hard=['Beginner|Inicial','Middle|Medio','Demanding|Exigente']
const card=t=>'<div class="rfTool"><b><code>'+esc(t.name)+'</code></b> '+e(t.what)+'<p><small>'+T('When: ','Cuándo: ')+'</small>'+e(t.when)+'</p><p><small>'+T('Usual options: ','Opciones usuales: ')+'</small>'+e(t.args)+'</p></div>'
const example=t=>'<div class="rfTool"><b><code>'+esc(t.name)+'</code></b><pre>'+esc(t.example)+'</pre><button data-try="'+esc(t.name)+'">▶ '+T('Run it on the machine','Ejecutarlo en la máquina')+'</button><p><small>'+T('How to read the answer: ','Cómo leer la respuesta: ')+'</small>'+e(t.read)+'</p></div>'
let used=0,solved=false
function level(l,list){
 used=0;solved=false;const i=list.indexOf(l),d=l.data,ch=W.chapters[l.world][l.band],isLab=l.kind==='lab',mine=(d.tools||[]).map(t=>tools[t]).filter(Boolean)
 frame(top(l.world,T('World ','Mundo ')+l.world,l.n+' / '+list.length+' · '+e(W.modes[l.mode])+' '+stars(s.levels[l.id]))+
 '<header class="erMission"><img src="'+ch[1]+'" alt=""><div><p class="erKick">'+e(ch[0])+' · '+e(hard[l.hard-1])+' · ~'+l.min+' min</p><h1>'+e(l.title)+'</h1><p>'+e(l.story)+'</p></div></header>'+says(l.mode==='Boss'?'boss':'mission')+
 '<div class="erTwo"><section class="erNote"><h2>'+T('What you learn here','Lo que aprendes aquí')+'</h2><p>'+e(l.learn)+'</p>'+(mine.length?'<details><summary>'+T('Commands of this mission: ','Comandos de esta misión: ')+mine.map(t=>esc(t.name)).join(', ')+'</summary>'+mine.map(card).join('')+'</details>':'')+'</section>'+
 '<section class="erNote'+(d.scope?' rfScope':'')+'"><h2>'+(d.scope?T('What you may touch','Qué puedes tocar'):T('The ground rules','Las reglas'))+'</h2><p>'+(d.scope?e(d.scope):isLab?T('Everything happens on your training computer. Nothing here reaches a real system.','Todo ocurre en tu computadora de práctica. Nada de aquí llega a un sistema real.'):T('This is a thinking exercise with invented data. No machine is running.','Este es un ejercicio de pensamiento con datos inventados. No hay ninguna máquina en marcha.'))+'</p>'+(d.hosts?'<ul class="rfHosts">'+d.hosts.map(([n,a])=>'<li><b>'+esc(n)+'</b> <code>'+esc(a)+'</code></li>').join('')+'</ul>':'')+'</section></div>'+
 '<div id="rfWork"></div><div id="erResult" tabindex="-1" aria-live="polite"></div>'+
 '<section class="erHints"><p class="erRow"><button data-hint></button><small></small></p><ol class="rfHints"></ol></section>'+
 '<details class="erNote"><summary>'+T('Where this comes from','De dónde sale esto')+'</summary><ul>'+ch[2].map(k=>{const [n,u,t]=sources[k];return '<li>'+out(u,n)+' <small>'+e(t)+'</small></li>'}).join('')+'</ul></details>'+
 '<nav class="erRow">'+(i?link(list[i-1].id,'← '+T('Previous','Anterior')):'')+(list[i+1]&&R.open(s,list[i+1])?link(list[i+1].id,T('Next','Siguiente')+' →'):'')+'</nav>')
 const o={T,tr,esc},judged=v=>{if(v.pass)win(l,list);else if(!solved)$('#erResult').innerHTML=says('fail')}
 if(isLab)import('./rift-lab.js').then(m=>{if($('#rfWork')&&L0===l)view=m.lab($('#rfWork'),{...o,level:l,judged})}).catch(()=>{if(L0===l)$('#rfWork').innerHTML='<p role="alert">'+T('The laboratory did not load. Check your connection and reload the page.','El laboratorio no cargó. Revisa tu conexión y recarga la página.')+'</p>'})
 else boards[l.kind]($('#rfWork'),l,{...o,judge:a=>{const v=l.kind==='pick'?C.pick(l.data,a):l.kind==='map'?a:C[l.kind](l,a);judged(v);return v}})
 L0=l;hintBar(l);$('[data-hint]').onclick=()=>hint(l)
 $('#er').addEventListener('click',ev=>{const b=ev.target.closest('[data-try]');if(!b)return;if(!view?.example(tools[b.dataset.try].example)){b.nextElementSibling.insertAdjacentHTML('beforebegin','<p class="bad" role="status">'+T('Turn on the machine first.','Enciende primero la máquina.')+'</p>');setTimeout(()=>b.parentNode.querySelector('.bad')?.remove(),4000)}})
}
let L0=null
const hintNames=['A thought|Una idea','Where to look|Dónde mirar','The tool|La herramienta','A solved example of another case|Un ejemplo resuelto de otro caso','The worked solution|La solución explicada']
function hintBar(l){const b=$('[data-hint]');b.hidden=used>=5;b.nextElementSibling.textContent=used===4?T('You can still pass with it, but the second star waits for another day.','Aún puedes pasar con ella, pero la segunda estrella esperará otro día.'):'';if(used<5)b.innerHTML=icon('light')+' '+(used+1)+'/5 · '+tr(hintNames[used])}
function hint(l){
 const d=l.data,isLab=l.kind==='lab',mine=(d.tools||[]).map(t=>tools[t]).filter(Boolean),n=used
 const body=n<2?'<p>'+e(d.c[n])+'</p>':n===2?(isLab?mine.map(card).join(''):'<p>'+e(ways[l.kind][0])+'</p>'):n===3?(isLab?'<p>'+T('These run on practice files, not on your mission.','Se ejecutan sobre archivos de práctica, no sobre tu misión.')+'</p>'+mine.map(example).join(''):'<p>'+e(ways[l.kind][1])+'</p>'):(isLab?'<pre>'+esc(d.sol)+'</pre><p class="erSmall">'+T('It is one way, not the only one. Run it line by line and look at each answer.','Es una forma, no la única. Ejecútala por partes y mira cada respuesta.')+'</p>':answer(l,{tr,esc}))
 used++;$('.rfHints').insertAdjacentHTML('beforeend','<li tabindex="-1"><b>'+e(hintNames[n])+'</b>'+body+'</li>');hintBar(l);$('.rfHints').lastElementChild.focus({preventScroll:true})
}
function win(l,list){
 if(solved)return;solved=true;const first=R.record(s,l,used,Date.now());save();const d=l.data,i=list.indexOf(l),next=list[i+1]&&R.open(s,list[i+1])?list[i+1]:R.next(s,list),n=notes(l)
 $('#erResult').innerHTML=says('win')+'<section class="erWon"><h2>'+(l.id==='w1-100'?T('The timeline has its first hour back','La línea del tiempo recuperó su primera hora'):first?T('Mission complete','Misión cumplida'):T('Solved again','Resuelta otra vez'))+' '+stars(s.levels[l.id])+'</h2><p>'+e(d.why)+'</p>'+
 (n.length?'<details><summary>'+T('Why each card goes there','Por qué cada tarjeta va ahí')+'</summary><ul>'+n.map(([a,b])=>'<li><b>'+e(a)+'</b><br>'+e(b)+'</li>').join('')+'</ul></details>':'')+
 '<form class="rfNote"><h3>'+esc(friend())+': '+e(d.ask[0])+'</h3><label for="rfMine" class="erSmall">'+T('Write it in your own words. It goes to your folder. Nobody grades it.','Escríbelo con tus palabras. Va a tu carpeta. Nadie lo califica.')+'</label><textarea id="rfMine" rows="3" maxlength="'+R.noteLimit+'">'+esc(s.notes[l.id]||'')+'</textarea><p class="erRow"><button>'+T('Save and talk about it','Guardar y conversarlo')+'</button><span role="status"></span></p><p class="erNote" hidden><b>'+esc(friend())+':</b> '+e(d.ask[1])+'</p></form>'+
 '<p class="erRow">'+(next&&next!==l?link(next.id,T('Next','Siguiente')+': '+e(next.title)+' →','primary'):link(l.world,T('Back to the world','Volver al mundo'),'primary'))+'</p></section>'
 $('.rfNote').onsubmit=ev=>{ev.preventDefault();const t=$('#rfMine').value.trim();if(t)s.notes[l.id]=t;else delete s.notes[l.id];save();$('.rfNote [role=status]').textContent=t?'✓ '+T('Saved','Guardado'):'';$('.rfNote .erNote').hidden=false}
 $('#erResult').focus({preventScroll:true});$('#erResult').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
}

// ---- the roadmap
function roads(k){
 const list=road[k],flat=list.flatMap(g=>g.nodes),now=n=>n.world&&n.levels.length,mine=n=>now(n)&&n.levels.every(q=>R.proven(s,W.id(...q)))
 frame(home()+'<h1>'+T('Roadmap','Mapa de ruta')+'</h1><p>'+T('These are the real topics of ','Estos son los temas reales de ')+out(pages[k][1],'roadmap.sh: '+pages[k][0])+'. '+T('Each one says where you learn it.','Cada uno dice dónde se aprende.')+'</p><p class="erRow rfTabs">'+Object.keys(pages).map(p=>'<button data-go="road-'+p+'" aria-pressed="'+(p===k)+'">'+esc(pages[p][0])+'</button>').join('')+'</p>'+
 '<p class="erNote"><b>'+flat.filter(now).length+' / '+flat.length+'</b> '+T('topics have levels today. Without the worked solution, you solved all the current levels of ','temas tienen niveles hoy. Sin la solución explicada, resolviste todos los niveles actuales de ')+'<b>'+flat.filter(mine).length+'</b>. '+T('A topic with a dashed border is planned, or it belongs outside Codepath.','Un tema con borde punteado está planeado, o pertenece fuera de Codepath.')+'</p>'+
 '<div class="rfRoad">'+list.map((g,i)=>'<details'+(g.nodes.some(now)?' open':'')+'><summary>'+e(g.name)+' <small>'+g.nodes.filter(now).length+' / '+g.nodes.length+'</small></summary><ul>'+g.nodes.map(n=>'<li class="'+(mine(n)?'mine':now(n)?'now':'')+'">'+(mine(n)?'✓ ':'')+esc(n.name)+'<small>'+(!n.world?T('Outside Codepath','Fuera de Codepath'):now(n)?(n.levels.some(q=>q[0]===n.world)?'':T('Starts here, continues in world ','Empieza aquí, sigue en el mundo ')+n.world):T('Planned, world ','Planeado, mundo ')+n.world)+'</small>'+(now(n)?n.levels.map(([w,q])=>'<button data-go="'+(R.open(s,{id:W.id(w,q),world:w,band:Math.floor((q-1)/10)})?W.id(w,q):w)+'">'+(w===1?T('Level ','Nivel ')+q:T('World ','Mundo ')+w+' · '+q)+'</button>').join(''):'')+'</li>').join('')+'</ul></details>').join('')+'</div>')
}

// ---- the free machine
function range(){
 frame(home()+'<h1>'+T('Free machine','Máquina libre')+'</h1><p>'+T('A real Linux to try commands. There are no goals and nothing to break outside. When you turn it off, it forgets everything.','Un Linux real para probar comandos. No hay metas ni nada que romper fuera. Cuando la apagas, lo olvida todo.')+'</p><div id="rfWork"></div><h2>'+T('Try a tool','Prueba una herramienta')+'</h2><p class="erRow" id="rfTools">'+Object.keys(tools).map(t=>'<button data-tool="'+t+'" aria-pressed="false"><code>'+t+'</code></button>').join('')+'</p><div id="rfCard"></div>')
 const v=visit;import('./rift-lab.js').then(m=>{if(v===visit)view=m.lab($('#rfWork'),{T,tr,esc,set:'sudo_ok'})})
 $('#rfTools').onclick=ev=>{const b=ev.target.closest('[data-tool]');if(!b)return;for(const q of x.root.querySelectorAll('[data-tool]'))q.setAttribute('aria-pressed',q===b);const t=tools[b.dataset.tool];$('#rfCard').innerHTML=card(t)+example(t)+'<p role="status" class="bad"></p>'}
 $('#rfCard').onclick=ev=>{const b=ev.target.closest('[data-try]');if(b)$('#rfCard [role=status]').textContent=view?.example(tools[b.dataset.try].example)?'':T('Turn on the machine first.','Enciende primero la máquina.')}
}

// ---- the folder of the learner
async function folder(v){
 const all=(await Promise.all(W.built.map(W.load))).flat();if(v!==visit)return
 const done=all.filter(l=>s.levels[l.id]?.s&1),wrote=all.filter(l=>s.notes[l.id])
 frame(home()+'<h1>'+T('My folder','Mi carpeta')+'</h1><p>'+T('It belongs to your account and nobody else sees it.','Pertenece a tu cuenta y nadie más la ve.')+'</p><p class="erNote"><b>'+done.length+'</b> '+T('levels solved, ','niveles resueltos, ')+'<b>'+done.filter(l=>R.proven(s,l.id)).length+'</b> '+T('of them without the worked solution, and ','de ellos sin la solución explicada, y ')+'<b>'+done.filter(l=>s.levels[l.id].s&4).length+'</b> '+T('without any hint.','sin ninguna pista.')+'</p>'+
 (done.length?'<p class="erRow"><button data-file>'+T('Download my report','Descargar mi informe')+'</button></p>':'')+honours(all)+'<h2>'+T('What I wrote','Lo que escribí')+'</h2>'+(wrote.length?'<ul class="rfFolder">'+wrote.map(l=>'<li class="erNote"><small>'+l.n+'. '+e(l.title)+'</small><p><b>'+e(l.data.ask[0])+'</b></p><p>'+esc(s.notes[l.id])+'</p>'+link(l.id,T('Open the level','Abrir el nivel'))+'</li>').join('')+'</ul>':'<p>'+T('Nothing yet. After each mission you can write your own answer.','Nada todavía. Después de cada misión puedes escribir tu propia respuesta.')+'</p>'))
 const f=$('[data-file]');if(f)f.onclick=()=>{const day=t=>new Date(t).toISOString().slice(0,10),text='# '+T('The Fractured Timeline: my work','La línea del tiempo rota: mi trabajo')+'\n\n'+T('Training missions of Codepath with invented data. This is a personal record, not a certificate.','Misiones de práctica de Codepath con datos inventados. Es un registro personal, no un certificado.')+'\n\n'+done.map(l=>'## '+l.n+'. '+tr(l.title)+'\n\n- '+T('Kind','Tipo')+': '+tr(W.modes[l.mode])+(l.kind==='lab'?', '+T('real Linux laboratory','laboratorio Linux real')+' ('+l.data.tools.join(', ')+')':', '+T('board','tablero'))+'\n- '+T('Date','Fecha')+': '+day(s.levels[l.id].d||0)+'\n- '+T('Without the worked solution','Sin la solución explicada')+': '+(R.proven(s,l.id)?T('yes','sí'):'no')+'\n\n'+tr(l.data.why)+(s.notes[l.id]?'\n\n**'+tr(l.data.ask[0])+'**\n\n'+s.notes[l.id]:'')).join('\n\n')+'\n',u=URL.createObjectURL(new Blob([text],{type:'text/markdown'})),a=document.createElement('a');a.href=u;a.download='codepath-2091.md';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}
}

// ---- rules and sources
function method(){
 frame(home()+'<h1>'+T('Rules and sources','Reglas y fuentes')+'</h1><section class="erNote rfScope"><h2>'+T('The promise','La promesa')+'</h2><ul>'+[T('Test only what is yours, or what its owner allowed in writing.','Prueba solo lo tuyo, o lo que su dueño permitió por escrito.'),T('Stay inside the list of what you may touch, even when another door is open.','Quédate dentro de la lista de lo que puedes tocar, aunque otra puerta esté abierta.'),T('Take the least proof that you need, and never real data of people.','Toma la prueba mínima que necesitas, y nunca datos reales de personas.'),T('Report in private, and give time to repair.','Avisa en privado, y da tiempo para reparar.')].map(t=>'<li>'+t+'</li>').join('')+'</ul></section>'+
 '<h2>'+T('Three kinds of practice','Tres tipos de práctica')+'</h2><div class="erTwo"><section class="erNote"><h3>'+icon('machine')+' '+T('Real laboratories','Laboratorios reales')+'</h3><p>'+T('A complete Linux runs inside this tab. The commands and their answers are real. The people, companies and attacks are invented. The machine has no internet, it cannot see your files, and it is erased when you turn it off.','Un Linux completo corre dentro de esta pestaña. Los comandos y sus respuestas son reales. Las personas, las empresas y los ataques son inventados. La máquina no tiene internet, no puede ver tus archivos y se borra cuando la apagas.')+'</p></section><section class="erNote"><h3>'+icon('puzzle')+' '+T('Boards','Tableros')+'</h3><p>'+T('Exercises for judgement: classify, plan, draw. Nothing is running, and the page says so.','Ejercicios de criterio: clasificar, planear, dibujar. No hay nada en marcha, y la página lo dice.')+'</p></section><section class="erNote"><h3>'+icon('link')+' '+T('Outside laboratories','Laboratorios externos')+'</h3><p>'+T('Other sites with their own accounts and rules. Codepath cannot see what you do there, so it gives no points for it.','Otros sitios con sus propias cuentas y reglas. Codepath no puede ver lo que haces allí, así que no da puntos por ello.')+'</p></section></div>'+
 '<h2>'+T('Outside laboratories','Laboratorios externos')+'</h2><ul>'+outside.map(([n,u,t,w])=>'<li>'+out(u,n)+' · '+e(t)+' <small>'+T('Useful for world ','Útil para el mundo ')+w.join(', ')+'</small></li>').join('')+'</ul><h2>'+T('Sources','Fuentes')+'</h2><ul>'+Object.values(sources).map(([n,u,t])=>'<li>'+out(u,n)+' <small>'+e(t)+'</small></li>').join('')+'</ul><p class="erSmall">'+T('The machine uses v86, Alpine Linux and xterm.js, which are free software.','La máquina usa v86, Alpine Linux y xterm.js, que son software libre.')+'</p>')
}
