// Draws a world on the page and moves the companion over it. It only reads the simulation.
const art={
 f:'<ellipse cx="20" cy="29" rx="13" ry="4" fill="#0004"/><path d="M7 21h26q-1 11-13 11T7 21z" fill="#d8643c"/><ellipse cx="20" cy="21" rx="13" ry="4" fill="#7d3a22"/><circle cx="15" cy="19" r="4" fill="#f3c66a"/><circle cx="22" cy="18" r="5" fill="#eab04c"/><circle cx="27" cy="20" r="3" fill="#f3c66a"/>',
 k:'<circle cx="14" cy="20" r="6" fill="none" stroke="#ffd75e" stroke-width="4"/><path d="M20 20h13M28 20v6M33 20v5" stroke="#ffd75e" stroke-width="4"/>',
 p:'<rect x="8" y="12" width="24" height="19" rx="2" fill="#b98552"/><path d="M20 12v19M8 19h24" stroke="#e8d3a8" stroke-width="3"/>',
 H:'<path d="M20 5l16 13H4z" fill="#b5483a"/><rect x="8" y="18" width="24" height="17" fill="#ecd9b4"/><rect x="16" y="24" width="8" height="11" fill="#7a5038"/>',
 W:'<ellipse cx="20" cy="29" rx="16" ry="7" fill="#8b98a5"/><ellipse cx="20" cy="27" rx="13" ry="5" fill="#59b9e6"/><path d="M20 27V12" stroke="#aeb9c4" stroke-width="5"/><path class="spray" d="M20 11q-8-6-9 9M20 11q8-6 9 9M20 11v-6" fill="none" stroke="#b9ecff" stroke-width="3" stroke-linecap="round"/>',
 '~':'<path d="M5 22q2-9 13-8 5-4 11 0 8 3 5 10-4 7-15 6Q5 30 5 22z" fill="#4aa3d8"/><path d="M11 21q4-3 8 0M21 25q4-3 7 0" stroke="#c5ecff" stroke-width="2" fill="none"/>',
 D:'<rect x="7" y="3" width="26" height="34" rx="3" fill="#6d4329"/><path d="M12 6v28M20 6v28M28 6v28" stroke="#8b5a39" stroke-width="3"/><circle cx="28" cy="21" r="3" fill="#ffd75e"/>',
 G:'<path d="M5 6h30M5 34h30M8 4v32M15 4v32M22 4v32M29 4v32" stroke="#a9b6c0" stroke-width="3"/>',
 T:'<path d="M5 6h30M5 34h30M8 4v32M32 4v32" stroke="#c9a05a" stroke-width="3"/><circle cx="20" cy="20" r="9" fill="#f3ead2" stroke="#7a5a33" stroke-width="2"/><path d="M20 20v-6M20 20l4 3" stroke="#40301c" stroke-width="2"/>',
 B:'<path d="M6 38q3-6 3-26 11-7 22 0 0 20 3 26z" fill="#6d4a33"/><ellipse cx="20" cy="11" rx="11" ry="4" fill="#c79a68"/><path d="M14 36V28a6 6 0 0 1 12 0v8z" fill="#ffc56e" stroke="#a87849" stroke-width="2"/>',
 y:'<circle cx="20" cy="21" r="11" fill="#c9434f"/><path d="M10 18q10-8 20 2M10 25q11 6 20-3M16 11q-4 10 3 21M25 11q5 9-1 20" fill="none" stroke="#f0909a" stroke-width="2"/><path d="M27 30q6 3 10 0" fill="none" stroke="#c9434f" stroke-width="2"/>',
 '=':'<rect x="0" y="6" width="40" height="28" fill="#3d86b3"/><rect x="0" y="9" width="40" height="22" fill="#a9794c"/><path d="M6 9v22M14 9v22M22 9v22M30 9v22M38 9v22" stroke="#7a5230" stroke-width="2"/>',
 '%':'<g fill="#9aa2a8" stroke="#6b7379"><rect x="3" y="4" width="15" height="13" rx="4"/><rect x="21" y="3" width="16" height="15" rx="4"/><rect x="4" y="21" width="17" height="15" rx="4"/><rect x="24" y="22" width="13" height="13" rx="4"/></g>',
 '#':['<circle cx="13" cy="24" r="11" class="b1"/><circle cx="27" cy="25" r="11" class="b1"/><circle cx="20" cy="15" r="11" class="b2"/><circle cx="16" cy="12" r="2" class="b3"/><circle cx="27" cy="22" r="2" class="b3"/>','<path d="M20 2l13 18H7z" class="b2"/><path d="M20 12l16 20H4z" class="b1"/><rect x="17" y="31" width="6" height="7" fill="#6b4a30"/>','<path d="M4 33l7-20 12-7 11 11 3 16z" class="b1"/><path d="M11 13l12-7 11 11-14 3z" class="b2"/>',
  '<path d="M0 40V9l6-9h28l6 9v31z" class="b1"/><path d="M5 0l4 15 4-15zM17 0l5 22 5-22zM30 0l3 11 3-11z" class="b2"/><path d="M9 40l4-13 5 13zM25 40l3-9 4 9z" class="b3"/>',
  '<path d="M3 40V12h6V6h6v6h10V6h6v6h6v28z" class="b1"/><path d="M3 21h34M3 30h34M14 12v9M26 12v9M9 21v9M20 21v9M31 21v9M14 30v10M26 30v10" stroke="var(--g2)" stroke-width="2"/><path d="M20 6V0l8 3-8 3z" class="b3"/>',
  '<rect x="2" y="1" width="36" height="38" rx="2" class="b1"/><path d="M5 4h30v14H5zM5 21h30v15H5z" fill="#0004"/><path d="M7 18V7h4v11zM18 18V6h3v12zM27 18V8h5v10zM12 36V25h4v11zM24 36V24h3v12z" class="b2"/><path d="M12 18V9h5v9zM22 18V8h4v10zM7 36V26h4v10zM17 36V24h6v12zM28 36V27h5v9z" class="b3"/>',
  // A market stall, a fortress wall with a shield, a temple column.
  '<rect x="4" y="20" width="32" height="18" rx="2" class="b1"/><path d="M2 6h36v9a4.5 4.5 0 0 1-9 0 4.5 4.5 0 0 1-9 0 4.5 4.5 0 0 1-9 0 4.5 4.5 0 0 1-9 0z" class="b2"/><path d="M11 6h9v9a4.5 4.5 0 0 1-9 0zM29 6h9v9a4.5 4.5 0 0 1-9 0z" class="b3"/><circle cx="13" cy="26" r="4" class="b3"/><circle cx="21" cy="27" r="4" class="b2"/><circle cx="29" cy="26" r="4" class="b3"/>',
  '<path d="M1 40V5h8v6h7V5h8v6h7V5h8v35z" class="b1"/><path d="M1 18h38M1 29h38" stroke="var(--g2)" stroke-width="2"/><path d="M20 15l9 3v7q0 8-9 12-9-4-9-12v-7z" class="b2"/><path d="M20 19v14M14 25h12" stroke="var(--g3)" stroke-width="3"/>',
  '<path d="M4 4h32v6H4zM4 32h32v6H4z" class="b2"/><path d="M8 10h24v22H8z" class="b1"/><path d="M13 10v22M20 10v22M27 10v22" stroke="var(--g2)" stroke-width="2"/><circle cx="20" cy="7" r="2" class="b3"/>',
  // A carved labyrinth stone and a house of the city.
  '<rect x="2" y="2" width="36" height="36" rx="3" class="b1"/><path d="M7 33V7h26v26H13V13h14v14h-8v-7" fill="none" stroke="var(--g3)" stroke-width="3"/>',
  '<path d="M4 38V15L20 3l16 12v23z" class="b1"/><path d="M1 17L20 2l19 15-3 3L20 8 4 20z" class="b2"/><path d="M9 22h7v7H9zM24 22h7v7h-7z" class="b3"/><rect x="17" y="29" width="6" height="9" class="b2"/>',
  // Two gears that turn together, and a pillar with a crown.
  '<rect x="1" y="1" width="38" height="38" rx="4" class="b2"/><circle cx="14" cy="15" r="8" fill="none" stroke="var(--g1)" stroke-width="5" stroke-dasharray="4 2.3"/><circle cx="14" cy="15" r="6" class="b1"/><circle cx="14" cy="15" r="2" class="b3"/><circle cx="27" cy="27" r="7" fill="none" stroke="var(--g3)" stroke-width="4" stroke-dasharray="3.5 2"/><circle cx="27" cy="27" r="5" class="b3"/><circle cx="27" cy="27" r="2" class="b2"/>',
  '<path d="M4 33h32v6H4zM7 14h26v5H7z" class="b2"/><path d="M10 19h20v14H10z" class="b1"/><path d="M16 19v14M24 19v14" stroke="var(--g2)" stroke-width="2"/><path d="M10 13L8 3l7 5 5-7 5 7 7-5-2 10z" class="b3"/>']
}
const sign=n=>'<path d="M18 22h4v16h-4z" fill="#7a5033"/><rect x="4" y="5" width="32" height="20" rx="4" fill="#fff3d3" stroke="#7a5033" stroke-width="3"/><text x="20" y="21" font-size="16" font-weight="800" text-anchor="middle" fill="#3a2716">'+(+n)+'</text>'
// A board with several numbers, in rows of three.
const wall=a=>{const rows=[];for(let i=0;i<a.length;i+=3)rows.push(a.slice(i,i+3));const h=Math.min(11,28/Math.max(1,rows.length));return '<path d="M8 30h3v9H8zM29 30h3v9h-3z" fill="#7a5033"/><rect x="2" y="2" width="36" height="31" rx="3" fill="#fff3d3" stroke="#7a5033" stroke-width="2"/>'+rows.map((r,i)=>'<text x="20" y="'+(17.5+(i-(rows.length-1)/2)*h+3.5)+'" font-size="'+Math.min(11,h)+'" font-weight="800" text-anchor="middle" fill="#3a2716">'+r.map(Number).join(' ')+'</text>').join('')}
// The guard is an owl. His lamp turns green when he has heard the right number.
const guard=done=>'<ellipse cx="20" cy="36" rx="12" ry="3" fill="#0004"/><path d="M9 12L8 3l8 4h8l8-4-1 9v14a11 10 0 0 1-22 0z" fill="#8a6a4a"/><ellipse cx="20" cy="27" rx="7" ry="8" fill="#e6d2ac"/><circle cx="15" cy="14" r="5" fill="#fff"/><circle cx="25" cy="14" r="5" fill="#fff"/><circle cx="15" cy="14" r="2.4" fill="#22190f"/><circle cx="25" cy="14" r="2.4" fill="#22190f"/><path d="M18 18h4l-2 4z" fill="#e8a13a"/><circle cx="33" cy="31" r="4" fill="'+(done?'#6fd39b':'#e4604e')+'"/>'
const lever=(c,done)=>'<rect x="9" y="27" width="22" height="8" rx="3" fill="#6f7780"/><path d="M20 28L'+(done?'30 11':'10 11')+'" stroke="#c9d1d8" stroke-width="4"/><circle cx="'+(done?30:10)+'" cy="10" r="5" fill="'+(done?'#6fd39b':'#e4604e')+'"/><text x="20" y="35" font-size="9" font-weight="800" text-anchor="middle" fill="#fff">'+c.toUpperCase()+'</text>'
const mouse='<path d="M29 28q8 1 8-7" fill="none" stroke="#e79a98" stroke-width="2"/><ellipse cx="21" cy="26" rx="10" ry="7" fill="#9a8271"/><circle cx="11" cy="17" r="4" fill="#e79a98"/><circle cx="18" cy="15" r="4" fill="#e79a98"/><ellipse cx="13" cy="23" rx="7" ry="6" fill="#ab9382"/><circle cx="11" cy="22" r="1.6" fill="#1a1210"/>',prints='<g fill="#8fd8ee"><circle cx="14" cy="27" r="3"/><circle cx="25" cy="19" r="3"/><circle cx="15" cy="12" r="3"/></g>'
const names={B:'burrow|madriguera',y:'ball of yarn|bola de lana',f:'food|comida',k:'key|llave',p:'parcel|paquete',H:'house|casa',W:'fountain|fuente','~':'puddle|charco',D:'closed door|puerta cerrada',G:'gate|reja',T:'timed gate|reja con reloj','=':'bridge|puente','%':'stone road|camino de piedra',a:'lever A|palanca A',b:'lever B|palanca B',c:'lever C|palanca C',Q:'guard|guardia'}
const looks=[['up','arriba'],['right','la derecha'],['down','abajo'],['left','la izquierda']]
const poses={moveForward:'walk',jump:'jump',eat:'bat',drink:'crouch',pickUp:'crouch',drop:'crouch',openDoor:'beg',pull:'bat',say:'beg',rest:'sleep',win:'win',sad:'sad',turnLeft:'idle',turnRight:'idle',idle:'idle'}

