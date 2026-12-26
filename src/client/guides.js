// One short page per roadmap topic: what it is, why it matters, an example, a mistake and a question.
// The text lives in content/guides and is loaded only when somebody opens a guide.
const guides=(()=>{
const T=(en,es)=>preferences.values.language==='es'?es:en
const e=s=>esc(journey.tr(s))
const records=()=>journey.load().topics??={}
const evidence=name=>{const r=records()[name]||{};return {passed:!!r.passed,recalled:r.level>=2,due:!!r.passed&&r.due<=Date.now(),weak:!!r.passed&&!!r.weak}}
// Only the first answer of a visit is evidence. A missed topic starts again from the first interval.
function answer(name,ok,first,now=Date.now()){
 const r=records()[name]??={level:0}
 if(first){if(r.weak)r.level=0;journey.recall(r,ok,now)}
 if(ok)r.passed??=now
 journey.save();return r
}
const all=curriculum.modules.flatMap(m=>Object.keys(m.topics).map(name=>({name,m}))).filter((x,i,a)=>a.findIndex(y=>y.name===x.name)===i)
let data,at
async function show(name){
 journey.close();journey.halt()
 if(page!==11){page=11;render()}
 at=name
 history.replaceState(null,'',location.pathname+location.search+'#topic-'+encodeURIComponent(name))
 if(!data){
  main.innerHTML='<section id="jy"><p role="status">'+T('Opening the guide…','Abriendo la guía…')+'</p></section>'
  try{data=(await import('./guides-data.js')).default}catch{
   if(at===name)main.innerHTML='<section id="jy"><p class="error" role="alert">'+T('The guide did not load. Check your connection and reload the page.','La guía no cargó. Revisa tu conexión y recarga la página.')+'</p></section>'
   return
  }
 }
 if(at!==name||page!==11)return
 draw();scrollTo(0,0);document.querySelector('#jyStage').focus({preventScroll:true})
}
const langs={kt:'Kotlin',java:'Java',sql:'SQL',sh:'Shell',ts:'TypeScript',js:'JavaScript'}
function draw(){
 const i=all.findIndex(x=>x.name===at),{m}=all[i],[what,use,trap,q,right,a,b,why,lang,code]=data[at],topic=roadmapSource.topics.find(t=>t[1]===at)
 const near=Object.keys(m.topics),refs=m.topics[at],locked=curriculum.missing(m,roadmap.evidence()).length>0,now=evidence(at),h=s=>'<h2>'+s+'</h2>'
 const retry=T('Not this one. Look at the explanation above and think again.','Esta no. Mira la explicación de arriba y piénsalo otra vez.')
 const step=(x,back)=>x?'<button class="'+(back?'outline':'primary')+'" data-guide="'+esc(x.name)+'">'+(back?'← ':'')+esc(x.name)+(back?'':' →')+'</button>':''
 main.innerHTML='<section id="jy" class="jyTopic" translate="no"><nav class="jyTop" aria-label="'+T('Guide','Guía')+'"><button class="outline" data-map>← '+T('Roadmap','Mapa')+'</button><span>'+e(curriculum.stages[m.stage])+' · '+e(m.title)+'</span><span>'+(near.indexOf(at)+1)+' / '+near.length+'</span></nav><h1>'+esc(at)+'</h1>'+
 '<div class="jyBody"><aside class="jyGuide">'+saga.portrait(ranked.player().hero??5)+'<p>'+esc(mentor.voice(ranked.player().hero??5,'plan'))+'</p></aside><article id="jyStage" tabindex="-1">'+
 h(T('What it is','Qué es'))+'<p>'+e(what)+'</p>'+h(T('Why a backend needs it','Para qué sirve en backend'))+'<p>'+e(use)+'</p>'+
 (code?h(T('Example','Ejemplo'))+'<pre tabindex="0"><code>'+esc(code)+'</code></pre><p class="jySmall">'+(lang==='kt'||lang==='java'?'✓ '+T('Compiled and run with ','Compilado y ejecutado con ')+(lang==='kt'?'Kotlin 2.5':'Java 21')+'. '+T('Comments beside a print show its real output.','Los comentarios junto a cada print muestran su salida real.'):(langs[lang.replace('?','')]?langs[lang.replace('?','')]+' · ':'')+T('Illustration. It was not run here.','Ilustración. No se ejecutó aquí.'))+'</p>':'')+
 '<div class="jyHelp"><b>'+T('Common mistake','Error común')+'</b><p>'+e(trap)+'</p></div>'+
 h(now.passed&&(now.due||now.weak)?T('Do you still remember?','¿Aún lo recuerdas?'):T('Check yourself','Compruébalo'))+'<div class="jyCheck"></div>'+
 (refs.length?h(T('Practise in Codepath','Practica en Codepath'))+(locked&&refs.some(x=>x[0]!=='v')?'<p class="jySmall">'+T('These open when you finish the modules before them.','Se abren al terminar los módulos anteriores.')+'</p>':'')+'<p>'+refs.map(x=>'<button class="outline" data-ref="'+x+'" '+(locked&&x[0]!=='v'?'disabled':'')+'>'+e(roadmap.work(x))+'</button>').join(' ')+'</p>':'')+
 (coreConcepts.play(at).length?h(T('Play it','Juégalo'))+'<p class="jySmall">'+T('A level that is still closed shows what it needs first.','Un nivel que sigue cerrado muestra qué necesita antes.')+'</p><p>'+coreConcepts.play(at).map(x=>'<button class="outline" data-play="'+x+'">'+e(coreConcepts.label(x))+'</button>').join(' ')+'</p>':'')+
 h(T('Read more','Para leer más'))+journey.links(['topic:'+at])+
 '<div class="jyFoot">'+step(all[i-1],true)+step(all[i+1])+'</div></article></div></section>'
 const box=main.querySelector('.jyCheck'),opts=[[right,why],[a,retry],[b,retry]],name=at
 journey.check(box,{k:'pick',q,opts,why},'topic-'+name,now.passed&&!now.due&&!now.weak?{tries:1,ok:true,v:0}:null,(s,ok)=>{
  if(ok==null)return
  saga.react?.(ok?'win':'retry')
  const r=answer(name,ok,s.tries===1)
  if(ok)setTimeout(()=>{if(box.isConnected)box.insertAdjacentHTML('beforeend','<p class="jyGoal">'+(r.weak?T('It took more than one try, so it stays on your review list.','Necesitaste más de un intento, así que queda en tu lista de repaso.'):T('Next check on ','Próxima revisión el ')+localizedDate(r.due))+'</p>')})
 })
 main.querySelector('#jy').onclick=ev=>{
  const b=ev.target.closest('button');if(!b||b.closest('.jyCheck'))return
  if('map' in b.dataset)return roadmap.reveal(at)
  if(b.dataset.guide)return show(b.dataset.guide)
  if(b.dataset.ref)return roadmap.openRef(b.dataset.ref)
  if(b.dataset.play)return go(12,'#'+b.dataset.play)
 }
}
return {show,evidence,answer,all,active:()=>at,close:()=>{at=null},lang:()=>{if(page===11&&at&&data)draw()}}
})()
globalThis.guides=guides
