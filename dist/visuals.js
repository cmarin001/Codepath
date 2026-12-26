// The visual lessons of the roadmap: which ones exist, where they belong on the map and what the learner has shown.
// The player and each lesson load only when a lesson is opened. Records live inside the journey record, next to the guides.
const visuals=(()=>{
const T=(en,es)=>preferences.values.language==='es'?es:en
const list=[
 {id:'memory',file:'see-memory.js',mins:12,title:'Values, references and memory|Valores, referencias y memoria',line:'Change one array and watch two names change.|Cambia un arreglo y mira cómo cambian dos nombres.',topics:['Variables','Variables and Scopes','val vs var','Arrays in Kotlin','Memory Management']},
 {id:'growth',file:'see-growth.js',mins:12,title:'Big O and growth|Big O y crecimiento',line:'Double the data and count the work.|Duplica los datos y cuenta el trabajo.',topics:['Big O','Asymptotic Notation','Complexity Classes']},
 {id:'sort',file:'see-sort.js',mins:14,title:'Merge sort, step by step|Merge sort paso a paso',line:'Split, compare the fronts, put back.|Divide, compara los primeros y devuelve.',topics:['Merge Sort','Recursion and Tail Recursion']},
 {id:'tree',file:'see-tree.js',mins:13,title:'Search trees|Árboles de búsqueda',line:'Drag the numbers and the tree takes a new shape.|Arrastra los números y el árbol cambia de forma.',topics:['Binary Search Tree','Binary Tree','Tree Traversal','Balanced Trees']},
 {id:'path',file:'see-path.js',mins:14,title:'The cheapest route|La ruta más barata',line:'Change the tolls and send a traveller across the map.|Cambia los peajes y envía a un viajero por el mapa.',topics:['Graph','Breadth First Search','Dijkstra\'s Algorithm']},
 {id:'join',file:'see-join.js',mins:14,title:'SQL joins|Uniones en SQL',line:'See which rows find a partner, and which do not.|Mira qué filas encuentran pareja y cuáles no.',topics:['JOIN','Join Optimization']},
 {id:'once',file:'see-once.js',mins:15,title:'Paying once: idempotency|Pagar una sola vez: idempotencia',line:'Lose an answer and see who pays twice.|Pierde una respuesta y mira quién paga dos veces.',topics:['Idempotent Operations']},
 {id:'cert',file:'see-cert.js',mins:15,title:'How a browser trusts a certificate|Cómo confía un navegador en un certificado',line:'Break a certificate and find the check that notices.|Rompe un certificado y busca qué comprobación lo nota.',topics:['HTTPS','SSL/TLS']}
]
for(const p of visualPacks)for(const [id,mins,title,line,topics] of p.lessons)list.push({id,file:p.file,mins,title,line,topics})
const byId=Object.fromEntries(list.map(l=>[l.id,l]))
// Every topic of the map that a lesson shows gets a link to it: 'v:memory'.
for(const l of list)for(const t of l.topics){
 const homes=curriculum.modules.filter(m=>m.topics[t]);if(!homes.length)throw Error('No topic '+t)
 for(const m of homes)m.topics[t].push('v:'+l.id)
}
const records=()=>journey.load().visuals??={}
const evidence=id=>{const r=records()[id]||{};return {passed:!!r.passed,recalled:r.level>=2,due:!!r.passed&&r.due<=Date.now(),weak:!!r.weak}}
let at,player,open
const styles=href=>document.querySelector('link[href="'+href+'"]')?null:new Promise((ok,no)=>{const l=Object.assign(document.createElement('link'),{rel:'stylesheet',href,onload:ok,onerror:()=>{l.remove();no()}});document.head.append(l)})
async function show(id){
 journey.close();journey.halt();guides.close();player?.leave()
 if(page!==11){page=11;render()}
 at=open=id;history.replaceState(null,'',location.pathname+location.search+'#see-'+id)
 if(members.wall('see-'+id))return
 main.innerHTML='<section id="sv">'+cpFrame.wait(T('Opening the lesson…','Abriendo la lección…'))+'</section>'
 try{
  const [see,lesson]=await Promise.all([import('./see.js'),import('./'+byId[id].file),styles('see.css')])
  if(at!==id||page!==11)return
  player=see;see.show({root:main,info:byId[id],lesson:list.indexOf(byId[id])<8?lesson.default:{...lesson.default[id],id},record:records()[id]??={at:'context',level:0},next:list[list.indexOf(byId[id])+1]})
 }catch(e){console.error(e);if(at===id&&page===11)main.innerHTML='<section id="sv">'+cpFrame.fail(T('The lesson did not open.','La lección no abrió.'))+'</section>'}
}
const mark=e=>e.due||e.weak?'↻':e.recalled?'★':e.passed?'✓':icon('play',18)
// 'done of all' for each subject, and a search over everything. The list is long, so subjects stay closed until they are needed.
const plainText=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const card=l=>'<li><button data-see="'+l.id+'"><span aria-hidden="true">'+mark(evidence(l.id))+'</span>'+members.mark('see-'+l.id)+'<b>'+esc(journey.tr(l.title))+'</b><small>'+esc(journey.tr(l.line))+'</small></button></li>'
const groups=()=>[{file:'',name:'Long lessons: start here|Lecciones largas: empieza aquí',ids:list.slice(0,8)},...visualPacks.map(p=>({...p,ids:p.lessons.map(l=>byId[l[0]])}))]
function shelf(find=''){
 const words=plainText(find).split(/\s+/).filter(Boolean)
 if(words.length){
  const hits=list.filter(l=>{const s=plainText(l.title+' '+l.line+' '+l.topics.join(' '));return words.every(w=>s.includes(w))})
  return '<p role="status">'+hits.length+' '+(hits.length===1?T('lesson found','lección encontrada'):T('lessons found','lecciones encontradas'))+'</p><ul>'+hits.map(card).join('')+'</ul>'
 }
 const last=list.find(l=>l.id===open)
 return groups().map((g,i)=>'<details '+(last?g.ids.includes(last)?'open':'':i?'':'open')+'><summary><b>'+esc(journey.tr(g.name))+'</b> <small>'+g.ids.filter(l=>evidence(l.id).passed).length+' '+T('of','de')+' '+g.ids.length+'</small></summary><ul>'+g.ids.map(card).join('')+'</ul></details>').join('')
}
globalThis.addEventListener?.('input',ev=>{if(ev.target.id==='seeFind')document.querySelector('.rmShelf').innerHTML=shelf(ev.target.value)})
const strip=()=>'<section class="rmSee" aria-labelledby="rmSeeName"><div class="rmSeeTop"><h2 id="rmSeeName">'+T('See it working','Míralo funcionar')+'</h2><p>'+list.length+' '+T('lessons you can pause, change and break.','lecciones que puedes pausar, cambiar y romper.')+'</p><label for="seeFind">'+T('Search a topic','Busca un tema')+'</label><input id="seeFind" type="search" autocomplete="off" placeholder="'+T('cache, deadlock, DNS…','caché, deadlock, DNS…')+'"></div><div class="rmShelf">'+shelf()+'</div></section>'
return {list,packs:visualPacks,byId,records,evidence,show,strip,active:()=>!!at&&!!main.querySelector('#sv'),lang:()=>show(at),close:()=>{at=null;player?.leave()}}
})()
globalThis.visuals=visuals
