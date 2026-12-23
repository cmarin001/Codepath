// The moonlit garden in 3D. It has the same functions as the flat board and, like it, only reads the simulation.
// The flat map stays underneath: it is what a screen reader hears, and what everybody sees without WebGL.
import {board as flat} from './quest-board.js'
const C=1.6,dirs=[[0,-1],[1,0],[0,1],[-1,0]],facing=[Math.PI,Math.PI/2,0,-Math.PI/2]
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t*t*(3-2*t),near=(a,b)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))
const clips={moveForward:'walk',sneak:'sneak',jump:'jump',eat:'eat',drink:'drink',greet:'greet',play:'bat',rest:'sit',win:'win',sad:'sad'},pace={walk:.531,run:3.24,sneak:.222,scurry:.683}
let kit
async function pieces(){
 const E=await import('./three-engine.js')
 kit??=new E.GLTFLoader().loadAsync(new URL('garden-kit.glb',document.baseURI).href).then(g=>{
  const out={}
  for(const o of [...g.scene.children]){const list=[];o.traverse(m=>{if(m.isMesh)list.push(m)});out[o.name]=list}
  return out
 }).catch(e=>{kit=null;throw e})
 return {E,kit:await kit}
}

export function board(box,{who,es,small=false}){
 const T=(a,b)=>es?b:a,still=matchMedia('(prefers-reduced-motion: reduce)').matches
 box.className='gdBox';box.innerHTML='<div class="gdFlat"></div><div class="gdStage" hidden></div>'
 const map=flat(box.firstChild,{who,es,theme:0,small:true}),stage=box.lastChild;box.firstChild.classList.remove('small')
 let alive=true,view=null,last=null
 pieces().then(async p=>{if(!alive)return;const v=await scene(p.E,p.kit,stage,{who,T,still});if(!alive)return v.stop();view=v;box.classList.add('live');stage.hidden=false;view.size();if(last)view.draw(...last)}).catch(e=>{console.warn('The garden stays flat:',e.message)})
 return {
  draw(w,o={}){last=[w,o];map.draw(w,o);view?.draw(w,o)},
  where:w=>map.where(w)+(w.state.mouse&&!w.state.mouse.home?'. '+T('Mouse: ','Ratón: ')+T('column ','columna ')+w.state.mouse.x+', '+T('row ','fila ')+w.state.mouse.y:''),
  stop(){alive=false;map.stop();view?.stop()},
  stats:()=>view?.stats()
 }
}

