// The laboratory: a board where a design is drawn, a set of settings and a player that shows the simulated seconds. It knows nothing about levels or progress.
import {cities,clean,cost,global,groups,icons,isUser,nouns,parts,sizes,vendorNames,why} from './era-parts.js'
import {gaps,health,simulate} from './era-sim.js'
import {layout} from './era-design.js'
const W=148,H=78
export const glyph=type=>'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="'+icons[parts[type].icon]+'"/></svg>'
const pt=x=>x>=1000?(x/1000).toFixed(1)+' s':Math.round(x)+' ms',nf=x=>x>=1000?(x/1000).toFixed(1)+'k':x>=10?String(Math.round(x)):String(+x.toFixed(1))
// A road between two pieces, as an SVG path.
const road=(a,b)=>{const right=b.x>=a.x+W-20,x1=right?a.x+W:a.x+W/2,y1=right?a.y+H/2:a.y+H,x2=right?b.x:b.x+W/2,y2=right?b.y+H/2:b.y+(b.y>a.y?0:H),k=Math.max(28,Math.abs(x2-x1)/2);return right?`M${x1} ${y1}C${x1+k} ${y1} ${x2-k} ${y2} ${x2-3} ${y2}`:`M${x1} ${y1}C${x1} ${y1+44} ${x2} ${y2+(b.y>a.y?-44:44)} ${x2} ${y2}`}
// The border around the pieces of one region.
const zones=nodes=>Object.keys(cities).map(c=>[c,nodes.filter(a=>a.at===c)]).filter(z=>z[1].length).map(([c,l])=>{const x=Math.min(...l.map(a=>a.x))-14,y=Math.min(...l.map(a=>a.y))-26;return {c,x,y,w:Math.max(...l.map(a=>a.x))+W+14-x,h:Math.max(...l.map(a=>a.y))+H+12-y}})
// A still picture of a design, for the album and for export.
export function picture(design,tr,plain=false){
 const d=clean(design),by=Object.fromEntries(d.nodes.map(a=>[a.id,a])),w=Math.max(400,...d.nodes.map(a=>a.x+W+30)),h=Math.max(160,...d.nodes.map(a=>a.y+H+30)),x=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" '+(plain?'width="'+w+'" height="'+h+'" ':'')+'role="img" aria-label="'+x(d.nodes.map(a=>a.name||tr(parts[a.type].name)).join(', '))+'"><rect width="100%" height="100%" fill="#10203a"/>'+zones(d.nodes).map(z=>'<rect x="'+z.x+'" y="'+z.y+'" width="'+z.w+'" height="'+z.h+'" rx="14" fill="none" stroke="#ffd98a" stroke-width="1.5" stroke-dasharray="7 6"/><text x="'+(z.x+12)+'" y="'+(z.y+18)+'" fill="#ffd98a" font-family="sans-serif" font-size="13">'+x(tr(cities[z.c][0]))+'</text>').join('')+d.links.map(([a,b])=>'<path d="'+road(by[a],by[b])+'" fill="none" stroke="#7fa6dc" stroke-width="2.5"/>').join('')+d.nodes.map(a=>'<g transform="translate('+a.x+' '+a.y+')"><rect width="'+W+'" height="'+H+'" rx="12" fill="#1b3357" stroke="#7fa6dc"/><g transform="translate(12 10)" fill="none" stroke="#bfe0ff" stroke-width="1.8"><path d="'+icons[parts[a.type].icon]+'"/></g><text x="12" y="52" fill="#fff" font-family="sans-serif" font-size="13" font-weight="700">'+x(a.name||tr(parts[a.type].name))+'</text><text x="12" y="69" fill="#bcd0ee" font-family="sans-serif" font-size="12">'+x(brief(a))+'</text></g>').join('')+'</svg>'
}
export const brief=a=>{const p=a.props;return [p.size,p.cpu?p.cpu+' cpu':'',p.every?p.every+' s':'',p.win?p.win+' s':'',p.after?p.after+' s':'',p.share?p.share+'%':'',p.copies>1||p.max?'×'+p.copies+(p.max>p.copies?'–'+p.max:''):'',p.gb?p.gb+' GB':'',p.ttl?p.ttl+' s':'',p.disk?p.disk+' GB':'',p.replicas?'+'+p.replicas:'',p.shards>1?'÷'+p.shards:'',p.limit&&a.type==='limiter'?p.limit+'/s':''].filter(Boolean).join(' · ')}

