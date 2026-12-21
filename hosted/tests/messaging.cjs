const {readFileSync}=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const run=vm.runInNewContext(readFileSync(__dirname+'/../public/messaging-model.js','utf8')+'\nmessageRun')
let tested=0
for(const broker of [0,1,2,3])
for(const scenario of ['normal','offline','crash'])
for(const workers of [1,2])
for(const audit of [false,true])
for(const safe of [false,true])
for(const same of [false,true])
for(const outbox of [false,true])
for(const batch of [1,2,3,4,5,6]){
 const {frames,messages,stats}=run({broker,scenario,workers,audit,safe,same,outbox,batch,account:43,cents:55})
 const retries=+(scenario==='crash'&&broker!==1),missed=broker===1&&scenario==='offline'?batch:0
 assert.equal(stats.published,batch)
 assert.equal(stats.audited,audit?batch:0)
 assert.equal(stats.missed,missed)
 assert.equal(stats.pending,0)
 assert.equal(stats.delivered,batch-missed+retries)
 assert.equal(stats.receipts,batch-missed+(safe?0:retries))
 assert.equal(stats.duplicates,safe?0:retries)
 assert.equal(stats.retries,retries)
 assert.equal(frames.at(-1).load.reduce((a,b)=>a+b),stats.delivered)
 if(workers===1)assert.equal(frames.at(-1).load[1],0)
 if(broker===0){
  assert.equal(frames.at(-1).commits.reduce((a,b)=>a+b),batch)
  if(same&&workers===2)assert.equal(frames.at(-1).load[0],0)
 }
 if(broker===1)assert.ok(frames.every(f=>!f.pending.length))
 if(retries){
  const retried=frames.filter(f=>f.event.eventId==='E101'&&f.title.includes(' receives '))
  assert.equal(retried.length,2)
  assert.deepEqual(retried[0].event,retried[1].event)
  if(broker===3)assert.ok(retried[1].meta.redelivered)
  if(broker===2)assert.equal(retried[1].meta.deliveryCount,2)
 }
 for(const [n,f] of frames.entries()){
  assert.equal(f.pending.length,f.stats.pending)
  assert.equal(f.event.amountCents,55)
  assert.ok(messages.some(m=>m.id===f.event.eventId))
  assert.ok(n===0||frames[n-1].now<=f.now)
 }
 tested++
}
console.log(tested,'messaging scenarios passed')
