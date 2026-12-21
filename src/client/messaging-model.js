// Local, deterministic examples. Broker metadata is separate from the business event.
const transports=[
 {name:'Kafka',hub:'payments',route:'Two partitions',source:'https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html',
 note:'The producer chooses account ID modulo two. Each partition belongs to one member of the receipts group. Audit reads with its own group. This run uses manual commits, retained records and a restart with the same assignment.'},
 {name:'Core NATS',hub:'payments.posted',route:'Live subject',source:'https://docs.nats.io/nats-concepts/core-nats/queue',
 note:'One live member of the receipts queue group gets each message. Audit is an independent subscriber. Worker selection is an example, not a guaranteed order. There is no stored backlog, consumer ACK or automatic replay.'},
 {name:'JetStream',hub:'PAYMENTS',route:'Persistent stream',source:'https://docs.nats.io/nats-concepts/jetstream/consumers',
 note:'Two workers can pull from one durable consumer. Audit has its own durable consumer. Explicit ACKs and a short illustrative AckWait allow redelivery. The stream uses limits retention.'},
 {name:'RabbitMQ',hub:'events',route:'Topic exchange',source:'https://www.rabbitmq.com/docs/queues',
 note:'A topic exchange routes payments.posted into predeclared durable queues. Receipts workers compete on one queue with manual ACKs. Audit has a separate binding. Closing a channel requeues its unacknowledged delivery.'}
]
function messageRun({broker=0,scenario='normal',workers=2,audit=true,safe=true,batch=3,account=42,cents=2500,same=false,outbox=true}={}){
 const kafka=broker===0,live=broker===1,js=broker===2,rabbit=broker===3
 const transport=transports[broker],frames=[],messages=[],pending=[],written=new Set()
 const stats={published:0,pending:0,delivered:0,receipts:0,audited:0,missed:0,retries:0,duplicates:0}
 const offsets=[0,0],commits=[0,0],load=[0,0],tags=[0,0]
 let now=0,context={},event
 function step(from,to,title,why,details={},tone='',wait=5){
  now+=wait
  frames.push({from,to,title,why,tone,now,event:{...event},meta:{...context,...details},stats:{...stats},pending:pending.map(m=>m.id),load:[...load],commits:[...commits]})
 }
 function set(m){event=m.event;context=m.meta}
 function publish(j){
  const key=account+(same?0:j),p=key%2,offset=offsets[p]++,id='E'+(101+j)
  const m={id,p,offset,event:{eventId:id,type:'payments.posted',traceId:'T'+(101+j),paymentId:'P'+(101+j),accountId:key,amountCents:cents,currency:'USD'},
   meta:kafka?{topic:'payments',key:String(key),partition:p,offset}:live?{subject:'payments.posted'}:js?{subject:'payments.posted',stream:'PAYMENTS',sequence:j+1}:{exchange:'events',routingKey:'payments.posted',messageId:id,persistent:true}}
  messages.push(m);set(m)
  step(null,'source',outbox?'Commit payment and outbox row':'Create payment event',outbox?'The payment and event share one local transaction. The relay can publish after commit.':'The producer creates an event. Its ID stays stable across delivery attempts.',{},'',j?10:0)
  stats.published++
  step('source','hub',outbox?'Relay publishes '+id:'Publish '+id,kafka?'Append a record to partition '+p+' at offset '+offset+'.':live?'Send to current subscribers on this subject.':js?'The stream stores a record with sequence '+(j+1)+'.':'The exchange evaluates bindings for this routing key.')
  if(!live)step('hub','source',kafka?'Producer acknowledgement':js?'Publish acknowledgement':'Publisher confirm','The broker confirms publication. The receipt has not been written yet.',{stage:'Producer confirmation'})
  if(audit){
   stats.audited++
   step('hub','audit','Audit observes '+id,kafka?'A separate group reads this same record and commits its own next offset.':live?'An independent subscriber receives a live copy.':js?'A separate durable consumer processes and acknowledges the record.':'An independent audit queue receives a copy and its consumer acknowledges it.',kafka?{group:'audit',commit:offset+1}:live?{subscriber:'audit'}:js?{consumer:'audit',ack:true}:{queue:'audit',ack:true})
  }
  if(live&&scenario==='offline'){
   stats.missed++
   step('hub','route','No live receipts subscriber','There is no queue group member online. This event cannot be recovered from Core NATS.',{group:'receipts'},'bad')
   return
  }
  if(!live){pending.push(m);stats.pending=pending.length}
  step('hub','route',live?'Select one subscriber':rabbit?'Route to receipts queue':kafka?'Record available to group':'Ready for durable consumer',live?'The group delivers to one worker, not every worker.':scenario==='offline'?'Receipt workers are offline. The record remains available.':rabbit?'The receipts binding matches payments.posted. The queue holds this delivery.':kafka?'Pending counts records beyond the committed group offsets.':'The durable consumer tracks progress separately from stream storage.',kafka?{group:'receipts'}:live?{queueGroup:'receipts'}:js?{consumer:'receipts'}:{queue:'receipts'},scenario==='offline'?'warn':'')
  if(scenario!=='offline')deliver(m,j)
 }
 function deliver(m,j,attempt=1){
  set(m)
  const w=workers===1?0:kafka?m.p:(j+attempt-1)%2,worker=w?'b':'a',name=w?'B':'A'
  const meta=kafka?{group:'receipts',committedBefore:commits[m.p]}:live?{queueGroup:'receipts'}:js?{consumer:'receipts',deliveryCount:attempt}:{queue:'receipts',channel:name,deliveryTag:++tags[w],redelivered:attempt>1}
  stats.delivered++;load[w]++
  step('route',worker,'Worker '+name+' receives '+m.id,kafka?'Worker '+name+' owns partition '+m.p+' in this group.':js?'Worker '+name+' pulls the next delivery.':rabbit?'One consumer on the receipts queue receives this delivery.':'One active group member handles the message.',meta)
  let seen=written.has(m.id)
  if(seen&&safe)step(worker,'store','Suppress duplicate','The unique event ID already exists. Return the saved outcome and skip a second write.',{...meta,existing:m.id},'warn')
  else{
   written.add(m.id);stats.receipts++;if(seen)stats.duplicates++
   step(worker,'store',seen?'Duplicate receipt written':'Save receipt',seen?'The retry repeated a committed effect because no event ID was checked.':safe?'Store the receipt and unique event ID atomically.':'Store the receipt without checking for a previous delivery.',{...meta,receipt:'R'+stats.receipts},seen?'bad':'',15)
  }
  if(scenario==='crash'&&j===0&&attempt===1){
   step('store',worker,'Crash after database commit',live?'Core NATS has no consumer acknowledgment or automatic retry. The saved receipt remains.':'The receipt is durable, but the broker has not recorded consumer progress.',meta,'bad')
   if(!live){
    stats.retries++
    if(rabbit)tags[w]=0
    step(worker,'route',kafka?'Resume at last commit':js?'AckWait expires':'Requeue on channel close',kafka?'The restarted member reads the uncommitted offset again.':js?'No ACK arrived before the deadline. Deliver the same stream sequence again.':'The broker requeues the message for an available consumer. The new delivery tag belongs to its channel.',meta,'warn',js?1000:200)
    deliver(m,j,2)
   }
   return
  }
  if(!live){
   pending.splice(pending.indexOf(m),1);stats.pending=pending.length
   if(kafka)commits[m.p]=m.offset+1
   step(worker,'route',kafka?'Commit next offset':'Acknowledge delivery',kafka?'The next offset is '+commits[m.p]+'. The log record stays available to other groups.':js?'Consumer progress advances. The retained record can still serve other consumers.':'The queue can remove its acknowledged copy. Audit has independent delivery state.',{...meta,...(kafka?{nextOffset:commits[m.p]}:{ack:true})})
  }
 }
 for(let j=0;j<batch;j++)publish(j)
 if(scenario==='offline'){
  step(null,'route','Workers reconnect',live?'No historical messages are available. New publications can now reach this group.':'Resume from the durable backlog. Drain the pending deliveries.',{},live?'bad':'',1000)
  if(!live)messages.forEach((m,j)=>deliver(m,j))
 }
 const advice=stats.missed?'The offline group missed '+stats.missed+' messages. Use a durable stream or queue when workers must catch up.':stats.duplicates?'The same event created two receipts. Enable idempotency and repeat the crash.':scenario==='crash'?(live?'The write happened before this crash. A crash before the write could lose the effect. Core NATS will not retry it.':'The broker retried a delivery, but the database applied the effect once. Preserve the same event ID on retries.'):scenario==='offline'?'The broker retained work while workers were away. Compare the same outage with Core NATS.':kafka&&workers===2&&same&&batch>1?'One account key targets one partition. Adding a second worker does not split that key. Try alternating accounts.':'Compare worker deliveries with audit copies. Workers share the work while an independent subscription can see every event.'
 return {frames,messages,stats,advice,transport}
}
