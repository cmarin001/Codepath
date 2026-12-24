const campaign=(()=>{
const key=(globalThis.accountPrefix||'')+'codepath-design-v1',data=JSON.parse((globalThis.progressStore||localStorage).getItem(key)||'{}'),day=86400000
const symbols={user:'M5 20v-2a7 5 0 0 1 14 0v2M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',server:'M3 3h18v7H3zM3 14h18v7H3zM7 6v1m0 10v1',branch:'M3 9h6v6H3zM15 3h6v6h-6zM15 15h6v6h-6zM9 12h3V6h3m-3 6v6h3',db:'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0M3 6v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',queue:'M2 5h5v14H2zM10 5h5v14h-5zM18 5h4v14h-4z',bolt:'M14 2 4 14h7l-1 8 10-12h-7z',key:'M14 9a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 13l9 9m-4-4 3-3m-6 0 3-3'}
const mark=k=>{let t=parts[k][1];return '<span class="piece '+t+'"><svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[t]+'"/></svg></span>'}
const opts=[['Normal traffic','API A down','API B down'],['80% hits','60% hits','95% hits'],['30 jobs/s','15 jobs/s','60 jobs/s'],['2 s lag','8 s lag','No lag'],['Balanced IDs','Hot account'],['Healthy partner','Partner timeout','Recovery probe'],['One submission','Two retries','Conflicting amount'],['Normal commit','Crash after commit','Crash after publish'],['100 ms queries','200 ms queries','50 ms queries'],['Normal delivery','Relay restart','Triple delivery']]
let i=0,chosen='',mode=0,result=null,hint=0,feedback='',drag=null,observer,runTimer,active=-1
const rec=n=>data[n]??={board:[],attempts:0,level:0}
const due=n=>rec(n).due<=Date.now()
function recommend(){let idx=missions.findIndex((_,n)=>due(n));if(idx<0)idx=missions.findIndex((_,n)=>!rec(n).level);return idx<0?0:idx}
i=recommend()
function save(){(globalThis.progressStore||localStorage).setItem(key,JSON.stringify(data))}
function clean(){if(typeof workflow!=="undefined")workflow.stop();clearInterval(runTimer);observer?.disconnect();drag?.copy?.remove();drag=null}
function start(n){
i=n;mode=0;hint=0;chosen='';result=null;feedback='';active=-1
if(due(i)&&!rec(i).reviewing){rec(i).board=[];rec(i).reviewing=true;save()}
show()
}
function change(n,k){
let r=rec(i);r.board[n]=k||null;chosen='';feedback='';result=null;active=-1;save();show()
}
function run(){
let r=rec(i);r.attempts++;save();feedback='';active=0;result=evaluateDesign(i,r.board,mode);show()
globalThis.saga?.react?.(result.errors.length?'retry':'trace')
let end=result.stop??(layout(missions[i]).cols.length-1)
let bad=result.errors[0]?.[0]
if(bad!==undefined)end=layout(missions[i]).cols.findIndex(c=>c.some(x=>x.n===bad))
if(matchMedia('(prefers-reduced-motion: reduce)').matches||end===0){active=end;light();return}
runTimer=setInterval(()=>{active++;light();if(active>=end)clearInterval(runTimer)},650)
}
function light(){
main.querySelectorAll('.column').forEach((c,j)=>c.classList.toggle('live',j===active))
main.querySelectorAll('.wire').forEach(w=>w.classList.toggle('flow',+w.dataset.col===active))
}
function wires(){
let board=$('.blueprint');if(!board)return
let box=board.getBoundingClientRect(),columns=[...board.querySelectorAll('.column')],vertical=innerWidth<=700,lines=''
columns.slice(1).forEach((col,j)=>{
for(let a of columns[j].children)for(let b of col.children){
let p=a.getBoundingClientRect(),q=b.getBoundingClientRect()
let x=(vertical?p.left+p.width/2:p.right)-box.left,y=(vertical?p.bottom:p.top+p.height/2)-box.top,u=(vertical?q.left+q.width/2:q.left)-box.left,v=(vertical?q.top:q.top+q.height/2)-box.top
let mid=vertical?(y+v)/2:(x+u)/2
let path=vertical?`M${x} ${y} C${x} ${mid} ${u} ${mid} ${u} ${v}`:`M${x} ${y} C${mid} ${y} ${mid} ${v} ${u} ${v}`
lines+=`<path class="wire ${a.classList.contains('offline')||b.classList.contains('offline')?'cut':''}" data-col="${j}" d="${path}" marker-end="url(#endcap)"/>`
}})
$('#connections').innerHTML='<defs><marker id="endcap" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path fill="#9386cc" d="M0 0L6 3 0 6Z"/></marker></defs>'+lines;light()
}
function answer(index){
if(!result||result.errors.length||feedback==='win')return
let r=rec(i),m=missions[i]
globalThis.saga?.react?.(index===1?'win':'retry')
if(index!==1){feedback='Try again. '+m.lesson;r.misses=(r.misses||0)+1;save();show();return}
if(!r.level||r.reviewing){r.level++;r.due=Date.now()+[1,3,7,14,30][Math.min(4,r.level-1)]*day}
r.reviewing=false;r.passed=true;feedback='win';save();show()
}
function show(){
clean();history.replaceState(null,'','#era-founder-'+(i+1))
let m=missions[i],r=rec(i),{cols,slots}=layout(m),b=r.board,won=feedback==='win',ok=result&&!result.errors.length,quiz=r.reviewing?m.recall:[i===8?'At 100 ms per query, what is the ideal throughput ceiling?':m.why,...m.choices],total=missions.filter((_,j)=>rec(j).level).length,mastered=missions.filter((_,j)=>rec(j).level>1&&!due(j)).length
let choices=[1,2,3];choices.push(...choices.splice(0,(i+1+(r.reviewing?1:0))%3))
let after=missions.findIndex((_,n)=>n!==i&&(due(n)||!rec(n).level))
function tile({fixed,n}){
let k=fixed||b[n],off=!i&&mode&&mode===n,err=result?.errors.some(([a])=>a===n)
let label=m.labels?.[n]||(!i&&n>0?'API '+(n===1?'A':'B'):'Slot '+(n+1))
return `<button class="node ${k?'filled':''} ${off?'offline':''} ${err?'invalid':''}" ${fixed?'disabled':`data-slot="${n}" aria-label="${label}, ${k?parts[k][0]:'empty'}" onclick="campaign.slot(${n})"`}>${k?mark(k)+'<b>'+parts[k][0]+'</b>':'<span class=place>+</span><b>'+label+'</b>'}${off?'<small>Offline</small>':!fixed&&k?'<small>'+label+'</small>':''}</button>`
}
main.innerHTML=`<section class=studio>
<div class="flex between wraptext"><h1>Founding missions</h1><div class="flex badge">${icon('flag')} ${total} / 10 cleared · ${mastered} mastered</div></div>
<div class="wfentry"><button class=primary onclick="campaign.flow()">${icon("play",16)} Workflow simulator</button><button class=outline onclick="campaign.messages()">Message lab</button><span>Trace this design or experiment with bottlenecks, circuit breakers and sagas.</span></div>
${globalThis.saga?.invocation?.()||''}
<div class="levels">${missions.map((ms,j)=>`<button class="${j===i?'here':''} ${rec(j).level?'cleared':''}" title="${ms.title}" aria-label="Mission ${j+1} · ${ms.title}" onclick="campaign.open(${j})">${due(j)?'↻':rec(j).level?'✓':j+1}</button>`).join('')}</div>
<section class="card challenge">
<div class="brief"><div class="flex between wraptext"><div class=eyebrow>${r.reviewing?'Recall challenge':'Mission '+(i+1)} · ${m.topic}</div><button class=purple onclick="campaign.hint()">${icon('spark')} Hint ${hint}/2</button></div>
<h2>${m.title}</h2>${guide.architecture(i)}<p>${m.goal.replace('top path','first path').replace('bottom path','second path').replace('top store','first store').replace('bottom.','second.').replace('The copy currently trails by 2 seconds.','Test how the copy behaves at different lag values.').replace('Each query occupies one slot for 100 ms.','Start with 100 ms per query, then vary latency.')}</p>
${hint?'<p class=clue>'+m.hints[hint-1]+'</p>':''}</div>
<div class="bench">
<aside><h3>Components</h3><small>Drag or tap, then tap a slot. Reuse any part.</small>
<div class=kit>${m.kit.split(' ').map(k=>`<button data-part="${k}" title="${parts[k][2]}" aria-pressed="${chosen===k}" onclick="campaign.pick('${k}')">${mark(k)}${parts[k][0]}<span class=grip>⠿</span></button>`).join('')}</div>
<div id=partnote>${chosen?parts[chosen][2]:'Tap a placed part to remove it.'}</div></aside>
<div class=canvaswrap><div class="flex between wraptext tools"><b>System diagram</b>${opts[i]?`<select aria-label="Test scenario" onchange="campaign.mode(this.selectedIndex)">${opts[i].map((o,n)=>'<option '+(mode===n?'selected':'')+'>'+o+'</option>').join('')}</select>`:''}</div>
<div class=blueprint><svg id=connections aria-hidden=true></svg>${cols.map(col=>'<div class=column>'+col.map(tile).join('')+'</div>').join('')}</div>
<div class="flex between controlsLab"><button onclick="campaign.reset()">${icon('review')} Reset</button><small>${slots.filter((_,n)=>b[n]).length} / ${slots.length} placed</small><button class=purple onclick="campaign.flow()">Trace flow</button><button class=primary onclick="campaign.run()">${icon('play',15)} Run test</button></div></div></div>
<div aria-live=polite class=outcome>${result?`<div class="flex wraptext between"><h3 class="${ok?'done':'error'}">${ok?won?'Mission cleared':'Design passed':'Test failed'}</h3><div class="flex wraptext">${result.stats.map(([k,v])=>'<small>'+k+' <b>'+v+'</b></small>').join('')}</div></div>
${ok?'<p>'+result.events.join(' ')+'</p>':'<p>'+result.errors[0][1]+'</p>'}
${won?`<p>${m.lesson}</p><b>${r.level>1?'Mastered':'First pass'} · Recall on ${date(r.due)}</b>${after>=0?'<button class=primary onclick="campaign.open('+after+')">Next mission</button>':''}`:ok?`<h3>${quiz[0]}</h3><div class=answers>${choices.map(n=>'<button class=outline onclick="campaign.answer('+n+')">'+quiz[n]+'</button>').join('')}</div>${feedback?'<p class=error>'+feedback+'</p>':''}`:''}`:'<small>Run the design to check its constraints. Then answer a trade-off question to clear the mission.</small>'}</div>
</section>
<details class="card pad"><summary>Field guide · ${shelf[m.ref[0]][0]} · ${m.ref[1]}</summary><p>Read the section, then predict what fails first if traffic doubles.</p>${m.kit.split(' ').map(k=>'<p><b>'+parts[k][0]+'</b> · '+parts[k][2]+'</p>').join('')}<button class=outline onclick="campaign.read()">Browse book readings</button></details>
<h2 class=heading>Mission map</h2><p class=note>Clear a mission, then rebuild it and answer a different question after 24 hours to earn mastery. Later reviews follow at 3, 7, 14 and 30 days. These are simplified models with illustrative capacities.</p><div class=card>${missions.map((ms,j)=>`<button class="row ${i===j?'current':''}" onclick="campaign.open(${j})"><span class=title>${j+1}. ${ms.title}<br><small>${ms.topic}</small></span><small>${due(j)?'Review due':rec(j).level?(rec(j).level>1?'Mastered':'Cleared')+' · '+date(rec(j).due):rec(j).attempts?'Retry':'Practice'}</small></button>`).join('')}</div></section>`
observer=new ResizeObserver(wires);observer.observe($('.blueprint'));wires()
main.querySelectorAll('[data-part]').forEach(el=>el.onpointerdown=e=>{
if(e.button!==0)return
el.setPointerCapture(e.pointerId)
drag={x:e.clientX,y:e.clientY,k:el.dataset.part}
el.onpointermove=ev=>{
if(!drag)return
if(!drag.copy&&Math.hypot(ev.clientX-drag.x,ev.clientY-drag.y)<6)return
if(!drag.copy){drag.copy=el.cloneNode(true);drag.copy.className='floatPart';document.body.append(drag.copy)}
drag.copy.style.left=ev.clientX+'px';drag.copy.style.top=ev.clientY+'px'
main.querySelectorAll('[data-slot]').forEach(x=>x.classList.toggle('over',x.contains(document.elementFromPoint(ev.clientX,ev.clientY))))
}
el.onpointercancel=()=>{drag?.copy?.remove();drag=null;main.querySelectorAll('.over').forEach(x=>x.classList.remove('over'))}
el.onpointerup=ev=>{
if(!drag?.copy){drag=null;return}
let target=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-slot]'),k=drag.k
el.onpointercancel()
if(target)change(+target.dataset.slot,k);else{chosen=k;show()}
}
})
}
function flow(){clean();workflow.open({i,b:[...rec(i).board],mode,options:opts[i],mark,back:show})}
return {messages:()=>{history.replaceState(null,'','#era-messages');flow()},flow,show:()=>start(i),clean,open:n=>{start(n);scrollTo(0,0)},run,answer,slot:n=>{if(chosen||rec(i).board[n])change(n,chosen);else $('#partnote').textContent='Select a component first.'},pick:k=>{chosen=chosen===k?'':k;main.querySelectorAll('[data-part]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.part===chosen));$('#partnote').textContent=chosen?parts[k][2]:'Tap a placed part to remove it.'},mode:n=>{mode=n;result=null;active=-1;feedback='';show()},reset:()=>{rec(i).board=[];save();start(i)},hint:()=>{hint=(hint+1)%3;show()},read:()=>{bookFilter=missions[i].ref[0];routeFilter='';go(3)}}
})()
