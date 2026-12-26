// The scene kit. A scene is a small living drawing with its own rules, written in a few lines. The three makers give what the player needs:
//   net   things joined by wires, and messages that travel. Any thing can be switched off, and the story shows what it breaks.
//   mach  a machine with states. The learner sends the events.
//   sim   a real calculation that shows its steps as rows of cells, bars or a graph. The learner changes the data by hand.
// All of them draw the same kind of frame:
//   {say, facts, line, graph:{at:{id:[figure,label,col,row]},cols,rows,look:{id:{tone,tag,ghost}},wires:[{a,b,tone,label,id,back}],pack:[{a,b,text,lost}]},
//    plot:{x:[from,to],y:[from,to],names:[x,y],points:[[id,x,y,tone,text]],lines:[[tone,[[x,y]…],dash]]},
//    bars:[[id,name,value,tone,text]], rows:[{name,cells:[value|[value,tone,id,width]],time,index}], tap:[ids], grip:[ids]}
import {plate,words,lines,mark} from './see-draw.js'
const F={phone:'M7 2h10v20H7zM11 19h2',laptop:'M4 5h16v11H4zM2 19h20',server:'M3 4h18v7H3zM3 13h18v7H3zM6 7h3M6 16h3',db:'M4 6c0-4 16-4 16 0v12c0 4-16 4-16 0zM4 6c0 4 16 4 16 0M4 12c0 4 16 4 16 0',cloud:'M7 18a5 5 0 0 1 0-10 6 6 0 0 1 11-1 5 5 0 0 1 0 11z',lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',key:'M8 8a4 4 0 1 0 .1 0M12 12h10M18 12v4M21 12v3',clock:'M12 3a9 9 0 1 0 .1 0M12 7v5l4 2',mail:'M3 5h18v14H3zM3 5l9 8 9-8',user:'M12 3a4 4 0 1 0 .1 0M4 21c0-10 16-10 16 0z',users:'M8 5a3 3 0 1 0 .1 0M2 19c0-8 12-8 12 0zM17 6a3 3 0 1 0 .1 0M16 12c4 0 6 2 6 7h-5',gear:'M12 8a4 4 0 1 0 .1 0M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M5 19l3-3',chip:'M6 6h12v12H6zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4',box:'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',book:'M4 4c4-1 6 0 8 2 2-2 4-3 8-2v15c-4-1-6 0-8 2-2-2-4-3-8-2zM12 6v15',file:'M5 2h10l4 4v16H5zM15 2v4h4M8 12h8M8 16h8',folder:'M2 5h7l2 3h11v12H2z',globe:'M12 3a9 9 0 1 0 .1 0M3 12h18M12 3c-6 5-6 13 0 18M12 3c6 5 6 13 0 18',shield:'M12 2l8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5z',bug:'M8 8h8v8a4 4 0 0 1-8 0zM9 8a3 3 0 0 1 6 0M3 8l5 3M3 19l5-3M21 8l-5 3M21 19l-5-3M3 13h5M16 13h5',queue:'M2 8h5v8H2zM9.500 8h5v8h-5zM17 8h5v8h-5z',bell:'M5 17V11a7 7 0 0 1 14 0v6l2 2H3zM10 21h4',card:'M2 5h20v14H2zM2 10h20M5 15h5',chart:'M3 3v18h18M7 17v-5M12 17V7M17 17v-8',brain:'M12 5c-3-4-9-1-8 4-3 2-2 7 1 8 1 4 6 4 7 1zM12 5c3-4 9-1 8 4 3 2 2 7-1 8-1 4-6 4-7 1',flag:'M5 22V3h13l-4 4 4 5H5',eye:'M2 12c5-9 15-9 20 0-5 9-15 9-20 0zM12 9a3 3 0 1 0 .1 0',tree:'M12 3v5M12 8H5v5M12 8h7v5M3 13h4v5H3zM17 13h4v5h-4zM10 13h4v5h-4zM12 8v5',code:'M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16',truck:'M1 6h13v11H1zM14 10h5l3 4v3h-8M5 17a2 2 0 1 0 .1 0M17 17a2 2 0 1 0 .1 0',house:'M2 12L12 3l10 9M5 10v11h14V10M10 21v-6h4v6',scale:'M12 3v18M6 21h12M3 7h18M3 7l-2 7h6L5 7M19 7l-2 7h6l-2-7',fire:'M12 2c1 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-4 3-7 2 1 3 2 3 4 2-3 2-6 1-10z',search:'M10 3a7 7 0 1 0 .1 0M15 15l7 7',link:'M9 15l6-6M10 6l3-3a5 5 0 0 1 7 7l-3 3M14 18l-3 3a5 5 0 0 1-7-7l3-3',hammer:'M3 21l10-10M9 5l5-3 7 7-3 4zM11 9l4 4',cup:'M4 8h13v8a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h3v5h-3M8 2v3M13 2v3',car:'M2 12l3-6h14l3 6v6H2zM2 12h20M6 18v3M18 18v3',plane:'M2 13l20-9-7 17-4-7z',bed:'M2 6v14M2 16h20v4M22 16v-4H9v4M4 10a2 2 0 1 0 .1 0',robot:'M5 8h14v12H5zM12 8V3M9 13h1M14 13h1M9 17h6M2 12v4M22 12v4',door:'M5 21V3h12v18M2 21h20M14 12h.5',bag:'M4 8h16l1 13H3zM8 8a4 4 0 0 1 8 0',play:'M6 3l14 9-14 9z',stop:'M5 5h14v14H5z',photo:'M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M16 8a1.500 1.500 0 1 0 .1 0',list:'M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1',light:'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0l-1 3H9z'}
export const figures=Object.keys(F)
// The picture beside the comparison of a lesson.
export const emblem=kind=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="svGlyph" d="'+F[kind]+'"/></svg>'
const skin={db:'message',phone:'edge',laptop:'edge',user:'edge',users:'edge',mail:'plain',file:'plain',queue:'message',key:'edge',lock:'safety',shield:'safety',cloud:'plain',book:'message',clock:'plain',bug:'bad',fire:'bad'}
const pic=(x,y,kind,k=1)=>`<path class="svGlyph" transform="translate(${x} ${y}) scale(${k})" d="${F[kind]}"/>`
// People, screens, stores and clouds have a shape of their own, so they are known before their name is read. The rest are blocks with a picture.
const man=(x,k=1)=>`<g transform="translate(${x} 0) scale(${k})"><path class="svPawn" d="M-11 41C-11 34-6 32-5 21H5C6 32 11 34 11 41ZM-7 21H7V17H-7Z"/><circle class="svPawn" cx="0" cy="9" r="9"/></g>`
const base=(w,h,tone,deep)=>`<g transform="translate(0 40)">${plate(w,h-40,{tone,deep})}</g>`
const oval=(w,y,r)=>`M0 ${y}C0 ${y-r*1.330} ${w} ${y-r*1.330} ${w} ${y}`
const shapes={
 user:(w,h,tn,d)=>base(w,h,tn,d)+man(w/2+4),
 users:(w,h,tn,d)=>base(w,h,tn,d)+man(w/2-18,.86)+man(w/2+26,.86)+man(w/2+4),
 laptop:(w,h,tn,d)=>base(w,h,tn,d)+`<g transform="translate(${w/2-24} 2)">${plate(48,34,{tone:'plain',deep:2})}<g class="sv-${tn}"><path class="svFace" d="M4 4H44V28H4Z"/></g></g>`,
 phone:(w,h,tn,d)=>base(w,h,tn,d)+`<g transform="translate(${w/2-11} -4)">${plate(24,42,{tone:'plain',deep:2.500})}<g class="sv-${tn}"><path class="svFace" d="M3 4H21V32H3Z"/></g><path class="svGlyph" d="M10 37H14"/></g>`,
 db:(w,h,tn)=>{const r=11,x=Math.max(0,(w-124)/2);w-=x*2;return `<g transform="translate(${x} 0)"><path class="svShade" d="M-6 ${h+3}H${w}L${w+12} ${h-8}H8Z"/><g class="sv-${tn}"><path class="svFace" d="M0 ${r-4}V${h-8}C0 ${h+6} ${w} ${h+6} ${w} ${h-8}V${r-4}Z"/><path class="svSide" d="M${w-9} ${r}V${h-1}Q${w} ${h-3} ${w} ${h-8}V${r-4}Z"/><path class="svTop" d="${oval(w,r-4,r)}C${w} ${r-4+r*1.330} 0 ${r-4+r*1.330} 0 ${r-4}Z"/></g></g>`},
 cloud:(w,h,tn)=>`<path class="svShade" d="M8 ${h+3}H${w-6}L${w+8} ${h-8}H20Z"/><g class="sv-${tn}"><path class="svFace" d="M20 ${h}C-6 ${h} -6 ${h*.45} ${w*.17} ${h*.45}C${w*.17} ${h*.05} ${w*.45} ${-h*.08} ${w*.56} ${h*.2}C${w*.72} ${h*.02} ${w*.95} ${h*.2} ${w*.88} ${h*.46}C${w+8} ${h*.5} ${w+6} ${h} ${w-16} ${h}Z"/></g>`}
// Where the words go: on the platform, or lower on a tank.
const labelAt={user:57,users:57,laptop:57,phone:57,db:44,cloud:52}
const tones={h:'hot',g:'good',b:'bad',d:'data',m:'message',s:'safety',x:'ghost',p:'plain',e:'edge'},tone=c=>tones[c]||c||'plain'

// ---------- one drawing for every scene
function draw(f,{narrow,t,hands:live}){
 const W=narrow?350:f.wide||720,items=[],able=new Set(live&&f.tap||[]),held=new Set(live&&f.grip||[]);let y=8
 const hand=(id,what)=>({...(able.has(id)?{tap:f.tapSay?.[id]||f.tapSay?.all||'Press to change it|Pulsa para cambiarlo',live:true}:{}),...(held.has(id)?{grip:true,live:true}:{}),label:what})
 const both=s=>String(s).includes('|')?String(s):s+'|'+s
 if(f.graph){
  // On a phone the map turns: columns become rows, so nothing gets too small to read.
  const g=f.graph,turn=narrow&&g.cols>3,cols=turn?g.rows:g.cols,rows=turn?g.cols:g.rows,cw=(W-16)/cols,low=g.low||0,h=low?44:74,rh=h+(low?34:44),word=low?Math.max(...Object.values(g.at).flatMap(a=>String(t(a[1])).split(' ').map(x=>x.length))):0,w=Math.min(cw-(narrow?12:26),low?Math.max(76,Math.min(132,word*8+14)):132),spot={},top=y+(g.lift??((g.wires||[]).some(l=>l.a===l.b&&g.at[l.a][3]<.5)?36:14))
  for(const [id,[,,c,r]] of Object.entries(g.at)){const [a,b]=turn?[r,c]:[c,r];spot[id]=[8+cw*(a+.5)-4,top+rh*b+h/2]}
  const edge=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],k=Math.min(Math.abs(dx)<1?9:(w/2+7)/Math.abs(dx),Math.abs(dy)<1?9:(h/2+7)/Math.abs(dy),.46);return [p[0]+dx*k,p[1]+dy*k]}
  for(const [k,l] of (g.wires||[]).entries()){
   const id='w-'+(l.id||l.a+l.b+k),on=l.tone&&l.tone!=='line'
   if(l.a===l.b){const [x,q]=spot[l.a];items.push({id,x:0,y:0,z:0,svg:`<g class="svWire sv-${l.tone||'line'}"><path d="M${x-16} ${q-h/2}C${x-34} ${q-h/2-34} ${x+34} ${q-h/2-34} ${x+16} ${q-h/2}"/></g>`});if(l.label)chip(l,id,x,q-h/2-27);continue}
   const twin=g.wires.some(o=>o.a===l.b&&o.b===l.a),[p,q]=[spot[l.a],spot[l.b]],len=Math.hypot(q[0]-p[0],q[1]-p[1])||1,off=twin&&(l.arrow||l.label)?11:0,nx=-(q[1]-p[1])/len*off,ny=(q[0]-p[0])/len*off,s=edge(p,q),e=edge(q,p),A=[s[0]+nx,s[1]+ny],B=[e[0]+nx,e[1]+ny],[P,Q]=l.back?[B,A]:[A,B],r=v=>Math.round(v*10)/10,d=`M${r(P[0])} ${r(P[1])}L${r(Q[0])} ${r(Q[1])}`,ux=(Q[0]-P[0])/len,uy=(Q[1]-P[1])/len
   const m=Math.hypot(ux,uy)||1,a=ux/m*9,b=uy/m*9
   items.push({id,x:0,y:0,z:0,svg:`<g class="svWire sv-${l.tone||'line'}${l.dash?' svDash':''}"><path d="${d}"/>${l.arrow?`<path d="M${r(Q[0]-a-b*.55)} ${r(Q[1]-b+a*.55)}L${r(Q[0])} ${r(Q[1])}L${r(Q[0]-a+b*.55)} ${r(Q[1]-b-a*.55)}"/>`:''}${on&&!l.dash?`<circle class="svRide" r="4.500" data-ride="${d}"/><circle class="svRide svLater" r="4.500" data-ride="${d}"/>`:''}</g>`})
   if(l.label)chip(l,id,(A[0]+B[0])/2+nx*(narrow?.6:.4)-(Math.abs(p[0]-q[0])<2&&g.look?.[p[1]<q[1]?l.a:l.b]?.tag?64:0),(A[1]+B[1])/2+ny*(narrow?1.300:1.100))
  }
  function chip(l,id,x,yy){const s=t(l.label),cwid=s.length*7.8+14,x0=Math.max(2,Math.min(W-cwid-6,x-cwid/2));items.push({id:'e'+id.slice(1),x:x0,y:yy-12,z:1,...hand(l.id,both(l.label)),svg:plate(cwid,24,{tone:l.tone&&l.tone!=='line'?l.tone:able.has(l.id)?'hot':'plain',deep:able.has(l.id)?4:2})+words(cwid/2,17,s,{at:'middle',size:14})})}
  for(const [id,[fig,label]] of Object.entries(g.at)){
   const [x,q]=spot[id],look=g.look?.[id]||{},tn=look.tone?tone(look.tone):skin[fig]||'data',ghost=look.ghost,face=t(look.label||label),fit=Math.floor((w-6)/7.6),long=face.length>fit
   items.push({id:'n-'+id,x:x-w/2,y:q-h/2-(look.up?5:0),z:1,...hand(id,both(label)),...(look.up?{live:true}:{}),...(look.info||g.info?.[id]?{info:look.info||g.info[id]}:{}),
    svg:(!low&&!ghost&&shapes[fig]?shapes[fig](w,h,tn,narrow?5:7):plate(w,h,{tone:ghost?'ghost':tn,deep:ghost?0:narrow?5:7}))+(low?face.length>fit&&face.includes(' ')?lines(w/2,20,face,fit,{at:'middle',size:14,kind:'Head'}):words(w/2,28,face,{at:'middle',size:fit<face.length*1.2?14:17,kind:'Head',mono:face.length<4}):(F[fig]&&(ghost||!shapes[fig])?pic(w/2-13,long?3:8,fig,1.1):'')+lines(w/2,ghost||!shapes[fig]?long?42:55:labelAt[fig]+(long?-2:4)-(fig==='db'&&long?6:0),face,Math.max(fit,7),{at:'middle',size:14,kind:'Head'}))+(look.off?mark(w-2,2,'no'):look.ok?mark(w-2,2,'yes'):'')})
   if(look.tag){const s=t(look.tag),tw=s.length*7.8+16;items.push({id:'t-'+id,x:Math.max(2,Math.min(W-tw-6,x-tw/2)),y:q+h/2-(low?2:4),z:1,svg:plate(tw,23,{tone:tone(look.mood||'p'),deep:2})+words(tw/2,16.500,s,{at:'middle',size:14,mono:/^[\d\s.:$%=-]+$/.test(s)})})}
  }
  for(const [k,m] of (g.pack||[]).entries()){
   const s=t(m.text||''),pw=s?Math.max(30,s.length*8+16):22,[p,q]=[spot[m.a],spot[m.b]],k1=m.lost?.5:.68,at=([x,yy])=>[Math.max(2,Math.min(W-pw-8,x-pw/2)),yy-13+k*(p[0]===q[0]?0:26)-(Math.abs(p[1]-q[1])<2?20:0)],[x,yy]=at([p[0]+(q[0]-p[0])*k1,p[1]+(q[1]-p[1])*k1])
   items.push({id:'p-'+(m.key||m.a+m.b+k),x,y:yy,z:2,from:at(p),ms:800,lost:m.lost,svg:plate(pw,25,{tone:m.lost?'bad':m.tone||'hot',deep:3})+words(pw/2,17.500,s,{at:'middle',size:14,mono:s.length<16})+(m.lost?mark(pw,0,'no'):'')})
  }
  y=top+rh*rows-(low?18:4)
 }
 if(f.bars){
  const n=f.bars.length,H=f.tall||(narrow?130:150),slot=(W-10)/n,bw=Math.min(slot-(narrow?8:18),84),peak=f.peak||Math.max(...f.bars.map(b=>b[2]),1),base=y+H+30
  items.push({id:'floor',x:0,y:0,z:0,svg:[0,.5,1].map(v=>`<path class="svGrid" d="M4 ${base-H*v}H${W-4}"/>`).join('')})
  if(f.limit!==undefined){const q=base-H*f.limit[0]/peak;items.push({id:'limit',x:0,y:q,z:2,svg:`<g class="svWire sv-bad svDash"><path d="M4 0H${W-4}"/></g>`+words(6,-6,t(f.limit[1]),{size:14})})}
  f.bars.forEach(([id,name,v,tn,text],i)=>{const h=Math.max(4,H*Math.min(v,peak)/peak),x=5+slot*i+(slot-bw)/2-3
   items.push({id:'c-'+id,x,y:base-h,z:1,...hand(id,both(name)),svg:plate(bw,h,{tone:tone(tn||'d'),deep:narrow?3.500:6})},{id:'v-'+id,x:x+bw/2+3,y:base-h-(narrow?10:14),z:2,svg:words(0,0,t(text??String(v)),{at:'middle',size:narrow?14:16,mono:!String(text??v).includes(' '),kind:'Head'})},{id:'l-'+id,x:x+bw/2,y:base+20,z:0,svg:lines(0,0,t(name),Math.max(5,Math.floor(slot/7.8)),{at:'middle',size:14})})})
  y=base+20+17*Math.max(...f.bars.map(b=>lineCount(t(b[1]),Math.max(5,Math.floor(slot/7.8)))))
 }
 if(f.plot){
  // Points and lines on a plane. Values outside the frame stop at its edge.
  const p=f.plot,H=p.h||(narrow?200:230),L=34,w=W-L-26,cut=(v,[a,b])=>Math.max(0,Math.min(1,(v-a)/(b-a))),X=v=>Math.round((L+w*cut(v,p.x))*10)/10,Y=v=>Math.round((y+8+H*(1-cut(v,p.y)))*10)/10,put=(id,x,yy,s,size)=>items.push({id,x,y:yy,z:0,svg:words(0,0,t(s),{size:14,kind:'Soft',...size})})
  items.push({id:'plane',x:0,y:0,z:0,svg:[0,.25,.5,.75,1].map(k=>`<path class="svGrid" d="M${L} ${y+8+H*k}H${L+w}M${L+w*k} ${y+8}V${y+8+H}"/>`).join('')})
  put('py',L,y+4,p.names?.[1]||'');put('px',L+w,y+H+27,p.names?.[0]||'',{at:'end'})
  for(const [k,[tn,ps,dash]] of (p.lines||[]).entries())items.push({id:'g-'+k,x:0,y:0,z:0,svg:`<g class="svWire sv-${tone(tn)}${dash?' svDash':''}"><path d="M${ps.map(([a,b])=>X(a)+' '+Y(b)).join('L')}"/></g>`})
  for(const [id,a,b,tn,text] of p.points||[]){const z=able.has(id)?26:text?20:15;items.push({id:'c-'+id,x:X(a)-z/2-1,y:Y(b)-z/2,z:tn==='h'||text?2:1,...hand(id,both(text||'point|punto')),svg:plate(z,z,{tone:tone(tn),deep:3})+(text?words(z/2,z/2+5,t(text),{at:'middle',size:14,kind:'Head'}):'')})}
  y+=H+38
 }
 if(f.rows){
  const named=!narrow&&f.rows.some(r=>r.name),x0=named?Math.min(170,18+Math.max(...f.rows.map(r=>r.name?t(r.name).length:0))*7.7):8,room=W-x0-14
  const cellsOf=r=>r.cells.map((c,i)=>{const a=Array.isArray(c)?c:[c];return {v:a[0]===null||a[0]===undefined?'':t(String(a[0])),tone:tone(a[1]),id:a[2]??(r.id||'r'+f.rows.indexOf(r))+'_'+i,units:a[3]||1}})
  const all=f.rows.map(cellsOf),gap=f.tight?0:narrow?6:9
  // In a table every column keeps one width, whatever the row.
  const wide=c=>Math.max(narrow?30:f.big?50:36,c.v.length*(c.v.length>5?8:9.600)*(f.big&&!narrow?1.150:1)+(narrow?12:f.big?24:18)),columns=f.table&&all.reduce((m,r)=>r.map((c,i)=>Math.max(m[i]||0,wide(c))).concat(m.slice(r.length)),[])
  const squeeze=columns?Math.min(1,(room-gap*(columns.length-1))/columns.reduce((a,b)=>a+b,0)):1
  f.rows.forEach((r,k)=>{
   const cells=all[k],units=r.time||cells.reduce((s,c)=>s+c.units,0),even=!columns&&!r.time&&cells.length>1&&cells.every(c=>c.v.length<5)?Math.max(...cells.map(wide)):0,h=r.h||(narrow?32:f.big?46:36)
   if(r.name){if(named)items.push({id:'name'+k,x:6,y:y+h/2+7,z:0,svg:words(0,0,t(r.name),{size:14,kind:'Soft'})});else{y+=14;items.push({id:'name'+k,x:6,y,z:0,svg:words(0,0,t(r.name),{size:14,kind:'Soft'})});y+=10}}else y+=2
   let x=x0,line=0
   cells.forEach((c,i)=>{
    const step=r.time?4:gap,w=r.time?room/units*c.units-(gap?4:0):columns?columns[i]*squeeze:even||wide(c);if(!r.time&&x+w>x0+room+4&&x>x0){x=x0;y+=h+14;line++}
    const large=f.big&&!narrow,fit=c.v.length*8.200*(large?1.120:1)+6<=w?(even&&w>=34&&c.v.length<4?large?21:18:large?16.500:14.500):13.600
    items.push({id:'c-'+c.id,x,y:y+4,z:2,...hand(c.id,both(c.v||'empty')),svg:plate(Math.max(8,w),h,{tone:c.tone,deep:c.tone==='ghost'?0:narrow?3:4})+(c.v.length*7.200<=w+6?words(w/2,h/2+(fit>20?7:fit>16?6:5),c.v,{at:'middle',size:fit,mono:c.v.length<14&&!/ .* /.test(c.v),kind:c.tone==='ghost'?'Soft':'Head'}):'')})
    if(r.index)items.push({id:'i-'+k+'_'+i,x:x+w/2,y:y+h+21,z:0,svg:words(0,0,r.index===true?i:t(String(r.index[i]??'')),{at:'middle',size:14,kind:'Soft'})})
    x+=w+(gap?step:0)
   });y+=h+(r.index?28:f.table?8:15)
  })
 }
 return {w:W,h:y+10,items,alt:f.alt||f.say}
}
const lineCount=(s,fit)=>{let n=1,c='';for(const w of s.split(' ')){if((c+' '+w).trim().length>fit&&c){n++;c=w}else c=(c+' '+w).trim()}return n}
// The player asks for hands with the id of a piece: 'n-web' is the thing 'web'.
const bare=id=>String(id).replace(/^[nce]-/,'')
const wrap=h=>({say:h.say,then:h.then||'play',tap:(id,i,f)=>f.tap?.includes(bare(id))?h.tap?.(bare(id),i,f)||null:null,drop:(id,over,i,f)=>f.grip?.includes(bare(id))&&over?h.drop?.(bare(id),bare(over),i,f)||null:null})
// Rows are drawn large when every step of the run has room for it, so nothing changes size halfway.
const roomy=m=>{
 const rows=(m.frames||[]).flatMap(f=>f.rows||[]);if(!rows.length)return m
 const len=c=>Math.max(...String(Array.isArray(c)?c[0]??'':c).split('|').map(s=>s.length)),head=Math.max(0,...rows.map(r=>r.name?Math.max(...r.name.split('|').map(s=>s.length)):0))*7.7+22
 const span=(f,r)=>r.time?690:head+(f.table||r.cells.every(c=>len(c)<5)?(Math.max(50,...r.cells.map(c=>len(c)*9.200+24))+9)*r.cells.length:r.cells.reduce((s,c)=>s+Math.max(50,len(c)*9.200+24)+9,0))
 const most=Math.max(...m.frames.flatMap(f=>(f.rows||[]).map(r=>span(f,r)))),big=m.frames.every(f=>!f.rows||f.rows.length<8)&&most<=690,wide=big&&!m.frames.some(f=>f.graph||f.bars||f.plot)?Math.max(500,Math.min(720,Math.round(most+40))):720
 for(const f of m.frames){f.big=big;f.wide=wide}return m
}
const kit=k=>({controls:[],start:{},...k,build:i=>roomy(k.build(i)),draw,hands:k.hands?wrap(k.hands):null})
const size=at=>({cols:Math.floor(Math.max(...Object.values(at).map(a=>a[2])))+1,rows:Math.ceil(Math.max(...Object.values(at).map(a=>a[3])))+1})

