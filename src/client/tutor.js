// Each row contains a prediction, a contrast, an independent check and a transfer.
const mentor=(()=>{
const topics=[
['Kotlin','Expressions|Expresiones','Trace a product|Seguir un producto','Predict a total after a price change|Predecir un total al cambiar el precio','Adding counts works for separate piles. A product counts equal groups.|Sumar sirve para juntar montones. Un producto cuenta grupos iguales.','Think of shelves with the same number of books.|Piensa en estantes con la misma cantidad de libros.','[•••] [•••] → 3 + 3','2 * 3 → 3 + 3 → 6','What repeats in each group?|¿Qué se repite en cada grupo?',
['val bags = 3\nprintln(bags * 4)','12','7'],['println(2 * 5)','10','7'],['val rows = 4\nprintln(rows * 5)','20','9'],['val price = 6\nval discount = 1\nprintln((price - discount) * 3)','15','8']],
['Kotlin','Nullable values|Valores nulos','Trace a safe call|Seguir una llamada segura','Distinguish zero from missing data|Distinguir cero de un dato ausente','Zero can look empty. The Elvis operator uses its fallback only for null.|El cero puede parecer vacío. El operador Elvis usa la alternativa solo con null.','An empty envelope still arrived. A missing envelope never did.|Un sobre vacío sí llegó. Un sobre perdido nunca llegó.','value → ?.length → null → ?: backup','null ?: 9 → 9','Which operation can produce null?|¿Qué operación puede producir null?',
['val s: String? = null\nprintln(s?.length ?: 4)','4','0'],['println("hi".length ?: 7)','2','7'],['val n: Int? = 0\nprintln(n ?: 8)','0','8'],['val cache = mapOf("a" to "")\nprintln(cache["a"]?.length ?: 6)','0','6']],
['Kotlin','Variance|Varianza','Identify a producer|Identificar un productor','Check a safe write|Verificar una escritura segura','A projected list may hold only integers. Reading a Number is safe. Writing an arbitrary Number could break that guarantee.|Una lista proyectada puede contener solo enteros. Leer un Number es seguro. Escribir cualquier Number podría romper esa garantía.','A fruit crate may be reserved for apples. Taking fruit is safe.|Una caja de fruta puede ser solo para manzanas. Sacar fruta es seguro.','Int → out Number → Number','val a: List<Number> = listOf(1)\nval n: Number = a[0]','Which concrete element type might be hidden?|¿Qué tipo concreto podría estar oculto?',
['fun f(a: MutableList<out Number>) { a.add(2.5) }',false],['fun f(a: MutableList<Number>) { a.add(2.5) }',true],['fun f(a: MutableList<out Number>): Number = a[0]',true],['fun send(a: MutableList<in Int>) { a.add(7) }',true]],
['Java','References|Referencias','Trace an alias|Seguir un alias','Distinguish a copy from a shared object|Distinguir una copia de un objeto compartido','Assignment copies a reference. Two names can reach the same array. A clone has separate slots.|La asignación copia una referencia. Dos nombres pueden apuntar al mismo arreglo. Un clon tiene posiciones independientes.','Two keys can open the same locker.|Dos llaves pueden abrir el mismo casillero.','a ↘ [ 3 ] ↙ b','int[] x = {3}; int[] y = x;\ny[0]++; // x[0] = 4','How many arrays have been created?|¿Cuántos arreglos se han creado?',
['int[] a={2}; int[] b=a;\nb[0]=5; System.out.println(a[0]);','5','2'],['int[] a={2}; int[] b=a.clone();\nb[0]=5; System.out.println(a[0]);','2','5'],['int[] a={1}; int[] b=a;\na[0]++; System.out.println(b[0]);','2','1'],['int[][] grid={{3}}; var copy=grid.clone();\ncopy[0][0]=9; System.out.println(grid[0][0]);','9','3']],
['Java','Streams|Flujos','Trace a filter|Seguir un filtro','Predict a pipeline result|Predecir el resultado de una cadena','A filter keeps matching elements. A map transforms each surviving value. Their order matters.|Un filtro conserva los elementos que cumplen la condición. map transforma cada valor restante. El orden importa.','Imagine a ticket check before a ride.|Imagina un control de entradas antes de subir.','[1, 4] → > 2 → [4] → × 2 → [8]','IntStream.of(3,4).filter(x->x>3).sum() → 4','Which values reach the last operation?|¿Qué valores llegan a la última operación?',
['IntStream.of(1,2,3).filter(x->x>1).sum()','5','6'],['IntStream.of(1,2,3).filter(x->x>1).count()','2','5'],['IntStream.of(1,2,3).map(x->x*2)\n.filter(x->x>3).sum()','10','0'],['IntStream.of(1,2,3).filter(x->x>1)\n.map(x->x-1).sum()','3','1']],
['Rust','Ownership|Propiedad','Spot a move|Identificar un movimiento','Choose borrowing or cloning|Elegir préstamo o clonación','A String assignment usually moves ownership. A shared borrow leaves the owner available for reads.|Asignar un String suele transferir la propiedad. Un préstamo compartido permite que el dueño siga leyendo.','Lending a book differs from giving it away.|Prestar un libro es distinto de regalarlo.','owner → move → new owner','let a = String::from("hi");\nlet b = a.clone(); // 2 × String','Who owns the value at the last line?|¿Quién tiene la propiedad del valor al final?',
['let s = String::from("hi");\nlet t = s; println!("{s}");',false],['let s = String::from("hi");\nlet t = &s; println!("{s}");',true],['let s = String::from("hi");\nlet t = s.clone(); println!("{s}");',true],['fn send(_: String) {}\nlet id = String::from("A");\nsend(id); println!("{id}");',false]]
]
const alternatives=[
 ['val seats = 5\nprintln(2 * (seats + 1))','12','8'],
 ['val n: Int? = null\nprintln((n ?: 2) * 3)','6','0'],
 ['fun send(a: MutableList<in Int>) { a.add(2.5) }',false],
 ['int[] a={5}; var b=a;\na=new int[]{1}; System.out.println(b[0]);','5','1'],
 ['IntStream.of(1,2,3).map(x->x+1)\n.filter(x->x>2).count()','2','3'],
 ['fn log(_: &String) {}\nlet id=String::from("B");\nlog(&id); println!("{id}");',true]
]
const reasons=[
 ['Each group contributes the same amount.|Cada grupo aporta la misma cantidad.','The group count adds one more item.|El número de grupos suma un elemento más.'],
 ['Only a missing value triggers the fallback.|Solo un valor ausente activa la alternativa.','Every zero activates the fallback.|Cada cero activa la alternativa.'],
 ['A write must be safe for every possible underlying type.|Una escritura debe ser segura para cada tipo subyacente posible.','Every projected list accepts any number.|Toda lista proyectada acepta cualquier número.'],
 ['Copying a reference can preserve shared storage.|Copiar una referencia puede mantener memoria compartida.','Each assignment creates an independent array.|Cada asignación crea un arreglo independiente.'],
 ['Each operation sees the previous stage’s output.|Cada operación recibe la salida de la etapa anterior.','Filters always run before transformations.|Los filtros siempre se ejecutan antes de las transformaciones.'],
 ['Passing an owned String by value transfers it.|Pasar un String propio por valor transfiere la propiedad.','A function call always borrows its arguments.|Toda llamada toma prestados sus argumentos.']
]
topics.forEach((t,i)=>t.push(alternatives[i],['',true]))
const key=()=>(globalThis.accountPrefix||'')+'codepath-tutor-v1'
const store=()=>globalThis.progressStore||localStorage
const fresh=()=>({skills:topics.map(()=>({p:.35,n:0,errors:0})),log:[],formats:[0,0,0],xp:0,streak:0,last:0,answers:0})
let p,session,timer
function load(){return p??=JSON.parse(store().getItem(key())||'null')||fresh()}
function save(){store().setItem(key(),JSON.stringify(p))}
const Profiler={
 record(p,seconds,mode,ok){
 const now=Date.now(),date=t=>Math.floor((t-new Date(t).getTimezoneOffset()*60000)/86400000)
 const gap=date(now)-date(p.last)
 if(!p.last||gap>1)p.streak=1
 else if(gap===1)p.streak++
 p.last=now;p.answers++;p.pace=p.pace ? .8*p.pace+.2*seconds:seconds
 if(mode!=null)p.formats[mode]+=ok?2:-1
 p.strain=ok?0:(p.strain||0)+1
 }}
const Diagnoser={
 observe(p,i,ok,kind,weight=1){
 const s=p.skills[i],a=s.p*(ok?.9:.1),b=(1-s.p)*(ok?.45:.55)
 const posterior=a/(a+b)
 s.p=Math.max(.04,Math.min(.99,s.p+weight*(posterior+.07*(1-posterior)-s.p)))
 s.n++;s.at=Date.now()
 if(!ok){s.errors++;p.log.push({i,kind,at:s.at});p.log=p.log.slice(-60)}
 if(kind==='transfer')s.transfer=ok&&weight===1
 }}
const Planner={
 next(p,skip=-1){
 const path=p.profile?routeFor(p.profile):[]
 const upcoming=path.find(i=>i!==skip&&!p.skills[i].transfer)
 if(upcoming!=null)return upcoming
 const score=(s,i)=>s.p+(s.transfer ? .32 : 0)-Math.min(.18,s.errors*.025)+(i===skip?2:0)+(i===2&&p.skills[1].p<.5?.5:0)+(i===4&&p.skills[3].p<.5?.5:0)-Math.min(.25,(Date.now()-(s.at||Date.now()))/604800000*.06)
 return p.skills.map((s,i)=>[i,score(s,i)]).sort((a,b)=>a[1]-b[1])[0][0]
 }
}
const Evaluator={check:(row,value)=>String(row[1])===String(value).trim()}
const Adapter={
 mode(p){return p.formats.indexOf(Math.max(...p.formats))},
 async suggest(p,s){
 // Only use an already installed on-device model. Its single decision is bounded.
 const model=globalThis.LanguageModel
 if(!model||await model.availability()!=='available')return
 const client=await model.create()
 try{
 const result=(await client.prompt('Choose a format. Reply only 0 for analogy, 1 for diagram or 2 for worked code. Format success scores '+p.formats.join(', ')+'. Consecutive misses '+p.strain+'. Average seconds '+Math.round(p.pace))).trim()
 if(session===s&&s.phase==='practice'&&!s.manual&&/^[012]$/.test(result)){s.mode=+result;if(visible())draw()}
 }finally{client.destroy()}
 }}
function evidence(m,topic,concept,failed){
 load()
 const i=/varianc|generic/i.test(topic)?2:/null/i.test(topic)?1:/stream/i.test(topic)?4:/ownership|borrow|move semantics/i.test(topic)?5:/reference|alias/i.test(topic)&&m===9?3:-1
 p.course={m,topic,concept,failed}
 if(i>=0)delete p.next
 if(i>=0)Diagnoser.observe(p,i,concept&&!failed,!concept?'quiz':failed?'code':'course',.3)
 save()
}
const tr=s=>s.split('|')[preferences.values.language==='es'?1:0]??s.split('|')[0]
const visible=()=>typeof page!=='undefined'&&page===10
const cast=['Ember','Moss','Vesper','Nova','Mango','Limón']
const roles=['Fox mage|Mago zorro','Panda guard|Panda guardián','Owl scholar|Búho erudito','Cat scout|Gato explorador','Shepherd of MOTIFF|Pastor de MOTIFF','Keeper of the lamp|Guardián de la lámpara']
const interview=[
 ['Where are you starting from?|¿Desde dónde empiezas?', 'I’ve never written code|Nunca he programado','I can follow an example|Puedo seguir un ejemplo','I build things independently|Construyo proyectos por mi cuenta'],
 ['What would you like to do first?|¿Qué te gustaría hacer primero?', 'Understand how programs work|Entender cómo funcionan los programas','Build an app or a backend|Crear una aplicación o un servicio','Work with data and collections|Trabajar con datos y colecciones','Prevent bugs and understand memory|Evitar errores y entender la memoria'],
 ['Do you have a language in mind?|¿Tienes algún lenguaje en mente?', 'Choose for me|Elige por mí','Kotlin','Java','Rust'],
 ['What usually helps an idea click?|¿Qué suele ayudarte a entender una idea?', 'A story from everyday life|Una historia cotidiana','A diagram I can follow|Un diagrama paso a paso','An example I can change|Un ejemplo que pueda cambiar']
]
const rationale=[
 'We’ll calculate a small total so you can see how names become values.|Calcularemos un total para ver cómo los nombres representan valores.',
 'A missing field can break an app. We’ll handle it safely.|Un campo ausente puede romper una aplicación. Aprenderemos a manejarlo.',
 'We’ll protect a collection when different parts of an app share it.|Protegeremos una colección cuando varias partes de una aplicación la compartan.',
 'We’ll trace a shared array to see why a change can appear somewhere else.|Seguiremos un arreglo compartido para entender por qué un cambio aparece en otro lugar.',
 'We’ll filter a small data set before computing a result.|Filtraremos unos datos antes de calcular un resultado.',
 'We’ll track who owns a value so you can spot invalid uses before running code.|Seguiremos al dueño de un valor para detectar usos inválidos antes de ejecutar el código.'
]
const approach=['I’ll connect each idea to daily life.|Relacionaré cada idea con la vida cotidiana.','I’ll draw the flow before you trace it.|Dibujaré el flujo antes de que lo recorras.','You’ll change a small example and observe the result.|Cambiarás un ejemplo pequeño y observarás el resultado.']
function routeFor([level,goal,language]){
 const track=language||[1,1,2,3][goal]
 const core=track===3?[5]:track===2?(goal===2&&level>0?[4,3]:[3,4]):
 level===0?[0,1,2]:goal===2&&level===2?[2,1,0]:goal===0&&level===1?[0,1,2]:[1,2,0]
 return level===0&&track!==1?[0,...core]:core
}
function chooseStart(profile,answers){
 const path=routeFor(answers)
 return path.find(i=>!profile.skills[i].transfer)||path[0]
}
function chooseHero(s){
 main.innerHTML='<section id="mt" translate="no"><div class="mtChoose"><small>MOTIFF</small><h1>'+tr('Choose your companion|Elige a tu compañero')+'</h1><div class="mtCast">'+cast.map((n,i)=>'<button data-hero="'+i+'">'+ranked.avatar(i)+'<strong>'+n+'</strong><small>'+tr(roles[i])+'</small></button>').join('')+'</div></div></section>'
 document.querySelector('#mt').onclick=e=>{
 const id=e.target.closest('[data-hero]')?.dataset.hero
 if(id==null||!cast[id])return
 ranked.select(+id,true,true)
 p.guideChosen=true;save()
 s.phase=s.resume||(s.step===4?'open':'profile');delete s.resume;draw()
 }
}
function start(){
 load()
 const profile=p.profile
 session={phase:p.guideChosen&&ranked.player().hero!=null?(profile?'open':'profile'):'choose',
 draft:profile?[...profile]:[...(p.draft||[])],step:profile?0:(p.draft||[]).length,
 beginner:profile?.[0]===0,i:p.next??(profile?chooseStart(p,profile):0),miss:0,mode:Adapter.mode(p)}
 if(session.step===4&&session.phase!=='choose'){session.phase='open';session.i=chooseStart(p,session.draft)}
 draw()
}
function languageFor(i,answers){
 if(i!==0||!answers)return topics[i][0]
 const route=routeFor(answers)
 return topics[route[1]===3||route[1]===5?route[1]:0][0]
}
function snippet(i,text){
 const language=languageFor(i,p.profile)
 if(i!==0||language==='Kotlin')return text
 const java=language==='Java'
 return text.split('\n').map(line=>{
 if(line.startsWith('val '))return line.replace('val ',java?'int ':'let ')+';'
 if(line.startsWith('println('))return line.replace('println(',java?'System.out.println(':'println!("{}", ')+';'
 return line
 }).join('\n')
}
function tryExample(i){
 const examples=[
 ['val bags = 2\nprintln(bags * X)',[2,4],['4','8']],
 ['val a: Int? = X\nprintln(a ?: 7)',['null','0'],['7','0']],
 ['fun read(x: MutableList<out Number>) { X }',['x.clear()','x.add(3)'],['✓','✕']],
 ['int[] a={1}; int[] b=X;\nb[0]=8; System.out.println(a[0]);',['a','a.clone()'],['8','1']],
 ['IntStream.of(2,5).filter(n->n>X).sum()',[1,3],['7','5']],
 ['let x=String::from("hi");\nlet y=X; println!("{x}");',['x','&x'],['✕','hi']]
 ]
 const [sample,choices,out]=examples[i],j=session.variant||0
 return '<pre>'+esc(snippet(i,sample.replace('X',choices[j])))+'\n→ '+out[j]+'</pre><button data-do="modify">'+tr('Try |Probar ')+esc(choices[1-j])+'</button>'
}
function ask(phase,i,row){
 const s=session
 Object.assign(session,{phase,i,row,miss:0,hints:0,started:Date.now(),pause:false,manual:false,mode:Adapter.mode(p)})
 if(phase==='practice'&&p.skills[i].n>1&&p.pace<12&&!s.beginner&&!p.strain)s.mode=2
 if(phase==='practice'&&p.skills[i].n>1)Adapter.suggest(p,session).catch(()=>{})
 draw()
}
function lesson(){
 const i=p.next??Planner.next(p)
 delete p.next;save()
 ask('practice',i,p.skills[i].n||p.profile[0]===2?2:0)
}
function answer(value){
 const s=session,{phase,i,row}=s,card=topics[i],ok=Evaluator.check(card[9+row],value)
 const secs=Math.min(600,(Date.now()-s.started)/1000)
 Profiler.record(p,secs,s.shown?s.mode:null,ok)
 Diagnoser.observe(p,i,ok,s.retry!=null?'contrast':phase,s.hints||s.miss ? .35 : 1)
 if(ok)p.xp+=phase==='transfer'?15:5
 s.feedback={ok,i,row}
 s.shown=false
 if(!ok){
  s.miss++;s.hints++;s.mode=(s.mode+1)%3;s.pause=false;s.started=Date.now()
  if(s.miss===2&&row!==1&&s.retry==null){s.retry=row;s.row=1}
  save();draw();return
 }
 save()
 if(s.retry!=null){const back=s.retry;delete s.retry;ask(phase,i,back);s.hints=1;return draw()}
 if(phase==='practice')return ask('reason',i,5)
 if(phase==='reason'){
  const next=p.skills[i].variant?3:4
  p.skills[i].variant=next===4;save()
  return ask('transfer',i,next)
 }
 if((s.hints||s.miss)&&!s.second){s.second=true;return ask('transfer',i,row===3?4:3)}
 s.phase='close';s.next=Planner.next(p,i);draw()
}
function draw(){
 clearTimeout(timer)
 const s=session,{phase,i}=s,c=topics[i],h=ranked.player().hero
 if(phase==='choose'||h==null)return chooseHero(s)
 const name=cast[h]
 const button=(label,action,primary=false)=>'<button type="button" class="'+(primary?'mtGreen':'mtOption')+'" data-do="'+action+'">'+tr(label)+'</button>'
 const code=x=>'<pre dir="ltr">'+esc(x)+'</pre>'
 const stat=p.skills.filter(a=>a.transfer&&a.p>=.7).length
 const first=phase==='open',end=phase==='close',active=!first&&!end&&phase!=='done'
 let content='',tag='',mood=s.pause||s.hints?'support':phase==='transfer'?'challenge':end||phase==='done'?'joy':'curious'
 if(phase==='profile'){
 const q=interview[s.step]
 tag=tr('Getting to know you|Para conocerte')+' · '+(s.step+1)+'/4'
 content='<h1>'+(s.step===0?tr('Hi, I’m |Hola, soy ')+name+'. ':'')+tr(q[0])+'</h1><div class="mtAnswers">'+q.slice(1).map((label,j)=>button(label,'pick'+j)).join('')+'</div>'+button('Back|Volver','back')
 }else if(first){
 const [level,goal,lang,format]=s.draft
 tag=tr('Your starting point|Tu punto de partida')
 const path=routeFor(s.draft)
 const bridge=level===0&&i===0
 const next=path.find(k=>k!==i&&!p.skills[k].transfer)
 content='<h1>'+languageFor(i,s.draft)+' · '+tr(c[1])+'</h1><ul>'+s.draft.slice(0,3).map((x,j)=>'<li>'+tr(interview[j][x+1])+'</li>').join('')+'</ul><p class="mtNote">'+(bridge?tr('We’ll use a shopping total to learn how a program runs, one line at a time.|Usaremos el total de una compra para aprender cómo se ejecuta un programa, línea por línea.'):tr(rationale[i]))+' '+tr(approach[format])+'</p>'+(next!=null?'<small>'+tr('Next|Después')+' · '+topics[next][0]+' · '+tr(topics[next][1])+'</small>':'')+'<p>'+tr('Does this match where you are, or should I adjust?|¿Coincide con tu nivel o lo ajustamos?')+'</p>'+button('Start my lesson|Empezar mi lección','start',true)+button('Adjust my plan|Ajustar mi plan','adjust')+button('Change companion|Cambiar de compañero','switch')
 }else if(phase==='done'){
 tag=tr('Session complete|Sesión completa')
 content='<h1>'+tr('Your own words|En tus palabras')+'</h1><p>'+esc(p.note)+'</p>'+button('Next session|Siguiente sesión','new',true)
 }else{
 tag=languageFor(i,p.profile)+' · '+tr(c[1])+' / '+(end?tr('Recall|Recuerdo'):phase==='reason'?tr('Reasoning|Razonamiento'):phase==='transfer'?tr('Transfer|Transferencia'):tr('Practice|Práctica'))
 if(s.feedback&&!(s.row===5&&s.feedback.ok)){
 const f=s.feedback,t=topics[f.i]
 content+='<p class="mtNote">'+(f.ok?tr('That fits. |Encaja. ')+tr(t[4]):tr('Let’s check a common trap. |Revisemos una confusión frecuente. ')+tr(t[4]))+'</p>'
 }
 if(end){
 content+='<h1>'+tr('You applied this in a new case.|Lo aplicaste en un caso nuevo.')+'</h1><p>'+tr('You practiced|Practicaste')+' · '+tr(c[2])+' · '+tr(c[3])+'</p><p>'+tr('Up next|A continuación')+' · '+tr(topics[s.next][1])+'</p><label for="mtRecall">'+tr('In your own words, what rule made the last case work?|En tus palabras, ¿qué regla explica el último caso?')+'</label><textarea id="mtRecall" maxlength="600" rows="3"></textarea>'+button('Save reflection|Guardar reflexión','save',true)
 }else{
 const r=c[9+s.row],binary=typeof r[1]==='boolean'
 if(s.beginner&&i===0&&phase==='practice')content+='<p>'+tr('Read from top to bottom. A name holds a number. The star multiplies and the last line shows the result.|Lee de arriba abajo. Un nombre guarda un número. El asterisco multiplica y la última línea muestra el resultado.')+'</p>'
 content+='<small>'+tr(c[2])+' · '+tr(c[3])+'</small>'
 if(s.pause)content+='<p>'+tr('Take your time. Let’s try one smaller step.|Sin prisa. Probemos un paso más pequeño.')+'</p>'
 if(s.hints||s.pause||phase==='practice'){
 s.shown=true
 content+='<div class="mtHelp">'+(s.hints>=2?code(c[7]):s.mode===0?tr(c[5]):s.mode===2?tryExample(i):code(c[6]))+'<br>'+tr(c[8])+'</div>'
 }
 if(s.row===5){
 content+='<h1>'+tr('Which rule explains your prediction?|¿Qué regla explica tu predicción?')+'</h1>'
 const options=[button(reasons[i][0],'yes'),button(reasons[i][1],'no')]
 content+=(p.answers%2?options.reverse():options).join('')
 }else{
 content+='<h1>'+(binary?tr('Will this compile?|¿Compila este código?'):tr('What value do you get?|¿Qué valor obtienes?'))+'</h1>'+code(snippet(i,r[0]))
 if(binary)content+=button('Yes|Sí','yes')+button('No|No','no')
 else if(phase==='transfer'||s.mode===2)content+='<form id="mtForm"><input required type="number" aria-label="'+tr('Prediction|Predicción')+'"><button class="mtGreen">'+tr('Check|Comprobar')+'</button></form>'
 else content+=(i+s.row+p.answers)%2?button(r[1],'a')+button(r[2],'b'):button(r[2],'b')+button(r[1],'a')
 }
 content+='<footer>'+button('Hint|Pista','hint')+button('Diagram|Diagrama','diagram')+button('Example|Ejemplo','example')+button('Why this?|¿Por qué?','why')+'</footer>'
 if(s.why)content+='<small>'+tr('Current estimate|Estimación actual')+' '+Math.round(p.skills[i].p*100)+'% · '+p.skills[i].errors+' '+tr('misses. A new case checks the idea.|errores. Un caso nuevo comprueba la idea.')+'</small>'
 if(!s.pause)timer=setTimeout(()=>{if(visible()&&session===s&&!document.querySelector('#mtForm input')?.value){s.pause=true;s.mode=1;draw()}},90000)
 }
 }
 main.innerHTML='<section id="mt" translate="no"><div class="mtStats">'+p.xp+' XP <span>✦ '+p.streak+' '+tr('days|días')+'</span><span>◉ '+stat+'/6 '+tr('mastered|dominados')+'</span></div><div class="mtStage"><div class="mtFace '+mood+'">'+ranked.avatar(h)+'<b>'+({support:'♡',challenge:'↗',joy:'✦',curious:'?'})[mood]+'</b></div><strong>'+name+'</strong><small>'+tag+'</small></div><article aria-live="polite">'+content+'</article><button class="mtBack" data-do="exit">'+tr('Explore curriculum|Explorar el plan de estudios')+' →</button></section>'
 const root=document.querySelector('#mt')
 if(first||phase==='profile')root.querySelector('.mtBack')?.remove()
 root.onclick=e=>{
 const a=e.target.closest('[data-do]')?.dataset.do
 if(!a)return
 if(a==='exit')return go(0)
 if(a==='switch'||a==='back'&&!s.step){s.resume=s.phase;s.phase='choose';return draw()}
 if(a==='adjust'){s.step=0;s.phase='profile';return draw()}
 if(a==='back'){s.step--;return draw()}
 if(a.startsWith('pick')){
 s.draft=s.draft.slice(0,s.step)
 s.draft.push(+a.slice(4));s.step++
 if(!p.profile){p.draft=[...s.draft];save()}
 if(s.step===4){s.phase='open';s.i=chooseStart(p,s.draft);s.edited=true}
 return draw()
 }
 if(a==='new'){session=null;return start()}
 if(a==='start'){
 const changed=!p.profile||s.edited
 s.edited=false
 p.profile=[...s.draft];delete p.draft
 p.beginner=s.beginner=s.draft[0]===0
 if(changed){p.formats=[0,0,0];p.formats[s.draft[3]]=4}
 p.next=s.i
 const idle=p.last&&Date.now()-p.last>3*86400000
 lesson();if(idle){s.pause=true;draw()}return
 }
 if(a==='modify'){s.variant=s.variant?0:1;return draw()}
 if(a==='save'){
 const field=document.querySelector('#mtRecall')
 if(!field.value.trim()){field.focus();return}
 p.note=field.value.trim();p.next=s.next;save();s.phase='done';return draw()
 }
 if(a==='why'){s.why=!s.why;return draw()}
 if(['hint','diagram','example'].includes(a)){
 s.manual=true;s.mode=['hint','diagram','example'].indexOf(a);s.hints++;p.formats[s.mode]++;save();return draw()
 }
 answer(a==='yes'?true:a==='no'?false:c[9+s.row][a==='a'?1:2])
 }
 const form=root.querySelector('form')
 if(form)form.onsubmit=e=>{e.preventDefault();answer(form.querySelector('input').value)}
}
function show(){if(!session||p!==undefined&&p.last&&Date.now()-p.last>86400000&&session.phase==='done')start();else draw()}
return {show,evidence,topics,Profiler,Diagnoser,Evaluator,Adapter,Planner,fresh}
})()
globalThis.mentor=mentor
