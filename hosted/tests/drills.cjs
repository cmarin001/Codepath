const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const src=['kotlin','companions','ide','drills'].map(k=>fs.readFileSync(__dirname+'/../public/'+k+'.js','utf8')).join('\n;')
const {drills,liveIDE}=vm.runInNewContext(src+'\n;({drills,liveIDE})')
assert.deepEqual(Array.from(liveIDE.programs,p=>p[0]).filter(i=>i>=0), Array.from({length:34},(_,i)=>i))
for(const [id,source,cases] of liveIDE.programs) assert(liveIDE.check(source,cases).every(r=>r.pass),String(id))
assert.equal(drills.items.length,2000)
const titles=new Set(), fingerprints=new Map()
let seed=71
const draw=n=>(seed=seed*16807%2147483647)%n
const probes=Array.from({length:300},()=>Array.from({length:1+draw(7)},()=>[1+draw(24),1+draw(24),draw(4)]))
let checked=0
for(const [index,item] of drills.items.entries()){
  assert.equal(index+1,item.id)
  titles.add(item.title)
  const fingerprint=probes.map(set=>drills.expected(item,set)).join(',')
  assert(!fingerprints.has(fingerprint),item.title+' duplicates '+fingerprints.get(fingerprint))
  fingerprints.set(fingerprint,item.title)
  const answer=drills.code(item,true)
  for(const hidden of [false,true]){
    const cases=drills.fixtures(item,hidden)
    assert(cases.some(x=>x[1]!=='0'),item.title+' needs a nonzero case')
    for(const out of liveIDE.check(answer,cases)){
      assert(out.pass,item.title+' '+JSON.stringify(out))
      checked++
    }
  }
  const starter=liveIDE.check(drills.code(item),drills.fixtures(item))
  assert(starter.every(r=>r.actual==='0')&&starter.some(r=>!r.pass),item.title)
}
assert.equal(titles.size,2000)
console.log(titles.size+' distinct drills, '+checked+' correct reference results, starters and behavioral signatures verified.')
