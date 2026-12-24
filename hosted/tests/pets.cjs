// Movement of the living companions: feet on something, or gravity.
const assert=require('node:assert/strict')
const {readFileSync}=require('node:fs')
const file=__dirname+'/../public/'
;(async()=>{
 const {leap,surfaces,createWalker}=await import('data:text/javascript,'+encodeURIComponent(readFileSync(file+'pal3d.js','utf8')))
 const S=100,floor={id:'floor',x0:0,x1:1200,y:800},card={id:'card',x0:300,x1:800,y:560}
 const j=leap({x:0,y:800},{x:200,y:560},1500)
 assert(Math.abs(800+j.vy*j.time+750*j.time**2-560)<1e-6);assert(Math.abs(j.vx*j.time-200)<1e-6)
 // Too narrow, too close to the top and duplicate edges are not places to stand.
 const view={x0:0,x1:1200,y0:0,y1:800}
 assert.deepEqual(surfaces([card,{id:'chip',x0:0,x1:90,y:500},{id:'top',x0:0,x1:900,y:40},{id:'inner',x0:310,x1:790,y:563},{id:'gone',x0:0,x1:900,y:1500}],view,S).map(s=>s.id),['card'])
 const run=(w,list,seconds,check=()=>{})=>{for(let i=0;i<seconds*60;i++){w.step(1/60,typeof list==='function'?list(i):list);check(w,i)}}
 const make=()=>{const w=createWalker(S);w.put(1000,floor);return w}
 // Walk, crouch, leap and land on the card. Never hover on the way.
 let w=make(),seen=new Set()
 const list=[card,floor]
 w.go(w.route(list,'card',600))
 run(w,list,9,w=>{seen.add(w.state);if(['stand','walk','crouch','land'].includes(w.state))assert.equal(w.y,list.find(s=>s.id===w.on).y)})
 assert.equal(w.on,'card');assert(Math.abs(w.x-600)<S*.3);assert.deepEqual([...seen].sort(),['crouch','jump','land','stand','walk'])
 // Scrolling carries it. Losing the card drops it to the floor.
 w.step(1/60,[{...card,y:500},floor]);assert.equal(w.y,500)
 w.step(1/60,[floor]);assert.equal(w.state,'fall')
 run(w,[floor],3);assert.equal(w.on,'floor');assert.equal(w.y,800);assert.equal(w.state,'stand')
 // A card that vanishes mid-leap must not catch it in the air.
 w=make();w.go(w.route(list,'card',600));let left=false
 run(w,()=>{left||=w.state==='jump';return left?[floor]:list},9)
 assert.equal(w.on,'floor');assert.equal(w.y,800)
 // Out of reach is refused, in height and when the edge is already gone.
 assert.equal(make().route([{...card,y:100},floor],'card',600),null);assert.equal(make().route([floor],'card'),null)
 // Dropped by hand, it lands on what is below. Phone-width pages keep it inside.
 w.hold(500,200);run(w,list,.5);assert.equal(w.y,200);w.release();run(w,list,3);assert.equal(w.on,'card')
 const phone={id:'floor',x0:0,x1:320,y:600};w=createWalker(S);w.put(900,phone);assert(w.x<=320-S*.4)
 // Every companion's portrait can breathe, blink and look around: lids open downwards and meet inside the eye.
 const {rigs}=await import('data:text/javascript,'+encodeURIComponent(readFileSync(file+'painting.js','utf8')))
 assert.deepEqual(Object.keys(rigs).sort(),['ember','limon','mango','moss','nova','vesper'])
 for(const [who,rig] of Object.entries(rigs)){
   for(const mood of ['','-sad'])assert.equal(readFileSync(file+'pet-'+who+mood+'.webp').toString('latin1',8,12),'WEBP')
   assert.equal(rig.eyes.length,2)
   for(const e of rig.eyes){
     assert(e.up.length===6&&e.low.length===6&&e.up.every((y,i)=>y<=e.low[i]),who)
     if(rig.fold[3])for(let i=1;i<5;i++){const t=i/5,y=e.close[0]+(e.close[1]-e.close[0])*t+e.close[2]*4*t*(1-t);assert(y>e.up[i]&&y<e.low[i]+2,who+' lid '+i)}
   }
 }
 // Each companion has one picture with every moment of its steps, in the order the studio films them.
 const page=readFileSync(file+'pal3d.js','utf8'),order=JSON.parse(page.match(/export const strides=(\{.*?\})/)[1].replace(/(\w+):/g,'"$1":'))
 assert.equal(Object.values(order).reduce((a,b)=>a+b),36)
 const studio=__dirname+'/../art/studio/strides.json';if(require('node:fs').existsSync(studio))assert.deepEqual(Object.entries(order),Object.entries(JSON.parse(readFileSync(studio,'utf8')).moves))
 for(const who of Object.keys(rigs)){const b=readFileSync(file+'pet-'+who+'-moves.webp');assert.equal(b.toString('latin1',8,12),'WEBP');assert.deepEqual([b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1],[2400,2400],who)}
 // Every model carries each movement and accessory the page asks for.
 const extra={ember:['sniff','dig'],moss:['munch','roll']}
 for(const who of ['ember','moss','vesper','nova','mango','limon']){
   const glb=readFileSync(file+'pet-'+who+'.glb');assert.equal(glb.toString('latin1',0,4),'glTF')
   const model=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)))
   const clips=model.animations.map(a=>a.name),nodes=model.nodes.map(n=>n.name)
   if(who==='mango'||who==='limon'){
     assert.equal(nodes.includes('gear_-1'),who==='mango')
     assert(!nodes.includes('tongue'))
     const iris=model.materials.find(m=>m.name==='iris').pbrMetallicRoughness.baseColorFactor
     assert(iris[1]>iris[0]&&iris[1]>iris[2])
   }
   const portraits=['','-sad'].map(suffix=>readFileSync(file+'pet-'+who+suffix+'.webp'))
   assert(!portraits[0].equals(portraits[1]),who+' has a distinct sad pose')
   for(const webp of portraits){
     assert.equal(webp.toString('ascii',8,16),'WEBPVP8X')
     assert(webp[20]&16,'Transparent portrait for '+who)
     assert.equal(webp.readUIntLE(24,3)+1,768)
     assert.equal(webp.readUIntLE(27,3)+1,768)
   }
   for(const c of ['idle','walk','run','crouch','jump','fall','land','sit','groom','sleep','type','think','sad','win','play','bat','scratch','piano','stretch','turn','beg',...extra[who]||[]])assert(clips.includes(c),who+' '+c)
   for(const i of [3,4,5,6,7,8,9,12,14,15,16,17,18,19])assert(nodes.includes('gear_'+i),who+' gear_'+i)
 }
 console.log('Walking, leaping, scrolling, falling, reach, dragging and the six models passed.')
})().catch(e=>{console.error(e);process.exitCode=1})
