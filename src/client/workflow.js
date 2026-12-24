const workflow=(()=>{
 const extra={empty:['Empty slot','branch'],order:['Order','server'],stock:['Inventory','db'],pay:['Payment','key'],ship:['Shipping','queue']}
 const tabs=['My design','Bottlenecks','Circuit breaker','Saga']
 const settings=[{}, {rate:300,hit:20,workers:12,latency:100},{enabled:false,outage:6,threshold:2},{enabled:false,fault:2}]
 const descriptions=['Follow a request through the current mission. Edit the diagram to fix a blocked step.','Change the incoming load and find the first setting where the queue grows.','Compare ten calls to a partner that starts offline. The breaker skips two attempts after opening.','Follow order O42 across services. Compare the same failure with and without compensating actions.']
 const labels=[[],['Read rate /s','Cache hits %','DB slots','Query ms'],['Circuit breaker','First calls offline','Timeout threshold'],['Saga recovery','Failure point']]
 const limits={rate:[1,5000],hit:[0,100],workers:[1,100],latency:[1,3000],outage:[0,10],threshold:[1,5]}
 let board,tab=0,index=0,timer,run,prev,speed=1,ro
 const label=k=>(parts[k]||extra[k])[0]
 function pause(){clearInterval(timer);timer=null;if($('#wfplay'))$('#wfplay').textContent=index===run?.frames.length-1?'Replay':'Play'}
 function stop(){messaging.stop();pause();ro?.disconnect()}
 function open(context){
  stop();board=context;if(location.hash==='#era-messages'){messages();return}tab=location.hash==='#era-flow'?1:0;prev=null;history.replaceState(null,'','#era-flow');draw();scrollTo(0,0)
 }
 function messages(){stop();messaging.open(board.mark,board)}
 function select(n){history.replaceState(null,'','#era-flow');tab=n;prev=null;draw()}
 function config(){
  if(!tab)return `<b>${missions[board.i].title}</b>${options('mode','Test scenario',board.options,board.mode)}<button class=outline onclick="workflow.back()">Edit design</button>`
  return Object.entries(settings[tab]).map(([k,v],j)=>{
   const title=labels[tab][j]
   if(k==='enabled')return options(k,title,['Disabled','Enabled'],Number(v))
   if(k==='fault')return options(k,title,['No failure','Payment declined','Shipment rejected','Shipment rejected + void timeout'],v)
   return `<label>${title}<input name="${k}" type=number value="${v}" min="${limits[k][0]}" max="${limits[k][1]}" required></label>`
  }).join('')
 }
 function options(k,title,list,v){return `<label>${title}<select name="${k}">${list.map((s,j)=>'<option value="'+j+'" '+(v===j?'selected':'')+'>'+s+'</option>').join('')}</select></label>`}
 function apply(e){
  e.preventDefault()
  const form=new FormData(e.target)
  const current=tab?settings[tab]:board
  for(let [k,v] of form)current[k]=k==='enabled'?!!+v:+v
  prev=run.stats;draw();play()
 }
 function draw(){
  stop();index=0
  run=tab?[null,simulateLoad,simulateBreaker,simulateSaga][tab](settings[tab]):simulateBoard(board.i,board.b,board.mode)
  let j=0
  const graph=(run.columns||run.nodes.map(()=>1)).map(n=>'<div class=wcol>'+Array.from({length:n},()=>{
   const pos=j++,k=run.nodes[pos],isExtra=extra[k]
   return `<button class="wnode" data-id="${pos}" onclick="workflow.jump(${pos})">${board.mark(isExtra?({server:'api',db:'db',key:'guard',queue:'queue',branch:'router'})[isExtra[1]]:k)}<strong>${label(k)}</strong><small>${!tab&&board.i===0&&(pos===2||pos===3)?'API '+(pos===2?'A':'B'):'Stage '+(pos+1)}</small></button>`
  }).join('')+'</div>').join('')
  main.innerHTML=`<section class="flowpage"><div class="flex between wraptext"><h1>Workflow simulator</h1><button class=outline onclick="workflow.back()">Founding missions</button></div>
  <div class="wtabs">${tabs.map((t,j)=>`<button class="${tab===j?'selected':''}" onclick="workflow.select(${j})">${t}</button>`).join('')}<button onclick="workflow.messages()">Message lab</button></div>
  <div class="card"><div class=wfhead><p>${descriptions[tab]}</p>${guide.flow(tab)}
  <form class="flex wraptext" id=wform>${config()}<button class=primary>Run simulation</button></form><div id=wchange></div></div>
  <div id=wgraph>${graph}<svg id=wlinks aria-hidden=true></svg></div>
  <div class=wtools><div class="flex wraptext"><button id=wfplay class=primary onclick="workflow.play()">Play</button><button class=outline onclick="workflow.seek(0)">Reset</button><button class=outline id=wback onclick="workflow.step(-1)">Back</button><button class=outline id=wnext onclick="workflow.step(1)">Step</button><select aria-label="Playback speed" onchange="workflow.speed(+this.value)">${[0.5,1,2,4].map(v=>'<option value="'+v+'" '+(speed===v?'selected':'')+'>'+v+'×</option>').join('')}</select><b id=wtime class=right></b></div>
  <input id=wslider type=range min=0 max="${run.frames.length-1}" value=0 aria-label="Trace position" oninput="workflow.seek(+this.value)"></div>
  <div class=wbelow><div><div id=wexplain aria-live=polite></div><div class=eyebrow>Data after this step</div><div id=wpayload></div></div><div><div class=eyebrow>Trace log</div><div id=wlog>${run.frames.map((f,j)=>`<button onclick="workflow.seek(${j})"><small>${f.t} ms</small><span>${f.action}</span></button>`).join('')}</div></div></div></div>
  <div class="card pad"><h2>Run summary</h2><div class=wstats>${run.stats.map(([k,v],j)=>'<div><small>'+k+'</small><strong>'+v+'</strong>'+(prev?.[j]?.[0]===k?'<small>Previous · '+prev[j][1]+'</small>':'')+'</div>').join('')}</div>
  <div class="wcall ${run.problem?'warning':''}"><b>${run.problem?'What to investigate':'Design trade-off'}</b><p>${run.diagnosis}</p></div>
  <div class="actions wraptext">${!tab?'<button class=outline onclick="workflow.back()">Revise my design</button>':''}${tab>=2?'<button class=primary onclick="workflow.compare()">Run '+(settings[tab].enabled?'without':'with')+' '+(tab===2?'breaker':'saga')+'</button>':''}</div>
  <p class=note>Illustrative simulation. Time labels show modeled events. Playback speed changes only the animation. Each run starts from a clean state.</p></div></section>`
  $('#wform').onsubmit=apply
  $('#wform').oninput=()=>{pause();$('#wchange').textContent='Inputs changed. Run the simulation to update the trace.'}
  ro=new ResizeObserver(connect);ro.observe($('#wgraph'));paint()
 }
 function connect(){
  const el=$('#wgraph');if(!el)return
  const box=el.getBoundingClientRect(),cols=[...el.querySelectorAll('.wcol')],vertical=innerWidth<720,f=run.frames[index]
  let lines=''
  function path(a,b,live){
   const x=a.getBoundingClientRect(),y=b.getBoundingClientRect(),forward=vertical?x.top<y.top:x.left<y.left
   let p=(vertical?x.left+x.width/2:forward?x.right:x.left)-box.left,q=(vertical?(forward?x.bottom:x.top):x.top+x.height/2)-box.top,r=(vertical?y.left+y.width/2:forward?y.left:y.right)-box.left,s=(vertical?(forward?y.top:y.bottom):y.top+y.height/2)-box.top
   const d=vertical?`M${p} ${q} C${p} ${(q+s)/2} ${r} ${(q+s)/2} ${r} ${s}`:`M${p} ${q} C${(p+r)/2} ${q} ${(p+r)/2} ${s} ${r} ${s}`
   lines+='<path d="'+d+'" class="'+(live?'moving':'')+'" marker-end="url(#whead)"/>'
   if(live&&!matchMedia('(prefers-reduced-motion:reduce)').matches)lines+='<circle r="5" fill="#7738ff"><animateMotion dur="'+(1/speed)+'s" repeatCount="indefinite" path="'+d+'"/></circle>'
  }
  for(let c=1;c<cols.length;c++)for(let a of cols[c-1].children)for(let b of cols[c].children)path(a,b,false)
  if(f.from!=null&&f.from!==f.node)path(el.querySelector('[data-id="'+f.from+'"]'),el.querySelector('[data-id="'+f.node+'"]'),true)
  $('#wlinks').innerHTML='<defs><marker id="whead" orient="auto" markerWidth="5" markerHeight="5" refX="5" refY="2.5"><polygon points="0 0,5 2.5,0 5" fill="#8570c9"/></marker></defs>'+lines
 }
 function paint(){
  const f=run.frames[index],old=run.frames[index-1]?.state||{},last=index===run.frames.length-1
  $('#wtime').textContent='Step '+(index+1)+' / '+run.frames.length+' · '+f.t+' ms'
  $('#wslider').value=index;$('#wback').disabled=!index;$('#wnext').disabled=last
  $('#wfplay').textContent=timer?'Pause':last?'Replay':'Play'
  $('#wexplain').innerHTML='<div class="eyebrow">'+label(run.nodes[f.node])+'</div><h3>'+f.action+'</h3><p>'+f.why+'</p>'
  $('#wpayload').innerHTML=Object.entries(f.state).map(([k,v])=>'<div class="'+(old[k]!==v?'diff':'')+'"><small>'+k+'</small><code>'+esc(String(v))+'</code></div>').join('')
  main.querySelectorAll('.wnode').forEach((b,j)=>{b.className='wnode '+(j===f.node?'on '+f.kind:run.frames.slice(0,index).some(x=>x.node===j)?'seen':'');b.disabled=!run.frames.some(x=>x.node===j)})
  let log=$('#wlog');[...log.children].forEach((b,j)=>b.classList.toggle('current',index===j))
  log.scrollTop=Math.max(0,log.children[index].offsetTop-log.clientHeight/2+20)
  connect()
 }
 function seek(n){pause();index=Math.max(0,Math.min(n,run.frames.length-1));paint()}
 function play(){if(timer){pause();return}if(index===run.frames.length-1)index=0
 timer=setInterval(()=>{index++;if(index===run.frames.length-1)pause();paint()},1400/speed);paint()}
 return {messages,stop,open,select,play,seek,step:n=>seek(index+n),jump(n){let pos=run.frames.findIndex((x,j)=>x.node===n&&j>index);seek(pos<0?run.frames.findIndex(x=>x.node===n):pos)},speed(v){speed=v;if(timer){pause();play()}else connect()},compare(){const form=$('#wform');form.elements.enabled.value=form.elements.enabled.value==='1'?'0':'1';form.requestSubmit()},back(){stop();history.replaceState(null,'','#architecture');board.back();scrollTo(0,0)}}
})()
