const messaging=(()=>{
 const cfg={broker:0,scenario:'crash',workers:2,audit:true,safe:true,batch:3,account:42,cents:2500,same:false,outbox:true}
 let sim,n=0,timer,observer,speed=1,origin,filter='',runs,template=''
 const active=()=>sim.frames[n]
 function stop(){clearInterval(timer);timer=null;observer?.disconnect()}
 function open(mark,mission){
  origin=mark
  template=''
  if(mission&&[2,7,9].includes(mission.i)){
   const aligned=layout(missions[mission.i]).slots.every((p,i)=>mission.b[i]===p)
   if(aligned){
    cfg.outbox=mission.i!==2;cfg.safe=mission.i===9;cfg.broker=mission.i===2?3:0
    cfg.scenario=mission.mode&&mission.i!==2?'crash':'normal'
    template='Starting from “'+missions[mission.i].title+'”. This experiment adds receipt workers and an optional audit subscriber. The crash here occurs at the consumer.'
   }else template='Your mission diagram has missing or misplaced parts. This sandbox uses a separate example until you correct the design.'
  }
  history.replaceState(null,'','#era-messages');draw();scrollTo(0,0)
 }
 function choose(k){if(!$('#compose').reportValidity())return;read();cfg.broker=k;draw();scrollTo(0,0)}
 function pick(k,label,options){return `<label>${label}<select name="${k}">${options.map(([v,t])=>`<option value="${v}" ${String(cfg[k])===String(v)?'selected':''}>${t}</option>`).join('')}</select></label>`}
 function node(id,type,name,detail){return `<button class="mn m-${id}" data-node="${id}" onclick="messaging.jump('${id}')">${origin(type)}<b>${name}</b><small>${detail}</small></button>`}
 function draw(){
  stop();filter='';n=0
  runs=transports.map((_,broker)=>messageRun({...cfg,broker}));sim=runs[cfg.broker]
  let {transport:t}=sim,k=cfg.broker
  main.innerHTML=`<section class="flowpage mail"><div class="flex between wraptext"><h1>Message lab</h1><button class=outline onclick="workflow.select(0)">My design</button></div>
  <div class="wtabs brokers">${transports.map((v,j)=>`<button class="${k===j?'selected':''}" onclick="messaging.choose(${j})">${v.name}</button>`).join('')}</div>
  ${template?'<p class=note>'+template+'</p>':''}
  ${guide.message(k)}
  <section class=card><form id=compose class=wfhead>
  <div class="flex wraptext">
  ${pick('scenario','Scenario',[['normal','Normal delivery'],['offline','Receipt workers offline'],['crash','Crash after first write']])}
  ${pick('batch','Events',[1,2,3,4,5,6].map(x=>[x,x]))}
  ${pick('workers','Workers',[[1,'One'],[2,'Two']])}
  ${pick('safe','Idempotency',[[true,'Enabled'],[false,'Disabled']])}
  <button class=primary>Publish & trace</button></div>
  <details><summary>Event data and routing</summary><div class="flex wraptext">
  <label>Account ID<input type=number name=account min=1 max=9999999 required value="${cfg.account}"></label>
  <label>USD cents<input type=number name=cents min=1 max=999999999 required value="${cfg.cents}"></label>
  ${pick('same','Key distribution',[[false,'Sequential accounts'],[true,'One account']])}
  ${pick('audit','Audit subscriber',[[true,'Independent'],[false,'Off']])}
  ${pick('outbox','Producer',[[true,'Outbox relay'],[false,'Direct publish']])}
  </div></details><div id=dirty></div></form>
  <div id=network>
  ${node('source','api',cfg.outbox?'Outbox relay':'Payment API','Producer')}
  ${node('hub','topic',t.name,t.hub)}
  ${node('route','queue',['Receipts group','Queue group','Durable pull','Receipts queue'][k],['2 partitions','receipts','receipts','payments.*'][k])}
  ${node('a','worker','Worker A','0 deliveries')}
  ${cfg.workers===2?node('b','worker','Worker B','0 deliveries'):''}
  ${node('store','db','Receipt DB','0 writes')}
  ${cfg.audit?node('audit','lookup','Audit','0 copies'):''}
  <svg id=edges aria-hidden=true></svg></div>
  <div class="meters">${['published','pending','delivered','retries','missed','receipts'].map(s=>'<div><small>'+({pending:k===1?'Stored':'Pending',delivered:'Deliveries',retries:'Retries',missed:'Missed',receipts:'DB writes',published:'Published'}[s])+'</small><b id="ms-'+s+'">0</b></div>').join('')}</div>
  <div class=wtools><div class="flex wraptext"><button class=primary id=mplay onclick="messaging.play()">Play</button><button class=outline onclick="messaging.seek(0)">Reset</button><button class=outline id=mb onclick="messaging.step(-1)">Back</button><button class=outline id=mf onclick="messaging.step(1)">Step</button>
  <select aria-label="Speed" onchange="messaging.speed(+this.value)">${[0.5,1,2,4].map(v=>'<option value="'+v+'" '+(speed===v?'selected':'')+'>'+v+'×</option>').join('')}</select><b class=right id=mtime></b></div>
  <input id=mslider type=range min=0 max="${sim.frames.length-1}" value=0 aria-label="Message timeline" oninput="messaging.seek(+this.value)"></div>
  <div class=wbelow><section><div id=mwhy aria-live=polite></div><div class=eyebrow>Event body</div><pre id=mbody></pre><div class=eyebrow>Transport metadata</div><div id=mmeta></div></section>
  <section><div class="flex between wraptext"><div class=eyebrow>Delivery log</div><select id=mfilter aria-label="Filter log by event" onchange="messaging.filter(this.value)"><option value="">All events</option>${sim.messages.map(m=>'<option>'+m.id+'</option>').join('')}</select></div>
  <div id=mlog></div><div id=mqueue></div></section></div></section>
  <section class="card pad"><h2>Same events, different brokers</h2><p>Final totals for this run. Select a row to replay its trace.</p>
  <div class=mtable><table><thead><tr><th>Transport</th><th>Deliveries</th><th>Retries</th><th>Missed</th><th>DB writes</th><th>Audit</th></tr></thead><tbody>${runs.map(({transport:v,stats:s},j)=>`<tr class="${j===k?'chosen':''}" onclick="messaging.choose(${j})"><td><button>${v.name}</button></td><td>${s.delivered}</td><td>${s.retries}</td><td>${s.missed}</td><td>${s.receipts}</td><td>${s.audited}</td></tr>`).join('')}</tbody></table></div>
  <div class=wcall><b>What to look for</b><p>${sim.advice}</p></div><h3>${t.name} assumptions</h3><p>${t.note}</p><a href="${t.source}" target="_blank" rel="noopener">Read the broker documentation</a>
  <p class=note>Local simulation with synthetic payments, illustrative timings and a fixed delivery order. The audit subscriber stays online when enabled. Crashed workers restart before the next publication. An offline scenario reconnects workers after the entire batch. No messages leave this browser.</p></section></section>`
  $('#compose').onsubmit=e=>{e.preventDefault();read();draw();play()}
  $('#compose').oninput=()=>{pause();$('#dirty').textContent='Publish to apply changes to all four traces.'}
  observer=new ResizeObserver(edges);observer.observe($('#network'));log();paint()
 }
 function read(){for(let [k,v] of new FormData($('#compose')))cfg[k]=typeof cfg[k]==='boolean'?v==='true':typeof cfg[k]==='number'?Number(v):v}
 function edges(){
  const el=$('#network');if(!el)return
  const f=active(),box=el.getBoundingClientRect(),mobile=innerWidth<=700
  let svg='<defs><marker id="mtip" markerWidth="5" markerHeight="5" refX="5" refY="2.5" orient="auto"><polygon points="0 0,5 2.5,0 5" fill="#8e80c5"/></marker></defs>'
  function wire(src,dst,on=false){
   let a=$('.m-'+src),b=$('.m-'+dst);if(!a||!b||a===b)return
   let p=a.getBoundingClientRect(),q=b.getBoundingClientRect(),vert=mobile?Math.abs(p.top-q.top)>20:Math.abs(p.left-q.left)<15
   let center=(x,y)=>x+y/2,forward=vert?p.top<q.top:p.left<q.left
   let x=(vert?center(p.left,p.width):forward?p.right:p.left)-box.left,y=(vert?forward?p.bottom:p.top:center(p.top,p.height))-box.top,u=(vert?center(q.left,q.width):forward?q.left:q.right)-box.left,v=(vert?forward?q.top:q.bottom:center(q.top,q.height))-box.top
   let mid=vert?(y+v)/2:(x+u)/2
   let d=vert?`M${x} ${y} C${x} ${mid} ${u} ${mid} ${u} ${v}`:`M${x} ${y} C${mid} ${y} ${mid} ${v} ${u} ${v}`
   svg+='<path d="'+d+'" class="'+(on?'lit':'')+'" marker-end="url(#mtip)"/>'
   if(on&&timer&&!matchMedia('(prefers-reduced-motion:reduce)').matches)svg+='<circle r="5" fill="#7334fb"><animateMotion dur="'+(.95/speed)+'s" repeatCount="indefinite" path="'+d+'"/></circle>'
  }
  for(let pair of ['source hub','hub route','hub audit','route a','route b','a store','b store'])wire(...pair.split(' '))
  if(f.from)wire(f.from,f.to,true)
  $('#edges').innerHTML=svg;$('#edges').setCurrentTime?.(0)
 }
 function log(){
  $('#mlog').innerHTML=sim.frames.map((f,j)=>filter&&filter!==f.event.eventId?'':`<button data-frame="${j}" onclick="messaging.seek(${j})"><small>${f.now} ms</small><b>${f.event.eventId}</b><span>${f.title}</span></button>`).join('')
 }
 function paint(){
  let f=active(),s=f.stats,last=n===sim.frames.length-1
  main.querySelectorAll('.mn').forEach(b=>{let k=b.dataset.node;b.className='mn m-'+k+(f.to===k?' hot '+f.tone:'');b.disabled=!sim.frames.some(x=>x.to===k)})
  function detail(id,str){let e=$('.m-'+id+' small');if(e)e.textContent=str}
  detail('a',f.load[0]+' deliveries');detail('b',f.load[1]+' deliveries');detail('store',s.receipts+' writes');detail('audit',s.audited+' copies')
  for(let k in s){let e=$('#ms-'+k);if(e)e.textContent=s[k]}
  $('#mplay').textContent=timer?'Pause':last?'Replay':'Play';$('#mb').disabled=n===0;$('#mf').disabled=last
  $('#mtime').textContent=f.event.eventId+' · '+(n+1)+' / '+sim.frames.length+' · '+f.now+' ms';$('#mslider').value=n
  $('#mwhy').innerHTML='<h3>'+f.title+'</h3><p>'+f.why+'</p>'
  $('#mbody').textContent=JSON.stringify(f.event,null,2)
  $('#mmeta').innerHTML=Object.entries(f.meta).map(([k,v])=>'<div><small>'+k+'</small><code>'+esc(String(v))+'</code></div>').join('')
  $('#mqueue').textContent=cfg.broker===1?'Live only · no stored backlog':'Pending IDs · '+(f.pending.join(', ')||'none')+(cfg.broker===0?' · Next committed offsets P0 '+f.commits[0]+', P1 '+f.commits[1]:'')
  let list=$('#mlog')
  for(let b of list.children){let current=+b.dataset.frame===n;b.classList.toggle('current',current);if(current)list.scrollTop=b.offsetTop-list.clientHeight/2+20}
  edges()
 }
 function pause(){clearInterval(timer);timer=null;if($('#mplay'))paint()}
 function seek(j){clearInterval(timer);timer=null;n=Math.min(sim.frames.length-1,Math.max(0,j));if(filter&&active().event.eventId!==filter){filter='';$('#mfilter').value='';log()}paint()}
 function play(){if(timer){pause();return}if(n===sim.frames.length-1)n=0
 if(filter){filter='';$('#mfilter').value='';log()}
 timer=setInterval(()=>{n++;if(n===sim.frames.length-1)pause();else paint()},1100/speed);paint()}
 return {open,stop,choose,seek,play,step:j=>seek(n+j),speed:v=>{speed=v;if(timer){pause();play()}},jump:k=>{let j=sim.frames.findIndex((f,i)=>i>n&&f.to===k);seek(j<0?sim.frames.findIndex(f=>f.to===k):j)},filter:v=>{filter=v;log();seek(v?sim.frames.findIndex(f=>f.event.eventId===v):n)}}
})()
