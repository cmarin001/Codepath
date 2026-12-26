// Lesson player and learning record. Content comes from mindset.js, characters from tutor.js and realm.js.
// Rules live in pure functions at the top so they can be tested without a page.
const journey=(()=>{
const key=()=>(globalThis.accountPrefix||'')+'codepath-journey-v1',day=86400000
const store=()=>globalThis.progressStore||localStorage
const fresh=()=>({lessons:{},proven:{},tour:{at:0,state:'new'}})
let data
const load=()=>{if(!data){let old={};try{old=JSON.parse(store().getItem(key())||'{}')||{}}catch{}data={...fresh(),...old}}return data}
let saved=true
const save=()=>{try{store().setItem(key(),JSON.stringify(data));saved=true}catch{saved=false}}
const tr=(s,lang=preferences.values.language)=>{const [en,es]=String(s).split('|');return lang==='es'?es??en:en}
const byId=Object.fromEntries(journeyLessons.map(l=>[l.id,l]))

const steps=[['what','What|Qué'],['why','Why|Por qué'],['where','Where|Dónde'],['how','How|Cómo'],['visualize','See it|Verlo'],['compare','Compare|Comparar'],['demonstrate','Example|Ejemplo'],['predict','Predict|Predecir'],['practice','Practise|Practicar'],['debug','Debug|Depurar'],['reflect','Reflect|Reflexionar'],['transfer','Transfer|Transferir'],['explore','Explore|Explorar']]
// The learner's preferred way in changes the order, never the content or the bar.
const orders={1:['what','visualize','why','where','how','compare','demonstrate'],2:['what','why','demonstrate','visualize','how','where','compare']}
const order=format=>[...(orders[format]||steps.slice(0,7).map(s=>s[0])),...steps.slice(7).map(s=>s[0])]

const blank=()=>({at:'what',checks:{},note:'',level:0,misses:0})
const record=id=>load().lessons[id]??blank()
const open=id=>data.lessons[id]??=blank()
const names=l=>['predict',...l.practice.map((_,i)=>'practice'+i),'debug']
// Transfer counts only when a case is solved at the first try and without hints.
const clean=c=>!!c&&c.ok&&c.tries===1&&!c.hints
const left=(l,r)=>[...names(l).filter(k=>!r.checks[k]?.ok),...(r.note.trim().length<15?['reflect']:[]),...(clean(r.checks.transfer0)||clean(r.checks.transfer1)?[]:['transfer'])]
const due=(r,now=Date.now())=>!!r.passed&&r.due<=now
function grade(l,r,now=Date.now()){
 if(r.passed||left(l,r).length)return false
 r.passed=now;r.level=1;r.weak=false;r.due=now+day;return true
}
// Recall after 1, 3, 7, 14 and then 30 days, like the rest of Codepath.
function recall(r,ok,now=Date.now()){
 if(ok){r.level=Math.min(5,r.level+1);r.weak=false;r.due=now+day*[1,3,7,14,30][r.level-1]}
 else{r.level=1;r.weak=true;r.due=now}
}
const evidence=id=>{const r=record(id);return {passed:!!r.passed,recalled:r.level>=2,due:due(r),weak:!!r.weak}}
// What to offer after repeated misses on one check. Based on results only, never on time or guesses about the person.
function support(l,c){
 if(!c||c.ok||!c.tries)return null
 if(c.tries===1)return {hint:1}
 if(c.tries===2)return {hint:2,model:true}
 return {hint:2,model:true,back:l.before||null,reason:true}
}

const seed=s=>[...s].reduce((n,ch)=>(n*31+ch.charCodeAt(0))>>>0,7)
function shuffle(n,text){const a=[...Array(n).keys()];let x=seed(text);for(let i=n-1;i>0;i--){x=(x*1103515245+12345)>>>0;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const valid=(c,a)=>a.length===c.items.length&&c.before.every(([x,y])=>a.indexOf(x)<a.indexOf(y))
const rows=[[true,true],[true,false],[false,true],[false,false]]
function correct(c,v){
 if(c.k==='pick')return v===0
 if(c.k==='order')return valid(c,v)
 if(c.k==='sort')return c.items.every(([,b],i)=>v[i]===b)
 if(c.k==='truth')return rows.every(([a,b],i)=>v[i]===!!c.rule(a,b))
 if(c.k==='code')return liveIDE.check(v,c.cases).every(x=>x.pass)
}
// A starting arrangement must never be an accepted answer already.
function start(c,name){
 if(c.k==='order'){let a=shuffle(c.items.length,name);if(valid(c,a))a=a.reverse();return valid(c,a)?a.reverse():a}
 return []
}

// ---------- page ----------
let view,timer,sim
const e=s=>esc(tr(s))
const T=(en,es)=>preferences.values.language==='es'?es:en
const hero=()=>ranked.player().hero??5
const line=event=>mentor.voice(hero(),event)
const formatOf=()=>mentor.profile()?.[3]??0
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches

function halt(){clearInterval(timer);timer=null;liveIDE.stop()}

// One answerable check. Returns nothing: it draws itself and reports through "report".
function check(box,c,name,saved,report){
 const state=saved||{tries:0},done=()=>state.ok
 let value=c.k==='order'?(done()?state.v??start(c,name):start(c,name)):done()?state.v??[]:[]
 let held=null,said='',feedback=''
 const list=c.k==='pick'?shuffle(c.opts.length,name):null
 const finish=v=>{
  if(done())return
  const ok=correct(c,v);state.tries++;state.ok=ok
  if(ok&&c.k!=='code')state.v=v
  said=ok?'ok':'retry'
  feedback=c.k==='pick'?c.opts[v][1]:ok?c.why:c.k==='sort'?T('Something is still in the wrong place.','Algo sigue en el lugar equivocado.'):c.k==='order'?T('One step happens before something it needs.','Un paso ocurre antes de algo que necesita.'):c.k==='truth'?T('At least one row does not follow the rule. Read each row aloud.','Al menos una fila no cumple la regla. Lee cada fila en voz alta.'):T('Some cases still fail. Look at the first one.','Algunos casos fallan. Mira el primero.')
  report(state,ok);draw()
 }
 function draw(){
  const s=box.lesson?support(box.lesson,state):null,hints=Math.max(state.hints||0,s?.hint||0)
  let body=''
  if(c.k==='pick')body='<div class="jyOpts">'+list.map(i=>'<button data-v="'+i+'" '+(done()?'disabled ':'')+'class="'+(done()&&i===0?'right':'')+'">'+e(c.opts[i][0])+'</button>').join('')+'</div>'
  if(c.k==='order')body='<ol class="jyOrder">'+value.map((i,at)=>'<li '+(done()?'':'draggable="true" ')+'data-at="'+at+'"><span>'+e(c.items[i])+'</span>'+(done()?'':'<span><button data-up="'+at+'" '+(at?'':'disabled')+' aria-label="'+T('Move up: ','Subir: ')+e(c.items[i])+'">↑</button><button data-down="'+at+'" '+(at<value.length-1?'':'disabled')+' aria-label="'+T('Move down: ','Bajar: ')+e(c.items[i])+'">↓</button></span>')+'</li>').join('')+'</ol>'
  if(c.k==='sort'){
   const card=i=>'<button class="jyCard" '+(done()?'disabled':'draggable="true"')+' data-card="'+i+'" aria-pressed="'+(held===i)+'">'+e(c.items[i][0])+'</button>',loose=c.items.map((_,i)=>i).filter(i=>value[i]==null)
   body=(done()?'':'<p class="jySmall">'+T('Drag a card, or choose a card and then a box.','Arrastra una tarjeta, o elige una tarjeta y luego una caja.')+'</p>')+(loose.length?'<div class="jyHand">'+loose.map(card).join('')+'</div>':'')+
   '<div class="jyBuckets">'+c.buckets.map((b,j)=>'<div data-bucket="'+j+'"><button class="jyDrop" data-put="'+j+'" '+(done()?'disabled':'')+'>'+e(b)+'</button>'+c.items.map((_,i)=>i).filter(i=>value[i]===j).map(card).join('')+'</div>').join('')+'</div>'
  }
  if(c.k==='truth')body='<table class="jyTruth"><thead><tr>'+c.vars.map(v=>'<th scope="col">'+e(v)+'</th>').join('')+'<th scope="col">'+T('Result','Resultado')+'</th></tr></thead><tbody>'+rows.map((r,i)=>'<tr>'+r.map(x=>'<td>'+(x?T('true','verdadero'):T('false','falso'))+'</td>').join('')+'<td><button data-row="'+i+'" '+(done()?'disabled':'')+' aria-label="'+T('Result of row ','Resultado de la fila ')+(i+1)+'">'+(value[i]==null?'?':value[i]?T('true','verdadero'):T('false','falso'))+'</button></td></tr>').join('')+'</tbody></table>'
  if(c.k==='code')body='<p class="jySmall">'+T('This editor runs a small subset of Kotlin inside your browser. It is a simulation, not the real compiler.','Este editor ejecuta un subconjunto pequeño de Kotlin en tu navegador. Es una simulación, no el compilador real.')+'</p><div class="jyCode"></div>'
  const ready=c.k==='order'||c.k==='code'||c.k==='sort'&&c.items.every((_,i)=>value[i]!=null)||c.k==='truth'&&rows.every((_,i)=>value[i]!=null)
  const keep=box.querySelector('.jyCode'),pressed=c.k==='pick'&&box.contains(document.activeElement)?document.activeElement.dataset.v:null
  box.innerHTML='<h3>'+e(c.q)+'</h3>'+body+
   (c.k==='pick'||done()?'':'<button class="primary" data-check '+(ready?'':'disabled')+'>'+T('Check','Comprobar')+'</button> ')+
   (done()||!c.hints||hints>=c.hints.length?'':'<button class="outline" data-hint>'+T('Give me a hint','Dame una pista')+'</button>')+
   (!done()&&c.hints&&hints?'<ul class="jyHints">'+c.hints.slice(0,hints).map(h=>'<li>'+e(h)+'</li>').join('')+'</ul>':'')+
   '<div role="status" class="jySay '+said+'">'+(said?'<b>'+(said==='ok'?'✓ ':'↻ ')+esc(line(said))+'</b><p>'+e(feedback)+'</p>':done()?'<b>✓ '+T('Solved','Resuelto')+'</b>'+(c.why?'<p>'+e(c.why)+'</p>':''):'')+'</div>'+
   (s?.model&&box.lesson?'<div class="jyHelp"><b>'+T('Let’s look from another side.','Mirémoslo desde otro lado.')+'</b><p>'+e(box.lesson.analogy)+'</p><button class="outline" data-goto="visualize">'+T('Open the model again','Abrir otra vez el modelo')+'</button>'+(s.back?'<button class="outline" data-lesson="'+s.back+'">'+T('Review first: ','Repasar antes: ')+e(byId[s.back].title)+'</button>':'')+(s.reason&&c.why?'<details><summary>'+T('Show the reasoning','Mostrar el razonamiento')+'</summary><p>'+e(c.why)+'</p>'+(c.solution?'<pre>'+esc(c.solution)+'</pre>':'')+'</details>':'')+'</div>':'')
  // The buttons are new: put the keyboard back where it was, or on the answer.
  if(pressed!=null){const say=box.querySelector('.jySay');say.tabIndex=-1;(box.querySelector('[data-v="'+pressed+'"]:not(:disabled)')||say).focus({preventScroll:true})}
  if(c.k==='code'){
   const slot=box.querySelector('.jyCode')
   if(keep)slot.replaceWith(keep);else liveIDE.show(slot,['journey-'+name,c.starter,c.cases,''])
  }
 }
 const move=(from,to)=>{if(to<0||to>=value.length)return;value.splice(to,0,value.splice(from,1)[0]);said='';draw();box.querySelectorAll('.jyOrder li')[to]?.querySelector('button:not(:disabled)')?.focus()}
 const put=(i,b)=>{value[i]=b;held=null;said='';draw();box.querySelector('[data-put="'+b+'"]')?.focus()}
 box.onclick=ev=>{
  const b=ev.target.closest('button');if(!b||b.closest('.jyCode'))return
  const n=b.dataset
  if(n.goto)return go2(n.goto)
  if(n.lesson)return show(n.lesson)
  if('hint' in n){state.hints=Math.max(state.hints||0,support(box.lesson||{},state)?.hint||0)+1;report(state,null);return draw()}
  if(done())return
  if('check' in n)return finish(c.k==='code'?box.querySelector('#ideCode').value:value)
  if(n.v!=null)return finish(+n.v)
  if(n.up!=null)return move(+n.up,+n.up-1)
  if(n.down!=null)return move(+n.down,+n.down+1)
  if(n.card!=null){held=held===+n.card?null:+n.card;draw();box.querySelector('[data-card="'+n.card+'"]')?.focus();return}
  if(n.put!=null&&held!=null)return put(held,+n.put)
  if(n.row!=null){value[n.row]=value[n.row]!==true;said='';draw();box.querySelector('[data-row="'+n.row+'"]').focus()}
 }
 let dragged
 box.ondragstart=ev=>{const n=ev.target.dataset||{};dragged=n.card??n.at;ev.dataTransfer?.setData('text/plain',String(dragged))}
 box.ondragover=ev=>{if(dragged!=null&&ev.target.closest('[data-bucket],.jyOrder li'))ev.preventDefault()}
 box.ondrop=ev=>{
  if(dragged==null)return
  const b=ev.target.closest('[data-bucket]'),li=ev.target.closest('.jyOrder li');ev.preventDefault()
  const from=+dragged;dragged=null
  if(b)put(from,+b.dataset.bucket);else if(li)move(from,+li.dataset.at)
 }
 draw()
}

// The model: every frame is computed by the lesson, so the learner can walk it in both directions.
function model(box,m){
 const v={};for(const i of m.inputs)v[i.id]=i.v??0
 let frames,pos=0
 const run=()=>{halt();frames=m.run(v);pos=0;draw()}
 function draw(){
  const f=frames[pos],before=frames[pos-1]?.state||{},seen=new Set(frames.slice(0,pos).map(x=>x.at))
  box.innerHTML='<div class="jyModel"><p class="jyTag">'+T('Model · not a real system','Modelo · no es un sistema real')+'</p><h3>'+e(m.title)+'</h3><div class="jyInputs">'+m.inputs.map(i=>'<label>'+e(i.label)+(i.type==='bool'?'<input type="checkbox" data-in="'+i.id+'" '+(v[i.id]?'checked':'')+'>':i.type==='num'?'<input type="number" data-in="'+i.id+'" min="'+i.min+'" max="'+i.max+'" value="'+v[i.id]+'">':'<select data-in="'+i.id+'">'+i.options.map((o,j)=>'<option value="'+j+'" '+(v[i.id]===j?'selected':'')+'>'+e(o)+'</option>').join('')+'</select>')+'</label>').join('')+'</div>'+
  '<ol class="jyNodes">'+m.nodes.map((n,i)=>'<li class="'+(i===f.at?'now'+(f.bad?' bad':''):seen.has(i)?'seen':'')+'" '+(i===f.at?'aria-current="step"':'')+'>'+e(n)+'</li>').join('')+'</ol>'+
  '<p class="jyTell'+(f.bad?' bad':'')+'" aria-live="polite">'+(f.bad?'⚠ ':'')+e(f.say)+'</p>'+
  '<dl class="jyState">'+Object.entries(f.state||{}).map(([k,x])=>'<div class="'+(before[k]!==undefined&&before[k]!==x?'new':'')+'"><dt>'+e(k)+'</dt><dd>'+e(x)+'</dd></div>').join('')+'</dl>'+
  '<div class="jyPlay"><button class="outline" data-m="reset" '+(pos?'':'disabled')+'>'+T('Reset','Reiniciar')+'</button><button class="outline" data-m="back" '+(pos?'':'disabled')+'>← '+T('Back','Atrás')+'</button><button class="primary" data-m="play">'+(timer?T('Pause','Pausa'):T('Play','Reproducir'))+'</button><button class="outline" data-m="next" '+(pos<frames.length-1?'':'disabled')+'>'+T('Step','Paso')+' →</button><span>'+(pos+1)+' / '+frames.length+'</span></div></div>'
 }
 const focus=k=>box.querySelector('[data-m="'+k+'"]:not(:disabled)')?.focus()
 box.onclick=ev=>{
  const a=ev.target.closest('[data-m]')?.dataset.m;if(!a)return
  if(a==='play'){
   if(timer){halt();draw();return focus('play')}
   if(pos===frames.length-1)pos=0
   timer=setInterval(()=>{if(!box.isConnected||pos>=frames.length-1)return halt(),box.isConnected&&draw();pos++;if(pos===frames.length-1)halt();draw()},calm()?2600:1700)
   draw();return focus('play')
  }
  halt();pos=a==='reset'?0:Math.max(0,Math.min(frames.length-1,pos+(a==='next'?1:-1)));draw();focus(a)
 }
 box.onchange=ev=>{
  const el=ev.target,i=m.inputs.find(x=>x.id===el.dataset.in);if(!i)return
  v[i.id]=i.type==='bool'?+el.checked:i.type==='num'?Math.max(i.min,Math.min(i.max,Math.round(+el.value)||0)):+el.value
  run();box.querySelector('[data-in="'+i.id+'"]').focus()
 }
 run()
}

function links(list){
 const out=[]
 for(const x of list){
  if(x.startsWith('topic:')){const t=roadmapSource.topics.find(t=>t[1]===x.slice(6));for(const [k,title,url] of (t?.[2]||[]).slice(0,2))out.push([title,k+' · roadmap.sh',url,'en']);continue}
  const c=roadmapSource.core[x];if(c)out.push(c)
 }
 return '<ul class="jyLinks">'+out.map(([title,org,url,lang])=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" hreflang="'+lang+'">'+esc(title)+'</a><small>'+esc(org)+' · '+(lang||'en').toUpperCase()+'</small></li>').join('')+'</ul><p class="jySmall">'+T('Links checked on ','Enlaces comprobados el ')+roadmapSource.checked+'. '+T('They open the source site in a new tab.','Abren el sitio original en otra pestaña.')+'</p>'
}

function show(id,step){
 load();const l=byId[id]
 if(!l)return go(11)
 if(page!==11){page=11;render()}
 const r=open(id),list=order(formatOf())
 if(due(r)||r.weak)step??='recall'
 view={id,step:step||r.at||'what'};halt();save()
 history.replaceState(null,'',location.pathname+location.search+'#lesson-'+id)
 draw();scrollTo(0,0)
}
function go2(step){view.step=step;halt();if(step!=='recall'){open(view.id).at=step;save()}draw();document.querySelector('#jyStage')?.focus({preventScroll:true});document.querySelector('#jy')?.scrollIntoView({block:'start'})}

function draw(){
 const l=byId[view.id],r=open(view.id),list=order(formatOf()),step=view.step,at=list.indexOf(step),name=k=>tr(steps.find(s=>s[0]===k)[1])
 const flag=k=>k==='practice'?l.practice.every((_,i)=>r.checks['practice'+i]?.ok):k==='predict'||k==='debug'?r.checks[k]?.ok:k==='reflect'?r.note.trim().length>=15:k==='transfer'?clean(r.checks.transfer0)||clean(r.checks.transfer1):null
 const p=x=>'<p>'+e(x)+'</p>',ul=(x,t='ul')=>'<'+t+'>'+x.map(i=>'<li>'+e(i)+'</li>').join('')+'</'+t+'>'
 const event={visualize:'trace',predict:'tip',practice:'tip',debug:'trace',transfer:'recall',reflect:'recall',recall:'recall'}[step]||'plan'
 let body=''
 if(step==='what')body=p(l.what)+'<p class="jyGoal"><b>'+T('After this lesson you can','Después de esta lección podrás')+':</b> '+e(l.skill)+'</p>'
 if(step==='why')body=p(l.why)
 if(step==='where')body=ul(l.where)
 if(step==='how')body=ul(l.how,'ol')+'<div class="jyHelp"><b>'+T('In everyday life','En la vida diaria')+'</b>'+p(l.analogy)+'</div>'
 if(step==='visualize')body='<div id="jySim"></div>'
 if(step==='compare')body='<div class="jyWide"><table class="jyCompare"><thead><tr><td></td><th scope="col">'+e(l.compare.a)+'</th><th scope="col">'+e(l.compare.b)+'</th></tr></thead><tbody>'+l.compare.rows.map(([h,a,b])=>'<tr><th scope="row">'+e(h)+'</th><td>'+e(a)+'</td><td>'+e(b)+'</td></tr>').join('')+'</tbody></table></div>'
 if(step==='demonstrate')body=p(l.demo.intro)+(l.demo.code?'<pre>'+esc(T(l.demo.code,l.demo.codeEs||l.demo.code))+'</pre>':'')+ul(l.demo.steps,'ol')
 if(['predict','debug'].includes(step))body='<div class="jyCheck" data-c="'+step+'"></div>'
 if(step==='practice')body='<p>'+(l.practice.some(c=>c.k==='code')?T('Each one is a little harder. The last one runs as code.','Cada una es un poco más difícil. La última se ejecuta como código.'):T('Each one is a little harder. No code is needed yet.','Cada una es un poco más difícil. Todavía no hace falta código.'))+'</p>'+l.practice.map((_,i)=>'<div class="jyCheck" data-c="practice'+i+'"></div>').join('')
 if(step==='reflect')body='<label for="jyNote">'+e(l.reflect)+'</label><textarea id="jyNote" rows="4" maxlength="1200">'+esc(r.note)+'</textarea><p class="jySmall">'+T('Nobody grades this. Writing it down is how you notice a gap. One full sentence is enough.','Nadie califica esto. Escribirlo sirve para notar un vacío. Basta una frase completa.')+'</p>'
 if(step==='transfer'){
  const a=r.checks.transfer0,second=a&&!clean(a)&&a.ok
  body='<p>'+T('A new situation, with the same idea. It counts when you solve it at the first try and without hints. If not, you get a different one.','Una situación nueva, con la misma idea. Cuenta si la resuelves al primer intento y sin pistas. Si no, recibes otra distinta.')+'</p><div class="jyCheck" data-c="transfer0"></div>'+(second?'<div class="jyCheck" data-c="transfer1"></div>':'')+
  (second&&r.checks.transfer1?.ok&&!clean(r.checks.transfer1)?'<div class="jyHelp"><b>'+T('Not yet, and that is useful to know.','Todavía no, y es útil saberlo.')+'</b><p>'+T('Go through the model and the practice again, then come back for both cases.','Repasa el modelo y la práctica, y vuelve por ambos casos.')+'</p><button class="outline" data-again>'+T('Review and try again','Repasar e intentar de nuevo')+'</button></div>':'')
 }
 if(step==='explore')body=links(l.explore)+(r.passed?'':'<p>'+T('Still open: ','Falta: ')+[...new Set(left(l,r).map(k=>name(k.replace(/\d/,''))))].map(esc).join(', ')+'.</p>')
 if(step==='recall')body='<p>'+T('You passed this lesson before. One question, without looking back.','Ya superaste esta lección. Una pregunta, sin mirar atrás.')+'</p><div class="jyCheck" data-c="recall"></div>'
 const m=curriculum.byId[l.module],n=nextLesson(l.id)
 main.innerHTML='<section id="jy" translate="no"><nav class="jyTop" aria-label="'+T('Lesson','Lección')+'"><button class="outline" data-go="map">← '+T('Roadmap','Mapa')+'</button><span>'+e(curriculum.stages[m.stage])+' · '+e(m.title)+'</span><span>'+l.mins+' min</span></nav>'+
 '<h1>'+e(l.title)+'</h1>'+(saved?'':'<p class="error">'+T('Storage is unavailable. Progress will be lost when you reload.','El almacenamiento no está disponible. El progreso se perderá al recargar.')+'</p>')+
 '<ol class="jyRail" aria-label="'+T('Steps','Pasos')+'">'+list.map((k,i)=>'<li><button data-step="'+k+'" '+(k===step?'aria-current="step"':'')+' class="'+(flag(k)?'ok':'')+'"><span>'+(flag(k)?'✓':i+1)+'</span>'+esc(name(k))+'</button></li>').join('')+'</ol>'+
 '<div class="jyBody"><aside class="jyGuide">'+(saga.portrait(hero()))+'<p>'+esc(line(event))+'</p></aside><article id="jyStage" tabindex="-1"><h2>'+(step==='recall'?T('Do you still remember?','¿Aún lo recuerdas?'):esc(name(step)))+'</h2>'+body+
 '<div class="jyFoot">'+(at>0?'<button class="outline" data-step="'+list[at-1]+'">← '+esc(name(list[at-1]))+'</button>':'')+(at>=0&&at<list.length-1?'<button class="primary" data-step="'+list[at+1]+'">'+esc(name(list[at+1]))+' →</button>':'')+(step==='explore'&&r.passed?(n?'<button class="primary" data-lesson="'+n+'">'+T('Next: ','Siguiente: ')+e(byId[n].title)+' →</button>':'')+(l.challenge?'<button class="primary" data-go="program">'+T('Write your first program','Escribe tu primer programa')+' →</button>':''):'')+'</div></article></div></section>'
 const root=main.querySelector('#jy'),rail=root.querySelector('.jyRail'),here=rail.querySelector('[aria-current]')
 if(here)rail.scrollLeft=here.offsetLeft-rail.offsetLeft-60
 if(step==='visualize')model(root.querySelector('#jySim'),l.sim)
 for(const box of root.querySelectorAll('.jyCheck')){
  const k=box.dataset.c,again=k==='recall',c=k==='predict'||k==='debug'?l[k]:k.startsWith('practice')?l.practice[k.slice(8)]:again?l.transfer[r.level%2]:l.transfer[k.slice(8)]
  box.lesson=l
  check(box,c,l.id+'-'+k+(again?r.level:''),again?null:r.checks[k],(s,ok)=>{
   if(ok!=null)saga.react?.(ok?'win':'retry')
   if(ok===false)r.misses++
   if(again){
    if(ok==null||s.tries>1)return
    recall(r,ok&&!s.hints);save()
    box.insertAdjacentHTML('afterend','<p class="jyGoal">'+(r.weak?T('This one needs another visit. Open the model, then answer again.','Esta necesita otra visita. Abre el modelo y responde otra vez.'):T('Next check on ','Próxima revisión el ')+localizedDate(r.due))+'</p>')
    return
   }
   r.checks[k]=s
   const passed=grade(l,r);save()
   if(ok&&k.startsWith('transfer'))setTimeout(()=>{if(view?.id===l.id&&view.step==='transfer'){if(passed)celebrate(l);else if(!clean(s))draw()}},passed?0:900)
   refresh()
  })
 }
 const note=root.querySelector('#jyNote')
 if(note)note.oninput=()=>{r.note=note.value;const passed=grade(l,r);save();refresh();if(passed)celebrate(l)}
 root.onclick=ev=>{
  const b=ev.target.closest('button');if(!b||b.closest('.jyCheck,#jySim'))return
  const n=b.dataset
  if(n.step)go2(n.step)
  else if(n.lesson)show(n.lesson)
  else if(n.go==='map')go(11)
  else if(n.go==='program'){go(0);practice(0)}
  else if('again' in n){delete r.checks.transfer0;delete r.checks.transfer1;save();go2('visualize')}
 }
 function refresh(){for(const b of root.querySelectorAll('.jyRail button')){const k=b.dataset.step,ok=flag(k);b.classList.toggle('ok',!!ok);if(ok)b.firstChild.textContent='✓'}}
}
function celebrate(l){
 const stage=document.querySelector('#jyStage');if(!stage||stage.querySelector('.jyWin'))return
 stage.insertAdjacentHTML('afterbegin','<div class="jyWin" role="status"><b>✓ '+esc(line('win'))+'</b><p>'+T('You can now: ','Ahora puedes: ')+e(l.skill)+' '+T('We will ask you again tomorrow, because remembering is part of knowing.','Te preguntaremos otra vez mañana, porque recordar es parte de saber.')+'</p><button class="primary" data-step="explore">'+T('Continue','Continuar')+' →</button>'+(['truth','flow'].includes(l.id)?archive.invite():'')+'</div>')
 stage.querySelector('.jyWin').scrollIntoView({block:'nearest'})
}
const nextLesson=id=>{const i=journeyLessons.findIndex(l=>l.id===id)
 // After the last foundation lesson comes the first program, not the next lesson in the file.
 return byId[id].challenge?null:journeyLessons[i+1]?.id??null}
const lang=()=>{if(page===11&&view)draw()}
return {load,save,show,halt,check,lang,evidence,record,close:()=>{view=null},active:()=>view?.id,lessons:journeyLessons,byId,tr,steps,order,left,grade,recall,due,clean,support,correct,start,links,proven:id=>!!load().proven[id],prove:(id,x)=>{load().proven[id]=x;save()},tour:()=>load().tour}
})()
globalThis.journey=journey
