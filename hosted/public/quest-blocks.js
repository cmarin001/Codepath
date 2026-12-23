// The block editor. It edits the same tree that the languages print, so blocks and code are always the same program.
import {api,condition,terms} from './quest-lang.js'
const icons={moveForward:'↑',turnLeft:'↰',turnRight:'↱',jump:'⤴',eat:'🍲',drink:'💧',pickUp:'🎒',drop:'📦',openDoor:'🚪',pull:'🎚️',rest:'💤',sneak:'🐾',greet:'👋',play:'🧶',if:'?',while:'⟳',repeat:'#'}
export function blocks(box,{tree,allow,forms,es,changed,most}){
 const T=(en,sp)=>es?sp:en,name=n=>{const t=api[n][es?2:1];return t[0].toUpperCase()+t.slice(1)},asks=allow.filter(a=>api[a][0]==='ask'),acts=allow.filter(a=>api[a][0]==='do')
 let list=tree,at=tree.length,picked=null,ids,active=null
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;')
 const made={if:()=>({k:'if',c:{k:'ask',name:asks[0]},then:[],else:null}),while:()=>({k:'while',c:{k:'ask',name:asks[0]},body:[]}),repeat:()=>({k:'repeat',n:{k:'num',v:3},body:[]})}
 const formNames={if:T('If…','Si…'),while:T('While…','Mientras…'),repeat:T('Repeat…','Repetir…')}
 const forms_=forms.filter(f=>f==='repeat'||asks.length)
 const place=(l,i)=>{ids.push([l,i]);return ids.length-1}
 const question=(s,id)=>terms(s.c).map((t,i)=>(i?'<select data-join="'+id+','+i+'" aria-label="'+T('and / or','y / o')+'"><option value="&&" '+(t.join==='&&'?'selected':'')+'>'+T('and','y')+'</option><option value="||" '+(t.join==='||'?'selected':'')+'>'+T('or','o')+'</option></select>':'')+
  '<select data-not="'+id+','+i+'" aria-label="'+T('yes / not','sí / no')+'"><option value="">'+T('it is true that','es cierto que')+'</option><option value="1" '+(t.not?'selected':'')+'>'+T('it is NOT true that','NO es cierto que')+'</option></select><select data-ask="'+id+','+i+'" aria-label="'+T('question','pregunta')+'">'+asks.map(a=>'<option value="'+a+'" '+(a===t.q?'selected':'')+'>'+esc(api[a][es?2:1])+'</option>').join('')+'</select>').join('')+
  (terms(s.c).length<4?'<button data-more="'+id+'" title="'+T('Add another question','Agregar otra pregunta')+'">+</button>':'')+(terms(s.c).length>1?'<button data-less="'+id+'" title="'+T('Remove the last question','Quitar la última pregunta')+'">−</button>':'')
 const gap=(l,i)=>'<li class="qsGap '+(l===list&&i===at?'on':'')+'"><button data-gap="'+place(l,i)+'" aria-label="'+T('Insert here','Insertar aquí')+'"></button></li>'
 const body=(l)=>'<ol class="qsList">'+l.map((s,i)=>gap(l,i)+one(l,i,s)).join('')+gap(l,l.length)+(l.length?'':'<li class="qsEmpty">'+T('Empty','Vacío')+'</li>')+'</ol>'
 function one(l,i,s){
  const id=place(l,i),label=s.k==='call'?name(s.name):formNames[s.k].replace('…',''),tools='<span class="qsTools"><button data-up="'+id+'" aria-label="'+T('Move up','Subir')+'">▲</button><button data-down="'+id+'" aria-label="'+T('Move down','Bajar')+'">▼</button><button data-cut="'+id+'" aria-label="'+T('Delete','Borrar')+'">✕</button></span>'
  return '<li class="qsBlock '+(s.k==='call'?'do':s.k)+(s===picked?' picked':'')+(s===active?' now':'')+'" data-id="'+id+'"><div><button class="qsName" data-pick="'+id+'"><i aria-hidden="true">'+icons[s.name||s.k]+'</i> '+esc(label)+'</button>'+
   (s.k==='repeat'?'<input type="number" min="0" max="99" value="'+s.n.v+'" data-n="'+id+'" aria-label="'+T('times','veces')+'"> '+T('times','veces'):s.k==='call'?'':question(s,id))+(s===picked?tools:'')+'</div>'+
   (s.then?body(s.then)+(s.else?'<p class="qsElse">'+T('if not','si no')+(s===picked?' <button data-noelse="'+id+'">✕</button>':'')+'</p>'+body(s.else):'<button class="qsAddElse" data-else="'+id+'">+ '+T('if not','si no')+'</button>'):s.body?body(s.body):'')+'</li>'
 }
 const count=t=>t.reduce((n,s)=>n+1+count(s.then||[])+count(s.else||[])+count(s.body||[]),0)
 function draw(focus){
  ids=[]
  const n=count(tree)
  box.innerHTML='<div class="qsPalette" role="group" aria-label="'+T('Instructions','Instrucciones')+'">'+acts.map(a=>'<button data-add="'+a+'"><i aria-hidden="true">'+icons[a]+'</i> '+esc(name(a))+'</button>').join('')+forms_.map(f=>'<button class="'+f+'" data-add="'+f+'"><i aria-hidden="true">'+icons[f]+'</i> '+formNames[f]+'</button>').join('')+'</div>'+
  '<div class="qsTree">'+body(tree)+'</div><p class="qsSmall">'+n+(most?' / '+most:'')+' '+T('instructions','instrucciones')+(most&&n>most?' · '+T('too many, find what repeats','demasiadas, busca lo que se repite'):'')+' <button data-clear>'+T('Clear all','Borrar todo')+'</button></p>'
  if(focus)box.querySelector(focus)?.focus()
 }
 const edit=focus=>{draw(focus);changed()}
 const owner=(l,t=tree)=>{for(const s of t)for(const k of ['then','else','body'])if(s[k]){if(s[k]===l)return true;if(owner(l,s[k]))return true}return l===tree}
 const get=v=>{const [id,i]=v.split(',').map(Number),[l,n]=ids[id];return {l,n,s:l[n],i}}
 box.onclick=ev=>{
  const b=ev.target.closest('button');if(!b)return
  const d=b.dataset
  if(d.add){const s=made[d.add]?.()||{k:'call',name:d.add};list.splice(at,0,s);at++;picked=s;if(s.k!=='call'){list=s.then||s.body;at=0}return edit('[data-add="'+d.add+'"]')}
  if('clear' in d){tree.length=0;list=tree;at=0;picked=null;return edit('[data-add]')}
  if(d.gap){[list,at]=ids[d.gap];picked=null;return draw('.qsGap.on button')}
  if(d.pick){const {l,n,s}=get(d.pick);picked=picked===s?null:s;list=l;at=n+1;return draw('[data-id="'+d.pick+'"] .qsName')}
  const v=d.up??d.down??d.cut??d.else??d.noelse??d.more??d.less;if(v===undefined)return
  const {l,n,s}=get(v)
  if(d.cut){l.splice(n,1);if(!owner(list)){list=l;at=n}else if(list===l&&at>n)at--;picked=null;return edit('.qsGap.on button')}
  if(d.up||d.down){const to=n+(d.up?-1:1);if(to<0||to>=l.length)return;l.splice(n,1);l.splice(to,0,s);list=l;at=to+1;return edit('.picked [data-'+(d.up?'up':'down')+']')}
  if(d.else){s.else=[];list=s.else;at=0;return edit('[data-add]')}
  if(d.noelse){s.else=null;if(!owner(list)){list=l;at=n+1}return edit()}
  const t=terms(s.c);d.more?t.push({q:asks.find(a=>!t.some(x=>x.q===a))||asks[0],not:false,join:'&&'}):t.pop();s.c=condition(t);edit()
 }
 box.onchange=ev=>{
  const el=ev.target,d=el.dataset,v=d.join||d.not||d.ask||d.n;if(!v)return
  const {s,i}=get(v)
  if(d.n){s.n={k:'num',v:Math.max(0,Math.min(99,Math.trunc(+el.value)||0))};return edit('[data-n="'+v+'"]')}
  const t=terms(s.c);if(d.join)t[i].join=el.value;if(d.not)t[i].not=!!el.value;if(d.ask)t[i].q=el.value;s.c=condition(t)
  const key=Object.keys(d)[0];edit('[data-'+key+'="'+v+'"]')
 }
 box.onkeydown=ev=>{
  const b=ev.target.closest('.qsName');if(!b)return
  const {l,n}=get(b.dataset.pick),all=[...box.querySelectorAll('.qsName')],i=all.indexOf(b)
  if(ev.key==='Delete'||ev.key==='Backspace'){ev.preventDefault();l.splice(n,1);list=l;at=n;picked=null;edit('.qsGap.on button')}
  if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){ev.preventDefault();all[i+(ev.key==='ArrowDown'?1:-1)]?.focus()}
 }
 draw()
 return {tree,mark(s){if(s===active)return;active=s;box.querySelectorAll('.now').forEach(x=>x.classList.remove('now'));if(s)[...box.querySelectorAll('.qsBlock')].find(b=>{const [l,i]=ids[b.dataset.id];return l[i]===s})?.classList.add('now')}}
}
