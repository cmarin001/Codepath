// The living horizon: draws one realm at a time in real pixels and lets it breathe about ten times a second.
// The page decides which realm; scenery-state.js decides what the learner has restored; scenery-art.js draws it.
import {facts,caption} from './scenery-state.js'
import {paint} from './scenery-art.js'
const ROWS=72,STEP=100,bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
export function open(host,read){
 const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)')
 const canvas=Object.assign(document.createElement('canvas'),{className:'cp-scene'}),g=canvas.getContext('2d'),note=document.createElement('p')
 note.className='cp-note';note.setAttribute('translate','no')
 if(!g){host.dataset.still='yes';return {show(){},refresh(){}}}
 host.append(canvas);host.insertAdjacentElement('afterend',note)
 let realm='',scene=null,made='',old=null,fade=1,tick=0,timer=0,seen=true
 const night=()=>root.dataset.theme==='dark',moving=()=>root.dataset.scenery!=='still'&&!calm.matches
 function build(force){
  const width=Math.max(110,Math.ceil(host.clientWidth/(innerWidth<=960?2:3))),all=facts(read),told=all[realm],key=[realm,width,night(),JSON.stringify(told)].join()
  const words=caption(realm,all,preferences.values.language==='es');if(note.textContent!==words)note.textContent=words
  if(key===made&&!force)return
  // The old picture dissolves into the new one: a new realm, or something the learner has just restored.
  if(made&&moving()){old=Object.assign(document.createElement('canvas'),{width:canvas.width,height:ROWS});old.getContext('2d').drawImage(canvas,0,0);fade=0}
  made=key;canvas.width=width;canvas.height=ROWS;scene=paint(realm,{W:width,H:ROWS,night:night(),told});draw()
 }
 function draw(){
  g.drawImage(scene.still,0,0);for(const act of scene.live)act(g,moving()?tick:0)
  if(old&&fade<1){for(let y=0;y<ROWS;y++)for(let x=0;x<canvas.width;x++)if(bayer[(y&3)*4+(x&3)]/16>=fade){let n=1;while(x+n<canvas.width&&bayer[(y&3)*4+((x+n)&3)]/16>=fade)n++;if(x+n<=old.width)g.drawImage(old,x,y,n,1,x,y,n,1);x+=n}}
  else old=null
 }
 // The clock stops when the tab is hidden, when the scene is scrolled away and when the learner wants it still.
 function beat(){
  const run=scene&&seen&&!document.hidden&&moving()
  if(run&&!timer)timer=setInterval(()=>{tick++;if(fade<1)fade=Math.min(1,fade+.11);draw()},STEP)
  if(!run&&timer){clearInterval(timer);timer=0;fade=1;draw()}
 }
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;beat()}).observe(host)
 new ResizeObserver(()=>{if(realm){build();beat()}}).observe(host)
 new MutationObserver(()=>{if(realm){build();fade=moving()?fade:1;draw();beat()}}).observe(root,{attributes:true,attributeFilter:['data-theme','data-scenery','lang']})
 calm.addEventListener('change',()=>{if(scene)draw();beat()});document.addEventListener('visibilitychange',beat)
 // The page answers the tap first. The landscape is painted right after.
 return {show(next){realm=next;requestAnimationFrame(()=>setTimeout(()=>{build();beat()}))},refresh(){if(realm)build()}}
}
// A gate: the realm seen through its own kind of arch. Each arch is cut in the same pixels as the picture.
const arches={
 detective:{stone:['#a88b7c','#6d5147'],top:i=>Math.abs(i)**1.7*30},
 kingdom:{stone:['#cfc5a8','#8f8669'],top:i=>8+26*(1-Math.sqrt(1-i*i)),crown:x=>x%10<6},
 era:{stone:['#c08a4e','#7d5434'],top:i=>Math.abs(i)>.86?14:Math.abs(i)>.7?7:0},
 rift:{stone:['#8f7be0','#3a4470'],top:i=>Math.abs(i+.15)*22+(Math.round(i*14)&1?3:0)+(i>.3?5:0)}
}
export function gate(canvas,kind,realm,read){
 const W=132,H=78,g=canvas.getContext('2d'),a=arches[kind];canvas.width=W;canvas.height=H;if(!g)return
 // The library is cut from a wider hall, so shelves stand between its doors.
 const hall=realm==='archive'?322:W
 g.drawImage(paint(realm,{W:hall,H:72,night:document.documentElement.dataset.theme==='dark'||realm==='rift',told:facts(read)[realm]}).still,(W-hall)/2,6)
 for(let x=0;x<W;x++){
  const edge=Math.min(x,W-1-x),i=Math.max(-1,Math.min(1,(x-W/2+.5)/(W/2-5))),y=edge<5?H:Math.round(a.top(i)+4)
  g.clearRect(x,0,1,Math.min(y,edge<5?0:y));g.fillStyle=a.stone[0]
  if(edge<5){const from=Math.round(a.top(1)+2);g.clearRect(x,0,1,from);g.fillRect(x,from,1,H-from);g.fillStyle=a.stone[1];if(edge===4)g.fillRect(x,from,1,H);for(let q=from+5;q<H;q+=8)g.fillRect(x,q+(x&1),1,1)}
  else{g.fillRect(x,Math.max(0,y-4),1,4);g.fillStyle=a.stone[1];g.fillRect(x,y,1,1);if(x%9===0)g.fillRect(x,Math.max(0,y-4),1,4);if(a.crown?.(x)){g.fillStyle=a.stone[0];g.fillRect(x,Math.max(0,y-7),1,3)}}
 }
}
