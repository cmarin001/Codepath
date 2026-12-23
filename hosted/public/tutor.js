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
// Shared tutor and roaming companion dialogue, in ranked hero order.
// Personality changes the coaching strategy, never the grading criteria.
const voices=[
{
 trait:'Bold experimenter|Experimentadora audaz',
 hello:'Apron on! I’m Ember. I learn by getting flour everywhere.|¡Ponte el delantal! Soy Ember. Yo aprendo llenándolo todo de harina.',
 plan:'Small batch first. We can tweak the recipe as we go.|Primero una tanda pequeña. Ajustamos la receta sobre la marcha.',
 ok:'That worked! Let’s see what made it rise.|¡Funcionó! Veamos qué hizo crecer la masa.',
 retry:'That batch surprised us. Change just one ingredient.|Esa tanda nos sorprendió. Cambia un solo ingrediente.',
 pause:'Two more minutes, as Inés would say. We can let this one rest.|Dos minuticos más, como diría Inés. Dejemos reposar la masa.',
 recall:'What would you change to make the result come out differently?|¿Qué cambiarías para obtener otro resultado?',
 win:'Different oven, same trick. You nailed it!|Otro horno, el mismo truco. ¡Te salió!',
 play:'Floury high five! Sorry about the sleeve.|¡Choca esos cinco! Perdón por la harina en tu manga.',
 trace:'Watch for the first change in the mixture.|Busca el primer cambio en la mezcla.',
 tip:'Run a tiny test. Change one input and predict the difference.|Haz una prueba pequeña. Cambia un dato y predice la diferencia.',
 analogy:[
 'Each tray holds the same number of rolls.|Cada bandeja lleva igual cantidad de panes.',
 'An order for zero rolls is still an order.|Un pedido de cero panes sigue siendo un pedido.',
 'A sack marked “grain” might be rice only. Don’t pour wheat into it.|Un saco de granos puede ser solo de arroz. No le eches trigo.',
 'Two bakers are stirring the very same bowl.|Dos panaderas revuelven el mismo tazón.',
 'Sift out the lumps before you weigh the flour.|Quita los grumos antes de pesar la harina.',
 'Handing over my recipe book is different from letting you read it.|Entregarte mi recetario es distinto de dejarte leerlo.'
 ]},
{
 trait:'Steady protector|Protector paciente',
 hello:'I’m Moss. I’ll hold the gate. You set the pace.|Soy Moss. Yo sostengo la puerta. Tú marcas el paso.',
 plan:'Let’s find solid ground for your first step.|Busquemos terreno firme para tu primer paso.',
 ok:'That step held. Here’s what supported it.|Ese paso fue firme. Esto lo sostuvo.',
 retry:'Back to the last step we trust. We’ll build from there.|Volvamos al último paso seguro. Seguimos desde ahí.',
 pause:'Rest a moment. The orchard will still be here.|Descansa un momento. El huerto seguirá aquí.',
 recall:'Which step has to hold for the rest to work?|¿Qué paso debe mantenerse firme para que funcione el resto?',
 win:'You carried that idea all the way to a new problem.|Llevaste esa idea hasta un problema nuevo.',
 play:'Paw bump. Gently. These gauntlets are heavy.|Choque de patitas. Suavecito. Pesan estos guantes.',
 trace:'Check the ground after each step.|Revisa el terreno después de cada paso.',
 tip:'Try the smallest valid case. Check each step before the next.|Prueba el caso válido más pequeño. Revisa cada paso antes de seguir.',
 analogy:[
 'Picture rows with the same number of apple trees.|Imagina hileras con igual número de manzanos.',
 'An empty seed packet is different from a missing packet.|Un sobre vacío es distinto de un sobre perdido.',
 'A fruit basket may be reserved for pears. Check before adding an apple.|Una cesta de fruta puede ser solo para peras. Revisa antes de meter una manzana.',
 'Two paths lead to one tree. Prune it and both paths end at a pruned tree.|Dos caminos llevan al mismo árbol. Si lo podas, se verá podado desde ambos.',
 'Keep the ripe apples, then weigh what remains.|Conserva las manzanas maduras y pesa lo que queda.',
 'Lending my shield for a moment differs from giving it away.|Prestar mi escudo un momento es distinto de regalarlo.'
 ]},
{
 trait:'Curious skeptic|Investigadora curiosa',
 hello:'Vesper here. I keep a whole atlas of things I once got wrong.|Soy Vesper. Tengo un atlas entero de cosas en las que me equivoqué.',
 plan:'A working hypothesis. You get to revise it.|Una hipótesis provisional. Tú puedes corregirla.',
 ok:'The evidence fits. Let’s name the rule.|La evidencia encaja. Pongámosle nombre a la regla.',
 retry:'Interesting. One assumption needs a closer look.|Interesante. Hay una suposición que debemos examinar.',
 pause:'A blank page is useful. Write down only what you know for certain.|Una página en blanco sirve. Anota solo lo que sabes con certeza.',
 recall:'What counterexample would disprove the tempting wrong rule?|¿Qué contraejemplo refutaría la regla equivocada que parecía tan convincente?',
 win:'A second observation supports your theory. Into the atlas it goes.|Otra observación respalda tu teoría. Al atlas con ella.',
 play:'A high five! I’ll record this rare celestial event.|¡Choca esos cinco! Registraré este raro fenómeno celeste.',
 trace:'Compare the evidence before and after each line.|Compara la evidencia antes y después de cada línea.',
 tip:'Look for one input that could disprove your prediction.|Busca un dato que pueda refutar tu predicción.',
 analogy:[
 'Count equal groups of stars on each page of the atlas.|Cuenta grupos iguales de estrellas en cada página del atlas.',
 'Zero stars observed is data. No observation is a gap.|Observar cero estrellas es un dato. No observar es un vacío.',
 'A star catalog may list only red giants. A blue star might not belong.|Un catálogo estelar puede admitir solo gigantes rojas. Una estrella azul podría no caber.',
 'Two index entries can point to the same page.|Dos entradas del índice pueden apuntar a la misma página.',
 'Select the visible stars, then convert their distances.|Selecciona las estrellas visibles y luego convierte sus distancias.',
 'Consulting the atlas leaves it in my care. Transferring it changes its keeper.|Consultar el atlas lo deja a mi cargo. Transferirlo cambia a su guardián.'
 ]},
{
 trait:'Daring pathfinder|Exploradora intrépida',
 hello:'Nova, courier of Tideglass! I’ve got a map. You pick the destination.|¡Soy Nova, mensajera de Tideglass! Tengo un mapa. Tú eliges el destino.',
 plan:'I marked a route. Check it with me before we sail.|Tracé una ruta. Revísala conmigo antes de zarpar.',
 ok:'Right on course. Here’s the landmark you spotted.|Rumbo correcto. Esta fue la señal que viste.',
 retry:'We took a detour. Find the first turn that led us away.|Nos desviamos. Busca el primer giro que nos alejó.',
 pause:'Let’s dock for a minute and check our bearings.|Atraquemos un minuto para revisar el rumbo.',
 recall:'How would you guide another courier through that last turn?|¿Cómo guiarías a otro mensajero en ese último giro?',
 win:'New route, safe landing! You can take the helm.|¡Ruta nueva y llegada segura! Te cedo el timón.',
 play:'High five, captain! Mind the sail.|¡Choca esos cinco, capitán! Cuidado con la vela.',
 trace:'Follow one parcel from dock to door.|Sigue un paquete desde el muelle hasta la puerta.',
 tip:'Trace one input to its destination. Mark where it changes course.|Sigue un dato hasta su destino. Marca dónde cambia de rumbo.',
 analogy:[
 'Each boat carries the same number of parcels.|Cada barco lleva la misma cantidad de paquetes.',
 'A ship with no cargo still arrived. A missing ship didn’t.|Un barco sin carga sí llegó. Uno desaparecido no.',
 'A mailbag might take only postcards. Don’t slip a parcel inside.|Una saca puede admitir solo postales. No metas un paquete.',
 'Two addresses can lead to the same front door.|Dos direcciones pueden llevar a la misma puerta.',
 'Sort out local mail before stamping the remaining letters.|Separa el correo local antes de sellar las cartas restantes.',
 'Reading the address leaves the parcel with me. Delivery hands it over.|Leer la dirección me deja el paquete. Entregarlo lo pone en otras manos.'
 ]},
{
 trait:'Gentle musician|Músico sensible',
 hello:'I’m Mango. My guitar has a loose string. We can still make music.|Soy Mango. Mi guitarra tiene una cuerda floja. Aun así podemos hacer música.',
 plan:'Let’s try the first few notes together. Tell me how they sound.|Probemos juntos las primeras notas. Dime cómo te suenan.',
 ok:'You caught the rhythm. Here’s the pattern I hear.|Captaste el ritmo. Este es el patrón que escucho.',
 retry:'I hear where the rhythm slipped. Let’s play that part slowly.|Oigo dónde perdimos el ritmo. Toquemos esa parte despacio.',
 pause:'Every song has rests. I’ll keep your place.|Toda canción tiene silencios. Te guardo el lugar.',
 recall:'If you had to teach me this pattern without the code, what would you say?|Si tuvieras que enseñarme este patrón sin el código, ¿qué me dirías?',
 win:'You heard the same melody in a different song.|Reconociste la misma melodía en otra canción.',
 play:'Tap a beat with me. I’ll take the next bar.|Marca el ritmo conmigo. Yo sigo el próximo compás.',
 trace:'Read it slowly, one line per beat.|Lee despacio, una línea por pulso.',
 tip:'Read the lines aloud. Listen for what repeats and what changes.|Lee las líneas en voz alta. Escucha qué se repite y qué cambia.',
 analogy:[
 'Each bar of the song has the same number of beats.|Cada compás de la canción tiene el mismo número de pulsos.',
 'A written rest belongs in the song. A missing bar leaves a gap.|Un silencio escrito pertenece a la canción. Un compás perdido deja un hueco.',
 'A music case may fit only a flute. My guitar is an instrument too, but it won’t fit.|Un estuche puede ser solo para flauta. Mi guitarra también es un instrumento, pero no cabe.',
 'Two musicians share one guitar. Tune it and we both hear the change.|Dos músicos compartimos una guitarra. Si la afinas, ambos oímos el cambio.',
 'Keep the high notes, then play them an octave lower.|Conserva las notas agudas y luego tócalas una octava más abajo.',
 'You can play my guitar for a song or take it home as yours.|Puedes tocar mi guitarra una canción o llevártela a casa como tuya.'
 ]},
{
 trait:'Compassionate mentor|Mentor compasivo',
 hello:'I’m Limón. I saved you a seat by the lamp. You can ask me anything.|Soy Limón. Te guardé un puesto junto a la lámpara. Puedes preguntarme lo que quieras.',
 plan:'Here’s where I’d begin if we were sharing a desk.|Si compartiéramos pupitre, yo empezaría aquí.',
 ok:'You noticed a detail that matters. Let’s put it into words.|Viste un detalle importante. Pongámoslo en palabras.',
 retry:'I’ve made that guess too. Let’s give the confusing part a name.|Yo también pensé eso alguna vez. Pongámosle nombre a lo que nos confundió.',
 pause:'We have time. I’ll hold the lamp while you find your words.|Tenemos tiempo. Sostengo la lámpara mientras encuentras las palabras.',
 recall:'How would you explain this to someone on their very first day?|¿Cómo se lo explicarías a alguien en su primer día?',
 win:'Now you have something you can teach someone else.|Ahora tienes algo que puedes enseñarle a otra persona.',
 play:'Paw to paw. I’m glad you’re here.|Patita con patita. Me alegra que estés aquí.',
 trace:'Pause at each line and say what it does in plain words.|Detente en cada línea y di con palabras sencillas qué hace.',
 tip:'Explain the line as if I’d never seen code before.|Explícame la línea como si nunca hubiera visto código.',
 analogy:[
 'Every table at the shelter needs the same number of bowls.|Cada mesa del refugio necesita la misma cantidad de platos.',
 'Zero beds available tells us something. A missing report doesn’t.|Cero camas disponibles nos dice algo. Un informe ausente no.',
 'A donation box may be for blankets only. Check before adding shoes.|Una caja de donaciones puede ser solo para cobijas. Revisa antes de meter zapatos.',
 'Two people read by one lamp. Turn it down and both notice.|Dos personas leen con una lámpara. Si bajas la luz, ambas lo notan.',
 'Find the families who need dinner, then count their portions.|Busca a las familias que necesitan cenar y luego cuenta sus porciones.',
 'Sharing the light leaves me holding the lamp. Giving you the lamp changes who carries it.|Compartir la luz deja la lámpara en mis manos. Entregártela cambia quién la lleva.'
 ]}
]
function voice(hero,event,topic){
 const line=voices[hero][event]
 return tr(Array.isArray(line)?line[topic]:line)
}
const cast=['Ember','Moss','Vesper','Nova','Mango','Limón']
const roles=['Fox mage|Mago zorro','Panda guard|Panda guardián','Owl scholar|Búho erudito','Cat scout|Gato explorador','Shepherd of MOTIFF|Pastor de MOTIFF','Keeper of the lamp|Guardián de la lámpara']
const interview=[
 ['Where are you starting from?|¿Desde dónde empiezas?', 'I’ve never written code|Nunca he programado','I can follow an example|Puedo seguir un ejemplo','I build things independently|Construyo proyectos por mi cuenta'],
 ['What would you like to do first?|¿Qué te gustaría hacer primero?', 'Understand how programs work|Entender cómo funcionan los programas','Build an app or a backend|Crear una aplicación o un servicio','Work with data and collections|Trabajar con datos y colecciones','Prevent bugs and understand memory|Evitar errores y entender la memoria'],
 ['Do you have a language in mind?|¿Tienes algún lenguaje en mente?', 'Choose for me|Elige por mí','Kotlin','Java','Rust'],
 ['What usually helps an idea click?|¿Qué suele ayudarte a entender una idea?', 'A story from everyday life|Una historia cotidiana','A diagram I can follow|Un diagrama paso a paso','An example I can change|Un ejemplo que pueda cambiar'],
 ['How much time can you give this?|¿Cuánto tiempo le puedes dar?', '15 minutes, five days a week|15 minutos, cinco días a la semana','30 minutes, five days a week|30 minutos, cinco días a la semana','Two hours on two days|Dos horas, dos días a la semana','An hour, five days a week|Una hora, cinco días a la semana']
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
const fullHero=id=>globalThis.companionBody?.(id,ranked.avatar(id))??ranked.avatar(id)
function chooseHero(s){
 main.innerHTML='<section id="mt" translate="no"><div class="mtChoose"><small>MOTIFF</small>'+(p.guideChosen?'':'<p class="mtHello">'+tr('Welcome. In this kingdom, King Mango rules with music and Grandmaster Limón keeps the lamp of learning lit. Nobody here learns alone.|Te damos la bienvenida. En este reino, el rey Mango gobierna con música y el gran maestro Limón mantiene encendida la lámpara del saber. Aquí nadie aprende solo.')+'</p>')+'<h1>'+tr('Choose your companion|Elige a tu compañero')+'</h1><p>'+tr('They explain in their own way. You can change companion later and keep all your progress.|Cada uno explica a su manera. Puedes cambiar después sin perder tu progreso.')+'</p><div class="mtCast">'+cast.map((n,i)=>'<button data-hero="'+i+'">'+fullHero(i)+'<strong>'+n+'</strong><small>'+tr(roles[i])+'</small><span class="mtTrait">'+voice(i,'trait')+'</span></button>').join('')+'</div></div></section>'
 document.querySelector('#mt').onclick=e=>{
 const id=e.target.closest('[data-hero]')?.dataset.hero
 if(id==null||!cast[id])return
 ranked.select(+id,true,true)
 globalThis.saga?.refreshCompanion?.()
 p.guideChosen=true;save()
 s.phase=s.resume||(s.step===interview.length?'open':'profile');delete s.resume;draw()
 }
}
function start(){
 load()
 const profile=p.profile
 session={phase:p.guideChosen&&ranked.player().hero!=null?(profile?'open':'profile'):'choose',
 draft:profile?[...profile]:[...(p.draft||[])],step:profile?0:(p.draft||[]).length,
 beginner:profile?.[0]===0,i:p.next??(profile?chooseStart(p,profile):0),miss:0,mode:Adapter.mode(p)}
 if(session.step===interview.length&&session.phase!=='choose'){session.phase='open';session.i=chooseStart(p,session.draft)}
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
const walkthroughs=[
['Two trays each hold six cups. Write the units beside the numbers. Trays × cups per tray gives cups. Adding 2 and 6 would mix counts of different things.|Dos bandejas tienen seis tazas cada una. Anota las unidades junto a las cifras. Bandejas × tazas por bandeja da tazas. Sumar 2 y 6 mezclaría cantidades de cosas distintas.',
'2 × 6 → 6 + 6 → 12\n2 × (6 − 1) → 2 × 5 → 10',
'Take one cup off each tray and you lose two cups. Take one off the whole order and you lose just one. Parentheses tell you which amount changes before multiplication.|Si quitas una taza de cada bandeja, pierdes dos. Si quitas una del pedido completo, pierdes solo una. Los paréntesis indican qué cantidad cambia antes de multiplicar.'],
['A form can have a missing nickname or a nickname that is present but empty. A safe call checks the receiver before reading its length. If the receiver is missing, the whole safe call produces null.|En un formulario, el apodo puede faltar o estar presente y vacío. Una llamada segura comprueba el receptor antes de leer su longitud. Si falta el receptor, toda la llamada produce null.',
'null  → ?.length → null → ?: 9 → 9\n""    → ?.length → 0    → ?: 9 → 0\n"Ada" → ?.length → 3    → ?: 9 → 3',
'The fallback examines the result of the safe call. To treat blank names as absent too, apply takeIf { it.isNotBlank() } to a present name before measuring it.|La alternativa examina el resultado de la llamada segura. Para tratar también un apodo en blanco como ausente, aplica takeIf { it.isNotBlank() } al apodo presente antes de medirlo.'],
['Imagine a caller lends you a list of whole numbers. You only see a view that promises some subtype of Number. Each item can be read as a Number, but the owner still expects every item to be an Int.|Imagina que alguien te presta una lista de enteros. Solo ves una proyección que garantiza algún subtipo de Number. Puedes leer cada elemento como Number, pero el propietario sigue esperando que todos sean Int.',
'val ids = mutableListOf(8)\nval view: MutableList<out Number> = ids\nval first: Number = view.first()',
'Even writing an Int through this view is unsafe in general. Another caller could lend you a list of Double. For a function that inserts integers, use a consumer such as MutableList<in Int>.|En general, ni siquiera es seguro escribir un Int mediante esta vista. Otra persona podría prestarte una lista de Double. Si la función inserta enteros, usa un consumidor como MutableList<in Int>.'],
['Draw a box for each array allocation and an arrow for each variable. Assignment copies an arrow. Changing a slot through either arrow changes what both readers see.|Dibuja una caja por cada arreglo creado y una flecha por cada variable. La asignación copia una flecha. Modificar una posición mediante cualquiera de las flechas cambia lo que ven ambos lectores.',
'int[] a = {7};\nint[] b = a;\nint[] c = a.clone();\nb[0] = 9;\n// a[0] → 9    c[0] → 7',
'Cloning creates new outer slots. If those slots contain references to rows, both arrays still point at the same rows. To isolate a grid of integers, copy each row too.|Clonar crea posiciones externas nuevas. Si contienen referencias a filas, ambos arreglos aún apuntan a las mismas filas. Para aislar una matriz de enteros, copia también cada fila.'],
['Follow one value at a time. A terminal operation such as sum requests the data. Each surviving value flows to the next operation, while a rejected value stops at the filter.|Sigue un valor a la vez. Una operación terminal como sum solicita los datos. Cada valor aceptado pasa a la siguiente operación y cada valor rechazado se detiene en el filtro.',
'[2, 4, 6] → filter(n > 3) → [4, 6]\n[4, 6] → map(n − 2) → [2, 4] → sum = 6',
'Move the subtraction before the filter and the candidates become 0, 2 and 4. Only 4 survives. The lists above are a way to trace the calculation on paper. Java can process these steps without building intermediate lists.|Al restar antes del filtro, los candidatos pasan a ser 0, 2 y 4. Solo queda el 4. Las listas anteriores sirven para seguir el cálculo en papel. Java puede procesar estos pasos sin crear listas intermedias.'],
['A String owns a buffer. Passing the value to a function that takes a String transfers responsibility for freeing that buffer. A function that only reads the text can take a shared reference instead.|Un String es dueño de un búfer. Pasar el valor a una función que recibe un String transfiere la responsabilidad de liberar ese búfer. Una función que solo lee el texto puede recibir una referencia compartida.',
'fn size(s: &str) -> usize { s.len() }\nlet city = String::from("Lima");\nlet n = size(&city);\nprintln!("{city} {n}");',
'The borrow allows size to read the bytes while city keeps ownership. After the call, city is still usable. Choose clone when the recipient needs a separate owned copy and the extra allocation is justified.|El préstamo permite que size lea los bytes mientras city conserva la propiedad. Después de la llamada aún puedes usar city. Elige clone cuando el destinatario necesite una copia propia y se justifique la memoria adicional.']
]
function explain(i){
 const [context,trace,contrast]=walkthroughs[i]
 return '<section class="mtWalk"><h3>'+tr('Follow the example|Sigue el ejemplo')+'</h3><p>'+esc(tr(context))+'</p><pre>'+esc(trace)+'</pre><p>'+esc(tr(contrast))+'</p></section>'
}
function waitForPause(s){
 clearTimeout(timer)
 timer=setTimeout(()=>{
   if(visible()&&!document.hidden&&session===s&&!document.querySelector('#mtForm input')?.value){
     s.pause=true;s.mode=1;draw()
   }
 },5*60*1000)
}
for(const event of ['pointermove','pointerdown','keydown','wheel','scroll','touchstart','touchmove','input','click','focusin','visibilitychange']){
 document.addEventListener?.(event,()=>{
   if(timer&&visible()&&session&&!session.pause)waitForPause(session)
 },{capture:true,passive:true})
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
 globalThis.saga?.react?.(ok?'win':'retry')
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
 clearTimeout(timer);timer=null
 const s=session,{phase,i}=s,c=topics[i],h=ranked.player().hero
 if(phase==='choose'||h==null)return chooseHero(s)
 const name=cast[h],say=event=>voice(h,event,i)
 const button=(label,action,primary=false)=>'<button type="button" class="'+(primary?'mtGreen':'mtOption')+'" data-do="'+action+'">'+tr(label)+'</button>'
 const code=x=>'<pre dir="ltr">'+esc(x)+'</pre>'
 const stat=p.skills.filter(a=>a.transfer&&a.p>=.7).length
 const first=phase==='open',end=phase==='close',active=!first&&!end&&phase!=='done'
 let content='',tag='',mood=s.pause||s.hints?'support':phase==='transfer'?'challenge':end||phase==='done'?'joy':'curious'
 if(phase==='profile'){
 const q=interview[s.step]
 tag=tr('Getting to know you|Para conocerte')+' · '+(s.step+1)+'/'+interview.length
 content=(s.step===0?'<p class="mtHello">'+say('hello')+'</p>':'')+'<h1>'+tr(q[0])+'</h1><div class="mtAnswers">'+q.slice(1).map((label,j)=>button(label,'pick'+j)).join('')+'</div>'+button('Back|Volver','back')
 }else if(first){
 const [level,goal,lang,format]=s.draft
 tag=tr('Your starting point|Tu punto de partida')
 const path=routeFor(s.draft)
 const bridge=level===0&&i===0
 const next=path.find(k=>k!==i&&!p.skills[k].transfer)
 const road=globalThis.roadmap?.preview(s.draft)
 content='<p class="mtHello">'+say('plan')+'</p>'+(road?'<h1>'+tr('Your road starts here: |Tu camino empieza aquí: ')+tr(road.title)+'</h1><p>'+tr(road.why)+'</p>'+button('See my roadmap|Ver mi mapa','roadmap',true)+'<h2>'+tr('Or warm up with me|O calienta conmigo')+'</h2>':'')+'<h1>'+languageFor(i,s.draft)+' · '+tr(c[1])+'</h1><ul>'+s.draft.slice(0,3).map((x,j)=>'<li>'+tr(interview[j][x+1])+'</li>').join('')+'</ul><p class="mtNote">'+(bridge?tr('We’ll use a shopping total to learn how a program runs, one line at a time.|Usaremos el total de una compra para aprender cómo se ejecuta un programa, línea por línea.'):tr(rationale[i]))+' '+tr(approach[format])+'</p>'+(next!=null?'<small>'+tr('Next|Después')+' · '+topics[next][0]+' · '+tr(topics[next][1])+'</small>':'')+'<p>'+tr('Does this match where you are, or should I adjust?|¿Coincide con tu nivel o lo ajustamos?')+'</p>'+button('Start my lesson|Empezar mi lección','start',!road)+button('Adjust my plan|Ajustar mi plan','adjust')+button('Change companion|Cambiar de compañero','switch')
 }else if(phase==='done'){
 tag=tr('Session complete|Sesión completa')
 content='<h1>'+tr('Your own words|En tus palabras')+'</h1><p>'+esc(p.note)+'</p>'+button('Next session|Siguiente sesión','new',true)
 }else{
 tag=languageFor(i,p.profile)+' · '+tr(c[1])+' / '+(end?tr('Recall|Recuerdo'):phase==='reason'?tr('Reasoning|Razonamiento'):phase==='transfer'?tr('Transfer|Transferencia'):tr('Practice|Práctica'))
 if(s.feedback&&!(s.row===5&&s.feedback.ok)){
 const f=s.feedback,t=topics[f.i]
 content+='<p class="mtNote">'+(say(f.ok?'ok':'retry')+' '+tr(t[4]))+'</p>'
 }
 if(end){
 content+='<h1>'+say('win')+'</h1><p>'+tr('You practiced|Practicaste')+' · '+tr(c[2])+' · '+tr(c[3])+'</p><p>'+tr('Up next|A continuación')+' · '+tr(topics[s.next][1])+'</p><label for="mtRecall">'+say('recall')+'</label><textarea id="mtRecall" maxlength="600" rows="3"></textarea>'+button('Save reflection|Guardar reflexión','save',true)
 }else{
 const r=c[9+s.row],binary=typeof r[1]==='boolean'
 if(s.beginner&&i===0&&phase==='practice')content+='<p>'+tr('Read from top to bottom. A name holds a number. The star multiplies and the last line shows the result.|Lee de arriba abajo. Un nombre guarda un número. El asterisco multiplica y la última línea muestra el resultado.')+'</p>'
 content+='<small>'+tr(c[2])+' · '+tr(c[3])+'</small>'
 if(phase==='practice'||s.hints||s.pause)content+=s.row===0||s.hints||s.pause?explain(i):'<details><summary>'+tr('Review the example|Repasar el ejemplo')+'</summary>'+explain(i)+'</details>'
 if(typeof pdfLink==='function'){
 const ref=[0,3,4,26,27,29][i]
 const book=i===0?({Java:'E',Rust:'R'}[languageFor(i,p.profile)]||'K'):['K','K','K','E','M','R'][i]
 content+=pdfLink(book,i===2||i===3||book!==readings[ref][1]?'':ref)
 }
 if(s.pause)content+='<p>'+say('pause')+'</p>'
 if(s.hints||s.pause||phase==='practice'){
 s.shown=true
 content+='<div class="mtHelp">'+(s.hints>=2?code(c[7]):s.mode===0?say('analogy'):s.mode===2?tryExample(i):code(c[6]))+'<br>'+tr(c[8])+'</div>'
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
 if(!s.pause)waitForPause(s)
 }
 }
 main.innerHTML='<section id="mt" data-session="'+(active?'lesson':'setup')+'" translate="no"><div class="mtStats">'+p.xp+' XP <span>✦ '+p.streak+' '+tr('days|días')+'</span><span>◉ '+stat+'/6 '+tr('mastered|dominados')+'</span></div><div class="mtStage" data-guide="'+h+'"><div class="mtFace '+mood+'">'+fullHero(h)+'<b>'+({support:'♡',challenge:'↗',joy:'✦',curious:'?'})[mood]+'</b></div><strong>'+name+'</strong><small>'+tag+'</small></div><article aria-live="polite">'+content+'</article><button class="mtBack" data-do="exit">'+tr('Explore curriculum|Explorar el plan de estudios')+' →</button></section>'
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
 if(s.step===interview.length){s.phase='open';s.i=chooseStart(p,s.draft);s.edited=true}
 return draw()
 }
 if(a==='new'){session=null;return start()}
 if(a==='start'||a==='roadmap'){
 const changed=!p.profile||s.edited
 s.edited=false
 p.profile=[...s.draft];delete p.draft
 p.beginner=s.beginner=s.draft[0]===0
 if(changed){p.formats=[0,0,0];p.formats[s.draft[3]]=4}
 if(a==='roadmap'){save();return go(11)}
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
const adjust=()=>{go(10);session.step=0;session.phase='profile';draw()}
return {show,evidence,profile:()=>load().profile,adjust,voice,topics,Profiler,Diagnoser,Evaluator,Adapter,Planner,fresh}
})()
globalThis.mentor=mentor
