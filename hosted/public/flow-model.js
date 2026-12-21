// A deterministic teaching model. A frame is a snapshot after the named operation.
function flowLog(){
 const frames=[],state={}
 let t=0
 function add(node,action,why,patch={},kind='',ms=5,from){
  t+=ms;Object.assign(state,patch)
  frames.push({node,action,why,state:{...state},kind,t,from:from??frames.at(-1)?.node})
 }
 return {frames,add}
}
function simulateBoard(i,board,mode){
 const m=missions[i],{cols,slots}=layout(m),{frames,add}=flowLog()
 const nodes=cols.flat().map(x=>x.fixed||board[x.n]||'empty')
 let stats=[],diagnosis='',problem=false
 const finish=()=>({nodes,columns:cols.map(c=>c.length),frames,stats,diagnosis,problem})
 const bad=slots.findIndex((k,n)=>!(i===0&&n>0?['small','large'].includes(board[n]):board[n]===k))
 const id=['GET /items/42','GET /items/42','POST /receipts','GET /balance','PUT /account/42','GET /quote','POST /transfers','POST /transfers','GET /history','POST /transfers'][i]
 add(0,'Request received','Follow the same trace ID as work moves between components.',{trace:'T-42',request:id},'',0)
 if(bad>=0){
  const n=cols.flat().findIndex(v=>v.n===bad),wrong=board[bad]
  for(let a=1;a<n;a++){
   if((i===0&&a===2&&n===3)||((i===3||i===4)&&a===n-1&&bad===slots.length-1))continue
   add(a,parts[nodes[a]][0],'This stage meets the routing requirement.')
  }
  problem=true
  const role=parts[slots[bad]][2]
  diagnosis='Slot '+(bad+1)+' needs this behavior. '+role
  add(n,wrong?'Wrong component':'Missing component',wrong?parts[wrong][2]+' This leaves a required operation unhandled.':'There is no destination for this step. Place a component and try again.',{status:'Blocked',slot:bad+1},'bad',1,i===0&&n===3?1:i===3?0:i===4?1:n-1)
  stats=[['Blocked at','Slot '+(bad+1)],['Status','Incomplete']]
  return finish()
 }
 const check=evaluateDesign(i,board,mode)
 stats=check.stats;problem=!!check.errors.length;diagnosis=check.errors[0]?.[1]||m.lesson
 switch(i){
 case 0:{
  const a=mode===1?0:board[1]==='large'?100:60,b=mode===2?0:board[2]==='large'?100:60
  const served=Math.min(90,a+b),top=Math.min(a,Math.max(served-b,Math.ceil(served/2)))
  add(1,'Check health','The balancer excludes unhealthy servers before assigning requests.',{demand:'90/s',healthy:+!!a + +!!b})
  for(let [n,num,cap] of [[2,top,a],[3,served-top,b]])add(n,cap?'Route '+num+' requests/s':'Skip offline server',cap?'Capacity is '+cap+'/s. Both branches receive work from the balancer.':'Health checks removed this endpoint.',{[n===2?'A':'B']:cap?num+' / '+cap:'Offline'},cap?'':'warn',n===2?2:0,1)
  add(4,'Read catalog',served+' requests/s reach the database, below its 250/s limit.',{served,unserved:90-served},served<90?'bad':'',12,b?3:2)
  if(served===90&&problem)diagnosis='This run serves everyone. Test the loss of the larger node. The remaining capacity is below 90/s.'
  break}
 case 1:{
  const reads=[100,200,25][mode]
  add(1,'Authorize request','Validate access before checking shared data.',{authorized:true})
  add(2,'Split hits and misses','Hits return directly. Only the missing items need a database read.',{hits:500-reads,misses:reads})
  add(3,'Fetch missing items','The origin can handle 120 reads each second.',{served:Math.min(120,reads),overflow:Math.max(0,reads-120)},problem?'bad':'',25)
  if(!problem)add(2,'Populate cache','Store fetched values with an expiry policy.',{item:42,status:'Cached'})
  break}
 case 2:{
  const rate=[30,15,60][mode]
  add(1,'Durable enqueue','Only acknowledge once the queue accepts the jobs.',{pending:300,status:'Accepted'})
  for(let sec=1;sec<=Math.min(10,300/rate);sec++)add(2,'Drain batch '+sec,'Independent workers take the next batch. Waiting jobs stay in the queue.',{pending:300-rate*sec,processed:rate*sec},problem&&sec===10?'bad':'',1000,1)
  add(3,'Check deadline','At the deadline, '+Math.min(300,rate*10)+' of 300 receipts have been saved.',{remaining:Math.max(0,300-rate*10)},problem?'bad':'',0)
  break}
 case 3:{
  const lag=[2,8,0][mode]
  add(1,'Read committed balance','The debit is already visible on the primary.',{version:'v12',balance:80})
  add(2,'Run historical report','The second request uses an asynchronous copy. Its permitted lag is 3 s.',{reportLag:lag+' s',report:lag>3?'Too stale':'Accepted'},problem?'bad':'',2,0)
  break}
 case 4:
  add(1,'Choose owner','42 modulo 2 is zero, so account 42 belongs to the even partition.',{account:42,owner:'Even'})
  add(2,'Write account 42','All writes for the same key land here.',{even:mode?'90/s':'50/s'},mode?'warn':'')
  add(3,'Compare traffic','Odd accounts use the other owner. This is background traffic, not a second write for account 42.',{odd:mode?'10/s':'50/s'},'',0,1)
  if(mode)diagnosis=check.events[0]
  break
 case 5:
  add(1,'Admit request','The inbound rate is below the limit. The partner can still fail.',{admitted:true})
  add(2,'Request quote','Call the partner through the failure policy.',{operation:'quote'})
  add(3,['Closed','Open','Half-open'][mode],check.events[0],{forwarded:[10,0,1][mode]},mode===1?'warn':'')
  if(mode!==1)add(4,'Receive quote','The partner responded successfully.',{status:200},'',45)
  else add(2,'Return unavailable','No network call is attempted while open.',{status:503},'warn',1)
  break
 case 6:
  add(1,'Validate command','Attach the request ID to the amount.',{key:'P7',amount:20})
  add(2,'Claim key','Reserve P7 within the ledger transaction.',{keyState:'Pending'})
  add(3,'Commit transfer','The debit and key become durable together.',{keyState:'Committed',debits:1})
  for(let n=0;n<[0,2,1][mode];n++){
   add(1,'Resubmit P7','The caller did not receive the first response.',{amount:mode===2?25:20},'',100,0)
   add(2,mode===2?'Reject mismatch':'Reuse result',check.events[0],{status:mode===2?409:200},mode===2?'warn':'')
  }break
 case 7:case 9:{
  add(1,'Commit event E7','The payment and outbox row share one transaction.',{payment:'P7',event:'E7',sent:false})
  if(i===7&&mode===1)add(1,'Crash before publish','Committed data survives the crash. A new relay can read the row.',{relay:'Stopped'},'warn')
  const copies=i===7?(mode===2?2:1):mode+1
  for(let n=1;n<=copies;n++){
   if(n===1||mode===1||i===7){
    add(2,n===1?'Read pending row':'Restart relay',n===1?'The relay reads committed events.':'No sent marker exists. Publish E7 again.',{relay:'Running'},'',10,1)
    add(3,'Append E7','A durable append can succeed before the publisher records success.',{appends:n})
    if(n===1&&copies===2)add(2,'Crash after append','The sent marker was never saved.',{relay:'Stopped'},'warn')
    else add(2,'Record success','Mark the row sent after broker acknowledgement.',{sent:true},'',1,3)
   }
   if(i===9){
    add(4,n===1?'Claim event ID':'Suppress duplicate',n===1?'The consumer writes the key and receipt atomically.':'E7 already exists. Skip the second effect.',{delivery:n,suppressed:n-1},n===1?'':'warn',4,3)
    if(n===1)add(5,'Commit receipt','The effect is durable. The consumer can acknowledge.',{receipts:1})
   }
  }break}
 case 8:{
  const latency=[100,200,50][mode],capacity=20000/latency
  add(1,'Admit 180/s','Assume a burst below the 200/s admission limit.',{input:'180/s'})
  add(2,'Prepare query','Every request needs one query.',{queries:180})
  add(3,'Acquire slots','20 slots × 1000 ms divided by '+latency+' ms per query.',{capacity:capacity+'/s',waiting:Math.max(0,180-capacity)},capacity<180?'bad':'')
  add(4,'Finish one second','Assume a steady flow with no other overhead.',{completed:Math.min(capacity,180)},'',1000)
  if(capacity<180){problem=true;diagnosis='Demand exceeds throughput by 80/s. Reduce query time or limit admissions. Increasing pool size would exceed the database limit.'}
  break}
 }
 return finish()
}
function simulateLoad({rate,hit,workers,latency}){
 const {frames,add}=flowLog(),capacity=workers*1000/latency,misses=Math.round(rate*(100-hit)/100),gap=Math.max(0,misses-capacity),shown=Number(capacity.toFixed(2)),waiting=s=>Math.max(0,misses*s-Math.floor(workers*1000*s/latency))
 add(0,'One second of traffic','Each request asks for one item.',{arrivals:rate},'',0)
 add(1,'Check cache','Hits return immediately. Only misses request a connection.',{hits:rate-misses,misses},'',0)
 for(let s=1;s<=5;s++){
  add(2,'Schedule queries','Outstanding work competes for '+workers+' slots. One slot handles '+(1000/latency).toFixed(1)+' queries/s.',{second:s,pending:waiting(s-1)+misses},'',0,1)
  add(3,'Finish second '+s,'The pool and query time set a ceiling of '+shown+'/s.',{completed:misses*s-waiting(s),pending:waiting(s)},gap?'bad':'',1000)
 }
 const need=Math.ceil(misses*latency/1000)
 return {nodes:['client','cache','pool','db'],frames,problem:gap>0,stats:[['Database demand',misses+'/s'],['Capacity',shown+'/s'],['Waiting at 5 s',waiting(5)]],diagnosis:gap?'The database queue grows by about '+Number(gap.toFixed(2))+'/s. At this latency you need '+need+' slots just to keep up. Check database headroom before increasing concurrency. Try reducing query time or raising cache hits.':misses===capacity?'Exactly saturated. Any jitter can create a queue. Leave room for bursts.':'No queue grows in this model. A cache helps repeated reads only when the freshness policy allows it. Compare a cold cache at 0% hits.'}
}
function simulateBreaker({enabled,outage,threshold}){
 const {frames,add}=flowLog()
 let state='Closed',fail=0,reopen=0,timeouts=0,blocked=0,success=0
 for(let n=1;n<=10;n++){
  add(0,'Request '+n,'Calls run sequentially with 100 ms between attempts.',{request:'Q'+n,policy:enabled?state:'Bypassed',status:'Pending'},'',n===1?0:100,null)
  if(enabled&&state==='Open'&&n<reopen){
   add(1,'Fail fast','Cooldown is active. No call reaches the partner.',{status:503,skipped:++blocked},'warn',1);continue
  }
  if(state==='Open')state='Half-open'
  add(1,enabled?state:'Pass through',state==='Half-open'?'Admit one probe. Its outcome decides whether to resume.':'The call can proceed.',{policy:enabled?state:'Bypassed'})
  let down=n<=outage
  add(2,down?'Partner timed out':'Partner responded',down?'The caller waits until the 500 ms timeout.':'The partner returns in 40 ms.',{status:down?504:200},down?'bad':'',down?500:40)
  if(down){timeouts++;fail++;if(enabled&&(fail>=threshold||state==='Half-open')){state='Open';reopen=n+3}}
  else{success++;fail=0;state='Closed'}
  add(1,enabled?'Circuit '+state.toLowerCase():'Record response',enabled&&state==='Open'?'Skip two calls, then allow one probe.':down?'Count this timeout toward the threshold.':'Success resets the failure counter.',{failures:fail,policy:enabled?state:'Bypassed',success},'',0)
 }
 return {nodes:['api','breaker','vendor'],frames,problem:timeouts>0,stats:[['Timeouts',timeouts],['Fast rejects',blocked],['Successes',success],['Partner wait',timeouts*500+success*40+' ms']],diagnosis:!outage?'Healthy dependency. Protection adds no availability benefit in this run.':enabled?'Compared with calling on every attempt, avoid '+(outage-timeouts)+' timeouts and skip '+(10-outage-success)+' healthy '+(10-outage-success===1?'call':'calls')+'. A cooldown can delay recovery. Use a breaker for repeated dependency failures alongside bounded timeouts.':'Repeated slow failures occupy callers. Enable the breaker to compare avoided waits and any healthy requests rejected during cooldown.'}
}
function simulateSaga({enabled,fault}){
 const {frames,add}=flowLog()
 add(0,'Create order','Each service owns a different database and commits locally.',{order:'O42',stock:'Free',payment:'None',shipment:'None'},'',0)
 add(1,'Reserve stock','Inventory commits reservation R42.',{stock:'Reserved'})
 const declined=fault===1
 add(2,declined?'Card declined':'Authorize payment',declined?'Payment was definitively rejected. No hold exists.':'Payment service commits hold H42.',{payment:declined?'Declined':'Held'},declined?'bad':'')
 if(!declined)add(3,fault?'Shipment rejected':'Shipment booked',fault?'The carrier confirmed that it cannot ship.':'The carrier accepted the shipment.',{shipment:fault?'Rejected':'Booked'},fault?'bad':'')
 let undone=0,status='Confirmed'
 if(fault){
  status='Inconsistent'
  if(enabled){
   status='Cancelled'
   if(!declined){
    if(fault===3)add(2,'Void timed out','Outcome unknown. Reconcile H42 before retrying. The hold is still active.',{recovery:'Pending'},'warn',500)
    add(2,'Void hold H42','Send an idempotent compensation keyed by the original hold.',{payment:'Voided',recovery:'In progress'},'warn',20)
    undone++
   }
   add(1,'Release R42','Release only the stock reserved by this order.',{stock:'Free',recovery:'Complete'},'warn',10)
   undone++
  }
 }
 add(0,status,status==='Inconsistent'?'The order failed but earlier local commits remain.':fault?'Compensations finished. The order can be marked cancelled.':'All local steps succeeded.',{status},status==='Inconsistent'?'bad':'')
 return {nodes:['order','stock','pay','ship'],frames,stats:[['Order',status],['Compensations',undone],['Stock',frames.at(-1).state.stock],['Payment',frames.at(-1).state.payment]],problem:status==='Inconsistent',diagnosis:status==='Inconsistent'?'A failed downstream step leaves committed work behind. Enable a saga to issue compensating actions in reverse order.':'Use a saga when independent services commit related changes and meaningful compensations exist. Persist progress and retry safely. Within one database, prefer a local transaction. A void is a new action and cannot erase history.'}
}
