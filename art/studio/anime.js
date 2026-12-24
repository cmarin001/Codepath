// "The Sixth Note": the opening film, drawn frame by frame. The animals are the painted portraits, the places are the Blender sets
// seen through a painter's filter, and the rest is drawn here. Times, words and sounds are in shots.json.
import {living} from '/hosted/public/painting.js'
const W=1280,H=720,film=document.querySelector('#film'),g=film.getContext('2d'),S=await(await fetch('shots.json')).json()
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,u)=>a+(b-a)*u,ease=u=>{u=clamp(u);return u*u*(3-2*u)},out=u=>1-(1-clamp(u))**3,seg=(t,a,b)=>ease((t-a)/(b-a)),hit=(t,at,d=.3)=>t<at?0:clamp(1-(t-at)/d)
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)},TAU=Math.PI*2
const key=(k,t)=>{for(let i=1;i<k.length;i++)if(t<=k[i][0])return mix(k[i-1][1],k[i][1],t<=k[i-1][0]?0:ease((t-k[i-1][0])/(k[i][0]-k[i-1][0])));return k.at(-1)[1]}
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
const picture=async src=>{const i=new Image();i.src=src;await i.decode();return i}

// ---- the painter's filter: each point takes the calmest of eight strokes around it, so edges stay and noise becomes paint
const brush=(()=>{
 const c=canvas(1600,900),gl=c.getContext('webgl2',{preserveDrawingBuffer:true,premultipliedAlpha:true}),p=gl.createProgram()
 for(const [k,s] of [[gl.VERTEX_SHADER,`#version 300 es
in vec2 a;out vec2 u;void main(){u=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0.,1.);}`],[gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D i;uniform vec2 px;uniform float R;
void main(){vec4 sum=vec4(0.);float all=0.;
 for(int k=0;k<8;k++){float a=float(k)*.7854;vec4 m=vec4(0.);vec3 q=vec3(0.);float n=0.;
  for(float r=1.;r<=R;r+=1.)for(float s=-1.;s<=1.;s+=1.){float b=a+s*.27;vec4 c=texture(i,u+vec2(cos(b),sin(b))*r*px);float w=exp(-r*r/(R*R));m+=c*w;q+=c.rgb*c.rgb*w;n+=w;}
  m/=n;q=abs(q/n-m.rgb*m.rgb);float w=1./(1e-5+pow(dot(q,vec3(1.))*90.,4.));sum+=m*w;all+=w;}
 vec4 c=sum/all;float l=dot(c.rgb,vec3(.3,.59,.11));c.rgb=mix(vec3(l),c.rgb,1.18);o=c;}`]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h)}
 gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);const at=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true)
 return (image,R)=>{gl.viewport(0,0,1600,900);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);for(const w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.uniform2f(gl.getUniformLocation(p,'px'),1/1600,1/900);gl.uniform1f(gl.getUniformLocation(p,'R'),R);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);const o=canvas(1600,900);o.getContext('2d').drawImage(c,0,0);return o}
})()
const plates={},load=async(id,R=6)=>{const p=S.plates.find(p=>p.id===id),n=Math.ceil(Math.round(p.seconds*S.fps)/2);plates[id]=await Promise.all(Array.from({length:n},async(_,i)=>picture('.cache/plates/'+id+'_'+String(i*2).padStart(4,'0')+'.png'))).then(a=>a.map(i=>brush(i,R)))}
for(const id of ['room','door','cottage','maze','gate'])await load(id)
for(const id of ['mouseRun','mouseUp','catRun'])await load(id,3)
// A running animal stays in the middle of its own picture.
const box=c=>{const d=c.getContext('2d').getImageData(0,0,1600,900).data;let a=1600,b=0,e=0,f=900;for(let y=0;y<900;y+=3)for(let x=0;x<1600;x+=3)if(d[(y*1600+x)*4+3]>60){a=Math.min(a,x);b=Math.max(b,x);e=Math.max(e,y);f=Math.min(f,y)}return {x:a,y:f,w:b-a,h:e-f}}
for(const id of ['mouseRun','mouseUp','catRun'])for(const c of plates[id])c.box=box(c)
const mango=await living('mango',n=>'.cache/plates/'+n.replace('.webp','.png'));mango.canvas.width=mango.canvas.height=1536
const heads={};for(const n of ['ember','moss','vesper','nova','limon']){heads[n]=await living(n,f=>'/hosted/public/'+f);heads[n].canvas.width=heads[n].canvas.height=1536}

// ---- drawing tools
const glow=(x,y,r,colour,a=1)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,colour);q.addColorStop(1,'transparent');g.save();g.globalAlpha*=a;g.globalCompositeOperation='screen';g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
const wash=(colour,a=1,mode='source-over')=>{if(a<=0)return;g.save();g.globalAlpha=clamp(a);g.globalCompositeOperation=mode;g.fillStyle=colour;g.fillRect(0,0,W,H);g.restore()}
const sky=(...stops)=>{const q=g.createLinearGradient(0,0,0,H);stops.forEach(([p,c])=>q.addColorStop(p,c));g.fillStyle=q;g.fillRect(0,0,W,H)}
const blend=(a,b,u)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),x=p(a),y=p(b);return 'rgb('+x.map((v,i)=>Math.round(mix(v,y[i],clamp(u))))+')'}
// x, y: the point of the picture in the middle of the screen, from 0 to 1. The picture always fills the screen.
const plate=(c,x=.5,y=.5,z=1,a=1,soft=0)=>{const w=W*z,h=H*z,X=clamp(W/2-x*w,W-w,0),Y=clamp(H/2-y*h,H-h,0);g.save();g.globalAlpha=a;if(soft)g.filter='blur('+soft+'px)';g.drawImage(c,X,Y,w,h);g.restore();return [px=>X+px*w,py=>Y+py*h]}
const loop=(id,t,fps=12)=>{const p=plates[id],n=p.length,k=Math.floor(t*fps)%(2*n-2||1);return p[k<n?k:2*n-2-k]}, run=(id,t,fps=20)=>plates[id][Math.floor(t*fps)%(plates[id].length-1)]
const stars=(t,n=130,a=1,low=430)=>{for(let i=0;i<n;i++){const s=.5+1.6*rnd(i+.3)**3;g.fillStyle='rgba(235,240,255,'+a*(.35+.5*rnd(i+.7))*(.7+.3*Math.sin(t*2.2+i*2))+')';g.beginPath();g.arc(rnd(i)*W,rnd(i+.5)*low,s,0,TAU);g.fill()}}
const motes=(t,n,colour,a=1,up=22)=>{g.save();g.globalCompositeOperation='screen';for(let i=0;i<n;i++){const x=(rnd(i)*W+30*Math.sin(t*.7+i)+W)%W,y=((rnd(i+.4)*H-t*up*(.5+rnd(i+.2)))%H+H)%H,s=1+2.4*rnd(i+.9);g.globalAlpha=a*(.3+.7*Math.abs(Math.sin(t*1.3+i*1.7)));g.fillStyle=colour;g.shadowColor=colour;g.shadowBlur=10;g.beginPath();g.arc(x,y,s,0,TAU);g.fill()}g.restore()}
// Lines of speed, redrawn every second frame as an animator would.
const rays=(t,x,y,inner,colour,n=90,a=.8)=>{const k=Math.floor(t*12);g.save();g.globalAlpha=a;g.fillStyle=colour;for(let i=0;i<n;i++){const b=(i+rnd(i+k*7))/n*TAU,r=inner*(1+.5*rnd(i+k*3)),w=.002+.013*rnd(i+k*5);g.beginPath();g.moveTo(x+Math.cos(b)*r*1.5,y+Math.sin(b)*r);g.lineTo(x+Math.cos(b-w)*1500,y+Math.sin(b-w)*1500);g.lineTo(x+Math.cos(b+w)*1500,y+Math.sin(b+w)*1500);g.fill()}g.restore()}
const streaks=(t,colour,n=46,a=.6,way=-1)=>{const k=Math.floor(t*12);g.save();g.globalAlpha=a;g.fillStyle=colour;for(let i=0;i<n;i++){const y=rnd(i+k*13)*H,l=300+900*rnd(i+k*3),x=rnd(i+k*9)*(W+l)-l,h=1+5*rnd(i+k*5)**3;g.beginPath();g.moveTo(way<0?x:x+l,y);g.lineTo(way<0?x+l:x,y-h/2);g.lineTo(way<0?x+l:x,y+h/2);g.fill()}g.restore()}
const ring=(x,y,r,a,colour='#fff',w=4)=>{if(a<=0)return;g.save();g.globalAlpha=a;g.strokeStyle=colour;g.lineWidth=w;g.shadowColor=colour;g.shadowBlur=16;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();g.restore()}
const shake=(a,t)=>{const k=Math.floor(t*24);g.translate((rnd(k)-.5)*2*a,(rnd(k+.5)-.5)*2*a)}

// Mango. foot: where his paws touch the ground; h: height of the painting. light: colours laid over him by the scene.
const cel=canvas(1536,1536),cx=cel.getContext('2d')
function cat(x,y,h,pose,t,{shade=0,tone='#6f7fd0',rim=0,contact=.55,flip=false}={}){
 mango.pose({breath:Math.sin(t*2.1),wind:1.4,sway:4,tail:8*Math.sin(t*.9)+4*Math.sin(t*2.1),...pose},t);cx.globalCompositeOperation='copy';cx.drawImage(mango.canvas,0,0)
 if(shade){cx.globalCompositeOperation='multiply';cx.globalAlpha=shade;cx.fillStyle=tone;cx.fillRect(0,0,1536,1536);cx.globalAlpha=1}
 if(rim){cx.globalCompositeOperation='screen';const q=cx.createLinearGradient(200,0,1000,900);q.addColorStop(0,'rgba(255,190,90,'+rim+')');q.addColorStop(.6,'transparent');cx.fillStyle=q;cx.fillRect(0,0,1536,1536)}
 if(shade||rim){cx.globalCompositeOperation='destination-in';cx.drawImage(mango.canvas,0,0)}
 if(contact){g.save();g.translate(x,y);g.scale(1,.17);const q=g.createRadialGradient(0,0,h*.1,0,0,h*.6);q.addColorStop(0,'rgba(12,6,14,'+contact+')');q.addColorStop(1,'transparent');g.fillStyle=q;g.fillRect(-h,-h,2*h,2*h);g.restore()}
 g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.imageSmoothingQuality='high';g.drawImage(cel,-h/2,-h*.965,h,h);g.restore()
}
const sprite=(c,x,y,h,{flat,rim,a=1,turn=0,flip=false}={})=>{const b=c.box,k=h/b.h;let s=c;if(flat){s=canvas(1600,900);const q=s.getContext('2d');q.drawImage(c,0,0);q.globalCompositeOperation='source-in';q.fillStyle=flat;q.fillRect(0,0,1600,900)}g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(turn);g.scale(flip?-k:k,k);if(rim){g.shadowColor=rim;g.shadowBlur=22}g.drawImage(s,b.x,b.y,b.w+3,b.h+3,-b.w/2,-b.h,b.w+3,b.h+3);g.restore()}

// ---- the last line: one stroke of light, written by hand
const hand=Array.from({length:900},(_,i)=>{const u=i/899,q=u*82,tall=(24+13*Math.sin(u*23+1)+9*Math.sin(u*57))*Math.min(1,u*14)*(u>.93?(1-u)/.07:1);return [80+u*1010-22*Math.sin(q)*Math.min(1,(1-u)*14),250-tall*Math.cos(q)+9*Math.sin(u*8)]})
function stroke(points,from,to,{colour='#ffd277',w=4,a=1,sparks=true,t=0}={}){
 const n=points.length,i=Math.floor(clamp(from)*(n-1)),j=Math.floor(clamp(to)*(n-1));if(j<=i||a<=0)return
 g.save();g.globalAlpha=a;g.lineCap=g.lineJoin='round';g.strokeStyle=colour;g.shadowColor='#ffab3d';g.beginPath();points.slice(i,j+1).forEach(([x,y],k)=>k?g.lineTo(x,y):g.moveTo(x,y));g.shadowBlur=26;g.lineWidth=w;g.stroke();g.shadowBlur=8;g.lineWidth=w*.45;g.strokeStyle='#fffbe9';g.stroke()
 if(sparks&&to<1){const [x,y]=points[j];glow(x,y,70,'rgba(255,214,130,.9)');for(let k=0;k<14;k++){const u=(t*1.6+rnd(k))%1,b=rnd(k+.4)*TAU;g.globalAlpha=a*(1-u);g.fillStyle='#ffe6a8';g.beginPath();g.arc(x+Math.cos(b)*u*60,y+Math.sin(b)*u*60+u*u*50,2.4*(1-u)+.5,0,TAU);g.fill()}}
 g.restore()
}
// The six notes. lit: how many have sounded. The last place stays open.
function notes(x,y,lit,t,{gap=58,a=1,open=1}={}){
 g.save();g.globalAlpha=a;for(let k=0;k<6;k++){const X=x+(k-2.5)*gap,Y=y-[0,26,18,26,8,14][k]*.9,on=lit>k,age=lit-k;g.strokeStyle='rgba(255,226,160,.75)';g.lineWidth=2;if(k===5&&!on)g.setLineDash([4,5]);g.globalAlpha=a*(k===5&&!on?open*(.45+.45*Math.sin(t*5)):on?1:.25);g.beginPath();g.arc(X,Y,11,0,TAU);g.stroke();g.setLineDash([])
  if(on){g.globalAlpha=a;g.fillStyle='#ffe3a1';g.shadowColor='#ffb64a';g.shadowBlur=22;g.beginPath();g.arc(X,Y,9,0,TAU);g.fill();g.shadowBlur=0;ring(X,Y,11+46*clamp(age),a*(1-clamp(age)),'#ffd68a',2)}}g.restore()
}
// One long flat base and a few round heads, as clouds are painted on a cel.
const cloud=(x,y,w,i)=>{g.beginPath();const o=(X,Y,a,b)=>{g.moveTo(X+a,Y);g.ellipse(X,Y,a,b,0,0,TAU)};o(x,y,w*.55,9);for(let k=0;k<5;k++){const u=(k-2)/2.4;o(x+u*w*.36,y-(1-u*u)*24*(.6+.6*rnd(i*9+k)),w*(.10+.07*rnd(i*5+k)),13+17*(1-u*u)*rnd(i*7+k+.5))}g.fill()}
// ---- the twelve kingdoms. day: 0 night to 1 dawn. lamps: how many windows are lit
const ridge=(k,x)=>{const s=k*9.7;return [430,482,540,612][k]-[70,52,46,34][k]*Math.sin(x*.0045*(1+k*.22)+s)-[24,20,16,12][k]*Math.sin(x*.013+s*2)}
const towns=Array.from({length:12},(_,i)=>({x:70+i*104+30*(rnd(i+3)-.5),k:[1,2,0,2,1,2,0,1,2,0,2,1][i],s:.7+.5*rnd(i+9)}))
function land(day,lamps,t,{sun=day,cold=0}={}){
 sky([0,blend('#0a1030','#4b5cae',day)],[.35,blend('#141a4a','#c07fae',day)],[.56,blend('#242a63','#ffb27a',day)],[.68,blend('#2a2f68','#ffe0a0',day)],[1,blend('#0c1030','#ffcf8c',day)]);if(day<1)stars(t,150,1-day)
 if(sun>0){const y=mix(560,392,sun);glow(W/2,y,620,'rgba(255,190,100,.75)',sun);glow(W/2,y,240,'rgba(255,240,190,1)',sun);g.save();g.globalAlpha=clamp(sun*2);g.fillStyle='#fff5cf';g.beginPath();g.arc(W/2,y,58,0,TAU);g.fill();g.restore()}
 g.save();for(let i=0;i<7;i++){const x=((rnd(i+40)*1700+t*(5+7*rnd(i)))%1700)-200,y=90+230*rnd(i+41),w=180+230*rnd(i+42);g.fillStyle=blend('#1b2154','#ffd9b8',day);g.globalAlpha=.32+.3*day;cloud(x,y,w,i)}g.restore()
 for(let k=0;k<4;k++){
  const a=['#232b66','#1c2356','#141a45','#0b0f2c'][k],b=['#c98f9f','#9d7596','#65608b','#343b63'][k];g.fillStyle=blend(a,b,day);g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=8)g.lineTo(x,ridge(k,x)-(k>1?3*Math.sin(x*.4)*rnd(x):0));g.lineTo(W,H);g.fill()
  towns.forEach((o,i)=>{if(o.k!==k)return;const y=ridge(k,o.x)+4,s=o.s*(.7+.24*k);g.fillStyle=blend(a,b,day*.8);const wall=(x,w,h,roof)=>{g.fillRect(o.x+x*s,y-h*s,w*s,(h+16)*s);g.beginPath();g.moveTo(o.x+(x-4)*s,y-h*s);g.lineTo(o.x+(x+w/2)*s,y-(h+roof)*s);g.lineTo(o.x+(x+w+4)*s,y-h*s);g.fill()};wall(-30,26,24,17);wall(-6,16,i%3?40:58,24);wall(12,28,20,15)
   const on=clamp(lamps-i),f=.85+.15*Math.sin(t*7+i*3);if(on){glow(o.x,y-22*s,64*s,'rgba(255,176,80,.8)',on*f);g.fillStyle='rgba(255,226,150,'+on+')';for(const [x,h] of [[-21,16],[-1,28],[20,12],[28,12]])g.fillRect(o.x+x*s,y-h*s,5.5*s,7*s)}
   else if(cold){g.fillStyle='rgba(120,140,200,.25)';g.fillRect(o.x-1*s,y-28*s,5*s,7*s)}})
 }
}
// The stones of the maze as the camera sees them, from the gate to the far door.
const way=[[.56,1.03],[.45,.89],[.32,.77],[.16,.62],[.20,.46],[.27,.30],[.36,.27],[.50,.38],[.68,.57],[.74,.42],[.765,.27],[.58,.13],[.36,-.03]]
// Veyr is only ever a shape: a long coat, a hat and the folder where he keeps the names.
function veyr(x,y,s,a,arm){
 g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha=a;for(const [c,b] of [['#8f6cff',26],['#05040d',0]]){g.fillStyle=c;g.shadowColor=c;g.shadowBlur=b
  g.beginPath();g.moveTo(-92,340);g.bezierCurveTo(-78,150,-86,20,-58,-60);g.quadraticCurveTo(-40,-94,-20,-98);g.lineTo(20,-98);g.quadraticCurveTo(46,-92,60,-58);g.bezierCurveTo(84,20,84,150,112,340);g.fill()
  g.beginPath();g.ellipse(0,-126,25,32,0,0,TAU);g.fill();g.beginPath();g.ellipse(0,-146,62,9,-.05,0,TAU);g.fill();g.beginPath();g.moveTo(-32,-148);g.quadraticCurveTo(-30,-196,0,-193);g.quadraticCurveTo(32,-194,32,-148);g.fill()
  g.save();g.translate(-50,-62);g.rotate(arm);g.beginPath();g.moveTo(-16,0);g.lineTo(-10,150);g.lineTo(-17,182);g.lineTo(4,186);g.lineTo(10,150);g.lineTo(20,0);g.fill();g.restore()}
 g.shadowBlur=0;g.fillStyle='#2a2150';g.save();g.translate(66,60);g.rotate(.12);g.fillRect(-26,-36,62,84);g.fillStyle='#cfc4ff';g.globalAlpha=a*.5;g.fillRect(-20,-32,50,3);g.restore()
 g.globalAlpha=a;g.fillStyle='#d9ceff';g.shadowColor='#b79cff';g.shadowBlur=14;for(const e of [-10,9]){g.beginPath();g.ellipse(e-3,-128,4.2,1.7,.08,0,TAU);g.fill()}g.restore()
}
const scrap=(x,y,s,t,a=1)=>{glow(x,y,130*s,'rgba(255,196,92,.95)',a);g.save();g.translate(x,y);g.rotate(-.16+.05*Math.sin(t*3));g.scale(s,s);g.globalAlpha=a;g.fillStyle='#ffeec2';g.shadowColor='#ffb84d';g.shadowBlur=24;g.beginPath();[[-34,-18],[-12,-22],[6,-17],[33,-21],[36,4],[30,19],[8,16],[-14,22],[-36,15],[-31,-2]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill();g.shadowBlur=0;g.strokeStyle='#d98a1c';g.lineWidth=3;g.lineCap='round';g.beginPath();for(let k=0;k<=30;k++){const u=k/30;g.lineTo(-24+u*48+3*Math.sin(u*22),-5*Math.cos(u*22))}g.stroke();g.restore()}
const song=[.5,1.02,1.54,2.06,2.7]      // when the five notes of the lullaby sound, from its start

// ---- the shots
const shots={
 line(t,d){
  const day=seg(t,2.6,5.4);if(t<2.4){sky([0,'#04050f'],[1,'#0b0f2a']);stars(t,130,seg(t,0,1.6),H)}else{land(day,out((t-3.2)/2.2)*12.99,t);wash('#04050f',1-seg(t,2.4,3.4))}
  stroke(hand,0,seg(t,.5,3.6)*1.001,{t,a:1-.25*day,w:5});motes(t,30,'#ffdc93',day*.7)
 },
 veyr(t,d){
  g.save();const gone=seg(t,1.7,3.0),after=t>3.1,k=1+.05*ease(t/d);g.translate(W/2,H/2);g.scale(k,k);g.translate(-W/2,-H/2);if(t>3.05)shake(12*hit(t,3.05,.5),t)
  land(mix(1,0,after?1:gone*.45),after?12-Math.floor(seg(t,3.2,4.9)*12.99):12.99,t,{sun:after?0:1-gone*.6,cold:1})
  if(after){g.save();ring(W/2,392,60,.5,'#9c86ff',3);g.fillStyle='#04040c';g.beginPath();g.arc(W/2,392,58,0,TAU);g.fill();g.restore()}
  stroke(hand,0,1-gone,{t,w:5,sparks:false,a:.85})
  if(gone>0){const [x,y]=hand[Math.floor((1-gone)*899)];g.save();g.globalAlpha=after?1-seg(t,3.2,4):1;g.fillStyle='#05040d';g.beginPath();for(let i=0;i<110;i++){const u=i/110,X=mix(x,1130,u),r=(16+44*rnd(i))*(i%5?1:.35),Y=mix(y,250,u)+(i%5?22:78)*Math.sin(i*1.7);g.moveTo(X+r,Y);g.ellipse(X,Y,r,r*.55,0,0,TAU)}g.fill();for(let i=0;i<9;i++){const X=mix(x,1130,rnd(i)),l=(60+150*rnd(i+.3))*ease((t-2)/1.4);g.fillRect(X,250,5+5*rnd(i),l);g.beginPath();g.arc(X+4,250+l,6,0,TAU);g.fill()}g.restore()}
  veyr(1070-60*seg(t,.2,1.4)+20*Math.sin(t),440-60*ease(t/1.4),1.32,seg(t,.1,1.1),mix(.25,1.75,seg(t,1.2,1.8))+.5*gone);g.restore()
  if(t>3&&t<3.17){g.save();g.globalCompositeOperation='difference';g.fillStyle='#fff';g.fillRect(0,0,W,H);g.restore();rays(t,W/2,390,150,'#000',120,1)}
  wash('#03030b',seg(t,4.9,5.5))
 },
 cottage(t,d){
  const u=ease(t/d),[X,Y]=plate(plates.cottage[0],mix(.40,.56,u),mix(.20,.66,u),mix(1.9,1.55,u));glow(X(.375),Y(.256),260,'rgba(190,205,255,.5)');glow(X(.625),Y(.77),230,'rgba(255,170,80,.55)',.8+.2*Math.sin(t*8));glow(X(.41),Y(.86),150,'rgba(255,170,80,.45)',.8+.2*Math.sin(t*7+1))
  motes(t,26,'#fff2b0',.8,10);g.save();g.fillStyle='#f3c9ff';for(let i=0;i<16;i++){const x=(rnd(i)*W*1.3-t*60*(.6+rnd(i+.5))+W*1.3)%(W*1.3)-60,y=(rnd(i+.2)*H+t*46*(.6+rnd(i)))%H;g.globalAlpha=.75;g.save();g.translate(x,y);g.rotate(t*1.5+i);g.beginPath();g.ellipse(0,0,7,3.6,0,0,TAU);g.fill();g.restore()}g.restore()
  wash('#03030b',1-seg(t,0,.8))
 },
 fire(t,d){
  const z=1+.16*ease(t/d);g.save();g.translate(W*.5,H*.8);g.scale(z,z);g.translate(-W*.5,-H*.8);const [X,Y]=plate(loop('room',t),.5,.56,1.12);glow(X(.453),Y(.55),330,'rgba(255,140,50,.5)',.75+.25*Math.sin(t*9)*Math.sin(t*5.3))
  const wake=seg(t,4.0,4.6);cat(W*.53,H*.965,455,{shut:key([[0,1],[3.9,1],[4.5,.12]],t),sink:key([[0,15],[3.9,15],[4.6,2]],t),pitch:key([[0,.15],[3.9,.15],[4.6,.05],[6,.12]],t),roll:key([[0,.07],[3.9,.07],[4.7,0]],t),mood:seg(t,5.0,5.9),left:.8*hit(t,3.75,.5)*Math.sin(t*30),gy:2*wake,gx:-3*wake},t,{rim:.10+.05*Math.sin(t*9)});g.restore()
  motes(t,18,'#ffb45c',.6,60);const s=t-.35,lit=song.filter(k=>s>k).length,age=lit?clamp((s-song[lit-1])*1.4):0;notes(W*.5,150,lit?lit-1+Math.max(.02,age):0,t,{a:seg(t,.2,.7)*(1-seg(t,5.6,6.2)),open:t>3.6?1:.25})
 },
 taps(t,d){
  const near=t>2.5,k=[.75,1.17,1.59];g.save();for(const a of k)if(t>a)shake(5*hit(t,a,.16),t)
  if(!near){const z=1.35+.12*t,[X,Y]=plate(plates.door[0],.38,.62,z);wash('#0a0c26',.42,'multiply');glow(X(.373),Y(.54),240,'rgba(110,150,255,.8)');const x=X(.373),y=Y(.74);for(const a of k)ring(x,y-70,30+520*out((t-a)/.9),(t>a)*(1-clamp((t-a)/.9)),'#cfe0ff',5);sprite(loop('mouseUp',t),x,y+6,118,{flat:'#0b0e24',rim:'#9dbcff'});scrap(x+17,y-52,.34,t)}
  else{const s=t-2.5;plate(plates.door[0],.40,.6,2.3+.1*s,1,9);wash('#0a0c26',.5,'multiply');glow(W*.42,H*.35,430,'rgba(110,150,255,.6)');sprite(loop('mouseUp',s),W*.5,H*1.03,600+22*s,{rim:'#9dbcff'});scrap(W*.535,H*.615,1.05+.05*Math.sin(s*5),t,seg(s,0,.3));motes(t,26,'#ffd98e',.9,40)}
  g.restore();wash('#fff',.8*hit(t,2.5,.12))
 },
 eyes(t,d){
  const open=seg(t,.62,.80);sky([0,'#141a52'],[.5,open>.5?'#c9562a':'#232a6b'],[1,'#141a52']);rays(t,W/2,H/2,250,open>.5?'#ffd98c':'#5c6bd0',110,.35+.55*open)
  g.save();shake(9*hit(t,.72,.35),t);const z=2350+130*t;cat(W/2-(522-384)/768*z,H*.5+(768*.965-262)/768*z,z,{shut:1-open,yaw:-.05,gx:3*seg(t,1.2,1.4),left:.7*hit(t,.35,.3)*Math.sin(t*40),wind:2.5},t,{contact:0});g.restore()
  g.fillStyle='#05060f';const c=mix(H/2,mix(118,96,ease(t/d)),out(t/.28));g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,c-26);g.lineTo(0,c+26);g.fill();g.beginPath();g.moveTo(0,H);g.lineTo(W,H);g.lineTo(W,H-c-26);g.lineTo(0,H-c+26);g.fill();g.fillStyle='#ffc766';g.fillRect(0,0,0,0);wash('#fff',.9*hit(t,.70,.14))
 },
 dash(t,d){
  plate(plates.door[0],.3+.5*t/d,.62,2.4,1,6);g.save();g.globalAlpha=.55;for(let i=0;i<7;i++)g.drawImage(plates.door[0],(i*230-t*2600%230)-300,0,1600,H);g.restore();wash('#141650',.45,'multiply');streaks(t,'#dfe7ff',60,.75)
  const x=mix(-240,W*.56,out(t/.8))+(t>1.45?(t-1.45)**2*2600:0),y=H*.70-Math.abs(Math.sin(t*17))*24;stroke(Array.from({length:60},(_,i)=>[x+70-(59-i)*18,y-78+16*Math.sin(i*.35-t*22)*(1-i/60)]),0,1,{w:9,sparks:false,a:.9});sprite(run('mouseRun',t),x,y,190,{rim:'#ffd38a'});scrap(x+150,y-82,.8,t);wash('#fff',.9*hit(t,0,.12))
 },
 moon(t,d){
  sky([0,'#0b1140'],[.6,'#33409a'],[1,'#7d6fc4']);stars(t,120,.9,H);const mx=W*.55,my=H*.47;glow(mx,my,560,'rgba(160,180,255,.75)');g.fillStyle='#f6f3df';g.beginPath();g.arc(mx,my,232,0,TAU);g.fill();g.fillStyle='rgba(190,195,220,.45)';for(const [x,y,r] of [[-80,-60,44],[60,40,62],[-30,110,30],[110,-90,26],[-140,50,24]]){g.beginPath();g.arc(mx+x,my+y,r,0,TAU);g.fill()}
  g.save();g.fillStyle='rgba(24,30,88,.55)';for(let i=0;i<5;i++){const x=(rnd(i+7)*1800-t*46+1800)%1800-260,y=150+330*rnd(i+8);cloud(x,y,420,i)}g.restore()
  // Mango crosses in bounds of 690 pixels; the middle one passes in front of the moon.
  const edge=x=>H*.80+16*Math.sin((x+t*420)*.006)+7*Math.sin((x+t*420)*.031),m=mix(-120,W*1.25,t/2.5),c=mix(-420,W*1.28,clamp((t-1.05)/2.6)),part=((c-300)/690%1+1)%1,air=clamp((part-.2)/.6),leap=Math.sin(air*Math.PI),pose=plates.catRun[part<.2?1+Math.floor(part*10):part<.8?4+Math.floor(air*4.99):9+Math.floor((part-.8)*14.9)]
  if(m<W+200){stroke(Array.from({length:50},(_,i)=>{const x=m-(49-i)*13;return [x,edge(x)-34+7*Math.sin(i*.4-t*20)]}),0,1,{w:6,sparks:false});sprite(run('mouseRun',t),m,edge(m)+4,66,{flat:'#0a0d2b',rim:'#aebfff'});glow(m+44,edge(m)-32,90,'rgba(255,206,110,1)')}
  if(c>-400)sprite(pose,c,edge(c)+10-leap*200,214*pose.box.h/plates.catRun[0].box.h,{flat:'#0a0d2b',rim:'#ffcf8a',turn:leap>.05?-.35+air*.7:0})
  g.fillStyle='#070a22';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=6)g.lineTo(x,edge(x)-7*rnd(Math.round((x+t*420)/9)));g.lineTo(W,H);g.fill();motes(t,20,'#ffe9a6',.8,14)
 },
 maze(t,d){
  const turn=t>2.55,s=turn?t-2.55:t,z=1.08+.05*t;g.save();if(turn){g.translate(W,0);g.scale(-1,1)}if(turn)shake(8*hit(s,0,.35),t);const [X,Y]=plate(plates.maze[0],.5,.5,z);wash('#101a58',.18,'multiply')
  const pts=[];for(let i=0;i<way.length-1;i++)for(let k=0;k<24;k++){const u=k/24;pts.push([X(mix(way[i][0],way[i+1][0],u)),Y(mix(way[i][1],way[i+1][1],u))])}
  if(!turn)stroke(pts,0,seg(t,.3,2.3),{t,w:6,a:1-seg(t,2.35,2.55)});else for(let k=0;k<4;k++)stroke(pts.map(([x,y])=>[x+k*34-40,y+k*20-20]),.12+.2*k,.12+.2*k+.12*out(s/.5),{t,w:4,a:.75*(1-seg(s,.6,1.5)),sparks:false});g.restore()
  if(t>2.4&&t<2.8){g.save();g.globalAlpha=1-Math.abs(t-2.55)/.25;g.fillStyle='#dfe8ff';for(let i=0;i<9;i++)g.fillRect(0,i*80+40-40*(1-Math.abs(t-2.55)/.25),W,80*(1-Math.abs(t-2.55)/.25));g.restore()}
  motes(t,22,'#ffe9a6',.7,12)
 },
 six(t,d){
  g.fillStyle='#05060f';g.fillRect(0,0,W,H);const who=[['ember','#ff7a2e','#3a0d10',505,215],['moss','#7fb35a','#0f2a1c',500,170],['vesper','#d9a441','#2b1606',380,205],['nova','#7fa6ff','#101a47',450,185],['limon','#ffb93d','#3d1606',475,190]],w=W/6,lean=46
  who.forEach(([n,a,b,fx,fy],i)=>{const at=.35+song[i]-.5,u=out((t-at)/.22);if(t<at)return;g.save();g.beginPath();const x0=i*w+lean,top=mix(i%2?H:-H,0,u);g.moveTo(x0+lean/2+4,top);g.lineTo(x0+w+lean/2-4,top);g.lineTo(x0+w-lean/2-4,top+H);g.lineTo(x0-lean/2+4,top+H);g.clip()
   const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,b);q.addColorStop(.55,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(x0-lean,top,w+2*lean,H);const mid=x0+w/2;rays(t+i,mid,H*.42,120,'rgba(255,255,255,.55)',50,.5);const s=1.32+.05*(t-at),h=768*s,since=t-at,nod=clamp(since/.35);
   // Each one arrives with eyes shut, opens them on its note, breathes, blinks once and turns to the empty place.
   heads[n].pose({breath:Math.sin(t*2.1+i),wind:1.4,sway:4,tail:9*Math.sin(t*1.1+i),shut:Math.max(1-seg(since,.12,.4),since>1.1+i*.13&&since<1.36+i*.13?Math.sin((since-1.1-i*.13)/.26*Math.PI):0),pitch:-.10*Math.sin(nod*Math.PI),left:.7*Math.sin(nod*Math.PI),right:.7*Math.sin(nod*Math.PI),yaw:.20*seg(t,3.4,3.9),gx:4*seg(t,3.3,3.6),roll:.03*Math.sin(t*1.3+i*2)},t);g.drawImage(heads[n].canvas,mid-fx*s+6,top+H*.44-fy*s,h,h);glow(mid,top+H*.86,150,'rgba(255,205,110,.9)',.8+.2*Math.sin(t*8+i));wash('#fff',.8*hit(t,at,.16));g.restore()})
  const x0=5*w+lean,open=seg(t,3.5,3.8);if(open){g.save();g.globalAlpha=open;g.strokeStyle='#ffd98c';g.lineWidth=3;g.setLineDash([10,9]);g.beginPath();g.moveTo(x0+lean/2+6,90);g.lineTo(W-14,90);g.lineTo(W-14,H-90);g.lineTo(x0-lean/2+14,H-90);g.closePath();g.stroke();g.setLineDash([]);if(Math.floor(t*2.2)%2===0){g.fillStyle='#ffe3a1';g.shadowColor='#ffb84d';g.shadowBlur=20;g.fillRect(x0+w/2-34,H/2-26,16,52)}g.restore()}
  const s=t-.35+.5,lit=song.filter(k=>s>k).length;notes(W/2,H-66,lit?lit-1+clamp((s-song[lit-1])*1.4+.02):0,t,{open:t>3.5?1:.2})
 },
 you(t,d){
  const z=1+.10*ease(t/d);g.save();g.translate(W*.3,H*.6);g.scale(z,z);g.translate(-W*.3,-H*.6);const [X,Y]=plate(plates.gate[0],.5,.5,1.08);glow(X(.96),Y(.36),330,'rgba(255,180,90,.6)',.9+.1*Math.sin(t*6));motes(t,24,'#fff0a8',.8,10)
  cat(W*.33,H*.985,600,{yaw:key([[0,.24],[1.8,.24],[2.4,-.26],[7,-.26],[7.6,-.1]],t),pitch:key([[0,-.05],[2,-.05],[2.6,.03]],t),roll:key([[2.4,0],[3.2,.07],[5,.07],[6,0]],t),gx:key([[0,4],[1.7,4],[2.0,-3.5],[4.4,-3.5],[4.8,4.5],[6.9,4.5],[7.2,-2]],t),gy:key([[4.4,0],[4.8,2],[6.9,2],[7.2,0]],t),shut:Math.max(hit(t,2.05,.1),hit(t,5.6,.12)),left:.6*hit(t,1.2,.35)*Math.sin(t*28)},t,{shade:.34,rim:.16});g.restore()
  const a=seg(t,3.9,4.3),code=['while (!cat.isMouseNear()) {','    cat.sneak()','}'],n=Math.floor(clamp((t-4.5)/2.3)*code.join('').length);if(a){g.save();g.globalAlpha=a;g.translate(0,24*(1-a));g.fillStyle='rgba(8,11,34,.86)';g.strokeStyle='#ffd98c';g.lineWidth=2;g.shadowColor='#000';g.shadowBlur=30;g.beginPath();g.roundRect(650,250,570,214,18);g.fill();g.shadowBlur=0;g.stroke();g.font='600 27px Consolas,"DejaVu Sans Mono",monospace';let left=n,cur=[684,316]
   code.forEach((l,i)=>{const s=l.slice(0,Math.max(0,left)),y=316+i*48;left-=l.length;let x=684;for(const p of s.split(/(while|cat|\w+(?=\()|[(){}!.])/)){if(!p)continue;g.fillStyle=p==='while'?'#ff9f6b':p==='cat'?'#ffe3a1':/^\w+$/.test(p)?'#8fd6ff':'#dfe6ff';g.fillText(p,x,y);x+=g.measureText(p).width}if(s||!i)cur=[x,y]})
   if(Math.floor(t*2.6)%2===0||t<6.8&&t>4.5){g.fillStyle='#ffd98c';g.fillRect(cur[0]+3,cur[1]-23,13,29)}g.restore();ring(935,357,40+700*out((t-7.75)/.7),t>7.75?1-clamp((t-7.75)/.7):0,'#ffe3a1',6)}
  wash('#fff6dc',seg(t,8.05,8.4))
 },
 note(t,d){
  if(t<2.5){const z=1.15+.10*t,[X,Y]=plate(plates.maze[0],.5,.5,z);wash('#ffb35a',.35*seg(t,.2,2),'screen');const pts=[];for(let i=0;i<way.length-1;i++)for(let k=0;k<24;k++)pts.push([X(mix(way[i][0],way[i+1][0],k/24)),Y(mix(way[i][1],way[i+1][1],k/24))]);stroke(pts,0,out(t/1.8),{t,w:12});motes(t,60,'#ffe3a1',1,120);notes(W/2,H*.5,5.02+clamp(t*1.1)*.98,t,{gap:92,a:1-seg(t,1.3,1.9)});wash('#fff6dc',1-seg(t,0,.45));wash('#fff1c9',seg(t,2.1,2.5))}
  else{const s=t-2.5,day=seg(s,0,2.4);land(mix(.35,1,day),out(s/2.2)*12.99,t,{sun:day});stroke(hand.map(([x,y])=>[x,y-116]),0,seg(s,.3,2.3)*.74,{t,w:5,sparks:s<2.3})
   const [hx,hy]=hand[Math.floor(.74*899)];if(s>2.3&&Math.floor(t*2.2)%2===0){g.fillStyle='#fff3cc';g.shadowColor='#ff9d2e';g.shadowBlur=22;g.fillRect(hx+18,hy-146,12,46);g.shadowBlur=0}
   g.save();if(s>.8)cat(W*.25,H*1.0+560*(1-out((s-.8)/1.1)),500,{shut:key([[0,0],[2.6,0],[3.0,1],[8,1]],s),pitch:key([[0,-.12],[2.6,-.1],[3.2,-.02]],s),yaw:key([[0,.2],[2.4,.2],[3,0]],s),roll:key([[2.6,0],[3.4,.06]],s),wind:3,sway:7},t,{rim:.12,contact:.3});g.restore()
   const m=seg(s,2.6,3.6);g.save();g.globalAlpha=m;g.textAlign='center';g.font='800 118px Outfit,"Segoe UI",sans-serif';g.letterSpacing='16px';g.shadowColor='rgba(110,40,20,.55)';g.shadowBlur=26;g.fillStyle='#fffaf0';g.fillText('MOTIFF',W*.68,H*.62+18*(1-m));g.restore();motes(t,46,'#fff0b8',.9,34);wash('#fff1c9',1-seg(s,0,.6));wash('#04050f',seg(t,d-.7,d-.05))}
 }
}
let list=[],at=0;for(const s of S.shots){list.push({...s,at});at+=s.seconds}
export const total=at
const grain=Array.from({length:4},(_,k)=>{const c=canvas(320,180),x=c.getContext('2d'),d=x.createImageData(320,180);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=128+(rnd(i+k*.37)-.5)*150;d.data[i+3]=16}x.putImageData(d,0,0);return c})
export function draw(time){
 const s=list.findLast(s=>time>=s.at-1e-6)||list[0];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none';g.shadowBlur=0;g.fillStyle='#000';g.fillRect(0,0,W,H);g.save();shots[s.id](time-s.at,s.seconds);g.restore()
 const q=g.createRadialGradient(W/2,H/2,H*.55,W/2,H/2,W*.62);q.addColorStop(0,'transparent');q.addColorStop(1,'rgba(4,5,18,.42)');g.fillStyle=q;g.fillRect(0,0,W,H);g.save();g.globalCompositeOperation='overlay';g.drawImage(grain[Math.floor(time*12)%4],0,0,W,H);g.restore();g.fillStyle='#000';g.fillRect(0,0,W,36);g.fillRect(0,H-36,W,36)
}
window.anime={draw,total,list,film};draw(Number(new URLSearchParams(location.search).get('t')||0));document.title='ready'
// studio.mjs opens this page three times, with ?film=0, 1 and 2. Every frame goes back to it by its number.
const part=new URLSearchParams(location.search).get('film')
if(part!==null)try{const n=Math.round(total*S.fps);for(let i=Number(part);i<n;i+=3){draw(i/S.fps);const b=await new Promise(r=>film.toBlob(r,'image/jpeg',.97));await fetch('/frame/'+i,{method:'POST',body:b})}}catch(e){await fetch('/error',{method:'POST',body:String(e.stack)})}
