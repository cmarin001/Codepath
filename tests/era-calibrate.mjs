// Fills the goals written as 0 in a world file with values measured on its reference and its alternative. Run: node tests/era-calibrate.mjs 1 [--write]
import {readFileSync,writeFileSync} from 'node:fs'
import {draw} from '../hosted/public/era-design.js'
import {build} from '../hosted/public/era-check.js'
import {room} from './era-room.mjs'
const world=process.argv[2]||1,file=new URL('../hosted/public/era-w'+world+'.js',import.meta.url),{levels}=await import(file)
let text=readFileSync(file,'utf8')
const nice=x=>{const s=x<100?5:x<400?10:x<1000?50:100;return Math.ceil(x/s)*s}
for(const l of levels.filter(l=>l.kind==='build')){
 const zero=l.goals.ok===0||l.goals.cost===0||l.thrift===0||l.goals.p95===0||Object.values(l.goals.p95||{}).includes(0)
 if(!zero)continue
 const free={...l,goals:{...l.goals,ok:0,cost:1e9,p95:0}},[r,a]=[l.ref,l.alt].map(d=>build(free,draw(d),{light:true}))
 if(!r.ready||!a.ready){console.log(l.n,'NOT READY',JSON.stringify(r.gaps),JSON.stringify(a.gaps));continue}
 const worst=id=>Math.max(r.sim.flows[id].p95,a.sim.flows[id].p95),ids=Object.keys(r.sim.flows)
 const cost=nice(Math.max(r.sim.cost,a.sim.cost)*1.05),thrift=Math.ceil(Math.min(r.sim.cost,a.sim.cost)*1.03),ok=Math.floor(Math.min(r.sim.ok,a.sim.ok)*1000-2)/10
 const i=text.search(new RegExp("\\nB\\("+l.n+",")),j=text.indexOf('\n',text.indexOf('{load',i)),part=text.slice(i,j<0?undefined:j)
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
  const i=text.search(new RegExp("\\nB\\("+l.n+",")),j=text.indexOf('{load',i),k=text.indexOf('cost:'+l.goals.cost,j)
  text=text.slice(0,k)+'cost:'+nice(best.cost)+text.slice(k+('cost:'+l.goals.cost).length)
 }
 writeFileSync(file,text)
}
