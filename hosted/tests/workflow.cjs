const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=['missions','flow-model'].map(f=>fs.readFileSync(__dirname+'/../public/'+f+'.js','utf8')).join('\n')
const {missions,layout,simulateBoard,simulateLoad,simulateSaga,simulateBreaker}=vm.runInNewContext(source+'\n;({missions,layout,simulateBoard,simulateLoad,simulateSaga,simulateBreaker})')
function validate(run){
 assert(run.frames.length>1 && run.diagnosis && run.stats.length)
 run.frames.forEach((f,j)=>{
  assert(run.nodes[f.node])
  if(f.from!=null)assert(run.nodes[f.from])
  if(j)assert(f.t>=run.frames[j-1].t)
 })
 return run.frames.at(-1).state
}
let count=0
missions.forEach((m,i)=>{
 const {slots}=layout(m)
 for(let mode=0;mode<(i===4?2:3);mode++){
  let end=validate(simulateBoard(i,slots,mode))
  if(i===9)assert.equal(end.receipts,1)
  if(i===6)assert.equal(end.debits,1)
  for(let j=0;j<slots.length;j++)for(let bad of [null,'client']){
   const copy=slots.slice();copy[j]=bad
   assert.equal(validate(simulateBoard(i,copy,mode)).status,'Blocked')
  }
  count++
 }
})
for(let enabled of [false,true]){
 for(let fault=0;fault<4;fault++){
  const end=validate(simulateSaga({enabled,fault}))
  assert.equal(end.status,!fault?'Confirmed':enabled?'Cancelled':'Inconsistent')
  if(fault&&enabled)assert.equal(end.stock,'Free')
  if(fault>=2&&enabled)assert.equal(end.payment,'Voided')
 }
 for(let outage=0;outage<=10;outage++)for(let threshold=1;threshold<=5;threshold++){
  const r=simulateBreaker({enabled,outage,threshold})
  validate(r)
  const [timeouts,blocked,success]=r.stats.map(x=>x[1])
  assert.equal(timeouts+blocked+success,10)
  assert(timeouts<=outage)
  if(!enabled)assert.equal(timeouts,outage)
 }
}
for(let hit of [0,20,60,100])for(let latency of [1,100,333,3000]){
 const r=simulateLoad({rate:300,hit,workers:12,latency})
 const end=validate(r)
 assert.equal(end.completed+end.pending,5*(300-3*hit))
 if(hit===20&&latency===100)assert.equal(end.pending,600)
}
console.log(count+' mission scenarios plus invalid layouts, 110 breaker, 8 saga and 16 load cases passed')