export function lab(box,o){
 const {T,tr,esc}=o,e=s=>esc(tr(s)),still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='off'
 let zoom=1,d=clean(o.design),sel=null,from=null,undo=[],redo=[],sim=null,t=0,playing=false,speed=1,extra=[],scale=1,frame=0,last=0,flow=o.load.flows[0].id,done=false,shown=false,only=o.only||false
 const $=q=>box.querySelector(q),node=id=>d.nodes.find(a=>a.id===id),homes=a=>Object.keys(o.load.home||{}).filter(k=>o.load.home[k]===a.id).map(k=>tr(nouns[k]||k)).join(', '),name=a=>a.name||tr(vendorNames[a.vendor]||parts[a.type].name),place=a=>name(a)+(a.at?' · '+tr(cities[a.at][0]):''),held=a=>only||a.lock||parts[a.type].fixed&&!(o.load.crowd&&parts[a.type].user)||o.locked?.includes(a.id)
 const status=(text,bad)=>{const s=$('.erStatus');s.textContent=text;s.classList.toggle('bad',!!bad)}
 const kit=()=>(o.kit||Object.keys(parts)).filter(k=>!parts[k].fixed||o.load.crowd&&parts[k].user)
 box.innerHTML='<div class="erLab"><div class="erKit" role="group" aria-label="'+T('Pieces you can add','Piezas que puedes agregar')+'">'+(only?'':Object.entries(groups).map(([g,n])=>{const list=kit().filter(k=>parts[k].group===g);return list.length?'<div><b>'+e(n)+'</b>'+list.map(k=>'<button draggable="true" data-add="'+k+'" title="'+e(parts[k].duty)+'">'+glyph(k)+'<span>'+e(parts[k].name)+'</span></button>').join('')+'</div>':''}).join('')||'<p class="erSmall">'+T('Here you work with the pieces that are already on the board.','Aquí trabajas con las piezas que ya están en el tablero.')+'</p>')+'</div>'+
 '<div class="erMain"><div class="erTools"><button data-tool="link" aria-pressed="false">↝ '+T('Connect','Conectar')+'</button><button data-tool="undo" aria-label="'+T('Undo','Deshacer')+'">↶</button><button data-tool="redo" aria-label="'+T('Redo','Rehacer')+'">↷</button><button data-tool="tidy">'+T('Tidy up','Ordenar')+'</button><button data-tool="del">'+T('Remove','Quitar')+'</button><span class="erCost"></span></div>'+
 '<div class="erBoard" tabindex="0" aria-label="'+T('Board. Tab goes through the pieces. Arrows move a piece, C connects it, Delete removes it.','Tablero. Tab recorre las piezas. Las flechas mueven una pieza, C la conecta, Suprimir la quita.')+'"><div class="erField"><svg class="erRoads" aria-hidden="true"></svg><div class="erNodes"></div></div></div>'+
 '<div class="erPlay"><button class="primary" data-play>▶ '+T('Run','Probar')+'</button><button data-step aria-label="'+T('One second forward','Un segundo adelante')+'">⏭</button><button data-reset>'+T('Reset','Reiniciar')+'</button><label>'+T('Speed','Velocidad')+' <select data-speed><option value="1">1×</option><option value="3">3×</option><option value="99">'+T('To the end','Hasta el final')+'</option></select></label><label class="erTime">'+T('Second','Segundo')+' <input type="range" data-time min="0" max="60" value="0" disabled><output>0</output></label></div>'+
 '<p class="erStatus" role="status"></p><details class="erTry"><summary>'+T('Experiment: change the load or break something','Experimenta: cambia la carga o rompe algo')+'</summary><p class="erSmall">'+T('It starts at the second you are watching. Experiments do not count for the goals.','Empieza en el segundo que estás viendo. Los experimentos no cuentan para las metas.')+'</p><div class="erRow"><label>'+T('Load','Carga')+' <select data-load>'+[.5,1,1.5,2,3,5,10].map(x=>'<option value="'+x+'"'+(x===1?' selected':'')+'>×'+x+'</option>').join('')+'</select></label><label>'+T('Piece','Pieza')+' <select data-hit></select></label><button data-break="down">'+T('It falls','Se cae')+'</button><button data-break="slow">'+T('Ten times slower','Diez veces más lenta')+'</button><button data-clear>'+T('Remove experiments','Quitar experimentos')+'</button></div></details>'+
 '<div class="erLive" hidden></div><section class="erHealth" hidden></section></div><aside class="erSide" aria-label="'+T('Settings','Ajustes')+'"></aside></div>'

 const keep=()=>{undo.push(JSON.stringify(d));if(undo.length>60)undo.shift();redo=[]}
 function changed(){$('.erHealth').hidden=true;stop();sim=null;t=0;done=false;d=clean(d);if(sel&&!node(sel))sel=null;draw();o.change?.(d)}
 function draw(){
  const focus=document.activeElement?.dataset?.node,by=Object.fromEntries(d.nodes.map(a=>[a.id,a])),w=Math.max(640,...d.nodes.map(a=>a.x+W+40)),h=Math.max(300,...d.nodes.map(a=>a.y+H+40)),f=$('.erField')
  // The whole board fits its frame when it can, but the words never get tiny.
  zoom=Math.min(1,Math.max(.72,($('.erBoard').clientWidth||w)/w));f.style.width=Math.max(w,$('.erBoard').clientWidth/zoom)+'px';f.style.height=h+'px';f.style.transform='scale('+zoom+')';f.style.marginBottom=h*(zoom-1)+'px';f.style.marginRight=parseFloat(f.style.width)*(zoom-1)+'px'
  $('.erRoads').style.width=w+'px';$('.erRoads').style.height=h+'px';$('.erRoads').setAttribute('viewBox','0 0 '+w+' '+h)
  $('.erRoads').innerHTML='<defs><marker id="erTip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z"/></marker></defs>'+d.links.map(([a,b])=>'<g data-road="'+a+'>'+b+'"><path class="hit" d="'+road(by[a],by[b])+'"/><path class="line" marker-end="url(#erTip)" d="'+road(by[a],by[b])+'"/></g>').join('')+'<g class="erDots"></g>'
  $('.erRoads').insertAdjacentHTML('afterbegin',zones(d.nodes).map(z=>'<rect class="erZone" x="'+z.x+'" y="'+z.y+'" width="'+z.w+'" height="'+z.h+'" rx="14"/><text class="erZone" x="'+(z.x+12)+'" y="'+(z.y+17)+'">'+e(cities[z.c][0])+'</text>').join(''))
  $('.erNodes').innerHTML=d.nodes.map(a=>'<button class="erNode g-'+parts[a.type].group+(sel===a.id?' on':'')+(from===a.id?' from':'')+'" data-node="'+a.id+'" style="left:'+a.x+'px;top:'+a.y+'px" aria-pressed="'+(sel===a.id)+'">'+glyph(a.type)+'<b>'+esc(name(a))+'</b><small>'+esc(homes(a)||brief(a)||(parts[a.type].fixed&&!parts[a.type].user?T('not yours','no es tuyo'):''))+'</small><span class="erUse"><i></i></span><em></em></button>'+(only||!parts[a.type].to.length?'':'<span class="erPort" data-port="'+a.id+'" style="left:'+(a.x+W-9)+'px;top:'+(a.y+H/2-11)+'px" aria-hidden="true"></span>')).join('')
  $('.erCost').textContent=T('Fixed cost','Costo fijo')+': '+Math.round(d.nodes.reduce((s,a)=>s+cost(a),0))+' '+T('coins a month','monedas al mes')
  $('[data-hit]').innerHTML=zones(d.nodes).map(z=>'<option value="@'+z.c+'">'+T('The whole region: ','Toda la región: ')+e(cities[z.c][0])+'</option>').join('')+d.nodes.filter(a=>!isUser(a.type)&&(a.type==='cluster'||!parts[a.type].alone)).map(a=>'<option value="'+a.id+'">'+esc(name(a))+' ('+a.id+')</option>').join('')
  $('[data-tool=undo]').disabled=!undo.length;$('[data-tool=redo]').disabled=!redo.length;$('[data-tool=del]').disabled=!sel||held(node(sel));for(const b of box.querySelectorAll('.erTools button'))if(only)b.disabled=true
  $('[data-tool=link]').setAttribute('aria-pressed',String(from!==null))
  side();paint();if(focus)$('[data-node="'+focus+'"]')?.focus({preventScroll:true})
 }
 function side(){
  const a=sel&&node(sel),s=$('.erSide')
  if(!a){s.innerHTML='<h3>'+T('Settings','Ajustes')+'</h3><p class="erSmall">'+T('Choose a piece on the board to read what it does and change it.','Elige una pieza del tablero para leer qué hace y cambiarla.')+'</p>'+requests();return}
  const p=parts[a.type],x=a.props
  s.innerHTML='<h3>'+glyph(a.type)+' '+esc(name(a))+'</h3>'+(homes(a)?'<p><b>'+T('Here live: ','Aquí viven: ')+esc(homes(a))+'</b></p>':'')+'<p>'+e(p.duty)+'</p>'+
  (o.load.places&&!global.includes(a.type)?'<label class="erProp"><span>'+T('Region','Región')+'</span><select data-at'+(only||a.type==='vendor'?' disabled':'')+'><option value="">'+T('Not placed','Sin lugar')+'</option>'+Object.entries(cities).map(([k,c])=>'<option value="'+k+'"'+(a.at===k?' selected':'')+'>'+e(c[0])+'</option>').join('')+'</select></label>'+(a.at&&!only?'<label class="erProp"><span>'+T('Copy this region to','Copiar esta región a')+'</span><select data-twin><option value="">…</option>'+Object.entries(cities).filter(([k])=>!d.nodes.some(b=>b.at===k&&!isUser(b.type))).map(([k,c])=>'<option value="'+k+'">'+e(c[0])+'</option>').join('')+'</select></label>':''):'')+
  Object.entries(p.props).filter(([,q])=>!q.when||o.load[q.when]).map(([k,q])=>'<label class="erProp"><span>'+e(q.label)+'</span>'+(q.flag?'<input type="checkbox" data-prop="'+k+'" '+(x[k]?'checked':'')+(only?' disabled':'')+'>':q.list?'<select data-prop="'+k+'"'+(only?' disabled':'')+'>'+q.list.map(v=>'<option value="'+v+'"'+(x[k]===v?' selected':'')+'>'+(q.names?e(q.names[v]):v+' · '+e(sizes[v]))+'</option>').join('')+'</select>':'<span><input type="number" data-prop="'+k+'" min="'+q.min+'" max="'+q.max+'" value="'+x[k]+'"'+(only?' disabled':'')+'> '+esc(q.unit)+'</span>')+'</label>').join('')+
  (['service','pod'].includes(a.type)&&o.load.flows.length>1&&!only?'<fieldset><legend>'+T('Requests it attends','Peticiones que atiende')+'</legend>'+o.load.flows.map(f=>'<label class="erProp"><span>'+e(f.name)+'</span><input type="checkbox" data-runs="'+f.id+'" '+(!a.runs||a.runs.includes(f.id)?'checked':'')+'></label>').join('')+'</fieldset>':'')+
  (isUser(a.type)?requests(a):'')+
  '<h4>'+T('Connections','Conexiones')+'</h4><ul class="erLinks">'+(d.links.filter(l=>l.includes(a.id)).map(l=>'<li>'+(l[0]===a.id?'→ '+esc(name(node(l[1]))):'← '+esc(name(node(l[0]))))+(only?'':' <button data-cut="'+l.join('>')+'" aria-label="'+T('Disconnect','Desconectar')+' '+esc(name(node(l[0])))+' → '+esc(name(node(l[1])))+'">✕</button>'+(o.load.places?' <label class="erWire"><input type="number" min="0" max="1000" step="5" data-wire="'+l.join('>')+'" value="'+(d.wires?.[l.join('>')]||0)+'" aria-label="'+T('Extra time of this road, in milliseconds','Tiempo extra de este camino, en milisegundos')+'"> ms</label>':''))+'</li>').join('')||'<li>'+T('None yet','Ninguna todavía')+'</li>')+'</ul>'+
  (only||!p.to.length?'':'<label class="erProp"><span>'+T('Connect to','Conectar con')+'</span><select data-to><option value="">…</option>'+d.nodes.filter(b=>!why(a,b)&&!d.links.some(l=>l[0]===a.id&&l[1]===b.id)).map(b=>'<option value="'+b.id+'">'+esc(name(b))+' ('+b.id+')</option>').join('')+'</select></label>')+
  '<p class="erSmall">'+(p.fixed?'':T('Costs ','Cuesta ')+Math.round(cost(a))+T(' coins a month',' monedas al mes')+(['storage','cdn','sql'].includes(a.type)?T(', plus the files that leave it',', más los archivos que salen'):'')+'. ')+(o.locked?.includes(a.id)?T('This piece must stay.','Esta pieza debe quedarse.'):'')+'</p><div class="erNow"></div><div class="erEye"></div>'
 }
 const needs=f=>f.needs.map(s=>s.replace('?','')).map(s=>{const [v,w]=s.split(' ');return ({r:T('reads ','lee '),w:T('writes ','escribe '),f:T('reads files of ','lee archivos de '),u:T('saves files in ','guarda archivos en '),find:T('searches words in ','busca palabras en '),join:T('joins tables of ','une tablas de '),job:T('needs a task: ','necesita una tarea: '),call:T('calls outside: ','llama afuera: '),login:T('needs to know who is asking','necesita saber quién pide'),say:T('gives the news: ','da la noticia: ')})[v]+(w&&v!=='call'?thing(w):w?tr(vendorNames[w]||w):'')}).join('; ')
 const thing=k=>esc(tr(nouns[k]||k))
 function requests(a){return '<h4>'+T('Requests','Peticiones')+'</h4><ul class="erReq">'+o.load.flows.filter(f=>!a||!f.from||f.from===a.id).map(f=>'<li><b>'+e(f.name)+'</b><small>'+nf(f.rps)+' /s · '+f.cpu+' ms · '+esc(needs(f))+(f.open?' · '+T('public','público'):'')+'</small></li>').join('')+'</ul>'+(Object.keys(o.load.data||{}).length?'<h4>'+T('Data','Datos')+'</h4><ul class="erReq">'+Object.entries(o.load.data).map(([k,v])=>'<li><b>'+thing(k)+'</b><small>'+(v.gb>=1?v.gb+' GB':v.gb*1000+' MB')+(v.files?' · '+T('files of ','archivos de ')+(v.kb>=1000?v.kb/1000+' MB':v.kb+' KB'):'')+(v.hot?' · '+T('popular part ','parte popular ')+v.hot+' GB':'')+(v.by&&v.by!=='id'?' · '+T('people ask by: ','se pide por: ')+e(parts.sql.props.key.names[v.by]):'')+'</small></li>').join('')+'</ul>':'')+(o.load.jobs?'<h4>'+T('Tasks','Tareas')+'</h4><ul class="erReq">'+Object.entries(o.load.jobs).map(([k,v])=>'<li><b>'+thing(k)+'</b><small>'+v.cpu+' ms'+(v.needs?.length?' · '+esc(needs(v)):'')+(v.order?' · '+T('in order for each person','en orden para cada persona'):'')+(v.poison?' · '+Math.round(v.poison*1000)/10+T('% always fail',' % siempre falla'):'')+'</small></li>').join('')+'</ul>':'')+(o.load.topics?'<h4>'+T('News','Noticias')+'</h4><ul class="erReq">'+Object.entries(o.load.topics).map(([k,v])=>'<li><b>'+thing(k)+'</b><small>'+T('starts: ','inicia: ')+v.map(thing).join(', ')+'</small></li>').join('')+'</ul>':'')+(o.load.timed?'<h4>'+T('By the clock','Por reloj')+'</h4><ul class="erReq">'+Object.entries(o.load.timed).map(([k,v])=>'<li><b>'+thing(k)+'</b><small>'+nf(v.n)+T(' a minute, nobody asks for them',' por minuto, nadie las pide')+'</small></li>').join('')+'</ul>':'')}

 // ---- what the board shows during a second
 function paint(){
  const row=sim?.ticks[t]
  for(const b of box.querySelectorAll('.erNode')){
   const x=row?.nodes[b.dataset.node],u=x?x.u:0;b.classList.toggle('hot',u>.8&&u<=.98);b.classList.toggle('full',u>.98);b.classList.toggle('down',!!x?.bad);b.classList.toggle('slow',!!x?.slow)
   b.querySelector('i').style.width=Math.min(100,u*100)+'%'
   b.querySelector('em').textContent=!x?'':x.bad&&!x.live?T('down','caída'):[x.bad?x.live+'/'+x.of:'',x.slow?T('slow','lenta'):'',x.wait?x.wait+T(' without a place',' sin lugar'):'',x.hit!==undefined?Math.round(x.hit*100)+'% '+T('hits','aciertos'):'',x.queue!==undefined?x.queue+' '+T('waiting','en espera'):u>.005?Math.round(u*100)+'%':''].filter(Boolean).join(' · ')
  }
  for(const g of box.querySelectorAll('[data-road]')){const r=row?.edges[g.dataset.road]||0,line=g.querySelector('.line');line.style.strokeWidth=row?1.5+Math.min(5,Math.log10(1+r)*2):2.5;line.style.opacity=row&&r<.001?.35:1}
  const time=$('[data-time]');time.disabled=!sim;time.max=sim?sim.ticks.length-1:60;time.value=t;$('.erTime output').textContent=t
  $('[data-play]').textContent=playing?'❚❚ '+T('Pause','Pausar'):sim&&!done?'▶ '+T('Continue','Continuar'):'▶ '+T('Run','Probar')
  live(row);const a=sel&&row?.nodes[sel],now=$('.erNow')
  if(now)now.innerHTML=a?'<h4>'+T('At this second','En este segundo')+'</h4><p>'+nf(a.rate)+' /s · '+Math.round(a.u*100)+'% '+T('used','de uso')+' · '+a.live+'/'+a.of+' '+T('working','en marcha')+'</p>'+gauges(a.use)+spark(sim.ticks.map(r=>r.nodes[sel].u),1,T('Use during the run','Uso durante la prueba')):''
  const eye=$('.erEye');if(eye)eye.innerHTML=row?sight(node(sel),row):''
 }
 // Processor, memory and disk apart: a piece can be full of one and free of the others.
 const uses=()=>[T('Processor','Procesador'),T('Memory','Memoria'),T('Disk','Disco')]
 const gauges=use=>use?.some(v=>v!==undefined)?'<ul class="erGauge">'+use.map((v,i)=>v===undefined?'':'<li><span>'+uses()[i]+'</span><i class="'+(v>.98&&i!==1?'full':'')+'" style="--w:'+Math.min(100,v*100)+'%"></i><b>'+Math.round(v*100)+'%</b></li>').join('')+'</ul>':''
 // What the people who look after the system would read at this second.
 function sight(a,row){
  const fails=sim.ticks.map(r=>o.load.flows.some(f=>r.flows[f.id].ok<.99))
  if(a?.type==='logs')return '<h4>'+T('The last lines','Las últimas líneas')+'</h4><pre class="erLines">'+esc(d.nodes.filter(b=>row.nodes[b.id]&&!isUser(b.type)&&!parts[b.type].alone).map(b=>{const x=row.nodes[b.id];return (x.bad&&!x.live?'ERROR':x.u>.98?'ERROR':x.u>.8||x.slow?'WARN ':'INFO ')+' '+b.id+' '+(x.bad&&!x.live?'connection refused':x.u>.98?'overloaded, refused '+Math.round((1-.98/x.u)*x.rate)+'/s':x.slow?'slow answer':'served '+nf(x.rate)+'/s')}).sort().join('\n'))+'</pre>'
  if(a?.type==='tracer'){const f=row.flows[flow]||Object.values(row.flows)[0],list=Object.entries(f.trace||{}).filter(([,ms])=>ms>.4),all=list.reduce((s,x)=>s+x[1],0)||1;let from=0;return '<h4>'+T('One request, step by step','Una petición, paso a paso')+'</h4><ul class="erSpan">'+list.map(([id,ms])=>{const at=from;from+=ms;return '<li><span>'+(id==='~'?T('Roads','Caminos'):esc(place(node(id)||{type:'service'})))+'</span><i style="margin-left:'+at/all*60+'%;width:'+Math.max(2,ms/all*60)+'%"></i><b>'+pt(ms)+'</b></li>'}).join('')+'</ul>'}
  if(a?.type==='alerts'){if(!d.nodes.some(b=>b.type==='monitor'))return '<p>'+T('It hears nothing: add Monitoring.','No oye nada: agrega Monitoreo.')+'</p>';const rings=[];let run=0;fails.forEach((bad,i)=>{run=bad?run+1:0;if(run===a.props.after)rings.push(i)});const now=rings.filter(i=>i<=t);return '<h4>'+T('Calls to the person on duty','Llamadas a quien está de guardia')+'</h4><p>'+(now.length?now.map(i=>i+' s').join(', '):T('None so far','Ninguna hasta ahora'))+'</p>'}
  return ''
 }
 function spark(list,top,label,bad){
  const max=Math.max(top||0,...list,1e-9),n=list.length,xy=list.map((v,i)=>(i/(n-1)*200).toFixed(1)+' '+(38-v/max*34).toFixed(1))
  return '<svg class="erSpark" viewBox="0 0 200 40" preserveAspectRatio="none" role="img" aria-label="'+esc(label)+'">'+(bad?list.map((_,i)=>bad[i]?'<rect x="'+(i/n*200).toFixed(1)+'" width="'+(200/n+.3).toFixed(1)+'" height="40" class="bad"/>':'').join(''):'')+'<path d="M'+xy.join('L')+'"/><line x1="'+t/(n-1)*200+'" x2="'+t/(n-1)*200+'" y2="40"/></svg>'
 }
 const event=l=>{const a=l.id&&node(l.id),n=a?place(a):'';return ({dark:T('The whole region goes dark: ','Se apaga toda la región: ')+tr(cities[l.id]?.[0]||''),light:T('The region is back: ','Vuelve la región: ')+tr(cities[l.id]?.[0]||''),traffic:T('Traffic ×','Tráfico ×')+l.x,calm:T('Traffic returns to normal','El tráfico vuelve a lo normal'),down:n+T(' fails',' falla'),back:n+T(' is back',' vuelve'),slow:n+T(' answers ',' responde ')+l.x+T(' times slower',' veces más lento'),cold:n+T(' restarted and is empty',' se reinició y está vacía'),full:n+T(' is full: ',' está llena: ')+l.x+'%',grow:n+T(' grows to ',' crece a ')+l.x+T(' copies',' copias'),backlog:T('Work piles up in ','Se acumula trabajo en ')+n,takeover:T('A copy of ','Una copia de ')+n+T(' takes over',' toma el mando'),loss:l.x+T(' writes were lost in ',' escrituras se perdieron en ')+n})[l.k]}
 function live(row){
  const v=$('.erLive');v.hidden=!row;if(!row)return
  const f=row.flows[flow]||Object.values(row.flows)[0],busy=d.nodes.filter(a=>row.nodes[a.id]?.use.some(v=>v!==undefined)),trace=Object.entries(f.trace||{}).filter(([,ms])=>ms>.4).sort((a,b)=>b[1]-a[1]).slice(0,6),far=o.load.flows.find(x=>x.id===flow)?.far||o.load.far||40,most=Math.max(far,...trace.map(x=>x[1]))
  v.innerHTML='<p class="erSim">'+T('Simulation. These numbers come from a model, not from real servers.','Simulación. Estos números salen de un modelo, no de servidores reales.')+'</p><div class="erScroll"><table><thead><tr><th>'+T('Request','Petición')+'</th><th>/s</th><th>'+T('Success','Éxito')+'</th><th>'+T('Mean','Media')+'</th><th>p95</th><th>p99</th><th>'+T('p95 during the run','p95 durante la prueba')+'</th></tr></thead><tbody>'+o.load.flows.map(q=>{const r=row.flows[q.id];return '<tr class="'+(q.id===flow?'on':'')+'"><th><button data-flow="'+q.id+'" aria-pressed="'+(q.id===flow)+'">'+e(q.name)+'</button></th><td>'+nf(r.in)+'</td><td class="'+(r.ok<.985?'bad':'')+'">'+(r.ok*100).toFixed(1)+'%</td><td>'+pt(r.mean)+'</td><td>'+pt(r.p95)+'</td><td>'+pt(r.p99)+'</td><td>'+spark(sim.ticks.map(k=>k.flows[q.id].p95),0,T('Time during the run. Red marks failures.','Tiempo durante la prueba. El rojo marca fallas.'),sim.ticks.map(k=>k.flows[q.id].ok<.985))+'</td></tr>'}).join('')+'</tbody></table></div>'+
  '<div class="erTwo"><div><h4>'+T('Where the time goes','A dónde se va el tiempo')+'</h4><ul class="erTrace"><li><span>'+T('Distance','Distancia')+'</span><i style="--w:'+Math.min(100,far/most*100)+'%"></i><b>≤ '+pt(far)+'</b></li>'+trace.map(([id,ms])=>'<li><span>'+(id==='~'?T('Roads between pieces','Caminos entre piezas'):esc(node(id)?place(node(id)):id))+'</span><i style="--w:'+ms/most*100+'%"></i><b>'+pt(ms)+'</b></li>').join('')+'</ul></div><div><h4>'+T('What happened','Qué pasó')+'</h4><ol class="erLog">'+(sim.log.filter(l=>l.t<=t).slice(-7).reverse().map(l=>'<li><b>'+l.t+' s</b> '+esc(event(l))+'</li>').join('')||'<li>'+T('Nothing unusual','Nada fuera de lo normal')+'</li>')+'</ol></div></div><details class="erUses"'+(shown?' open':'')+'><summary>'+T('Processor, memory and disk of each piece','Procesador, memoria y disco de cada pieza')+'</summary><div class="erScroll"><table><thead><tr><th>'+T('Piece','Pieza')+'</th>'+uses().map(u=>'<th>'+u+'</th>').join('')+'</tr></thead><tbody>'+busy.map(a=>'<tr><th>'+esc(place(a))+'</th>'+[0,1,2].map(i=>{const v=row.nodes[a.id].use[i];return '<td class="'+(v>.98&&i!==1?'bad':'')+'">'+(v===undefined?'–':Math.round(v*100)+'%')+'</td>'}).join('')+'</tr>').join('')+'</tbody></table></div><p class="erSmall">'+T('In a database or a cache, full memory is normal: it holds the popular data.','En una base o una caché, la memoria llena es normal: guarda los datos populares.')+'</p></details>'
  $('.erUses').ontoggle=ev=>shown=ev.target.open
 }
 // ---- the player
 let dots=[]
 function balls(){
  const g=$('.erDots');if(!g)return;g.innerHTML='';dots=[];if(still())return
  const row=sim.ticks[t]
  for(const r of box.querySelectorAll('[data-road]')){const v=row.edges[r.dataset.road]||0;if(v<.001||dots.length>90)continue
   const line=r.querySelector('.line'),long=line.getTotalLength(),n=Math.min(4,1+Math.floor(Math.log10(1+v)*1.4)),to=row.nodes[r.dataset.road.split('>')[1]],bad=to&&(to.u>.98||to.bad&&!to.live)
   for(let i=0;i<n;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',4);if(bad)c.setAttribute('class','bad');g.append(c);dots.push([c,line,long,i/n])}}
 }
 function tick(now){
  if(!playing||!box.isConnected)return
  const step=speed===99?0:1000/(5*speed)
  for(const [c,line,long,at] of dots){const p=line.getPointAtLength(((now/1100+at)%1)*long);c.setAttribute('cx',p.x);c.setAttribute('cy',p.y)}
  if(now-last>=step){last=now;t=speed===99?sim.ticks.length-1:t+1;if(t>=sim.ticks.length-1){t=sim.ticks.length-1;end();return}paint();balls()}
  frame=requestAnimationFrame(tick)
 }
 // After a run: which piece, alone, stops something, and what that means in a month.
 function report(){
  const v=$('.erHealth');if(only||gaps(d,o.load).length){v.hidden=true;return}
  const h=health(d,o.load),what=ids=>ids.map(id=>'“'+e(o.load.flows.find(f=>f.id===id).name)+'”').join(', ');v.hidden=false
  v.innerHTML='<h4>'+T('If one thing falls','Si cae una sola cosa')+'</h4>'+(h.single.length?'<p>'+T('These are single points of failure:','Estos son puntos únicos de falla:')+'</p><ul>'+h.single.map(s=>'<li><b>'+(s.region?T('The region ','La región ')+e(cities[s.region][0]):esc(place(node(s.id)))+' ('+s.id+')')+'</b> → '+(what(s.flows)||T('the tasks of the clock','las tareas por reloj'))+'</li>').join('')+'</ul>':'<p class="good">✓ '+T('No piece of yours can stop a request by itself.','Ninguna pieza tuya puede detener una petición por sí sola.')+'</p>')+'<h4>'+T('Estimated availability','Disponibilidad estimada')+'</h4><ul>'+o.load.flows.map(f=>{const x=h.flows[f.id];return '<li>'+e(f.name)+': '+(x.up===null?T('it already fails without any accident','ya falla sin ningún accidente'):'<b>'+(Math.floor(x.up*1e5)/1e3)+'%</b> · '+(x.down<1?T('less than 1','menos de 1'):T('about ','unos ')+Math.round(x.down))+T(' min a month without service',' min al mes sin servicio'))+'</li>'}).join('')+'</ul><p class="erSmall">'+T('A calculation with teaching values: one copy of your own is out 22 minutes a month, or 44 if nobody watches. It counts accidents, not lack of capacity.','Un cálculo con valores para aprender: una copia tuya está fuera 22 minutos al mes, o 44 si nadie vigila. Cuenta accidentes, no falta de capacidad.')+'</p>'
 }
 function end(){playing=false;done=true;cancelAnimationFrame(frame);$('.erDots').innerHTML='';paint();status(tested()?T('Experiment finished. Remove the experiments to test the goals.','Experimento terminado. Quita los experimentos para probar las metas.'):'');report();if(!tested())o.end?.(d)}
 const tested=()=>extra.length>0||scale!==1
 const work=()=>{sim=simulate(d,o.load,{events:[...(o.load.events||[]),...extra],scale})}
 function stop(){playing=false;cancelAnimationFrame(frame)}
 function play(){
  if(playing){stop();$('.erDots').innerHTML='';paint();return}
  if(!sim||done){
   const open=gaps(d,o.load);if(open.length){status(tr(o.gap(open[0])),true);return}
   if(!tested()&&o.before&&!o.before(d,play))return
   work();t=0;done=false
  }
  status('');playing=true;last=performance.now();paint();balls();frame=requestAnimationFrame(tick)
 }
 // ---- changes
 function connect(a,b){
  const bad=why(node(a),node(b));if(bad){status(tr(bad),true);return}
  if(d.links.some(l=>l[0]===a&&l[1]===b)){status(T('They are already connected.','Ya están conectadas.'));return}
  keep();d.links.push([a,b]);status(name(node(a))+' → '+name(node(b)));changed()
 }
 function add(type,x,y){
  if(d.nodes.length>=60){status(T('The board is full.','El tablero está lleno.'),true);return}
  let i=1;const l=type[0];while(node(l+i))i++
  if(x===undefined){x=360;y=30;while(d.nodes.some(a=>Math.abs(a.x-x)<W&&Math.abs(a.y-y)<H+8)){y+=H+16;if(y>420){y=30;x+=W+24}}}
  keep();d.nodes.push({id:l+i,type,x,y,props:{}});sel=l+i;changed();status(tr(parts[type].duty));$('[data-node="'+sel+'"]').focus({preventScroll:true})
 }
 // Repeats a region in another city. What had no region, like DNS, reaches both.
 function double(from,to){
  const list=d.nodes.filter(a=>a.at===from&&!isUser(a.type));if(d.nodes.length+list.length>60)return status(T('The board is full.','El tablero está lleno.'),true)
  keep();const twin={},down=Math.max(...d.nodes.map(a=>a.y))-Math.min(...list.map(a=>a.y))+H+60;for(const a of list){let i=1;const l=a.id[0];while(node(l+i))i++;twin[a.id]=l+i;const {lock,...rest}=structuredClone(a);d.nodes.push({...rest,id:l+i,at:to,y:Math.min(1400,a.y+down)})}
  for(const [a,b] of [...d.links])if(twin[b]&&(twin[a]||!node(a).at&&!isUser(node(a).type)))d.links.push([twin[a]||a,twin[b]]);else if(twin[a])d.links.push([twin[a],b])
  d=layout(clean(d));changed();status(T('The region was copied. Each copy keeps its own data, unless you connect it to the first one.','La región se copió. Cada copia guarda sus propios datos, salvo que la conectes con la primera.'))
 }
 function remove(id){const a=node(id);if(!a)return;if(held(a)){status(T('This piece must stay.','Esta pieza debe quedarse.'),true);return}keep();d.nodes=d.nodes.filter(b=>b.id!==id);d.links=d.links.filter(l=>!l.includes(id));sel=null;changed();$('.erBoard').focus({preventScroll:true})}
 function travel(a,b){if(!a.length||only)return;b.push(JSON.stringify(d));d=clean(JSON.parse(a.pop()));from=null;changed()}
 function pick(id){
  if(from!==null&&!only){if(from===''){from=id;status(T('Now choose where it goes.','Ahora elige a dónde va.'));draw();return}const a=from;from=null;if(a!==id)connect(a,id);else draw();return}
  sel=sel===id?null:id;draw()
 }
 box.onclick=ev=>{
  const q=s=>ev.target.closest(s);let b
  if(b=q('[data-add]'))return add(b.dataset.add)
  if(b=q('[data-node]')){if(moved&&ev.detail){moved=false;return}moved=false;return pick(b.dataset.node)}
  if(b=q('[data-cut]')){keep();d.links=d.links.filter(l=>l.join('>')!==b.dataset.cut);return changed()}
  if((b=q('[data-road]'))&&!only){keep();d.links=d.links.filter(l=>l.join('>')!==b.dataset.road);changed();return status(T('Connection removed. Undo brings it back.','Conexión quitada. Deshacer la recupera.'))}
  if(b=q('[data-flow]')){flow=b.dataset.flow;paint();return}
  if(q('[data-play]'))return play()
  if(q('[data-step]')){if(!sim){play();if(!sim)return}stop();$('.erDots').innerHTML='';if(t<sim.ticks.length-1)t++;if(t===sim.ticks.length-1&&!done)return end();return paint()}
  if(q('[data-reset]')){stop();sim=null;t=0;done=false;status('');$('.erDots').innerHTML='';return paint()}
  if(q('[data-clear]')){extra=[];scale=1;$('[data-load]').value='1';stop();sim=null;t=0;done=false;status(T('Experiments removed.','Experimentos quitados.'));return paint()}
  if(b=q('[data-break]')){const on=$('[data-hit]').value;if(!on||gaps(d,o.load).length)return status(T('First build a design that can run.','Primero arma un diseño que pueda funcionar.'),true);if(on[0]==='@'&&b.dataset.break!=='down')return status(T('A region can only fall.','Una región solo puede caer.'),true);extra.push({at:sim&&!done?t+1:5,for:20,on:on.replace('@',''),kind:on[0]==='@'?'region':b.dataset.break,x:10,exact:true});return again()}
  if(b=q('[data-tool]')){const k=b.dataset.tool;if(k==='undo')travel(undo,redo);if(k==='redo')travel(redo,undo);if(k==='tidy'){keep();d=layout(d);changed()}if(k==='del'&&sel)remove(sel);if(k==='link'){from=from===null?sel&&parts[node(sel).type].to.length?sel:'':null;status(from===null?'':from?T('Now choose where it goes.','Ahora elige a dónde va.'):T('Choose where the connection starts.','Elige dónde empieza la conexión.'));draw()}}
 }
 // An experiment starts at the second on the screen: the past stays equal because the model has no chance in it.
 function again(){if(!sim||done){sim=null;done=false;return play()}work();done=false;paint();if(!playing)play()}
 box.onchange=ev=>{
  const x=ev.target,a=sel&&node(sel)
  if(x.dataset.prop&&a){const k=x.dataset.prop;keep();a.props[k]=x.type==='checkbox'?x.checked:x.type==='number'?+x.value:x.value;changed();$('[data-prop="'+k+'"]')?.focus({preventScroll:true})}
  if(x.dataset.runs&&a){const on=[...box.querySelectorAll('[data-runs]:checked')].map(i=>i.dataset.runs);if(!on.length){status(T('A service must attend something.','Un servicio debe atender algo.'),true);side();return}keep();if(on.length===o.load.flows.length)delete a.runs;else a.runs=on;changed()}
  if(x.dataset.at!==undefined&&a){keep();if(x.value)a.at=x.value;else delete a.at;changed();$('[data-at]')?.focus({preventScroll:true})}
  if(x.dataset.twin!==undefined&&x.value&&a)double(a.at,x.value)
  if(x.dataset.wire){keep();d.wires={...d.wires,[x.dataset.wire]:+x.value};changed()}
  if(x.dataset.to!==undefined&&x.value&&a)connect(sel,x.value)
  if(x.dataset.speed!==undefined)speed=+x.value
  if(x.dataset.load!==undefined){const was=extra.filter(z=>z.load);const v=+x.value;extra=extra.filter(z=>!z.load);if(sim&&!done){for(const z of was){z.for=Math.max(0,t+1-z.at);if(z.for)extra.push(z)}if(v!==1)extra.push({at:t+1,for:9999,on:'',kind:'traffic',x:v,load:1})}else scale=v;if(sim&&!done)again();else status(v===1?'':T('The next run is an experiment with load ×','La próxima prueba es un experimento con carga ×')+v)}
 }
 $('[data-time]').oninput=ev=>{if(!sim)return;stop();$('.erDots').innerHTML='';t=+ev.target.value;paint()}
 // ---- dragging, by mouse, pen or finger
 let moved=false
 const field=$('.erField'),at=ev=>{const r=field.getBoundingClientRect();return [(ev.clientX-r.left)/zoom,(ev.clientY-r.top)/zoom]}
 field.onpointerdown=ev=>{
  const port=ev.target.closest('[data-port]'),b=ev.target.closest('[data-node]');if(only||ev.button||!port&&!b||from!==null)return
  const id=port?port.dataset.port:b.dataset.node,a=node(id),[x0,y0]=at(ev),ox=a.x,oy=a.y,before=JSON.stringify(d);let line=null;moved=false
  if(ev.pointerType==='touch'&&!port)return
  if(port)ev.preventDefault()
  const go=m=>{const [x,y]=at(m);if(!moved&&!port&&Math.hypot(x-x0,y-y0)<5)return
   if(port){moved=true;line??=$('.erRoads').appendChild(Object.assign(document.createElementNS('http://www.w3.org/2000/svg','path')));line.setAttribute('class','new');line.setAttribute('d','M'+(a.x+W)+' '+(a.y+H/2)+'L'+x+' '+y);return}
   moved=true;a.x=Math.min(1840,Math.max(0,ox+x-x0));a.y=Math.min(1300,Math.max(0,oy+y-y0));b.style.left=a.x+'px';b.style.top=a.y+'px'
   for(const [p,q] of d.links)if(p===id||q===id)for(const l of box.querySelectorAll('[data-road="'+p+'>'+q+'"] path'))l.setAttribute('d',road(node(p),node(q)))
   const h=$('[data-port="'+id+'"]');if(h){h.style.left=a.x+W-9+'px';h.style.top=a.y+H/2-11+'px'}}
  const up=u=>{removeEventListener('pointermove',go);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);line?.remove()
   if(port){const over=document.elementFromPoint(u.clientX,u.clientY)?.closest('[data-node]');moved=false;if(over&&box.contains(over)&&over.dataset.node!==id)connect(id,over.dataset.node);return}
   if(moved){a.x=Math.round(a.x);a.y=Math.round(a.y);undo.push(before);redo=[];o.change?.(d);$('[data-tool=undo]').disabled=false;setTimeout(()=>moved=false)}}
  addEventListener('pointermove',go);addEventListener('pointerup',up);addEventListener('pointercancel',up)
 }
 box.ondragstart=ev=>{const b=ev.target.closest('[data-add]');if(b)ev.dataTransfer.setData('text/plain','era:'+b.dataset.add)}
 $('.erBoard').ondragover=ev=>ev.preventDefault()
 $('.erBoard').ondrop=ev=>{ev.preventDefault();const k=ev.dataTransfer.getData('text/plain');if(!k.startsWith('era:')||!kit().includes(k.slice(4)))return;const [x,y]=at(ev);add(k.slice(4),Math.max(0,x-W/2),Math.max(0,y-H/2))}
 $('.erBoard').onkeydown=ev=>{
  const id=ev.target.dataset?.node,a=id&&node(id);if(only)return
  if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='z'){ev.preventDefault();return ev.shiftKey?travel(redo,undo):travel(undo,redo)}
  if(ev.key==='Escape'&&from!==null){from=null;status('');return draw()}
  if(!a)return
  const by={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[ev.key]
  if(by){ev.preventDefault();keep();a.x=Math.max(0,a.x+by[0]);a.y=Math.max(0,a.y+by[1]);o.change?.(d);return draw()}
  if(ev.key.toLowerCase()==='c'&&!ev.ctrlKey&&!ev.metaKey&&parts[a.type].to.length){from=id;status(T('Now choose where it goes.','Ahora elige a dónde va.'));return draw()}
  if(ev.key==='Delete'||ev.key==='Backspace'){ev.preventDefault();remove(id)}
 }
 draw()
 return {design:()=>clean(d),set:x=>{keep();d=clean(x);sel=null;changed()},stop,play,select:()=>sel,status,unlock:()=>{},sim:()=>sim}
}