// ---------- things joined by wires
// go: [['a>b', text, say, {put:{id:'tag'},mood:{id:'g'},facts:[…],lost,free}], …]. 'a>b c>d' sends two at once, and '' only talks.
// fail: {id:[…more beats]} says how the story goes on without that thing. Without it, the story stops, and that is the lesson.
export function net({at,wires='',go,open,fail={},start='',facts,hand,code,lang}){
 const ways=s=>s?s.split(' ').map(x=>x.split('>')):[],pairs=new Map;for(const [a,b] of [...wires.split(' ').filter(Boolean).map(x=>x.split('-')),...[...go,...Object.values(fail).flat()].flatMap(b=>ways(b[0]))])if(!pairs.has(b+a))pairs.set(a+b,[a,b])
 const name=id=>at[id][1]
 return kit({start:{off:start},code,lang,
  build({off}){
   const frames=[],tag={},mood={};let now=facts
   const add=(say,more={},pack=[],o={})=>{Object.assign(tag,o.put);Object.assign(mood,o.mood);if(o.facts)now=o.facts
    const live=new Set(pack.flatMap(p=>[p.a,p.b]));frames.push({say,line:o.line,facts:now,tap:Object.keys(at),tapSay:{all:'Switch it off or on|Apágalo o enciéndelo'},...more,
     graph:{at,...size(at),pack,wires:[...pairs.values()].map(([a,b])=>{const p=pack.find(p=>p.a===a&&p.b===b||p.a===b&&p.b===a);return {a,b,tone:p?(p.lost?'bad':'hot'):'line',dash:p?.lost,back:p&&p.a===b}}),
      look:Object.fromEntries(Object.keys(at).map(id=>[id,{tag:tag[id],mood:mood[id],up:live.has(id)&&id!==off,off:id===off,ghost:id===off}]))}})}
   add(open);let broke=false
   const run=list=>{for(const [way,text,say,o={}] of list){
    const w=ways(way),hit=w.filter(([a,b])=>a===off||b===off),pack=w.filter(([a])=>a!==off).map(([a,b],k)=>({a,b,text:Array.isArray(text)?text[k]:text,lost:o.lost||b===off,tone:o.tone,key:a+b+k+'_'+frames.length}))
    if(!hit.length||o.free&&hit.length<w.length){add(say,o.lost||o.bad?{bad:true}:{},pack,o);continue}
    broke=true
    const [en,es]=name(off).split('|');add(`${en} is off. ${pack.length?'The message finds nobody.':'It cannot send anything.'}|${es||en}: apagado. ${pack.length?'El mensaje no encuentra a nadie.':'No puede enviar nada.'}`,{bad:true},pack)
    if(fail[off]){for(const b of fail[off]){const w2=ways(b[0]);add(b[2],b[3]?.bad||b[3]?.lost?{bad:true}:{},w2.map(([a,b2],k)=>({a,b:b2,text:Array.isArray(b[1])?b[1][k]:b[1],lost:b[3]?.lost,key:a+b2+k+'_'+frames.length})),b[3])}add(`The work goes on without ${en}, because somebody else can do its job.|El trabajo sigue sin ${es||en}, porque alguien más puede hacer su tarea.`,{good:true});return true}
    add(`Everything after this needed ${en}, so the story stops here. Press it to switch it on again.|Todo lo que seguía necesitaba ${es||en}, así que la historia se detiene aquí. Púlsalo para encenderlo.`,{bad:true});return true
   }}
   run(go)
   if(off&&!broke){const [en,es]=name(off).split('|');add(`${en} was off, and this story did not need it.|${es||en} estaba apagado, y esta historia no lo necesitó.`,{good:true})}
   return {frames,broke,off,code,lang}
  },hands:{say:hand||'Press any thing to switch it off, and see what stops working.|Pulsa cualquier cosa para apagarla y mira qué deja de funcionar.',tap:(id,i)=>at[id]?{...i,off:i.off===id?'':id}:null}})
}

