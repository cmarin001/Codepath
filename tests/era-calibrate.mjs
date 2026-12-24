// Fills the goals written as 0 in a world file with values measured on its reference and its alternative. Run: node tests/era-calibrate.mjs 1 [--write]
import {readFileSync,writeFileSync} from 'node:fs'
import {draw} from '../hosted/public/era-design.js'
import {build,split} from '../hosted/public/era-check.js'
import {room} from './era-room.mjs'
const world=process.argv[2]||1,file=new URL('../hosted/public/era-w'+world+'.js',import.meta.url),{levels}=await import(file)
let text=readFileSync(file,'utf8')
// Dividing levels: -1 is replaced by what the reference reaches. Every other division is also tried, to know how many answers exist and whether a better one was missed.
for(const l of levels.filter(l=>l.kind==='split')){
 const v=split({...l,goals:{...l.goals,touch:99,links:99,size:99}},{box:l.ref,flip:l.flip||[]})
 if(!v.ready){console.log(l.n,'ref is not valid');continue}
 const at=text.search(new RegExp("\\nS\\("+l.n+",")),g=text.indexOf('goals:{',at),end=text.indexOf('}',g);let part=text.slice(g,end)
 for(const k of ['touch','links','size'])part=part.replace(k+':-1',k+':'+v.items.find(i=>i.kind===k).got)
 text=text.slice(0,g)+part+text.slice(end)
 const goals={...l.goals};for(const k of ['touch','links','size'])if(goals[k]<0)goals[k]=v.items.find(i=>i.kind===k).got
 const n=l.cards.length,flips=[[]];if(goals.ports)for(let k=0;k<goals.ports;k++)for(const s of [...flips])for(let i=(s.at(-1)??-1)+1;i<l.uses.length;i++)if(!flips.some(q=>q.join()===[...s,i].join()))flips.push([...s,i])
 // Cards that change together share a module when each change may open only one, so they move as a group.
 const lock=new Map(),group=[...Array(n).keys()];if(goals.touch===1)for(const c of l.changes)for(const i of c[1]){const a=group[i],b=group[c[1][0]];group.forEach((g,k)=>{if(g===a)group[k]=b})}
 for(const [c,r] of l.lock||[])lock.set(group[c],r)
 const free=[...new Set(group)].filter(g=>!lock.has(g)),total=l.rooms**free.length;let good=0,least=99
 if(total*flips.length>4e6){console.log(l.n,'too many to try');continue}
 for(let k=0;k<total;k++){const home=Object.fromEntries(lock);let x=k;for(const g of free){home[g]=x%l.rooms;x=Math.floor(x/l.rooms)}const box=group.map(g=>home[g])
  if(l.changes.some(c=>new Set(c[1].map(i=>box[i])).size>goals.touch))continue
  for(const flip of flips){const r=split({...l,goals},{box,flip});if(r.items.every(i=>i.ok||i.kind==='links'))least=Math.min(least,r.items[1].got);if(r.pass){good++;break}}}
 const same=l.names||lock.size?1:[1,1,2,6,24][l.rooms],ok=split({...l,goals},{box:l.ref,flip:l.flip||[]})
 if(!ok.pass||!good||good/same>3&&good/total>.04||least<goals.links)console.log(l.n,ok.pass?'':'REF FAILS '+JSON.stringify(ok.items.filter(i=>!i.ok)),good/same+' answers of '+total,'fewest links',least,'asked',goals.links)
}
const nice=x=>{const s=x<100?5:x<400?10:x<1000?50:100;return Math.ceil(x/s)*s}
for(const l of levels.filter(l=>l.kind==='build')){
 const zero=l.goals.ok===0||l.goals.cost===0||l.thrift===0||l.goals.p95===0||Object.values(l.goals.p95||{}).includes(0)
 if(!zero)continue
 const free={...l,goals:{...l.goals,ok:0,cost:1e9,p95:0}},[r,a]=[l.ref,l.alt].map(d=>build(free,draw(d),{light:true}))
 if(!r.ready||!a.ready){console.log(l.n,'NOT READY',JSON.stringify(r.gaps),JSON.stringify(a.gaps));continue}
 const worst=id=>{if(!r.sim.flows[id])throw Error("Level "+l.n+": p95 names "+id);return Math.max(r.sim.flows[id].p95,a.sim.flows[id].p95)},ids=Object.keys(r.sim.flows)
 const cost=nice(Math.max(r.sim.cost,a.sim.cost)*1.05),thrift=Math.ceil(Math.min(r.sim.cost,a.sim.cost)*1.03),ok=Math.floor(Math.min(r.sim.ok,a.sim.ok)*1000-2)/10
 const i=text.search(new RegExp("\\nB\\("+l.n+",")),j=text.indexOf('\n',text.indexOf('\n{',i)+1),part=text.slice(i,j<0?undefined:j)
 let out=part.replace('goals:{ok:0,','goals:{ok:'+ok+',').replace(/cost:0(?=[,}])/,'cost:'+cost).replace('thrift:0','thrift:'+thrift).replace('p95:0,','p95:'+nice(Math.max(...ids.map(worst))*1.2)+',').replace(/p95:\{[^}]*\}/,m=>m.replace(/(\w+):0/g,(_,id)=>id+':'+nice(worst(id)*1.2)))
 text=text.replace(part,()=>out)
}
// Second pass: the budget must leave space for a design with room to grow.
const write=process.argv.includes('--write');if(write){
 writeFileSync(file,text)
 const again=(await import(file.href+'?again')).levels
 for(const l of again.filter(l=>l.kind==='build')){
  const best=room(l,{draw,build});if(!best){console.log(l.n,'no design with room');continue}
  if(best.cost<=l.goals.cost)continue
  const i=text.search(new RegExp("\\nB\\("+l.n+",")),j=text.indexOf('\n{',i),k=text.indexOf('cost:'+l.goals.cost,j)
  text=text.slice(0,k)+'cost:'+nice(best.cost)+text.slice(k+('cost:'+l.goals.cost).length)
 }
 writeFileSync(file,text)
 const list=new URL('../hosted/public/era-levels.js',import.meta.url),{code}=await import(list)
 writeFileSync(list,readFileSync(list,'utf8').replace(new RegExp("(\\n"+world+":')\\w*(',)"),(_,a,b)=>a+levels.map(l=>code(l.mode)).join('')+b))
}
