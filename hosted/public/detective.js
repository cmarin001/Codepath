// The SQL investigation: scenes, clues, questions, accusation and ending. Data in detective-cases.js, database in detective-db.js.
import {cases} from './detective-cases.js'
import {scene,spots} from './detective-scenes.js'
let x,state,c,at,db,drafts={},pending=[],misses=0,hints=0,busy=false,turn=0,visit=0
const names=['ember','moss','vesper','nova','mango','limon']
const T=(...a)=>x.T(...a),e=s=>x.esc(x.tr(s)),still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const file=()=>state.cases[c.id]??={clues:[],sql:[]}
const closed=id=>!!state.cases[id]?.closed
const $=s=>x.root.querySelector(s)
const who=n=>n==='pet'?realmRules.tales[x.hero][0]:x.tr(n)

// ---- the database worker. A query that does not end is stopped by ending the worker.
function connect(){
 const worker=new Worker(new URL('./detective-db.js',import.meta.url),{type:'module'}),waiting=new Map()
 let n=0,fail
 const ready=new Promise((ok,no)=>{fail=no;worker.onmessage=({data})=>{
  if(data.ready)ok();else if(data.broken)no(Error(data.broken))
  else{const w=waiting.get(data.id);waiting.delete(data.id);clearTimeout(w.timer);data.error?w.no(Error(data.error)):w.ok(data.value)}
 };worker.onerror=()=>no(Error('worker'))})
 ready.catch(()=>{})
 const stop=()=>{worker.terminate();fail(Error('stopped'));for(const w of waiting.values()){clearTimeout(w.timer);w.no(Error('slow'))}waiting.clear()}
 const call=async(name,...args)=>{await ready;return new Promise((ok,no)=>{const id=++n;waiting.set(id,{ok,no,timer:setTimeout(()=>{if(db===api)db=null;stop()},12000)});worker.postMessage({id,call:name,args})})}
 const api={call,stop,ready,at:''}
 return api
}
async function open(){
 db??=connect()
 const mine=db
 if(mine.at!==c.id){
  await mine.call('open',{dialect:c.dialect,seed:c.seed})
  for(const list of file().sql)for(const s of list)await mine.call('run',s)
  mine.at=c.id;pending=[]
 }
 return mine
}

