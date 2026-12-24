// The portrait itself, alive. The painting is laid on a fine mesh with depth and a few joints, so a companion at rest
// is the picture, pixel for pixel, and every movement starts from it and comes back to it.
// All places below are pixels of the 768 x 768 painting.
export const rigs={
 // head: centre and radii. bend: x and y where the head begins and where it is whole. ears: y root and tip, then x limits.
 // tail: x root and tip, x end, amount; edge: height of its upper line, softness and slope.
 // puff: flank, chest and side that breathe. hair: loose fur. fold: height of the fur that becomes the lid, the rim it leaves,
 // the width of its line, and 1 when both lids move. glee: how far the eyes close for joy.
 mango:{
  head:[520,245,178,172],neck:[505,400],muzzle:[562,300],bend:[272,350,505,330],
  earL:[195,60],earLx:[520,470,330,370],earR:[185,70,565,600],
  tail:[60,340,375,425],edge:[470,90,.28,1],puff:[230,400,130,540,520,110,110,430,120],paws:[602,672,62,708,652,58],
  hair:[330,250,560,300],ruff:[330,360,60,655,370,50],line:[.29,.11,.08],fold:[24,6,1,0],gaze:1,glee:.55,
  // Each eye: centre and radii of the iris, then the first x, the step and the edges of the upper and lower lid.
  // close: where two lids meet, as the y of both corners and the sag between them. lean: how far to the side the lid finds clean fur.
  eyes:[{iris:[490.5,227,22.5,20],x:459,step:13.6,up:[213,205,203,206,217,250],low:[213,239,247.5,249.5,247,251]},
        {iris:[602.5,238.5,18,19.5],x:582,step:8.8,up:[256,227,219,217,221,229],low:[257,255,258.5,257.5,250,231]}]
 },
 limon:{
  head:[435,185,155,140],neck:[420,300],muzzle:[510,215],bend:[-2,-1,400,275],
  earL:[150,50],earLx:[395,365,-2,-1],earR:[130,25,445,480],
  tail:[130,380,395,425],edge:[505,55,.25,.7],puff:[240,440,130,440,370,110,190,480,120],paws:[443,700,45,520,697,40],
  hair:[300,220,600,330],ruff:[300,310,50,560,330,50],line:[.22,.06,.03],fold:[14,1,.9,1],gaze:.8,
  eyes:[{iris:[427.5,174,19,16],x:403,step:11.8,up:[170,155.5,151.5,155,170,184.5],low:[178.5,187,191,191,187,186.5],close:[177,185,7]},
        {iris:[516,158.5,12.5,15],x:501.5,step:6.2,up:[148,139.5,136.5,137.5,142,154],low:[162,171,175,175,173,165],close:[160,161,7]}]
 },
 ember:{
  head:[470,170,140,130],neck:[430,290],muzzle:[545,212],bend:[-2,-1,370,250],
  earL:[165,50],earLx:[425,395,-2,-1],earR:[125,25,480,510],
  tail:[200,540,9e3,9e4],edge:[420,60,.3,.5],puff:[260,400,120,490,380,100,230,470,110],paws:[505,632,30,545,630,25],
  hair:[300,220,600,330],ruff:[340,290,50,570,330,50],line:[.08,.03,.02],fold:[12,1,.9,1],gaze:.5,
  eyes:[{iris:[469.5,183,12,10],x:438,step:11.4,up:[180.5,172.5,168.5,168.3,175.5,190],low:[182.5,187,193,194,192.5,193.5],close:[181.5,192,5]},
        {iris:[540,167,7.5,10],x:530.5,step:4.2,up:[160,154.5,151.5,150.5,150,151],low:[177,183,180,178.5,176,171],close:[173,163,5]}]
 },
 moss:{
  head:[435,175,155,140],neck:[420,310],muzzle:[500,205],bend:[-2,-1,390,285],
  earL:[140,50],earLx:[375,345,-2,-1],earR:[110,30,470,500],
  tail:[0,1,2,3],edge:[0,1,0,0],puff:[440,480,150,430,330,110,170,500,130],paws:[400,590,60,545,590,55],
  // His eyes sit in black fur, so the closed lid is drawn lighter.
  hair:[300,220,600,330],ruff:[300,300,50,560,310,40],line:[.62,.47,.38],fold:[8,1,.6,1],gaze:.45,
  eyes:[{iris:[434,158.5,9.5,9.5],x:416.5,step:6.1,up:[160,146.5,143.5,143.5,148.5,162],low:[162.5,168,169.5,169.5,168,164.5],close:[161,163,6]},
        {iris:[513,147,7,9],x:504,step:3.9,up:[143,134.5,132.5,134,138,147],low:[151,156,157.5,157,155.5,150],close:[148,148.5,5]}]
 },
 vesper:{
  head:[475,190,150,140],neck:[470,310],muzzle:[483,225],bend:[-2,-1,400,275],
  earL:[170,70],earLx:[410,375,-2,-1],earR:[125,20,495,520],
  tail:[330,150,9e3,9e4],edge:[540,100,0,.35],puff:[300,440,140,520,430,120,230,480,120],paws:[365,725,45,480,712,45],
  hair:[300,220,600,330],ruff:[340,300,50,610,340,50],line:[.16,.06,.03],fold:[9,1,1,1],gaze:.9,
  eyes:[{iris:[422,203,18,16],x:398.5,step:9.8,up:[194.5,184.5,182.5,184.5,191,201],low:[208.5,219.5,223,221.5,215,208.5],close:[203,205,8]},
        {iris:[514.5,169,18,17],lean:24,x:491.5,step:9.6,up:[167,153,148,146.5,148.5,161],low:[185,189.5,191,190,186,172],close:[178,168,8]}]
 },
 nova:{
  head:[460,180,150,135],neck:[430,300],muzzle:[530,205],bend:[-2,-1,390,270],
  earL:[165,50],earLx:[415,385,-2,-1],earR:[125,25,470,500],
  tail:[140,350,372,400],edge:[485,55,.25,.7],puff:[240,470,120,480,370,100,200,480,110],paws:[500,695,50,400,670,35],
  hair:[300,220,600,330],ruff:[330,290,50,570,360,50],line:[.12,.09,.10],fold:[12,1,.9,1],gaze:.7,
  eyes:[{iris:[461.5,181,15,15],x:432,step:11.2,up:[173,161.5,159,161,173,189.5],low:[185.5,194.5,197.7,197.7,194,193],close:[181,191,7]},
        {iris:[543,168,12,14],x:530,step:6,up:[156,146,143,142.5,147,162],low:[173,183,183.2,182.8,180,171],close:[167,167,7]}]
 }
}
const vertex=`#version 300 es
precision highp float;in vec2 at;out vec2 p;uniform vec4 head,turn,body,fine;uniform vec2 neck,muzzle,knead,earL;uniform vec4 bend,earLx,earR,tail,edge,hairy;uniform vec3 puff[3],paws[2],ruff[2];uniform float time;uniform vec2 room;
float bump(vec2 q,vec2 c,float r){vec2 d=(q-c)/r;return exp(-dot(d,d));}
void main(){
 p=at*768.;vec2 q=p;
 // Breath: the flank and the chest rise a little.
 q.y-=body.x*(3.*bump(p,puff[0].xy,puff[0].z)+2.2*bump(p,puff[1].xy,puff[1].z));q.x-=body.x*1.6*bump(p,puff[2].xy,puff[2].z);
 // The plume: still at its root, free at its tip.
 float brim=edge.x+p.x*edge.z,plume=edge.w*smoothstep(tail.x,tail.y,p.x)*smoothstep(brim,brim+edge.y,p.y)*(1.-smoothstep(tail.z,tail.w,p.x));
 q+=plume*vec2(body.y*.35,-body.y)+plume*fine.z*vec2(sin(time*2.1-p.x*.012),1.6*sin(time*2.1-p.x*.016));
 // Paws knead in turn.
 q.y-=knead.x*bump(p,paws[0].xy,paws[0].z)+knead.y*bump(p,paws[1].xy,paws[1].z);
 // Loose hair along the back and the ruff.
 float hair=smoothstep(hairy.x,hairy.y,p.x)*smoothstep(hairy.z,hairy.w,p.y)+bump(p,ruff[0].xy,ruff[0].z)+bump(p,ruff[1].xy,ruff[1].z);
 q+=fine.w*hair*vec2(sin(time*1.7+p.y*.035),.6*sin(time*1.3+p.x*.04));
 // Ears turn before the head does.
 float big=head.z/178.,l=big*smoothstep(earL.x,earL.y,p.y)*smoothstep(earLx.x,earLx.y,p.x)*smoothstep(earLx.z,earLx.w,p.x),r=big*smoothstep(earR.x,earR.y,p.y)*smoothstep(earR.z,earR.w,p.x);
 q+=l*vec2(-fine.x*16.,abs(fine.x)*9.)+r*vec2(fine.y*14.,abs(fine.y)*8.);
 // The head is a dome with a muzzle in front. Turning moves what is near more than what is far.
 float w=smoothstep(bend.x,bend.y,p.x)*smoothstep(bend.z,bend.w,p.y+max(0.,p.x-560.)*.15);
 vec2 d=(p-head.xy)/head.zw;float z=big*(92.*sqrt(max(0.,1.-dot(d,d)))+44.*bump(p,muzzle,48.*big)-14.);
 vec2 t=q-head.xy;t.x=t.x*cos(turn.x)+z*sin(turn.x);t.y=t.y*cos(turn.y)+z*sin(turn.y);vec2 h=t+head.xy;
 float c=cos(turn.z),s=sin(turn.z);h=neck+mat2(c,s,-s,c)*(h-neck);h.y+=turn.w;
 q=mix(q,h,w);
 // The whole animal: weight and small hops, from the ground up.
 q=vec2(384.+(q.x-384.)*(1.-body.z*.5),752.+(q.y-752.)*(1.+body.z)-body.w);
 gl_Position=vec4((q.x-384.)/384.*room.x,1.-(q.y+room.y)/384.*room.x,0.,1.);
}`
const fragment=`#version 300 es
precision highp float;in vec2 p;out vec4 colour;uniform sampler2D calm,sad;uniform float mood;uniform vec2 gaze;uniform float shut;
uniform vec4 iris[2];uniform vec2 span[2];uniform float up[12],low[12];uniform vec3 ink;uniform vec4 fold;uniform vec3 close[2];uniform vec2 lean;
float edge(float v[12],int o,float k){float i=clamp(floor(k),0.,4.),f=clamp(k-i,0.,1.);int a=o+int(i);
 float p0=v[max(a-1,o)],p1=v[a],p2=v[a+1],p3=v[min(a+2,o+5)];return p1+.5*f*(p2-p0+f*(2.*p0-5.*p1+4.*p2-p3+f*(3.*(p1-p2)+p3-p0)));}
void main(){
 vec2 at=p;float line=0.;
 for(int i=0;i<2;i++){
  vec2 e=(p-iris[i].xy)/iris[i].zw;at-=gaze*max(0.,1.-dot(e,e));
  float k=(p.x-span[i].x)/span[i].y;
  if(shut>.01&&k>0.&&k<5.){
   float u=edge(up,i*6,k),b=max(u,edge(low,i*6,k)),t=k*.2,seam=fold.w>0.?mix(close[i].x,close[i].y,t)+close[i].z*4.*t*(1.-t):b,lid=mix(u,seam,shut),ends=smoothstep(0.,.35,k)*smoothstep(5.,4.65,k);
   float rise=mix(b-3.*smoothstep(0.,.1,shut),seam,shut),foot=b+fold.x;
   // The dark rim rides up with the lower lid and goes under at the end.
   if(fold.w>0.&&p.y>=max(lid,rise)&&p.y<foot)at=vec2(p.x,foot-(foot-p.y)*(fold.x+mix(3.,-fold.y,smoothstep(.8,1.,shut)))/(foot-rise));
   // The lid is the fur above the eye, drawn down without a seam.
   float from=u-fold.x,to=u-fold.y*smoothstep(0.,.15,shut);
   if(p.y>from&&p.y<lid){float far=lean[i]*smoothstep(from,u,p.y)*(1.-.2*k);at=vec2(p.x+far,from+(p.y-from)*(to-from)/(lid-from));if(far!=0.)at.y+=edge(up,i*6,k+far/span[i].y)-u;}
   line=max(line,smoothstep((2.6*ends+.4)*fold.z,1.2*ends*fold.z,abs(p.y-lid))*smoothstep(0.,.12,shut));
  }
 }
 vec4 c=texture(calm,at/768.);c.rgb=mix(c.rgb,ink*c.a,line);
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
 const u=name=>gl.getUniformLocation(program,name),spots=Object.fromEntries(['turn','body','fine','knead','time','room','calm','sad','mood','gaze','shut'].map(n=>[n,u(n)]))
 gl.uniform1i(spots.calm,0);gl.uniform1i(spots.sad,1);for(const n of ['head','bend','earLx','earR','tail','edge'])gl.uniform4fv(u(n),rig[n]);gl.uniform4fv(u('hairy'),rig.hair)
 for(const n of ['neck','muzzle','earL'])gl.uniform2fv(u(n),rig[n]);for(const n of ['puff','paws','ruff'])gl.uniform3fv(u(n),rig[n]);gl.uniform4fv(u('fold'),rig.fold);gl.uniform3fv(u('ink'),rig.line)
 gl.uniform4fv(u('iris'),rig.eyes.flatMap(e=>e.iris));gl.uniform2fv(u('span'),rig.eyes.flatMap(e=>[e.x,e.step]))
 gl.uniform3fv(u('close'),rig.eyes.flatMap(e=>e.close||[0,0,0]));gl.uniform2fv(u('lean'),rig.eyes.map(e=>e.lean||0));gl.uniform1fv(u('up'),rig.eyes.flatMap(e=>e.up));gl.uniform1fv(u('low'),rig.eyes.flatMap(e=>e.low))
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)

 const still={yaw:0,pitch:0,roll:0,sink:0,breath:0,tail:0,squash:0,hop:0,left:0,right:0,sway:0,wind:0,pawL:0,pawR:0,gx:0,gy:0,shut:0,mood:0}
 const now={...still};let time=0,nextLook=1,nextBlink=2,nextEar=3,blink=9,flick=9,ear='left',aim={x:0,y:0},room=[1,0]
 function show(v){
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)
  gl.uniform4f(spots.turn,v.yaw,v.pitch,v.roll,v.sink);gl.uniform4f(spots.body,v.breath,v.tail,v.squash,v.hop);gl.uniform4f(spots.fine,v.left,v.right,v.sway,v.wind)
  gl.uniform2f(spots.knead,v.pawL,v.pawR);gl.uniform2f(spots.gaze,v.gx*rig.gaze,v.gy*rig.gaze);gl.uniform1f(spots.shut,v.shut);gl.uniform1f(spots.mood,v.mood);gl.uniform1f(spots.time,time);gl.uniform2fv(spots.room,room)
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
   if(what==='happy'){to.hop=26*Math.abs(Math.sin(time*5.5));to.squash=.035*Math.cos(time*11);to.shut=rig.glee??1;to.pitch=-.12;to.sway=9;to.roll=.07*Math.sin(time*5.5)}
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