// ---------- a machine with states
// at: {id:[label,col,row]}, arrows: [['a','event','b'],…], run: the events of the first show, tell: {id: words on arrival}, end: states that accept.
export function mach({at,arrows,first,run,tell,open,end=[],hand,facts,low=1,fig={},mood={}}){
 const nodes=Object.fromEntries(Object.entries(at).map(([id,[label,c,r]])=>[id,[fig[id]||'',label,c,r]])),auto=()=>{let s=first;return run.map(ev=>{const k=arrows.findIndex(a=>a[0]===s&&(typeof ev==='number'?arrows.indexOf(a)===ev:a[1].split('|')[0]===ev));if(k<0)throw Error('no way '+s+' '+ev);s=arrows[k][2];return k})}
 return kit({start:{run:auto()},
  build(i){
   const frames=[];let s=first
   const add=(say,k)=>frames.push({say,facts:facts?.(s,frames.length)||[['State|Estado',at[s][0]],['Events|Eventos',frames.length]],good:end.includes(s)||undefined,tap:[...arrows.map((a,n)=>[a,n]).filter(([a])=>a[0]===s).map(([,n])=>'a'+n),first],tapSay:{all:'Send this event|Enviar este evento',[first]:'Begin again|Empezar de nuevo'},
    graph:{at:nodes,...size(nodes),low,lift:arrows.some(a=>a[0]===a[2])?44:14,look:Object.fromEntries(Object.keys(at).map(id=>[id,{tone:id===s?(mood[id]||'h'):end.includes(id)?'s':'p',up:id===s}])),wires:arrows.map(([a,ev,b],n)=>({a,b,label:ev,id:'a'+n,arrow:true,tone:n===k?'hot':'line'}))}})
   add(open)
   for(const k of i.run){const a=arrows[k];if(!a||a[0]!==s)break;s=a[2];const w=a[1].split('|');add(tell?.[s]||`${w[0]}: now it is in ${at[s][0].split('|')[0]}.|${w.at(-1)}: ahora está en ${at[s][0].split('|').at(-1)}.`,k)}
   return {frames,state:s,events:i.run.length}
  },hands:{say:hand||'You drive it: press an event that leaves the lit state. Press the first state to begin again.|Tú la manejas: pulsa un evento que salga del estado encendido. Pulsa el primer estado para empezar de nuevo.',then:'end',
   tap(id,i,f){if(id===first)return i.run.length?{...i,run:[]}:null;const k=+id.slice(1);return /^a\d+$/.test(id)?{...i,run:follow(arrows,first,[...i.run,k],k)}:null}}})
}
// The learner may press after going back in time: keep only the part of the story that leads to the arrow that was pressed.
function follow(arrows,first,run,k){let list=run.slice(0,-1);while(true){let s=first;for(const n of list)s=arrows[n][2];if(s===arrows[k][0])return [...list,k].slice(-60);if(!list.length)return [k];list=list.slice(0,-1)}}

