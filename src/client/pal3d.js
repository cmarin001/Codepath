// Living pets. Loaded only when a 3D companion is shown. Models come from art/pets.
// The first half is plain movement and has no browser dependencies.

/* ---------- movement: something is always under the feet, or gravity applies ---------- */
export function leap(from,to,gravity,clearance=18+Math.abs(to.x-from.x)*.12){
 const top=Math.min(from.y,to.y)-clearance
 const vy=-Math.sqrt(2*gravity*(from.y-top))
 const time=-vy/gravity+Math.sqrt(2*(to.y-top)/gravity)
 return {vx:(to.x-from.x)/time,vy,time}
}
export function surfaces(boxes,view,size){
 const kept=[]
 for(const b of [...boxes].sort((a,c)=>a.y-c.y)){
   const x0=Math.max(b.x0,view.x0),x1=Math.min(b.x1,view.x1)
   if(x1-x0<size*1.3||b.y<view.y0+size*1.05||b.y>view.y1-size*.35)continue
   if(kept.some(k=>Math.abs(k.y-b.y)<8&&k.x0<x1&&k.x1>x0))continue
   kept.push({id:b.id,x0,x1,y:b.y})
 }
 return kept
}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))

export function createWalker(size,floorId='floor'){
 const w={x:0,y:0,vx:0,vy:0,dir:-1,on:floorId,state:'stand',clock:0,span:1,speed:0,plan:null}
 const inset=()=>size*.42
 const range=s=>{const m=Math.min(inset(),(s.x1-s.x0)/2);return [s.x0+m,s.x1-m]}
 const gravity=()=>size*15
 const find=(list,id)=>list.find(s=>s.id===id)
 w.resize=v=>{size=v}
 w.put=(x,s)=>{const [a,b]=range(s);Object.assign(w,{x:clamp(x,a,b),y:s.y,vx:0,vy:0,on:s.id,state:'stand',plan:null})}
 // Returns the take-off and landing points, or null when no animal could make the jump.
 w.route=(list,id,x)=>{
   const here=find(list,w.on),there=find(list,id)
   if(!here||!there)return null
   const [a,b]=range(there),tx=clamp(x??a+(b-a)*Math.random(),a,b)
   if(here===there)return {id,x:tx,from:tx}
   const [c,d]=range(here),run=size*1.25
   const options=[tx-run,tx+run].map(v=>clamp(v,c,d)).sort((p,q)=>Math.abs(Math.abs(p-tx)-run)-Math.abs(Math.abs(q-tx)-run)||Math.abs(p-w.x)-Math.abs(q-w.x))
   const from=options[0]
   if(here.y-there.y>size*3.2||Math.abs(tx-from)>size*4)return null
   return {id,x:tx,from}
 }
 w.go=(route,fast=false)=>{if(route&&w.state!=='held')w.plan={...route,fast}}
 w.hold=(x,y)=>Object.assign(w,{x,y,vx:0,vy:0,state:'held',on:null,plan:null})
 w.release=()=>{if(w.state==='held')w.state='fall'}
 const fall=()=>Object.assign(w,{state:'fall',on:null,plan:null,vx:w.vx*.3})
 w.busy=()=>w.state!=='stand'||!!w.plan
 w.step=(dt,list)=>{
   w.clock+=dt
   if(w.state==='held')return w
   if(w.state==='jump'||w.state==='fall'){
     const before=w.y
     w.vy+=gravity()*dt;w.x+=w.vx*dt;w.y+=w.vy*dt
     const floor=find(list,floorId)
     w.x=clamp(w.x,floor.x0+inset(),floor.x1-inset())
     const goal=w.state==='jump'?find(list,w.target):null
     const under=(goal?[goal,floor]:list).filter(s=>w.x>=s.x0&&w.x<=s.x1&&before<=s.y+4&&w.y>=s.y).sort((a,b)=>a.y-b.y)[0]
     if(w.vy>0&&(under||w.y>=floor.y)){
       const s=under||floor
       Object.assign(w,{y:s.y,on:s.id,state:'land',clock:0,vx:0,vy:0,span:.42})
     }
     return w
   }
   const s=find(list,w.on)
   if(!s||w.x<s.x0-2||w.x>s.x1+2){fall();return w}
   w.y=s.y          // Ride along when the page scrolls.
   if(w.state==='land'||w.state==='crouch'){
     if(w.clock<w.span)return w
     if(w.state==='crouch'){
       const goal=find(list,w.plan?.id)
       if(!goal){w.plan=null;w.state='stand';return w}
       const [a,b]=range(goal),j=leap(w,{x:clamp(w.plan.x,a,b),y:goal.y},gravity())
       w.target=goal.id;w.plan=null
       Object.assign(w,{vx:j.vx,vy:j.vy,span:j.time,state:'jump',on:null,clock:0})
       return w
     }
     w.state='stand'
   }
   if(!w.plan){w.state='stand';return w}
   if(!find(list,w.plan.id)){w.plan=null;w.state='stand';return w}
   const [a,b]=range(s),goal=clamp(w.plan.from,a,b),gap=goal-w.x
   const quick=w.plan.fast||Math.abs(gap)>size*3.5
   if(w.state==='stand')w.quick=quick
   w.speed=size*(w.quick?2.5:.78)
   if(Math.abs(gap)>1){
     w.dir=Math.sign(gap);w.state='walk'
     w.x+=clamp(gap,-w.speed*dt,w.speed*dt)
     return w
   }
   if(w.plan.id===w.on){w.plan=null;w.state='stand';return w}
   w.dir=Math.sign(w.plan.x-w.x)||w.dir
   Object.assign(w,{state:'crouch',clock:0,span:w.plan.fast?.22:.62})
   return w
 }
 return w
}

