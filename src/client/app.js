const $=x=>document.querySelector(x),main=$('main'),d=$('dialog'),key=(globalThis.accountPrefix||'')+'codepath-history-v1',state=JSON.parse((globalThis.progressStore||localStorage).getItem(key)||'{}'),day=86400000
const paths={
book:'M12 6Q6 2 2 5v15q4-3 10 0 6-3 10 0V5q-4-3-10 1v14',
review:'M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l3 2',
progress:'M4 20v-6m6 6V8m6 12V4m5 16H2',
library:'M4 4v16m5-16v16m4-16v16m3-15 5 14',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
bars:'M4 19v-4m6 4V9m6 10V4',
down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6',next:'m9 6 6 6-6 6',circle:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
check:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',
code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
terminal:'m4 5 7 7-7 7M13 19h8',layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
close:'M6 6l12 12M6 18 18 6',play:'M6 4v16l13-8z',flag:'M5 22V3l7 1 7-1v10l-7 1-7-1',
spark:'M12 1q1 10 11 11-10 1-11 11Q11 13 1 12 11 11 12 1'
}
function icon(k,w=18){return `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="${k==='play'?'currentColor':'none'}"><path d="${paths[k]}"/></svg>`}
let page=0,filter='',openSet=new Set(),names=['Curriculum','Review','Progress','Library','Visualizer','Architecture','Terminal','IDE']
const record=l=>state[l.i]||{},done=l=>!!record(l).passed,due=l=>record(l).due<=Date.now(),weak=l=>!!record(l).weak,master=l=>record(l).level>=2&&!due(l)&&!weak(l),date=t=>localizedDate(t),byDue=(a,b)=>record(a).due-record(b).due
function next(){return lessons.find(weak)||lessons.filter(due).sort(byDue)[0]||lessons.find(l=>!done(l))||lessons.slice().sort(byDue)[0]}
openSet.add(next().m)
function save(){try{(globalThis.progressStore||localStorage).setItem(key,JSON.stringify(state))}catch{alert(localeText('Storage unavailable. Changes will last only until you reload.'))}}
function status(l){return weak(l)?'Struggling':due(l)?'Due now':master(l)?'Mastered':done(l)?'Revisit':record(l).started?'In progress':'New'}
function row(l,detail=false){let active=l===next()&&!detail,s=record(l)
return `<button class="row ${active?'current':''}" onclick="practice(${l.i})"><span class="flex ${weak(l)?'error':done(l)?'done':''}">${icon(weak(l)||due(l)?'review':done(l)?'check':active?'play':'circle',19)}</span><span class=title>${l.title}${detail?'<br><small>'+status(l)+(s.due&&!due(l)?' · '+date(s.due):'')+' · '+(s.log||[]).length+' attempts'+(s.log?.some(x=>!x.ok)?' · Previously missed':'')+'</small>':''}</span>${l.rubric?icon('flag'):''}<span class="tag ${l.level}">${l.level}</span><span class=meta>${icon('clock',16)} ${l.time} min</span>${icon('next',16)}</button>`}
function go(n,hash){globalThis.libraryView?.close();history.replaceState(null,'',location.pathname+location.search+(n===12?hash||'#archive':n===11?'#roadmap':n===10?'#tutor':n===8?'#practice':n===7?'#ide':n===6?'#terminal':n===5?'#founding':n===3?'#reading':''));if(page===11)roadmap.leave();if(page===12)archive.leave();page=n;filter='';render();scrollTo(0,0)}
function toggle(m){openSet.has(m)?openSet.delete(m):openSet.add(m);render()}
function render(){liveIDE.stop();campaign.clean();stopTrace();masterclass.halt();if(page===4){drawLab();return}
let n=next(),count=lessons.filter(done).length,total=lessons.length,ready=lessons.filter(due).sort(byDue),all=openSet.size===modules.length
$('nav').innerHTML=names.map((name,i)=>i===5?'':`<button class="${(page===8?0:page)===i?'active':''}" onclick="go(${i})">${icon(['book','review','progress','library','code','layers','terminal','code'][i])}${name}${i===1&&ready.length?' ('+ready.length+')':''}</button>`).join('')
$('nav').insertAdjacentHTML('beforeend', masterclass.navButton())
if(page===9){masterclass.show();return}
$('nav').insertAdjacentHTML('afterbegin','<button translate="no" class="'+(page===11?'active':'')+'" onclick="go(11)">'+icon('flag')+(preferences.values.language==='es'?'Mapa':'Roadmap')+'</button><button onclick="go(10)">✦ Tutor</button><button translate="no" class="'+(page===12||page===5?'active':'')+'" onclick="go(12)">'+icon('layers')+(preferences.values.language==='es'?'Archivo':'Archive')+'</button>')
// The first ten missions and the message labs now belong to the gate of architecture, and this is the way back to it.
$('#eraBack')?.remove();if(page===5)main.insertAdjacentHTML('beforebegin','<p id="eraBack" translate="no"><button class="outline" onclick="go(12,\'#era-founders\')">← '+(preferences.values.language==='es'?'Diseñar la nueva era':'Designing the New Era')+'</button></p>')
if(page===12){archive.show();return}
if(page===11){roadmap.show();return}
if(page===10){mentor.show();return}
if(page===8){bank.show();return}
if(page===7){liveIDE.show();return}
if(page===6){terminalLab.show();return}
if(page===5){campaign.show();return}
let approved=modules.filter((_,m)=>course.count(m)>=50).length
let html=`<div class="flex between top"><h1>${['Learning path','Spaced review','Your progress','Reading route'][page]}</h1><div class=overall><div class="flex between"><span>${approved} of 12 modules approved</span><b class=purple>${Math.round(approved/12*100)}%</b></div><progress value="${approved}" max="12"></progress></div></div>`
if(!page){
html+=`${masterclass.strip()}<section class=hero><canvas width=320 height=118 aria-hidden=true></canvas><div class=intro><div class="eyebrow flex">${icon('spark',16)} ${weak(n)?'Focused retry':due(n)?'Review due':count===total?'Next review':'Up next'}</div><h2>${n.title}</h2><div class=meta>${modules[n.m]} &nbsp;· ${icon('clock',16)} ${n.time} min &nbsp;· ${icon('bars',17)} ${n.level}</div><button class=primary onclick="practice(${n.i})">${icon('play',16)} ${done(n)?'Review exercise':record(n).started?'Continue exercise':'Start exercise'}</button></div></section>
${ranked.home()}${bank.banner()}<div class="heading flex between"><h2>Curriculum</h2><button onclick="openSet=new Set(${all?'[]':'modules.keys()'});render()">${all?'Collapse':'Expand'} all ${icon(all?'up':'down',16)}</button></div>`
modules.forEach((name,m)=>{let list=lessons.filter(l=>l.m===m),k=list.filter(done).length,o=openSet.has(m)
html+=`<section class=card><button class=module aria-expanded="${o}" onclick="toggle(${m})"><span class=icon>${!m?'<span class=kotlin></span>':icon(['','layers','code','code','clock','layers','layers','library','code','layers','code','code','layers'][m],23)}</span><span>${name}<small>Module ${m+1} · ${course.status(m)}</small></span><span class="right small">${course.count(m)} / 100</span><progress value="${course.count(m)}" max="100"></progress>${icon(o?'up':'down')}</button>${o?course.overview(m)+(m===1?masterclass.banner():'')+guide.moduleIntro(m)+`<h3 class="cpCore">Core lessons · ${k} / ${list.length}</h3>`+list.map(l=>row(l)).join(''):''}</section>`})
}else if(page===3){
html='<div class="top flex between wraptext"><h1>Reading route</h1><div class=overall><span id=readcount></span><progress id=readmeter max=34></progress></div></div>'+masterclass.strip()+readingHome()
}else if(page===1){
let future=lessons.filter(l=>record(l).due>Date.now()).sort(byDue)
html+=`<section class="card pad"><h2>${ready.length} due now</h2><p>Missed answers trigger a focused retry. After a pass, recall the concept after 1, 3, 7, 14 and then every 30 days. Early practice keeps your current review date.</p>${ready.map(l=>row(l,true)).join('')||'<button class=primary onclick="go(0)">Back to curriculum</button>'}</section><h2 class=heading>Upcoming</h2><section class=card>${future.map(l=>row(l,true)).join('')||'<p class=pad>Pass an exercise to schedule your first review.</p>'}</section>`
}else{
let cats={'Mastered':master,'Struggling':weak,'Revisit':l=>!weak(l)&&done(l)&&!master(l)}
html+='<div class=grid>'+Object.entries(cats).map(([k,f])=>`<button class="card pad ${filter===k?'active':''}" onclick="filter=filter==='${k}'?'':'${k}';render()"><span><b>${lessons.filter(f).length}</b>${k}</span></button>`).join('')+'</div><p class=note>Mastery requires a pass and a successful scheduled recall. Due concepts return to Revisit. Select a category to filter your history.</p><section class=card>'+ (lessons.filter(l=>filter?cats[filter](l):record(l).started).map(l=>row(l,true)).join('')||'<p class=pad>No matching exercises yet.</p>')+'</section>'
}
main.innerHTML=html+([1,2].includes(page)?ranked.home()+course.summary(page===1)+bank.banner():'')+'<footer>Check save status above before switching devices.</footer>'
if(!page)landscape();if(page===3){updateReadingCount();readingList()}
}
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function shell(l,body){
d.innerHTML=`<div class="sticky flex between"><span class=eyebrow>${modules[l.m]}</span><button aria-label="Close exercise" onclick="d.close()">${icon('close',22)}</button></div><div class=pad><h2>${l.title}</h2>${body}</div>`
if(!d.open)d.showModal()
d.scrollTop=0
}
d.onclose=()=>{
 if(d.open)return
 if(d.querySelector('#ide'))liveIDE.stop()
 d.innerHTML='';d.oninput=null;d.classList.remove('withIDE')
 if(page===7){liveIDE.show();return}
 if(page===4||page===3)return;openSet.add(next().m);render()}
