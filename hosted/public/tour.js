// A guided visit with Driver.js. The place is saved, so it can pause, resume and replay.
const tourGuide=(()=>{
const T=(en,es)=>preferences.values.language==='es'?es:en
// On small screens the settings live inside the menu, so the tour points at its button.
const small=()=>matchMedia('(max-width:960px)').matches
const stops=()=>[
 [10,'#ttAsk',T('Ask me anything','Pregúntame lo que quieras'),T('This is my corner. Write a question, or what you want to achieve, and I will bring an explanation, a path and good sources. I will not test you here.','Este es mi rincón. Escribe una pregunta o lo que quieres lograr, y te traigo una explicación, un camino y buenas fuentes. Aquí no te haré exámenes.')],
 [11,'.rmStages .rmStage',T('Your map','Tu mapa'),T('Sixteen stages, from thinking without code to running real systems. A lock means something else comes first, and the card tells you what.','Dieciséis etapas, desde pensar sin código hasta operar sistemas reales. Un candado significa que algo va antes, y la tarjeta te dice qué.')],
 [11,'.rmGuide',T('Your companion','Tu compañero'),T('I explain, give hints and react to your work. I never change the difficulty of a check. You can swap companions whenever you like and keep all your progress.','Explico, doy pistas y reacciono a tu trabajo. Nunca cambio la exigencia de una prueba. Puedes cambiar de compañero cuando quieras sin perder progreso.')],
 [11,'.rmCard',T('Lessons','Lecciones'),T('Open a card to see its lessons, topics and what it unlocks. Full lessons have thirteen short steps, from “what is it” to using the idea somewhere new.','Abre una tarjeta para ver sus lecciones, temas y qué desbloquea. Las lecciones completas tienen trece pasos cortos, de «qué es» a usar la idea en otro lugar.')],
 [11,'.rmTotals',T('Progress you can trust','Progreso confiable'),T('Passing once is not mastery. We ask again after 1, 3, 7, 14 and 30 days.','Superar algo una vez no es dominarlo. Preguntamos otra vez tras 1, 3, 7, 14 y 30 días.')],
 [3,'main .top',T('Books and documentation','Libros y documentación'),T('Reading routes for your own books. PDFs you add stay in this browser.','Rutas de lectura para tus propios libros. Los PDF que añades se quedan en este navegador.')],
 [7,'#ide',T('The editor','El editor'),T('Write Kotlin and walk through it line by line. It runs a small subset of the language inside your browser. The full compiler needs your own computer.','Escribe Kotlin y recórrelo línea por línea. Ejecuta un subconjunto pequeño del lenguaje en tu navegador. El compilador completo necesita tu computadora.')],
 [6,'#tl .tg',T('The terminal','La terminal'),T('A practice Linux machine. Nothing you type here can damage your computer.','Una máquina Linux de práctica. Nada de lo que escribas aquí puede dañar tu computadora.')],
 [5,'main > *',T('Visual labs','Laboratorios visuales'),T('Build an architecture, send messages and break things on purpose. These are models. They show behaviour, not real servers.','Construye una arquitectura, envía mensajes y rompe cosas a propósito. Son modelos. Muestran comportamientos, no servidores reales.')],
 [12,'main > *',T('MOTIFF, the game','MOTIFF, el juego'),T('Our story lives here. You write code to move us through fourteen worlds and face whoever broke them.','Aquí vive nuestra historia. Escribes código para movernos por catorce mundos y enfrentar a quien los rompió.')],
 [11,small()?'#cpMenu':'#preferences',T('Settings','Ajustes'),small()?T('Open the menu to change language, theme and scenery. Your progress does not move.','Abre el menú para cambiar idioma, tema y paisaje. Tu progreso no se mueve.'):T('Change language, theme and scenery here at any moment. Your progress does not move.','Cambia aquí idioma, tema y paisaje en cualquier momento. Tu progreso no se mueve.')],
 [11,'#rmCta',T('Ready?','¿Todo listo?'),T('This button always takes you to your next step. The tour can be replayed from here.','Este botón siempre te lleva a tu siguiente paso. Desde aquí puedes repetir la visita.')]
]
let drv,quiet=false
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function keep(at,state){Object.assign(journey.tour(),{at,state});journey.save()}
function place(i){
 const [target]=stops()[i]
 if(page!==target||target===11&&journey.active())go(target)
}
function end(state,at){keep(at,state);quiet=true;drv?.destroy();drv=null;quiet=false}
function open(i){
 const list=stops(),last=list.length-1
 // Each stop may live on another page, so a fresh spotlight is safer than moving one across a redraw.
 quiet=true;drv?.destroy();quiet=false
 place(i);keep(i,'paused')
 const [,el,title,text]=list[i]
 const element=()=>document.querySelector(el)||document.querySelector('main')
 drv=globalThis.driver.js.driver({animate:!calm(),smoothScroll:false,allowClose:true,overlayClickBehavior:'none',stagePadding:6,stageRadius:14,popoverClass:'cpTour',
  onDestroyed:()=>{if(!quiet){keep(i,'paused');if(page===11&&!journey.active()&&!guides.active())roadmap.show()}},
  steps:[{element,popover:{title,description:text,showButtons:['next','previous','close'],disableButtons:i?[]:['previous'],showProgress:true,progressText:(i+1)+' / '+list.length,
   nextBtnText:i===last?T('Begin your journey','Comienza tu viaje'):T('Next','Siguiente'),doneBtnText:i===last?T('Begin your journey','Comienza tu viaje'):T('Next','Siguiente'),prevBtnText:T('Back','Atrás'),closeBtnLabel:T('Pause the tour','Pausar la visita'),
   onNextClick:()=>{if(i<last)return open(i+1);end('done',0);roadmap.begin()},
   onPrevClick:()=>{if(i)open(i-1)},
   onPopoverRender:p=>{
    const row=document.createElement('div');row.className='cpTourRow'
    for(const [label,act] of [[T('Pause','Pausar'),()=>drv.destroy()],[T('Skip the tour','Omitir la visita'),()=>{end('done',0);go(11)}]]){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=act;row.append(b)}
    p.wrapper.append(row)
    const id=ranked.player().hero
    if(id!=null){const who=document.createElement('div');who.className='cpTourWho';const face=document.createElement('img');face.src='pet-'+['ember','moss','vesper','nova','mango','limon'][id]+'.webp';face.alt='';const name=document.createElement('b');name.textContent=mentor.cast[id];who.append(face,name);p.wrapper.prepend(who)}
    if(!i)p.previousButton.disabled=true
   }}}]})
 drv.drive()
}
function start(){const t=journey.tour();open(t.state==='paused'?Math.min(t.at,stops().length-1):0)}
return {start,active:()=>!!drv?.isActive(),stops}
})()
globalThis.tourGuide=tourGuide