/* ---------- coats: palettes for the masks painted in Blender ---------- */
// base, patches, underside, points, stripes, then the strength of each mask
const natural={
 mango:['#ffc58d','#f59a57','#fffdfb','#ff9a52','#cf5a2a',.88,1,0,.95],
 limon:['#ff9737','#ed6615','#ffdf9b','#df7a26','#a43609',.88,1,0,.94],
 nova:['#aaaec0','#777b8e','#faf4f1','#777b8e','#3f4051',.85,1,0,.88],
 ember:['#ee6d1f','#c2480f','#fdebd0','#2c2024','#2c2024',.85,1,1,0],
 moss:['#f7d6ac','#f7d6ac','#f7d6ac','#2c2325','#2c2325',0,0,1,0],
 vesper:['#c07a35','#84441c','#f6dcae','#6a3215','#6e3516',.9,1,1,.85],
 mouse:['#cdb29c','#a58a76','#fff4e8','#6b564b','#5c483f',.85,1,0,.25]
}
// Length of the longest hairs. Feathers stay short.
const plush={mango:.116,limon:.108,nova:.102,ember:.092,moss:.080,vesper:.042,mouse:.026}
// The mouse is modelled three times smaller, so its hairs are finer.
const grain={mouse:3.2}
// Darker beneath the lid, with light reflected in the lower iris.
const irisTones={
 mango:['#3f8a45','#c9ee8c'],limon:['#074237','#57efae'],nova:['#75310b','#ffce57'],
 ember:['#622610','#ffae3b'],moss:['#371b15','#c2773b'],vesper:['#813d0b','#ffd958']
}
// Keyed by position in the market list.
const special={
 20:['#efe0c8','#efe0c8','#f8efdf','#4a3429','#4a3429',0,.5,.95,0],
 21:['#24222b','#24222b','#fffdf8','#24222b','#24222b',0,1,0,0],
 22:['#a9b0b6','#a9b0b6','#eef1f2','#8d959c','#3d444c',0,.7,.2,.95],
 23:['#2f2622','#c8702c','#8a4d26','#2f2622','#d99a55',1,.35,.2,.3],
 24:['#f4f7fb','#dfe7f0','#ffffff','#c3ced9','#c3ced9',.7,1,.55,0],
 25:['#5d606b','#34363f','#eceef1','#1d1c22','#1d1c22',.9,1,1,0],
 26:['#f3e3cc','#f3e3cc','#f3e3cc','#77492c','#77492c',0,0,1,0],
 27:['#f8f8f6','#ebebe8','#ffffff','#b4b8bd','#62646a',.6,1,.35,.6],
 28:['#dba75f','#b08551','#fffaf0','#7a5632','#8b8a8c',.8,1,.8,.3]
}
// Items that share one shape and differ only in colour.
const shape=id=>id===10||id===11?9:id===13?12:id
const hex=(E,c)=>new E.Color(c)
function coat(E,who,look){
 let c=natural[who]
 if(special[look.Skin?.id])c=special[look.Skin.id]
 const colors=c.slice(0,5).map(v=>hex(E,v))
 // The magic tints wash over the animal's own markings.
 if(look.Skin&&!special[look.Skin.id])for(const v of colors)v.lerp(hex(E,look.Skin.color),.62)
 return {colors,amount:c.slice(5)}
}

/* ---------- the animal ---------- */
// Light as an illustrator paints it: a soft edge between light and shade, shade that stays colourful
// (lilac on white, rust on orange), and a golden line where the sun catches the coat. It needs no lamps.
const painted=(E,opt={})=>{
 const m=new E.MeshLambertMaterial({vertexColors:true,side:opt.leaf?E.DoubleSide:0,...opt.color?{color:opt.color,vertexColors:false}:{}})
 m.onBeforeCompile=s=>{
   if(opt.leaf)s.vertexShader='attribute float press;attribute vec3 _root;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=mix(_root,position,vec3(press));')
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 n=normalize(vNormal);${opt.leaf?'':'if(!gl_FrontFacing)n=-n;'}
    float key=dot(n,normalize(vec3(-.52,.70,.50))),lit=smoothstep(-.10,.42,key),deep=smoothstep(-.05,-.65,key);
    vec3 c=diffuseColor.rgb;float warm=smoothstep(.04,.40,c.r-c.b);
    vec3 shade=c*mix(vec3(.66,.60,.80),vec3(.80,.47,.36),warm);
    c=mix(shade,c*mix(vec3(1.),vec3(1.05,1.03,.96),warm),lit);c=mix(c,shade*vec3(.80,.72,.84),deep*.7);
    float rim=pow(1.-clamp(abs(n.z),0.,1.),2.6)*smoothstep(-.1,.6,dot(n,normalize(vec3(-.65,.72,-.1))));
    c+=vec3(1.,.66,.28)*rim*.55;outgoingLight=c;
    #include <opaque_fragment>`)
 }
 m.customProgramCacheKey=()=>'painted'+!!opt.leaf+!!opt.color
 return m
}
let engine
const load=()=>engine??=import('./three-engine.js')
const files=new Map()

