// The SQL investigation: scenes, clues, questions, accusation and ending. Data in detective-cases.js, database in detective-db.js.
import {cases} from './detective-cases.js'
import {level,levelId,size,total,volumes} from './detective-levels.js'
import {scene,spots} from './detective-scenes.js'
let x,state,c,at,db,drafts={},pending=[],misses=0,hints=0,busy=false,turn=0,visit=0
const names=['ember','moss','vesper','nova','mango','limon']
const T=(...a)=>x.T(...a),e=s=>x.esc(x.tr(s)),still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const file=()=>state.cases[c.id]??={clues:[],sql:[]}
const closed=id=>!!state.cases[id]?.closed
// Render one volume at a time. The other cases need neither DOM nodes nor databases.
const cleared=n=>closed(levelId(n))||!!state.cases[levelId(n)]?.before
function nightProgress(){
 let solved=0,first
 for(let n=1;n<=total;n++){
  if(cleared(n))solved++
  else first??=n
 }
 const last=state.lastLevel
 const resume=Number.isInteger(last)&&last>=1&&last<=total&&!closed(levelId(last))?last:first
 return {solved,resume}
}
function nightCard(){
 const {solved,resume}=nightProgress()
 return '<section class="dtDispatch" aria-labelledby="dtShift"><div><p class="dtKick">'+T('SQL detective · Night shift','Detective SQL · Turno de noche')+'</p><h2 id="dtShift">'+T('1,500 investigations','1.500 investigaciones')+'</h2>'+
 '<p>'+T('Four suspects. Three alibis. Use the records to find the missing page.','Cuatro sospechosos. Tres coartadas. Usa los registros para recuperar la página.')+'</p>'+
 meter(solved,total)+'</div><div class="dtLaunch">'+(resume?'<button class="primary" data-case="'+levelId(resume)+'">'+T('Play level ','Jugar nivel ')+resume+' →</button>':'')+
 '<button data-case="levels">'+T('Browse levels','Ver niveles')+'</button></div></section>'
}
const meter=(count,max)=>'<div class="dtMeter"><progress value="'+count+'" max="'+max+'" aria-label="'+T('Investigations closed','Investigaciones cerradas')+'"></progress><span>'+count+' / '+max+'</span></div>'
const bindCases=()=>x.root.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>go(b.dataset.case))
function levelMap(){
 const {solved,resume}=nightProgress()
 const chosen=Number(x.id.split('-')[1])
 let volume=chosen>=1&&chosen<=volumes.length?chosen-1:Math.floor(((resume||total)-1)/size)
 x.root.innerHTML='<section id="dt" class="dtMap" translate="no"><div class="dtHub">'+
 '<div class="dtTop"><button data-case="">← '+T('Archive','Archivo')+'</button><span>'+T('SQL detective · Night shift','Detective SQL · Turno de noche')+'</span></div>'+
 '<h1>'+T('The night registers','Los registros de la noche')+'</h1>'+
 '<p class="dtLead">'+(solved===total?T('All fifteen registers are whole again. At 3:17, Elias opens the doors for the morning shift. Every name is still there.','Los quince registros están completos. A las 3:17, Elias abre las puertas para el turno de la mañana. Siguen todos los nombres.'):T('Choose any file. Each level has three clues, four SQL questions and one accusation.','Elige cualquier ficha. Cada nivel tiene tres pistas, cuatro preguntas SQL y una acusación.'))+'</p>'+
 meter(solved,total)+'<div class="dtJump">'+(resume?'<button class="primary" data-case="'+levelId(resume)+'">'+T('Continue at level ','Seguir en el nivel ')+resume+' →</button>':'')+
 '<form><label for="dtJump">'+T('Jump to level','Ir al nivel')+'</label><input id="dtJump" type="number" min="1" max="'+total+'" inputmode="numeric" required placeholder="1–'+total+'"><button>'+T('Open','Abrir')+'</button></form></div>'+
 '<label for="dtVolume">'+T('Chapter','Capítulo')+'</label><select id="dtVolume">'+volumes.map((v,i)=>'<option value="'+i+'">'+(i+1)+' · '+e(v.title)+' ('+(i*size+1)+'–'+((i+1)*size)+')</option>').join('')+'</select>'+
 '<div id="dtShelf"></div></div></section>'
 $('.dtJump form').onsubmit=ev=>{ev.preventDefault();go(levelId($('#dtJump').valueAsNumber))}
 const choose=$('#dtVolume')
 function render(){
  const v=volumes[volume],start=volume*size
  const ids=Array.from({length:size},(_,i)=>start+i+1),count=ids.filter(cleared).length
  choose.value=volume
  const done=T('Closed','Cerrado'),started=T('Started','Empezado')
  $('#dtShelf').innerHTML='<section class="dtShelf"><div class="dtHead"><div><p class="dtKick">'+T('Chapter ','Capítulo ')+(volume+1)+' · '+e(v.skill)+'</p><h2>'+e(v.title)+'</h2></div><strong>'+count+' / '+size+'</strong></div>'+
   '<p>'+e(count===size?v.ending:v.problem)+'</p><p class="dtSmall">'+(volume===10?T('Oracle syntax runs through the PostgreSQL translator.','La sintaxis de Oracle se ejecuta con el traductor de PostgreSQL.')+' · ':'')+e(v.ledger)+' · ✓ '+done+' · • '+started+'</p>'+
   '<div class="dtGrid">'+ids.map(n=>{
    const id=levelId(n),finished=cleared(n),begun=!!state.cases[id]
    return '<button data-case="'+id+'" class="'+(finished?'done':begun?'started':'')+'" '+(n===resume?'aria-current="step" ':'')+'aria-label="'+T('Level ','Nivel ')+n+(finished?' · '+done:begun?' · '+started:'')+'">'+n+(finished?'<i>✓</i>':begun?'<i>•</i>':'')+'</button>'
   }).join('')+'</div><div class="dtHead"><button id="dtPrev" '+(!volume?'disabled':'')+'>← '+T('Previous','Anterior')+'</button><button id="dtNextVol" '+(volume===volumes.length-1?'disabled':'')+'>'+T('Next','Siguiente')+' →</button></div></section>'
  $('#dtPrev').onclick=()=>move(volume-1)
  $('#dtNextVol').onclick=()=>move(volume+1)
  bindCases()
 }
 function move(i){
  volume=i
  x.id='levels-'+(i+1)
  history.replaceState(null,'','#case-'+x.id)
  render();choose.focus();choose.scrollIntoView({block:'center'})
 }
 choose.onchange=()=>move(Number(choose.value))
 render()
}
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
 const current=c,proofs=file().sql
 // Opening the editor while the dialogue is loading must not reseed the database.
 if(mine.loading){
  await mine.loading
  if(db!==mine||c?.id!==current.id)throw Error('stopped')
 }
 if(mine.at!==current.id){
  mine.loading=(async()=>{
   await mine.call('open',{dialect:current.dialect,seed:current.seed,level:current.level})
   for(const list of proofs)for(const s of list)await mine.call('run',s)
   mine.at=current.id;pending=[]
  })()
  try{await mine.loading}finally{mine.loading=null}
 }
 return mine
}

