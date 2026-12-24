// Levels without a laboratory: sorting cards, dividing duties, asking questions and calculating. Each returns the learner's answer.
export function cards(box,level,o){
 const {T,tr,esc}=o,e=s=>esc(tr(s)),n=level.cards.length,split=level.kind==='split',bins=split?Array.from({length:level.rooms},(_,i)=>'Module '+'ABCD'[i]+'|Módulo '+'ABCD'[i]):level.bins,text=i=>split?level.cards[i]:level.cards[i][0]
 const at=o.answer?.length===n?[...o.answer]:Array(n).fill(null);let held=null,marks=null
 function draw(){
  const card=i=>'<button draggable="true" class="erCard'+(held===i?' on':'')+(marks?.wrong?.includes(i)?' bad':'')+'" data-card="'+i+'" aria-pressed="'+(held===i)+'"><span>'+e(text(i))+'</span>'+(split&&level.uses.some(u=>u[0]===i)?'<small>'+T('uses: ','usa: ')+level.uses.filter(u=>u[0]===i).map(u=>e(text(u[1]))).join(' · ')+'</small>':'')+'</button>',rest=at.map((b,i)=>b===null?i:-1).filter(i=>i>=0)
  box.innerHTML=(split?'<div class="erNote"><b>'+T('Changes that are coming','Cambios que vienen')+'</b><ul>'+level.changes.map((c,k)=>'<li>'+e(c[0])+' <small>('+c[1].map(i=>e(text(i))).join(', ')+')</small>'+(marks?.touch?' <b class="'+(marks.touch[k]>level.goals.touch?'bad':'good')+'">'+T('opens ','abre ')+marks.touch[k]+' '+(marks.touch[k]===1?T('module','módulo'):T('modules','módulos'))+'</b>':'')+'</li>').join('')+'</ul></div>':'')+
  '<p class="erSmall">'+T('Choose a card, then choose its place. You can also drag it.','Elige una tarjeta y luego su lugar. También puedes arrastrarla.')+'</p>'+
  '<div class="erPool" data-bin="-1">'+(rest.map(card).join('')||'<p class="erSmall">'+T('All the cards have a place.','Todas las tarjetas tienen lugar.')+'</p>')+'</div><div class="erBins" style="--n:'+bins.length+'">'+bins.map((b,k)=>'<section data-bin="'+k+'"><button class="erBin" data-put="'+k+'" '+(held===null?'disabled':'')+'>'+e(b)+(held===null?'':' ← '+T('put it here','ponla aquí'))+'</button>'+at.map((x,i)=>x===k?card(i):'').join('')+'</section>').join('')+'</div>'+
  (split&&marks?.cross?.length?'<div class="erNote"><b>'+T('Calls between modules','Llamadas entre módulos')+'</b><ul>'+marks.cross.map(c=>{const [a,b]=c.split('>');return '<li>'+e(text(a))+' → '+e(text(b))+'</li>'}).join('')+'</ul></div>':'')+
  '<p class="erRow"><button class="primary" data-check '+(rest.length?'disabled':'')+'>'+T('Test it','Probar')+'</button><button data-clear>'+T('Start again','Empezar de nuevo')+'</button></p>'
 }
 const put=(i,k)=>{at[i]=k<0?null:k;held=null;marks=null;draw();box.querySelector(at.includes(null)?'[data-card]':'[data-check]')?.focus({preventScroll:true})}
 box.onclick=ev=>{const c=ev.target.closest('[data-card]'),p=ev.target.closest('[data-put]');if(c){held=held===+c.dataset.card?null:+c.dataset.card;draw();box.querySelector('[data-card="'+c.dataset.card+'"]').focus({preventScroll:true})}else if(p)put(held,+p.dataset.put);else if(ev.target.closest('[data-clear]')){at.fill(null);held=marks=null;draw()}else if(ev.target.closest('[data-check]')){marks=o.judge([...at]);draw()}}
 box.ondragstart=ev=>{const c=ev.target.closest('[data-card]');if(c)ev.dataTransfer.setData('text/plain','card:'+c.dataset.card)}
 box.ondragover=ev=>{if(ev.target.closest('[data-bin]'))ev.preventDefault()}
 box.ondrop=ev=>{const b=ev.target.closest('[data-bin]'),k=ev.dataTransfer.getData('text/plain');if(b&&/^card:\d+$/.test(k)&&+k.slice(5)<n){ev.preventDefault();put(+k.slice(5),+b.dataset.bin)}}
 draw()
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
