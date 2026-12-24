// The boards without a terminal. Each one gives the learner's answer to o.judge and marks what comes back.
import {cards} from './era-board.js'
import {map as judgeMap,plan as judgePlan,shuffle} from './rift-check.js'
export const boards={
 sort(box,l,o){cards(box,{kind:'sort',cards:l.data.cards,bins:l.data.bins},{...o,judge:a=>{const v=o.judge(a);return {wrong:v.items.map((ok,i)=>ok?-1:i).filter(i=>i>=0)}}})},
 pick(box,l,o){
  const {T,tr,esc}=o,d=l.data,on=new Set();let marks=null
  const draw=()=>{box.innerHTML='<p class="erSmall">'+T('Mark the lines. You can mark and unmark as many times as you want.','Marca las líneas. Puedes marcar y desmarcar cuantas veces quieras.')+'</p><ol class="rfLines'+(d.code?' code':'')+'">'+d.lines.map((t,i)=>'<li><button data-line="'+i+'" aria-pressed="'+on.has(i)+'" class="'+(marks?.extra.includes(i)?'bad':'')+'">'+esc(tr(t))+(marks?.extra.includes(i)?' <small>'+T('not this one','esta no')+'</small>':'')+'</button></li>').join('')+'</ol>'+(marks&&!marks.pass?'<p class="bad" role="status">'+(marks.missing.length?T('Still missing: ','Todavía faltan: ')+marks.missing.length+'. ':'')+(marks.extra.length?T('Too many: ','Sobran: ')+marks.extra.length+'.':'')+'</p>':'')+'<p class="erRow"><button class="primary" data-check '+(on.size?'':'disabled')+'>'+T('Check my work','Comprobar mi trabajo')+'</button></p>'}
  box.onclick=ev=>{const b=ev.target.closest('[data-line]');if(b){const i=+b.dataset.line;on.has(i)?on.delete(i):on.add(i);marks=null;draw();box.querySelector('[data-line="'+i+'"]').focus({preventScroll:true})}else if(ev.target.closest('[data-check]')){marks=o.judge([...on]);draw()}}
  draw()
 },
 order(box,l,o){
  const {T,tr,esc}=o,items=l.data.items;let list=shuffle(items.length,l.n),marks=null
  const draw=()=>{box.innerHTML='<p class="erSmall">'+T('Move each step with the arrows, or drag it.','Mueve cada paso con las flechas, o arrástralo.')+'</p><ol class="rfOrder">'+list.map((v,i)=>'<li draggable="true" data-at="'+i+'" class="'+(marks?marks.items[i]?'good':'bad':'')+'"><b>'+(i+1)+'</b><span>'+esc(tr(items[v]))+(marks?' <small>'+(marks.items[i]?'✓':T('not here','aquí no'))+'</small>':'')+'</span><button data-up="'+i+'" aria-label="'+T('Up','Subir')+'" '+(i?'':'disabled')+'>↑</button><button data-down="'+i+'" aria-label="'+T('Down','Bajar')+'" '+(i<list.length-1?'':'disabled')+'>↓</button></li>').join('')+'</ol><p class="erRow"><button class="primary" data-check>'+T('Check my work','Comprobar mi trabajo')+'</button></p>'}
  const move=(a,b)=>{if(b<0||b>=list.length||a===b)return;list.splice(b,0,...list.splice(a,1));marks=null;draw()}
  box.onclick=ev=>{const u=ev.target.closest('[data-up]'),d=ev.target.closest('[data-down]');if(u||d){const a=+(u||d).dataset[u?'up':'down'],b=a+(u?-1:1);move(a,b);(box.querySelector('[data-'+(u?'up':'down')+'="'+b+'"]:not(:disabled)')||box.querySelector('[data-'+(u?'down':'up')+'="'+b+'"]')).focus({preventScroll:true})}else if(ev.target.closest('[data-check]')){marks=o.judge([...list]);draw()}}
  box.ondragstart=ev=>{const c=ev.target.closest('[data-at]');if(c)ev.dataTransfer.setData('text/plain','step:'+c.dataset.at)}
  box.ondragover=ev=>{if(ev.target.closest('[data-at]'))ev.preventDefault()}
  box.ondrop=ev=>{const c=ev.target.closest('[data-at]'),m=/^step:(\d+)$/.exec(ev.dataTransfer.getData('text/plain'));if(c&&m&&+m[1]<list.length){ev.preventDefault();move(+m[1],+c.dataset.at)}}
  draw()
 },
 plan(box,l,o){
  const {T,tr,esc}=o,d=l.data,on=new Set();let told=false
  const draw=()=>{const v=judgePlan(l,[...on]);box.innerHTML='<div class="rfPlan"><section><h2>'+T('Measures','Medidas')+'</h2><p class="'+(v.cost>d.budget?'bad':'')+'"><b>'+v.cost+' / '+d.budget+'</b> '+T('coins','monedas')+'</p><ul class="rfLines">'+d.controls.map((c,i)=>'<li><button data-on="'+i+'" aria-pressed="'+on.has(i)+'"><b>'+c[1]+' 🪙</b> '+esc(tr(c[0]))+'</button>'+(told&&on.has(i)&&c[3]?'<p class="bad">'+esc(tr(c[3]))+'</p>':'')+'</li>').join('')+'</ul></section><section><h2>'+T('Dangers','Peligros')+'</h2><p>'+T('None may be above ','Ninguno puede pasar de ')+'<b>'+d.cap+'</b>. '+T('Likelihood × impact, each from 1 to 5.','Probabilidad × impacto, cada uno de 1 a 5.')+'</p><ul class="rfRisks">'+d.risks.map((r,i)=>'<li><span>'+esc(tr(r[0]))+' <small>'+r[1]+' × '+r[2]+' = '+r[1]*r[2]+'</small></span><b class="'+(v.left[i]>d.cap?'bad':'good')+'">'+v.left[i]+'</b><meter min="0" max="25" high="'+d.cap+'" value="'+v.left[i]+'" aria-label="'+esc(tr(r[0]))+'"></meter></li>').join('')+'</ul></section></div><p class="erRow"><button class="primary" data-check '+(on.size?'':'disabled')+'>'+T('Present the plan','Presentar el plan')+'</button></p>'}
  box.onclick=ev=>{const b=ev.target.closest('[data-on]');if(b){const i=+b.dataset.on;on.has(i)?on.delete(i):on.add(i);told=false;draw();box.querySelector('[data-on="'+i+'"]').focus({preventScroll:true})}else if(ev.target.closest('[data-check]')){told=true;o.judge([...on]);draw()}}
  draw()
 },
 map(box,l,o){
  const {T,tr,esc}=o,d=l.data,e=t=>esc(tr(t)),flows=Object.keys(d.flows),nodes=Object.keys(d.nodes);let at=0,a=[],marks=null
  const wide=300,high=130,place={},rows=d.zones.map(()=>0);for(const k of nodes){const z=d.nodes[k][2];place[k]={x:z*wide+wide/2,y:86+high*rows[z]++}}
  const tall=Math.max(...rows)*high+50,full=d.zones.length*wide
  // Two movements between the same places bend to different sides.
  const seen={},road=k=>{const [p,q]=d.flows[k],A=place[p],B=place[q],key=[p,q].sort().join(),n=seen[key]=(seen[key]||0)+1,same=A.x===B.x,dx=B.x-A.x,dy=B.y-A.y,long=Math.hypot(dx,dy)||1,side=(p<q?1:-1),bend=same?(Math.abs(dy)>high?190:(n-1)*70)*(n%2?1:-1):(n-1?34*side*(n%2?1:-1):0),mx=(A.x+B.x)/2-dy/long*bend,my=(A.y+B.y)/2+dx/long*bend,cut=(P,x,y)=>{const u=x-P.x,v=y-P.y,s=Math.min(1,Math.min(Math.abs(u)>1?86/Math.abs(u):9,Math.abs(v)>1?32/Math.abs(v):9));return [P.x+u*s,P.y+v*s]},s=cut(A,mx,my),t=cut(B,mx,my);return {d:`M${s} Q${mx} ${my} ${t}`,x:(s[0]+2*mx+t[0])/4,y:(s[1]+2*my+t[1])/4}}
  const roads=Object.fromEntries(flows.map(k=>[k,road(k)])),letter=k=>String.fromCharCode(65+flows.indexOf(k)),label=(on,k)=>on==='flow'?letter(k)+'. '+e(d.nodes[d.flows[k][0]][0])+' → '+e(d.nodes[d.flows[k][1]][0])+': '+e(d.flows[k][2]):d.nodes[k][1]+' '+e(d.nodes[k][0])
  const draw=()=>{const s=d.stages[at],ids=s.on==='flow'?flows:nodes,used=s.need?a:a.filter(Boolean),hot=(on,k)=>s.on===on&&used.includes(k)?' on':''
   box.innerHTML='<div class="rfMap"><svg viewBox="0 0 '+full+' '+tall+'" role="img" aria-label="'+T('Drawing of the system. The same places and movements are in the list below.','Dibujo del sistema. Los mismos lugares y movimientos están en la lista de abajo.')+'"><defs><marker id="rfTip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8z"/></marker></defs>'+d.zones.map((z,i)=>'<rect class="zone" x="'+(i*wide+6)+'" y="6" width="'+(wide-12)+'" height="'+(tall-12)+'" rx="16"/><text class="zoneName" x="'+(i*wide+wide/2)+'" y="30">'+e(z)+'</text>').join('')+flows.map(k=>'<path class="road'+hot('flow',k)+'" d="'+roads[k].d+'" marker-end="url(#rfTip)"/>').join('')+nodes.map(k=>'<g class="spot'+hot('node',k)+'" transform="translate('+(place[k].x-84)+' '+(place[k].y-28)+')"><rect width="168" height="56" rx="12"/><text x="84" y="24">'+d.nodes[k][1]+'</text><text x="84" y="44">'+e(d.nodes[k][0])+'</text></g>').join('')+flows.map(k=>'<g class="tag'+hot('flow',k)+'" transform="translate('+roads[k].x+' '+roads[k].y+')"><circle r="14"/><text y="5">'+letter(k)+'</text></g>').join('')+'</svg></div>'+
   '<h2>'+(d.stages.length>1?(at+1)+' / '+d.stages.length+'. ':'')+e(s.q)+'</h2>'+
   (s.need?'<ul class="rfLines">'+ids.map(k=>'<li><button data-spot="'+k+'" aria-pressed="'+a.includes(k)+'" class="'+(marks?.extra.includes(k)?'bad':'')+'">'+label(s.on,k)+(marks?.extra.includes(k)?' <small>'+T('not this one','este no')+'</small>':'')+'</button></li>').join('')+'</ul>'+(marks?.missing.length?'<p class="bad" role="status">'+T('Still missing: ','Todavía faltan: ')+marks.missing.length+'</p>':'')
   :'<ul class="rfPlace">'+s.cards.map((c,i)=>'<li class="'+(marks?marks.items[i]?'good':'bad':'')+'"><label><span>'+(marks?marks.items[i]?'✓ ':'✗ ':'')+e(c[0])+'</span><select data-card="'+i+'"><option value="">'+T('Choose…','Elige…')+'</option>'+ids.map(k=>'<option value="'+k+'"'+(a[i]===k?' selected':'')+'>'+label(s.on,k)+'</option>').join('')+'</select></label></li>').join('')+'</ul>'+(s.on==='flow'?'<ul class="erSmall rfKey">'+flows.map(k=>'<li>'+label('flow',k)+'</li>').join('')+'</ul>':''))+
   '<p class="erRow"><button class="primary" data-check '+(s.need?a.length?'':'disabled':s.cards.every((_,i)=>a[i])?'':'disabled')+'>'+T('Check my work','Comprobar mi trabajo')+'</button></p>'}
  box.onclick=ev=>{const b=ev.target.closest('[data-spot]');if(b){const k=b.dataset.spot;a=a.includes(k)?a.filter(x=>x!==k):[...a,k];marks=null;draw();box.querySelector('[data-spot="'+k+'"]').focus({preventScroll:true})}
   else if(ev.target.closest('[data-check]')){const v=judgeMap(d.stages[at],a);marks=v;if(v.pass&&at+1<d.stages.length){at++;a=[];marks=null;draw();box.querySelector('h2').scrollIntoView({block:'center'});return}o.judge({pass:v.pass});draw()}}
  box.onchange=ev=>{const c=ev.target.closest('[data-card]');if(c){a[+c.dataset.card]=c.value||undefined;marks=null;draw();box.querySelector('[data-card="'+c.dataset.card+'"]').focus({preventScroll:true})}}
  draw()
 }
}
// The worked answer of a board, for the last hint.
export function answer(l,{tr,esc}){
 const d=l.data,e=t=>esc(tr(t)),li=a=>'<ul>'+a.map(t=>'<li>'+t+'</li>').join('')+'</ul>'
 if(l.kind==='sort')return li(d.cards.map(c=>e(c[0])+' → <b>'+e(d.bins[c[1]])+'</b>'))
 if(l.kind==='pick')return li(d.need.map(i=>e(d.lines[i])))
 if(l.kind==='order')return '<ol>'+d.items.map(t=>'<li>'+e(t)+'</li>').join('')+'</ol>'
 if(l.kind==='plan'){const n=d.controls.length;for(let m=1;m<1<<n;m++){const on=[...d.controls.keys()].filter(i=>m>>i&1);if(judgePlan(l,on).pass)return li(on.map(i=>e(d.controls[i][0])))}}
 const name=(s,k)=>s.on==='flow'?e(d.nodes[d.flows[k][0]][0])+' → '+e(d.nodes[d.flows[k][1]][0])+': '+e(d.flows[k][2]):e(d.nodes[k][0])
 return d.stages.map(s=>'<p>'+e(s.q)+'</p>'+li(s.need?s.need.map(k=>'<b>'+name(s,k)+'</b>'):s.cards.map(c=>e(c[0])+' → <b>'+name(s,c[1][0])+'</b>'))).join('')
}
// What each card teaches, shown after the board is solved.
export const notes=l=>l.kind==='sort'?l.data.cards.map(c=>[c[0],c[2]]):l.kind==='map'?l.data.stages.flatMap(s=>(s.cards||[]).map(c=>[c[0],c[2]])):[]