// ---- pages
export function show(context){
 const same=x&&c&&context.id===c.id;x=context;state=x.load();visit++
 if(members.wall(x.id?'case-'+x.id:'archive'))return
 const number=/^level-([1-9]\d{0,3})$/.exec(x.id)
 c=number?level(Number(number[1])):cases.find(k=>k.id===x.id)
 if(/^levels(?:-\d{1,2})?$/.test(x.id))return levelMap()
 if(c?.level)state.lastLevel=c.level
 if(!c)return hub()
 if(!same){at=null;turn=0;misses=hints=0;drafts={}}
 play()
}
export function leave(){visit++;db?.stop();db=null;at=null}
const go=id=>{history.pushState(null,'',location.pathname+location.search+(id?'#case-'+id:'#archive'));show({...x,id});scrollTo(0,0)}
// The four gates. The picture in each arch is its own realm, drawn with what the learner has restored there.
const gates=()=>{const n=k=>archive.solved(k),levels=k=>n(k)?n(k).toLocaleString(T('en-US','es-CO'))+' '+T('levels solved','niveles resueltos'):T('Not started','Sin empezar'),to=h=>"go(12,'"+h+"')",closedCases=cases.filter(k=>closed(k.id)).length
 return [
  ['detective','archive',"document.querySelector('#dt .dtDispatch').scrollIntoView({behavior:'smooth',block:'start'})",T('SQL detective','Detective SQL'),T('Question the records until they tell the truth.','Interroga los registros hasta que digan la verdad.'),closedCases+' / '+cases.length+' '+T('cases closed','casos cerrados')],
  ['kingdom','kingdom',to('#motiff'),T('The Coding Adventure','La aventura del código'),T('Write programs that guide your companion through the kingdom.','Escribe programas que guían a tu compañero por el reino.'),levels('quest'),archive.open()?'':T('Pass the lessons on logic first','Primero aprueba las lecciones de lógica')],
  ['era','era',to('#era'),T('Designing the New Era','Diseñar la nueva era'),T('Draw systems, set them running and watch a city grow.','Dibuja sistemas, ponlos en marcha y mira crecer una ciudad.'),levels('era')],
  ['rift','rift',to('#rift'),T('The Fractured Timeline','La línea del tiempo rota'),T('Defend a city of the future with a real Linux.','Defiende una ciudad del futuro con un Linux real.'),levels('rift')]]}
