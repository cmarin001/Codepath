const liveIDE = (() => {
  // Each fixture is a separate run with its own stdin and expected stdout.
  const programs = [
    [0,`fun main() {
    val attempts = readln().toInt()
    val fee = readln().toInt()
    println(attempts * fee)
}`,[['3\n20','60'],['0\n20','0'],['7\n4','28']]],
    [1,`fun total(cents: Int, count: Int): Int {
    require(count >= 0)
    return cents * count
}

fun main() {
    println(total(readln().toInt(), readln().toInt()))
}`,[['12\n3','36'],['5\n-1',null],['7\n0','0']]],
    [2,`fun main() {
    val balance = readln().toInt()
    val result = when {
        balance < 0 -> "debt"
        balance == 0 -> "empty"
        else -> "credit"
    }
    println(result)
}`,[['-1','debt'],['0','empty'],['1','credit']]],
    [3,`fun amount(value: Int?) = value ?: 10

fun main() {
    val text = readln()
    val value = if (text == "null") null else text.toInt()
    println(amount(value))
}`,[['null','10'],['0','0'],['21','21']]],
    [4,`fun main() {
    val count = readln().toInt()
    var sum = 0
    for (i in 0 until count) {
        val value = readln().toInt()
        if (value > 0) {
            sum += value
        }
    }
    println(sum)
}`,[['3\n2\n-3\n4','6'],['0','0'],['2\n-1\n-3','0']]],
    [7,`fun main() {
    val a = listOf(1, 3, 3, 6, 9)
    val target = readln().toInt()
    var low = 0
    var high = a.size
    while (low < high) {
        val mid = low + (high - low) / 2
        if (a[mid] < target) {
            low = mid + 1
        } else {
            high = mid
        }
    }
    println(low)
}`,[['3','1'],['4','3'],['10','5'],['0','0']]],
    [8,`fun main() {
    val a = listOf(1, 2, 4, 4, 5)
    val target = readln().toLong()
    var left = 0
    var right = a.lastIndex
    while (left < right) {
        val sum = a[left].toLong() + a[right]
        if (sum == target) {
            println(true)
            return
        }
        if (sum < target) left++ else right--
    }
    println(false)
}`,[['7','true'],['8','true'],['2','false'],['10','false']]],
    [-1,`fun main() {
    val name = readln()
    println("Hello, $name!")
}`,[['Codepath','Hello, Codepath!']]]
  ]
  if (typeof companions !== 'undefined') {
    programs.push(...companions)
    programs.sort(([a],[b])=>(a<0?999:a)-(b<0?999:b))
  }
  const key = (globalThis.accountPrefix||'')+'codepath-live-kotlin-v1'
  let drafts={}
  try { drafts=JSON.parse((globalThis.progressStore||localStorage).getItem(key)||'{}') } catch {}
  let lesson=programs.some(p=>p[0]===drafts.last)?drafts.last:7
  let wait, timer, result, pos, points, previous, code, stdin
  function stop(){
    clearTimeout(wait)
    clearInterval(timer)
    timer=null
    const play=$('#idePlay')
    if(play) play.textContent='Play'
  }
  const supports = i=>programs.some(p=>p[0]===i)
  function open(i){
    if(supports(i))lesson=i
    if(d.open)d.close()
    go(7)
  }
  function check(src, cases){
    return cases.map(([input,expected])=>{
      const r=runKotlin(src,input.split('\n'))
      const actual=r.error?.message??r.output.join('\n')
      const pass=expected===null?r.error?.message==='IllegalArgumentException':!r.error&&actual===expected
      return {input,expected:expected??'IllegalArgumentException',actual,pass}
    })
  }
  function show(host=main,custom=null){
    stop()
    const [id,starter,cases,goal]=custom||programs.find(p=>p[0]===lesson)
    const embedded=host!==main
    const challenge=typeof id==='string'
    const draftKey=(globalThis.accountPrefix||'')+'codepath-draft-'+id
    let draft=drafts[id]
    if(challenge){
      try{draft=JSON.parse((globalThis.progressStore||localStorage).getItem(draftKey)||'null')||draft}catch{}
    }
    points=new Set(draft?.points||[])
    previous=null
    host.innerHTML=`<section id="ide">
    ${embedded?'<h3>Live IDE</h3>':`<div class="flex between wraptext"><h1>Live IDE</h1><div class="flex wraptext">
    <select id="ideLesson" aria-label="Choose a coding exercise">${programs.map(([k])=>`<option value="${k}" ${k===id?'selected':''}>${k<0?'Playground':lessons[k].title}</option>`).join('')}</select>
    ${id>=0?'<button class="outline" id="ideTask">Open exercise</button>':''}<button class="outline" onclick="go(8)">Coding drills</button></div></div>`}
    ${goal?'<p class="small">Kotlin model · Explore this part of the lesson here. Use the target toolchain for the complete assignment.</p>':''}
    ${challenge?'':`<p class="ideGoal">${esc(goal||(id<0?'Experiment with a short Kotlin program.':lessons[id].skill))}</p>`}
    <div class="ideGrid">
    <div class="ideLeft">
      <div class="ideHead flex between"><b translate="no">Main.kt</b><span id="ideSaved"></span>
      <label><input type="checkbox" id="ideLive" ${drafts.live!==false?'checked':''}> Live</label>
      <button class="primary" id="ideRun">${icon('play',14)} Run</button></div>
      <div class="ideEdit" translate="no">
        <div id="ideLines"></div>
        <div id="ideSource"><pre id="ideMirror" aria-hidden="true"></pre><textarea aria-label="Kotlin" id="ideCode" rows="16" maxlength="8000" wrap="off" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"></textarea></div>
      </div>
      <div class="ideFoot flex wraptext"><button id="ideIndent">Indent</button><button id="ideReset">Reset code</button><button id="ideUndo" hidden>Undo reset</button><button id="ideDownload">Download .kt</button><span>Ctrl + Enter</span></div>
    </div>
    <div class="ideRight">
      <section class="card ideCard"><div class="flex between"><h3>Standard input</h3><span class="small">One value per line</span></div>
      <textarea aria-label="Standard input" id="ideInput" maxlength="2000" rows="2" autocapitalize="off" spellcheck="false"></textarea>
      <div class="flex between"><h3>Console</h3><span id="ideStatus" role="status"></span></div>
      <pre id="ideOutput" translate="no"></pre><button class="error" id="ideError" hidden></button></section>
      <section class="card ideCard">
        <div class="flex between"><h3>Debugger</h3><b id="ideStep"></b></div>
        <input type="range" min="0" value="0" id="ideSlider" aria-label="Execution timeline">
        <div class="flex between ideControls"><button id="ideFirst">First step</button><button id="ideBack">Back</button><button id="idePlay">Play</button><button id="ideNext">Step</button><button id="ideEnd">End</button></div>
        <div id="ideAction"></div><div id="ideArray" translate="no"></div><div id="ideVars" translate="no"></div>
      </section>
    </div></div>
    <p class="small ideTip">Select a line number to pause playback there. Change the code or input to rerun. The console follows the selected step.</p>
    <section class="card ideCard"><div class="flex between wraptext"><h3>Example checks</h3><b id="ideScore"></b></div>
    <p class="small">${challenge?'Select a case to load its input. Submit to run extra checks and record your result.':'Select a case to load its input. These checks are separate from lesson progress.'}</p>
    <div id="ideTests"></div></section>
    <details class="card ideCard"><summary>Supported Kotlin features</summary>
    <p>This browser interpreter supports a Kotlin subset. It skips full type checking and uses safe integers. It cannot run imports, libraries, threads or coroutines.</p>
    <code>fun · val · var · if / else · when { } · while · for · until · .. · listOf · intArrayOf · IntArray · a[i] = x · .copyOf() · .size · .lastIndex · .length · .toInt() · .toLong() · require · readln · println · return · ?:</code>
    <p>Use one statement per line or separate statements with semicolons. Each run stops after 500 trace events. Download Main.kt for a full Kotlin compiler.</p></details>
    </section>`
    code=$('#ideCode');stdin=$('#ideInput')
    code.value=draft?.source??starter
    stdin.value=draft?.input??cases[0][0]
    function save(){
      if(!challenge)drafts.last=id
      drafts.live=$('#ideLive').checked
      const now={source:code.value,input:stdin.value,points:[...points]}
      if(!challenge)drafts[id]=now
      try{
        if(challenge){
          if(code.value===starter&&stdin.value===cases[0][0]&&!points.size)(globalThis.progressStore||localStorage).removeItem(draftKey)
          else (globalThis.progressStore||localStorage).setItem(draftKey,JSON.stringify(now))
        }
        (globalThis.progressStore||localStorage).setItem(key,JSON.stringify(drafts));$('#ideSaved').textContent=globalThis.progressStore?'Draft updated':'Saved locally'}
      catch{$('#ideSaved').textContent='Session only'}
    }
    function execute(){
      stop()
      result=runKotlin(code.value,stdin.value.split('\n'))
      const checks=check(code.value,cases)
      $('#ideScore').textContent=checks.filter(x=>x.pass).length+' / '+checks.length
      $('#ideTests').innerHTML=checks.map((x,k)=>`<button class="ideCase" data-index="${k}"><strong class="${x.pass?'done':'error'}">${x.pass?'Passed':'Failed'}</strong>
        <span>Input</span><code>${esc(x.input.replaceAll('\n',' ↵ '))}</code>
        <span>Expected</span><code>${esc(x.expected)}</code>
        <span>Actual</span><code>${esc(x.actual||'∅')}</code></button>`).join('')
      $('#ideTests').querySelectorAll('button').forEach((el,k)=>el.onclick=()=>{
        stdin.value=cases[k][0];save();execute();stdin.focus()
      })
      const error=result.error
      const err=$('#ideError')
      err.hidden=!error
      err.textContent=error?'Line '+error.line+' · '+error.message:''
      err.onclick=()=>focusLine(error.line)
      $('#ideStatus').textContent=error?'Stopped':'Complete'
      $('#ideSlider').max=Math.max(0,result.frames.length-1)
      renderStep(result.frames.length-1,false)
    }
    function changed(){
      stop();save()
      result=null
      drawSource()
      for(const k of ['ideOutput','ideTests','ideScore','ideAction','ideArray','ideVars','ideStep']) $('#'+k).textContent=''
      $('#ideError').hidden=true
      $('#ideStatus').textContent=drafts.live?'Running…':'Run to update'
      document.querySelectorAll('.ideControls button,#ideSlider').forEach(el=>el.disabled=true)
      if(drafts.live)wait=setTimeout(execute,340)
    }
    function indent(prefix){
      code.setRangeText(prefix,code.selectionStart,code.selectionEnd,'end')
      code.focus();changed()
    }
    code.onkeydown=e=>{
      if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();execute()}
      else if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();indent('    ')}
      else if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){
        e.preventDefault()
        const before=code.value.slice(0,code.selectionStart).split('\n').pop()
        indent('\n'+before.match(/^\s*/)[0]+(before.trimEnd().endsWith('{')?'    ':''))
      }
    }
    code.oninput=stdin.oninput=changed
    code.onscroll=sync
    $('#ideLive').onchange=()=>{save();if(drafts.live)execute();else if(!result){clearTimeout(wait);$('#ideStatus').textContent='Run to update'}}
    $('#ideRun').onclick=execute
    $('#ideIndent').onclick=()=>indent('    ')
    $('#ideReset').onclick=()=>{
      previous={source:code.value,input:stdin.value,points}
      points=new Set();code.value=starter;stdin.value=cases[0][0]
      $('#ideUndo').hidden=false;save();execute()
    }
    $('#ideUndo').onclick=()=>{
      code.value=previous.source;stdin.value=previous.input;points=previous.points
      $('#ideUndo').hidden=true;save();execute()
    }
    $('#ideDownload').onclick=()=>{
      const link=document.createElement('a')
      link.href=URL.createObjectURL(new Blob([code.value],{type:'text/plain'}))
      link.download='Main.kt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
    }
    if(!embedded)$('#ideLesson').onchange=e=>open(+e.target.value)
    if(!embedded&&id>=0)$('#ideTask').onclick=()=>{if(!result&&drafts.live)execute();stop();practice(id)}
    $('#ideLines').onclick=e=>{
      const n=+e.target.dataset.line
      if(!n)return
      points.has(n)?points.delete(n):points.add(n)
      save();drawSource()
    }
    const seek=i=>{stop();renderStep(i,true)}
    $('#ideSlider').oninput=e=>seek(+e.target.value)
    $('#ideFirst').onclick=()=>seek(0)
    $('#ideBack').onclick=()=>seek(pos-1)
    $('#ideNext').onclick=()=>seek(pos+1)
    $('#ideEnd').onclick=()=>seek(result.frames.length-1)
    $('#idePlay').onclick=()=>{
      if(timer){stop();return}
      if(pos===result.frames.length-1){
        renderStep(0,true)
        if(points.has(result.frames[0].line))return
      }
      $('#idePlay').textContent='Pause'
      timer=setInterval(()=>{
        renderStep(pos+1,true)
        if(pos>=result.frames.length-1||points.has(result.frames[pos].line))stop()
      },650)
    }
    save();execute()
  }
  function sync(){
    $('#ideMirror').style.transform=`translate(${-code.scrollLeft}px,${-code.scrollTop}px)`
    $('#ideLines').scrollTop=code.scrollTop
  }
  function focusLine(n){
    const lines=code.value.split('\n')
    const offset=lines.slice(0,n-1).reduce((a,v)=>a+v.length+1,0)
    code.focus();code.setSelectionRange(offset,offset+(lines[n-1]?.length||0))
    code.scrollTop=Math.max(0,n*24-code.clientHeight/2)
  }
  function drawSource(){
    const rows=code.value.split('\n')
    const at=result?.error&&pos===result.frames.length-1?result.error.line:result?.frames[pos]?.line
    const re=/\/\/.*|"(?:\\.|[^"\\])*"|\b(?:fun|val|var|return|if|else|when|for|while|in|until|true|false|null|Int|Long|Boolean|String)\b|\b\d+L?\b/g
    $('#ideMirror').innerHTML=rows.map((text,j)=>{
      let html='',from=0
      for(const m of text.matchAll(re)){
        html+=esc(text.slice(from,m.index))+'<span class="tok'+(m[0][0]==='/'?'Comment':m[0][0]==='"'?'String':/^\d/.test(m[0])?'Num':'Word')+'">'+esc(m[0])+'</span>'
        from=m.index+m[0].length
      }
      return '<div class="'+(at===j+1?result.error&&pos===result.frames.length-1?'errLine':'nowLine':'')+'">'+html+esc(text.slice(from))+'</div>'
    }).join('')
    $('#ideLines').innerHTML=rows.map((_,i)=>`<button data-line="${i+1}" aria-label="Breakpoint ${i+1}" aria-pressed="${points.has(i+1)}" class="${i+1===at?'at':''}">${i+1}</button>`).join('')
    sync()
  }
  function arrayView(frame){
    if(!frame)return ''
    const vars=frame.vars
    const found=Object.entries(vars).find(([,v])=>Array.isArray(v))
    if(!found)return ''
    const [name,values]=found
    const labels=['low','mid','high','left','right','i']
    const read=frame.why.startsWith('Read index ')?Number(frame.why.slice(11)):-1
    const bound=vars.high===values.length
    const cells=Array.from({length:values.length+Number(bound)},(_,i)=>{
      const flags=labels.filter(k=>vars[k]===i)
      const excluded=i<(vars.low??vars.left??0)||i>=(vars.high??((vars.right??values.length-1)+1))
      const value=i===values.length?'∅':esc(String(values[i]))
      return `<div class="${i===read?'readingCell':excluded?'outsideCell':''}"><small>${i}</small><b>${value}</b><small>${flags.join(' ')}</small></div>`
    })
    return '<strong>'+esc(name)+'</strong>'+cells.join('')
  }
  function renderStep(i,scroll){
    const frames=result.frames
    pos=Math.max(-1,Math.min(frames.length-1,Math.max(i,0)))
    const f=frames[pos],prev=frames[pos-1]
    $('#ideSlider').value=Math.max(0,pos)
    $('#ideStep').textContent=(pos+1)+' / '+frames.length
    $('#ideOutput').textContent=f?.printed?result.output.slice(0,f.printed).join('\n')+'\n':'›'
    $('#ideAction').innerHTML=f?`<b>Line ${f.line}</b> · <span>${esc(f.why)}</span> <code>${esc(f.value)}</code>`:''
    $('#ideArray').innerHTML=arrayView(f)
    $('#ideVars').innerHTML=Object.entries(f?.vars||{}).map(([k,v])=>`<span class="${prev?.vars[k]!==v?'changed':''}">${esc(k)} = <b>${esc(JSON.stringify(v))}</b></span>`).join('')
    for(const key of ['ideSlider','idePlay','ideBack','ideFirst','ideNext','ideEnd'])$('#'+key).disabled=frames.length<2
    $('#ideFirst').disabled=$('#ideBack').disabled=pos<=0
    $('#ideNext').disabled=$('#ideEnd').disabled=pos===frames.length-1
    drawSource()
    if(scroll&&f){
      const y=(f.line-1)*24
      if(y<code.scrollTop||y+42>code.scrollTop+code.clientHeight)code.scrollTop=Math.max(0,y-code.clientHeight/2)
    }
  }
  return {open,show,stop,supports,programs,check,embed:(host,i)=>show(host,programs.find(p=>p[0]===i))}
})()
