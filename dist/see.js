// The player of the visual lessons. It joins a lesson, the playhead and the page. Lessons never touch the page, and this file knows no subject.
import {phases,rates,playhead,clean,finish} from './see-core.js'
import {emblem} from './see-kit.js'
import {esc} from './see-draw.js'
const NS='http://www.w3.org/2000/svg'
let x,l,r,p,model,inputs,timer,phase,scene,cleanup=[],build=0,held=false,zoom=1,pan=[0,0],picked=null,tries=0
const T=(en,es)=>preferences.values.language==='es'?es:en,t=s=>journey.tr(s),e=s=>esc(t(s))
const $=s=>x.root.querySelector(s),calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const rich=s=>e(s).replace(/`([^`]+)`/g,'<code>$1</code>'),paras=list=>list.map(s=>'<p>'+rich(s)+'</p>').join('')
const hero=()=>ranked.player().hero??5
// A long lesson has eight fixed parts and one model. A lesson made of scenes has one small model per scene, and a question at the end.
const P=()=>l.scenes?[...l.scenes.map((s,i)=>['s'+i,s.name]),['check','Check|Comprueba']]:phases
const cur=()=>l.scenes&&phase[0]==='s'?l.scenes[+phase.slice(1)]:null
const K=()=>l.scenes?(cur()||l.scenes.at(-1)).kit:l

export function leave(){clearTimeout(timer);for(const f of cleanup)f();cleanup=[];if(p)p.playing=false;build++}
export function show(context){
 leave();x=context;l=x.lesson;r=x.record;p=playhead();picked=null;tries=0;scene=null;zoom=1;pan=[0,0]
 phase=r.passed&&(r.due<=Date.now()||r.weak)?'recall':r.at||'context';if(l.scenes&&phase!=='recall'&&!P().some(a=>a[0]===phase))phase='s0'
 x.root.innerHTML='<section id="sv"><header class="svHeader"><nav class="jyTop svTop" aria-label="'+T('Lesson','Lección')+'"><button class="outline" data-do="map">← '+T('Roadmap','Mapa')+'</button><span class="svTruth sv-'+(l.truth||'model')+'">'+icon(l.truth==='real'?'code':'plan',16)+(l.truth==='real'?T('Really runs','Se ejecuta de verdad'):T('Model','Modelo'))+'</span><span>'+x.info.mins+' min</span></nav>'+
 '<h1>'+e(x.info.title)+'</h1></header><ol class="svRail" aria-label="'+T('Parts of the lesson','Partes de la lección')+'"></ol>'+
 '<div class="svPage"><div class="svLeft" translate="no"><figure class="svStage"><div class="svUp"><dl class="svFacts"></dl><p class="svHand" hidden></p></div><div class="svView"><svg class="svBoard" tabindex="0" role="group" preserveAspectRatio="xMidYMid meet"><g data-z="0"></g><g data-z="1"></g><g data-z="2"></g></svg><div class="svTip" role="status" hidden></div></div>'+
 '<div class="svDock"><figcaption class="svSay"><span class="svBuddy" aria-hidden="true">'+saga.portrait(hero())+'</span><span class="svWords"></span></figcaption><section class="svCode"></section></div>'+
 '<div class="svPlay"><button class="outline" data-do="restart" aria-label="'+T('Restart','Reiniciar')+'">↺</button><button class="outline" data-do="back">← <span>'+T('Back','Atrás')+'</span></button><button class="primary" data-do="play"></button><button class="outline" data-do="next"><span>'+T('Step','Paso')+'</span> →</button><label><span class="svHide">'+T('Speed','Velocidad')+'</span><select data-rate>'+rates.map(v=>'<option value="'+v+'">'+v+'×</option>').join('')+'</select></label><input type="range" class="svScrub" min="0" aria-label="'+T('Timeline','Línea de tiempo')+'"><output></output><div class="svZoom"><button data-do="out" aria-label="'+T('Zoom out','Alejar')+'">−</button><button data-do="fit" aria-label="1:1 '+T('Fit the drawing','Ajustar el dibujo')+'">1:1</button><button data-do="in" aria-label="'+T('Zoom in','Acercar')+'">+</button><button data-do="full" aria-label="'+T('Full screen','Pantalla completa')+'">'+icon('target',16)+'</button></div></div>'+
 '</figure>'+
 '<p class="svNote"></p><details class="svAll"><summary>'+T('Read every step as text','Leer todos los pasos como texto')+'</summary><ol></ol></details></div>'+
 '<article class="svCard" tabindex="-1"></article></div></section>'
 $('[data-rate]').value='1'
 const root=$('#sv');root.onclick=click;root.onkeydown=keys;root.onchange=change
 $('.svScrub').oninput=ev=>{jump(+ev.target.value)}
 root.onsubmit=ev=>ev.preventDefault()
 drag($('.svBoard'))
 // Nothing moves while nobody can see it.
 let away=false;held=false;const wake=()=>{const was=held;held=document.hidden||away;if(was!==held)held?freeze():beat()}
 const eye=new IntersectionObserver(([s])=>{away=!s.isIntersecting;wake()});eye.observe($('.svStage'))
 document.addEventListener('visibilitychange',wake);const size=matchMedia('(max-width:700px)'),turn=()=>{scene=null;measure();paint(false)};size.addEventListener('change',turn)
 cleanup.push(()=>eye.disconnect(),()=>document.removeEventListener('visibilitychange',wake),()=>size.removeEventListener('change',turn))
 enter(phase)
}

// ---------- the drawing
const narrow=()=>matchMedia('(max-width:700px)').matches
const hands=()=>!!K().hands&&(!!cur()||phase==='explore'||phase==='challenge'&&l.steps.challenge.kind==='goals')
const draw=i=>K().draw(model.frames[i],{narrow:narrow(),t,prev:model.frames[i-1],hands:hands()})
let frameH=0
// The board keeps one height for the whole run, so nothing jumps while it plays.
function measure(){frameH=model?.frames?Math.max(...model.frames.map((_,i)=>draw(i).h)):200}
const moving=()=>[...$('.svBoard')?.getAnimations({subtree:true})||[]]
const freeze=()=>{clearTimeout(timer);for(const a of moving())a.pause()}
const endless=a=>a.effect?.getComputedTiming().iterations===Infinity
const settle=()=>{for(const a of moving())if(!endless(a))try{a.finish()}catch{a.cancel()}}
// Attributes change in place, so colours, heights and wires glide instead of jumping.
function morph(old,now){
 if(old.nodeType!==now.nodeType||old.nodeName!==now.nodeName||old.childNodes.length!==now.childNodes.length)return old.replaceWith(now)
 if(old.nodeType===3){if(old.data!==now.data)old.data=now.data;return}
 for(const {name} of [...old.attributes])if(!now.hasAttribute(name)&&name!=='style')old.removeAttribute(name)
 for(const {name,value} of now.attributes)if(old.getAttribute(name)!==value)old.setAttribute(name,value)
 const next=[...now.childNodes];[...old.childNodes].forEach((c,i)=>morph(c,next[i]))
}
const group=svg=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','svIn');g.innerHTML=svg;return g}
// A move is a jump: up, along, down, and a small landing. The shadow stays on the table.
function leap(g,high,ms,drop=false){
 const body=g.firstChild,land=.78,flat='translateY(0) scale(1,1)'
 body.animate([{transform:drop?'translateY('+-high+'px) scale(.9,1.080)':flat,opacity:drop?0:1,easing:drop?'cubic-bezier(.5,0,.9,.6)':'cubic-bezier(.2,.8,.4,1)'},...(drop?[]:[{transform:'translateY('+-high+'px) scale(1.030,1.030)',offset:land*.5,easing:'cubic-bezier(.6,0,.8,.4)'}]),{transform:flat,opacity:1,offset:land,easing:'ease-out'},{transform:'translateY(0) scale(1.060,.92)',offset:land+.08,easing:'ease-out'},{transform:flat}],{duration:ms})
 for(const s of g.querySelectorAll('.svShade'))s.animate([{transform:'translateY('+(drop?high:0)+'px)',opacity:drop?0:1},...(drop?[]:[{transform:'translateY('+high+'px)',opacity:.45,offset:land*.5}]),{transform:'none',opacity:1,offset:land},{transform:'none',opacity:1}],{duration:ms})
}
function paint(glide=true){
 if(!model?.frames)return
 const f=model.frames[p.at],before=model.frames[p.at-1],board=$('.svBoard'),s=draw(p.at),fast=glide&&!calm(),ms=640/p.rate
 settle();scene=s
 board.style.setProperty('--sv-move',(fast?ms:0)+'ms');board.setAttribute('aria-label',t(s.alt));view()
 const old=new Map([...board.querySelectorAll('[data-id]')].map(g=>[g.dataset.id,g])),fell=[...old.values()].every(g=>!s.items.some(i=>i.id===g.dataset.id));let born=0
 for(const i of s.items){
  let g=old.get(i.id);const to='translate('+i.x+'px,'+i.y+'px)',flat=(i.z??1)<1
  if(!g){
   g=document.createElementNS(NS,'g');g.dataset.id=i.id;g.append(group(i.svg));board.querySelector('[data-z="'+(i.z??1)+'"]').append(g)
   if(fast){
    if(i.from){g.style.transform='translate('+i.from[0]+'px,'+i.from[1]+'px)';if(i.ms)g.style.transitionDuration=i.ms/p.rate+'ms';g.getBoundingClientRect();if(!i.ms)leap(g,34,ms)}
    else if(flat)g.animate({opacity:[0,1]},{duration:ms})
    else{const wait=fell?Math.min(born++*45,500)/p.rate:0;g.style.transform=to;leap(g,46,ms,true);if(wait)for(const a of g.getAnimations({subtree:true}))if(!endless(a)){a.effect.updateTiming({delay:wait,fill:'backwards'})}}
    if(i.lost)g.firstChild.animate([{transform:'none',opacity:1,offset:0},{transform:'none',offset:.5},{transform:'translateX(-5px)',offset:.56},{transform:'translateX(5px)',offset:.62},{transform:'translateX(-3px)',offset:.68},{transform:'none',opacity:1,offset:.74},{transform:'translateY(46px) rotate(14deg)',opacity:.4}],{duration:(i.ms||ms)*1.7/p.rate,fill:'forwards'})
   }
  }else{
   old.delete(i.id);if(g.was!==i.svg)morph(g.firstChild,group(i.svg))
   if(fast&&!flat&&g.spot){const far=Math.hypot(g.spot[0]-i.x,g.spot[1]-i.y);if(far>6)leap(g,Math.min(60,12+far*.22),ms)}
  }
  g.was=i.svg;g.spot=[i.x,i.y];g.style.transform=to
  for(const b of g.querySelectorAll('[data-ride]'))b.style.offsetPath='path("'+b.dataset.ride+'")'
  g.classList.toggle('svLive',!!i.live);g.classList.toggle('svGrip',!!i.grip);g.classList.toggle('svTap',!!i.tap)
  if(i.info||i.tap){g.setAttribute('role','button');g.setAttribute('tabindex','0');const seen=[...g.querySelectorAll('text')].map(x=>x.textContent).join(' ').trim(),said=t(i.label||i.info);g.setAttribute('aria-label',(said.includes(seen)?'':seen+'. ')+said+(i.tap?'. '+t(i.tap):''))}
  else for(const a of ['role','tabindex','aria-label'])g.removeAttribute(a)
 }
 for(const g of old.values()){delete g.dataset.id;if(fast){const a=g.animate({opacity:[1,0]},{duration:260/p.rate});g.firstChild.animate({transform:['scale(1)','scale(.7)']},{duration:260/p.rate});a.onfinish=a.oncancel=()=>g.remove()}else g.remove()}
 if(!held)for(const a of moving())if(a.playState==='paused')a.play()
 const seen=Object.fromEntries((before?.facts||[]).map(([k,v])=>[k,v]))
 $('.svFacts').innerHTML=(f.facts||[]).map(([k,v,bad])=>'<div class="'+(bad?'bad ':'')+(before&&seen[k]!==v?'new':'')+'"><dt>'+e(k)+'</dt><dd>'+(bad?'⚠ ':'')+esc(t(String(v)))+'</dd></div>').join('')
 const say=$('.svSay');say.setAttribute('aria-live',p.playing?'off':'polite');say.className='svSay'+(f.bad?' bad':f.good?' good':'');if(fast)$('.svBuddy').animate(f.bad?{transform:['none','translateX(-4px)','translateX(4px)','none']}:{transform:['none','translateY(-7px)','none']},{duration:340});$('.svWords').innerHTML=(f.bad?icon('close',18):f.good?icon('check',18):'')+'<span>'+rich(f.say)+'</span>'
 const lock=phase==='predict'&&!r.predict?.ok
 $('.svStage').classList.toggle('locked',lock)
 for(const b of x.root.querySelectorAll('.svPlay button,.svScrub'))b.disabled=lock||p.last<1
 if(!lock){$('[data-do=back]').disabled=!p.at;$('.svPlay [data-do=next]').disabled=p.at===p.last;$('[data-do=restart]').disabled=!p.at}
 $('.svPlay [data-do=play]').innerHTML=lock?icon('lock',16)+' '+T('Answer first','Responde antes'):p.playing?'❚❚ '+T('Pause','Pausa'):icon('play',16)+' '+(p.at===p.last&&p.last?T('Again','Otra vez'):T('Play','Reproducir'))
 $('.svPlay output').textContent=(p.at+1)+' / '+p.count
 const bar=$('.svScrub');bar.max=p.last;bar.value=p.at;bar.setAttribute('aria-valuetext',(p.at+1)+' / '+p.count+'. '+t(f.say).replaceAll('`',''))
 codeLine(f.line)
 tip()
}
let pad=6
function view(){
 pad=narrow()?2:6;const W=scene.w+pad*2+4,H=frameH+pad*2+4,w=W/zoom,h=H/zoom,lim=(v,all,part)=>Math.max(0,Math.min(all-part,v));pan=[lim(pan[0],W,w),lim(pan[1],H,h)]
 const board=$('.svBoard');board.setAttribute('viewBox',[pan[0]-pad,pan[1]-pad-2].map(n=>n.toFixed(1)).join(' ')+' '+w.toFixed(1)+' '+h.toFixed(1));board.style.setProperty('--ratio',W+' / '+H);board.classList.toggle('near',zoom>1)
}
function magnify(z){const c=[pan[0]+scene.w/zoom/2,pan[1]+frameH/zoom/2];zoom=Math.max(1,Math.min(3,z));pan=[c[0]-scene.w/zoom/2,c[1]-frameH/zoom/2];view()}
// One finger does three things: it carries a piece, it moves a near drawing, or it presses.
let carried=false
const spot=ev=>{const m=$('.svBoard').getScreenCTM().inverse();return [ev.clientX*m.a+m.e,ev.clientY*m.d+m.f]}
function drag(board){
 let from,held2
 board.onpointerdown=ev=>{
  carried=false;const g=ev.target.closest('.svGrip')
  if(g){const at=spot(ev);held2={g,dx:g.spot[0]-at[0],dy:g.spot[1]-at[1],x:ev.clientX,y:ev.clientY};return}
  if(zoom>1){from=[ev.clientX,ev.clientY,...pan];board.setPointerCapture(ev.pointerId)}
 }
 board.onpointermove=ev=>{
  if(held2){
   if(!carried){if(Math.hypot(ev.clientX-held2.x,ev.clientY-held2.y)<6)return;carried=true;p.pause();clearTimeout(timer);settle();chrome();board.setPointerCapture(ev.pointerId);held2.g.parentNode.append(held2.g);held2.g.classList.add('svHeld');board.classList.add('svBusy')}
   const at=spot(ev);held2.g.style.transform='translate('+(at[0]+held2.dx)+'px,'+(at[1]+held2.dy)+'px)'
   const over=under(ev,held2.g);for(const o of board.querySelectorAll('.svOver'))if(o!==over)o.classList.remove('svOver');over?.classList.add('svOver');return
  }
  if(!from)return;const k=(scene.w+pad*2)/zoom/board.clientWidth;pan=[from[2]-(ev.clientX-from[0])*k,from[3]-(ev.clientY-from[1])*k];view()
 }
 const end=ev=>{
  from=null;const h=held2;held2=null;if(!h||!carried)return
  const over=ev.type==='pointerup'?under(ev,h.g):null;h.g.classList.remove('svHeld');board.classList.remove('svBusy');for(const o of board.querySelectorAll('.svOver'))o.classList.remove('svOver')
  const now=ev.type==='pointerup'&&K().hands.drop?.(h.g.dataset.id,over?.dataset.id,inputs,model.frames[p.at])
  if(now)touch(now);else{board.style.setProperty('--sv-move','300ms');h.g.getBoundingClientRect();h.g.style.transform='translate('+h.g.spot[0]+'px,'+h.g.spot[1]+'px)'}
  setTimeout(()=>carried=false)
 }
 board.onpointerup=board.onpointercancel=end
 // A finger that carries a piece must not scroll the page. The style touch-action is not enough on parts of a drawing.
 board.addEventListener('touchmove',ev=>{if(held2)ev.preventDefault()},{passive:false})
}
const under=(ev,g)=>document.elementsFromPoint(ev.clientX,ev.clientY).map(o=>o.closest?.('.svBoard [data-id]')).find(o=>o&&o!==g&&o.hasAttribute('role'))
// What the hands did becomes the new data, and the form shows the same.
async function touch(now){
 for(const c of K().controls){const el=$('[data-in="'+c.id+'"]');if(el){el.value=now[c.id];el.removeAttribute('aria-invalid')}}
 const play=K().hands.then==='play'&&!calm();await load(now,play?'start':'end',play||'glide')
}

