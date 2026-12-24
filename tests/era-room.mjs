// The cheapest small improvement of a known design that also earns the third star. Used by the calibrator and by the tests.
const up={S:'M',M:'L',L:'XL'}
function steps(d){
 const out=[]
 d.nodes.forEach((a,i)=>{
  const add=fn=>{const c=structuredClone(d);fn(c.nodes[i].props);out.push(c)}
  if(a.props.copies)add(p=>{p.copies++;if(p.max)p.max=Math.max(p.max+1,p.copies)})
  if(a.props.max)add(p=>p.max+=2)
  if(up[a.props.size]&&(a.props.size!=='L'||a.type==='sql'))add(p=>p.size=up[p.size])
  if(a.type==='limiter')add(p=>p.limit=Math.round(p.limit*1.3))
  if(a.type==='cache')add(p=>p.gb*=2)
  if(a.type==='stream')add(p=>p.shards+=2)
 })
 return out
}
export function room(level,{draw,build}){
 const free={...level,goals:{...level.goals,cost:1e9}},good=d=>{const r=build(free,d);return r.stars&4?{design:d,cost:r.sim.cost}:null}
 let wave=[level.ref,level.alt].map(d=>draw(d))
 for(let i=0;i<4;i++){
  const found=wave.map(good).filter(Boolean).sort((a,b)=>a.cost-b.cost);if(found.length)return found[0]
  wave=[...new Map(wave.flatMap(steps).map(d=>[JSON.stringify(d.nodes),d])).values()].slice(0,400)
 }
 return null
}
