// Short notation for a design, and the automatic layout. Example: 'u:client b:balancer s:service(M,2) q:sql(replicas=1,!index)@va | u>b>s>q'. The @ names a region
import {clean,cities,isUser,parts} from './era-parts.js'
const props=text=>{
 const out={}
 for(const w of (text||'').split(',').filter(Boolean)){
  if(/^(S|M|L|XL)$/.test(w))out.size=w
  else if(/^\d+$/.test(w))out.copies=+w
  else if(w.startsWith('runs='))out.runs=w.slice(5).split('+')
  else if(w.includes('=')){const [k,v]=w.split('=');out[k]=Number.isNaN(+v)?v:+v}
  else out[w.replace('!','')]=!w.startsWith('!')
 }
 return out
}
export function draw(text){
 const [a,b='']=text.split('|'),nodes=[],links=[]
 for(const w of a.trim().split(/\s+/)){
  const m=/^(\w+):(\w+)(?:\.(\w+))?(?:\((.*)\))?(?:@(\w+))?$/.exec(w);if(!m||!parts[m[2]])throw Error('Unknown piece '+w)
  const p=props(m[4]),{runs,...rest}=p,bad=Object.keys(rest).find(k=>!parts[m[2]].props[k]);if(bad)throw Error('Unknown setting '+w)
  nodes.push({id:m[1],type:m[2],props:rest,...(m[5]?{at:m[5]}:{}),...(m[3]?{vendor:m[3]}:{}),...(runs?{runs}:{}),...(parts[m[2]].fixed?{lock:1}:{})})
 }
 for(const chain of b.trim().split(/\s+/).filter(Boolean)){const ids=chain.split('>');for(let i=1;i<ids.length;i++)links.push([ids[i-1],ids[i]])}
 const out=layout(clean({nodes,links}));if(out.nodes.length!==nodes.length||out.links.length!==links.length)throw Error('Bad design '+text)
 return out
}
// Columns follow the way a request travels. Things nobody calls wait at the bottom.
export function layout(design){
 const depth={},roots=design.nodes.filter(a=>isUser(a.type)||a.type==='scheduler')
 let wave=roots.map(a=>a.id);wave.forEach(id=>depth[id]=0)
 for(let i=1;i<14&&wave.length;i++){const next=new Set();for(const [a,b] of design.links)if(wave.includes(a)&&(depth[b]??-1)<i){depth[b]=i;next.add(b)}wave=[...next]}
 const last=Math.max(1,...Object.values(depth)),cols={},rest=design.nodes.filter(a=>depth[a.id]===undefined)
 for(const a of design.nodes)if(depth[a.id]!==undefined)(cols[depth[a.id]]??=[]).push(a)
 // Each region gets its own band of rows, and connected pieces without a region get one after the first, so no border holds a piece of somewhere else.
 const zones=Object.keys(cities).filter(c=>design.nodes.some(a=>a.at===c))
 if(zones.length&&design.links.length){
  const tall=112,wide2=Math.max(186,760/Math.max(4,last)),columns=Object.keys(cols).length;let top=30
  const band=(nodes,gap)=>{const mine={};for(const a of nodes)(mine[depth[a.id]??columns]??=[]).push(a)
   const most=Math.max(0,...Object.values(mine).map(l=>l.length));for(const [c,list] of Object.entries(mine))list.forEach((a,i)=>{a.x=Math.round(60+c*wide2);a.y=Math.round(top+(most-list.length)*tall/2+i*tall)});if(most)top+=most*tall+gap}
  const free=design.nodes.filter(a=>!a.at)
  zones.forEach((z,i)=>{band(design.nodes.filter(a=>a.at===z),i?46:30);if(!i)band(free.filter(a=>depth[a.id]!==undefined),30)})
  free.filter(a=>depth[a.id]===undefined).forEach((a,i)=>{a.x=40+i%5*190;a.y=top+Math.floor(i/5)*tall})
  return design
 }
 const high=Math.max(1,...Object.values(cols).map(c=>c.length)),row=112,wide=Math.max(4,last)
 for(const [c,list] of Object.entries(cols))list.forEach((a,i)=>{a.x=Math.round(40+c*Math.max(186,760/wide));a.y=Math.round(30+(high-list.length)*row/2+i*row)})
 if(!design.links.length){design.nodes.forEach((a,i)=>{a.x=40+i%4*200;a.y=60+Math.floor(i/4)*row});return design}
 rest.forEach((a,i)=>{a.x=40+i%5*190;a.y=30+high*row+Math.floor(i/5)*row})
 return design
}
