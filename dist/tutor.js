// The guide. A companion tells their life, shows the place, always knows the next step and answers questions.
// The films are in tutor-tales.js and the answers in tutor-answers.js. Both load only when they are needed.
const mentor=(()=>{
const key=()=>(globalThis.accountPrefix||'')+'codepath-tutor-v1'
const store=()=>globalThis.progressStore||localStorage
// Older records keep their other fields. Nothing here deletes them.
let p,library,talk=[],busy=false,draft='',wide=false
function load(){if(!p){let old;try{old=JSON.parse(store().getItem(key())||'null')}catch{}p=old&&typeof old==='object'?old:{}}return p}
function save(){try{store().setItem(key(),JSON.stringify(p))}catch{}}
const es=()=>preferences.values.language==='es',T=(a,b)=>es()?b:a
const tr=s=>s.split('|')[es()?1:0]??s.split('|')[0]
const visible=()=>typeof page!=='undefined'&&page===10
const voices=[
{
 trait:'Bold experimenter|Experimentadora audaz',
 hello:'Apron on! I’m Ember. I learn by getting flour everywhere.|¡Ponte el delantal! Soy Ember. Yo aprendo llenándolo todo de harina.',
 plan:'Small batch first. We can tweak the recipe as we go.|Primero una tanda pequeña. Ajustamos la receta sobre la marcha.',
 ok:'That worked! Let’s see what made it rise.|¡Funcionó! Veamos qué hizo crecer la masa.',
 retry:'That batch surprised us. Change just one ingredient.|Esa tanda nos sorprendió. Cambia un solo ingrediente.',
 pause:'Two more minutes, as Inés would say. We can let this one rest.|Dos minuticos más, como diría Inés. Dejemos reposar la masa.',
 recall:'What would you change to make the result come out differently?|¿Qué cambiarías para obtener otro resultado?',
 win:'Different oven, same trick. You nailed it!|Otro horno, el mismo truco. ¡Te salió!',
 play:'Floury high five! Sorry about the sleeve.|¡Choca esos cinco! Perdón por la harina en tu manga.',
 trace:'Watch for the first change in the mixture.|Busca el primer cambio en la mezcla.',
 tip:'Run a tiny test. Change one input and predict the difference.|Haz una prueba pequeña. Cambia un dato y predice la diferencia.',
 ask:'Something on your mind? Throw it on the table. No question is too raw.|¿Tienes algo en mente? Ponlo sobre la mesa. Ninguna pregunta está demasiado cruda.',
 found:'I have baked this one before. Here it is.|Esta ya la horneé. Aquí la tienes.',
 lost:'That recipe is not in my book. Let’s look for it outside.|Esa receta no está en mi libro. Busquémosla afuera.',
 back:'The oven is still warm from last time.|El horno sigue tibio desde la última vez.'},
{
 trait:'Steady protector|Protector paciente',
 hello:'I’m Moss. I’ll hold the gate. You set the pace.|Soy Moss. Yo sostengo la puerta. Tú marcas el paso.',
 plan:'Let’s find solid ground for your first step.|Busquemos terreno firme para tu primer paso.',
 ok:'That step held. Here’s what supported it.|Ese paso fue firme. Esto lo sostuvo.',
 retry:'Back to the last step we trust. We’ll build from there.|Volvamos al último paso seguro. Seguimos desde ahí.',
 pause:'Rest a moment. The orchard will still be here.|Descansa un momento. El huerto seguirá aquí.',
 recall:'Which step has to hold for the rest to work?|¿Qué paso debe mantenerse firme para que funcione el resto?',
 win:'You carried that idea all the way to a new problem.|Llevaste esa idea hasta un problema nuevo.',
 play:'Paw bump. Gently. These gauntlets are heavy.|Choque de patitas. Suavecito. Pesan estos guantes.',
 trace:'Check the ground after each step.|Revisa el terreno después de cada paso.',
 tip:'Try the smallest valid case. Check each step before the next.|Prueba el caso válido más pequeño. Revisa cada paso antes de seguir.',
 ask:'Ask whenever you like. I am not going anywhere.|Pregunta cuando quieras. No me voy a ninguna parte.',
 found:'Solid ground here. Step on it.|Aquí hay tierra firme. Pisa con confianza.',
 lost:'I have not walked that ground. We can look for a path together.|No he caminado por ese terreno. Podemos buscar un sendero juntos.',
 back:'You came back. I kept the gate open.|Volviste. Dejé la puerta abierta.'},
{
 trait:'Curious skeptic|Investigadora curiosa',
 hello:'Vesper here. I keep a whole atlas of things I once got wrong.|Soy Vesper. Tengo un atlas entero de cosas en las que me equivoqué.',
 plan:'A working hypothesis. You get to revise it.|Una hipótesis provisional. Tú puedes corregirla.',
 ok:'The evidence fits. Let’s name the rule.|La evidencia encaja. Pongámosle nombre a la regla.',
 retry:'Interesting. One assumption needs a closer look.|Interesante. Hay una suposición que debemos examinar.',
 pause:'A blank page is useful. Write down only what you know for certain.|Una página en blanco sirve. Anota solo lo que sabes con certeza.',
 recall:'What counterexample would disprove the tempting wrong rule?|¿Qué contraejemplo refutaría la regla equivocada que parecía tan convincente?',
 win:'A second observation supports your theory. Into the atlas it goes.|Otra observación respalda tu teoría. Al atlas con ella.',
 play:'A high five! I’ll record this rare celestial event.|¡Choca esos cinco! Registraré este raro fenómeno celeste.',
 trace:'Compare the evidence before and after each line.|Compara la evidencia antes y después de cada línea.',
 tip:'Look for one input that could disprove your prediction.|Busca un dato que pueda refutar tu predicción.',
 ask:'Ask me. I collect good questions, and the strange ones even more.|Pregúntame. Colecciono buenas preguntas, y más aún las raras.',
 found:'It is in the atlas. Look.|Está en el atlas. Mira.',
 lost:'A blank page. I like those. Let’s see what others have written.|Una página en blanco. Me gustan. Veamos qué han escrito otros.',
 back:'I marked the page where we stopped.|Marqué la página donde nos quedamos.'},
{
 trait:'Daring pathfinder|Exploradora intrépida',
 hello:'Nova, courier of Tideglass! I’ve got a map. You pick the destination.|¡Soy Nova, mensajera de Tideglass! Tengo un mapa. Tú eliges el destino.',
 plan:'I marked a route. Check it with me before we sail.|Tracé una ruta. Revísala conmigo antes de zarpar.',
 ok:'Right on course. Here’s the landmark you spotted.|Rumbo correcto. Esta fue la señal que viste.',
 retry:'We took a detour. Find the first turn that led us away.|Nos desviamos. Busca el primer giro que nos alejó.',
 pause:'Let’s dock for a minute and check our bearings.|Atraquemos un minuto para revisar el rumbo.',
 recall:'How would you guide another courier through that last turn?|¿Cómo guiarías a otro mensajero en ese último giro?',
 win:'New route, safe landing! You can take the helm.|¡Ruta nueva y llegada segura! Te cedo el timón.',
 play:'High five, captain! Mind the sail.|¡Choca esos cinco, capitán! Cuidado con la vela.',
 trace:'Follow one parcel from dock to door.|Sigue un paquete desde el muelle hasta la puerta.',
 tip:'Trace one input to its destination. Mark where it changes course.|Sigue un dato hasta su destino. Marca dónde cambia de rumbo.',
 ask:'Where do you want to go? Tell me the place and I will find the route.|¿A dónde quieres ir? Dime el lugar y yo encuentro la ruta.',
 found:'I know this address. Special delivery!|Conozco esta dirección. ¡Entrega especial!',
 lost:'Honest answer: that address is not on my map. I know who to ask.|Respuesta sincera: esa dirección no está en mi mapa. Sé a quién preguntar.',
 back:'Welcome aboard again! The wind is good.|¡Te doy la bienvenida a bordo otra vez! Hay buen viento.'},
{
 trait:'Gentle musician|Músico sensible',
 hello:'I’m Mango. My guitar has a loose string. We can still make music.|Soy Mango. Mi guitarra tiene una cuerda floja. Aun así podemos hacer música.',
 plan:'Let’s try the first few notes together. Tell me how they sound.|Probemos juntos las primeras notas. Dime cómo te suenan.',
 ok:'You caught the rhythm. Here’s the pattern I hear.|Captaste el ritmo. Este es el patrón que escucho.',
 retry:'I hear where the rhythm slipped. Let’s play that part slowly.|Oigo dónde perdimos el ritmo. Toquemos esa parte despacio.',
 pause:'Every song has rests. I’ll keep your place.|Toda canción tiene silencios. Te guardo el lugar.',
 recall:'If you had to teach me this pattern without the code, what would you say?|Si tuvieras que enseñarme este patrón sin el código, ¿qué me dirías?',
 win:'You heard the same melody in a different song.|Reconociste la misma melodía en otra canción.',
 play:'Tap a beat with me. I’ll take the next bar.|Marca el ritmo conmigo. Yo sigo el próximo compás.',
 trace:'Read it slowly, one line per beat.|Lee despacio, una línea por pulso.',
 tip:'Read the lines aloud. Listen for what repeats and what changes.|Lee las líneas en voz alta. Escucha qué se repite y qué cambia.',
 ask:'What are you looking for? Hum it to me, even if it is not in tune.|¿Qué buscas? Tararéamelo, aunque no esté afinado.',
 found:'I know this tune. Listen.|Conozco esta melodía. Escucha.',
 lost:'I don’t know that song yet. Let’s find somebody who does.|Todavía no conozco esa canción. Busquemos a alguien que sí.',
 back:'There you are. I saved your chair.|Ahí estás. Te guardé la silla.'},
{
 trait:'Compassionate mentor|Mentor compasivo',
 hello:'I’m Limón. I saved you a seat by the lamp. You can ask me anything.|Soy Limón. Te guardé un puesto junto a la lámpara. Puedes preguntarme lo que quieras.',
 plan:'Here’s where I’d begin if we were sharing a desk.|Si compartiéramos pupitre, yo empezaría aquí.',
 ok:'You noticed a detail that matters. Let’s put it into words.|Viste un detalle importante. Pongámoslo en palabras.',
 retry:'I’ve made that guess too. Let’s give the confusing part a name.|Yo también pensé eso alguna vez. Pongámosle nombre a lo que nos confundió.',
 pause:'We have time. I’ll hold the lamp while you find your words.|Tenemos tiempo. Sostengo la lámpara mientras encuentras las palabras.',
 recall:'How would you explain this to someone on their very first day?|¿Cómo se lo explicarías a alguien en su primer día?',
 win:'Now you have something you can teach someone else.|Ahora tienes algo que puedes enseñarle a otra persona.',
 play:'Paw to paw. I’m glad you’re here.|Patita con patita. Me alegra que estés aquí.',
 trace:'Pause at each line and say what it does in plain words.|Detente en cada línea y di con palabras sencillas qué hace.',
 tip:'Explain the line as if I’d never seen code before.|Explícame la línea como si nunca hubiera visto código.',
 ask:'I’m here. Ask me with the words you have.|Aquí estoy. Pregúntame con las palabras que tengas.',
 found:'Come closer to the lamp. This one I can explain.|Acércate a la lámpara. Esto te lo puedo explicar.',
 lost:'I don’t know that one, and that is all right. We can look for it together.|Eso no lo sé, y no pasa nada. Podemos buscarlo juntos.',
 back:'I left the lamp on for you.|Te dejé la lámpara encendida.'}
]
function voice(hero,event){return tr(voices[hero][event])}
const cast=['Ember','Moss','Vesper','Nova','Mango','Limón'],files=['ember','moss','vesper','nova','mango','limon']
const roles=['Fox baker|Zorrita panadera','Panda guard|Panda guardián','Owl scholar|Búha erudita','Cat courier|Gata mensajera','Shepherd of MOTIFF|Pastor de MOTIFF','Keeper of the lamp|Guardián de la lámpara']
const lives=['She brought everyone home by trying again.|Trajo a todos a casa intentándolo otra vez.','He stopped a walking mountain, one step at a time.|Detuvo una montaña que caminaba, un paso a la vez.','She read one photograph wrong for years, and learned from it.|Leyó mal una foto durante años, y aprendió de eso.','She broke the moon, told the truth and mended it.|Rompió la luna, dijo la verdad y la arregló.','He looks for whoever is lost, and saves them a chair.|Busca a quien se pierde y le guarda una silla.','He lost everyone, and keeps a lamp lit for the next child.|Perdió a todos, y mantiene una lámpara encendida para el próximo niño.']
const interview=[
 ['Where are you starting from?|¿Desde dónde empiezas?', 'I’ve never written code|Nunca he programado','I can follow an example|Puedo seguir un ejemplo','I build things independently|Construyo proyectos por mi cuenta'],
 ['What would you like to do first?|¿Qué te gustaría hacer primero?', 'Understand how programs work|Entender cómo funcionan los programas','Build an app or a backend|Crear una aplicación o un servicio','Work with data and collections|Trabajar con datos y colecciones','Prevent bugs and understand memory|Evitar errores y entender la memoria'],
 ['Do you have a language in mind?|¿Tienes algún lenguaje en mente?', 'Choose for me|Elige por mí','Kotlin','Java','Rust'],
 ['What usually helps an idea click?|¿Qué suele ayudarte a entender una idea?', 'A story from everyday life|Una historia cotidiana','A diagram I can follow|Un diagrama paso a paso','An example I can change|Un ejemplo que pueda cambiar'],
 ['How much time can you give this?|¿Cuánto tiempo le puedes dar?', '15 minutes, five days a week|15 minutos, cinco días a la semana','30 minutes, five days a week|30 minutos, cinco días a la semana','Two hours on two days|Dos horas, dos días a la semana','An hour, five days a week|Una hora, cinco días a la semana']
]

const hero=()=>ranked.player().hero
const e=s=>esc(tr(String(s)))
const button=(act,text,main,value='')=>'<button class="'+(main?'ttMain':'ttSoft')+'" data-do="'+act+'" data-v="'+esc(value)+'">'+text+'</button>'

// ---------- what comes next ----------
const over=st=>['done','mastered','proven','review'].includes(st)
const road=(id,ev)=>[...curriculum.ancestors(id),id].filter(x=>!over(curriculum.status(curriculum.byId[x],ev)))
// The road to the learner's own goal comes first. Without a goal it is the recommended route.
function step(){
 const ev=roadmap.evidence(),goal=curriculum.byId[load().goal],left=goal?road(goal.id,ev):[]
 const id=left.find(x=>curriculum.status(curriculum.byId[x],ev)!=='locked')||roadmap.current().start,m=curriculum.byId[id]
 const unit=curriculum.units(m).find(u=>!ev(u).passed)
 return {id,m,unit,goal,left,total:goal?curriculum.ancestors(goal.id).length+1:0,begun:curriculum.modules.some(x=>curriculum.units(x).some(u=>ev(u).passed)),name:unit?roadmap.unitName(unit):m.title}
}

// ---------- the life of a companion ----------
async function film(id){
 if(document.querySelector('.tlFilm'))return
 let tales;try{tales=await import('./tutor-tales.js')}catch{return meet(id)}
 load();tales.play(id,{lang:es()?'es':'en',name:cast[id],muted:!!p.mute,known:hero()===id&&!!p.guideChosen,onMute:m=>{p.mute=m;save()},
  done:choice=>{(p.met??={})[id]=1;save();if(choice==='pick')meet(id);else if(choice==='other')gallery();else if(visible())show()}})
}
function meet(id){
 ranked.select(id,true,true);globalThis.saga?.refreshCompanion?.()
 load().guideChosen=true;save()
 if(visible())draw();else go(10)
 if(journey.tour().state==='new')tourGuide.start()
}
function gallery(){
 main.innerHTML='<section id="tt" class="ttGallery" translate="no"><h1>'+T('Who will walk with you?','¿Quién caminará contigo?')+'</h1><p class="ttLead">'+T('Choose a companion to see their life. Nobody is chosen until you say so.','Elige a un compañero para ver su vida. Nadie queda elegido hasta que tú lo digas.')+'</p><div class="ttCast">'+
 cast.map((name,i)=>'<button data-do="film" data-v="'+i+'" style="--scene:url(tale-'+files[i]+'-1.webp)"><img src="pet-'+files[i]+'.webp" alt="" width="768" height="768"><span><b>'+name+'</b><small>'+e(roles[i])+'</small><em>'+e(lives[i])+'</em><i>▶ '+T('See their life','Ver su vida')+'</i></span></button>').join('')+'</div></section>'
 listen()
}

// ---------- home ----------
function alive(box,id){
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 import('./painting.js').then(x=>x.living(files[id])).then(pal=>{
  if(!pal)return
  if(!box.isConnected)return pal.dispose()
  pal.size(Math.round(box.clientWidth),.82);box.replaceChildren(pal.canvas);pal.still()
  if(calm)return
  let last=performance.now(),look=null
  const move=ev=>{const r=box.getBoundingClientRect();look={x:Math.max(-1,Math.min(1,(ev.clientX-r.x-r.width/2)/500)),y:Math.max(-1,Math.min(1,(ev.clientY-r.y-r.height/2)/400))}}
  addEventListener('pointermove',move)
  requestAnimationFrame(function frame(now){
   if(!pal.canvas.isConnected){removeEventListener('pointermove',move);return pal.dispose()}
   if(!document.querySelector('.tlFilm'))pal.draw(Math.min(.05,(now-last)/1000),box.dataset.mood||'rest',0,look)
   last=now;requestAnimationFrame(frame)
  })
 }).catch(()=>{})// The painted portrait stays when the living one cannot run.
}
function mood(what,ms){const box=document.querySelector('.ttPal');if(!box)return;box.dataset.mood=what;if(ms)setTimeout(()=>{if(box.dataset.mood===what)box.dataset.mood='rest'},ms)}
const ideas=()=>[T('What is an API?','¿Qué es una API?'),T('I want to build a web service','Quiero crear un servicio web'),T('How long do I have left?','¿Cuánto me falta?'),T('I am stuck','Me siento atascado')]
function draw(){
 load()
 const id=hero(),n=step(),tour=journey.tour().state,fresh=tour!=='done'
 const line=fresh?voice(id,'hello'):n.begun?voice(id,'back'):voice(id,'plan')
 main.innerHTML='<section id="tt" translate="no" data-guide="'+id+'"><div class="ttStage" style="--scene:url(tale-'+files[id]+'-'+[1,2,1,1,2,2][id]+'.webp)"><div class="ttPal"><img src="pet-'+files[id]+'.webp" alt="'+cast[id]+'" width="768" height="768"></div><div class="ttSay"><p class="ttBubble"><b>'+cast[id]+'</b>'+esc(line)+'</p>'+
 '<div class="ttNext"><small>'+(n.goal?T('Next on the way to: ','Lo que sigue hacia: ')+e(n.goal.title):n.begun?T('You were here','Aquí ibas'):T('Your first step','Tu primer paso'))+'</small><h1>'+e(n.name)+'</h1><p>'+(n.name===n.m.title?'':'<b>'+e(n.m.title)+'.</b> ')+e(n.m.why)+'</p>'+
 (n.goal?'<progress max="'+n.total+'" value="'+(n.total-n.left.length)+'" aria-label="'+T('Progress towards your goal','Progreso hacia tu meta')+'"></progress><p class="ttSmall">'+(n.total-n.left.length)+' / '+n.total+' '+T('modules','módulos')+' · '+button('forget',T('Drop this goal','Dejar esta meta'))+'</p>':'')+
 '<div class="ttRow">'+(fresh?button('tour',tour==='paused'?T('Continue the tour','Seguir la visita')+' →':T('Show me the place','Muéstrame el lugar')+' →',true)+button('go',n.begun?T('Go to my lesson','Ir a mi lección'):T('Go straight to the lesson','Ir directo a la lección')):button('go',n.begun?T('Continue','Continuar')+' →':T('Start','Empezar')+' →',true)+button('road',T('See the whole map','Ver todo el mapa')))+'</div></div></div></div>'+
 '<section class="ttAsk" id="ttAsk"><h2>'+T('Ask me anything, or tell me what you want to achieve','Pregúntame lo que quieras o dime qué quieres lograr')+'</h2><p class="ttSmall">'+esc(voice(id,'ask'))+'</p>'+
 '<div class="ttTalk" aria-live="polite">'+talk.map(turn).join('')+'</div><form><label class="ttHide" for="ttQ">'+T('Your question or goal','Tu pregunta o tu meta')+'</label><input id="ttQ" maxlength="300" autocomplete="off" placeholder="'+T('Type here…','Escribe aquí…')+'" value="'+esc(draft)+'"><button class="ttMain">'+T('Ask','Preguntar')+'</button></form>'+
 (talk.length?'':'<p class="ttIdeas">'+ideas().map(x=>button('ask',esc(x),false,x)).join('')+'</p>')+'</section>'+
 '<nav class="ttMore" aria-label="'+T('More','Más')+'">'+button('film','▶ '+T('Watch the life of ','Ver la vida de ')+cast[id],false,id)+button('others',T('Change companion','Cambiar de compañero'))+(fresh?'':button('tour',T('Repeat the tour','Repetir la visita')))+button('play',T('Play MOTIFF','Jugar MOTIFF'))+'</nav>'+
 '<details class="ttSet"'+(wide?' open':'')+'><summary>'+T('Adjust my route (optional)','Ajustar mi ruta (opcional)')+'</summary><p class="ttSmall">'+T('Change these whenever you like. The route works without them.','Cámbialas cuando quieras. La ruta funciona sin ellas.')+'</p>'+
 interview.map(([q,...list],j)=>'<label>'+e(q)+'<select data-j="'+j+'">'+list.map((x,k)=>'<option value="'+k+'"'+((p.profile||[])[j]===k||!p.profile&&k===[0,0,0,0,1][j]?' selected':'')+'>'+e(x)+'</option>').join('')+'</select></label>').join('')+'</details></section>'
 listen();alive(main.querySelector('.ttPal'),id)
}

// ---------- answers ----------
const kinds={video:'▶ Video|▶ Video',official:'📘 Official documentation|📘 Documentación oficial',article:'📄 Article|📄 Artículo',book:'📚 Book|📚 Libro',course:'🎓 Course|🎓 Curso',opensource:'💻 Open source|💻 Código abierto'}
const link=([kind,title,url])=>/^https:\/\//.test(url)?'<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer"><small>'+e(kinds[kind]||kind)+'</small>'+esc(title)+'</a></li>':''
const links=list=>list.length?'<ul class="ttLinks">'+list.map(link).join('')+'</ul>':''
function about(name){
 const x=library.extras[name],g=library.guides[name]
 return x?{...x,title:name+'|'+x.es,refs:x.ref?[x.ref]:[]}:{title:name,what:g[0],use:g[1],trap:g[2],lang:g[8],code:g[9],guide:true,id:library.home[name],links:roadmapSource.topics.find(t=>t[1]===name)?.[2]||[],refs:curriculum.byId[library.home[name]].topics[name]||[]}
}
const names=near=>near?.length?'<p class="ttNear">'+T('Close to this: ','Cerca de esto: ')+near.map(n=>button('ask',e(library.extras[n]?n+'|'+library.extras[n].es:n),false,n)).join('')+'</p>':''
const finder=q=>button('web','🔎 '+T('Search the web','Buscar en la web'),false,q)
const code=x=>x.code?'<pre tabindex="0"><code>'+esc(x.code)+'</code></pre>':''
function best(list){const pick=k=>list.filter(l=>l[0]===k);return [...pick('official').slice(0,1),...pick('video').slice(0,1),...list.filter(l=>!['official','video'].includes(l[0])).slice(0,1)]}
function doors(x,name){return '<div class="ttRow">'+(x.guide?button('guide',T('Open the full guide','Abrir la guía completa'),true,name):'')+x.refs.slice(0,2).map(r=>button('ref',T('Practise: ','Practicar: ')+e(roadmap.work(r)),false,r)).join('')+finder(name)+'</div>'}
function answer({q,r}){
 const id=hero(),n=()=>step(),say=(event,text='')=>'<p class="ttLine">'+esc(voice(id,event))+'</p>'+text
 if(r.kind==='topic'){const x=about(r.name);return say('found','<h3>'+e(x.title)+'</h3><p>'+e(x.what)+'</p><p>'+e(x.use)+'</p>'+code(x)+'<p class="ttTrap"><b>'+T('Common mistake. ','Error común. ')+'</b>'+e(x.trap)+'</p>'+links(best(x.links))+doors(x,r.name)+names(r.near))}
 if(r.kind==='follow'){
  const x=about(r.name),videos=x.links.filter(l=>l[0]==='video'),tube='<ul class="ttLinks">'+link(['video',T('Look for videos about ','Buscar videos sobre ')+tr(x.title),'https://www.youtube.com/results?search_query='+encodeURIComponent(tr(x.title)+' '+T('programming','programación'))])+'</ul>'
  const head='<h3>'+e(x.title)+'</h3>'
  return head+({example:()=>x.code?code(x)+'<p>'+e(x.use)+'</p>':'<p>'+e(x.use)+'</p>',video:()=>links(videos.slice(0,3))+(videos.length?'':tube),trap:()=>'<p>'+e(x.trap)+'</p>',why:()=>'<p>'+e(x.use)+'</p>',read:()=>links(x.links.slice(0,6)),practise:()=>'<p>'+e(voices[id].tip)+'</p>',
   simple:()=>say('pause','<p>'+T('Forget the definition for a moment. Look at what it does:','Olvida la definición un momento. Mira lo que hace:')+'</p><p>'+e(x.use)+'</p>'+code(x)+(videos.length?links(videos.slice(0,1)):tube))}[r.part]())+doors(x,r.name)
 }
 if(r.kind==='goal'){
  const m=curriculum.byId[r.id],ev=roadmap.evidence(),left=road(r.id,ev),hours=left.reduce((s,x)=>s+curriculum.byId[x].hours,0),mine=p.goal===r.id
  return say('plan','<h3>'+e(m.title)+'</h3>'+(r.note?'<p>'+e(r.note)+'</p>':'')+'<p>'+e(m.why)+'</p>'+
  (left.length?'<p>'+T('From where you are now: ','Desde donde estás ahora: ')+'<b>'+left.length+' '+T(left.length===1?'module':'modules',left.length===1?'módulo':'módulos')+', ≈'+hours+' h.</b></p><ol class="ttRoad">'+left.map(x=>'<li><b>'+e(curriculum.byId[x].title)+'</b> <small>≈'+curriculum.byId[x].hours+' h</small></li>').join('')+'</ol>':'<p>'+T('You already have everything for this. Go and build it.','Ya tienes todo para esto. Ve y constrúyelo.')+'</p>')+
  '<div class="ttRow">'+(mine?button('go',T('Take me to the first step','Llévame al primer paso')+' →',true):button('goal',T('Make this my goal','Hacer de esto mi meta'),true,r.id))+finder(q)+'</div>'+names(r.near))
 }
 if(r.kind==='next'){const x=n();return say('plan','<h3>'+e(x.name)+'</h3><p><b>'+e(x.m.title)+'.</b> '+e(x.m.why)+'</p><div class="ttRow">'+button('go',T('Take me there','Llévame')+' →',true)+'</div>')}
 if(r.kind==='progress'){
  const c=roadmap.current(),x=n(),ev=roadmap.evidence(),done=c.required.filter(k=>over(curriculum.status(curriculum.byId[k],ev))).length
  return say('ok','<p>'+T('You have finished ','Has terminado ')+'<b>'+done+' / '+c.required.length+'</b> '+T('modules of the whole road.','módulos de todo el camino.')+' '+T('About ','Quedan unas ')+c.hours+T(' hours are left. At your pace that is ',' horas. A tu ritmo son ')+(c.weeks>8?Math.round(c.weeks/4.3)+T(' months.',' meses.'):c.weeks+T(' weeks.',' semanas.'))+'</p>'+
  (x.goal?'<p>'+T('For your goal, ','Para tu meta, ')+e(x.goal.title)+T(', you need ',', te faltan ')+'<b>'+x.left.length+'</b> '+T('more modules.','módulos.')+'</p>':'')+'<p class="ttSmall">'+T('Your progress is saved as you work. Hours are an estimate.','Tu progreso se guarda mientras trabajas. Las horas son una estimación.')+'</p><div class="ttRow">'+button('go',T('Continue','Continuar')+' →',true)+button('road',T('See the whole map','Ver todo el mapa'))+'</div>')
 }
 if(r.kind==='tour')return say('hello','<p>'+T('Here you have a map from zero to backend engineer, short lessons, an editor, a practice terminal, labs, your books and MOTIFF, the coding game. I can walk you through them in about two minutes.','Aquí tienes un mapa desde cero hasta ingeniería backend, lecciones cortas, un editor, una terminal de práctica, laboratorios, tus libros y MOTIFF, el juego de programación. Puedo mostrártelos en unos dos minutos.')+'</p><div class="ttRow">'+button('tour',T('Show me','Muéstrame')+' →',true)+'</div>')
 if(r.kind==='story')return '<h3>'+cast[id]+'</h3><p>'+e(roles[id])+'. '+e(lives[id])+'</p><div class="ttRow">'+button('film','▶ '+T('Watch my life','Ver mi vida'),true,id)+'</div>'
 if(r.kind==='stuck')return say('pause','<p>'+T('It happens to everybody who learns this. You lose nothing by stopping. Pick what you need now:','Le pasa a toda persona que aprende esto. No pierdes nada por parar. Elige lo que necesitas ahora:')+'</p><ul><li>'+T('Write me the word or the message that confused you, and I will explain it.','Escríbeme la palabra o el mensaje que te confundió y te lo explico.')+'</li><li>'+T('Go back to the lesson. It starts from what you had finished.','Vuelve a la lección. Empieza desde lo que ya terminaste.')+'</li><li>'+T('Rest today. I will remember where you were.','Descansa hoy. Yo recuerdo dónde ibas.')+'</li></ul><div class="ttRow">'+button('go',T('Back to my lesson','Volver a mi lección'),true)+button('play',T('Play for a while','Jugar un rato'))+'</div>')
 if(r.kind==='site'){const [,text,to,label]=library.site[r.at];return '<p>'+e(text)+'</p>'+(to?'<div class="ttRow">'+button('page',e(label),true,to)+'</div>':'')}
 if(r.kind==='hello')return say('hello')
 if(r.kind==='thanks')return say('play')
 return say('lost',(r.near?.length?names(r.near):'')+'<div class="ttRow">'+finder(q)+'</div>')
}
const webbed=w=>w?'<div class="ttWeb"><p><b>'+T('From the web','De la web')+'</b></p>'+(w.wait?'<p role="status">'+T('Searching…','Buscando…')+'</p>':(w.failed?'<p>'+T('Wikipedia and Stack Overflow did not answer. These searches open in a new tab.','Wikipedia y Stack Overflow no respondieron. Estas búsquedas se abren en otra pestaña.')+'</p>':w.found.length?'':'<p>'+T('Nothing exact there. Try these searches.','Nada exacto por ahí. Prueba estas búsquedas.')+'</p>')+
 '<ul class="ttLinks">'+[...w.found.map(([t,u,where])=>[where,t,u]),...w.more.map(([where,u])=>[where,w.q,u])].map(link).join('')+'</ul><p class="ttSmall">'+T('Your question was sent to Wikipedia and Stack Overflow. Other people wrote these pages, so check what they say.','Tu pregunta se envió a Wikipedia y Stack Overflow. Otras personas escribieron estas páginas, así que comprueba lo que dicen.')+'</p>')+'</div>':''
const turn=(x,i)=>'<article class="ttTurn" data-i="'+i+'"><p class="ttYou"><span class="ttHide">'+T('You asked: ','Preguntaste: ')+'</span>'+esc(x.q)+'</p><div class="ttReply"><img src="pet-'+files[hero()]+'.webp" alt="'+cast[hero()]+'" width="52" height="52"><div>'+(x.r?answer(x)+webbed(x.web):x.error?'<p role="alert">'+T('My library did not load. Check your connection and ask again.','Mi biblioteca no cargó. Revisa tu conexión y pregunta otra vez.')+'</p>':'<p role="status">…</p>')+'</div></div></article>'
async function books(){
 if(library)return library
 const [a,g]=await Promise.all([import('./tutor-answers.js'),import('./guides-data.js')])
 const topics=curriculum.modules.flatMap(m=>Object.keys(m.topics).map(t=>[t,m.id])).filter((x,i,l)=>l.findIndex(y=>y[0]===x[0])===i)
 return library={...a,guides:g.default,home:Object.fromEntries(topics),engine:a.engine({topics,guides:g.default,modules:curriculum.modules})}
}
function redraw(i,focus){
 const box=main.querySelector('.ttTalk');if(!box||!visible())return
 box.innerHTML=talk.map(turn).join('');main.querySelector('.ttIdeas')?.remove()
 const last=box.querySelector('[data-i="'+i+'"]');if(focus&&last)last.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
async function ask(q){
 q=q.trim().slice(0,300);if(!q||busy)return
 busy=true;mood('think')
 const turnNow={q};talk=[...talk.slice(-5),turnNow];redraw(talk.length-1,true)
 try{
  const lib=await books(),before=talk.slice(0,-1).reverse().find(x=>x.r?.name)
  turnNow.r=lib.engine.reply(q,before?.r.name||null);if(turnNow.r.kind==='empty')turnNow.r={kind:'unknown'}
 }catch{turnNow.error=true}
 busy=false;mood(turnNow.error||turnNow.r.kind==='unknown'?'rest':'happy',1500);redraw(talk.length-1,true)
}
async function search(q,i){
 const x=talk[i];if(!x||x.web?.wait)return
 x.web={wait:true};redraw(i)
 const lib=await books(),more=lib.elsewhere(q)
 try{x.web={q,more,...await lib.web(q,es()?'es':'en')}}catch{x.web={q,more,found:[],failed:true}}
 redraw(i)
}
function listen(){
 const root=main.querySelector('#tt')
 root.onclick=ev=>{
  const b=ev.target.closest('[data-do]');if(!b)return
  const v=b.dataset.v,act={
   film:()=>film(+v),others:gallery,tour:()=>tourGuide.start(),road:()=>go(11),play:()=>go(12),page:()=>go(+v),
   go:()=>roadmap.openModule(step().id),guide:()=>guides.show(v),ref:()=>roadmap.openRef(v),ask:()=>ask(v),
   goal:()=>{p.goal=v;save();draw();document.querySelector('.ttNext').scrollIntoView({block:'center'});mood('happy',1500)},
   forget:()=>{delete p.goal;save();draw()},web:()=>search(v,+b.closest('.ttTurn').dataset.i)}[b.dataset.do]
  act?.()
 }
 const form=root.querySelector('form');if(!form)return
 const box=form.querySelector('input')
 box.oninput=()=>{draft=box.value}
 form.onsubmit=ev=>{ev.preventDefault();const q=box.value;if(busy)return;box.value=draft='';ask(q)}
 root.querySelector('details').ontoggle=ev=>{wide=ev.target.open}
 root.querySelector('details').onchange=ev=>{p.profile=[...root.querySelectorAll('details select')].map(s=>+s.value);save();const at=ev.target.dataset.j,y=scrollY;draw();scrollTo(0,y);main.querySelector('[data-j="'+at+'"]').focus({preventScroll:true})}
}
function show(){load();if(hero()==null||!p.guideChosen)gallery();else draw()}
function adjust(){wide=true;go(10);main.querySelector('.ttSet')?.scrollIntoView({block:'center'})}
return {show,adjust,voice,profile:()=>load().profile,step,film,cast}
})()
globalThis.mentor=mentor
