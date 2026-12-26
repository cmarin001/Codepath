// The learner's map. It reads evidence from every existing lab, explains the route and never writes to their records.
const roadmap=(()=>{
const T=(en,es)=>preferences.values.language==='es'?es:en
const e=s=>esc(journey.tr(s))
const read=k=>{try{return JSON.parse((globalThis.progressStore||localStorage).getItem((globalThis.accountPrefix||'')+k)||'{}')||{}}catch{return {}}}
function evidence(){
 const missions=read('codepath-design-v1'),terminal=read('codepath-terminal-1'),now=Date.now()
 const unit=u=>{
  const [kind,id]=u.split(':')
  if(kind==='n')return journey.evidence(id)
  if(kind==='g')return guides.evidence(u.slice(2))
  if(kind==='v')return visuals.evidence(id)
  if(kind==='l'){const l=lessons[id];return {passed:done(l),recalled:master(l),due:due(l),weak:weak(l)}}
  if(kind==='m'){const r=missions[id]||{};return {passed:r.level>0,recalled:r.level>1,due:r.level>0&&r.due<=now}}
  const r=terminal[id];return {passed:!!r,recalled:r?.streak>1,due:r?.next<=now}
 }
 return Object.assign(unit,{proven:journey.proven,challenges:m=>course.count(m)})
}
const mark=st=>st==="locked"?icon("lock",14):states[st][1]
const states={open:['Available|Disponible','●'],started:['In progress|En curso','◐'],done:['Passed, recall pending|Superado, falta recordar','✓'],mastered:['Mastered|Dominado','★'],proven:['Shown by assessment|Demostrado en prueba','✓'],review:['Review now|Repasar ahora','↻'],locked:['Locked|Bloqueado','']}
const kinds={lesson:'Full lessons|Lecciones completas',exercise:'Lessons and exercises|Lecciones y ejercicios',lab:'Labs|Laboratorios',guide:'Guides with a question|Guías con pregunta'}
const build=['a program you can explain line by line|un programa que puedas explicar línea por línea','an HTTP service with a database, tests and safe retries|un servicio HTTP con base de datos, pruebas y reintentos seguros','reports that stay fast when the data grows|informes que siguen rápidos cuando crecen los datos','code that stays correct when many things happen at once|código que sigue correcto cuando pasan muchas cosas a la vez']
const topicOf=new Map(roadmapSource.topics.map(t=>[t[1],t])),roads=Object.fromEntries(roadmapSource.roads.map(([key,slug,title,updated])=>[key,{slug,title,updated}]))
const onRoad=(m,key)=>Object.keys(m.topics).some(t=>topicOf.get(t)[3].includes(key))
let chosen,all=false,road='',found,exam

function unitName(u){
 const [kind,id]=u.split(':')
 return kind==='g'?u.slice(2):kind==='v'?visuals.byId[id].title:kind==='n'?journey.byId[id].title:kind==='l'?lessons[id].title+'|'+localeText(lessons[id].title,'es'):kind==='m'?missions[id].title+'|'+localeText(missions[id].title,'es'):terminalLab.lessons[id].name+'|'+localeText(terminalLab.lessons[id].name,'es')
}
const labels={g:'Guide|Guía',v:'Visual lesson|Lección visual',n:'Lesson|Lección',l:'Lesson|Lección',m:'Architecture|Arquitectura',t:'Terminal|Terminal'}
function openUnit(u){
 const [kind,id]=u.split(':')
 if(kind==='g')return guides.show(u.slice(2))
 if(kind==='v')return visuals.show(id)
 if(kind==='n')return journey.show(id)
 if(kind==='l'){go(0);return practice(+id)}
 if(kind==='m')return go(12,'#era-founder-'+(+id+1))
 if(kind==='t'){go(6);const s=document.querySelector('#tselect');s.value=id;return s.dispatchEvent(new Event('change'))}
 const [m,t]=id.split('.');course.open(+m,+t)
}
// The first unfinished step inside a module, or its challenges once the lessons are done.
function openModule(id){
 const m=curriculum.byId[id],ev=evidence(),list=curriculum.units(m),unit=list.find(u=>!ev(u).passed)||list.find(u=>ev(u).due||ev(u).weak)
 if(unit)return openUnit(unit)
 if(m.course!=null)return course.list(m.course)
 if(m.labs?.includes('messages'))return go(12,'#era-messages')
 if(list.length)return openUnit(list[0])
 chosen=id;show()
}
function plan(){const p=mentor.profile()||[0,0,0,0,0];return {p,ev:evidence()}}
const current=()=>{const {p,ev}=plan();return curriculum.route(p,ev)}
function begin(){openModule(current().start)}

const work=x=>x==='w'?'Workflow lab|Laboratorio de flujos':x==='k'?'Message lab|Laboratorio de mensajes':x.startsWith('c:')?(()=>{const [a,b]=x.slice(2).split('.');const t=course.catalog[a][b].topic.name;return t+'|'+localeText(t,'es')})():unitName(x)
function openRef(x){if(x==='w')return go(12,'#era-flow');if(x==='k')return go(12,'#era-messages');return openUnit(x)}
function detail(m,ev){
 const units=curriculum.units(m),missing=curriculum.missing(m,ev),topics=Object.entries(m.topics),after=curriculum.modules.filter(x=>x.needs.includes(m.id))
 return '<div class="rmDetail" id="rmDetail"><h3 tabindex="-1">'+e(m.title)+'</h3><p>'+e(m.why)+'</p>'+
 (missing.length?'<p><b>'+T('First you need: ','Antes necesitas: ')+'</b>'+missing.map(id=>'<button class="outline" data-pick="'+id+'">'+e(curriculum.byId[id].title)+'</button>').join(' ')+'</p>':'')+
 (after.length?'<p><b>'+T('This opens: ','Esto abre: ')+'</b>'+after.map(x=>e(x.title)).join(' · ')+'</p>':'')+
 (units.length&&!curriculum.guided(m)?'<ul class="rmUnits">'+units.map(u=>{const r=ev(u);return '<li><button data-unit="'+u+'" '+(missing.length?'disabled':'')+'><span>'+(r.due||r.weak?'↻':r.recalled?'★':r.passed?'✓':'○')+'</span>'+e(unitName(u))+' <small>'+e(labels[u[0]])+'</small></button></li>'}).join('')+'</ul>':'')+
 (m.course!=null?'<p><button class="outline" data-course="'+m.course+'" '+(missing.length?'disabled':'')+'>'+T('100 coding challenges','100 retos de código')+' · '+ev.challenges(m.course)+'/100</button></p>':'')+
 (topics.length?'<details open><summary>'+T('Topics','Temas')+' ('+topics.length+')</summary><ul class="rmTopics">'+topics.map(([name,refs])=>'<li data-topic="'+esc(name)+'"'+(name===found?' class="found"':'')+'><b>'+esc(name)+'</b> '+[...topicOf.get(name)[3]].map(k=>'<span class="rmRoad">'+esc(roads[k].title)+'</span>').join(' ')+' '+guideButton(name)+' '+(refs.length?refs.map(x=>'<button class="rmRef" data-ref="'+x+'" '+(missing.length&&x[0]!=='v'?'disabled':'')+'>'+e(work(x))+'</button>').join(' '):'')+coreConcepts.play(name).slice(0,3).map(x=>'<button class="rmRef" data-play="'+x+'">'+icon('play',18)+' '+e(coreConcepts.label(x))+'</button>').join(' ')+topicLinks(name)+'</li>').join('')+'</ul></details>':'')+
 (m.src.length?'<details><summary>'+T('Reference documentation','Documentación de referencia')+'</summary>'+journey.links(m.src)+'</details>':'')+
 '<p class="rmAct">'+(curriculum.guided(m)?'<span>'+T('This module has guides, not a full lesson. Answering them shows understanding, so it counts as read and never as mastered.','Este módulo tiene guías, no una lección completa. Responderlas muestra comprensión: cuenta como leído, nunca como dominado.')+'</span> ':'')+(missing.length?'':'<button class="primary" data-start="'+m.id+'">'+T('Open','Abrir')+' →</button>')+
 (curriculum.canProve(m)&&!curriculum.cleared(m,ev)?' <button class="outline" data-prove="'+m.id+'">'+T('Show that I know this','Demostrar que ya lo sé')+'</button>':'')+'</p></div>'
}
const guideButton=name=>{const g=guides.evidence(name);return '<button class="rmRef" data-guide="'+esc(name)+'"><span aria-hidden="true">'+(g.due||g.weak?'↻':g.passed?'✓':icon('book',18))+'</span> '+(g.due||g.weak?T('Review the guide','Repasar la guía'):g.passed?T('Guide answered','Guía respondida'):T('Read the guide','Leer la guía'))+'</button>'}
const topicLinks=name=>{const l=topicOf.get(name)[2];return l.length?'<small>'+l.map(([k,t,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" hreflang="en">'+esc(t)+'</a>').join(' · ')+'</small>':''}

function show(){
 if(exam)return drawExam()
 journey.halt()
 const {p,ev}=plan(),r=curriculum.route(p,ev),start=curriculum.byId[r.start],required=new Set(r.required),h=ranked.player().hero??5
 const status=Object.fromEntries(curriculum.modules.map(m=>[m.id,curriculum.status(m,ev)])),mine=curriculum.modules.filter(m=>required.has(m.id))
 const mastered=mine.filter(m=>status[m.id]==='mastered').length,cleared=mine.filter(m=>['done','proven','mastered'].includes(status[m.id])).length,review=mine.filter(m=>status[m.id]==='review').length
 const begun=curriculum.modules.some(m=>curriculum.units(m).some(u=>ev(u).passed))||Object.keys(journey.load().lessons).length>0
 const chosenM=curriculum.byId[chosen],rel=chosenM?{need:new Set(chosenM.needs),next:new Set(curriculum.modules.filter(m=>m.needs.includes(chosen)).map(m=>m.id))}:null
 const tour=journey.tour()
 main.innerHTML='<section id="rm" translate="no"><div class="rmIntro"><div class="rmGuide">'+saga.portrait(h)+'<p>'+esc(mentor.voice(h,'plan'))+'</p></div><div class="rmWhy"><h1>'+T('Your road from zero to backend engineer','Tu camino de cero a ingeniería backend')+'</h1>'+archive.invite()+
 '<p><b>'+T('We start at: ','Empezamos en: ')+e(start.title)+'.</b> '+(r.prove.length&&p[0]>0?T('You told me you have programmed before. You can skip ahead by showing it, never by guessing.','Me dijiste que ya has programado. Puedes avanzar demostrándolo, nunca adivinando.'):e(start.why))+'</p>'+
 '<p>'+T('Each stage uses the one before it. First you reason without code, then you program, then you connect data, networks and other services. In every lesson you predict, practise, repair a fault and use the idea somewhere new. At the end you can build ','Cada etapa usa la anterior. Primero razonas sin código, luego programas, y después conectas datos, redes y otros servicios. En cada lección predices, practicas, reparas un fallo y usas la idea en otro lugar. Al final puedes construir ')+e(build[p[1]]||build[0])+'.</p>'+
 '<p class="rmCta" id="rmCta"><button class="primary" id="rmBegin">'+(begun?T('Continue your journey','Continúa tu viaje'):T('Begin your journey','Comienza tu viaje'))+' →</button>'+
 (r.prove.length?'<button class="outline" id="rmProve">'+T('Show what I already know','Demostrar lo que ya sé')+'</button>':'')+
 '<button class="outline" id="rmTour">'+(tour.state==='paused'?T('Resume the tour','Seguir la visita'):tour.state==='new'?T('Take the tour','Ver la visita guiada'):T('Replay the tour','Repetir la visita'))+'</button><button class="outline" id="rmAdjust">'+T('Change my route or companion','Cambiar mi ruta o compañero')+'</button></p></div></div>'+
 '<dl class="rmTotals"><div><dt>'+T('Passed or shown','Superados o demostrados')+'</dt><dd>'+cleared+' / '+mine.length+'</dd></div><div><dt>'+T('Mastered','Dominados')+'</dt><dd>'+mastered+'</dd></div><div><dt>'+T('To review','Por repasar')+'</dt><dd>'+review+'</dd></div><div><dt>'+T('Work left (estimate)','Trabajo restante (estimado)')+'</dt><dd>'+r.hours+' h</dd></div><div><dt>'+T('At your pace','A tu ritmo')+'</dt><dd>'+r.sessions+' × '+Math.round(r.minutes/r.sessions)+' min · '+(r.weeks>8?'≈ '+Math.round(r.weeks/4.3)+' '+T('months','meses'):r.weeks+' '+T('weeks','semanas'))+'</dd></div></dl>'+
 visuals.strip()+'<div class="rmBar"><div class="rmLegend">'+Object.entries(states).map(([k,[t]])=>'<span>'+mark(k)+' '+e(t)+'</span>').join('')+'</div><label><input type="checkbox" id="rmAll" '+(all?'checked':'')+'> '+T('Show optional modules','Mostrar módulos opcionales')+'</label></div>'+
 '<div class="rmBar"><label>'+T('Roadmap','Ruta')+' <select id="rmRoad"><option value="">'+T('All together','Todas juntas')+' ('+topicOf.size+')</option>'+Object.entries(roads).map(([k,x])=>'<option value="'+k+'" '+(road===k?'selected':'')+'>'+esc(x.title)+' ('+roadmapSource.topics.filter(t=>t[3].includes(k)).length+')</option>').join('')+'</select></label><label>'+T('Find a topic','Buscar un tema')+' <input id="rmFind" type="search" list="rmNames" autocomplete="off" placeholder="CQRS, JUnit, TCP…"></label><datalist id="rmNames">'+[...topicOf.keys()].sort().map(t=>'<option value="'+esc(t)+'"></option>').join('')+'</datalist></div>'+
 '<div class="rmStages"><svg class="rmLines" aria-hidden="true"></svg>'+curriculum.stages.map((name,s)=>{
  const list=curriculum.modules.filter(m=>m.stage===s&&(m.id===chosen||!road||onRoad(m,road))&&(all||road||required.has(m.id)||m.id===chosen||['started','done','review','mastered'].includes(status[m.id])))
  if(road&&!list.length)return ''
  return '<section class="rmStage"><h2><span>'+s+'</span>'+e(name)+'</h2>'+(list.length?'<div class="rmCards">'+list.map(m=>{const st=status[m.id],q=curriculum.progress(m,ev),k=curriculum.kind(m)
   return '<button class="rmCard '+st+(chosen===m.id?' chosen':'')+(rel?.need.has(m.id)?' need':rel?.next.has(m.id)?' next':'')+'" data-pick="'+m.id+'" aria-expanded="'+(chosen===m.id)+'"><span class="rmState"><i aria-hidden="true">'+mark(st)+'</i>'+e(states[st][0])+'</span><b>'+e(m.title)+'</b><small>'+e(kinds[k])+' · ≈'+m.hours+' h'+(required.has(m.id)?'':' · '+T('optional','opcional'))+'</small>'+(m.id===r.start?'<em>'+T('Recommended now','Recomendado ahora')+'</em>':'')+(q.total?'<progress max="100" value="'+q.percent+'" aria-label="'+T('Progress','Progreso')+'">'+q.percent+'%</progress>':'')+'</button>'}).join('')+'</div>'+(list.some(m=>m.id===chosen)?detail(chosenM,ev):''):'<p class="rmNone">'+T('Only optional modules here.','Aquí solo hay módulos opcionales.')+'</p>')+'</section>'}).join('')+'</div>'+
 '<p class="jySmall">'+T('Topics combine these maps: ','Los temas combinan estos mapas: ')+Object.values(roads).filter(x=>x.slug).map(x=>'<a href="https://roadmap.sh/'+x.slug+'" target="_blank" rel="noopener noreferrer">roadmap.sh/'+x.slug+'</a> ('+x.updated+')').join(' · ')+'. '+T('Hours are our own estimate.','Las horas son una estimación nuestra.')+'</p></section>'
 const root=main.querySelector('#rm')
 root.onclick=ev2=>{
  const b=ev2.target.closest('button');if(!b)return
  const n=b.dataset
  if(b.id==='rmBegin')return begin()
  if(b.id==='rmProve')return prove(r.prove)
  if(b.id==='rmTour')return tourGuide.start()
  if(b.id==='rmAdjust'){mentor.adjust();return}
  if(n.pick){const y=scrollY,far=!b.classList.contains('rmCard');found=null;chosen=chosen===n.pick&&!far?null:n.pick;show();scrollTo(0,y);const box=document.querySelector('#rmDetail');if(box){box.scrollIntoView({block:'nearest'});box.querySelector('h3').focus({preventScroll:true})}else document.querySelector('[data-pick="'+n.pick+'"]')?.focus({preventScroll:true});return}
  if(n.guide)return guides.show(n.guide)
  if(n.see)return visuals.show(n.see)
  if(n.play)return go(12,'#'+n.play)
  if(n.start)return openModule(n.start)
  if(n.prove)return prove([n.prove])
  if(n.unit)return openUnit(n.unit)
  if(n.course)return course.list(+n.course)
  if(n.ref)return openRef(n.ref)
 }
 root.querySelector('#rmAll').onchange=x=>{all=x.target.checked;show();document.querySelector('#rmAll').focus()}
 root.querySelector('#rmRoad').onchange=x=>{road=x.target.value;chosen=found=null;show();document.querySelector('#rmRoad').focus()}
 root.querySelector('#rmFind').oninput=x=>{
  const typed=x.target.value.trim().toLowerCase(),name=[...topicOf.keys()].find(t=>t.toLowerCase()===typed);if(!name)return
  found=name;chosen=curriculum.modules.find(m=>m.topics[name]).id;show()
  const row=document.querySelector('.rmTopics .found');row.tabIndex=-1;row.focus({preventScroll:true});// Chrome scrolls back to the text box right after typing, so move once it has finished.
  setTimeout(()=>row.scrollIntoView({block:'center',behavior:'instant'}))
 }
 if(chosen)lines()
}
function lines(){
 const svg=document.querySelector('.rmLines');if(!svg)return
 const box=svg.parentElement.getBoundingClientRect(),at=id=>{const c=document.querySelector('.rmCard[data-pick="'+id+'"]')?.getBoundingClientRect();return c&&{x:c.left-box.left+c.width/2,t:c.top-box.top,b:c.bottom-box.top}}
 const me=at(chosen),m=curriculum.byId[chosen];if(!me)return
 const path=(a,b,k)=>a&&b?'<path class="'+k+'" d="M'+a.x+' '+a.b+'C'+a.x+' '+(a.b+40)+' '+b.x+' '+(b.t-40)+' '+b.x+' '+b.t+'"/>':''
 svg.innerHTML=m.needs.map(id=>path(at(id),me,'need')).join('')+curriculum.modules.filter(x=>x.needs.includes(chosen)).map(x=>path(me,at(x.id),'next')).join('')
}

// ---------- showing what you already know ----------
function questions(id){
 const m=curriculum.byId[id],out=[]
 for(const u of m.lessons){const l=journey.byId[u];out.push({c:{...l.transfer[1],hints:null},id:u})}
 for(const i of m.core.slice(0,4)){const l=lessons[i],b=x=>x+'|'+localeText(x,'es');out.push({c:{k:'pick',q:b(l.q),opts:[[b(l.right),b(l.hint)],[b(l.a),b(l.hint)],[b(l.c),b(l.hint)]]},id:'core'+i})}
 // Challenge starters print a wrong answer on purpose, so a pass means the learner wrote the missing part.
 if(m.course!=null){const x=course.catalog[m.course][43];out.push({c:{k:'code',q:x.title.split(' · ')[0]+': '+T('finish the program so that every case passes.','completa el programa para que pasen todos los casos.')+' '+localeText(x.topic.task),starter:course.code(x),cases:course.fixtures(x)},id:'code'+m.course,code:true})}
 return out
}
function prove(ids){exam={ids,at:0,q:0,list:questions(ids[0]),marks:[],code:[],tries:0};page=11;history.replaceState(null,'',location.pathname+location.search+'#roadmap');drawExam();scrollTo(0,0)}
function drawExam(){
 const x=exam,m=curriculum.byId[x.ids[x.at]],h=ranked.player().hero??5
 journey.halt()
 const head='<section id="jy" class="rmExam" translate="no"><nav class="jyTop"><button class="outline" data-x="stop">← '+T('Stop and go to the map','Parar e ir al mapa')+'</button><span>'+T('Module ','Módulo ')+(x.at+1)+' / '+x.ids.length+'</span></nav><h1>'+T('Show what you know: ','Demuestra lo que sabes: ')+e(m.title)+'</h1><div class="jyBody"><aside class="jyGuide">'+saga.portrait(h)+'<p>'+esc(mentor.voice(h,'recall'))+'</p></aside><article id="jyStage">'
 if(x.over){
  const next=curriculum.byId[x.ids[x.at+1]]
  main.innerHTML=head+'<h2>'+(x.over==='yes'?'✓ '+T('Shown','Demostrado'):T('Start here','Empieza aquí'))+'</h2><p>'+x.marks.filter(Boolean).length+' / '+x.marks.length+' '+T('questions','preguntas')+(x.code.length?' · '+(x.code[0]?T('program passed','programa correcto'):T('program not finished','programa sin terminar')):'')+'. '+(x.over==='yes'?T('This module counts as shown, not as mastered. Mastery still needs lessons and recall.','Este módulo cuenta como demostrado, no como dominado. El dominio aún necesita lecciones y recuerdo.'):T('That is not a failure. It tells us exactly where your road begins.','Esto no es un fracaso. Nos dice exactamente dónde empieza tu camino.'))+'</p><div class="jyFoot">'+(x.over==='yes'&&next?'<button class="primary" data-x="next">'+T('Next: ','Siguiente: ')+e(next.title)+' →</button>':'')+(x.over==='no'?'<button class="primary" data-x="learn">'+T('Begin this module','Empezar este módulo')+' →</button>':'')+'<button class="outline" data-x="stop">'+T('See my map','Ver mi mapa')+'</button></div></article></div></section>'
 }else{
  const q=x.list[x.q]
  main.innerHTML=head+'<p>'+T('Question ','Pregunta ')+(x.q+1)+' / '+x.list.length+'. '+(q.code?T('You have three tries.','Tienes tres intentos.'):T('One try each. No hints here.','Un intento por pregunta. Aquí no hay pistas.'))+'</p><div class="jyCheck"></div><div class="jyFoot"></div></article></div></section>'
  const mark=ok=>{(q.code?x.code:x.marks).push(ok);main.querySelector('.jyFoot').innerHTML='<button class="primary" data-x="go">'+T('Continue','Continuar')+' →</button>'
   main.querySelector('.jyCheck').querySelectorAll('.jyOpts button,[data-check],[data-up],[data-down],[data-put],[data-card],[data-row]').forEach(b=>b.disabled=true)
   main.querySelector('[data-x=go]').focus()}
  journey.check(main.querySelector('.jyCheck'),q.c,'exam-'+q.id,null,(s,ok)=>{if(ok==null||q.code&&!ok&&s.tries<3)return;setTimeout(()=>mark(ok))})
 }
 main.querySelector('#jy').onclick=ev=>{
  const a=ev.target.closest('[data-x]')?.dataset.x;if(!a)return
  if(a==='stop'){exam=null;return show()}
  if(a==='learn'){const id=x.ids[x.at];exam=null;return openModule(id)}
  if(a==='next'){Object.assign(x,{at:x.at+1,q:0,marks:[],code:[],over:null});x.list=questions(x.ids[x.at]);return drawExam()}
  if(++x.q>=x.list.length){
   const ok=curriculum.provenBy(x.marks,x.code);x.over=ok?'yes':'no'
   if(ok)journey.prove(x.ids[x.at],{t:Date.now(),right:x.marks.filter(Boolean).length,of:x.marks.length,code:x.code.length>0})
  }
  drawExam()
 }
}
function hash(){
 const h=location.hash
 if(h.startsWith('#lesson-')&&journey.byId[h.slice(8)]){journey.show(h.slice(8));return true}
 if(h.startsWith('#topic-')){let name;try{name=decodeURIComponent(h.slice(7))}catch{}if(topicOf.has(name)){guides.show(name);return true}}
 if(h.startsWith('#see-')&&visuals.byId[h.slice(5)]){visuals.show(h.slice(5));return true}
 if(h==='#roadmap'){go(11);return true}
}
addEventListener?.('resize',()=>{if(page===11&&chosen&&!exam&&!journey.active())lines()})
const preview=profile=>curriculum.byId[curriculum.route(profile,evidence()).start]
return {preview,openUnit,unitName,show:()=>{journey.close();guides.close();visuals.close();show()},lang:()=>{if(page!==11)return;visuals.active()?visuals.lang():guides.active()?guides.lang():journey.active()?journey.lang():show()},leave:()=>{exam=null;journey.halt();journey.close();guides.close();visuals.close()},hash,begin,current,evidence,prove,questions,openModule,openRef,work,reveal:name=>{chosen=curriculum.modules.find(m=>m.topics[name]).id;found=name;go(11);const row=document.querySelector('.rmTopics .found');row.tabIndex=-1;row.focus({preventScroll:true});row.scrollIntoView({block:'center'})}}
})()
globalThis.roadmap=roadmap
