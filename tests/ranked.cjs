const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const source=['data','topics','patterns','course','drills','ranked'].map(k=>fs.readFileSync(__dirname+'/../dist/'+k+'.js','utf8')).join('\n;')
const data=new Map()
const boot=(prefix='')=>vm.runInNewContext(source+'\n;({ladder,ranked})',{main:{},liveIDE:{stop(){}},stopTrace(){},campaign:{clean(){}},history:{replaceState(){}},document:{querySelectorAll:()=>[]},scrollTo(){},accountPrefix:prefix,localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},esc:String,$:()=>null})
const {ladder:L}=boot()
assert.equal(L.catalog.length,3200)
assert.equal(L.byKey.size,3200)
assert(L.catalog.every(e=>[0,1,2].includes(e.tier)))
assert.equal(L.date(new Date(2026,11,31,23,59)),'2026-12-31')
assert.equal(L.date(new Date(2027,0,1,0,0)),'2027-01-01')
assert.equal(L.ranks[0].name,'Wood II')
assert.equal(L.ranks[1].name,'Wood I')
assert.deepEqual([...L.ranks[0].need],[2,2,1])
assert.equal(L.ranks[7].name,'Gold I')
assert.equal(L.ranks[8].name,'Platinum II')
assert.deepEqual([...L.ranks[7].need],[0,3,2])
const day=i=>L.date(new Date(2026,11,21+i))
const s=L.start()
assert.equal(L.win(s,'m0-0',day(0)).reason,'inactive')
s.hero=1
function fill(s,d,avoid){
 const need=L.ranks[s.rank].need
 for(let t=0;t<3;t++){
   for(let j=L.counts(s)[t];j<need[t];j++){
     const e=L.catalog.find(e=>e.tier===t&&e.key!==avoid&&!s.wins.includes(e.key)&&!s.history.some(h=>h.wins.includes(e.key)))
     L.win(s,e.key,d)
   }
 }
}
for(let i=0;i<16;i++){
 const d=day(i)
 L.prepare(s,d)
 const daily=s.daily.key
 assert(!s.history.some(h=>h.wins.includes(daily)))
 assert.equal(L.win(s,daily,d).daily,true)
 assert.equal(L.percent(s),20)
 assert.equal(L.win(s,daily,d).reason,'repeat')
 assert.equal(L.percent(s),20)
 fill(s,d)
 assert.equal(s.rank,i+1)
 assert.equal(s.history[i].wins.length,5)
 assert.equal(s.used,d)
 assert.equal(s.daily,null)
 if(i<15)assert.equal(L.win(s,daily,d).reason,'repeat')
}
assert.equal(L.percent(s),100)
assert.equal(new Set(s.history.flatMap(h=>h.wins)).size,80)
assert.equal(L.win(s,'m1-0',day(17)).reason,'inactive')
const a=L.start()
a.hero=0
L.prepare(a,day(0))
const original=a.daily.key
a.focus=6;L.prepare(a,day(0))
assert.equal(a.daily.key,original)
fill(a,day(0),original)
assert.equal(L.percent(a),100)
assert.equal(a.rank,0)
assert.equal(L.win(a,'d1',day(0)).reason,'full')
L.prepare(a,day(1))
assert.notEqual(original,a.daily.key)
assert.equal(L.win(a,a.daily.key,day(1)).reason,'promoted')
fill(a,day(1))
assert.equal(a.rank,1)
assert.equal(L.percent(a),100)
L.prepare(a,day(2))
assert.equal(L.win(a,a.daily.key,day(2)).reason,'promoted')
const b=L.start()
b.hero=2
L.prepare(b,day(0))
L.win(b,b.daily.key,day(0))
fill(b,day(1),null)
assert.equal(b.rank,0)
assert.equal(L.percent(b),100)
assert.equal(L.win(b,b.daily.key,day(1)).reason,'promoted')
const userKey='A:codepath-ranked-v1'
data.set(userKey,JSON.stringify({...L.start(),hero:2}))
const award=boot('A:').ranked.award('d1')
assert.match(award,/Ranked win/)
assert.match(boot('A:').ranked.home(),/20%/)
assert.match(boot('B:').ranked.home(),/Choose your character/)
const beforeSwitch=JSON.parse(data.get(userKey))
for(const [hero,name] of [[4,'Mango'],[5,'Limón'],[2,'Vesper']]){
 const player=boot('A:').ranked
 player.show(true)
 player.select(hero)
 assert.deepEqual(JSON.parse(data.get(userKey)),{...beforeSwitch,hero})
 assert.match(boot('A:').ranked.home(),new RegExp(name))
}
console.log('Mango, Limón and legacy hero switches preserve ranked state across reloads.')
console.log('16 promotions, 80 unique wins, both quotas, daily rollover, one promotion per day, duplicate prevention and account isolation passed.')