// ---- pages
export function show(context){
 const same=x&&c&&context.id===c.id;x=context;state=x.load();visit++
 c=cases.find(k=>k.id===x.id)
 if(!c)return hub()
 if(!same){at=null;turn=0;misses=hints=0}
 play()
}
export function leave(){visit++;db?.stop();db=null;at=null}
const go=id=>{history.pushState(null,'',location.pathname+location.search+(id?'#case-'+id:'#archive'));show({...x,id});scrollTo(0,0)}
function hub(){
 const next=cases.find(k=>!closed(k.id)),n=cases.filter(k=>closed(k.id)).length
 x.root.innerHTML='<section id="dt" translate="no"><div class="dtHub"><p class="dtKick">'+T('The big game','El gran juego')+'</p><h1>'+T('The Erased Archive','El Archivo Borrado')+'</h1>'+
 '<p class="dtLead">'+T('The gray folder fell, but every night at 3:17 more names disappear. You and ','La carpeta gris cayó, pero cada noche a las 3:17 desaparecen más nombres. Tú y ')+'<b>'+x.esc(who('pet'))+'</b>'+T(' are going to bring them back. Each door is a game. Behind this one, you investigate with SQL.',' van a traerlos de vuelta. Cada puerta es un juego. Detrás de esta se investiga con SQL.')+'</p>'+
 '<div class="dtDoors"><div class="dtDoor open"><i aria-hidden="true">🔎</i><b>'+T('SQL detective','Detective SQL')+'</b><span>'+n+' / '+cases.length+' '+T('cases closed','casos cerrados')+'</span></div>'+
 [1,2,3].map(()=>'<div class="dtDoor"><i aria-hidden="true">🔒</i><b>'+T('Sealed door','Puerta sellada')+'</b><span>'+T('Its story is not written yet','Su historia aún no está escrita')+'</span></div>').join('')+'</div>'+
 '<h2>'+T('Case files','Expedientes')+'</h2><ol class="dtCases">'+cases.map((k,i)=>{const done=closed(k.id),now=k===next,started=!!state.cases[k.id],lock=!done&&!now&&!started
  return '<li class="'+(done?'done':now?'now':'')+'"><button data-case="'+k.id+'"><span class="dtNo">'+(i+1)+'</span><span><b>'+e(k.title)+'</b><small>'+e(k.where)+'</small><small class="dtLearn">'+e(k.learn)+'</small></span><em>'+(done?'✓ '+e(k.gain):now?T('Investigate →','Investigar →'):started?T('Continue →','Continuar →'):lock?T('Later in the story','Más adelante en la historia'):'')+'</em></button></li>'}).join('')+'</ol>'+
 '<p class="dtSmall">'+T('Cases 1 to 5 use SQL that runs on a real PostgreSQL inside your browser. Cases 6 and 7 use Oracle syntax. The first time it downloads about 6 MB. You can open any case, but the story goes in order.','Los casos 1 a 5 usan SQL que corre en un PostgreSQL real dentro de tu navegador. Los casos 6 y 7 usan la sintaxis de Oracle. La primera vez descarga unos 6 MB. Puedes abrir cualquier caso, pero la historia va en orden.')+'</p></div></section>'
 x.root.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>go(b.dataset.case))
}
const phase=()=>{const f=file();return at||(f.closed?'end':!f.met?'intro':f.clues.length<3?'look':f.sql.length<c.steps.length?'ask':'accuse')}
function play(){
 const p=phase(),f=file(),n=cases.indexOf(c)
 x.root.innerHTML='<section id="dt" translate="no" class="dt-'+p+'"><nav class="dtTop"><button class="outline" data-hub>← '+T('Archive','Archivo')+'</button><span>'+T('Case','Caso')+' '+(n+1)+' · '+e(c.learn)+'</span></nav><h1>'+e(c.title)+'</h1>'+
 '<div class="dtGame"><div class="dtLeft"><div class="dtScene '+(p==='end'?'lit':p==='look'||p==='intro'?'dark':'calm')+'"><svg viewBox="0 0 800 450" role="img" aria-label="'+e(c.where)+'">'+scene(c.scene)+'</svg><div class="dtNight" aria-hidden="true"></div>'+
 '<img class="dtPet" src="pet-'+names[x.hero]+'.webp" alt="">'+
 (p==='look'?c.clues.map(([id,name])=>'<button class="dtSpot '+(f.clues.includes(id)?'seen':'')+'" style="left:'+spots[id][0]/8+'%;top:'+spots[id][1]/4.5+'%" data-clue="'+id+'"><span>'+e(name)+'</span></button>').join(''):'')+
 '<p class="dtWhere">'+e(c.where)+'</p></div>'+board(f)+'</div><div class="dtPanel" id="dtPanel" tabindex="-1"></div></div></section>'
 $('[data-hub]').onclick=()=>go('')
 const box=$('.dtScene')
 box.onpointermove=ev=>{const r=box.getBoundingClientRect();box.style.setProperty('--x',(ev.clientX-r.left)/r.width*100+'%');box.style.setProperty('--y',(ev.clientY-r.top)/r.height*100+'%')}
 ;({intro,look,ask,accuse,end})[p]()
}
const cards=f=>[...c.clues.filter(k=>f.clues.includes(k[0])).map(k=>[k[1],k[2],'clue']),...c.steps.slice(0,f.sql.length).map((s,i)=>[T('Proof','Prueba')+' '+(i+1),s.found,'proof'])]
function board(f){
 const list=cards(f)
 return '<section class="dtBoard" aria-label="'+T('Evidence board','Tablero de pruebas')+'"><h2>'+T('Evidence','Pruebas')+'</h2>'+(list.length?'<ul>'+list.map(([a,b,k])=>'<li class="'+k+'"><b>'+e(a)+'</b><p>'+e(b)+'</p></li>').join('')+'</ul>':'<p class="dtSmall">'+T('Still empty.','Todavía vacío.')+'</p>')+'</section>'
}
const line=([w,t])=>'<p class="'+(w?'dtSay':'dtStage')+'">'+(w?'<b>'+x.esc(who(w))+'</b> ':'')+e(t)+'</p>'
// Lines appear one by one. The same button carries both the opening and the ending.
function talk(lines,last,done){
 const panel=$('#dtPanel')
 panel.innerHTML='<div class="dtTalk" aria-live="polite">'+lines.slice(0,turn+1).map(line).join('')+'</div><p><button class="primary" id="dtNext">'+(turn<lines.length-1?T('Continue','Continuar'):last)+' →</button>'+(turn<lines.length-1?' <button class="outline" id="dtSkip">'+T('Skip','Saltar')+'</button>':'')+'</p>'
 $('#dtNext').onclick=()=>{if(turn<lines.length-1){turn++;talk(lines,last,done);$('#dtNext').focus()}else done()}
 const skip=$('#dtSkip');if(skip)skip.onclick=()=>{turn=lines.length-1;talk(lines,last,done);$('#dtNext').focus()}
}
function intro(){
 // The engine is large, so it starts loading while the story is read.
 open().catch(()=>{})
 talk(c.intro,T('Look around','Mirar alrededor'),()=>{file().met=true;x.save(state);turn=0;at=null;play();$('.dtSpot').focus({preventScroll:true})})
}
function look(){
 const f=file(),left=3-f.clues.length
 const draw=(id)=>{const k=c.clues.find(k=>k[0]===id)
  $('#dtPanel').innerHTML=(k?'<article class="dtNote"><h2>'+e(k[1])+'</h2><p>'+e(k[2])+'</p></article>':'<h2>'+T('Search the scene','Registra la escena')+'</h2><p>'+T('It is dark. Move your light and open the three clues.','Está oscuro. Mueve tu luz y abre las tres pistas.')+'</p>')+
  '<p class="dtSmall" role="status">'+T('Clues: ','Pistas: ')+file().clues.length+' / 3</p>'+(file().clues.length===3?'<button class="primary" id="dtGo">'+T('Turn on the light and open the records','Encender la luz y abrir los registros')+' →</button>':'')
  const b=$('#dtGo');if(b)b.onclick=()=>{at=null;play();$('#dtPanel').focus({preventScroll:true})}}
 draw()
 x.root.querySelectorAll('.dtSpot').forEach(b=>b.onclick=()=>{
  const g=file(),id=b.dataset.clue;at='look'
  if(!g.clues.includes(id)){g.clues.push(id);x.save(state)}
  b.classList.add('seen');draw(id);$('.dtBoard').outerHTML=board(g);$('.dtBoard li:last-child')?.classList.add('new')
 })
}
const said={
 more:['Too many rows. Some condition is missing.|Sobran filas. Falta alguna condición.'],fewer:['Some rows are missing. A condition may be too strict.|Faltan filas. Quizá una condición es demasiado estricta.'],
 order:['The right rows in another order. Look at ORDER BY.|Las filas correctas en otro orden. Mira ORDER BY.'],values:['The number of rows is right, but the values are not the ones I asked for. Check the columns.|El número de filas está bien, pero los valores no son los que pedí. Revisa las columnas.'],
 luck:['That matches today’s data, but it would fail if a new row arrived. Ask the tables instead of writing the answer.|Eso coincide con los datos de hoy, pero fallaría si llegara una fila nueva. Pregunta a las tablas en vez de escribir la respuesta.'],
 select:['It ran. To answer this question I need one SELECT.|Funcionó. Para responder esta pregunta necesito un solo SELECT.'],missing:['I can’t find what I asked for yet. Check the name and the parameters.|Todavía no encuentro lo que pedí. Revisa el nombre y los parámetros.'],
 years:['The function answers, but the number of years is not right.|La función responde, pero el número de años no es correcto.'],reopen:['After calling reopen(3), only file 3 should be open.|Después de llamar a reopen(3), solo el expediente 3 debe quedar open.'],
 history:['The change is there, but the row in history is missing or different.|El cambio está, pero la fila de history falta o es distinta.'],loop:['Some files are still erased.|Todavía quedan expedientes erased.'],
 guard:['I tried to delete a file and nothing stopped me.|Intenté borrar un expediente y nada me detuvo.'],guard2:['Now it blocks other changes too. It must only stop deletions.|Ahora también bloquea otros cambios. Solo debe detener los borrados.'],
 synonym:['The name visitors does not reach the seven visits yet.|El nombre visitors todavía no llega a las siete visitas.'],visits:['The function answers, but the count is not right for some file.|La función responde, pero la cuenta falla con algún expediente.'],
 restore:['I called restore_name(5, …) and the files are not as they should be.|Llamé a restore_name(5, …) y los expedientes no quedaron como deben.'],open:['open_files should count the files with status open.|open_files debe contar los expedientes con status open.'],
 welcome:['welcome should restore the name and leave one row welcome in history.|welcome debe restaurar el nombre y dejar una fila welcome en history.'],elias:['File 1 does not have his full name yet. Read the letter again.|El expediente 1 aún no tiene su nombre completo. Lee otra vez la carta.']}
