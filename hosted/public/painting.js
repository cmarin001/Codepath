// The portrait itself, alive. The painting is laid on a fine mesh with depth and a few joints, so a companion at rest
// is the picture, pixel for pixel, and every movement starts from it and comes back to it.
// All places below are pixels of the 768 x 768 painting.
export const rigs={
 mango:{
  head:[520,245,178,172],neck:[505,400],muzzle:[562,300],
  // Each eye: centre and radii of the iris, then the first x, the step and the edges of the upper and lower lid.
  eyes:[{iris:[490.5,227,22.5,20],x:459,step:13.6,up:[213,205,203,206,217,250],low:[213,239,247.5,249.5,247,251]},
        {iris:[602.5,238.5,18,19.5],x:582,step:8.8,up:[256,227,219,217,221,229],low:[257,255,258.5,257.5,250,231]}]
 }
}
const vertex=`#version 300 es
precision highp float;in vec2 at;out vec2 p;uniform vec4 head,turn,body,fine;uniform vec2 neck,muzzle,paws;uniform float time;uniform vec2 room;
float bump(vec2 q,vec2 c,float r){vec2 d=(q-c)/r;return exp(-dot(d,d));}
void main(){
 p=at*768.;vec2 q=p;
 // Breath: the flank and the chest rise a little.
 q.y-=body.x*(3.*bump(p,vec2(230.,400.),130.)+2.2*bump(p,vec2(540.,520.),110.));q.x-=body.x*1.6*bump(p,vec2(110.,430.),120.);
 // The plume: still at its root on the left, free at its tip.
 float plume=smoothstep(60.,340.,p.x)*smoothstep(470.+p.x*.28,560.+p.x*.28,p.y)*(1.-smoothstep(375.,425.,p.x));
 q+=plume*vec2(body.y*.35,-body.y)+plume*fine.z*vec2(sin(time*2.1-p.x*.012),1.6*sin(time*2.1-p.x*.016));
 // Paws knead in turn.
 q.y-=paws.x*bump(p,vec2(602.,672.),62.)+paws.y*bump(p,vec2(708.,652.),58.);
 // Loose hair along the back and the ruff.
 float hair=smoothstep(330.,250.,p.x)*smoothstep(560.,300.,p.y)+bump(p,vec2(330.,360.),60.)+bump(p,vec2(655.,370.),50.);
 q+=fine.w*hair*vec2(sin(time*1.7+p.y*.035),.6*sin(time*1.3+p.x*.04));
 // Ears turn before the head does.
 float l=smoothstep(195.,60.,p.y)*smoothstep(520.,470.,p.x)*smoothstep(330.,370.,p.x),r=smoothstep(185.,70.,p.y)*smoothstep(565.,600.,p.x);
 q+=l*vec2(-fine.x*16.,abs(fine.x)*9.)+r*vec2(fine.y*14.,abs(fine.y)*8.);
 // The head is a dome with a muzzle in front. Turning moves what is near more than what is far.
 float w=smoothstep(272.,350.,p.x)*smoothstep(505.,330.,p.y+max(0.,p.x-560.)*.15);
 vec2 d=(p-head.xy)/head.zw;float z=92.*sqrt(max(0.,1.-dot(d,d)))+44.*bump(p,muzzle,48.)-14.;
 vec2 t=q-head.xy;t.x=t.x*cos(turn.x)+z*sin(turn.x);t.y=t.y*cos(turn.y)+z*sin(turn.y);vec2 h=t+head.xy;
 float c=cos(turn.z),s=sin(turn.z);h=neck+mat2(c,s,-s,c)*(h-neck);h.y+=turn.w;
 q=mix(q,h,w);
 // The whole animal: weight and small hops, from the ground up.
 q=vec2(384.+(q.x-384.)*(1.-body.z*.5),752.+(q.y-752.)*(1.+body.z)-body.w);
 gl_Position=vec4((q.x-384.)/384.*room.x,1.-(q.y+room.y)/384.*room.x,0.,1.);
}`
const fragment=`#version 300 es
precision highp float;in vec2 p;out vec4 colour;uniform sampler2D calm,sad;uniform float mood;uniform vec2 gaze;uniform float shut;
uniform vec4 iris[2];uniform vec2 span[2];uniform float up[12],low[12];
float edge(float v[12],int o,float k){float i=clamp(floor(k),0.,4.),f=clamp(k-i,0.,1.);int a=o+int(i);
 float p0=v[max(a-1,o)],p1=v[a],p2=v[a+1],p3=v[min(a+2,o+5)];return p1+.5*f*(p2-p0+f*(2.*p0-5.*p1+4.*p2-p3+f*(3.*(p1-p2)+p3-p0)));}
void main(){
 vec2 at=p;float line=0.;
 for(int i=0;i<2;i++){
  vec2 e=(p-iris[i].xy)/iris[i].zw;at-=gaze*max(0.,1.-dot(e,e));
  float k=(p.x-span[i].x)/span[i].y;
  if(shut>.01&&k>0.&&k<5.){
   float u=edge(up,i*6,k),b=max(u,edge(low,i*6,k)),lid=mix(u,b,shut),ends=smoothstep(0.,.35,k)*smoothstep(5.,4.65,k);
   // The lid is the fur above the eye, drawn down without a seam.
   float from=u-24.,to=u-6.*smoothstep(0.,.15,shut);
   if(p.y>from&&p.y<lid)at=vec2(p.x,from+(p.y-from)*(to-from)/(lid-from));
   line=max(line,smoothstep(2.6*ends+.4,1.2*ends,abs(p.y-lid))*smoothstep(0.,.12,shut));
  }
 }
 vec4 c=texture(calm,at/768.);c.rgb=mix(c.rgb,vec3(.29,.11,.08)*c.a,line);
 colour=mood>0.?mix(c,texture(sad,p/768.),mood):c;
}`
const ease=(from,to,dt,speed)=>from+(to-from)*(1-Math.exp(-dt*speed))
export async function living(who,file=name=>new URL(name,import.meta.url).href){
 const rig=rigs[who];if(!rig)return null
 const canvas=document.createElement('canvas');canvas.className='palPainting';canvas.setAttribute('aria-hidden','true')
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'low-power'});if(!gl)return null
 const load=async name=>createImageBitmap(await(await fetch(file(name))).blob(),{premultiplyAlpha:'premultiply',colorSpaceConversion:'none'})
 const pictures=await Promise.all([load('pet-'+who+'.webp'),load('pet-'+who+'-sad.webp')])
 const program=gl.createProgram()
 for(const [kind,text] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){const s=gl.createShader(kind);gl.shaderSource(s,text);gl.compileShader(s);gl.attachShader(program,s)}
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program)||'painting shader')
 gl.useProgram(program)
 const N=96,points=new Float32Array((N+1)*(N+1)*2),index=new Uint16Array(N*N*6)
 for(let y=0,i=0;y<=N;y++)for(let x=0;x<=N;x++){points[i++]=x/N;points[i++]=y/N}
 for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++){const a=y*(N+1)+x;index.set([a,a+1,a+N+1,a+1,a+N+2,a+N+1],i);i+=6}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,points,gl.STATIC_DRAW)
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,index,gl.STATIC_DRAW)
 const slot=gl.getAttribLocation(program,'at');gl.enableVertexAttribArray(slot);gl.vertexAttribPointer(slot,2,gl.FLOAT,false,0,0)
 pictures.forEach((picture,i)=>{
  gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,picture);gl.generateMipmap(gl.TEXTURE_2D);picture.close()
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
 })
 const u=name=>gl.getUniformLocation(program,name),spots=Object.fromEntries(['head','turn','body','fine','neck','muzzle','paws','time','room','calm','sad','mood','gaze','shut'].map(n=>[n,u(n)]))
 gl.uniform1i(spots.calm,0);gl.uniform1i(spots.sad,1);gl.uniform4fv(spots.head,rig.head);gl.uniform2fv(spots.neck,rig.neck);gl.uniform2fv(spots.muzzle,rig.muzzle)
 gl.uniform4fv(u('iris'),rig.eyes.flatMap(e=>e.iris));gl.uniform2fv(u('span'),rig.eyes.flatMap(e=>[e.x,e.step]))
 gl.uniform1fv(u('up'),rig.eyes.flatMap(e=>e.up));gl.uniform1fv(u('low'),rig.eyes.flatMap(e=>e.low))
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)

 const still={yaw:0,pitch:0,roll:0,sink:0,breath:0,tail:0,squash:0,hop:0,left:0,right:0,sway:0,wind:0,pawL:0,pawR:0,gx:0,gy:0,shut:0,mood:0}
 const now={...still};let time=0,nextLook=1,nextBlink=2,nextEar=3,blink=9,flick=9,ear='left',aim={x:0,y:0},room=[1,0]
 function show(v){
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)
  gl.uniform4f(spots.turn,v.yaw,v.pitch,v.roll,v.sink);gl.uniform4f(spots.body,v.breath,v.tail,v.squash,v.hop);gl.uniform4f(spots.fine,v.left,v.right,v.sway,v.wind)
  gl.uniform2f(spots.paws,v.pawL,v.pawR);gl.uniform2f(spots.gaze,v.gx,v.gy);gl.uniform1f(spots.shut,v.shut);gl.uniform1f(spots.mood,v.mood);gl.uniform1f(spots.time,time);gl.uniform2fv(spots.room,room)
  gl.drawElements(gl.TRIANGLES,index.length,gl.UNSIGNED_SHORT,0)
 }
 return {
  canvas,still:(mood=0)=>show({...still,mood}),
  // room: how much of the canvas the painting fills. The rest is space for a hop or a turned ear.
  size(px,fill=1){const n=Math.round(px*Math.min(3,Math.max(2,devicePixelRatio||1)));canvas.width=canvas.height=n;canvas.style.width=canvas.style.height=px+'px';room=[fill,768/fill-768-(1/fill-1)*8]},
  // what: rest, doze, think, type, happy. look: where the learner's pointer is, from -1 to 1, or null.
  draw(dt,what='rest',sad=0,look=null){
   time+=dt
   if(time>nextLook){nextLook=time+1.6+Math.random()*3.4;const home=Math.random()<.4;aim=home?{x:0,y:0}:{x:Math.random()*2-1,y:Math.random()*1.4-.7}}
   if(time>nextBlink){nextBlink=time+2.2+Math.random()*4;blink=0}
   if(time>nextEar){nextEar=time+2.5+Math.random()*5;flick=0;ear=Math.random()<.5?'left':'right'}
   blink+=dt;flick+=dt
   const to={...still,mood:sad?1:0},a=look||aim,beat=Math.sin(time*7)
   to.yaw=a.x*.26;to.pitch=a.y*.17;to.roll=a.x*.045;to.gx=a.x*4.5;to.gy=a.y*3.5;to.tail=9*Math.sin(time*.8)+5*Math.sin(time*1.9);to.sway=4
   if(what==='think'){to.roll=.13;to.yaw=-.10;to.pitch=-.12;to.gx=2;to.gy=-4.5;to.left=.35}
   if(what==='type'){to.pitch=.13+.03*beat;to.yaw=.14;to.roll=.02;to.gx=3;to.gy=4;to.pawL=9*Math.max(0,beat);to.pawR=9*Math.max(0,-beat)}
   if(what==='happy'){to.hop=26*Math.abs(Math.sin(time*5.5));to.squash=.035*Math.cos(time*11);to.shut=.55;to.pitch=-.12;to.sway=9;to.roll=.07*Math.sin(time*5.5)}
   if(what==='doze'){to.shut=1;to.pitch=.15;to.sink=16;to.roll=.07;to.yaw=0;to.gx=to.gy=0;to.tail*=.3;to.sway=1.5;to.left=to.right=.25}
   if(sad){to.pitch=.10;to.sink=8;to.yaw*=.4;to.tail*=.3;to.sway=1}
   const quick=what==='happy'||what==='type'
   for(const k in now)now[k]=ease(now[k],to[k],dt,k==='gx'||k==='gy'?16:k==='mood'?5:quick?14:4.2)
   now.breath=Math.sin(time*(what==='doze'?1.3:2.1));now.wind=1.3
   const twitch=flick<.34?Math.sin(flick/.34*Math.PI*3)*(1-flick/.34):0
   show({...now,shut:Math.max(now.shut,blink<.24&&!sad?Math.sin(blink/.24*Math.PI):0),[ear]:now[ear]+twitch*.8})
  },
  // One exact state, for tests and sheets.
  pose(v,at=time){time=at;show({...still,...v})},
  dispose(){gl.getExtension('WEBGL_lose_context')?.loseContext();canvas.remove()}
 }
}
