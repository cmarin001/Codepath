let selected=7,frame=0,runData,playing=null,rate=1
function stopTrace(){clearInterval(playing);playing=null}
function visual(i){selected=i;d.close();go(4)}
function drawLab(){
let l=lessons[selected],presets=examples[selected],pair=[7,8].includes(selected)
$('nav').innerHTML=names.map((name,i)=>`<button class="${i===4?'active':''}" onclick="go(${i})">${icon(['book','review','progress','library','code','layers','terminal','code'][i])}${name}</button>`).join('')
$('nav').insertAdjacentHTML('beforeend', masterclass.navButton())
main.innerHTML=`<div class="top flex between wraptext"><h1>Execution visualizer</h1>${liveIDE.supports(selected)?'<button class=primary onclick="liveIDE.open(selected)">Open live IDE</button>':''}<button class=outline onclick="stopTrace();practice(selected)">Open exercise</button></div>
<section class="card pad lab"><div class="flex wraptext config"><label>Exercise<select id=lesson onchange="selected=+this.value;render()">${modules.map((m,j)=>'<optgroup label="'+m+'">'+lessons.filter(x=>x.m===j).map(x=>'<option value="'+x.i+'" '+(x.i===selected?'selected':'')+'>'+x.title+'</option>').join('')+'</optgroup>').join('')}</select></label>
${presets?`<label>${selected===0?'Attempts, fee':selected===1?'Cents, count':pair?'Sorted values':'Input'}<input id=values type=text maxlength=65 value="${esc(presets[0])}"></label>${pair?'<label>Target<input id=target type=text value="'+(selected===7?3:7)+'"></label>':''}<button class=primary onclick="buildTrace()">Apply</button>`:''}
${[15,18].includes(selected)?'<label>Scenario<select id=variant onchange="buildTrace()">'+(selected===15?'<option>Concurrent</option><option>Sequential</option>':'<option>Lost update</option><option>Atomic</option>')+'</select></label>':''}</div>
${presets?'<div class="flex wraptext small">Try '+presets.map((p,j)=>'<button class=preset onclick="fixture('+j+')">'+esc(p||'Empty')+'</button>').join('')+'</div>':''}
<div id=err class=error role=alert></div><div id=work>
<div class="controls flex wraptext"><button id=play class=primary onclick="togglePlay()">Play</button><button class=outline onclick="moveFrame(0)">Reset</button><button id=prev class=outline onclick="moveFrame(frame-1)">Back</button><button id=step class=outline onclick="moveFrame(frame+1)">Step</button>
<select aria-label="Playback speed" onchange="rate=+this.value;if(playing){stopTrace();togglePlay()}">${[0.5,1,2,4].map(x=>'<option value="'+x+'" '+(rate===x?'selected':'')+'>'+x+'×</option>').join('')}</select><b id=position class=right></b></div>
<input type=range min=0 id=scrub aria-label="Execution timeline" oninput="moveFrame(+this.value)">
<div class=panels><div class=editor><div id=file></div><div id=listing></div></div><div><div id=why aria-live=polite></div><div id=cells></div><div class=eyebrow>Current state</div><div id=memory></div></div></div>
<div id=lanes></div>
<p class=note>${l.m===7?'Logical SQL stages. The database may choose a different physical plan.':presets?'The browser calculates this example from your inputs.':'Guided example with selected execution steps.'} Highlighted lines show the current operation. Click a visited or upcoming line to jump to it. Timing is simulated. Playback at 1× advances one step per second.</p>
</div></section><div class="card pad"><h3>Think it through</h3>${esc(l.reflect)}</div>`
if(presets)for(let e of main.querySelectorAll('input[type=text]')){
e.oninput=()=>{stopTrace();$('#work').hidden=true;$('#err').textContent='Apply to recalculate the trace.'}
e.onkeydown=ev=>{if(ev.key==='Enter')buildTrace()}}
buildTrace()
}
function fixture(j){$('#values').value=examples[selected][j];if($('#target'))$('#target').value=selected===7?3:j?8:7;buildTrace()}
function buildTrace(){
stopTrace();$('#err').textContent=''
try{runData=trace(selected,$('#values')?.value,$('#target')?.value,$('#variant')?.selectedIndex)}
catch(e){$('#err').textContent=e.message;$('#work').hidden=true;return}
$('#work').hidden=false
$('#scrub').max=runData.steps.length-1
let m=lessons[selected].m
$('#file').textContent=(m===7?'SQL':m===9?'Java':m>=10?'Rust':'Kotlin')+'  /  '+lessons[selected].title
$('#listing').innerHTML=runData.code.map((s,j)=>`<button onclick="jump(${j+1})" ${runData.steps.some(x=>x.line===j+1)?'':'disabled'}><span>${j+1}</span><code>${esc(s).replace(/\b(val|var|return|while|if|else|for|in|let|fun|match|SELECT|FROM|WHERE|GROUP BY|HAVING|LEFT JOIN|async|launch|try|finally)\b/g,'<strong>$1</strong>')}</code></button>`).join('')
moveFrame(0)
}
function jump(l){let a=runData.steps.findIndex((s,j)=>s.line===l&&j>frame);moveFrame(a<0?runData.steps.findIndex(s=>s.line===l):a)}
function moveFrame(n){stopTrace();frame=n;paint()}
function togglePlay(){
if(playing)stopTrace()
else{if(frame===runData.steps.length-1)frame=0;playing=setInterval(()=>{frame++;if(frame===runData.steps.length-1)stopTrace();paint()},1000/rate)}
paint()
}
function paint(){
let steps=runData.steps,s=steps[frame],v=s.vars,last=frame===steps.length-1,old=steps[frame-1]?.vars||{}
$('#play').textContent=playing?'Pause':last?'Replay':'Play'
$('#prev').disabled=!frame;$('#step').disabled=last;$('#scrub').value=frame
$('#position').textContent='Step '+(frame+1)+' / '+steps.length+' · '+(s.ms===null?'t = '+frame+' ticks':s.ms+' ms')+' (simulated)'
;[...$('#listing').children].forEach((b,j)=>b.classList.toggle('lit',j+1===s.line))
$('#why').innerHTML='<div class=eyebrow>Line '+s.line+(s.actor?' · '+s.actor:'')+(last?' · Complete':'')+'</div>'+esc(s.why)
$('#cells').innerHTML=s.a.length?'<div class=flex>'+s.a.map((x,j)=>{
let flags=Object.keys(v).filter(k=>['low','high','mid','left','right'].includes(k)&&v[k]===j)
return '<div class="cell '+(s.focus.includes(j)?'hot':j<(v.low??v.left??0)||j>=(v.high??((v.right??99)+1))?'out':'')+'"><small>'+j+'</small><b>'+esc(String(x))+'</b><small>'+flags.join(' · ')+'</small></div>'}).join('')+'</div>':''
$('#memory').innerHTML=Object.entries(v).map(([k,x])=>'<div class="'+(old[k]!==x?'changed':'')+'"><small>'+esc(k)+'</small><b>'+esc(String(x))+'</b></div>').join('')
let actors=[...new Set(steps.map(x=>x.actor).filter(Boolean))]
$('#lanes').innerHTML=actors.length?'<div class=eyebrow>Execution order</div>'+actors.map(k=>'<div class="flex lane"><b>'+k+'</b>'+steps.map((x,j)=>x.actor===k?'<button class="'+(j===frame?'now':j<frame?'past':'')+'" onclick="moveFrame('+j+')" aria-label="'+k+' step '+(j+1)+'">'+(j+1)+'</button>':'<span></span>').join('')+'</div>').join(''):''
}
