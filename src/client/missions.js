// Fixed edges represent the constraints of each design brief. Capacity units are illustrative.
const parts={
client:['Clients','user','Send requests from mobile devices.'],
api:['API','server','Validate requests and run business logic.'],
db:['Database','db','Store durable application records.'],
balance:['Load balancer','branch','Distribute requests among healthy servers.'],
small:['API · 60/s','server','Serves 60 requests/s. Costs 2 credits.',2],
large:['API · 100/s','server','Serves 100 requests/s. Costs 4 credits.',4],
cache:['Cache','bolt','Serve repeated reads quickly. May hold stale values.'],
queue:['Queue','queue','Buffer accepted jobs until workers can handle them.'],
worker:['Worker','server','Process background jobs from a queue.'],
router:['Key router','branch','Choose a partition from the account ID.'],
shard:['Shard','db','Own one subset of records.'],
replica:['Read replica','db','Serve an asynchronously copied view.'],
primary:['Primary','db','Commit writes and serve fresh reads.'],
guard:['Unique key','key','Enforce a unique request ID in the same transaction as the debit.'],
ledger:['Ledger','db','Store posted transfers.'],
outbox:['Outbox','queue','Store an event alongside the business write in one transaction.'],
relay:['Relay','server','Publish committed outbox rows and retry after crashes.'],
topic:['Kafka topic','queue','Retain ordered records within each partition.'],
limit:['Rate limiter','key','Reject excess requests before they consume API capacity.'],
breaker:['Circuit breaker','bolt','Stop calls temporarily after repeated failures.'],
vendor:['Partner','user','An external dependency that may time out.'],
pool:['Bounded pool','server','Cap concurrent calls to protect a finite resource.'],
sink:['Receipt store','db','Retain one receipt per transfer.'],
dedup:['Safe consumer','key','Atomically store the event ID with the effect and ignore repeats.'],
app:['Payment API','server','Accept a transfer command.'],
feed:['Events','queue','An incoming stream of payment events.'],
lookup:['Read API','server','Fetch current or historical records.'],
store:['Origin','db','Authoritative catalog with limited read throughput.']
}
const missions=[
{title:'Survive a traffic spike',topic:'Load balancing',ref:['X','Ch. 1 · Reliability and scalability'],
goal:'Handle 90 requests/s even if either API server fails. Spend at most 9 credits. The entry point costs 1 credit. The database can serve 250/s.',
grid:'client / ?balance / ?large,?large / db',kit:'small balance cache large queue',
hints:['One entry point must detect failures and send traffic only to healthy nodes.','Test each server alone. Two small servers pass normal traffic but fail during an outage.'],
why:'Both servers handle 90/s together. Why test each alone?',choices:['One survivor must carry the full load.','A load balancer doubles each server’s capacity.','Two servers always store separate data.'],
recall:['What remains a single point of failure here?','The one database and the one entry point','Only the larger API server','Neither component'],
lesson:'Redundant API capacity handles one API failure. The entry point and database still need their own availability plans.'},
{title:'Protect the catalog',topic:'Caching',ref:['X','Ch. 1 · Read load and response times'],
goal:'A catalog receives 500 reads/s. Its origin supports 120/s. Validate requests before looking up cached items. Only misses should reach the origin.',
grid:'client / ?lookup / ?cache / store',kit:'cache queue lookup primary',
hints:['Authorization comes before any shared lookup.','At an 80% hit rate the origin receives 100 reads/s.'],
tests:['Read API validates each request.','Cache hits return immediately. Misses continue to the origin.'],
why:'Why might the first minute after a restart fail?',choices:['An empty cache sends more reads to the origin.','The database forgets all records.','A cold cache has a 100% hit rate.'],
recall:['What can make the cached catalog show yesterday’s price?','An old entry has not expired or been invalidated.','A higher cache hit rate always guarantees freshness.','The read API has two instances.'],
lesson:'Choose a freshness policy and plan for cold starts. The hit rate is an assumption you must test.'},
{title:'Absorb a burst of jobs',topic:'Queues and backpressure',ref:['F','Ch. 3–4 · Producers and consumers'],
goal:'Accept 300 receipt jobs now and process them over 10 seconds at 30/s. Acknowledge only after durable enqueue. No new jobs arrive during the drain.',
grid:'api / ?queue / ?worker / sink',kit:'worker cache queue balance',
hints:['The first component must hold work even when processing stops.','A background process takes items from durable storage and writes receipts.'],
tests:['The queue persists accepted work before the response.','The worker drains 30 jobs each second.'],
why:'What if arrivals stay at 50 jobs/s?',choices:['Backlog grows by 20 jobs each second.','Latency remains constant forever.','The queue creates another worker.'],
recall:['How do you bound an ever-growing backlog?','Limit intake or add processing capacity.','Increase retry frequency alone.','Acknowledge jobs before storage.'],
lesson:'Buffering buys time for a temporary burst. Sustained overload requires capacity or admission control.'},
{title:'Read your own transfer',topic:'Replication and consistency',ref:['X','Ch. 5 · Replication lag and reading your own writes'],
goal:'The top path serves an immediate balance check after a write. The bottom path offloads historical reports that tolerate 3 seconds of lag. The copy currently trails by 2 seconds.',
grid:'lookup / ?primary,?replica',kit:'cache primary shard replica',
labels:['Fresh balance','Reports'],
hints:['The newest write is visible at the node that committed it.','Use the asynchronous copy only where lag is acceptable.'],
tests:['The primary has the just-committed debit.','The copy serves reports within the stated tolerance.'],
why:'What should happen if lag grows to 8 seconds?',choices:['Route reports to a fresh source or delay them.','Treat every replica as current.','Hide the lag by extending cache lifetime.'],
recall:['Why can the copy show an old balance?','The write committed before replication caught up.','Read requests always change account order.','Only the primary can store historical data.'],
lesson:'A read path should reflect the freshness guarantee promised to its caller.'},
{title:'Split the account ledger',topic:'Partitioning',ref:['X','Ch. 6 · Partitioning by key'],
goal:'Split writes between two owners. Even account IDs go to the top store and odd IDs to the bottom. Repeated writes for one account must reach the same owner.',
grid:'api / ?router / ?shard,?shard',kit:'balance shard replica router',
hints:['Round robin ignores the account ID.','Each owner stores a different subset. Copies of the same dataset cannot divide ownership.'],
tests:['The router uses the account ID.','The first shard owns even IDs.','The second shard owns odd IDs.'],
why:'One account produces 90% of writes. What happens?',choices:['Its shard becomes a hotspot.','The router automatically splits that account.','Both stores receive equal load.'],
recall:['What changes when you change the partition count in a modulo scheme?','Many keys may move and require migration.','All keys retain the same owner.','Only read traffic changes.'],
lesson:'Stable routing preserves ownership. Balanced key counts do not guarantee balanced traffic.'},
{title:'Stop a retry storm',topic:'Isolation and recovery',ref:['X','Ch. 8 · Timeouts and unbounded delays'],
goal:'Reject excess inbound traffic before it reaches the API. When the partner repeatedly times out, stop outbound calls temporarily and probe for recovery.',
grid:'client / ?limit / api / ?breaker / vendor',kit:'breaker cache limit balance',
hints:['The inbound control measures traffic volume.','The outbound control responds to recent failures and can reopen after a test call.'],
tests:['Excess requests are rejected at ingress.','Repeated partner failures trigger a temporary open circuit.'],
why:'Why also set a timeout on each partner call?',choices:['A breaker needs a bound on already running calls.','A timeout guarantees the partner never processed a request.','A timeout removes the need for retries.'],
recall:['How do you test recovery without sending a flood?', 'Allow a limited number of half-open probes.','Immediately replay every failed call.','Disable all timeouts.'],
lesson:'Use bounded calls and a small recovery probe. A timed-out write may still have committed.'},
{title:'Prevent a double debit',topic:'Transactions and idempotency',ref:['L','Ch. 12 · Transactions'],
goal:'A response is lost after commit. Two retries carry the same request ID. Validate the command and enforce uniqueness in the ledger transaction so only one debit posts.',
grid:'client / ?app / ?guard / ledger',kit:'cache app guard queue',
hints:['Validate the transfer before posting.','Two workers can both miss a cache lookup. Use a durable uniqueness constraint.'],
tests:['Payment API checks the transfer and its request ID.','The unique key and debit commit together.'],
why:'Why can a separate check followed by a write race?',choices:['Both writers can observe absence before either inserts.','An ID automatically serializes every request.','A duplicate is impossible after a timeout.'],
recall:['What if the same ID arrives with a different amount?','Reject the mismatch against stored request details.','Silently apply the second amount.','Generate a new ID and retry automatically.'],
lesson:'Make the ID and effect atomic. Retain the original request details and outcome for safe retries.'},
{title:'Publish after commit',topic:'Transactional outbox',ref:['X','Ch. 11 · Change data capture and event streams'],
goal:'A payment commits just before a process crash. Keep a durable event in the same database transaction and publish it later to a replayable log.',
grid:'app / ?outbox / ?relay / ?topic',kit:'topic cache outbox relay worker',
hints:['First persist the intent to publish with the payment.','A publisher reads committed rows and forwards them to a retained event stream.'],
tests:['Outbox row and payment commit together.','The relay resumes after a crash.','Kafka retains the event for replay.'],
why:'The relay crashes after sending but before marking sent. What can happen?',choices:['The same event can be published again.','The database rolls back the committed payment.','The log always removes the duplicate.'],
recall:['Why is publishing before commit risky?', 'Consumers could see a payment that later rolls back.','Reads become faster.','It forces all partitions to merge.'],
lesson:'The outbox closes the lost-event gap. Consumers still need a way to handle duplicates.'},
{title:'Bound database pressure',topic:'Capacity planning',ref:['J','Ch. 8 · Sizing thread pools'],
goal:'The database can serve 20 simultaneous queries. Cap in-flight calls after the API, and reject excessive bursts before the API. Each query occupies one slot for 100 ms.',
grid:'client / ?limit / api / ?pool / db',kit:'pool limit cache queue',
hints:['Calls per second and calls in flight are different limits.','Use an ingress rate limit and bound the number of simultaneous database users.'],
tests:['Limit admissions before the API.','Use at most 20 database slots.'],
why:'Ignoring overhead, what is the throughput ceiling?',choices:['200 queries/s','20 queries/s','2,000 queries/s'],
recall:['Latency doubles to 200 ms. What is the new ideal ceiling?','100 queries/s','400 queries/s','200 queries/s'],
lesson:'Each slot serves ten queries per second at 100 ms. Real systems need spare capacity for variability.'},
{title:'Ship reliable receipts',topic:'Capstone · Event delivery',ref:['X','Ch. 11 · Fault tolerance in stream processing'],
goal:'Design a payment-to-receipt pipeline. Survive a crash after the payment commits, replay the event after a publisher restart and store one receipt despite duplicate delivery.',
grid:'app / ?outbox / ?relay / ?topic / ?dedup / sink',kit:'dedup cache topic guard relay outbox worker',
hints:['Separate the database transaction, publication, replay and consumption.','The final consumer must record the event ID atomically with the receipt.'],
tests:['Keep the event with the payment.','Retry publication from committed rows.','Keep a replayable log.','Deduplicate at the receipt store.'],
why:'Which invariant must hold after replaying an event three times?',choices:['One committed receipt exists for that event ID.','The broker has only one physical copy.','The publisher was called exactly once.'],
recall:['When can the consumer acknowledge the event safely?', 'After the receipt and event ID commit together.','As soon as the payload arrives.','Just before writing the receipt.'],
lesson:'Test both crash windows. Durable publication plus atomic deduplication protects the stored effect even with repeated delivery.'}
]
function layout(m){
let slots=[]
let cols=m.grid.split(' / ').map(c=>c.split(',').map(x=>x.startsWith('?')?{n:slots.push(x.slice(1))-1}:{fixed:x}))
return {slots,cols}
}
function evaluateDesign(i,b,mode=0){
let m=missions[i],{slots}=layout(m),errors=[],stats=[],events=[]
slots.forEach((k,n)=>{
if(!b[n])errors.push([n,'Place a component in slot '+(n+1)+'.'])
else if(!(i===0&&n>0?['small','large'].includes(b[n]):b[n]===k))errors.push([n,'Slot '+(n+1)+' · '+parts[b[n]][0]+' cannot meet this requirement. '+(m.tests?.[n]||(!n?'Route traffic based on server health.':'This branch must execute API requests.'))])
})
if(i===0){
let [x,y]=[b[1],b[2]].map(k=>k==='large'?100:k==='small'?60:0),cost=1+b.slice(1).reduce((t,k)=>t+(parts[k]?.[3]||0),0),cap=[x+y,y,x][mode]
stats=[['Demand','90/s'],['Served',Math.min(90,cap)+'/s'],['Cost',cost+' / 9']]
if(!errors.length){
if(cap<90)errors.push([mode===1?2:1,'Only '+cap+'/s survive this outage. Upgrade the remaining branch.'])
else if(Math.min(x,y)<90)errors.push([x<90?1:2,'Normal traffic fits, but losing the stronger node leaves only '+Math.min(x,y)+'/s. Test both failure modes.'])
events=['The balancer checks server health.',mode?'Traffic shifts to the surviving node.':'Both nodes share the load.',Math.min(cap,90)+' requests/s reach the database.']
}
}
if(!errors.length&&i===1){let hit=[80,60,95][mode],reads=500*(100-hit)/100;stats=[['Hits',hit+'%'],['Origin',reads+'/s'],['Limit','120/s']];if(reads>120)errors.push([1,'The topology is valid but the cache is too cold. Choose a warmer scenario. At least 76% of requests must hit.'])}
if(!errors.length&&i===2){let rate=[30,15,60][mode];stats=[['Jobs',300],['Drain',rate+'/s'],['Time',300/rate+' s']];if(rate<30)errors.push([1,'This worker needs 20 s. Try a greater processing rate.'])}
let stop
if(!errors.length){
switch(i){
case 3:{
const lag=[2,8,0][mode]
stats=[['Balance lag','0 s'],['Report lag',lag+' s']]
if(lag>3)errors.push([1,'Reports exceed the 3 s limit. Delay them or temporarily use the primary. Select a lower lag to resume offloading.'])
break}
case 4:{
const left=mode?90:50
stats=[['Even IDs',left+'/s'],['Odd IDs',(100-left)+'/s']]
events=[mode?'A hot even account concentrates 90 of 100 writes on one owner. Routing is correct, but this load may need a different key.':'Even and odd IDs each receive half of these 100 writes.']
break}
case 5:
stats=[['Circuit',['Closed','Open','Half-open'][mode]],['Partner calls',[10,0,1][mode]+' / 10']]
events=[['All ten admitted calls reach the partner.','Repeated timeouts opened the breaker. The next ten calls fail fast before reaching the partner.','One probe is admitted. A successful response lets normal traffic resume.'][mode]]
if(mode===1)stop=3
break
case 6:
stats=[['Requests',[1,3,2][mode]],['Debits',1]]
events=[['The first key is inserted with the debit.','Both retries use the stored result. Only the original transaction changes the balance.','One ID carries two amounts. Reject the second request after comparing it with the stored payload.'][mode]]
break
case 7:
stats=[['Transactions',1],['Published',mode===2?2:1]]
events=[['The relay publishes the committed event.','The outbox row survives the service crash. The relay finds it after restart.','A crash before marking the row as sent makes the relay publish the same ID twice.'][mode]]
break
case 8:{
const latency=[100,200,50][mode]
stats=[['Slots',20],['Latency',latency+' ms'],['Ideal ceiling',20000/latency+'/s']]
events=['Each of 20 slots can serve '+1000/latency+' queries/s. Multiply by 20 before allowing for overhead.']
break}
case 9:{
const deliveries=[1,2,3][mode]
stats=[['Deliveries',deliveries],['Suppressed',deliveries-1],['Receipts',1]]
events=['Payment P7 commits with event E7. '+(mode===1?'The relay restarts before marking E7 as sent and sends it again. ':'')+'The consumer records E7 and its receipt in one transaction. '+(deliveries>1?'Later deliveries find the stored ID and skip the write.':'')]
break}
}
}
return {errors,stats,stop,events:events.length?events:m.tests||[]}
}