async function scene(E,kit,stage,{who,T,still}){
 const pal=await import('./pal3d.js'),world=new E.Scene(),night=new E.Color('#0d1b3a');world.background=night;world.fog=new E.Fog(night,17,46)
 const renderer=new E.WebGLRenderer({antialias:true,powerPreference:'high-performance'}),canvas=renderer.domElement
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=E.PCFShadowMap;renderer.toneMapping=E.NeutralToneMapping;renderer.toneMappingExposure=1.1
 const cam=new E.PerspectiveCamera(36,16/10,.1,90)
 world.add(new E.HemisphereLight('#8fa6e8','#3a3a34',1.15))
 const moon=new E.DirectionalLight('#bccfff',2.0);moon.position.set(-7,13,-5);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);moon.shadow.bias=-.0012;moon.shadow.normalBias=.03;world.add(moon,moon.target)
 // A soft warm light from the side of the camera, so faces read at night.
 const warm=new E.DirectionalLight('#ffd9b0',.75);warm.position.set(4,6,9);world.add(warm)
 const looks={
  glow:()=>new E.MeshBasicMaterial({vertexColors:true,color:new E.Color(1.5,1.4,1.25),side:E.DoubleSide}),
  water:()=>new E.MeshStandardMaterial({vertexColors:true,color:'#6d7f9a',roughness:.08,metalness:.25}),
  leaf:()=>new E.MeshStandardMaterial({vertexColors:true,roughness:.8,side:E.DoubleSide})
 },made={}
 const paint=m=>made[m.name]??=looks[m.name]?.()||new E.MeshStandardMaterial({vertexColors:true,roughness:m.roughness??.9,metalness:m.metalness??0})
 const dummy=new E.Matrix4(),axis=new E.Vector3(0,1,0)
 function stamp(group,name,spots,{shade=true,receive=true,tall=1}={}){
  if(!spots.length)return []
  return kit[name].map(m=>{
   const o=new E.InstancedMesh(m.geometry,paint(m.material),spots.length)
   spots.forEach(([x,z,turn=0,s=1,y=0],i)=>{dummy.makeRotationAxis(axis,turn).scale(new E.Vector3(s,s*tall,s)).setPosition(x,y,z);o.setMatrixAt(i,dummy)})
   o.castShadow=shade;o.receiveShadow=receive;o.frustumCulled=false;group.add(o);return o
  })
 }
 const picture=(size,paintIt)=>{const c=document.createElement('canvas');c.width=c.height=size;paintIt(c.getContext('2d'));const t=new E.CanvasTexture(c);t.colorSpace=E.SRGBColorSpace;return t}
 const dot=picture(64,p=>{const g=p.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');p.fillStyle=g;p.fillRect(0,0,64,64)})
 const lawnMap=picture(256,p=>{p.fillStyle='#2f5a34';p.fillRect(0,0,256,256);let a=7;const r=()=>(a=a*16807%2147483647)/2147483647;for(let i=0;i<5200;i++){p.strokeStyle=['#3c6e3c','#274d2e','#4a7d41','#20422a'][i&3];p.globalAlpha=.55;p.beginPath();const x=r()*256,y=r()*256;p.moveTo(x,y);p.lineTo(x+r()*6-3,y-3-r()*6);p.stroke()}});lawnMap.wrapS=lawnMap.wrapT=E.RepeatWrapping;lawnMap.repeat.set(26,26)
 const lawn=new E.Mesh(new E.PlaneGeometry(110,110),new E.MeshStandardMaterial({map:lawnMap,roughness:1}));lawn.rotation.x=-Math.PI/2;lawn.position.y=-.06;lawn.receiveShadow=true;world.add(lawn)
 const glow=(x,y,z,s,color,o=.5)=>{const q=new E.Sprite(new E.SpriteMaterial({map:dot,color,transparent:true,opacity:o,blending:E.AdditiveBlending,depthWrite:false}));q.position.set(x,y,z);q.scale.set(s,s,1);return q}

 // ---- the animals
 const cat=await pal.animal(who,{scene:world,shells:16}),mouse=await pal.animal('mouse',{scene:world,shells:9});cat.dress({});mouse.dress({});cat.turn.scale.setScalar(.98);mouse.turn.scale.setScalar(1.75);cat.play('idle');mouse.play('alert')
 cat.shadow.visible=mouse.shadow.visible=false
 // A sign over the mouse, because its attention is the rule of the third garden.
 const eye=picture(96,p=>{p.fillStyle='#ffd35c';p.beginPath();p.arc(48,42,34,0,7);p.fill();p.beginPath();p.moveTo(36,70);p.lineTo(48,92);p.lineTo(60,70);p.fill();p.fillStyle='#2a1c08';p.font='900 56px system-ui';p.textAlign='center';p.fillText('!',48,62)})
 const alarm=new E.Sprite(new E.SpriteMaterial({map:eye,transparent:true,depthTest:false,fog:false}));alarm.scale.set(.62,.62,1);alarm.visible=false;world.add(alarm)
 const ring=new E.Mesh(new E.RingGeometry(.62,.74,40),new E.MeshBasicMaterial({color:'#ff8a3c',transparent:true,opacity:.9,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.07;ring.visible=false;world.add(ring)
 const paws=picture(128,p=>{p.fillStyle='#fff';for(const [x,y] of [[42,88],[84,62],[44,34]]){p.beginPath();p.ellipse(x,y,9,8,0,0,7);p.fill();for(const k of [-1,0,1]){p.beginPath();p.arc(x+k*9,y-13+Math.abs(k)*4,4.2,0,7);p.fill()}}})
 const prints=new E.InstancedMesh(new E.PlaneGeometry(1.05,1.05).rotateX(-Math.PI/2),new E.MeshBasicMaterial({map:paws,color:'#6fd8ff',transparent:true,opacity:.8,blending:E.AdditiveBlending,depthWrite:false}),60);prints.frustumCulled=false;prints.count=0;world.add(prints)
 const flies=(()=>{const n=44,g=new E.BufferGeometry(),at=new Float32Array(n*3);g.setAttribute('position',new E.BufferAttribute(at,3));const p=new E.Points(g,new E.PointsMaterial({map:dot,color:'#e8ff8a',size:.26,transparent:true,blending:E.AdditiveBlending,depthWrite:false}));p.frustumCulled=false;world.add(p);return {p,at,n}})()

 // ---- one garden
 let group=null,shown='',food=[],ball=null,ballAt=null,cols=1,rows=1,X=x=>x,Z=y=>y
 const lamps=Array.from({length:4},()=>{const l=new E.PointLight('#ffab57',0,6.5,1.7);world.add(l);return l})
 function lay(s){
  const plain=s.rows.map(r=>r.map(c=>'fy'.includes(c)?'.':c)),key=JSON.stringify(plain)
  if(key===shown)return
  shown=key;group?.traverse(o=>o.dispose?.());group?.removeFromParent();group=new E.Group();world.add(group)
  rows=plain.length;cols=plain[0].length;X=x=>(x-(cols-1)/2)*C;Z=y=>(y-(rows-1)/2)*C
  let a=rows*31+cols*7+key.length;const r=()=>(a=(a*16807+11)%2147483647)/2147483647;r();r()
  const put={hedgeA:[],hedgeB:[],pathA:[],pathB:[],grassA:[],grassB:[],daisy:[],bell:[],mushroom:[],tree:[],puddle:[],water:[],burrow:[],lantern:[],cottage:[],arch:[]},open=(x,y)=>plain[y]?.[x]!==undefined&&plain[y][x]!=='#'&&plain[y][x]!=='B',bends=[]
  plain.forEach((row,y)=>row.forEach((c,x)=>{
   const at=[X(x),Z(y)]
   if(c==='#')return put[r()<.62?'hedgeA':'hedgeB'].push([...at,Math.floor(r()*4)*Math.PI/2])
   put[r()<.5?'pathA':'pathB'].push([...at,Math.floor(r()*4)*Math.PI/2])
   if(c==='~')put.puddle.push([...at,0]);if(c==='W')put.water.push([...at,Math.PI,.86])
   if(c==='B'){const d=dirs.findIndex(([p,q])=>open(x+p,y+q));put.burrow.push([...at,facing[d<0?2:d],.92])}
   if(open(x,y)&&dirs.some(([p,q],i)=>open(x+p,y+q)&&(open(x+dirs[(i+1)%4][0],y+dirs[(i+1)%4][1])||!open(x-p,y-q))))bends.push([x,y])
  }))
  // Lanterns light the corners, as far from each other as they can.
  const lit=[];for(const b of bends.sort(()=>r()-.5))if(lit.length<4&&lit.every(q=>Math.hypot(q[0]-b[0],q[1]-b[1])>2.4))lit.push(b)
  lamps.forEach((l,i)=>{const b=lit[i];l.intensity=b?7:0;if(!b)return;const x=X(b[0])-.62,z=Z(b[1])-.62;put.lantern.push([x,z,-Math.PI/4,.84]);l.position.set(x+.2,1.02,z+.2);group.add(glow(x+.2,1.04,z+.2,1.7,'#ffb765',.55))})
  const w=cols*C/2,h=rows*C/2,out=(x,z)=>Math.abs(x)>w+.1||Math.abs(z)>h+.1
  for(let i=0;i<620;i++){const x=(r()-.5)*(w*2+17),z=(r()-.5)*(h*2+15);if(!out(x,z)||z<-h&&Math.abs(x)<3.6)continue;const k=r();put[k>.95?'daisy':k>.90?'bell':k>.89?'mushroom':k>.45?'grassA':'grassB'].push([x,z,r()*6.3,.8+r()*.8])}
  put.cottage.push([1,-h-3.1,0,1]);put.arch.push([0,-h-.75,0,1])
  for(const [x,z,s] of [[-w-3.2,-h-2.2,1.15],[w+3.4,-h-1.6,1.2],[-w-4.6,1,1.05],[w+4.8,.4,1.1],[-6.4,-h-6.5,1.35],[7.8,-h-6.4,1.4],[1.2,-h-9.5,1.5]])put.tree.push([x,z,r()*6.3,s])
  for(const n in put)stamp(group,n,put[n],{shade:!/grass|path|puddle/.test(n),tall:/hedge/.test(n)?.60:1}      /* low enough to see over */)
  group.add(glow(2.3,1.5,-h-1.2,3.4,'#ffb765',.35))
  for(let i=0;i<flies.n;i++){flies.at[i*3]=(r()-.5)*(w*2+4);flies.at[i*3+1]=.6+r()*1.7;flies.at[i*3+2]=(r()-.5)*(h*2+4)}flies.home=flies.at.slice()
  food=[];s.rows.forEach((row,y)=>row.forEach((c,x)=>{if(c==='f')food.push([x,y,stamp(group,'food',[[X(x)+.30,Z(y)+.18,.4,.82]])])}))
  const b=spot(s,'y');ball=null;ballAt=null;if(b){ball=new E.Group();stamp(ball,'yarn',[[0,0,0,1.25]]);group.add(ball);ball.position.set(X(b[0]),0,Z(b[1]));ballAt=b}
  const span=Math.max(w,h)+1;Object.assign(moon.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:1,far:34});moon.shadow.camera.updateProjectionMatrix()
  hero=null;tiny=null
 }
 const spot=(s,c)=>{for(const [y,r] of s.rows.entries())for(const [x,t] of r.entries())if(t===c)return [x,y]}

 // ---- movement between two moments
 let hero=null,tiny=null,then=0,wide=1,rolling=null,mode='auto',time=0,frame=0,busyUntil=0,fps=[]
 const pose=(pet,clip,rate=1)=>{if(still)pet.still(clip,.4);else pet.play(clip,rate)}
 function draw(w,{pose:act='idle',ms=0,mark=null}={}){
  const s=w.state,m=s.mouse;lay(s);const now=performance.now(),run=still?0:ms
  // cat
  const to=[X(s.x),Z(s.y)],from=hero?[cat.turn.position.x,cat.turn.position.z]:to,gone=Math.hypot(to[0]-from[0],to[1]-from[1]),clip=clips[act]||'idle',hop=act==='jump'
  const moves=gone>.05&&gone<C*2.3,speed=gone/Math.max(.001,run/1000);let name=moves&&!hop?act==='sneak'?'sneak':speed/pace.walk>4?'run':'walk':clip==='walk'||clip==='sneak'?'idle':clip
  hero={from:moves&&run?from:to,to,t0:now,ms:run,hop,turn:near(hero?.turn??facing[s.d],facing[s.d]),done:act==='idle'||act==='win'||act==='sad'?null:'idle'}
  pose(cat,name,moves&&pace[name]?clamp(speed/pace[name],.5,name==='sneak'?6:4):name==='jump'?Math.max(1,.7/(run/1000||.7)):1)
  // mouse
  if(m){
   const home=m.home,fled=act==='sad'&&m.shy&&m.out>=0&&!s.met&&(s.last==='sneak'||s.last==='moveForward')&&!s.run,path=fled?[[m.x,m.y],spot(s,'B')]:s.run&&run?s.run:[[m.x,m.y]]
   tiny={path:path.map(([x,y])=>[X(x),Z(y)]),t0:now,ms:fled?420:run*1.05,hide:home&&!s.met||fled,turn:facing[m.d]??0,rest:s.met?'bow':m.shy&&!w.watching()?'nibble':'alert',was:tiny?.turn??facing[m.d]??0}
   alarm.visible=!!w.watching()&&!s.met&&!fled
   const trail=[...new Set(s.trail.split(';').filter(Boolean))];prints.count=Math.min(60,trail.length);trail.slice(0,60).forEach((q,i)=>{const [x,y]=q.split(',').map(Number);dummy.makeRotationAxis(axis,(x*7+y*3)%4*Math.PI/2).setPosition(X(x),.075,Z(y));prints.setMatrixAt(i,dummy)});prints.instanceMatrix.needsUpdate=true
  }
  mouse.turn.visible=!!m
  for(const [x,y,parts] of food)for(const p of parts)p.visible=s.rows[y][x]==='f'
  const b=spot(s,'y');if(ball&&b&&(b[0]!==ballAt[0]||b[1]!==ballAt[1])){rolling={from:[ball.position.x,ball.position.z],to:[X(b[0]),Z(b[1])],t0:now,ms:run?run*1.4:0};ballAt=b}
  ring.visible=!!mark;if(mark)ring.position.set(X(mark[0]),.07,Z(mark[1]))
  if(run>170)busyUntil=now+run+700
  if(still||!frame)tick(now)
 }
 const goal=new E.Vector3(),eyeAt=new E.Vector3(),lookAt=new E.Vector3();let placed=false,reach=0
 function camera(dt){
  const follow=mode==='follow'||mode==='auto'&&!still&&performance.now()<busyUntil;wide+=((follow?0:1)-wide)*Math.min(1,dt*2.4);if(still||!placed)wide=follow?0:1
  const k=ease(clamp(wide,0,1)),w=cols*C/2-.7,h=rows*C/2-.5,t=Math.tan(cam.fov*Math.PI/360),pitch=1.02,far=Math.max(w/(t*cam.aspect)+h*Math.cos(pitch)*.9,h*Math.sin(pitch)/t+h*Math.cos(pitch))*1.02
  const p=cat.turn.position,q=mouse.turn.position,apart=mouse.turn.visible?Math.hypot(p.x-q.x,p.z-q.z):9;reach+=((apart<6.5?1:0)-reach)*Math.min(1,dt*3)
  // Both animals stay in the picture while they are near each other.
  const c={x:p.x+(q.x-p.x)*.42*reach,z:p.z+(q.z-p.z)*.42*reach},d=5.6+Math.min(apart,6.5)*.42*reach
  goal.set(c.x*(1-k),.55*(1-k),c.z*(1-k)+.2*k);lookAt.lerp(goal,placed?Math.min(1,dt*7):1)
  eyeAt.set(lookAt.x*1.0,lookAt.y+(d*.80)*(1-k)+far*Math.sin(pitch)*k,lookAt.z+(d*.74)*(1-k)+far*Math.cos(pitch)*k);cam.position.lerp(eyeAt,placed?Math.min(1,dt*7):1);cam.lookAt(lookAt);placed=true
  world.fog.near=8+far*k;world.fog.far=30+far*1.5*k
 }
 function tick(now){
  frame=0;const dt=Math.min(.05,Math.max(0,(now-then)/1000));if(then&&!still){fps.push(now-then);if(fps.length>240)fps.shift()}then=now;time+=dt
  if(hero){
   const u=hero.ms?clamp((now-hero.t0)/hero.ms,0,1):1,k=hero.hop?ease(u):u,p=cat.turn;p.position.set(hero.from[0]+(hero.to[0]-hero.from[0])*k,hero.hop?Math.sin(Math.PI*u)*1.05:0,hero.from[1]+(hero.to[1]-hero.from[1])*k)
   p.rotation.y=still?hero.turn:p.rotation.y+(near(p.rotation.y,hero.turn)-p.rotation.y)*Math.min(1,dt*13)
   if(u===1&&hero.done&&now-hero.t0>Math.max(hero.ms+120,['eat','drink','greet','bat','sit'].includes(cat.clip)?1300:0)){pose(cat,hero.done);hero.done=null}
  }
  if(tiny){
   const n=tiny.path.length-1,u=tiny.ms&&n?clamp((now-tiny.t0)/tiny.ms,0,1):1,f=u*n,i=Math.min(n-1,Math.floor(f)),p=mouse.turn
   if(n>0&&u<1){const [a,b]=[tiny.path[i],tiny.path[i+1]],k=f-i;p.position.set(a[0]+(b[0]-a[0])*k,0,a[1]+(b[1]-a[1])*k);p.rotation.y+=(near(p.rotation.y,Math.atan2(b[0]-a[0],b[1]-a[1]))-p.rotation.y)*Math.min(1,dt*22);p.visible=true;if(!still)mouse.play('scurry',clamp(Math.hypot(b[0]-a[0],b[1]-a[1])*n/(tiny.ms/1000)/pace.scurry/1.75,.8,5))}
   else{const e=tiny.path[n];p.position.set(e[0],0,e[1]);p.visible=!tiny.hide;if(tiny.rest==='bow'){const c=cat.turn.position,dx=c.x-e[0],dz=c.z-e[1],q=Math.hypot(dx,dz);if(q>1.2){p.position.x+=dx/q*.55;p.position.z+=dz/q*.55}}
    // At rest it looks at the cat: that is how it knows when to run.
    const c=cat.turn.position,at=tiny.rest==='nibble'?tiny.turn+.9:Math.atan2(c.x-e[0],c.z-e[1]);p.rotation.y=still?at:p.rotation.y+(near(p.rotation.y,at)-p.rotation.y)*Math.min(1,dt*8);if(mouse.clip!==tiny.rest||still)pose(mouse,tiny.rest)}
   alarm.position.set(p.position.x,1.12+Math.sin(time*7)*.04,p.position.z)
  }
  if(rolling&&ball){const u=rolling.ms?clamp((now-rolling.t0)/rolling.ms,0,1):1,k=1-(1-u)**2,x=rolling.from[0]+(rolling.to[0]-rolling.from[0])*k,z=rolling.from[1]+(rolling.to[1]-rolling.from[1])*k,d=Math.hypot(rolling.to[0]-rolling.from[0],rolling.to[1]-rolling.from[1])*k
   // It turns around its own centre as far as it has rolled.
   const q=ball.children.length&&d/.34,ax=Math.abs(rolling.to[1]-rolling.from[1])>.1?'x':'z';ball.position.set(x,.34,z);ball.rotation.set(0,0,0);ball.rotation[ax]=(ax==='x'?1:-1)*Math.sign(ax==='x'?rolling.to[1]-rolling.from[1]:rolling.to[0]-rolling.from[0])*q;ball.children.forEach(o=>o.position.y=-.34);if(u===1)rolling=null}
  if(flies.home&&!still)for(let i=0;i<flies.n;i++){flies.at[i*3]=flies.home[i*3]+Math.sin(time*.5+i)*.7;flies.at[i*3+1]=flies.home[i*3+1]+Math.sin(time*.9+i*2)*.3;flies.at[i*3+2]=flies.home[i*3+2]+Math.cos(time*.4+i*3)*.7}
  flies.p.geometry.attributes.position.needsUpdate=true;flies.p.material.opacity=.65+.35*Math.sin(time*2.2)
  camera(dt||.016);cat.draw(still?0:dt);mouse.draw(still?0:dt);renderer.render(world,cam)
  if(!still&&alive&&!document.hidden&&seen)frame=requestAnimationFrame(tick)
 }
 let alive=true,seen=true
 const wake=()=>{if(alive&&!still&&!frame){then=0;frame=requestAnimationFrame(tick)}},size=()=>{const w=stage.clientWidth;if(!w)return;const h=Math.round(Math.min(w*.72,innerHeight*.56));renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();placed=false;if(still)tick(performance.now())}
 const watch=new ResizeObserver(size),eyes=new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)wake()});watch.observe(stage);eyes.observe(stage);document.addEventListener('visibilitychange',wake)
 canvas.setAttribute('aria-hidden','true');stage.append(canvas)
 const names={auto:T('Camera: automatic','Cámara: automática'),wide:T('Camera: whole garden','Cámara: todo el jardín'),follow:T('Camera: close','Cámara: cerca')},button=document.createElement('button');button.className='outline gdCam';button.textContent=names.auto
 button.onclick=()=>{const all=Object.keys(names);mode=all[(all.indexOf(mode)+1)%3];button.textContent=names[mode];if(still)tick(performance.now())};stage.append(button)
 return {
  draw,size,
  stats:()=>({triangles:renderer.info.render.triangles,calls:renderer.info.render.calls,geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures,ms:fps.slice().sort((a,b)=>a-b)[fps.length>>1]||0,worst:fps.slice().sort((a,b)=>a-b)[Math.floor(fps.length*.95)]||0,cat:cat.clip,mouse:mouse.clip}),
  stop(){alive=false;cancelAnimationFrame(frame);watch.disconnect();eyes.disconnect();document.removeEventListener('visibilitychange',wake);cat.dispose();mouse.dispose();group?.traverse(o=>o.dispose?.());for(const m of Object.values(made))m.dispose();renderer.dispose();renderer.forceContextLoss();stage.replaceChildren()}
 }
}
