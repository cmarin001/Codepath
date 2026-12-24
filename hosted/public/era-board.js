import {mixed} from './era-check.js'
// Levels without a laboratory: sorting cards, dividing duties, asking questions and calculating. Each returns the learner's answer.
export const rooms=l=>l.names||Array.from({length:l.rooms},(_,i)=>'Module '+'ABCD'[i]+'|Módulo '+'ABCD'[i])
export function cards(box,level,o){
 const {T,tr,esc}=o,e=s=>esc(tr(s)),n=level.cards.length,split=level.kind==='split',bins=split?rooms(level):level.bins,text=i=>split?level.cards[i]:level.cards[i][0]
 const at=o.answer?.length===n?[...o.answer]:Array(n).fill(null);let held=null,marks=null
 const lock=new Map(level.lock||[]),flip=new Set(),turns=split&&level.goals.ports!==undefined
 lock.forEach((k,i)=>at[i]=k)
 function draw(){
  const card=i=>'<button '+(lock.has(i)?'disabled':'draggable="true"')+' class="erCard'+(held===i?' on':'')+(marks?.wrong?.includes(i)?' bad':'')+'" data-card="'+i+'" aria-pressed="'+(held===i)+'"><span>'+(lock.has(i)?icon('lock',16)+' ':'')+e(text(i))+'</span>'+(split&&level.uses.some(u=>u[0]===i)?'<small>'+T('uses: ','usa: ')+level.uses.filter(u=>u[0]===i).map(u=>e(text(u[1]))).join(' · ')+'</small>':'')+'</button>',rest=at.map((b,i)=>b===null?i:-1).filter(i=>i>=0)
  box.innerHTML=(split?'<div class="erNote"><b>'+T('Changes that are coming','Cambios que vienen')+'</b><ul>'+level.changes.map((c,k)=>'<li>'+e(c[0])+' <small>('+c[1].map(i=>e(text(i))).join(', ')+')</small>'+(marks?.touch?' <b class="'+(marks.touch[k]>level.goals.touch?'bad':'good')+'">'+T('opens ','abre ')+marks.touch[k]+' '+(marks.touch[k]===1?T('module','módulo'):T('modules','módulos'))+'</b>':'')+'</li>').join('')+'</ul></div>':'')+
  '<p class="erSmall">'+T('Choose a card, then choose its place. You can also drag it.','Elige una tarjeta y luego su lugar. También puedes arrastrarla.')+'</p>'+
  '<div class="erPool" data-bin="-1">'+(rest.map(card).join('')||'<p class="erSmall">'+T('All the cards have a place.','Todas las tarjetas tienen lugar.')+'</p>')+'</div><div class="erBins" style="--n:'+bins.length+'">'+bins.map((b,k)=>'<section data-bin="'+k+'"><button class="erBin" data-put="'+k+'" '+(held===null?'disabled':'')+'>'+e(b)+(held===null?'':' ← '+T('put it here','ponla aquí'))+'</button>'+at.map((x,i)=>x===k?card(i):'').join('')+'</section>').join('')+'</div>'+
  (turns?contracts():split&&marks?.cross?.length?'<div class="erNote"><b>'+T('Calls between modules','Llamadas entre módulos')+'</b><ul>'+marks.cross.map(c=>{const [a,b]=c.split('>');return '<li>'+e(text(a))+' → '+e(text(b))+'</li>'}).join('')+'</ul></div>':'')+
  '<p class="erRow"><button class="primary" data-check '+(rest.length?'disabled':'')+'>'+T('Test it','Probar')+'</button><button data-clear>'+T('Start again','Empezar de nuevo')+'</button></p>'
 }
 // Calls that cross a wall. Each one can get a contract, and then the arrow points the other way.
 function contracts(){
  const list=level.uses.map((u,i)=>[u,i]).filter(([[a,b]])=>at[a]!==null&&at[b]!==null&&at[a]!==at[b])
  return '<div class="erNote"><b>'+T('Who must know whom','Quién debe conocer a quién')+'</b>'+(list.length?'<ul class="erTurns">'+list.map(([[a,b],i])=>{const f=flip.has(i),from=f?b:a,to=f?a:b;return '<li><span>'+e(text(a))+' → '+e(text(b))+'<br><small>'+e(bins[at[from]])+' '+T('knows','conoce a')+' '+e(bins[at[to]])+'</small></span><button data-turn="'+i+'" aria-pressed="'+f+'">'+(f?T('Remove the contract','Quitar el contrato'):T('Put a contract','Poner un contrato'))+'</button></li>'}).join('')+'</ul>':'<p class="erSmall">'+T('No call crosses a wall yet.','Ninguna llamada cruza una pared todavía.')+'</p>')+'</div>'
 }
 const put=(i,k)=>{at[i]=k<0?null:k;held=null;marks=null;draw();box.querySelector(at.includes(null)?'[data-card]':'[data-check]')?.focus({preventScroll:true})}
 box.onclick=ev=>{const c=ev.target.closest('[data-card]'),p=ev.target.closest('[data-put]');if(c){held=held===+c.dataset.card?null:+c.dataset.card;draw();box.querySelector('[data-card="'+c.dataset.card+'"]').focus({preventScroll:true})}else if(p)put(held,+p.dataset.put);else if(ev.target.closest('[data-clear]')){at.fill(null);lock.forEach((k,i)=>at[i]=k);flip.clear();held=marks=null;draw()}else if(ev.target.closest('[data-turn]')){const i=+ev.target.closest('[data-turn]').dataset.turn;if(!flip.delete(i))flip.add(i);marks=null;draw();box.querySelector('[data-turn="'+i+'"]').focus({preventScroll:true})}else if(ev.target.closest('[data-check]')){marks=o.judge(turns?{box:[...at],flip:[...flip]}:[...at]);draw()}}
 box.ondragstart=ev=>{const c=ev.target.closest('[data-card]');if(c)ev.dataTransfer.setData('text/plain','card:'+c.dataset.card)}
 box.ondragover=ev=>{if(ev.target.closest('[data-bin]'))ev.preventDefault()}
 box.ondrop=ev=>{const b=ev.target.closest('[data-bin]'),k=ev.dataTransfer.getData('text/plain');if(b&&/^card:\d+$/.test(k)&&+k.slice(5)<n&&!lock.has(+k.slice(5))){ev.preventDefault();put(+k.slice(5),+b.dataset.bin)}}
 draw()
}
// Steps in order, with the drawing of who speaks to whom. It reads like a sequence diagram because it is one.
export function steps(box,level,o){
 const {T,tr,esc}=o,e=s=>esc(tr(s)),list=mixed(level);let wrong=[],held=null
 function draw(focus){
  const bad=new Set(wrong.map(i=>level.rules[i][1]))
  box.innerHTML='<p class="erSmall">'+T('Move each step up or down, or drag it. The drawing changes with you.','Sube o baja cada paso, o arrástralo. El dibujo cambia contigo.')+'</p><div class="erSteps2"><ol class="erOrder">'+list.map((c,i)=>'<li draggable="true" data-row="'+i+'" class="'+(bad.has(c)?'bad':'')+'"><span>'+e(level.cards[c][0])+'</span><button data-up="'+i+'" '+(i?'':'disabled')+' aria-label="'+T('Move up: ','Subir: ')+e(level.cards[c][0])+'">↑</button><button data-down="'+i+'" '+(i<list.length-1?'':'disabled')+' aria-label="'+T('Move down: ','Bajar: ')+e(level.cards[c][0])+'">↓</button></li>').join('')+'</ol>'+sequence(level,list,tr,esc)+'</div>'+
  (wrong.length?'<div class="erNote bad"><b>'+T('Look at this','Mira esto')+'</b><ul>'+wrong.slice(0,2).map(i=>'<li>'+e(level.rules[i][2])+'</li>').join('')+'</ul></div>':'')+'<p class="erRow"><button class="primary" data-check>'+T('Test it','Probar')+'</button></p>'
  if(focus){const b=box.querySelector(focus);(b?.disabled?b.parentNode.querySelector('button:not(:disabled)'):b)?.focus({preventScroll:true})}
 }
 const move=(i,k,focus)=>{if(i===k||k<0||k>=list.length)return;list.splice(k,0,list.splice(i,1)[0]);wrong=[];draw(focus)}
 box.onclick=ev=>{const u=ev.target.closest('[data-up]'),d=ev.target.closest('[data-down]');if(u)move(+u.dataset.up,+u.dataset.up-1,'[data-up="'+(u.dataset.up-1)+'"]');else if(d)move(+d.dataset.down,+d.dataset.down+1,'[data-down="'+(+d.dataset.down+1)+'"]');else if(ev.target.closest('[data-check]')){wrong=o.judge([...list]).wrong;draw()}}
 box.ondragstart=ev=>{const r=ev.target.closest('[data-row]');held=r?+r.dataset.row:null;if(r)ev.dataTransfer.setData('text/plain','row')}
 box.ondragover=ev=>{if(held!==null&&ev.target.closest('[data-row]'))ev.preventDefault()}
 box.ondrop=ev=>{const r=ev.target.closest('[data-row]');if(r&&held!==null){ev.preventDefault();move(held,+r.dataset.row)}held=null}
 draw()
}
export function sequence(level,list,tr,esc){
 const w=112,h=34,n=level.who.length,X=i=>w*i+w/2,H=74+list.length*h,name=t=>{const at=t.length>13?[...t.matchAll(/ /g)].map(m=>m.index).sort((a,b)=>Math.abs(a-t.length/2)-Math.abs(b-t.length/2))[0]:undefined;return at===undefined?[t]:[t.slice(0,at),t.slice(at+1)]}
 return '<div class="erScroll"><svg class="erSeq" viewBox="0 0 '+w*n+' '+H+'" style="min-width:'+84*n+'px" aria-hidden="true">'+level.who.map((p,i)=>'<line x1="'+X(i)+'" x2="'+X(i)+'" y1="46" y2="'+(H-6)+'"/><rect x="'+(X(i)-52)+'" y="6" width="104" height="40" rx="8"/>'+name(tr(p)).map((t,k,all)=>'<text x="'+X(i)+'" y="'+(all.length>1?23+k*15:30)+'">'+esc(t)+'</text>').join('')).join('')+
 list.map((c,i)=>{const [,a,b]=level.cards[c],y=74+i*h;return a===b?'<path d="M'+X(a)+' '+(y-8)+'h22v14h-16"/><path class="tip" d="M'+(X(a)+2)+' '+(y+6)+'l8-4v8z"/><text class="k" x="'+(X(a)+34)+'" y="'+(y+3)+'">'+(i+1)+'</text>':'<path d="M'+X(a)+' '+y+'H'+(X(b)+(b>a?-4:4))+'"/><path class="tip" d="M'+X(b)+' '+y+'l'+(b>a?-9:9)+'-5v10z"/><text class="k" x="'+(X(a)+(b>a?26:-26))+'" y="'+(y-5)+'">'+(i+1)+'</text>'}).join('')+'</svg></div>'
}
export function questions(box,level,o){
 const {T,tr,esc}=o,e=s=>esc(tr(s));let picked=[]
 function draw(over){
  box.innerHTML='<p><b>'+T('Questions left: ','Preguntas que quedan: ')+(level.budget-picked.length)+'</b></p><ul class="erAsk">'+level.cards.map((c,i)=>'<li><button data-ask="'+i+'" '+(picked.includes(i)||picked.length>=level.budget?'disabled':'')+'>'+e(c[0])+'</button>'+(picked.includes(i)?'<p class="'+(c[2]?'good':'')+'"><b>'+(c[2]?T('Useful. ','Útil. '):T('It decides nothing. ','No decide nada. '))+'</b>'+e(c[1])+'</p>':'')+'</li>').join('')+'</ul><p class="erRow"><button data-again '+(picked.length?'':'disabled')+'>'+T('Repeat the interview','Repetir la entrevista')+'</button></p>'
 }
 box.onclick=ev=>{const b=ev.target.closest('[data-ask]');if(b){picked.push(+b.dataset.ask);draw();if(picked.length===level.budget)o.judge([...picked])}else if(ev.target.closest('[data-again]')){picked=[];draw()}}
 draw()
}
export function numbers(box,level,o){
 const {T,tr,esc}=o,e=s=>esc(tr(s))
 box.innerHTML='<table class="erGiven"><caption>'+T('What we know','Lo que sabemos')+'</caption><tbody>'+level.given.map(g=>'<tr><th>'+e(g[0])+'</th><td>'+e(g[1])+'</td></tr>').join('')+'</tbody></table><form class="erSums">'+level.ask.map((q,i)=>'<label><span>'+e(q[0])+'</span><span><input name="a'+i+'" inputmode="decimal" autocomplete="off" aria-describedby="erR'+i+'"> '+e(q[1])+'</span></label><p id="erR'+i+'" class="erSmall"></p>').join('')+'<p class="erRow"><button class="primary">'+T('Check','Comprobar')+'</button></p></form>'
 box.querySelector('form').onsubmit=ev=>{ev.preventDefault();const r=o.judge(level.ask.map((_,i)=>ev.target['a'+i].value));r.items.forEach((it,i)=>{const p=box.querySelector('#erR'+i);p.className=it.ok?'good':'bad';p.textContent=it.ok?'✓ '+tr(level.ask[i][4]):Number.isFinite(it.got)?T('Not yet. It is ','Todavía no. Es ')+(it.got>it.goal?T('smaller','menor'):T('larger','mayor'))+'.':T('Write a number.','Escribe un número.')})}
}