// host: a scene that already has its own light, camera and drawing. Without it the animal brings them.
export async function animal(who,host){
 const E=await load()
 // One download, one independent copy per stage.
 if(!files.has(who))files.set(who,new E.FileLoader().setResponseType('arraybuffer').loadAsync(new URL('pet-'+who+'.glb',document.baseURI).href))
 let gltf
 try{gltf=await new E.GLTFLoader().parseAsync(await files.get(who),'')}catch(error){files.delete(who);throw error}
 const scene=host?.scene||new E.Scene(),turn=new E.Group(),model=gltf.scene
 scene.add(turn);turn.add(model)
 let canvas,renderer,camera
 if(!host){
 scene.add(new E.HemisphereLight('#fff6ea','#8d7fa8',2.1))
 const sun=new E.DirectionalLight('#fff1da',2.6);sun.position.set(-2,4,4);scene.add(sun)
 const rim=new E.DirectionalLight('#ffda91',1.85);rim.position.set(-3,3,-3);scene.add(rim)
 canvas=document.createElement('canvas')
 canvas.className='palCanvas';canvas.setAttribute('aria-hidden','true')
 renderer=new E.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
 renderer.setClearColor(0,0)
 camera=new E.OrthographicCamera(-1,1,1,-1,.1,30)
 camera.position.set(0,1.55,8);camera.lookAt(0,.75,0)
 }
 // Contact shadow on whatever the paws are touching.
 const disc=document.createElement('canvas');disc.width=disc.height=64
 const pen=disc.getContext('2d'),fade=pen.createRadialGradient(32,32,2,32,32,32)
 fade.addColorStop(0,'rgba(24,14,48,.62)');fade.addColorStop(.55,'rgba(24,14,48,.28)');fade.addColorStop(1,'rgba(24,14,48,0)')
 pen.fillStyle=fade;pen.fillRect(0,0,64,64)
 const shadow=new E.Mesh(new E.PlaneGeometry(1,1.9),new E.MeshBasicMaterial({map:new E.CanvasTexture(disc),transparent:true,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.004;turn.add(shadow)

 const meshes=[];model.traverse(o=>{if(o.isMesh)meshes.push(o)})
 const locks=!!meshes.find(o=>o.material.name==='locks')
 const skins=[],gear=new Map(),props=[],shells=host?.shells||(innerWidth<700?12:22),fine=grain[who]||1
 for(const o of meshes){
   o.frustumCulled=false
   // Held only during its own movement, such as the bamboo in 'munch'.
   const prop=[o,o.parent].map(v=>/^prop_([a-z]+)/.exec(v?.name)?.[1]).find(Boolean)
   if(prop){props.push([prop,o]);continue}
   const part=o.name.startsWith('gear_')?o:o.parent?.name.startsWith('gear_')?o.parent:null
   if(part){
     const id=Number(part.name.slice(5))
     let piece=o
     if(id>=14&&id<20){       // Toys stay on the ground instead of following a bone.
       piece=new E.Mesh(o.geometry,o.material);piece.frustumCulled=false
       turn.add(piece);o.visible=false
     }
     if(o.material.name==='tint')piece.material=o.material.clone()
     piece.material.vertexColors=false
     piece.visible=false
     if(!gear.has(id))gear.set(id,[])
     gear.get(id).push(piece)
     continue
   }
   if(o.material.name==='iris'&&irisTones[who]){
     const p=o.geometry.attributes.position,colors=new E.BufferAttribute(new Float32Array(p.count*3),3)
     o.geometry.computeBoundingBox()
     const {min,max}=o.geometry.boundingBox,[top,bottom]=irisTones[who].map(hex=>new E.Color(hex)),tint=new E.Color()
     for(let i=0;i<p.count;i++){
       tint.copy(bottom).lerp(top,(p.getY(i)-min.y)/(max.y-min.y))
       colors.setXYZ(i,tint.r,tint.g,tint.b)
     }
     o.geometry.setAttribute('color',colors)
     o.material=new E.MeshStandardMaterial({vertexColors:true,roughness:.22})
   }
   if(host)o.castShadow=true
   if(locks&&!host&&/^(pink|coral|cream)$/.test(o.material.name))o.material=painted(E,{color:o.material.color})
   if(o.material.name!=='fur'&&o.material.name!=='locks')continue
   const mask=o.geometry.attributes.color,pigment=new E.BufferAttribute(new Float32Array(mask.count*3),3)
   o.geometry.setAttribute('color',pigment)
   const press=new E.BufferAttribute(new Float32Array(mask.count).fill(1),1)
   o.geometry.setAttribute('press',press)
   skins.push({mask,pigment,shade:o.geometry.attributes.uv,press,at:o.geometry.attributes._root||o.geometry.attributes.position,tip:o.geometry.attributes._root&&o.geometry.attributes.position})
   o.material=locks&&!host?painted(E,{leaf:o.material.name==='locks'}):new E.MeshStandardMaterial({vertexColors:true,roughness:.95,side:o.material.name==='locks'?E.DoubleSide:0})
   const hairy=mask.count>2500&&!locks
   for(let i=1;hairy&&i<=shells;i++){
     const h=i/shells,layer=o.clone()
     layer.material=new E.MeshStandardMaterial({vertexColors:true,roughness:1})
     layer.material.onBeforeCompile=s=>{
       s.uniforms.level={value:h}
       s.vertexShader='uniform float level;attribute float press;varying vec3 vRoot;varying float vLong;\n'+s.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nvRoot=position;vLong=uv.x*press;transformed+=(normal+vec3(0.,-.60,-.38)*level*level)*level*vLong*'+(plush[who]||.098)+';')
       if(!s.vertexShader.includes('attribute vec2 uv'))s.vertexShader='#define USE_UV\n'+s.vertexShader
       s.fragmentShader='uniform float level;varying vec3 vRoot;varying float vLong;\nfloat strand(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}\n'+
        // Hairs gather into soft locks.
        'float lock(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0.,1.);return mix(mix(mix(strand(i),strand(i+e.yxx),f.x),mix(strand(i+e.xyx),strand(i+e.yyx),f.x),f.y),mix(mix(strand(i+e.xxy),strand(i+e.yxy),f.x),mix(strand(i+e.xyy),strand(i+e.yyy),f.x),f.y),f.z);}\n'+
        s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nvec3 cell=vRoot*'+(150*fine).toFixed(1)+';vec3 id=floor(cell);float tall=(.45+.55*strand(id))*(.42+.58*smoothstep(.2,.75,lock(vRoot*vec3(24.,24.,13.)*'+fine.toFixed(1)+')));\nif(vLong<.03||level>tall||length(fract(cell)-.5)>.80*(1.-level/tall*.62))discard;\ndiffuseColor.rgb*=.86+.17*level;')
     }
     layer.material.customProgramCacheKey=()=>'fur'+who
     layer.renderOrder=i;o.parent.add(layer)
     if(layer.isSkinnedMesh)layer.bind(o.skeleton,o.bindMatrix)
   }
 }
 const mixer=new E.AnimationMixer(model),actions={}
 for(const clip of gltf.animations)actions[clip.name]=mixer.clipAction(clip)
 // Fur lies flat under cloth. One pass per garment, measured in the modelling pose.
 const flat=new Map()
 function under(id){
   if(!flat.has(id)){
     const cloth=[]
     for(const {geometry} of gear.get(id)||[]){const p=geometry.attributes.position;for(let i=0;i<p.count;i++)cloth.push(p.getX(i),p.getY(i),p.getZ(i))}
     flat.set(id,skins.map(({at,tip})=>Float32Array.from({length:at.count},(_,i)=>{
       const x=at.getX(i),y=at.getY(i),z=at.getZ(i);let near=1,above=0
       for(let k=0;k<cloth.length;k+=3){const a=cloth[k]-x,b=cloth[k+1]-y,c=cloth[k+2]-z,d=a*a+b*b+c*c;if(d<near){near=d;above=b<-.01}}
       if(above&&locks&&(id===-1||id>5&&id<9))return 1     // long hair falls over a collar
       if(tip){const x=tip.getX(i),y=tip.getY(i),z=tip.getZ(i);for(let k=0;k<cloth.length;k+=3)near=Math.min(near,(cloth[k]-x)**2+(cloth[k+1]-y)**2+(cloth[k+2]-z)**2);return clamp((Math.sqrt(near)-.05)/.06,.03,1)}
       return .22+.78*clamp((Math.sqrt(near)-.062)/.045,0,1)
     })))
   }
   return flat.get(id)
 }
 const once=new Set(['crouch','jump','land','pounce','wake','startle'])
 let current,wide=3,high=2.1,ppu=1,toy=null,worn={}
 const pet={
   canvas,shadow,turn,
   play(name,rate=1){
     const next=actions[name]||actions.sit
     if(current!==next){
       next.reset();next.setLoop(once.has(name)?E.LoopOnce:E.LoopRepeat,Infinity)
       next.clampWhenFinished=true
       next.play()
       if(current)current.crossFadeTo(next,once.has(name)?.10:.24,false)
       current=next;pet.clip=name
     }
     current.timeScale=rate
   },
   // A settled, open-eyed pose for paused and reduced-motion companions.
   still(name,at=.05){
     mixer.stopAllAction();current=null;pet.play(name);current.time=at;mixer.update(0)
   },
   phase:()=>current?current.time/current.getClip().duration:0,
   length:name=>actions[name]?.getClip().duration||1,
   size(px,w=3,h=2.1,foot=.30){
     wide=w;high=h;ppu=px/1.2
     renderer.setPixelRatio(2)     // Oversample ordinary screens so single hairs stay soft.
     renderer.setSize(Math.round(wide*ppu),Math.round(high*ppu))
     const tilt=Math.cos(Math.atan(.1))
     Object.assign(camera,{left:-wide/2,right:wide/2,bottom:-foot-.75*tilt,top:high-foot-.75*tilt})
     camera.updateProjectionMatrix()
     canvas.style.left='calc(50% - '+wide*ppu/2+'px)';canvas.style.bottom=-foot*ppu+'px'
   },
   dress(look){
     worn=look
     const {colors,amount}=coat(E,who,look),out=new E.Color()
     for(const {mask,pigment,shade} of skins){
       for(let i=0;i<mask.count;i++){
         out.copy(colors[0])
         out.lerp(colors[1],mask.getX(i)*amount[0]);out.lerp(colors[3],mask.getZ(i)*amount[2])
         // Stripes sit on the fur, never over the white underside.
         out.lerp(colors[4],mask.getW(i)*amount[3]*(1-mask.getY(i)));out.lerp(colors[2],mask.getY(i)*amount[1])
         const v=1-shade.getY(i)     // glTF flips V.
         pigment.setXYZ(i,out.r*v,out.g*v,out.b*v)
       }
       pigment.needsUpdate=true
     }
     const ids=new Map(Object.values(look).map(v=>[shape(v.id),v.color]))
     // The blue ribbon is part of Mango's default look, outside the market inventory.
     if(who==='mango'&&!look.Gem&&!look.Cape&&!look.Glasses)ids.set(-1,'#215ab0')
     const cover=[...ids.keys()].filter(id=>(id===-1||id>2&&id<14)&&gear.has(id)).map(under)
     skins.forEach(({press},n)=>{for(let i=0;i<press.count;i++)press.setX(i,Math.min(1,...cover.map(c=>c[n][i])));press.needsUpdate=true})
     for(const [id,parts] of gear)for(const p of parts){
       if(id<14)p.visible=ids.has(id)
       if(p.material.name==='tint')p.material.color.set(ids.get(id)||'#ff9d4d')
     }
     pet.toy(toy)
   },
   toy(state,t=0,spare=18){
     toy=state
     const own=worn.Relic?.id
     const id=own>=14&&own<20?own:spare
     for(const [k,parts] of gear)if(k>=14&&k<20)for(const p of parts){
       p.visible=k===id&&(state==='bat'||state==='rest'&&own===id)
       p.position.x=state==='bat'?.16*Math.sin(t*7.85):.18
       p.rotation.y=state==='bat'&&k!==14?t*2:0
     }
   },
   draw(dt,visible=true){for(const [clip,o] of props)o.visible=pet.clip===clip;mixer.update(dt);if(visible)renderer?.render(scene,camera)},
   dispose(){
     mixer.stopAllAction()
     turn.traverse(o=>{o.geometry?.dispose();o.material?.dispose?.()});turn.removeFromParent()
     if(!renderer)return
     renderer.dispose();renderer.forceContextLoss();canvas.remove()     // Browsers allow only a few live contexts.
   }
 }
 return pet
}

/* ---------- the page as a playground ---------- */
const solid=new WeakMap()
function ledge(el){
 // An edge counts only if the learner can see it.
 if(!solid.has(el)){
   const c=getComputedStyle(el),clear=v=>v==='transparent'||/, 0\)$/.test(v)
   solid.set(el,c.position!=='fixed'&&c.visibility!=='hidden'&&Number(c.opacity)>.5&&(parseFloat(c.borderTopWidth)>0&&!clear(c.borderTopColor)||!clear(c.backgroundColor)||c.backgroundImage!=='none'||c.boxShadow!=='none'))
 }
 return solid.get(el)
}
const poses={idle:'sit',type:'type',think:'think',run:'think',trace:'think',walk:'idle',win:'win',retry:'sad',play:'play',tip:'sit',cry:'sad',mope:'sad',piano:'piano',
 sniff:'sniff',dig:'dig',cinder:'bat',tail:'turn',bamboo:'munch',roll:'roll',tumble:'roll',yawn:'stretch',tilt:'think',preen:'groom',swoop:'win',perch:'sit',
 scratch:'scratch',ball:'bat',jump:'crouch',hunt:'bat',stalk:'crouch',signal:'play',leap:'win',watch:'sit',polish:'groom',moth:'bat',glow:'play',doze:'sleep',spin:'turn',five:'play',beg:'beg'}
// Little surprises mixed into every outing.
const tricks=['spin','five','beg']

// The portrait itself, for animals that have a rig for it. Without it the 3D body does everything.
const paint=who=>import('./painting.js').then(m=>m.living(who)).catch(()=>null)
// How it moves: the Blender body filmed with its whole coat and the finish of the portrait (art/studio/strides.py).
// Every moment is a tile of one picture, in this order.
export const strides={walk:12,run:12,crouch:3,jump:3,fall:3,land:3}
// One tile: its pixels, how many body units it spans, and where the animal stands in it.
const TILE=400,SPAN=2.3,FOOT=[.562,.825]
async function filmed(who){
 const sheet=await createImageBitmap(await(await fetch(new URL('pet-'+who+'-moves.webp',import.meta.url))).blob())
 const canvas=document.createElement('canvas'),g=canvas.getContext('2d');canvas.width=canvas.height=TILE;canvas.className='palPainting palStride';canvas.setAttribute('aria-hidden','true')
 let shade=1
 return {canvas,
   size(px){const w=px/1.2*SPAN;Object.assign(canvas.style,{width:w+'px',height:w+'px',left:`calc(50% - ${w*FOOT[0]}px)`,bottom:-w*(1-FOOT[1])+'px',transformOrigin:FOOT[0]*100+'% 50%'})},
   draw(clip,u,dir,dt){
     let n=Math.min(strides[clip]-1,Math.floor(u*strides[clip]));for(const k in strides){if(k===clip)break;n+=strides[k]}
     g.clearRect(0,0,TILE,TILE);shade+=((clip==='jump'||clip==='fall'?0:1)-shade)*Math.min(1,dt*18)
     g.save();g.translate(TILE*(FOOT[0]-.05),TILE*FOOT[1]);g.scale(1,.13);g.globalAlpha=.26*shade;const s=g.createRadialGradient(0,0,0,0,0,TILE*.27);s.addColorStop(0,'#1b1230');s.addColorStop(1,'transparent');g.fillStyle=s;g.fillRect(-TILE/2,-TILE/2,TILE,TILE);g.restore()
     g.drawImage(sheet,n%6*TILE,Math.floor(n/6)*TILE,TILE,TILE,0,0,TILE,TILE);canvas.style.transform=dir<0?'scaleX(-1)':''
   },
   dispose(){sheet.close()}
 }
}
const moods={idle:'rest',tip:'rest',type:'type',think:'think',run:'think',trace:'think',tilt:'think',win:'happy',play:'happy',five:'happy',leap:'happy',signal:'happy',retry:'rest',cry:'rest',mope:'rest',doze:'doze',watch:'rest',perch:'rest'}

export async function open({root,face,who,view,place}){
 const [pet,art]=await Promise.all([animal(who),paint(who)])
 face.append(pet.canvas);if(art)face.append(art.canvas)
 let dressed=false,shownArt=0,film=null,asked=false,shownFilm=0,gait=0,napAt=70,pointer=null
 let size=100,mode='paused',pose='idle',mood=0,roamUntil=0,nextMove=0,homeX=null,boxes=[],scanned=0,last=0,frame=0,yaw=-.6,restClip='sit',restUntil=0,perform=null,alive=true,time=0,rested=0,shown=0,spin=0,strollAt=art?16:5
 const walker=createWalker(size)
 const box=()=>{const v=view();return {x0:v.x,x1:v.x+v.w,y0:v.y,y1:v.y+v.h}}
 const floor=()=>{const b=box();return {id:'floor',x0:b.x0,x1:b.x1,y:b.y1-3}}
 function scan(now){
   if(now-scanned>450){
     scanned=now
     // The companion is briefly detached while a dialog redraws.
     const host=root.parentElement===document.body?document.querySelector('main')||document.body:root.parentElement||document.body
     boxes=[...host.querySelectorAll('section,article,div,form,pre,table,details,fieldset,aside,nav,ul,ol,li,a,button,blockquote,figure')].filter(el=>{
       if(root.contains(el))return false
       const r=el.getBoundingClientRect()
       if(r.width<size*1.3||r.height<24||r.top<0||r.top>innerHeight||!ledge(el))return false
       const hit=document.elementFromPoint(clamp((r.left+r.right)/2,1,innerWidth-1),r.top+3)
       return hit&&(el.contains(hit)||root.contains(hit))
     }).slice(0,40)
   }
   if(view().closed)return [floor()]
   const live=boxes.filter(el=>el.isConnected).map(el=>{const r=el.getBoundingClientRect();return {id:el,x0:r.left,x1:r.right,y:r.top}})
   return [...surfaces(live,box(),size),floor()]
 }
 const homeAt=()=>{const b=box(),v=view();return homeX===null?v.home??b.x1-size*(art?.82:.62):b.x0+homeX*(b.x1-b.x0)}
 const roaming=()=>time<roamUntil
 function goHome(list,fast){
   if(walker.on==='floor')return walker.go(walker.route(list,'floor',homeAt()),fast)
   // Climb down through whatever is reachable. Falling from any height is safe for a pet.
   walker.go(walker.route(list,'floor',clamp(homeAt(),walker.x-size*2.4,walker.x+size*2.4)),fast)
 }
 function wander(list){
   const choices=list.map(s=>walker.route(list,s.id)).filter(Boolean)
   const other=choices.filter(r=>r.id!==walker.on)
   const pool=other.length&&Math.random()<.78?other:choices
   walker.go(pool[Math.floor(Math.random()*pool.length)],Math.random()<.35)
 }
 function rest(){
   if(mood>=3)return 'sad'
   if(time>restUntil){
     restClip=['lounge','groom','sit','beg','idle','lounge','play','stretch','sit','turn','sleep'][rested++%11]
     restUntil=time+pet.length(restClip)*(restClip==='sleep'?14:restClip==='sit'||restClip==='lounge'?3:1)
   }
   return restClip
 }
 function tick(now){
   frame=0
   if(!alive||mode==='hidden'||document.hidden)return
   const calm=!walker.busy()&&!roaming()&&mode==='free'
   if(calm&&now-last<30){frame=requestAnimationFrame(tick);return}
   const dt=Math.min(.05,(now-last)/1000||0);last=now;time+=dt
   const list=scan(now)
   if(mode==='paused'){
     const s=list.find(v=>v.id===walker.on)
     walker.put(walker.x,s||floor())
   }else{
     if(walker.state==='stand'&&!walker.plan){
       if(roaming()){
         if(time>nextMove){
           if(perform===null&&(nextMove||tricks.includes(pose))){
             // The announced activity comes first, then surprises. Always whole repeats.
             perform=shown++&&Math.random()<.5?tricks[Math.floor(Math.random()*3)]:pose
             const span=pet.length(poses[perform]);nextMove=time+Math.ceil(2.4/span)*span
           }
           else{perform=null;nextMove=time+.01;wander(list)}
         }
       }else if(returning){
         if(walker.on==='floor'&&Math.abs(walker.x-homeAt())<size*.3){returning=false;strollAt=time+(art?22:5)+Math.random()*(art?20:7)}
         else goHome(list,!strolling)
       }else if(strolling){
         // Look around where the walk ended, then go back.
         if(time>strollAt){strolling=false;returning=true;goHome(list,false)}
       }else if(pose==='idle'&&mood<3&&time>strollAt&&!busy()){
         // A short walk along the ground, now and then up to a card nearby.
         const b=box(),lane=view().lane,[l0,l1]=lane&&homeX===null?lane:[b.x0+size*.5,b.x1-size*.5],far=size*(1.5+Math.random()*3),x=clamp(walker.x+(walker.x>(l0+l1)/2?-far:far),Math.min(l0,l1),l1)
         const up=!lane&&Math.random()<.4&&list.filter(s=>s.id!=='floor').map(s=>walker.route(list,s.id)).find(Boolean)
         strolling=true;walker.go(up||walker.route(list,'floor',x),Math.random()<.25);strollAt=time+7+Math.random()*4
       }
     }
     walker.step(dt,list)
   }
   const s=walker.state
   if(mode==='paused')pet.still(mood>=3?'sad':'sit')
   else if(s==='walk')pet.play(walker.quick?'run':'walk',walker.quick?walker.speed/(size/1.2)/3.53:walker.speed/(size/1.2)/.531)
   else if(s==='crouch')pet.play('crouch',.8/walker.span)
   else if(s==='jump')pet.play('jump',.7/walker.span)
   else if(s==='fall'||s==='held')pet.play('fall')
   else if(s==='land')pet.play('land',.6/walker.span)
   else pet.play(roaming()?perform?poses[perform]:'idle':pose==='idle'||pose==='tip'?rest():poses[pose]||'sit')
   const front=pet.clip==='piano'||pet.clip==='play'
   const facing=walker.dir*(front?.12:s==='walk'||s==='crouch'||s==='jump'||s==='land'||s==='fall'?1.32:.72)
   yaw=mode==='paused'?facing:yaw+(facing-yaw)*Math.min(1,dt*9);
   if(pet.clip==='turn')spin=pet.phase()*Math.PI*2
   else{if(spin>Math.PI)spin-=Math.PI*2;spin*=Math.max(0,1-dt*9)}
   pet.turn.rotation.y=yaw+spin
   const air=s==='jump'||s==='fall'||s==='held'
   pet.shadow.material.opacity+=((air?0:1)-pet.shadow.material.opacity)*Math.min(1,dt*(air?22:14))
   pet.toy(s==='stand'?pet.clip==='bat'?'bat':'rest':null,time,pose==='hunt'?19:18)
   root.dataset.roam=roaming()||returning||walker.busy()&&s!=='held'?'on':'off'
   place(walker.x-size/2,walker.y-size,size)
   // Settled, it is the painting. On the move it is the filmed body. The live 3D body does the tricks, and wears the clothes.
   if(mode==='free'&&!asked){asked=true;filmed(who).then(f=>{if(!alive)return f.dispose();film=f;f.size(size);f.canvas.style.opacity=0;face.append(f.canvas)},()=>{})}
   const moves=!film||!art||dressed||mode==='paused'||s==='stand'?null:s==='walk'?walker.quick?'run':'walk':s==='held'?'fall':s
   if(moves){
     // Steps follow the distance, so the paws do not slide. The body is seen a little from the front, which shortens each step.
     gait=(gait+dt*(moves==='walk'?walker.speed/(size/1.2)/.471:moves==='run'?walker.speed/(size/1.2)/1.566:1.2))%1
     film.draw(moves,moves==='walk'||moves==='run'||moves==='fall'?gait:clamp(walker.clock/walker.span,0,.999),walker.dir,dt)
   }
   shownFilm=mode==='paused'?0:clamp(shownFilm+(moves?dt:-dt)*10,0,1);if(film)film.canvas.style.opacity=shownFilm
   const settled=art&&!dressed&&(s==='stand'||mode==='paused')&&!(roaming()&&perform)&&(moods[pose]||mood>=3)
   shownArt=mode==='paused'?+!!settled:clamp(shownArt+(settled?dt:-dt)*7,0,1)
   if(art){
     art.canvas.style.opacity=shownArt;pet.canvas.style.opacity=moves||shownFilm&&settled?0:1-Math.max(shownArt,shownFilm)
     const sad=mood>=3||pose==='retry'||pose==='cry'||pose==='mope'
     if(time>napAt+14||pose!=='idle')napAt=time+70+Math.random()*60
     if(shownArt){
       if(mode==='paused')art.still(+sad)
       else art.draw(dt,moods[pose]==='rest'&&time>napAt&&!busy()?'doze':moods[pose]||'rest',sad,pointer&&now-pointer.at<2500?{x:clamp((pointer.x-walker.x)/size/3,-1,1),y:clamp((pointer.y-walker.y+size*.8)/size/3,-1,1)}:null)
     }
   }
   if(shownArt<1&&!moves)pet.draw(mode==='paused'?0:dt)
   else pet.draw(dt,false)
   if(mode==='free')frame=requestAnimationFrame(tick)
 }
 let returning=false,strolling=false
 // Stay still while the learner writes, uses the companion or watches a film.
 const busy=()=>root.matches(':hover,:focus-within')||/^(INPUT|TEXTAREA|SELECT|VIDEO)$/.test(document.activeElement?.tagName||'')||!!document.activeElement?.isContentEditable
 const wake=()=>{if(alive&&!frame){last=performance.now();frame=requestAnimationFrame(tick)}}
 const seen=e=>{pointer={x:e.clientX,y:e.clientY,at:performance.now()}}
 if(art)addEventListener('pointermove',seen,{passive:true})
 document.addEventListener('visibilitychange',wake)
 const scrolled=()=>{if(mode==='paused')wake()}
 document.addEventListener('scroll',scrolled,{capture:true,passive:true})
 return {
   who,
   layout(px){
     const first=size!==px
     size=px;walker.resize(px)
     if(first){pet.size(px);film?.size(px);if(art){const w=px*1.42;art.size(w,.9);art.canvas.style.left=`calc(50% - ${w/2}px)`}}
     if(!walker.x&&!walker.y)walker.put(homeAt(),floor())
     else if(walker.on==='floor'&&!walker.plan&&walker.state==='stand')walker.put(homeAt(),floor())
     scanned=0;wake()
   },
   look(v){pet.dress(v);dressed=Object.values(v).some(Boolean);wake()},
   pose(kind,level){
     pose=kind;mood=level;restUntil=0;wake()
   },
   mode(v){
     mode=v;if(v!=='free'){roamUntil=0;returning=strolling=false;walker.plan=null}
     wake()
   },
   roam(ms){roamUntil=time+ms/1000;nextMove=0;perform=null;shown=0;returning=strolling=false;wake()},
   home(){if(roaming()){roamUntil=0;perform=null;returning=true;wake()}},
   drag(x,y){roamUntil=0;returning=strolling=false;walker.hold(x,y+size*.5);wake()},
   drop(){
     const b=box();homeX=clamp((walker.x-b.x0)/(b.x1-b.x0),.02,.98);walker.release()
     if(mode==='paused'){walker.put(walker.x,floor())}
     wake()
   },
   nudge(dx,dy){
     const list=scan(performance.now()+1e4),b=box()
     if(dx){homeX=clamp((walker.x+dx*size*1.5-b.x0)/(b.x1-b.x0),.02,.98);if(mode==='paused')walker.put(b.x0+homeX*(b.x1-b.x0),list.find(s=>s.id===walker.on)||floor());else walker.go(walker.route(list,walker.on,b.x0+homeX*(b.x1-b.x0)))}
     else{
       const next=list.filter(s=>dy<0?s.y<walker.y-9:s.y>walker.y+9).sort((p,q)=>Math.abs(p.y-walker.y)-Math.abs(q.y-walker.y))
       for(const s of next){
         if(mode==='paused'){walker.put(walker.x,s);break}
         const r=walker.route(list,s.id,walker.x);if(r){walker.go(r);break}
       }
     }
     wake()
   },
   // Step away from the field the learner is about to use.
   avoid(rect){
     const b=box(),mid=(b.x0+b.x1)/2
     homeX=clamp((((rect.left+rect.right)/2>mid?rect.left-size:rect.right+size)-b.x0)/(b.x1-b.x0),.05,.95)
     returning=true;strolling=false;wake()
   },
   debug:()=>({x:walker.x,y:walker.y,state:walker.state,on:walker.on==='floor'?'floor':walker.on?.className||walker.on?.tagName||null,clip:pet.clip,painting:shownArt,list:scan(0).length}),
   close(){alive=false;cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',wake);document.removeEventListener('scroll',scrolled,{capture:true});removeEventListener('pointermove',seen);art?.dispose();film?.dispose();pet.dispose()}
 }
}

/* ---------- portraits: the same animal, in the same clothes, everywhere else ---------- */
let studio
export async function portrait(who,look,sad){
 if(studio?.who!==who){studio?.pet.then(p=>p.dispose());studio={who,pet:animal(who)}}
 const pet=await studio.pet
 pet.size(200,1.5,1.5,.1);pet.dress(look);pet.still(sad?'sad':'sit');pet.toy(null)
 pet.turn.rotation.y=-.42;pet.turn.position.x=.02;pet.shadow.material.opacity=.55;pet.draw(0)
 return pet.canvas.toDataURL('image/webp',.92)
}

/* ---------- market fitting room ---------- */
let room
export async function fitting(box,who,look,still){
 if(room?.who!==who){room?.pet.dispose();room={who,pet:await animal(who)}}
 if(!box.isConnected)return
 const {pet}=room
 cancelAnimationFrame(room.frame)
 pet.size(Math.min(190,box.clientWidth*.62),2,1.75,.22);pet.canvas.style.left=pet.canvas.style.bottom=''
 box.prepend(pet.canvas);box.classList.add('has3d')
 pet.dress(look);if(still)pet.still('sit');else pet.play(look.Relic?'idle':'sit');pet.toy('rest')
 let last=performance.now()
 const spin=now=>{
   if(!pet.canvas.isConnected)return
   const dt=Math.min(.05,(now-last)/1000);last=now
   pet.turn.rotation.y=.45+(still?0:Math.sin(now/1900)*.75);pet.draw(still?0:dt)
   if(!still)room.frame=requestAnimationFrame(spin)
 }
 room.frame=requestAnimationFrame(t=>{last=t;pet.draw(.01);spin(t)})
}