const problems={routine:['I expected a header, IS, BEGIN and END.|Esperaba una cabecera, IS, BEGIN y END.'],return:['A function says RETURN and its type in the header. A procedure does not.|Una función dice RETURN y su tipo en la cabecera. Un procedimiento no.'],end:['One BEGIN, IF or LOOP has no END.|A algún BEGIN, IF o LOOP le falta su END.'],package:['I could not read that package. This page understands functions and procedures inside it.|No pude leer ese paquete. Esta página entiende funciones y procedimientos dentro de él.']}
function table(t){
 return '<div class="dtWide" tabindex="0"><table><thead><tr>'+t.fields.map(f=>'<th>'+x.esc(f)+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(r=>'<tr>'+r.map(v=>'<td>'+(v===null?'<i>null</i>':x.esc(typeof v==='object'?JSON.stringify(v):v))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="dtSmall">'+t.total+' '+(t.total===1?T('row','fila'):T('rows','filas'))+(t.total>t.rows.length?' · '+T('showing the first 200','se muestran las primeras 200'):'')+'</p>'
}
function ask(){
 const f=file(),i=f.sql.length,s=c.steps[i],panel=$('#dtPanel'),id=c.id+i
 panel.innerHTML='<p class="dtKick">'+T('Question','Pregunta')+' '+(i+1)+' / '+c.steps.length+'</p><p class="dtAsk">'+e(s.ask)+'</p><details class="dtTables"><summary>'+T('Tables of this case','Tablas de este caso')+'</summary><div id="dtTables">…</div></details>'+
 '<label for="dtSql">'+(c.dialect==='oracle'?'Oracle SQL':'SQL')+'</label><textarea id="dtSql" maxlength="20000" spellcheck="false" autocapitalize="off" autocomplete="off" rows="'+Math.min(16,Math.max(6,(drafts[id]??s.starter??'').split('\n').length+1))+'"></textarea>'+
 '<div class="dtActs"><button class="primary" id="dtRun">▶ '+T('Run','Ejecutar')+'</button><button class="outline" id="dtHint">'+T('Hint','Pista')+'</button><button class="outline" id="dtReset">'+T('Restore the data','Restaurar los datos')+'</button><small>Ctrl + Enter</small></div>'+
 '<div id="dtOut" role="status"></div><div id="dtHints"></div>'+(c.dialect==='oracle'?real():'')
 const area=$('#dtSql'),out=$('#dtOut'),mine=visit;area.value=drafts[id]??s.starter??''
 area.oninput=()=>{drafts[id]=area.value}
 area.onkeydown=ev=>{if(ev.key==='Enter'&&(ev.ctrlKey||ev.metaKey)){ev.preventDefault();run()}}
 const help=()=>{$('#dtHints').innerHTML=s.hints.slice(0,hints).map(h=>'<p class="dtHelp">💡 '+e(h)+'</p>').join('')+(hints>2?'<div class="dtHelp"><p>'+T('One way to do it. Read it, then write it yourself:','Una forma de hacerlo. Léela y luego escríbela tú:')+'</p><pre>'+x.esc(s.show||s.answer)+'</pre></div>':'');$('#dtHint').textContent=hints<2?T('Hint','Pista'):T('Show a solution','Mostrar una solución');$('#dtHint').disabled=hints>2}
 help();$('#dtHint').onclick=()=>{hints++;help()}
 const tables=()=>open().then(d=>d.call('tables')).then(rows=>{if(mine===visit&&$('#dtTables'))$('#dtTables').innerHTML='<dl>'+rows.map(([n,cols])=>'<dt>'+x.esc(n)+'</dt><dd>'+x.esc(cols.replace(/\bint4\b/g,'integer').replace(/\bbpchar\b/g,'char'))+'</dd>').join('')+'</dl>'})
 const wait=T('Opening the case database… The first time takes a few seconds.','Abriendo la base del caso… La primera vez tarda unos segundos.')
 const trouble=err=>{if(mine!==visit||!out.isConnected)return;out.innerHTML='<p class="dtBad" role="alert">'+(err.message==='slow'||err.message==='stopped'?T('That query was still running after 12 seconds, so I stopped it. A loop or a join without a condition may never end. Your proofs are safe.','Esa consulta seguía corriendo tras 12 segundos y la detuve. Un bucle o una unión sin condición pueden no acabar nunca. Tus pruebas están a salvo.'):T('The case database did not open. Check your connection and press Run again.','La base del caso no abrió. Revisa tu conexión y pulsa Ejecutar otra vez.'))+'</p>';if(err.message!=='slow'){db?.stop();db=null}}
 if(!db||db.at!==c.id){out.innerHTML='<p>'+wait+'</p>';open().then(()=>{if(mine===visit&&out.textContent===wait)out.innerHTML=''}).then(tables).catch(trouble)}else tables().catch(trouble)
 $('#dtReset').onclick=async()=>{if(busy)return;busy=true;try{if(db)db.at='';await open();await tables();if(mine===visit)out.innerHTML='<p>'+T('The data is as it was at the start of this question.','Los datos están como al empezar esta pregunta.')+'</p>'}catch(err){trouble(err)}finally{busy=false}}
 $('#dtRun').onclick=run
 async function run(){
  const sql=area.value
  if(busy||!sql.trim())return
  busy=true;$('#dtRun').disabled=true;out.innerHTML='<p>'+(db?.at===c.id?T('Running…','Ejecutando…'):wait)+'</p>'
  try{
   const d=await open(),r=await d.call('run',sql)
   if(mine!==visit)return
   if(r.error){
    misses++;const known=r.error.match(/^oracle:(\w+)/)
    out.innerHTML='<div class="dtBad"><b>'+T('The database answers:','La base responde:')+'</b><pre>'+(known?e(problems[known[1]][0]):x.esc(r.error+(r.hint?'\n'+r.hint:'')))+'</pre></div>';globalThis.saga?.react?.('retry');return
   }
   if(!r.tables.length||r.changed)pending.push(sql)
   const miss=await d.call('check',s,sql,r.notices)
   if(mine!==visit)return
   const shown=(r.notices.length?'<pre class="dtPrint">'+x.esc(r.notices.join('\n'))+'</pre>':'')+r.tables.map(table).join('')+(r.tables.length||r.notices.length?'':'<p>'+T('Done.','Hecho.')+(r.changed?' '+r.changed+' '+T('rows changed.','filas cambiadas.'):'')+'</p>')
   if(miss){misses++;out.innerHTML=shown+'<p class="dtMiss">'+e(said[miss][0])+'</p>';if(misses>2&&!hints){hints=1;help()}return}
   f.sql.push(pending.splice(0));delete drafts[id];misses=hints=0
   const kept=x.save(state)
   globalThis.saga?.react?.('win')
   out.innerHTML=shown+'<div class="dtFound"><b>'+T('Proof found','Prueba encontrada')+'</b><p>'+e(s.found)+'</p>'+(kept?'':'<p>'+T('It could not be saved on this device.','No se pudo guardar en este dispositivo.')+'</p>')+'<button class="primary" id="dtMore">'+(f.sql.length<c.steps.length?T('Next question','Siguiente pregunta'):T('I know who it was','Ya sé quién fue'))+' →</button></div>'
   $('.dtBoard').outerHTML=board(f);$('.dtBoard li:last-child').classList.add('new')
   $('#dtHint').disabled=$('#dtReset').disabled=true;area.readOnly=true
   $('#dtMore').onclick=()=>{at=null;play();$('#dtPanel').focus({preventScroll:true})};$('#dtMore').focus({preventScroll:true})
  }catch(err){trouble(err)}finally{busy=false;const b=$('#dtRun');if(b&&mine===visit)b.disabled=!!$('#dtMore')}
 }
}
function real(){
 setTimeout(()=>{const b=$('#dtCopy');if(b)b.onclick=async()=>{const text=c.seed+'\n\n'+c.steps.slice(0,file().sql.length).filter(s=>s.show).map(s=>s.show).join('\n\n');try{await navigator.clipboard.writeText(text);b.textContent=T('Copied ✓','Copiado ✓')}catch{$('#dtScript').textContent=text;$('#dtScript').hidden=false}}})
 return '<details class="dtReal"><summary>'+T('Use the real Oracle Database','Usar la base Oracle real')+'</summary><p>'+T('This page translates the Oracle syntax of these cases and runs it on PostgreSQL. It does not know all of Oracle. To do the same case on a real Oracle Database, copy the data and paste it into FreeSQL, Oracle’s free website. Creating tables, triggers or packages there needs a free Oracle account. Your progress is only recorded here.','Esta página traduce la sintaxis de Oracle de estos casos y la ejecuta en PostgreSQL. No conoce todo Oracle. Para hacer el mismo caso en una base Oracle real, copia los datos y pégalos en FreeSQL, el sitio gratuito de Oracle. Crear allí tablas, triggers o paquetes requiere una cuenta gratuita de Oracle. Tu avance solo se registra aquí.')+'</p><p><button class="outline" id="dtCopy">'+T('Copy the case data','Copiar los datos del caso')+'</button> <a href="https://freesql.com/worksheet/" target="_blank" rel="noopener noreferrer">'+T('Open FreeSQL','Abrir FreeSQL')+' ↗</a></p><pre id="dtScript" hidden></pre></details>'
}
function accuse(){
 const n=cases.indexOf(c),list=c.accuse.options.map((o,i)=>[o,i]),tried=file().tried??=[]
 list.push(...list.splice(0,(n*3+1)%list.length))
 $('#dtPanel').innerHTML='<h2>'+e(c.accuse.ask)+'</h2><p>'+T('Look at the evidence board before you speak. An accusation needs proof.','Mira el tablero antes de hablar. Una acusación necesita pruebas.')+'</p><div class="dtSuspects">'+list.map(([o,i])=>'<button data-who="'+i+'" '+(tried.includes(i)?'disabled':'')+'>'+e(o[0])+'</button>').join('')+'</div><div id="dtWhy" role="status"></div>'
 x.root.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.who,why=c.accuse.options[i][1]
  if(why){tried.push(i);x.save(state);b.disabled=true;$('#dtWhy').innerHTML='<p class="dtMiss"><b>'+x.esc(who('pet'))+'</b> '+e(why)+'</p>';globalThis.saga?.react?.('retry');return}
  file().closed=Date.now();x.save(state);turn=0;at='end';globalThis.saga?.react?.('win');play();$('#dtPanel').focus({preventScroll:true})
 })
}
function end(){
 const n=cases.indexOf(c),box=$('.dtScene')
 const finish=()=>{
  box.insertAdjacentHTML('beforeend','<div class="dtStamp"><span>'+T('Case closed','Caso cerrado')+'</span></div><div class="dtName" aria-label="'+e(c.gain)+'">'+[...x.tr(c.gain)].map((ch,i)=>'<i aria-hidden="true" style="--i:'+i+'">'+(ch===' '?'&nbsp;':x.esc(ch))+'</i>').join('')+'</div>'+(still()?'':'<div class="dtPapers" aria-hidden="true">'+Array.from({length:14},(_,i)=>'<i style="--i:'+i+';--l:'+(i*37%100)+'%"></i>').join('')+'</div>'))
  const next=cases[n+1]
  $('#dtPanel').insertAdjacentHTML('beforeend','<div class="dtActs">'+(next?'<button class="primary" id="dtThen">'+T('Next case','Siguiente caso')+': '+e(next.title)+' →</button>':'<p><b>'+T('The archive is complete. Behind the shelves you hear three more doors. They will open when their story is written.','El archivo está completo. Detrás de las repisas se oyen tres puertas más. Se abrirán cuando se escriba su historia.')+'</b></p>')+'<button class="outline" id="dtAgain">'+T('Investigate again','Investigar otra vez')+'</button></div>')
  if(next)$('#dtThen').onclick=()=>go(next.id)
  $('#dtAgain').onclick=()=>{const f=file();state.cases[c.id]={clues:[],sql:[],before:f.closed};if(db)db.at='';at=null;turn=0;x.save(state);play();scrollTo(0,0)}
  $(next?'#dtThen':'#dtAgain').focus({preventScroll:true})
 }
 talk(c.finale,T('Close the case','Cerrar el caso'),()=>{$('#dtNext').parentElement.remove();finish();box.scrollIntoView({block:'center',behavior:still()?'auto':'smooth'})})
}