// ---------- a calculation that shows its steps
export function sim({start={},run,tap,drop,hand,then,code,lang,controls=[]}){
 return kit({start,controls,code,lang,build(i){const frames=[],show=(say,f={})=>{frames.push({say,...f})};const out=run(i,show)||{};return {frames,code:typeof code==='function'?code(i):code,lang,...out}},hands:tap||drop?{say:hand,then,tap,drop}:null})
}
// A picture that only talks: the same frame, with other words or colours in each step.
export const still=(...frames)=>sim({run:(i,show)=>{for(const [say,f] of frames)show(say,f)}})
// Trees and graphs for sim: at {id:[label,col,row]}, links 'a-b c-d', marks {id:tone}.
export const web=(at,links='',marks={},{arrow=false,hot='',tags={}}={})=>{const nodes=Object.fromEntries(Object.entries(at).map(([id,[l,c,r]])=>[id,['',l,c,r]])),lit=hot.split(' ');return {at:nodes,...size(nodes),low:1,look:Object.fromEntries(Object.keys(at).map(id=>[id,{tone:marks[id]||'d',up:marks[id]==='h',tag:tags[id]}])),wires:links.split(' ').filter(Boolean).map(l=>{const [p,label]=l.split(':'),[a,b]=p.split('-');return {a,b,arrow,label:label?.replaceAll('_',' '),tone:lit.includes(p)?'hot':'line'}})}}
export const row=(name,cells,more={})=>({name,cells,...more})
// Many cells with one colour each: marks says which position gets which tone.
export const paintRow=(name,list,marks={},more={})=>({name,cells:list.map((v,i)=>[v,marks[i]||more.tone||'d',(more.id||'k')+i]),...more})