// ---------- time
function beat(){
 clearTimeout(timer);for(const a of moving())a.play()
 if(p.playing&&!held)timer=setTimeout(()=>{if(!$('.svBoard')?.isConnected)return leave();p.tick();paint();beat()},(model.frames[p.at].hold||1)*(calm()?2200:1500)/p.rate)
}
function jump(n){clearTimeout(timer);p.seek(n);paint(false)}
function step(d){clearTimeout(timer);p.seek(p.at+d);paint()}
function toggle(){if(p.playing){p.pause();const kept=moving();for(const a of kept)a.pause();clearTimeout(timer);chrome()}else{const again=p.at===p.last;p.play();if(again)paint(false);chrome();beat()}}
// Only the words of the controls change, so an animation that was paused halfway stays where it is.
function chrome(){$('.svPlay [data-do=play]').innerHTML=p.playing?'❚❚ '+T('Pause','Pausa'):icon('play',16)+' '+T('Play','Reproducir');$('.svSay').setAttribute('aria-live',p.playing?'off':'polite')}

// ---------- the model
// With run, the last steps before the place play by themselves, so the learner sees how the scene came to be.
async function load(values,where='start',run=false){
 const mine=++build;freeze();inputs={...values}
 let m;try{m=await K().build(inputs)}catch(err){console.error(err);m={error:err.words||'This example could not run.|Este ejemplo no se pudo ejecutar.'}}
 if(mine!==build||!$('#sv'))return
 const warn=$('.svControls .svError')
 if(m.error){if(warn)warn.innerHTML=rich(m.error);else{$('.svSay').className='svSay bad';$('.svWords').innerHTML=rich(m.error)}return}
 if(warn)warn.textContent=''
 model=m;p.load(m.frames.length);p.seek(typeof where==='function'?where(m.frames):where==='end'?p.last:0);measure()
 code();$('.svAll ol').innerHTML=m.frames.map((f,i)=>'<li><button data-at="'+i+'">'+rich(f.say)+'</button></li>').join('')
 if(run===true&&!calm()){const to=p.at;p.seek(to?Math.max(0,to-4):0);if(p.last){p.play();if(to)p.stop=to}}
 paint(!!run);if(run===true)beat();watchGoals();return m
}
const word=/\/\/.*|--.*|"(?:\\.|[^"\\])*"|\b(?:fun|val|var|return|if|else|for|while|in|until|null|Int|IntArray|SELECT|FROM|INNER|LEFT|RIGHT|FULL|JOIN|ON|GROUP BY|AS|UNIQUE)\b|\b\d+\b/g
function paintCode(s){let out='',at=0;for(const m of s.matchAll(word)){out+=esc(s.slice(at,m.index))+'<span class="'+(/^(\/\/|--)/.test(m[0])?'c':m[0][0]==='"'?'s':/^\d/.test(m[0])?'n':'k')+'">'+esc(m[0])+'</span>';at=m.index+m[0].length}return out+esc(s.slice(at))}
function code(){
 const at=$('.svCode'); $('.svNote').innerHTML=rich(l.note||'A small model, drawn by simple rules. Real systems have more parts.|Un modelo pequeño, dibujado con reglas simples. Los sistemas reales tienen más partes.');at.hidden=!model.code;if(!model.code)return
 at.innerHTML='<h2>'+esc(model.lang)+'</h2><ol tabindex="0">'+model.code.split('\n').map((s,i)=>'<li data-line="'+(i+1)+'"><code>'+paintCode(s)+'</code></li>').join('')+'</ol>'
}
function codeLine(n){for(const li of x.root.querySelectorAll('.svCode li')){const on=+li.dataset.line===n;li.classList.toggle('on',on);on?li.setAttribute('aria-current','step'):li.removeAttribute('aria-current');if(on){const box=li.parentElement;if(li.offsetTop<box.scrollTop||li.offsetTop+li.offsetHeight>box.scrollTop+box.clientHeight)box.scrollTop=li.offsetTop-box.clientHeight/2}}}