export function board(box,{who,es,theme=0,small=false}){
 let shown='',alive=true,friend=null
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 box.className='qsBoard'+(small?' small':'');box.innerHTML='<div class="qsGrid" role="img"></div>'
 const grid=box.querySelector('.qsGrid')
 // One animal on the board. In the later worlds there are two.
 function animal(who,cls=''){
 let pet=null,frame=0,last=0,turn=0,want=0,size=0
 box.insertAdjacentHTML('beforeend','<div class="qsPet '+cls+'"><i class="qsNose" aria-hidden="true"></i><img src="pet-'+who+'.webp" alt=""></div>')
 const mover=box.lastElementChild
 // The 3D animal arrives later. Until then, and without WebGL, the painted portrait takes its place.
 if(!small)import('./pal3d.js').then(m=>m.animal(who)).then(p=>{
  if(!alive)return p.dispose()
  pet=p;pet.dress({});mover.querySelector('img').remove();mover.append(pet.canvas);pet.play('idle');fit(true);if(still){pet.still('idle');pet.turn.rotation.y=want;pet.draw(0)}else tick(last=performance.now())
 }).catch(()=>{})
 function tick(now){if(!alive)return;const dt=Math.min(.05,(now-last)/1000);last=now;turn+=(want-turn)*Math.min(1,dt*12);pet.turn.rotation.y=turn;pet.draw(dt);frame=requestAnimationFrame(tick)}
 function fit(force){const s=grid.firstElementChild?.getBoundingClientRect().width||40;if(pet&&(force||Math.abs(s-size)>1)){size=s;pet.size(s*1.15,2,1.9,.3)}}
 const watch=new ResizeObserver(()=>fit());watch.observe(grid)
 return {
  move(s,pose,ms,cols){
   mover.style.setProperty('--cols',cols)
   mover.style.transitionDuration=(still?0:ms)+'ms';mover.style.transform='translate('+s.x*100+'%,'+s.y*100+'%)'
   // The short way round, so a left turn never spins to the right.
   const target=[Math.PI,Math.PI/2,0,-Math.PI/2][s.d];want+=Math.atan2(Math.sin(target-want),Math.cos(target-want))
   mover.style.setProperty('--turn',s.d*90+'deg');mover.dataset.pose=pose
   mover.classList.toggle('hop',pose==='jump'&&ms>0&&!still)
   if(pet){if(still){pet.still(poses[pose]||'idle',pose==='jump'?.3:.05);pet.turn.rotation.y=want;pet.draw(0)}else pet.play(poses[pose]||'idle',pose==='moveForward'?Math.min(3,900/Math.max(200,ms)):1)}
  },
  stop(){cancelAnimationFrame(frame);watch.disconnect();pet?.dispose()}
 }
 }
 const hero=animal(who)
 const api={
  draw(w,{pose='idle',who:acts='',ms=0,mark=null,spots=[]}={}){
   const s=w.state,key=JSON.stringify([s.rows,s.pulled,w.open('G'),w.open('T'),mark,spots,s.said,s.mouse,s.trail])
   if(key!==shown){
    shown=key;grid.style.setProperty('--cols',s.rows[0].length);if(!small)box.style.maxWidth=s.rows[0].length*84+'px'
    grid.innerHTML=s.rows.flatMap((r,y)=>r.map((c,x)=>{
     const road=c!=='#',open=c==='G'||c==='T'?w.open(c):false,done='abc'.includes(c)&&s.pulled.includes(c),spot=spots.findIndex(p=>p[0]===x&&p[1]===y)
     return '<div class="'+(road?'road':'wall')+(open?' open':'')+(mark&&mark[0]===x&&mark[1]===y?' mark':'')+'">'+(c==='.'?'':'<svg viewBox="0 0 40 40" aria-hidden="true">'+('abc'.includes(c)?lever(c,done):c==='#'?art['#'][theme%art['#'].length]:c==='n'?sign(s.signs[x+','+y]):c==='m'?wall(s.signs[x+','+y]):c==='Q'?guard(s.told.includes(';'+x+','+y+';')):art[c])+'</svg>')+(s.mouse&&(s.mouse.x===x&&s.mouse.y===y&&(!s.mouse.home||s.met)||s.trail.includes(';'+x+','+y+';')&&road)?'<svg class="qsOver" viewBox="0 0 40 40" aria-hidden="true">'+(s.mouse.x===x&&s.mouse.y===y?mouse:prints)+'</svg>':'')+(spot>=0?'<b>'+'ABC'[spot]+'</b>':'')+'</div>'
    })).join('')
    const things=[...s.rows.flat().filter(c=>names[c]).map(c=>names[c].split('|')[es?1:0]),...Object.entries(s.signs).map(([k,v])=>(Array.isArray(v)?es?'tablero con ':'board with ':es?'letrero con ':'sign with ')+v+(es?' en columna ':' at column ')+k.replace(',',es?' fila ':' row '))]
    grid.setAttribute('aria-label',(es?'Mapa. ':'Map. ')+[...new Set(things)].join(', '))
   }
   const cols=s.rows[0].length,both=pose==='win'||pose==='sad'
   if(s.friend)friend??=animal(who==='mango'?'limon':'mango','friend')
   hero.move(s,both||!acts?pose:'idle',ms,cols);friend?.move(s.friend,both||acts?pose:'idle',ms,cols)
  },
  where(w){const at=s=>es?`columna ${s.x}, fila ${s.y}, mirando hacia ${looks[s.d][1]}`:`column ${s.x}, row ${s.y}, facing ${looks[s.d][0]}`,s=w.state,t=s.friend?'cat: '+at(s)+' · friend: '+at(s.friend):at(s);return s.friend?t:t[0].toUpperCase()+t.slice(1)},
  stop(){alive=false;hero.stop();friend?.stop()}
 }
 return api
}