// ---------- a lesson made of scenes
// lesson: title, one line, topics of the roadmap, what it covers in docs/visual-lessons/topics.txt, 'figure: comparison', scenes, questions.
// scene: name, words, model, the sentence to remember. A question is [question, [[option, why]…, the first is right], why].
export const scene=(name,text,kit,key)=>({name,text:[text].flat(),kit,key})
export const lesson=(title,line,topics,covers,like,scenes,...ask)=>({title,line,topics:topics.split('; ').filter(Boolean),covers:covers.split(' ').filter(Boolean),like:[like.slice(0,like.indexOf(':')),like.slice(like.indexOf(':')+1)],scenes,ask:ask.map(([q,opts,why])=>({q,opts,why}))})
// Short names for the form.
export const pick=(id,label,...options)=>({id,label,type:'select',options})
// Large numbers: 10,000 in English, 10 000 in Spanish.
export const sp=n=>n<1e4?String(n):n.toLocaleString('en-US').replace(/,/g,'\u00a0')
export const big=(n,unit='')=>n.toLocaleString('en-US')+unit+'|'+sp(n)+unit
export const num=(id,label,min,max)=>({id,label,type:'number',min,max})
export const nums=(id,label,least,most,min,max)=>({id,label,type:'list',least,most,min,max})
