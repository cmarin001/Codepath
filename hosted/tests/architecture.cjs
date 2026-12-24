const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
let now=100000,storage='{}'
const main={innerHTML:'',querySelectorAll:()=>[]}
const ctx={esc:String,history:{replaceState:(_,__,h)=>{ctx.address=h}},pdfLink:()=>'',assert,console,main,Date:{now:()=>now},advance:()=>{now+=86400000},localStorage:{getItem:()=>storage,setItem:(_,v)=>storage=v},read:()=>JSON.parse(storage),icon:()=>'',date:String,clearInterval,matchMedia:()=>({matches:true}),ResizeObserver:class{observe(){}disconnect(){}},scrollTo(){},$:k=>k==='#partnote'?{}:null,shelf:new Proxy({},{get:()=>['title','folder']})}
vm.runInNewContext(['missions','guide','architecture'].map(n=>fs.readFileSync(__dirname+'/../public/'+n+'.js','utf8')).join('\n;')+`
missions.forEach((m,i)=>{
const {slots}=layout(m)
assert.ok(slots.every(k=>m.kit.split(' ').includes(k)))
assert.ok(evaluateDesign(i,[]).errors.length)
for(let j=0;j<slots.length;j++){
const wrong=slots.slice();wrong[j]=null
assert.ok(evaluateDesign(i,wrong).errors.length)
}
for(let mode=0;mode<(i===4?2:3);mode++){
const res=evaluateDesign(i,slots,mode)
assert.equal(Boolean(res.errors.length),[1,2,3].includes(i)&&mode===1)
assert.ok(res.stats.length)
}
campaign.open(i);assert.equal(address,'#era-founder-'+(i+1))
const fill=()=>slots.forEach((k,n)=>{campaign.pick(k);campaign.slot(n)})
fill();campaign.run();campaign.answer(2);assert.equal(read()[i].level,0)
campaign.answer(1);assert.equal(read()[i].level,1)
campaign.run();campaign.answer(1);assert.equal(read()[i].level,1)
advance();campaign.open(i);assert.equal(read()[i].board.length,0)
fill();campaign.run();assert.ok(main.innerHTML.includes(m.recall[0]))
campaign.answer(1);assert.equal(read()[i].level,2)
})
assert.ok(evaluateDesign(0,['balance','small','large'],2).errors.length)
console.log('All 10 missions passed, including 29 scenario checks, retries, early replay and scheduled mastery.')
`,ctx)
