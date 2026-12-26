const bank=(()=>{
  const key=(globalThis.accountPrefix||'')+'codepath-drills-v1',items=drills.items,limit=20
  const load=()=>{try{return JSON.parse((globalThis.progressStore||localStorage).getItem(key)||'{}')}catch{return {}}}
  const historyData=load()
  let pageIndex=0,query='',level='',filter='',mode='',group='',report='',stored=true
  function save(){
    try{(globalThis.progressStore||localStorage).setItem(key,JSON.stringify(historyData));stored=true}catch{stored=false}
  }
  const info=x=>historyData[x.id]||{}
  const pending=x=>info(x).due<=Date.now()
  const passed=x=>!!info(x).passed
  const status=x=>info(x).retry?'Struggling':pending(x)?'Due now':info(x).streak>=2?'Mastered':passed(x)?'Passed':info(x).started?'In progress':'New'
  const recommendation=()=>items.find(x=>info(x).retry)||items.filter(pending).sort((a,b)=>info(a).due-info(b).due)[0]||items.find(x=>info(x).started&&!passed(x))||items.find(x=>!passed(x))||items[0]
  const number=x=>'#'+String(x.id).padStart(4,'0')
  const title=x=>`<span>${number(x)}</span> ${esc(x.title)}`
  function banner(){
    const count=items.filter(passed).length
    return `<section class="card drillBanner"><div><h2>Coding drills</h2><p><b>${count} / 2000</b> <span>completed</span> · ${items.filter(pending).length} <span>due for review</span></p></div>
    <div class="flex wraptext"><button class="outline" onclick="go(8)">Browse all</button><button class="primary" onclick="go(8);bank.resume()">${historyData.last?'Resume':'Start coding'} ${number(items[historyData.last-1]||recommendation())}</button></div></section>`
  }
  function options(arr,selected){return arr.map((v,j)=>`<option value="${j}" ${selected===String(j)?'selected':''}>${esc(v)}</option>`).join('')}
  function show(){
    const next=recommendation()
    main.innerHTML=`<div class="flex between wraptext"><h1>Coding drills</h1><button class="outline" onclick="go(0)">Back to curriculum</button></div>
    <p class="drillIntro">2,000 Kotlin exercises. Combine a calculation, a filter and a report. Each exercise has separate code, tests and review dates.</p>
    <section class="card drillBanner">
      <div><div class="eyebrow">Up next</div><h2>${title(next)}</h2><p>${items.filter(passed).length} / 2000 <span>completed</span> · ${items.filter(pending).length} <span>due for review</span></p></div>
      <button class="primary" onclick="bank.open(${next.id})">${status(next)==='Struggling'?'Focused retry':pending(next)?'Review exercise':'Start exercise'}</button>
    </section>
    <section class="card drillFilters">
    <input id="drillSearch" type="search" placeholder="Search by title or number" aria-label="Search by title or number">
    <select id="drillGroup" aria-label="Calculation"><option value="">All calculations</option>${options(drills.rules.map(r=>r.name),group)}</select>
    <select id="drillFilter" aria-label="Filter"><option value="">All filters</option>${options(drills.filters.map(r=>r[0]),filter)}</select>
    <select id="drillReport" aria-label="Report"><option value="">All reports</option>${options(drills.reports.map(r=>r[0]),report)}</select>
    <select id="drillLevel" aria-label="Difficulty"><option value="">All levels</option>${options(['Easy','Medium','Hard'],level)}</select>
    <select id="drillStatus" aria-label="Progress"><option value="">All progress</option>${options(['New','In progress','Struggling','Passed','Due now','Mastered'],mode)}</select>
    <button class="purple" id="drillClear">Clear filters</button></section>
    <div id="drillList"></div>`
    $('#drillSearch').value=query
    function reset(){pageIndex=0;list()}
    $('#drillSearch').oninput=e=>{query=e.target.value;reset()}
    $('#drillGroup').onchange=e=>{group=e.target.value;reset()}
    $('#drillReport').onchange=e=>{report=e.target.value;reset()}
    $('#drillFilter').onchange=e=>{filter=e.target.value;reset()}
    $('#drillLevel').onchange=e=>{level=e.target.value;reset()}
    $('#drillStatus').onchange=e=>{mode=e.target.value;reset()}
    $('#drillClear').onclick=()=>{pageIndex=0;mode=level=query=report=filter=group='';show()}
    list()
  }
  function list(){
    const term=query.toLowerCase().trim(),searchId=/^#?\d+$/.test(term)?Number(term.replace('#','')):0
    const found=items.filter(x=>
      (!term||(searchId?x.id===searchId:(x.title+' '+localeText(x.title)).toLowerCase().includes(term)))&&
      (group===''||+group===x.k)&&(filter===''||+filter===x.f)&&(report===''||+report===x.m)&&
      (level===''||x.level===['Easy','Medium','Hard'][level])&&
      (mode===''||status(x)===['New','In progress','Struggling','Passed','Due now','Mastered'][mode]))
    const pages=Math.max(1,Math.ceil(found.length/limit))
    pageIndex=Math.max(0,Math.min(pages-1,pageIndex))
    const start=pageIndex*limit
    $('#drillList').innerHTML=`<div class="flex between wraptext drillPager"><b>${found.length} <span>matches</span></b><div class="flex">
    <button class="outline" ${!pageIndex?'disabled':''} onclick="bank.turn(-1)">Back</button>
    <select id="drillPage" aria-label="Page">${options(Array.from({length:pages},(_,i)=>String(i+1)+' / '+pages),String(pageIndex))}</select>
    <button class="outline" ${pageIndex===pages-1?'disabled':''} onclick="bank.turn(1)">Next</button></div></div>
    <section class="card">${found.slice(start,start+limit).map(x=>`<button class="row" onclick="bank.open(${x.id})"><span class="title">${members.mark('drill-'+x.id)}${title(x)}<br><small>${status(x)}${info(x).due?' · '+date(info(x).due):''}</small></span>
      <span class="tag ${x.level}">${x.level}</span><span class="meta">${x.time} min</span>${icon('next',16)}</button>`).join('')||'<p class="pad">No matching exercises yet.</p>'}</section>`
    $('#drillPage').onchange=e=>{pageIndex=+e.target.value;list()}
  }
  function open(id){
    const item=items[id-1]
    if(!item)return
    liveIDE.stop()
    history.replaceState(null,'','#drill-'+id)
    if(members.wall('drill-'+id))return
    const record=historyData[id]??={started:true,attempts:0,streak:0}
    historyData.last=id;save()
    const {rule,filter,report}=item

    main.innerHTML=`<section class="drillTask"><div class="flex between wraptext">
    <button class="purple" onclick="go(8)">← Coding drills</button><div class="flex"><span class="tag ${item.level}">${item.level}</span>${item.time} min · <b id="drillBadge">${status(item)}</b></div></div>
    ${ranked.banner('d'+id)}<h1>${title(item)}</h1>
    <div class="card drillBrief">
    <div><b>1 · Calculation</b><p>${esc(rule.task)}</p></div>
    <div><b>2 · Filter</b><p>${esc(filter[1])}</p></div>
    <div><b>3 · Report</b><p>${esc(report[1])}</p></div></div>
    <p class="small">Input starts with the row count. Each row uses three lines, x and y from 1 to 24 and a tag from 0 to 3. Preserve order. Print 0 if no rows qualify.</p>
    ${guide.drill(item)}
    <details><summary>Show hint</summary><p>${esc(report[2])}</p><p>Use prior for the previous input tag and seen for the number of retained rows.</p></details>

    <div id="drillIDE"></div>
    <section class="card pad">
    <h2>Reflect</h2><label for="drillNote">Which input would change the result if you applied the filter after the report?</label>
    <textarea rows="2" id="drillNote" maxlength="500"></textarea>
    <div class="flex between wraptext"><button class="primary" id="drillSubmit">Submit solution</button><button class="outline" id="drillNext">Next exercise</button></div>
    <div id="drillFeedback" role="status"></div><p class="small" id="drillSaved"></p></section></section>`
    liveIDE.show($('#drillIDE'),['drill-'+id,drills.code(item),drills.fixtures(item)])
    const note=$('#drillNote')
    note.value=record.note||''
    const saved=()=>{$('#drillSaved').textContent=stored?'':'Browser storage unavailable. Progress is temporary.'}
    saved()
    note.oninput=()=>{record.note=note.value;save();saved()}
    $('#drillNext').onclick=()=>open(id===items.length?1:id+1)
    const feedback=$('#drillFeedback')
    $('#ideCode').addEventListener('input',()=>feedback.replaceChildren())
    $('#drillSubmit').onclick=()=>{
      const code=$('#ideCode').value
      const checks=liveIDE.check(code,[...drills.fixtures(item),...drills.fixtures(item,true)])
      const fail=checks.find(r=>!r.pass)
      globalThis.saga?.react?.(fail?'retry':'win')
      record.attempts++
      record.retry=!!fail
      if(fail){
        record.streak=0
        delete record.due
        feedback.innerHTML=`<p class="error">${checks.filter(c=>c.pass).length} / ${checks.length} · <span>Try this concept again</span></p><p>Input</p><code>${esc(fail.input.replaceAll('\n',' ↵ '))}</code><p>Expected</p><code>${esc(fail.expected)}</code><p>Actual</p><code>${esc(fail.actual||'∅')}</code><p>${esc(report[2])}</p><button class="outline" id="replayFailure">Debug this case</button>`
        feedback.innerHTML+=ranked.defeat('d'+id)
        $('#replayFailure').onclick=()=>{
          const input=$('#ideInput')
          input.value=fail.input;input.dispatchEvent(new Event('input'));$('#ideRun').click()
          $('#ideFirst').click();input.focus()
        }
      }else{
        if(!record.due||pending(item)){
          record.streak=Math.min(5,record.streak+1)
          record.due=Date.now()+day*[1,3,7,14,30][record.streak-1]
        }
        record.passed=true
        const reward=ranked.award('d'+id)
        const suggested=recommendation()
        feedback.innerHTML=`<p class="done">${checks.length} / ${checks.length} · <span>Passed</span></p><p><span>Next review on</span> ${date(record.due)}</p>${reward}
        <button class="purple" onclick="bank.open(${suggested.id})"><span>Up next</span> ${title(suggested)}</button>`
      }
      $('#drillBadge').textContent=status(item)
      save();saved()
    }
    scrollTo(0,0)
  }
  return {hasPass:id=>!!historyData[id]?.passed,show,open,banner,resume:()=>open(historyData.last||recommendation().id),turn:step=>{pageIndex+=step;list()}}
})()