// ---------- the parts of the lesson
const S=()=>l.steps?.[phase]||{}
function rail(){
 $('.svRail').innerHTML=P().map(([k,name],i)=>{const ok=l.scenes?k==='check'?r.passed:r.seen?.[i]:k==='predict'?r.predict?.ok:k==='challenge'?r.challenge:k==='explore'?r.missions?.every(Boolean)&&r.missions.length===l.steps.explore.missions.length:false
  return '<li><button data-phase="'+k+'" '+(k===phase?'aria-current="step"':'')+'><span>'+(ok?'✓':i+1)+'</span>'+e(name)+'</button></li>'}).join('')
 const here=$('.svRail [aria-current]');if(here)$('.svRail').scrollLeft=here.offsetLeft-60
}
async function enter(k,focus=false){
 leaveIDE();phase=k;picked=null;tries=0;if(k!=='recall'){r.at=k;if(cur())(r.seen??=[])[+k.slice(1)]=true;journey.save()}
 const phases=P(),kit=K()
 rail();const card=$('.svCard'),s=S(),i=phases.findIndex(a=>a[0]===k),name=i<0?T('Do you still remember?','¿Aún lo recuerdas?'):t(phases[i][1])
 card.innerHTML='<h2>'+esc(name)+'</h2><div class="svBody"></div><form class="svControls" novalidate></form><div class="svFoot">'+(i>0?'<button class="outline" data-phase="'+phases[i-1][0]+'">← '+e(phases[i-1][1])+'</button>':'')+(i>=0&&i<phases.length-1?'<button class="primary" data-phase="'+phases[i+1][0]+'">'+e(phases[i+1][1])+' →</button>':'')+'</div>'
 controls();const hand=$('.svHand');hand.innerHTML=hands()?icon('target',16)+' '+rich(kit.hands.say):e('Press a piece to look inside|Pulsa una pieza para mirar dentro');hand.hidden=l.scenes&&!hands();hand.classList.toggle('on',hands())
 const base=k==='recall'&&!l.scenes?l.steps.predict:s,start={...kit.start,...base.set}
 await load(start,l.scenes&&!cur()?'end':base.at||'start',!l.scenes||!!cur())
 if(phase!==k||!$('.svBody'))return
 parts[cur()?'scene':k]($('.svBody'),s);if(focus){card.focus({preventScroll:true});$('#sv').scrollIntoView({block:'start'})}
}
const units=list=>list.map(u=>'<button class="outline" data-ref="'+u+'">'+e(roadmap.work(u))+'</button>').join(' ')
const parts={
 scene(b){
  const s=cur(),first=phase==='s0'
  b.innerHTML=(first?'<p>'+rich(l.line)+'</p><div class="svLike">'+emblem(l.like[0])+'<p><b>'+T('Think of','Piensa en')+'</b> '+rich(l.like[1])+'</p></div>':'')+paras(s.text)+(s.key?'<p class="svKey"><b>'+T('Remember','Recuerda')+'</b> '+rich(s.key)+'</p>':'')
 },
 // Two questions: the idea, then the idea in a new situation. One lucky press must not pass a lesson.
 check(b){
  b.innerHTML='<section class="svAsk"></section><section class="svAsk" hidden></section><div class="svBefore"></div>'
  const [one,two]=b.querySelectorAll('.svAsk'),label=(at,n)=>at.insertAdjacentHTML('afterbegin','<p class="svStep">'+T('Question '+n+' of 2','Pregunta '+n+' de 2')+'</p>')
  const next=()=>{two.hidden=false;question(two,l.ask[1],r.second||{tries:0},'use',(s,ok)=>{r.second=s;if(!ok)return journey.save();r.challenge??=Date.now();done();after(b)});label(two,2)}
  question(one,l.ask[0],r.predict||{tries:0},'check',(s,ok)=>{r.predict=s;journey.save();if(ok)next()});label(one,1)
  if(r.predict?.ok)next()
  if(r.passed)after(b)
 },
 context(b,s){b.innerHTML=paras(s.text)+'<p><b>'+T('After this lesson you can','Después de esta lección podrás')+':</b></p><ul>'+l.goals.map(g=>'<li>'+rich(g)+'</li>').join('')+'</ul>'+(l.needs.length?'<details><summary>'+T('Useful to know before','Conviene saber antes')+'</summary><p>'+units(l.needs)+'</p></details>':'')},
 picture(b,s){b.innerHTML=paras(s.text)},
 watch(b,s){b.innerHTML=paras(s.text)+live()},
 explain(b,s){b.innerHTML=paras(s.text)+'<ul class="svMoments">'+s.moments.map(([say],i)=>'<li><button class="outline" data-moment="'+i+'">'+icon('trace',16)+' '+e(say)+'</button></li>').join('')+'</ul>'+live()},
 predict(b,s){ask(b,s,r.predict||{tries:0},'predict')},
 recall(b){if(l.scenes)return question(b,l.ask[(r.level||0)%l.ask.length],{tries:0},'recall'+r.level,(state,ok)=>remember(b,state,ok));ask(b,{...l.steps.predict,ask:l.recall[(r.level||0)%l.recall.length]},{tries:0},'recall'+r.level)},
 explore(b,s){b.innerHTML=paras(s.text)+'<h3>'+T('Can you make it happen?','¿Puedes hacer que ocurra?')+'</h3><ul class="svGoals"></ul>'+live();watchGoals()},
 challenge(b,s){
  b.innerHTML='<p>'+rich(s.say)+'</p><div class="svTask"></div><div role="status" class="jySay"></div><div class="svHelp"><button class="outline" data-do="hint">'+T('Give me a hint','Dame una pista')+'</button><ul></ul></div>'
  if(s.kind==='goals'){$('.svTask').innerHTML='<ul class="svGoals"></ul>';watchGoals()}
  else if(s.kind==='code'){$('.svTask').innerHTML='<div class="svIDE"></div><button class="primary" data-do="check">'+T('Check my program','Comprobar mi programa')+'</button>';liveIDE.show($('.svIDE'),['see-'+l.id,s.starter,s.cases,''])}
  else $('.svTask').innerHTML='<label for="svSql">SQL</label><textarea id="svSql" rows="7" spellcheck="false" autocapitalize="off">'+esc(r.draft||s.starter)+'</textarea><button class="primary" data-do="check">'+T('Run and check','Ejecutar y comprobar')+'</button><div class="svRows"></div>'
 },
 reflect(b,s){
  const ul=a=>'<ul>'+a.map(i=>'<li>'+rich(i)+'</li>').join('')+'</ul>',left=[...(r.predict?.ok?[]:['predict']),...(r.challenge?[]:['challenge'])]
  b.innerHTML='<h3>'+T('What it costs','Qué cuesta')+'</h3>'+ul(s.costs)+'<h3>'+T('Common mistakes','Errores comunes')+'</h3>'+ul(s.mistakes)+'<h3>'+T('Where you will meet it','Dónde lo encontrarás')+'</h3>'+ul(s.real)+'<h3>'+T('Read more','Para leer más')+'</h3><ul class="jyLinks">'+l.sources.map(([name,url])=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" hreflang="en">'+esc(name)+'</a></li>').join('')+'</ul>'+
  (r.passed?'<p class="svWin"><b>✓ '+T('You showed that you understand this.','Demostraste que entiendes esto.')+'</b> '+T('Next check on ','Próxima revisión el ')+localizedDate(r.due)+'</p>':'<p>'+T('Still open: ','Falta: ')+left.map(k=>'<button class="outline" data-phase="'+k+'">'+e(phases.find(a=>a[0]===k)[1])+'</button>').join(' ')+'</p>')+(x.next?'<p><button class="outline" data-see="'+x.next.id+'">'+T('Next: ','Siguiente: ')+e(x.next.title)+' →</button></p>':'')
 }}
// After a lesson of scenes: its four or five sentences on one page, and where to go now.
function after(b){
 b.querySelector('.svBefore').innerHTML='<h3>'+T('In short','En resumen')+'</h3><div class="svLike">'+emblem(l.like[0])+'<p>'+rich(l.like[1])+'</p></div><ul>'+l.scenes.filter(s=>s.key).map(s=>'<li>'+rich(s.key)+'</li>').join('')+'</ul>'+(x.next?'<p><button class="primary" data-see="'+x.next.id+'">'+T('Next: ','Siguiente: ')+e(x.next.title)+' →</button></p>':'')
}
function question(b,q,saved,name,report){
 if(!b.querySelector('.jyCheck'))b.innerHTML='<div class="jyCheck"></div>'
 journey.check(b.querySelector('.jyCheck'),{k:'pick',...q},'see-'+l.id+'-'+name,saved,(state,ok)=>{if(ok==null)return;saga.react?.(ok?'win':'retry');report(state,ok)})
}
function remember(b,state,ok){if(state.tries!==1)return;journey.recall(r,ok);journey.save();if(ok)b.insertAdjacentHTML('beforeend','<p class="svWin">'+T('Next check on ','Próxima revisión el ')+localizedDate(r.due)+'</p>')}
// A question whose right answer is worked out from the run itself.
function ask(b,s,saved,name){
 b.innerHTML=paras(s.text||[])+'<div class="jyCheck"></div><div class="svBefore"></div>'
 const q=s.ask(model);journey.check(b.querySelector('.jyCheck'),{k:'pick',...q},'see-'+l.id+'-'+name,saved,(state,ok)=>{
  if(ok==null)return
  saga.react?.(ok?'win':'retry')
  if(name==='predict'){r.predict=state;done()}
  else remember(b,state,ok)
  if(ok){rail();paint(false);if(name==='predict')b.querySelector('.svBefore').innerHTML='<button class="primary" data-phase="watch">'+T('Now watch it happen','Ahora mira cómo ocurre')+' →</button>'}
  else if(state.tries>1&&l.needs.length)b.querySelector('.svBefore').innerHTML='<p>'+T('This may help first:','Esto puede ayudarte antes:')+'</p>'+units(l.needs)
 })
}
function done(){const won=finish(r,journey.recall);journey.save();rail();const end=$('.svBody .svBefore');if(won)(end||$('.svBody')).insertAdjacentHTML(end?'beforebegin':'afterbegin','<p class="svWin" role="status"><b>✓ '+esc(mentor.voice(hero(),'win'))+'</b> '+T('Lesson passed. We will ask you again tomorrow, because remembering is part of knowing.','Lección superada. Te preguntaremos otra vez mañana, porque recordar es parte de saber.')+'</p>')}
function watchGoals(){
 const at=$('.svGoals');if(!at||!model||!['explore','challenge'].includes(phase))return
 const main=phase==='challenge',list=main?S().goals:S().missions,key=main?'goals':'missions',kept=r[key]??=[]
 let news=false;list.forEach((g,i)=>{if(!kept[i]&&g.done(model,inputs)){kept[i]=true;news=true}else kept[i]??=false})
 at.innerHTML=list.map((g,i)=>'<li class="'+(kept[i]?'ok':'')+'"><span aria-hidden="true">'+(kept[i]?'✓':'○')+'</span><span>'+(kept[i]?'<span class="svHide">'+T('Done: ','Hecho: ')+'</span>':'')+rich(g.say)+'</span></li>').join('')
 if(!news)return
 saga.react?.('win');if(main&&kept.every(Boolean)&&!r.challenge){r.challenge=Date.now();done()}else{journey.save();rail()}
}
const live=()=>l.live?'<div class="svLive"><button class="outline" data-do="live">'+icon('play',16)+' '+e(l.live.label)+'</button><div class="svRows" role="status"></div></div>':''
const table=(fields,rows)=>'<div class="jyWide" translate="no"><table class="jyCompare"><thead><tr>'+fields.map(f=>'<th scope="col">'+esc(f)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+(v===null?'<i>NULL</i>':esc(v))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
async function runLive(b){
 const out=b.parentElement.querySelector('.svRows');b.disabled=true;out.textContent=T('Starting…','Iniciando…')
 try{const a=await l.live.run(inputs,model);out.innerHTML='<p class="'+(a.ok?'svWin':'svError')+'">'+rich(a.say)+'</p>'+table(a.fields,a.rows)+(a.extra?'<details><summary>'+e(a.extra[0])+'</summary><pre>'+esc(a.extra[1])+'</pre></details>':'')}
 catch(err){console.error(err);out.innerHTML='<p class="svError">'+T('It did not start. Check your connection and try again.','No arrancó. Revisa tu conexión e inténtalo de nuevo.')+'</p>'}
 b.disabled=false
}
async function check(b){
 const s=S(),say=$('.svBody>.jySay');b.disabled=true;say.className='jySay';say.textContent=T('Checking…','Comprobando…')
 let a;try{const src=s.kind==='code'?$('#ideCode').value:$('#svSql').value;if(s.kind==='sql')r.draft=src;a=await s.verify(src)}catch(err){console.error(err);a={ok:false,say:'It could not be checked. Try again.|No se pudo comprobar. Inténtalo de nuevo.'}}
 if(!say.isConnected)return
 b.disabled=false;tries++;say.className='jySay '+(a.ok?'ok':'retry');say.innerHTML='<b>'+(a.ok?'✓ ':'↻ ')+esc(mentor.voice(hero(),a.ok?'ok':'retry'))+'</b><p>'+rich(a.say)+'</p>'+(a.rows?table(a.fields.map(t),a.rows):'')+(!a.ok&&tries>2&&s.solution?'<details><summary>'+T('Show one solution','Mostrar una solución')+'</summary><pre>'+esc(s.solution)+'</pre></details>':'')
 saga.react?.(a.ok?'win':'retry');if(a.ok&&!r.challenge)r.challenge=Date.now();done()
}

// ---------- controls
function controls(){
 const f=$('.svControls'),k=K(),on=!!(cur()&&k.controls.length)||phase==='explore'||phase==='challenge'&&S().kind==='goals';f.hidden=!on;if(!on){f.innerHTML='';return}
 const values={...k.start,...S().set}
 f.innerHTML='<h2>'+T('Change it','Cámbialo')+'</h2><div class="svInputs">'+k.controls.map(c=>{const v=values[c.id],id='svIn-'+c.id
  return '<div class="'+(c.type==='code'?'wide':'')+'"><label for="'+id+'">'+e(c.label)+'</label>'+(c.type==='select'?'<select id="'+id+'" data-in="'+c.id+'">'+c.options.map(([o,name])=>'<option value="'+esc(o)+'" '+(o===v?'selected':'')+'>'+e(name)+'</option>').join('')+'</select>':
  c.type==='code'?'<div class="svSamples">'+c.samples.map(([name],i)=>'<button type="button" class="outline" data-sample="'+i+'">'+e(name)+'</button>').join('')+'</div><textarea id="'+id+'" data-in="'+c.id+'" rows="9" maxlength="1500" spellcheck="false" autocapitalize="off">'+esc(v)+'</textarea>':
  '<input id="'+id+'" data-in="'+c.id+'" '+(c.type==='number'?'type="number" min="'+c.min+'" max="'+c.max+'"':'type="text" maxlength="60" autocapitalize="off" spellcheck="false"')+' value="'+esc(v)+'">')+'</div>'}).join('')+'</div><p class="svError" role="alert"></p><button type="button" class="outline" data-do="reset">'+T('Put everything back','Dejar todo como estaba')+'</button>'
}
function change(ev){
 const el=ev.target
 if('rate' in el.dataset){p.rate=+el.value;if(p.playing)beat();return}
 const c=K().controls.find(c=>c.id===el.dataset.in);if(!c)return
 const a=clean(c,el.value);el.setAttribute('aria-invalid',!!a.error)
 if(a.error){$('.svControls .svError').innerHTML=rich(a.error);return}
 return load({...inputs,[c.id]:a.value})
}

// ---------- hands
function click(ev){
 const piece=ev.target.closest('.svBoard [role=button]');if(carried)return
 if(piece){press(piece);return}
 if(ev.target.closest('.svBoard')){picked=null;tip()}
 const b=ev.target.closest('button');if(!b||b.closest('.jyCheck,.svIDE'))return
 const n=b.dataset
 if(n.phase)return enter(n.phase,true)
 if(n.see)return visuals.show(n.see)
 if(n.ref)return roadmap.openRef(n.ref)
 if(n.at)return jump(+n.at)
 if(n.moment){jump(S().moments[n.moment][1](model.frames));$('.svStage').scrollIntoView({block:'nearest'});return}
 if(n.sample){const c=l.controls.find(c=>c.type==='code'),el=$('[data-in="'+c.id+'"]');el.value=c.samples[n.sample][1];return change({target:el})}
 const act={map:()=>go(11),restart:()=>jump(0),back:()=>step(-1),next:()=>step(1),play:toggle,in:()=>magnify(zoom+.5),out:()=>magnify(zoom-.5),fit:()=>magnify(1),live:()=>runLive(b),check:()=>check(b),
  reset:()=>{controls();load({...K().start,...S().set},S().at||'start')},
  full:()=>{const s=$('.svStage');if(document.fullscreenElement)document.exitFullscreen();else if(s.requestFullscreen)s.requestFullscreen().catch(()=>s.classList.toggle('tall'));else s.classList.toggle('tall')},
  hint:()=>{const list=$('.svHelp ul'),h=S().hints[list.children.length];if(h)list.insertAdjacentHTML('beforeend','<li>'+rich(h)+'</li>');if(list.children.length===S().hints.length)b.remove()}}[n.do]
 act?.()
}
function press(g){
 const id=g.dataset.id,i=scene.items.find(i=>i.id===id),next=i?.tap&&hands()&&K().hands.tap?.(id,inputs,model.frames[p.at]);if(next){picked=null;return touch(next)}
 if(!i?.info)return;if(p.playing)toggle();picked=picked===id?null:id;tip()
}
// The words of a piece appear beside it.
function tip(){
 const at=$('.svTip'),g=picked&&$('.svBoard [data-id="'+picked+'"]'),i=g&&scene.items.find(i=>i.id===picked);for(const o of x.root.querySelectorAll('.svPicked'))if(o!==g)o.classList.remove('svPicked')
 at.hidden=!i?.info;if(at.hidden){at.textContent='';return}
 g.classList.add('svPicked');at.innerHTML=rich(i.info);const v=$('.svView').getBoundingClientRect(),m=$('.svBoard').getScreenCTM(),b=g.getBBox(),left=i.x*m.a+m.e-v.left,top=i.y*m.d+m.f-v.top,h=b.height*m.d,wide=at.offsetWidth,tall=at.offsetHeight
 at.style.left=Math.max(4,Math.min(v.width-wide-4,left+b.width*m.a/2-wide/2))+'px';at.style.top=(top+h+tall+8<v.height||top<tall?Math.min(top+h+4,v.height-tall-4):top-tall-10)+'px'
}
function keys(ev){
 const el=ev.target,k=ev.key
 if(el.matches('input,textarea,select')||el.closest('.svIDE')||ev.ctrlKey||ev.metaKey||ev.altKey)return
 if((k==='Enter'||k===' ')&&el.matches('.svBoard [role=button]')){ev.preventDefault();return press(el)}
 if(zoom>1&&ev.shiftKey&&k.startsWith('Arrow')){ev.preventDefault();pan=[pan[0]+(k==='ArrowRight'?40:k==='ArrowLeft'?-40:0),pan[1]+(k==='ArrowDown'?40:k==='ArrowUp'?-40:0)];return view()}
 if(k==='Escape'){picked=null;tip();return $('.svStage').classList.remove('tall')}
 if($('.svStage').classList.contains('locked'))return
 const act={ArrowRight:()=>step(1),ArrowLeft:()=>step(-1),Home:()=>jump(0),End:()=>jump(p.last),' ':el.matches('button,summary,a')?null:toggle}[k]
 if(act){ev.preventDefault();act()}
}
function leaveIDE(){if($('#ide'))liveIDE.stop()}
