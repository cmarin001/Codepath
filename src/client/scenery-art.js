// Original pixel art, drawn by rules: every scene is a still picture plus a few small things that move.
// These colours belong to the pictures. The interface never uses them; its colours live in tokens.css.
const M4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
const dice=seed=>()=>(seed=seed*16807%2147483647)/2147483647
const sheet=(W,H)=>{const c=document.createElement('canvas');c.width=W;c.height=H;return [c,c.getContext('2d')]}
const box=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
// A sky of few colours, mixed with a dither pattern like the old machines did.
function sky(g,W,H,cs){for(let y=0;y<H;y++){const t=y/(H-1)*(cs.length-1),i=Math.min(cs.length-2,Math.floor(t)),f=t-i;box(g,0,y,W,1,cs[i]);g.fillStyle=cs[i+1];for(let x=0;x<4;x++)if(M4[(y&3)*4+x]/16<f)for(let k=x;k<W;k+=4)g.fillRect(k,y,1,1)}}
function ridge(g,W,base,amp,seed,c,lit){const r=dice(seed),a=r()*9,b=r()*9;let last=0;for(let x=0;x<W;x++){const h=Math.round(amp*(.5+.3*Math.sin(x*.045+a)+.2*Math.sin(x*.11+b)+.09*Math.sin(x*.31+a)));box(g,x,base-h,1,h+1,c);if(h>=last&&lit)box(g,x,base-h,1,1+(x*7%3),lit);last=h}}
const disc=(g,x,y,r,c)=>{for(let i=-r;i<=r;i++){const w=Math.round(Math.sqrt(r*r-i*i));box(g,x-w,y+i,w*2+1,1,c)}}
function pine(g,x,y,h,a,b){box(g,x,y-2,1,3,'#3a2a22');for(let i=0;i<h;i++){const w=Math.floor((i%4)*.6+i*.28);box(g,x-w,y-h-1+i,w+1,1,a);box(g,x+1,y-h-1+i,w,1,b)}}
function oak(g,x,y,r,a,b){box(g,x,y-r,1,r+1,'#4a3322');disc(g,x,y-r-1,r,b);disc(g,x-1,y-r-2,r-1,a)}
const stars=(g,W,H,seed,n)=>{const r=dice(seed);for(let i=0;i<n;i++)box(g,r()*W,r()*H*.55,1,1,r()<.3?'#fff6d8':'#8fa3bd')}
const cloud=(g,x,y,w,c,s)=>{box(g,x,y,w,2,c);box(g,x+w*.18,y-2,w*.55,2,c);box(g,x+w*.35,y-4,w*.25,2,c);box(g,x+1,y+2,w-2,1,s)}
const clouds=(W,seed,n,c,s,y0=6)=>{const r=dice(seed),l=Array.from({length:n},(_,i)=>({x:r()*W,y:y0+r()*14,w:14+r()*20,v:.04+i%3*.03}));return (g,t)=>{for(const k of l)cloud(g,Math.round((k.x+t*k.v)%(W+50))-40,k.y,k.w,c,s)}}
const smoke=(spots,c)=>(g,t)=>{for(const [x,y] of spots)for(let i=0;i<4;i++){const p=(t*.35+i*4+x)%16;box(g,x+Math.sin((p+x)*.5)*1.5+p*.2,y-p,p>9?1:2,p>9?1:2,c)}}
// Some lit windows blink off for a moment, one at a time, as if somebody walked by.
const twinkle=(wins,c)=>(g,t)=>{if(!wins.length)return;for(let k=0;k<Math.ceil(wins.length/26);k++){const w=wins[(Math.floor((t+k*37)/22)*7+k*11)%wins.length];if((t+k*37)%22<7)box(g,w[0],w[1],w[2]||1,w[3]||2,c)}}
const mixed=(list,seed)=>{const r=dice(seed);return list.map(x=>[r(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}

/* ---------- The Kingdom of MOTIFF ---------- */
function kingdom({W,H,night,told}){
 const [still,g]=sheet(W,H),live=[],r=dice(77)
 const c=night?{sky:['#0b1524','#14263d','#29405a','#6a5f62'],far:'#22364b',farL:'#2f465e',mid:'#1a2c38',midL:'#26403f',hill:'#17302c',hillL:'#23463a',front:'#0d1d1c',grass:'#1b3a30',stone:'#59626d',shade:'#3d4651',roof:['#6d3334','#2c4a63','#5d4a2a'],plaster:'#6f695f',wood:'#2a211e',off:'#1c242c',on:'#ffd070',road:'#4c4a45',cloud:'#33485f',cloudS:'#22364b',leaf:['#1f4034','#15302a']}
 :{sky:['#7fb9c6','#a9d6d2','#dcebc9','#f6e2ac'],far:'#a3c3bd',farL:'#c6dccb',mid:'#7fa88f',midL:'#a2c49a',hill:'#5d9060',hillL:'#86b56b',front:'#3c6f49',grass:'#6fa35a',stone:'#d9cfb2',shade:'#b1a588',roof:['#b04f3b','#38718c','#b9862f'],plaster:'#f3e7c8',wood:'#6b4a2e',off:'#6d6350',on:'#ffd45e',road:'#dcc48c',cloud:'#fdf8e6',cloudS:'#d5e4d3',leaf:['#4f8a4d','#37693f']}
 sky(g,W,H*.8,c.sky);if(night)stars(g,W,H,9,W/7)
 // The lost sun comes back a little with every guardian the learner defeats.
 const sx=Math.round(W*.3),R=5+Math.round(told.sun*.35);if(night){disc(g,sx,17,R+1,'#46566d');disc(g,sx,17,R,'#efe6c8');disc(g,sx+3,15,R-1,c.sky[1])}else{if(told.sun)disc(g,sx,18,R+3,'#f8e9b4');disc(g,sx,18,R,told.sun?'#ffd45e':'#f7ecc6')}
 ridge(g,W,50,30,31,c.far,c.farL);ridge(g,W,56,18,63,c.mid,c.midL)
 live.push(clouds(W,5,Math.ceil(W/70),c.cloud,c.cloudS,5))
 for(let x=0;x<W;x++){const cx=W*.47,h=9+4*Math.sin(x*.03)+13*Math.exp(-(((x-cx)/38)**2));box(g,x,62-h,1,h+12,c.hill);box(g,x,62-h,1,1+x*5%2,c.hillL)}
 const wins=[],flags=[],pots=[]
 function tower(x,y,w,h,roof){box(g,x,y-h,w,h,c.stone);box(g,x+w-Math.ceil(w/3),y-h,Math.ceil(w/3),h,c.shade);for(let i=0;i<w+2;i+=2)box(g,x-1+i,y-h-2,1,2,c.stone);if(roof){for(let i=0;i<w+2;i++){const k=Math.floor(i/2);box(g,x-1+k,y-h-3-i,w+2-k*2,1,i%4===3?c.shade:roof)}flags.push([x+Math.floor(w/2),y-h-w-5])}for(let k=0;k<Math.floor(h/8);k++)wins.push([x+Math.floor(w/2)-1,y-h+4+k*8,2,3])}
 const kx=Math.round(W*.47),ky=45
 tower(kx-22,ky+4,7,20,c.roof[1]);tower(kx+15,ky+4,7,22,c.roof[1]);box(g,kx-15,ky-12,30,18,c.stone);box(g,kx+6,ky-12,9,18,c.shade);for(let i=-15;i<15;i+=3)box(g,kx+i,ky-14,2,2,c.stone);tower(kx-5,ky-10,10,18,c.roof[0])
 for(const i of [-11,-7,5,10])wins.push([kx+i,ky-7,2,3]);box(g,kx-3,ky-2,6,8,c.wood);box(g,kx-2,ky-3,4,1,c.wood)
 for(let y=46;y<H;y++){const t=y-46,x=kx-t*1.5+Math.sin(t*.25)*4,w=2+t*.22;box(g,x-w/2,y,w,1,c.road)}
 function house(x,y,w,h,roof){box(g,x,y-h,w,h,c.plaster);box(g,x+w-2,y-h,2,h,c.shade);box(g,x,y-h,1,h,c.wood);box(g,x+w-1,y-h,1,h,c.wood);const s=Math.ceil(w/2)+1;for(let i=0;i<s;i++)box(g,x-1+i,y-h-1-i,w+2-i*2,1,i%3===2?c.shade:roof);if(w>9){box(g,x+w-4,y-h-6,2,5,c.shade);pots.push([x+w-4,y-h-7])}for(let k=2;k<w-3;k+=4)wins.push([x+k,y-h+2,2,2]);box(g,x+Math.floor(w/2)-1,y-3,2,3,c.wood)}
 const step=W<240?19:23;for(let x=6,i=0;x<W-14;x+=step+Math.round(r()*9),i++){if(Math.abs(x-kx+8)<34)continue;house(x,61+i%2*2,9+Math.round(r()*5),6+Math.round(r()*4),c.roof[i%3])}
 for(let x=0;x<W;x+=3+Math.round(r()*9)){if(Math.abs(x-kx)<26)continue;(r()<.6?pine:oak)(g,x,66+r()*3,r()<.5?4:7+Math.round(r()*3),c.leaf[0],c.leaf[1])}
 for(let x=0;x<W;x++){const h=3+Math.round(1.5*Math.sin(x*.09)+r());box(g,x,H-h,1,h,c.front);if(r()<.3)box(g,x,H-h-1,1,1,c.grass)}
 const row=mixed(wins,12),lit=row.slice(0,told.windows);for(const w of row)box(g,...w,c.off);for(const w of lit){if(night){g.globalAlpha=.16;box(g,w[0]-1,w[1]-1,4,w[3]+2,c.on);g.globalAlpha=1}box(g,...w,c.on)}
 live.push(twinkle(night?lit:[],'#e59a45'),smoke(pots.filter((_,i)=>i<told.windows/3),night?'#4b5c6d':'#f4f1e2'))
 // One banner per world of the adventure.
 const poles=[...flags,...Array.from({length:10},(_,i)=>[kx-34-i*13,55])].slice(0,told.banners);live.push((g,t)=>poles.forEach(([x,y],i)=>{box(g,x,y,1,6,c.wood);for(let k=0;k<5;k++)box(g,x+1+k,y+Math.round(Math.sin((t+i*3-k*2)*.35)*.7),1,3,c.roof[i%3])}))
 // Birds by day, fireflies by night.
 live.push((g,t)=>{for(let i=0;i<4;i++){if(night){const x=(W*.13+i*W*.17+Math.sin(t*.03+i*2)*9),y=58+Math.sin(t*.05+i)*4;if((t+i*9)%30<18)box(g,x,y,1,1,'#ffe59a')}else{const x=(t*.45+i*11)%(W+80)-30,y=13+i%2*4+Math.sin(t*.06+i)*2,f=(t+i)%6<3;box(g,x,y,1,1,'#4c5a55');box(g,x-1,y+(f?-1:1),1,1,'#4c5a55');box(g,x+1,y+(f?-1:1),1,1,'#4c5a55')}}})
 return {still,live}
}

/* ---------- The Archive ---------- */
function library({W,H,night,told}){
 const [still,g]=sheet(W,H),live=[],r=dice(41)
 const c=night?{wall:['#120c15','#24172a','#35203a'],stone:'#4e3a52',stoneL:'#6c5270',case:'#3a221c',caseL:'#5c3626',dark:'#190f16',floor:'#2a1a22',tile:'#3b2530',lost:'#3f3540',lamp:'#ffc878',iron:'#8a6a4a'}
 :{wall:['#cdb7a6','#e4d2c2','#f2e6d6'],stone:'#b79f91',stoneL:'#e0cfc0',case:'#7e4a34',caseL:'#a8694a',dark:'#5b3428',floor:'#a98672',tile:'#c1a08b',lost:'#c9b9ac',lamp:'#ffe08c',iron:'#6b4a35'}
 const inks=['#b5483f','#3f7f8c','#c98a35','#5a7f4b','#7c5494','#c46b4a'],gates=['#ffb45e','#7fe0a0','#7fc4ff','#ff7ec8']
 sky(g,W,H,c.wall);const BAY=46,floor=62,bays=Math.ceil(W/BAY)+1,books=[],lamps=[]
 const mid=Math.floor(bays/2),near=W<300?1:2,doorAt=near===1?new Map([[mid-2,0],[mid-1,1],[mid,2],[mid+1,3]]):new Map([[mid-3,0],[mid-1,1],[mid+1,2],[mid+3,3]])
 const shift=Math.round((W-(near===1?4:7)*BAY)/2)-(near===1?mid-2:mid-3)*BAY
 for(let b=-2;b<bays+2;b++){const x=b*BAY+shift;if(x>W||x<-BAY)continue
  const gate=doorAt.get(b)
  if(gate===undefined){box(g,x+7,14,32,floor-14,c.case);box(g,x+7,12,32,2,c.caseL);box(g,x+7,14,1,floor-14,c.caseL)
   for(let s=0;s<4;s++){const y=16+s*12;box(g,x+9,y,28,10,c.dark);box(g,x+8,y+10,30,2,c.caseL);let k=x+9;while(k<x+35){const w=r()<.25?3:2,h=6+Math.floor(r()*3.5);if(r()<.09){k+=2;continue}books.push([k,y+10-h,Math.min(w,x+37-k),h,inks[Math.floor(r()*6)]]);k+=w}}
   if((b&1)===0){for(let y=20;y<floor;y+=4)box(g,x+26+(y-20)*.18,y,6,1,c.iron);for(let y=17;y<floor;y++){box(g,x+25+(y-20)*.18,y,1,1,c.iron);box(g,x+32+(y-20)*.18,y,1,1,c.iron)}}
  }else{const cx=x+23,on=told.lamps[gate],col=gates[gate];for(let i=-15;i<=15;i++){const h=Math.round(26+Math.sqrt(225-i*i)*.9);box(g,cx+i,floor-h,1,h,Math.abs(i)>11?((i*5+floor)%3?c.stone:c.stoneL):c.dark);if(Math.abs(i)<=11){const k=Math.round(22+Math.sqrt(Math.max(0,121-i*i))*.95);box(g,cx+i,floor-k,1,k,'#140d1a')}}
   box(g,cx-17,floor-3,34,3,c.stoneL);box(g,cx-2,floor-41,4,4,on?col:c.stone)
   live.push((g,t)=>{for(let k=0;k<(on?26:7);k++){const p=k*2.4+t*(on?.05:.012),q=(k*1.7+t*.02)%9,x=Math.round(cx+Math.cos(p)*q),y=Math.round(floor-17+Math.sin(p)*q*1.5);g.globalAlpha=on?.45+.5*(k%2):.35;box(g,x,y,on&&k%3===0?2:1,1,col)}g.globalAlpha=1})
  }
  box(g,x+1,8,5,floor-8,c.stone);box(g,x+1,8,1,floor-8,c.stoneL);box(g,x,6,7,3,c.stoneL);box(g,x-1,floor-3,9,3,c.stoneL)
  for(let i=0;i<23;i++){const h=Math.round(Math.sqrt(Math.max(0,1-(i/23)**2))*7);box(g,x+4+i,0,1,8-h,c.stone);box(g,x+BAY-i+3,0,1,8-h,c.stone)}
  lamps.push([x+3,17,gate])}
 box(g,0,floor,W,H-floor,c.floor);for(let y=floor;y<H;y+=3)for(let x=y%2*6;x<W;x+=12)box(g,x,y,6,1,c.tile)
 // Every closed investigation gives one book its colour back.
 mixed(books,8).forEach((b,i)=>{const back=i<told.books||i%11===0;box(g,b[0],b[1],b[2],b[3],back?b[4]:c.lost);box(g,b[0],b[1]+1,b[2],1,back?'#f2d9a0':c.dark)})
 const lit=told.lamps.filter(Boolean).length;live.push((g,t)=>lamps.forEach(([x,y],i)=>{const on=i%4<Math.max(1,lit),f=(t+i*5)%9<2?1:0;box(g,x-1,y,3,1,c.iron);box(g,x-1,y-4,3,4,on?c.lamp:c.lost);if(on){box(g,x,y-5-f,1,1,c.lamp);g.globalAlpha=night?.13:.2;disc(g,x,y-2,8+f,c.lamp);disc(g,x,y-2,5,c.lamp);g.globalAlpha=1}}))
 const pages=Array.from({length:5},(_,i)=>[r()*W,r()*40+10,i]);live.push((g,t)=>{for(const [x,y,i] of pages){const a=(x+t*.12*(1+i%3))%(W+10)-5,b=y+Math.sin(t*.04+i*2)*4,open=(t+i*4)%14<7;box(g,a,b,open?3:2,2,night?'#d9c6b4':'#fffaf0')}})
 return {still,live}
}

/* ---------- Designing the New Era ---------- */
function era({W,H,night,told}){
 const [still,g]=sheet(W,H),live=[],r=dice(23)
 const c=night?{sky:['#081221','#12263f','#294a68','#7a6a63'],far:'#1c3550',farL:'#28486a',hill:'#173043',hillL:'#224459',ground:'#14232f',edge:'#2c4a58',road:'#3b4c5a',dash:'#93a5af',wood:'#6a4a35',woodD:'#46301f',stone:'#6b7787',stoneD:'#48525f',brick:'#7d4437',brickD:'#552e27',glass:'#2f5876',glassD:'#1f3d55',roof:'#8b4a35',on:'#ffd486',led:'#7ce8c0',off:'#1c2c3a',water:'#1c4a68',shine:'#3f7fa0',cloud:'#2a4260',cloudS:'#1c3550',rope:'#a9b8c4',plot:'#3a4a46'}
 :{sky:['#8fbcd8','#b9d9e6','#e3eee6','#f8e6c4'],far:'#a9c4d2',farL:'#cadde4',hill:'#8db5a4',hillL:'#b0d0ae',ground:'#7d9a78',edge:'#a6c08c',road:'#b9b5a6',dash:'#f6f2e2',wood:'#b27d52',woodD:'#7d5434',stone:'#cfd3d2',stoneD:'#a0a9ae',brick:'#bd6a50',brickD:'#8f4a38',glass:'#7fb4d0',glassD:'#5590b3',roof:'#a9503a',on:'#ffe28a',led:'#2f9c79',off:'#64798a',water:'#6fb1cb',shine:'#d3eef2',cloud:'#fbfdfb',cloudS:'#cfe0e6',rope:'#6d7c86',plot:'#a9a273'}
 sky(g,W,H*.8,c.sky);if(night){stars(g,W,H,4,W/8);disc(g,W*.42,15,5,'#e8ecdf')}else disc(g,W*.42,17,6,'#fff1be')
 ridge(g,W,48,22,17,c.far,c.farL);ridge(g,W,57,12,90,c.hill,c.hillL);live.push(clouds(W,8,Math.ceil(W/80),c.cloud,c.cloudS,5))
 const base=60;box(g,0,base,W,H-base,c.ground);box(g,0,base,W,1,c.edge);box(g,0,base+4,W,5,c.road);for(let x=0;x<W;x+=9)box(g,x,base+6,4,1,c.dash)
 // As many districts as fit, around the one the learner is building now.
 const all=told.worlds,n=Math.min(15,Math.max(5,Math.floor(W/34))),front=Math.max(0,all.findLastIndex(f=>f>0)),from=Math.max(0,Math.min(15-n,front-Math.floor(n/2))),lot=W/n,wins=[],leds=[],stacks=[]
 const win=(x,y,w,h,on)=>{box(g,x,y,w,h,on?c.on:c.off);if(on)wins.push([x,y,w,h])}
 function gable(x,w,h,wall,dark,roof){box(g,x,base-h,w,h,wall);box(g,x+w-3,base-h,3,h,dark);for(let i=0;i<=Math.ceil(w/2);i++)box(g,x-1+i,base-h-1-i,w+2-i*2,1,i%3===2?dark:roof)}
 function build(i,x,w,f){
  const on=f===1,W1=Math.floor(w)
  if(i<4){ // A village of timber: two houses, then a mill and a workshop clock.
   gable(x,Math.floor(w*.45),8,c.wood,c.woodD,c.roof);win(x+3,base-6,2,3,on)
   if(f>.4){gable(x+Math.floor(w*.5),Math.floor(w*.45),11+i%2*3,c.wood,c.woodD,i%2?c.stoneD:c.roof);win(x+Math.floor(w*.5)+3,base-9,2,3,on);win(x+Math.floor(w*.5)+7,base-9,2,3,on)}
   if(f>.7&&i%2===0){const mx=x+W1-5,my=base-22;box(g,mx-2,my,5,22,c.stone);box(g,mx+1,my,2,22,c.stoneD);live.push((g,t)=>{for(let k=0;k<4;k++){const a=(on?t*.06:.4)+k*Math.PI/2;for(let q=1;q<9;q++)box(g,mx+Math.cos(a)*q,my+2+Math.sin(a)*q,1,1,q>3?c.dash:c.woodD)}})}
  }else if(i<8){ // A stone town: arcades, a hall and a clock tower.
   const h=14+i%3*3;box(g,x,base-h,W1-2,h,c.stone);box(g,x+W1-6,base-h,4,h,c.stoneD);box(g,x-1,base-h-2,W1,2,c.stoneD)
   for(let k=2;k<W1-6;k+=6){box(g,x+k,base-5,4,5,c.off);box(g,x+k+1,base-6,2,1,c.off);for(let y=base-h+3;y<base-8;y+=5)win(x+k+1,y,2,3,on||f>.6&&k%4===0)}
   if(f>.5){const q=x+Math.floor(w*.4);box(g,q,base-h-14,7,14,c.stone);box(g,q+5,base-h-14,2,14,c.stoneD);box(g,q+2,base-h-11,3,3,on?c.on:c.dash);for(let k=0;k<5;k++)box(g,q-1+k,base-h-15-k,9-k*2,1,c.roof)}
  }else if(i<11){ // Industry: brick halls with a saw roof and chimneys.
   const h=15+i%2*4;box(g,x,base-h,W1-2,h,c.brick);for(let y=base-h+2;y<base;y+=3)box(g,x,y,W1-2,1,c.brickD);for(let k=0;k<W1-6;k+=8)for(let q=0;q<5;q++)box(g,x+k+q,base-h-q,8-q,1,q===4?c.stoneD:c.glassD)
   for(let k=3;k<W1-6;k+=5)win(x+k,base-h+5,3,4,on||f>.5&&k%2===0);if(f>.4){box(g,x+W1-8,base-h-16,4,16,c.brick);box(g,x+W1-5,base-h-16,1,16,c.brickD);box(g,x+W1-9,base-h-17,6,2,c.stoneD);stacks.push([x+W1-7,base-h-18])}
  }else{ // The networked city: towers of glass and halls of machines with small green lights.
   const h=Math.round((30+i%4*5)*(.5+f*.5)),w1=Math.floor(w*.5);box(g,x,base-h,w1,h,c.glass);box(g,x+w1-3,base-h,3,h,c.glassD);for(let y=base-h+3;y<base-3;y+=4)for(let k=2;k<w1-4;k+=3)win(x+k,y,2,2,on||(y*3+k)%7<f*6)
   const q=x+w1+1,w2=W1-w1-4;box(g,q,base-13,w2,13,c.stoneD);box(g,q,base-14,w2,1,c.stone);for(let y=base-11;y<base-2;y+=3)for(let k=1;k<w2-1;k+=2)leds.push([q+k,y]);if(f>.6){box(g,x+Math.floor(w1/2),base-h-9,1,9,c.stone);if(on)leds.push([x+Math.floor(w1/2),base-h-10])}
  }
  // Scaffolding until the last level of the district is solved.
  if(!on){for(let y=base-4;y>base-24;y-=6)box(g,x-1,y,W1*.6,1,c.woodD);for(let k=0;k<W1*.6;k+=6)box(g,x-1+k,base-24,1,24,c.woodD)}
 }
 for(let k=0;k<n;k++){const i=from+k,x=Math.round(k*lot+3),f=all[i]||0
  if(f>0)build(i,x,lot-6,f);else{box(g,x+2,base-1,lot-10,1,c.plot);for(const q of [2,lot-9]){box(g,x+q,base-5,1,5,c.woodD);box(g,x+q+1,base-5,3,2,c.dash)}for(let q=0;q<3;q++)pine(g,x+6+q*(lot-14)/3,base-1,4+(i+q)%3*2,night?'#24463f':'#5f9470',night?'#1a352f':'#47775a')}
  if(all[i]===1&&all[i+1]>0&&k<n-1){const a=x+lot-5;box(g,a,base-15,1,15,c.woodD);box(g,a-2,base-14,5,1,c.woodD);for(let q=0;q<lot;q++)box(g,a+q,base-14+Math.round(Math.sin(q/lot*Math.PI)*3),1,1,c.rope)}}
 // The river. Its bridge stands when the third world is finished.
 const river=(3-from)*lot;if(river>4&&river<W-4){const x=Math.round(river-6);box(g,x,base,12,H-base,c.water);box(g,x-1,base,1,H-base,c.edge);box(g,x+12,base,1,H-base,c.edge);if(all[2]===1){box(g,x-3,base+3,18,6,c.stone);box(g,x-3,base+2,18,1,c.stoneD);box(g,x+2,base+9,8,3,c.water)}else{box(g,x-3,base+3,5,2,c.woodD);box(g,x+11,base+3,4,2,c.woodD)}live.push((g,t)=>{for(let k=0;k<4;k++)box(g,x+1+(k*5+Math.floor(t/5))%9,base+10+k%2,3,1,c.shine)})}
 for(let k=0;k<n;k++)if(all[from+k]===1){const x=Math.round((k+1)*lot-3);box(g,x,H-9,1,8,c.stoneD);box(g,x-1,H-10,3,1,c.stoneD);box(g,x-1,H-9,1,1,c.on);box(g,x+1,H-9,1,1,c.on);if(night){g.globalAlpha=.14;disc(g,x,H-6,6,c.on);g.globalAlpha=1}}
 live.push(twinkle(night?wins:[],c.off),smoke(stacks,night?'#4d6070':'#eef3f2'),(g,t)=>{for(const [x,y] of leds)box(g,x,y,1,1,(x*7+y*13+Math.floor(t/6))%5<3?c.led:c.off)})
 // Traffic follows progress: a cart on the first road, a tram when half of the districts work.
 const done=all.filter(f=>f===1).length;live.push((g,t)=>{if(!done)return;const x=(t*.5)%(W+60)-30;if(done<7){box(g,x,base+1,7,3,c.wood);box(g,x+7,base+2,4,2,c.woodD);box(g,x+1,base+4,2,2,c.off);box(g,x+5,base+4,2,2,c.off)}else for(let k=0;k<3;k++){box(g,x-k*12,base-1,11,6,k?c.glassD:c.roof);for(let q=1;q<10;q+=3)box(g,x-k*12+q,base+1,2,2,c.on);box(g,x-k*12+1,base+5,9,1,c.off)}})
 return {still,live}
}

/* ---------- The Fractured Timeline ---------- */
function rift({W,H,night,told}){
 const [still,g]=sheet(W,H),live=[],r=dice(2091)
 const c=night?{sky:['#05070f','#0d1230','#26174a','#5a2358'],haze:'#191a3d',far:'#171a3a',farW:'#4b4a86',near:['#10162b','#151c36','#1b1731'],edge:'#2f3a66',off:'#0a0e1c',road:'#0b0f1c',rail:'#3a4470',neon:['#4fd8e6','#ff5fb4','#a98bff','#ffc46b'],on:['#ffd694','#9fe9f0','#ffb3da'],wet:'#141c38',rain:'#5a6ea6'}
 :{sky:['#a9b8d2','#c9cfe0','#e6d8e2','#f3d9cf'],haze:'#c4c8dc',far:'#a7aecb',farW:'#dfe3f1',near:['#6d7597','#7b83a4','#848099'],edge:'#a5aecb',off:'#525a7c',road:'#5a6182',rail:'#8d96b8',neon:['#0f8fa3','#c2307f','#6d51c4','#b8741d'],on:['#fff0c4','#d9f7fa','#ffe0ef'],wet:'#7f88aa',rain:'#eef2fb'}
 sky(g,W,H*.85,c.sky);if(night)stars(g,W,H*.6,6,W/14);disc(g,W*.3,20,8,night?'#7a3f7c':'#fdf1e6');disc(g,W*.3,20,6,night?'#f0a9c4':'#fffaf2')
 // The crack in the sky, narrower with every repair.
 let cx=W*.56;for(let y=0;y<34-told.repairs*2;y++){cx+=(r()-.45)*3;const w=1+Math.floor((1-y/36)*(3-told.repairs*.25));box(g,cx-1,y,w+2,1,c.neon[2]);box(g,cx,y,w,1,night?'#fff3fb':'#ffffff')}
 for(let x=0;x<W;){const w=7+Math.round(r()*12),h=16+Math.round(r()*24);box(g,x,58-h,w,h,c.far);if(r()<.4)box(g,x+w/2,54-h,1,4,c.far);for(let y=60-h;y<56;y+=3)for(let k=1;k<w-1;k+=2)if(r()<.22)box(g,x+k,y,1,1,c.farW);x+=w-1}
 g.globalAlpha=.45;box(g,0,44,W,14,c.haze);g.globalAlpha=1
 const wins=[],signs=[],blocks=[];for(let x=-4,i=0;x<W;i++){const w=16+Math.round(r()*16),h=22+Math.round(r()*30);blocks.push([x,w,h,i]);x+=w+(r()<.3?5:1)}
 // Ten buildings start broken. Each chapter of the learner's work repairs one of them.
 const broken=new Map(mixed(blocks,5).slice(0,Math.min(10,Math.ceil(blocks.length*.8))).map((b,i,a)=>[b[3],i>=told.repairs*a.length/10]))
 const alarms=[];for(const [x,w,h,i] of blocks){const col=c.near[i%3],hurt=broken.get(i),top=60-h
  box(g,x,top,w,h,col);box(g,x,top,1,h,c.edge);box(g,x+w-3,top,3,h,c.off)
  if(hurt){for(let k=0;k<w;k++){const d=Math.round(3+4*Math.abs(Math.sin(k*.7+i))+r()*2);for(let y=0;y<d;y++)box(g,x+k,top+y,1,1,(y+k)%2&&y>d-2?col:c.sky[y+top<18?1:2])}box(g,x+3,top+4,1,7,c.rail);box(g,x+w-6,top+3,1,8,c.rail);alarms.push([x+3,top+3])}
  else{box(g,x+2,top-3,5,3,col);box(g,x+w-7,top-7,1,7,c.edge);alarms.push([x+w-7,top-8,1]);if(i%2){const s=c.neon[i%4],q=x+w-5,l=12+i%3*4;box(g,q-1,top+5,5,l,c.off);signs.push([q,top+6,l-2,s,i])}else if(w>20)signs.push([x+3,top+3,0,c.neon[i%4],i,w-9])}
  for(let y=top+(hurt?13:6);y<56;y+=4)for(let k=3;k<w-(i%2&&!hurt?8:4);k+=3)wins.push([x+k,y,2,2,hurt])}
 // Every solved level brings a signal back. A repaired building fills with light.
 const row=mixed(wins,3);let left=told.lights;const lit=[];row.forEach((w,i)=>{const on=!w[4]&&i%3===0&&told.repairs||left>0&&(left--,true)||i%23===0;box(g,w[0],w[1],2,2,on?c.on[(w[0]+w[1])%3]:c.off);if(on)lit.push(w)})
 box(g,0,60,W,12,c.road);box(g,0,59,W,1,c.rail);for(let x=6;x<W;x+=26)box(g,x,60,2,12,c.rail);box(g,0,64,W,1,c.rail)
 for(let k=0;k<W/5;k++)box(g,r()*W,66+r()*6,3+r()*8,1,c.wet)
 live.push((g,t)=>{for(const [x,y,l,s,i,w] of signs){const dim=(t+i*31)%90<3;g.globalAlpha=dim?.45:1;if(w){box(g,x,y,w,1,s);box(g,x,y+2,w*(.3+(i%4)*.15),1,s)}else for(let k=0;k<l;k+=4){box(g,x,y+k,3,1,s);box(g,x+(k*3+i)%3,y+k+1,1,2,s)}g.globalAlpha=night?.12:.08;box(g,x-2,y-2,(w||3)+4,(l||3)+4,s);box(g,x-1,67,(w||3)+2,4,s);g.globalAlpha=1}})
 live.push(twinkle(lit,c.off),(g,t)=>{for(const [x,y,ok] of alarms)if((t+x)%(ok?30:24)<(ok?14:9))box(g,x,y,1,1,ok?c.neon[0]:c.neon[3])})
 // The road above the rain: calm traffic, more of it as the city recovers.
 const cars=Array.from({length:3+told.repairs},(_,i)=>[r()*W,i%2,.5+r()*.6]);live.push((g,t)=>{for(const [x,d,v] of cars){const p=((x+(d?-1:1)*t*v)%(W+20)+W+20)%(W+20)-10;box(g,p,d?62:66,5,1,d?'#ff7a8d':'#fff1c9');g.globalAlpha=.35;box(g,d?p+5:p-6,d?62:66,6,1,d?'#ff7a8d':'#fff1c9');g.globalAlpha=1}})
 const drops=Array.from({length:Math.round(W/5)},()=>[r()*W,r()*H,2+r()*2]);live.push((g,t)=>{g.globalAlpha=.4;for(const [x,y,v] of drops)box(g,(x+W-(t*v*.4)%W)%W,(y+t*v*1.6)%H,1,3,c.rain);g.globalAlpha=1})
 return {still,live}
}
export const paint=(realm,options)=>({kingdom,archive:library,era,rift}[realm]||kingdom)(options)