function hub(){
 const next=cases.find(k=>!closed(k.id)),n=cases.filter(k=>closed(k.id)).length
 x.root.innerHTML='<section id="dt" translate="no"><div class="dtHub"><h1>'+T('The Erased Archive','El Archivo Borrado')+'</h1>'+
 '<p class="dtLead">'+T('The gray folder fell, but every night at 3:17 more names disappear. You and ','La carpeta gris cayó, pero cada noche a las 3:17 desaparecen más nombres. Tú y ')+'<b>'+x.esc(who('pet'))+'</b>'+T(' are going to bring them back. Behind each gate there is a world, and its picture changes with what you do there.',' van a traerlos de vuelta. Detrás de cada puerta hay un mundo, y su imagen cambia con lo que haces en él.')+'</p>'+
 '<ul class="gates">'+gates().map(([id,realm,action,name,text,state,need])=>'<li><button class="gate" data-gate="'+id+'" onclick="'+action+'"><canvas data-scene="'+realm+'" aria-hidden="true"></canvas><span class="gateBody"><b>'+name+'</b><span>'+text+'</span><small>'+state+'</small>'+(need?'<small class="gateNeed">'+icon('lock',16)+' '+need+'</small>':'')+'<em>'+T('Enter','Entrar')+' '+icon('next',18)+'</em></span></button></li>').join('')+'</ul>'+
 nightCard()+
 '<h2>'+T('Case files','Expedientes')+'</h2><ol class="dtCases">'+cases.map((k,i)=>{const done=closed(k.id),now=k===next,started=!!state.cases[k.id],lock=!done&&!now&&!started
  return '<li class="'+(done?'done':now?'now':'')+'"><button data-case="'+k.id+'"><span class="dtNo">'+(i+1)+'</span><span><b>'+members.mark('case-'+k.id)+e(k.title)+'</b><small>'+e(k.where)+'</small><small class="dtLearn">'+e(k.learn)+'</small></span><em>'+(done?'✓ '+e(k.gain):now?T('Investigate →','Investigar →'):started?T('Continue →','Continuar →'):lock?T('Later in the story','Más adelante en la historia'):'')+'</em></button></li>'}).join('')+'</ol>'+
 '<p class="dtSmall">'+T('Most cases use SQL that runs on a real PostgreSQL inside your browser. Cases 6, 7 and 10 use Oracle syntax. The first time it downloads about 6 MB. You can open any case, but the story goes in order.','La mayoría de los casos usan SQL que corre en un PostgreSQL real dentro de tu navegador. Los casos 6, 7 y 10 usan la sintaxis de Oracle. La primera vez descarga unos 6 MB. Puedes abrir cualquier caso, pero la historia va en orden.')+'</p></div></section>'
 bindCases()
 import('./scenery.js').then(m=>x.root.querySelectorAll('[data-scene]').forEach((c,i)=>setTimeout(()=>m.gate(c,c.closest('[data-gate]').dataset.gate,c.dataset.scene,archive.record),30*i+30)),()=>{})
}
const phase=()=>{const f=file();return at||(f.closed?'end':!f.met?'intro':f.clues.length<3?'look':f.sql.length<c.steps.length?'ask':'accuse')}
function play(){
 const p=phase(),f=file(),n=cases.indexOf(c)
 const back=c.level?'levels-'+Math.ceil(c.level/size):''
 x.root.innerHTML='<section id="dt" translate="no" class="dt-'+p+'"><nav class="dtTop"><button class="outline" data-hub>← '+(c.level?T('Levels','Niveles'):T('Archive','Archivo'))+'</button><span>'+(c.level?T('Level ','Nivel ')+c.level+' / '+total:T('Case ','Caso ')+(n+1))+' · '+e(c.learn)+'</span></nav><h1>'+e(c.title)+'</h1>'+
 '<div class="dtGame"><div class="dtLeft"><div class="dtScene '+(p==='end'?'lit':p==='look'||p==='intro'?'dark':'calm')+'"><svg viewBox="0 0 800 450" role="img" aria-label="'+e(c.where)+'">'+scene(c.scene)+'</svg><div class="dtNight" aria-hidden="true"></div>'+
 '<img class="dtPet" src="pet-'+names[x.hero]+'.webp" alt="">'+
 (p==='look'?c.clues.map(([id,name])=>'<button class="dtSpot '+(f.clues.includes(id)?'seen':'')+'" style="left:'+spots[id][0]/8+'%;top:'+spots[id][1]/4.5+'%" data-clue="'+id+'"><span>'+e(name)+'</span></button>').join(''):'')+
 '<p class="dtWhere">'+e(c.where)+'</p></div>'+board(f)+'</div><div class="dtPanel" id="dtPanel" tabindex="-1"></div></div></section>'
 $('[data-hub]').onclick=()=>go(back)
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
 guest:['There should be eight people, and the last one is Elias at table 3 with one plate.|Debería haber ocho personas, y la última es Elias, en la mesa 3 y con un plato.'],moved:['Somebody is at the wrong table. Restore the data and look at your WHERE.|Alguien quedó en la mesa equivocada. Restaura los datos y mira tu WHERE.'],
 only:['The list is not right. Either an R-0 is left or someone who does eat is missing. You can restore the data.|La lista no quedó bien. O sobra un R-0 o falta alguien que sí come. Puedes restaurar los datos.'],shelf:['The loaves do not add up: 9 in store and 5 in window. Restore the data and try again.|Los panes no cuadran: 9 en store y 5 en window. Restaura los datos e inténtalo otra vez.'],
 people:['I tried to write a person with only an id and a name, and something failed. Look at the columns and the default date.|Intenté escribir a una persona solo con id y nombre, y algo falló. Revisa las columnas y la fecha por defecto.'],twice:['Two people can have the same id. The primary key is missing.|Dos personas pueden tener el mismo id. Falta la clave primaria.'],
 noname:['I could write a person without a name. Not in this house.|Pude escribir a una persona sin nombre. En esta casa no.'],letters:['I could not write a letter for a person who exists. Look at the columns.|No pude escribir una carta para una persona que existe. Revisa las columnas.'],orphan:['I wrote a letter for person 99, who does not exist, and nothing stopped me.|Escribí una carta para la persona 99, que no existe, y nada me detuvo.'],
 index:['I can’t find the index letters_person on person_id.|No encuentro el índice letters_person sobre person_id.'],waiting:['With three people and two letters for Rosa, waiting should show Adela and Teo.|Con tres personas y dos cartas para Rosa, waiting debería mostrar a Adela y a Teo.'],reader:['The role reader must be able to read waiting and nothing else.|El rol reader debe poder leer waiting y nada más.'],
 program:['The program is not right yet: seven turns, in alphabetical order, each one once. If you ran it twice, restore the data.|El programa todavía no está bien: siete turnos, en orden alfabético, cada uno una vez. Si lo ejecutaste dos veces, restaura los datos.'],rings:['Only the two rows with 0 should change: Rosa 1 and Hugo 3.|Solo deben cambiar las dos filas con 0: Rosa 1 y Hugo 3.'],effort:['Effort should end at the first sum of 10 or more, with that name included. If you ran it twice, restore the data.|Effort debe terminar en la primera suma de 10 o más, con ese nombre incluido. Si lo ejecutaste dos veces, restaura los datos.'],
 change:['The order ran, but the records are not as they should be. Did it touch too much, or too little?|La orden funcionó, pero los registros no quedaron como deben. ¿Tocó de más o de menos?'],tool:['It works, but this question asks for the tool in its text. Try it with that one.|Funciona, pero esta pregunta pide la herramienta que nombra. Inténtalo con ella.'],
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
 return (t.after?'<p class="dtSmall">'+T('After your order:','Después de tu orden:')+'</p>':'')+'<div class="dtWide" tabindex="0"><table><thead><tr>'+t.fields.map(f=>'<th>'+x.esc(f)+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(r=>'<tr>'+r.map(v=>'<td>'+(v===null?'<i>null</i>':x.esc(typeof v==='object'?JSON.stringify(v):v))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="dtSmall">'+t.total+' '+(t.total===1?T('row','fila'):T('rows','filas'))+(t.total>t.rows.length?' · '+T('showing the first 200','se muestran las primeras 200'):'')+'</p>'
}
function ask(){
 const f=file(),i=f.sql.length,s=c.steps[i],panel=$('#dtPanel'),id=c.id+':'+i
 panel.innerHTML='<p class="dtKick">'+T('Question','Pregunta')+' '+(i+1)+' / '+c.steps.length+'</p><p class="dtAsk">'+e(s.ask)+'</p><details class="dtTables"><summary>'+T('Tables of this case','Tablas de este caso')+'</summary><div id="dtTables">…</div></details>'+
 '<label for="dtSql">'+(c.dialect==='oracle'?'Oracle SQL':'SQL')+'</label><textarea id="dtSql" maxlength="20000" spellcheck="false" autocapitalize="off" autocomplete="off" rows="'+Math.min(16,Math.max(6,(drafts[id]??s.starter??'').split('\n').length+1))+'"></textarea>'+
 '<div class="dtActs"><button class="primary" id="dtRun">▶ '+T('Run','Ejecutar')+'</button><button class="outline" id="dtHint">'+T('Hint','Pista')+'</button><button class="outline" id="dtReset">'+T('Restore the data','Restaurar los datos')+'</button><small>Ctrl + Enter</small></div>'+(c.write&&i?'<p class="dtSmall">'+T('Every try starts from the original records. You can make mistakes.','Cada intento parte de los registros originales. Puedes equivocarte.')+'</p>':'')+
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
  if(area.readOnly)return
  busy=true;$('#dtRun').disabled=true;out.innerHTML='<p>'+(db?.at===c.id?T('Running…','Ejecutando…'):wait)+'</p>'
  try{
   const d=await open(),r=await d.call('run',sql,c.write?{sees:s.sees,then:s.then}:undefined)
   if(mine!==visit)return
   if(r.error){
    misses++;const known=r.error.match(/^oracle:(\w+)/)
    if(r.error==='noCommit'){out.innerHTML='<p class="dtMiss">'+T('Leave out BEGIN, COMMIT and ROLLBACK here. Each try is undone by itself, so the records stay safe. SAVEPOINT does work.','Aquí no uses BEGIN, COMMIT ni ROLLBACK. Cada intento se deshace solo, así los registros quedan a salvo. SAVEPOINT sí funciona.')+'</p>';return}
    if(r.error==='queryOnly'){out.innerHTML='<p class="dtMiss">'+T('Use a single SELECT or WITH query. The night registers are read-only.','Usa una sola consulta SELECT o WITH. Los registros de la noche son de solo lectura.')+'</p>';return}
    out.innerHTML='<div class="dtBad"><b>'+T('The database answers:','La base responde:')+'</b><pre>'+(known?e(problems[known[1]][0]):x.esc(r.error+(r.hint?'\n'+r.hint:'')))+'</pre></div>';globalThis.saga?.react?.('retry');return
   }
   if(!c.level&&(!r.tables.length||r.changed))pending.push(sql)
   const miss=await d.call('check',s,sql,r.notices)
   if(mine!==visit)return
   const shown=(r.notices.length?'<pre class="dtPrint">'+x.esc(r.notices.join('\n'))+'</pre>':'')+r.tables.map(table).join('')+(r.tables.length||r.notices.length?'':'<p>'+T('Done.','Hecho.')+(r.changed?' '+r.changed+' '+T('rows changed.','filas cambiadas.'):'')+'</p>')
   if(miss){misses++;out.innerHTML=shown+'<p class="dtMiss">'+e(said[miss][0])+'</p>';if(misses>2&&!hints){hints=1;help()}return}
   f.sql.push(c.level?[]:pending.splice(0));delete drafts[id];misses=hints=0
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
 const n=c.level||cases.indexOf(c),list=c.accuse.options.map((o,i)=>[o,i]),tried=file().tried??=[]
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
  const next=c.level?level(c.level+1):cases[n+1]
  $('#dtPanel').insertAdjacentHTML('beforeend','<div class="dtActs">'+(next?'<button class="primary" id="dtThen">'+(c.level?T('Next level','Siguiente nivel'):T('Next case','Siguiente caso'))+': '+e(next.title)+' →</button>':'<button class="primary" id="dtBrowse">'+(c.level?T('View all levels','Ver niveles'):T('Start the night shift','Empezar el turno de noche'))+' →</button>')+'<button class="outline" id="dtAgain">'+T('Investigate again','Investigar otra vez')+'</button></div>')
  if(next)$('#dtThen').onclick=()=>go(next.id)
  else $('#dtBrowse').onclick=()=>go('levels')
  $('#dtAgain').onclick=()=>{const f=file();state.cases[c.id]={clues:[],sql:[],before:f.closed||f.before};if(db)db.at='';at=null;turn=0;x.save(state);play();scrollTo(0,0)}
  $(next?'#dtThen':'#dtBrowse').focus({preventScroll:true})
 }
 talk(c.finale,T('Close the case','Cerrar el caso'),()=>{$('#dtNext').parentElement.remove();finish();box.scrollIntoView({block:'center',behavior:still()?'auto':'smooth'})})
}