function practice(i,retry=false){
liveIDE.stop()
if(page===7)main.replaceChildren()
d.classList.add('withIDE')
let l=lessons[i],s=state[i]??={started:true,log:[],checks:[]},recall=weak(l)||done(l)&&((s.level||1)%2===1),rub=l.rubric||[]
if(!retry&&done(l)&&!weak(l)&&s.fresh){s.checks=[];s.fresh=false}
save()
let options=[l.right,l.a,l.c],pos=(i*7+1+s.log.length)%3
options.push(...options.splice(0,pos))
shell(l,`${globalThis.saga?.invocation?.()||''}<div class=meta>${icon('clock')}${l.time} min · ${l.level} · ${status(l)}</div>
<div class=block><b>Target skill</b><br>${esc(l.skill)}</div>
${pdfLink(readings[i][1],i)}
${guide.lesson(i)}
<h3>${l.rubric?'Capstone project':'Your exercise'}</h3><p>${esc(l.task)}</p>
<div class="flex wraptext"><button class=primary onclick="document.getElementById('ideCode').focus()">Edit code</button>
<button class="outline purple" onclick="visual(${l.i})">${icon('play',16)} Visualize execution</button></div>
<details><summary>Show hint</summary><p>${esc(l.hint)}</p></details>
${guide.more(i)}
<div id="lessonIDE"></div>
<label>Solution notes or code<textarea id=code rows=4 placeholder="Work in your IDE and save your approach here…">${esc(s.code)}</textarea></label>
<h3>Test cases</h3><p class=small>Run these in your IDE and check each passing case. This page checks your concept answer only.</p>
<form>${[...l.tests,...rub].map((x,j)=>`${j===l.tests.length?'<h3>Capstone rubric</h3><p>One point per criterion. Earn all four to pass.</p>':''}<label><input class=test type=checkbox ${s.checks[j]?'checked':''}> ${esc(x)}</label>`).join('')}
<label><b>Reflect</b><br>${esc(l.reflect)}<textarea id=reflection rows=2 placeholder="Explain your reasoning…">${esc(s.reflection)}</textarea></label>
<div class=block><h3>${recall?weak(l)?'Focused retry':'Recall check':'Concept check'}</h3>${esc(recall?l.drill:l.q)}
${recall?'<input type=text name=answer aria-label="Short answer" placeholder="Short answer" required autocomplete=off>':'<div class=choices>'+options.map((x,j)=>`<label><input type=radio name=answer value="${j}" required> ${esc(x)}</label>`).join('')+'</div>'}
<div class=actions><button class=primary>Check answer</button><button type=button class=outline onclick="d.close()">Save & close</button></div><div role=status id=feedback></div></div></form>
${s.log.length?'<details><summary>Attempt history</summary>'+s.log.slice().reverse().map(x=>`<p>${date(x.t)} · ${x.ok?'Passed':'Missed'} · <span translate="no">${esc(x.value)}</span></p>`).join('')+'</details>':''}`)
liveIDE.embed($('#lessonIDE'),i)
let form=d.querySelector('form')
d.oninput=e=>{if(e.target.closest('#ide'))return;s.code=$('#code').value;s.reflection=$('#reflection').value;s.checks=Array.from(form.querySelectorAll('.test'),e=>e.checked);save()}
form.onsubmit=e=>{
e.preventDefault()
let v=new FormData(form).get('answer'),value=recall?v:options[+v],norm=x=>x.toLowerCase().replace(/[\s.()]/g,'').replace(/^&/,'').replace(/^(y|sí|si)$/,'yes').replace(/^n$/,'no'),ok=recall?[norm(l.answer),norm(localeText(l.answer,'es'))].includes(norm(v)):value===l.right,t=Date.now()
if(ok&&form.querySelector('.test:not(:checked)')){$('#feedback').innerHTML='<p class=error>Concept correct. Complete the unchecked tests'+(rub.length?' and rubric criteria':'')+' above, then check again to record your pass.</p>';globalThis.saga?.react?.('retry');return}
globalThis.saga?.react?.(ok?'win':'retry')
s.log.push({t,value,ok})
if(ok){
if(!done(l)||due(l)||weak(l)){s.level=Math.min(5,(s.level||0)+1);s.due=t+day*[1,3,7,14,30][s.level-1]}
s.passed=true;s.weak=false;s.fresh=true
}else{s.weak=true;s.level=0;s.due=t}
save();d.oninput=null;liveIDE.stop();d.classList.remove('withIDE');if(page!==7)render()
let n=next()
shell(l,`${ok?(globalThis.saga?.reward('core'+i)||''):''}<h3 class="${ok?'done':'error'}">${ok?'Passed'+(rub.length?' · Rubric 4/4':''):'Try this concept again'}</h3><p>${esc(recall?l.drill:l.q)}</p><div class=block><b>${esc(recall?l.answer:l.right)}</b><br>${esc(l.hint)}</div><p>${ok?'Next review on '+date(s.due)+'. '+(master(l)?'You have demonstrated this concept on a scheduled review.':''):'Your progress now flags this concept for review. Use the short recall question to check your understanding.'}</p>
<div class=actions>${!ok||due(n)||!done(n)?`<button class=primary onclick="practice(${ok?n.i:i},true)">${ok?'Next · '+n.title:'Focused retry'}</button>`:''}<button class=outline onclick="d.close()">Close</button></div>`)
}
}
document.querySelector('#language').addEventListener('change',()=>{if(page===10)mentor.show();const map=$('nav button[onclick="go(11)"]');if(map)map.lastChild.data=preferences.values.language==='es'?'Mapa':'Roadmap';roadmap.lang();const box=$('nav button[onclick="go(12)"]');if(box)box.lastChild.data=preferences.values.language==='es'?'Archivo':'Archive';archive.lang();if(page===5)$('#eraBack button').textContent='← '+(preferences.values.language==='es'?'Diseñar la nueva era':'Designing the New Era')})
render()
routeToSection();globalThis.saga?.start();window.addEventListener('hashchange',()=>{routeToSection()})

function routeToSection(){
if(!location.hash||location.hash==='#tutor'){go(10);return}
if(roadmap.hash()||archive.hash())return
if(location.hash==='#ranked'){ranked.show();return}
const moduleRoute=location.hash.match(/^#module-(\d+)(?:-(\d+))?$/)
if(moduleRoute){
 const m=Number(moduleRoute[1])-1,i=Number(moduleRoute[2])-1
 if(course.catalog[m]){if(course.catalog[m][i])course.open(m,i);else course.list(m);return}
}
const address=location.hash.match(/^#drill-(\d+)$/)
if(address||location.hash==='#practice'){
 if(d.open)d.close()
 go(8)
 if(address&&drills.items[+address[1]-1])bank.open(+address[1])
}else if(location.hash==='#ide')go(7);else if(location.hash==='#terminal')go(6);else if(location.hash==='#messages'){go(5);campaign.messages()}else if(location.hash==='#workflow'){go(5);history.replaceState(null,'','#workflow');campaign.flow()}else if(location.hash==='#architecture')go(12,'#era');else if(location.hash==='#founding')go(5);else if(location.hash==='#reading')go(3);else if(location.hash.startsWith('#master'))masterclass.open(location.hash.slice('#master-'.length))}
