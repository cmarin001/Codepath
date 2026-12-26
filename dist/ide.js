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
    playLabel('Play')
  }
  function playLabel(word){const play=$('#idePlay');if(play)play.innerHTML=icon(word.toLowerCase(),14)+' <span>'+word+'</span>'}
  // What one key does to the text: put `put` over [from,to) and select [at,end]. Null leaves the key to the browser.
  function edit(v,from,to,key,{tab=4,pairs=true}={}){
    const pad=' '.repeat(tab),start=from?v.lastIndexOf('\n',from-1)+1:0
    const tail=v.indexOf('\n',to>from&&v[to-1]==='\n'?to-1:to),stop=tail<0?v.length:tail,old=v.slice(start,stop)
    const swap=(from,to,put,at,end=at)=>({from,to,put,at,end})
    const lines=fn=>{
      const put=old.split('\n').map(fn).join('\n')
      if(put===old)return null
      return from===to?swap(start,stop,put,Math.max(start,from+put.length-old.length)):swap(start,stop,put,start,start+put.length)
    }
    const before=v.slice(start,from),next=v[to]||''
    if(key==='Tab')return v.slice(from,to).includes('\n')?lines(l=>l&&pad+l):swap(from,to,pad,from+tab)
    if(key==='Untab')return lines(l=>l.replace(RegExp('^ {1,'+tab+'}'),''))
    if(key==='Comment'){
      const all=old.split('\n').filter(l=>l.trim()).every(l=>/^\s*\/\//.test(l))
      return lines(l=>all?l.replace(/^(\s*)\/\/ ?/,'$1'):l.trim()?l.replace(/^\s*/,'$&// '):l)
    }
    if(key==='Enter'){
      const base='\n'+before.match(/^\s*/)[0],open=before.trimEnd().endsWith('{')
      return swap(from,to,base+(open?pad:'')+(open&&next==='}'?base:''),from+base.length+(open?tab:0))
    }
    if(key==='}'&&from===to&&before&&!before.trim()&&next!=='}')return swap(Math.max(start,from-tab),to,'}',Math.max(start,from-tab)+1)
    if(!pairs)return null
    const close={'(':')','[':']','{':'}','"':'"'}
    if(key==='Backspace')return from===to&&from&&close[v[from-1]]===next&&next?swap(from-1,to+1,'',from-1):null
    if(from===to&&next===key&&[')',']','}','"'].includes(key))return swap(from,to,'',from+1)
    if(!close[key])return null
    if(from<to)return swap(from,to,key+v.slice(from,to)+close[key],from+1,to+1)
    if(/[^\s)\]},;]/.test(next)||key==='"'&&/[\w"\\]/.test(v[from-1]||''))return null
    return swap(from,to,key+close[key],from+1)
  }
  // Set every line at the depth of its brackets.
  function tidy(v,tab=4){
    let depth=0
    return v.split('\n').map(line=>{
      const text=line.trim(),bare=text.replace(/\/\/.*|"(?:\\.|[^"\\])*"/g,'')
      const lead=bare.match(/^[)\]}]*/)[0].length,put=text&&' '.repeat(Math.max(0,depth-lead)*tab)+text
      depth=Math.max(0,depth+(bare.match(/[([{]/g)||[]).length-(bare.match(/[)\]}]/g)||[]).length)
      return put
    }).join('\n')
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
    const embedded=host!==main,H=embedded?'h3':'h2'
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
    <div class="ideGrid benchFrame">
      <div class="ideHead benchBar"><b class="ideFile" translate="no">${icon('code',18)} Main.kt</b><span id="ideSaved"></span>
      <div class="benchTools"><button type="button" class="benchTool" id="ideTidy" title="Tidy">${icon('tidy',18)}<span>Tidy</span></button><button type="button" class="benchTool" id="ideCopy" title="Copy">${icon('copy',18)}<span>Copy</span></button><button type="button" class="benchTool" id="ideDownload" title="Download .kt">${icon('save',18)}<span>Download .kt</span></button><button type="button" class="benchTool" id="ideReset" title="Reset code">${icon('review',18)}<span>Reset code</span></button><button type="button" class="benchTool" id="ideUndo" title="Undo reset" hidden>${icon('undo',18)}<span>Undo reset</span></button>${bench.tools('ide')}</div>
      <label><input type="checkbox" id="ideLive" ${drafts.live!==false?'checked':''}> Live</label>
      <button class="primary" id="ideRun">${icon('play',14)} Run</button></div>
    <div class="ideLeft">
      <div class="ideEdit">
        <div id="ideLines" role="group" aria-label="Breakpoints"></div>
        <div id="ideSource"><pre id="ideMirror" aria-hidden="true" translate="no"></pre><textarea aria-label="Kotlin" aria-describedby="ideKeysHelp" id="ideCode" rows="16" maxlength="8000" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"></textarea></div>
      </div>
      <div class="benchKeys ideKeys"><button type="button" id="ideIndent" aria-label="Indent">⇥</button>${['{','}','(',')','[',']','"','=','<','>','.'].map(k=>`<button type="button" translate="no" data-key="${esc(k)}">${esc(k)}</button>`).join('')}</div>
    </div>
    <div class="ideRight">
      <section><div class="flex between"><${H}>Standard input</${H}><span class="small">One value per line</span></div>
      <textarea aria-label="Standard input" id="ideInput" maxlength="2000" rows="2" autocapitalize="off" spellcheck="false" translate="no"></textarea></section>
      <section><div class="flex between"><${H}>Console</${H}><span class="flex"><span id="ideStatus"></span><button type="button" class="benchTool" id="ideCopyOut" title="Copy output">${icon('copy',18)}<span class="svHide">Copy output</span></button></span></div>
      <pre id="ideOutput" translate="no" tabindex="0" role="region" aria-label="Console"></pre><button class="error" id="ideError" hidden></button><p class="svHide" role="status" id="ideSay"></p></section>
      <section>
        <div class="flex between"><${H}>Debugger</${H}><b id="ideStep"></b></div>
        <input type="range" min="0" value="0" id="ideSlider" aria-label="Execution timeline">
        <div class="flex ideControls">${[['ideFirst','First step','first'],['ideBack','Back','prev'],['idePlay','Play'],['ideNext','Step','next'],['ideEnd','End','step']].map(([i,t,g])=>g?`<button type="button" id="${i}" title="${t}" aria-label="${t}">${icon(g,16)}</button>`:`<button type="button" id="${i}"></button>`).join('')}</div>
        <div id="ideAction"></div><div id="ideArray" translate="no"></div><div id="ideVars" translate="no"></div>
      </section>
    </div>
    <div class="ideFoot"><span id="ideCursor"></span><span id="ideLength"></span><span class="ideHint" id="ideHint">Ctrl + Enter · Run</span></div></div>
    <p class="small ideTip">Select a line number to pause playback there. Change the code or input to rerun. The console follows the selected step.</p>
    <details class="card ideCard"><summary>Keyboard shortcuts</summary><dl class="ideKeymap" id="ideKeysHelp">${[['Ctrl + Enter','Run the program'],['Tab · Shift + Tab','Indent or move back the selected lines'],['Ctrl + /','Turn the selected lines into comments, or back'],['F9','Set or remove a pause on this line'],['Ctrl + Z','Undo'],['Esc, Tab','Leave the editor with the keyboard']].map(([k,t])=>`<div><dt translate="no">${k}</dt><dd>${t}</dd></div>`).join('')}</dl></details>
    <section class="card ideCard"><div class="flex between wraptext"><${H}>Example checks</${H}><b id="ideScore"></b></div>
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
    code.setSelectionRange(0,0)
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
    // `aloud`: a run that the learner asked for is also told to a screen reader. A live run is not, or it would speak at every pause.
    function execute(aloud){
      stop()
      result=runKotlin(code.value,stdin.value.split('\n'))
      const checks=check(code.value,cases)
      $('#ideScore').textContent=checks.filter(x=>x.pass).length+' / '+checks.length
      $('#ideTests').innerHTML=checks.map((x,k)=>`<button class="ideCase" data-index="${k}"><strong class="${x.pass?'done':'error'}">${x.pass?'Passed':'Failed'}</strong>
        <span><small>Input</small><code translate="no">${esc(x.input.replaceAll('\n',' ↵ '))}</code></span>
        <span><small>Expected</small><code translate="no">${esc(x.expected)}</code></span>
        <span><small>Actual</small><code translate="no">${esc(x.actual||'∅')}</code></span></button>`).join('')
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
      if(aloud===true)$('#ideSay').textContent=error?localeText('Stopped')+'. '+localeText('Line '+error.line)+'. '+localeText(error.message):localeText('Complete')+'. '+result.output.slice(-5).join(', ')
    }
    function changed(){
      stop();save()
      result=null
      drawSource()
      for(const k of ['ideOutput','ideTests','ideScore','ideAction','ideArray','ideVars','ideStep']) $('#'+k).textContent=''
      $('#ideError').hidden=true
      $('#ideStatus').textContent=drafts.live?'Running…':'Run to update'
      document.querySelectorAll('.ideControls button,#ideSlider').forEach(el=>el.disabled=true)
      if(drafts.live)wait=setTimeout(execute,bench.values.delay)
    }
    // Goes through the browser's own typing, so Ctrl + Z can take it back.
    function put(e){
      if(!e)return false
      code.focus();code.setSelectionRange(e.from,e.to)
      const done=e.put===''&&e.from===e.to||document.execCommand(e.put?'insertText':'delete',false,e.put)
      if(!done){code.setRangeText(e.put,e.from,e.to,'end');changed()}
      code.setSelectionRange(e.at,e.end);cursor()
      return true
    }
    const press=key=>put(edit(code.value,code.selectionStart,code.selectionEnd,key,{tab:bench.values.tab,pairs:bench.values.pairs==='on'}))
    function cursor(){
      const before=code.value.slice(0,code.selectionStart).split('\n')
      $('#ideCursor').textContent='Line '+before.length+' · Column '+(before.at(-1).length+1)
      $('#ideLength').textContent=code.value.length+' / 8000'
    }
    let loose=false
    const hint=text=>{$('#ideHint').textContent=text}
    code.onkeydown=e=>{
      if(e.isComposing)return
      const ctrl=e.metaKey||e.ctrlKey,free=loose
      loose=false;if(free)hint('Ctrl + Enter · Run')
      let done=false
      if(ctrl&&e.key==='Enter'){execute(true);done=true}
      else if(ctrl&&e.key==='/')done=press('Comment')
      else if(ctrl&&e.key.toLowerCase()==='s'){save();done=true}
      else if(e.key==='F9'){mark(code.value.slice(0,code.selectionStart).split('\n').length);done=true}
      // The first Esc lets Tab leave the editor. The second one is for the window around it.
      else if(e.key==='Escape'&&!free){loose=done=true;hint('Tab leaves the editor now')}
      else if(e.key==='Tab')done=!free&&press(e.shiftKey?'Untab':'Tab')
      else if(!ctrl&&!e.altKey&&!(e.key==='Enter'&&e.shiftKey))done=['Enter','Backspace','(','[','{','"',')',']','}'].includes(e.key)&&press(e.key)
      if(done)e.preventDefault()
    }
    code.oninput=stdin.oninput=changed
    code.onkeyup=code.onclick=code.onselect=cursor
    code.onblur=()=>{loose=false;hint('Ctrl + Enter · Run')}
    document.querySelectorAll('.ideKeys [data-key]').forEach(b=>b.onclick=()=>{const k=b.dataset.key;press(k)||put({from:code.selectionStart,to:code.selectionEnd,put:k,at:code.selectionStart+1,end:code.selectionStart+1})})
    bench.changed=()=>{if(result)drawSource()}
    code.onscroll=sync
    $('#ideLive').onchange=()=>{save();if(drafts.live)execute();else if(!result){clearTimeout(wait);$('#ideStatus').textContent='Run to update'}}
    $('#ideRun').onclick=()=>execute(true)
    $('#ideIndent').onclick=()=>press('Tab')
    $('#ideTidy').onclick=()=>{const text=tidy(code.value,bench.values.tab);if(text!==code.value)put({from:0,to:code.value.length,put:text,at:0,end:0})}
    $('#ideCopy').onclick=e=>bench.copy(code.value,e.currentTarget)
    $('#ideCopyOut').onclick=e=>bench.copy(result?.output.join('\n')||'',e.currentTarget)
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
    $('#ideLines').onclick=e=>mark(+e.target.dataset.line)
    function mark(n){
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
      playLabel('Pause')
      timer=setInterval(()=>{
        renderStep(pos+1,true)
        if(pos>=result.frames.length-1||points.has(result.frames[pos].line))stop()
      },bench.values.play)
    }
    // With wrapped lines the row heights depend on the width.
    if(globalThis.ResizeObserver)new ResizeObserver(()=>{if(result&&code.isConnected&&bench.values.wrap==='on')drawSource()}).observe(code)
    playLabel('Play');save();execute();cursor()
  }
  function sync(){
    $('#ideMirror').style.transform=`translate(${-code.scrollLeft}px,${-code.scrollTop}px)`
    $('#ideLines').scrollTop=code.scrollTop
  }
  const top=n=>$('#ideMirror').children[n-1]?.offsetTop||0
  function focusLine(n){
    const lines=code.value.split('\n')
    const offset=lines.slice(0,n-1).reduce((a,v)=>a+v.length+1,0)
    code.focus();code.setSelectionRange(offset,offset+(lines[n-1]?.length||0))
    code.scrollTop=Math.max(0,top(n)-code.clientHeight/2)
  }
  function drawSource(){
    const rows=code.value.split('\n')
    const at=result?.error&&pos===result.frames.length-1?result.error.line:result?.frames[pos]?.line
    const re=/\/\/.*|"(?:\\.|[^"\\])*"|\b(?:fun|val|var|return|if|else|when|for|while|in|until|true|false|null|Int|Long|Boolean|String)\b|\b\d+L?\b/g
    const wraps=bench.values.wrap==='on',mirror=$('#ideMirror')
    code.wrap=wraps?'soft':'off';mirror.style.width=wraps?code.clientWidth+'px':''
    mirror.innerHTML=rows.map((text,j)=>{
      let html='',from=0
      for(const m of text.matchAll(re)){
        html+=esc(text.slice(from,m.index))+'<span class="tok'+(m[0][0]==='/'?'Comment':m[0][0]==='"'?'String':/^\d/.test(m[0])?'Num':'Word')+'">'+esc(m[0])+'</span>'
        from=m.index+m[0].length
      }
      return '<div class="'+(at===j+1?result.error&&pos===result.frames.length-1?'errLine':'nowLine':'')+'">'+html+esc(text.slice(from))+'</div>'
    }).join('')
    $('#ideLines').innerHTML=rows.map((_,i)=>`<button type="button" tabindex="-1" data-line="${i+1}" ${wraps?`style="height:${mirror.children[i].offsetHeight}px"`:''} aria-label="${localeText('Breakpoint')} ${i+1}" aria-pressed="${points.has(i+1)}" class="${i+1===at?'at':''}">${i+1}</button>`).join('')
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
      const y=top(f.line)
      if(y<code.scrollTop||y+42>code.scrollTop+code.clientHeight)code.scrollTop=Math.max(0,y-code.clientHeight/2)
    }
  }
  return {open,show,stop,supports,programs,check,edit,tidy,embed:(host,i)=>show(host,programs.find(p=>p[0]===i))}
})()
