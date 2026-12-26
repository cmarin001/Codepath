// The frame around every page: menu, place, realm and living horizon. It reads the learner's record and never writes it.
const cpFrame=(()=>{
 const T=(en,es)=>preferences.values.language==='es'?es:en,q=s=>document.querySelector(s),small=matchMedia('(max-width:960px)')
 // [page, icon, English, Spanish]. Null opens the page; the master class has its own door.
 const groups=[
  [null,[[10,'companion','Tutor','Tutor'],[11,'map','Roadmap','Mapa'],[12,'gate','Archive','Archivo']]],
  [['Study','Estudio'],[[0,'book','Curriculum','Programa'],[1,'review','Review','Repaso'],[2,'progress','Progress','Progreso'],[9,'spark','Master class','Clase magistral'],[3,'library','Library','Biblioteca']]],
  [['Workshop','Taller'],[[7,'code','IDE','IDE'],[6,'terminal','Terminal','Terminal'],[4,'trace','Visualizer','Visualizador']]]]
 const places=groups.flatMap(g=>g[1]),realms={kingdom:['Kingdom of MOTIFF','Reino de MOTIFF'],archive:['The Archive','El Archivo'],era:['The New Era','La nueva era'],rift:['Year 2091','Año 2091']}
 const lesson=()=>/^#(module|exercise|ranked)/.test(location.hash),here=()=>page===8||lesson()?0:page,go=n=>n===9?'masterclass.open()':'go('+n+')'
 const item=([n,i,en,es],due)=>'<button type="button" class="'+(here()===n?'active':'')+'" '+(here()===n?'aria-current="page" ':'')+'onclick="cpFrame.menu(false);'+go(n)+'">'+icon(i)+'<span>'+T(en,es)+'</span>'+(n===1&&due?'<b class="cp-count">'+due+'</b>':'')+'</button>'
 // Which world the page belongs to, how it is named and whether it has room for a tall horizon.
 function where(){
  const h=location.hash,[,,en,es]=places.find(p=>p[0]===here())||[0,0,'Practice','Práctica']
  if(page===3)return {realm:'archive',hub:false,place:T(en,es)}
  if(page!==12)return {realm:'kingdom',hub:page===10&&!lesson(),place:page===8?T('Coding drills','Ejercicios de código'):T(en,es)}
  if(h.startsWith('#era'))return {realm:'era',hub:h==='#era',place:T('Designing the New Era','Diseñar la nueva era')}
  if(h.startsWith('#rift'))return {realm:'rift',hub:h==='#rift',place:T('The Fractured Timeline','La línea del tiempo rota')}
  if(h.startsWith('#motiff'))return {realm:'kingdom',hub:h==='#motiff',place:T('The Coding Adventure','La aventura del código')}
  return {realm:'archive',hub:h==='#archive',place:h==='#archive'?T('Hall of gates','Sala de las puertas'):T('SQL detective','Detective SQL')}
 }
 let due=0,scenery=null,asked=false
 // The tab, the history and a screen reader all read the title first, so it says where you are.
 function name(){const place=where().place,h1=[...document.querySelectorAll('main h1')].find(e=>e.offsetParent)?.textContent.trim(),title=[...new Set([h1,place,'Codepath'])].filter(Boolean).join(' · ');if(document.title!==title)document.title=title}
 function update(){
  const at=where(),root=document.documentElement
  root.dataset.realm=at.realm;root.dataset.view=at.hub?'hub':'work'
  const put=(el,html)=>{if(el&&el.innerHTML!==html)el.innerHTML=html}
  put(q('.cp-rail nav'),groups.map(([name,list])=>(name?'<p class="cp-group">'+T(...name)+'</p>':'')+list.map(p=>item(p,due)).join('')).join(''))
  put(q('.cp-crumbs'),'<span>'+T(...realms[at.realm])+'</span><strong>'+at.place+'</strong>')
  put(q('.cp-tabs'),[...groups[0][1],groups[1][1][0]].map(p=>item(p)).join('')+'<button type="button" id="cpMenu" aria-expanded="'+(q('.cp-rail').dataset.open==='yes')+'" aria-controls="cpRail" onclick="cpFrame.menu()">'+icon('menu')+'<span>'+T('Menu','Menú')+'</span></button>')
  name()
  q('.cp-tabs').setAttribute('aria-label',T('Main places','Lugares principales'));q('.cp-rail nav').setAttribute('aria-label',T('All places','Todos los lugares'))
  document.dispatchEvent(new CustomEvent('cp-frame'))
  if(scenery)scenery.show(at.realm)
  else if(!asked){asked=true;import('./scenery.js').then(m=>{scenery=m.open(q('.cp-horizon'),read);scenery.show(where().realm)}).catch(()=>{q('.cp-horizon').dataset.still='yes'})}
 }
 function nav(count){due=count;update()}
 // On a small screen the rail becomes a sheet: it takes the focus, closes with Escape and gives the focus back.
 function menu(open=q('.cp-rail').dataset.open!=='yes'){
  const rail=q('.cp-rail');open=open&&small.matches;if((rail.dataset.open==='yes')===open)return
  rail.dataset.open=open?'yes':'no';q('.cp-stage').inert=open;q('#cpMenu')?.setAttribute('aria-expanded',open)
  if(open)rail.querySelector('nav .active, nav button')?.focus();else if(rail.contains(document.activeElement))q('#cpMenu')?.focus()
 }
 // The account lives in the header on a wide screen and in the sheet on a small one.
 function settle(){menu(false);const box=q('#cpAccount');(small.matches?q('.cp-foot'):q('.cp-top')).prepend(box);if(!small.matches)q('.cp-top').append(box)}
 function read(key){try{return JSON.parse((globalThis.progressStore||localStorage).getItem((globalThis.accountPrefix||'')+key)||'null')}catch{return null}}
 document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon,18)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
 q('.cp-scrim').addEventListener('click',()=>menu(false))
 small.addEventListener('change',settle);settle()
 let naming=0;new MutationObserver(()=>{clearTimeout(naming);naming=setTimeout(name,150)}).observe(q('main'),{childList:true,subtree:true})
 // What a page shows while it loads, and when it cannot. The message says what happened and what is safe.
 const wait=text=>'<div class="cp-skeleton" role="status"><p>'+text+'</p><i style="--h:44px;--w:min(100%,420px)"></i><i style="--h:20px;--w:min(100%,640px)"></i><div>'+'<i style="--h:150px"></i>'.repeat(4)+'</div></div>'
 const fail=what=>'<div class="cp-empty" role="alert">'+icon(navigator.onLine?'review':'globe',28)+'<h1>'+what+'</h1><p>'+(navigator.onLine?T('The server did not send one of the files. Your progress is safe in this browser.','El servidor no envió uno de los archivos. Tu progreso está a salvo en este navegador.'):T('You are offline, and this place has not been downloaded yet. Your progress is safe in this browser.','Estás sin conexión y este lugar aún no se ha descargado. Tu progreso está a salvo en este navegador.'))+'</p><button class="primary" onclick="location.reload()">'+T('Try again','Reintentar')+'</button></div>'
 const net=()=>{const off=!navigator.onLine;let p=q('.cp-offline');if(!off)return p?.remove();if(!p){p=document.createElement('p');p.className='cp-offline';p.setAttribute('role','status');q('main').before(p)}p.textContent=T('You are offline. What you do is saved in this browser. Places you have not opened yet need the connection.','Estás sin conexión. Lo que hagas se guarda en este navegador. Los lugares que no has abierto necesitan la conexión.')}
 addEventListener('online',net);addEventListener('offline',net);net()
 return {nav,update,menu,wait,fail,refresh:()=>scenery?.refresh()}
})()
globalThis.cpFrame=cpFrame
