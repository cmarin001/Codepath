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
const byId=Object.fromEntries(list.map(l=>[l.id,l]))
// Every topic of the map that a lesson shows gets a link to it: 'v:memory'.
for(const l of list)for(const t of l.topics){
 const homes=curriculum.modules.filter(m=>m.topics[t]);if(!homes.length)throw Error('No topic '+t)
 for(const m of homes)m.topics[t].push('v:'+l.id)
}
const records=()=>journey.load().visuals??={}
const evidence=id=>{const r=records()[id]||{};return {passed:!!r.passed,recalled:r.level>=2,due:!!r.passed&&r.due<=Date.now(),weak:!!r.weak}}
let at,player
const styles=href=>document.querySelector('link[href="'+href+'"]')?null:new Promise((ok,no)=>{const l=Object.assign(document.createElement('link'),{rel:'stylesheet',href,onload:ok,onerror:()=>{l.remove();no()}});document.head.append(l)})
async function show(id){
 journey.close();journey.halt();guides.close();player?.leave()
 if(page!==11){page=11;render()}
 at=id;history.replaceState(null,'',location.pathname+location.search+'#see-'+id)
 main.innerHTML='<section id="sv">'+cpFrame.wait(T('Opening the lesson…','Abriendo la lección…'))+'</section>'
 try{
  const [see,lesson]=await Promise.all([import('./see.js'),import('./'+byId[id].file),styles('see.css')])
  if(at!==id||page!==11)return
  player=see;see.show({root:main,info:byId[id],lesson:lesson.default,record:records()[id]??={at:'context',level:0},next:list[list.indexOf(byId[id])+1]})
 }catch(e){console.error(e);if(at===id&&page===11)main.innerHTML='<section id="sv">'+cpFrame.fail(T('The lesson did not open.','La lección no abrió.'))+'</section>'}
}
const mark=e=>e.due||e.weak?'↻':e.recalled?'★':e.passed?'✓':icon('play',18)
const strip=()=>'<section class="rmSee" aria-labelledby="rmSeeName"><h2 id="rmSeeName">'+T('See it working','Míralo funcionar')+'</h2><p>'+T('Lessons you can pause, change and break.','Lecciones que puedes pausar, cambiar y romper.')+'</p><ul>'+list.map(l=>'<li><button data-see="'+l.id+'"><span aria-hidden="true">'+mark(evidence(l.id))+'</span><b>'+esc(journey.tr(l.title))+'</b><small>'+esc(journey.tr(l.line))+'</small></button></li>').join('')+'</ul></section>'
return {list,byId,records,evidence,show,strip,active:()=>!!at&&!!main.querySelector('#sv'),lang:()=>show(at),close:()=>{at=null;player?.leave()}}
})()
globalThis.visuals=visuals
