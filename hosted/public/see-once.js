// Lesson: idempotency. A deterministic model of a client, a payment service, its database and a broker. Nothing here is a real network.
import {plate,words,box,wire,mark,glyph} from './see-draw.js'
import {grade} from './see-memory.js'
export const modes=['none','memory','check','unique'],faults=['none','request','ack','crash','double']
const code={
none:`fun pay(request: Payment): Receipt {
    val id = db.insert(request.amount)
    return Receipt(id)
}`,
memory:`val seen = HashMap<String, Receipt>()   // in the memory of the service

fun pay(key: String, amount: Int): Receipt {
    seen[key]?.let { return it }
    val id = db.insert(key, amount)
    return Receipt(id).also { seen[key] = it }
}`,
check:`fun pay(key: String, amount: Int): Receipt {
    val old = db.findByKey(key)
    if (old != null) return Receipt(old.id)
    val id = db.insert(key, amount)
    return Receipt(id)
}`,
unique:`// payments.key is UNIQUE in the table
fun pay(key: String, amount: Int): Receipt {
    val id = db.insertOrNull(key, amount)   // ON CONFLICT (key) DO NOTHING
        ?: db.findByKey(key).id
    return Receipt(id)
}`}
const at={none:{insert:2,reply:3},memory:{ask:4,insert:5,reply:6},check:{ask:2,found:3,insert:4,reply:5},unique:{insert:3,found:4,reply:5}}
export function simulate({mode,fault,losses,amount}){
 const frames=[],rows=[],mails=[],seen=new Map();let sent=0,told=false,up=true
 const L=at[mode],keyed=mode!=='none'
 const add=(say,more={})=>frames.push({say,mode,rows:rows.map(r=>({...r})),mails:[...mails],told,up,amount,keyed,facts:[['Requests sent|Peticiones enviadas',sent],['Payments saved|Pagos guardados',rows.length,rows.length>1],['Charged|Cobrado','$'+rows.length*amount,rows.length>1]],...more})
 const send=(n,say,lost)=>{sent=n;add(say,{pack:{from:'client',to:'service',text:keyed?'key k7 · $'+amount:'$'+amount,lost},bad:!!lost})}
 const insert=(n,say)=>{rows.push({id:'P'+(rows.length+1),key:keyed?'k7':null,n});add(say||`The service saves payment P${rows.length}. In the same transaction it notes the event to announce.|El servicio guarda el pago P${rows.length}. En la misma transacción anota el evento que debe anunciar.`,{line:L.insert,pack:{from:'service',to:'db',text:'INSERT'},fresh:rows.length-1,bad:rows.length>1})}
 const announce=id=>{mails.push(id);add(`The saved event reaches the broker, and a receipt for ${id} is sent by mail.|El evento guardado llega al broker, y se envía por correo un recibo de ${id}.`,{pack:{from:'broker',to:'mail',text:id},bad:mails.length>1})}
 const refuse=()=>add('The key k7 is already in the table. The database refuses the second row, and the service reads the first one.|La clave k7 ya está en la tabla. La base rechaza la segunda fila, y el servicio lee la primera.',{line:L.found,pack:{from:'service',to:'db',text:'k7?'},hit:0})
 const wait=()=>add('The client hears nothing. It cannot know if the payment was saved or not. After a while, it tries again.|El cliente no oye nada. No puede saber si el pago se guardó o no. Pasado un tiempo, lo intenta otra vez.',{clock:true})
 add(`A customer presses Pay for $${amount}. ${keyed?'The app creates one key, k7, for this purchase, and it will send the same key in every try.':'The app sends only the amount.'}|Una clienta pulsa Pagar por $${amount}. ${keyed?'La app crea una clave, k7, para esta compra, y enviará la misma en cada intento.':'La app envía solo el importe.'}`)
 if(fault==='double'){
  sent=2;add('Two taps, two requests at the same moment. Two copies of the service take one each.|Dos toques, dos peticiones en el mismo instante. Dos copias del servicio toman una cada una.',{pack:{from:'client',to:'service',text:'2 ×'},twin:true})
  if(mode==='memory')add('Each copy looks in its own memory. Neither has seen k7.|Cada copia mira en su propia memoria. Ninguna ha visto k7.',{line:L.ask,twin:true})
  if(mode==='check')add('Both ask the table for k7 before either has saved. Both read: nothing there.|Ambas preguntan a la tabla por k7 antes de que alguna guarde. Ambas leen: no hay nada.',{line:L.ask,pack:{from:'db',to:'service',text:'∅ ∅'},twin:true})
  insert(1,'The first copy saves its payment.|La primera copia guarda su pago.');frames.at(-1).twin=true
  if(mode==='unique'){refuse();frames.at(-1).twin=true}
  else{insert(2,mode==='check'?'The second copy already decided, so it saves too. Looking first and saving later left a gap between them.|La segunda copia ya había decidido, así que también guarda. Mirar primero y guardar después dejó un hueco entre ambas.':'The second copy saves another payment for the same purchase.|La segunda copia guarda otro pago por la misma compra.');frames.at(-1).twin=true}
  for(const r of [...rows])announce(r.id)
  told=true;add('Both requests get their answer.|Las dos peticiones reciben su respuesta.',{line:L.reply,pack:{from:'service',to:'client',text:'200 '+rows.map(r=>r.id).join(', ')},twin:true})
 }else for(let n=1;!told;n++){
  const broken=n<=losses
  if(fault==='request'&&broken){send(n,'The request is lost on its way. The service never saw it.|La petición se pierde en el camino. El servicio nunca la vio.',true);wait();continue}
  send(n,n===1?'The request arrives at the payment service.|La petición llega al servicio de pagos.':`Try number ${n}. For the service, ${keyed?'it carries a key that it can recognise':'it looks exactly like a new purchase'}.|Intento número ${n}. Para el servicio, ${keyed?'lleva una clave que puede reconocer':'es idéntica a una compra nueva'}.`)
  let found=false
  if(mode==='memory'){found=seen.has('k7');add(found?'The service remembers k7. It repeats the first answer and saves nothing.|El servicio recuerda k7. Repite la primera respuesta y no guarda nada.':'The service looks in its memory. It does not know k7.|El servicio mira en su memoria. No conoce k7.',{line:L.ask})}
  if(mode==='check'){found=rows.length>0;add(found?'The table already has k7. The service answers with the first payment and saves nothing.|La tabla ya tiene k7. El servicio responde con el primer pago y no guarda nada.':'The service asks the table for k7. Nothing there.|El servicio pregunta a la tabla por k7. No hay nada.',{line:found?L.found:L.ask,pack:{from:'service',to:'db',text:'k7?'},hit:found?0:undefined})}
  if(mode==='unique'&&rows.length){refuse();found=true}
  if(!found){
   insert(n);if(mode==='memory')seen.set('k7',1)
   announce(rows.at(-1).id)
   if(fault==='crash'&&broken){seen.clear();up=false;add('The service stops just after saving, before it answers.'+(mode==='memory'?' What it had in memory is gone.':'')+'|El servicio se cae justo después de guardar, antes de responder.'+(mode==='memory'?' Lo que tenía en memoria se perdió.':''),{bad:true});up=true;wait();continue}
  }
  if(fault==='ack'&&broken){add('The payment is saved, but the answer is lost on its way back.|El pago está guardado, pero la respuesta se pierde de vuelta.',{line:L.reply,pack:{from:'service',to:'client',text:'200',lost:true},bad:true});wait();continue}
  told=true;add(`The answer arrives: paid, with receipt ${rows[found?0:rows.length-1].id}.|Llega la respuesta: pagado, con recibo ${rows[found?0:rows.length-1].id}.`,{line:L.reply,pack:{from:'service',to:'client',text:'200'}})
 }
 const ok=rows.length===1
 add(ok?`One purchase, one payment of $${amount}, however many times it was sent: ${sent}.|Una compra, un pago de $${amount}, sin importar cuántas veces se envió: ${sent}.`:`One purchase, ${rows.length} payments. The customer paid $${rows.length*amount} instead of $${amount}.|Una compra, ${rows.length} pagos. La clienta pagó $${rows.length*amount} en vez de $${amount}.`,{good:ok,bad:!ok,end:true})
 return {frames,charges:rows.length,sent,mails:mails.length}
}
function build(i){const s=simulate(i);return {...s,code:code[i.mode],lang:'Kotlin'}}
const turn=(list,v)=>list[(list.indexOf(v)+1)%list.length]
const hands={say:'Break things. Press the cable to cut it, the service to stop it, the phone to tap twice, and the table to change the protection.|Rompe cosas. Pulsa el cable para cortarlo, el servicio para detenerlo, el teléfono para tocar dos veces y la tabla para cambiar la protección.',then:'play',
 tap:(id,i)=>id==='net'?{...i,fault:turn(['none','request','ack'],i.fault)}:id==='service'?{...i,fault:i.fault==='crash'?'none':'crash'}:id==='client'?{...i,fault:i.fault==='double'?'none':'double'}:id==='db'?{...i,mode:turn(modes,i.mode)}:null}
function draw(f,{narrow,t,hands:live}){
 const w=narrow?350:720,N=narrow?{client:[6,42,112,70],service:[200,42,134,70],db:[6,168,326,150],broker:[200,356,134,48],mail:[6,356,146,92]}:{client:[14,66,138,84],service:[262,66,160,84],db:[500,26,200,184],broker:[262,268,160,56],mail:[14,246,180,92]},items=[]
 const title=(name,sub)=>words(12,24,t(name),{size:15,kind:'Head'})+(sub?words(12,narrow?48:52,t(sub),{size:13,kind:'Soft'}):'')
 const node=(k,tone,name,sub,info,extra='',more={})=>items.push(box(k,N[k][0],N[k][1],N[k][2],N[k][3],title(name,sub)+extra,{tone,deep:narrow?5:7,label:name,info,...more}))
 const at2=k=>[N[k][2]-34,N[k][3]-34],busy=k=>f.pack&&[f.pack.from,f.pack.to].includes(k),press=tap=>live?{tap}:{}
 node('client','edge','Customer app|App cliente',f.told?'paid|pagado':f.clock?'waiting…|esperando…':f.keyed?'key k7|clave k7':'$'+f.amount+'|$'+f.amount,'The app only knows what it hears back. Silence can mean three things: the request was lost, the service is slow, or the answer was lost.|La app solo sabe lo que oye de vuelta. El silencio puede significar tres cosas: se perdió la petición, el servicio va lento o se perdió la respuesta.',glyph(...at2('client'),'phone',1.4)+(f.told?mark(N.client[2]-4,2,'yes'):f.clock?mark(N.client[2]-4,2,'ask'):''),{live:f.clock||busy('client'),...press('Tap twice or once|Tocar dos veces o una')})
 // Two copies stand one behind the other.
 if(f.twin)items.push({id:'copy',x:N.service[0]+20,y:N.service[1]-15,z:0,svg:plate(N.service[2],N.service[3],{tone:'safety',deep:narrow?3:7})})
 node('service',f.up?'safety':'bad','Payments|Pagos',!f.up?'stopped|caído':f.twin?'two copies|dos copias':f.mode==='memory'?(narrow?'has a memory|con memoria':'keys in memory|claves en memoria'):'one copy|una copia','The service that charges. It may run as several copies, and any copy may stop at any moment.|El servicio que cobra. Puede correr como varias copias, y cualquiera puede detenerse en cualquier momento.',(narrow?'':glyph(...at2('service'),'server',1.3))+(f.up?'':mark(N.service[2]-4,2,'no')),{live:busy('service'),...press('Stop it after saving, or not|Detenerlo tras guardar, o no')})
 node('broker','message','Broker|Broker','','It carries the saved events to other services. Most brokers may deliver an event more than once, so the readers must be idempotent too.|Lleva los eventos guardados a otros servicios. Muchos brokers pueden entregar un evento más de una vez, así que los lectores también deben ser idempotentes.',glyph(N.broker[2]-34,14,'broker',1.2),{live:busy('broker')})
 node('mail','plain','Receipts by mail|Recibos por correo','','Each saved payment sends one receipt.|Cada pago guardado envía un recibo.',narrow?'':glyph(N.mail[2]-32,12,'mail',1.1))
 if(!f.mails.length)items.push({id:'nomail',x:N.mail[0]+12,y:N.mail[1]+58,z:1,svg:words(0,0,t('none yet|aún ninguno'),{size:13,kind:'Soft'})})
 const lw=narrow?28:34,edge=narrow?{a:[[128,76],[200,76]],b:[[262,117],[262,162]],c:[[262,321],[262,350]],d:[[200,380],[164,380]]}:{a:[[166,108],[262,108]],b:[[436,108],[500,108]],c:[[600,214],[438,290]],d:[[262,296],[208,296]]}
 f.mails.slice(0,4).forEach((m,i)=>items.push({id:'m'+i,x:N.mail[0]+9+i*(lw+6),y:N.mail[1]+42,z:2,from:edge.d[0],svg:plate(lw,34,{tone:i?'bad':'good',deep:3})+words(lw/2,22,m,{at:'middle',size:14,mono:true})}))
 const cols=[12,narrow?70:56,narrow?150:104]
 items.push(box('db',...N.db,words(12,24,'payments',{size:15,mono:true,kind:'Head'})+(f.mode==='unique'?glyph(N.db[2]-30,8,'key',1.1)+words(N.db[2]-36,24,'UNIQUE',{at:'end',size:13,mono:true}):'')+['id','key','amount'].map((c,i)=>words(cols[i],46,c,{size:13,kind:'Soft'})).join('')+(f.rows.length?'':words(12,74,t('empty|vacía'),{size:13,kind:'Soft'})),{tone:'data',deep:narrow?5:7,live:busy('db'),label:'Payments table|Tabla de pagos',info:f.mode==='unique'?'The rule `UNIQUE (key)` lives in the database, so all the copies of the service share it, and it survives a restart.|La regla `UNIQUE (key)` vive en la base de datos, así que todas las copias del servicio la comparten, y sobrevive a un reinicio.':'This table accepts any row. Nothing in it says that a purchase can be paid only once.|Esta tabla acepta cualquier fila. Nada en ella dice que una compra solo se paga una vez.',...press('Change the protection|Cambiar la protección')}))
 const rh=narrow?23:30
 f.rows.forEach((r,i)=>items.push({id:'p'+i,x:N.db[0]+7,y:N.db[1]+54+i*rh,z:2,from:edge.b[0],live:f.fresh===i||f.hit===i,svg:plate(N.db[2]-20,rh-6,{tone:f.hit===i?'good':i?'bad':f.fresh===i?'hot':'plain',deep:2.5})+words(5,narrow?13:17,r.id,{mono:true})+words(cols[1]-7,narrow?13:17,r.key||'—',{mono:true})+words(cols[2]-7,narrow?13:17,'$'+f.amount,{mono:true})+(i&&narrow?words(N.db[2]-26,13,t('again|repetido'),{at:'end',size:13}):''),label:`Payment ${r.id}|Pago ${r.id}`,info:i?`${r.id} is a second charge for the same purchase. Try number ${r.n} created it.|${r.id} es un segundo cobro por la misma compra. Lo creó el intento número ${r.n}.`:`${r.id} is the payment that the customer wanted.|${r.id} es el pago que la clienta quería.`}))
 const key=f.pack&&([f.pack.from,f.pack.to].includes('client')?'a':[f.pack.from,f.pack.to].includes('db')?'b':'d'),back=f.pack&&(f.pack.from==='service'&&f.pack.to==='client'||f.pack.from==='db')
 for(const k of 'abcd'){const on=key===k||key==='d'&&k==='c';items.push(wire('w'+k,...edge[k],{head:false,down:k==='c'||narrow&&k==='b',back:on&&back,dash:on&&!!f.pack.lost,tone:on?(f.pack.lost?'bad':'hot'):'line'}))}
 if(live)items.push({id:'net',x:narrow?138:187,y:narrow?59:91,z:1,live:true,tap:'Lose the request, the answer or nothing|Perder la petición, la respuesta o nada',label:'The cable|El cable',svg:plate(narrow?48:52,34,{tone:'hot',deep:4})+glyph(narrow?14:16,10,'cut',1.1)})
 if(f.pack){
  // A message goes the whole way. A lost one stops in the middle and falls.
  const {text,lost}=f.pack,pw=Math.max(44,text.length*8.2+16),[p,q]=edge[key],[s,e]=back?[q,p]:[p,q],k=lost||key!=='a'?.5:1,twin=f.twin&&f.pack.from==='client'
  const spot=([x,y],n=0)=>[Math.max(2,Math.min(w-pw-8,x-pw/2))+n*26,y-13+(key==='a'?(back?(narrow?49:58):narrow?-51:-60):0)+n*8],end=[s[0]+(e[0]-s[0])*k,s[1]+(e[1]-s[1])*k]
  for(const n of twin?[0,1]:[0])items.push({id:'pack'+n+f.rows.length+f.pack.from+f.pack.to+f.facts[0][1]+text,x:spot(end,n)[0],y:spot(end,n)[1],z:2,from:spot(s,n),ms:900,lost,svg:plate(pw,26,{tone:lost?'bad':'hot',deep:3})+words(pw/2,18,twin?text.replace('2 ×',f.keyed?'k7':'$'):text,{at:'middle',size:13,mono:true})+(lost?mark(pw,0,'no'):'')})
 }
 return {w,h:narrow?456:352,items,alt:`The app, the payment service, its table with ${f.rows.length} payments, the broker and the receipts.|La app, el servicio de pagos, su tabla con ${f.rows.length} pagos, el broker y los recibos.`}
}
const cases=[['3\n7\n40\n7\n40\n2\n15','55'],['2\n1\n10\n4\n10','20']]
export default {
 v:1,id:'once',truth:'model',
 note:'A model: no network and no real database. It is written with fixed rules, so the same choices always give the same story. The code shows the decision that the service takes.|Un modelo: sin red ni base de datos real. Sigue reglas fijas, así que las mismas opciones dan siempre la misma historia. El código muestra la decisión que toma el servicio.',
 goals:['Explain why a retry can charge twice|Explicar por qué un reintento puede cobrar dos veces','Say why the check must live in the database|Decir por qué la comprobación debe vivir en la base de datos','Choose a good idempotency key|Elegir una buena clave de idempotencia'],
 needs:['m:6','l:22'],
 sources:[['RFC 9110: Idempotent methods','https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods'],['Stripe: Idempotent requests','https://docs.stripe.com/api/idempotent_requests'],['PostgreSQL: INSERT … ON CONFLICT','https://www.postgresql.org/docs/current/sql-insert.html'],['microservices.io: Transactional outbox','https://microservices.io/patterns/data/transactional-outbox.html']],
 controls:[{id:'mode',type:'select',label:'How the service protects itself|Cómo se protege el servicio',options:[['none','it does not|no se protege'],['memory','keys kept in its memory|claves en su memoria'],['check','looks in the table, then saves|mira en la tabla y luego guarda'],['unique','UNIQUE key in the table|clave UNIQUE en la tabla']]},{id:'fault',type:'select',label:'What goes wrong|Qué sale mal',options:[['none','nothing|nada'],['request','the request is lost|se pierde la petición'],['ack','the answer is lost|se pierde la respuesta'],['crash','the service stops after saving|el servicio se cae tras guardar'],['double','two taps at once|dos toques a la vez']]},{id:'losses',type:'number',min:1,max:3,label:'How many times it goes wrong|Cuántas veces sale mal'},{id:'amount',type:'number',min:1,max:999,label:'Price|Precio'}],
 start:{mode:'none',fault:'none',losses:1,amount:40},build,draw,hands,
 steps:{
  context:{text:['You press Pay. The screen keeps turning, and nothing comes back. Do you press again?|Pulsas Pagar. La pantalla sigue girando y no llega nada. ¿Pulsas otra vez?','Networks lose messages, and programs answer that with a retry. A retry is good for reading a page. For a payment it is dangerous.|Las redes pierden mensajes, y los programas responden con un reintento. Un reintento es bueno para leer una página. Para un pago es peligroso.','An operation is idempotent when doing it many times leaves the same result as doing it once.|Una operación es idempotente cuando hacerla muchas veces deja el mismo resultado que hacerla una vez.']},
  picture:{at:'end',text:['The call button of a lift is idempotent. Press it five times, and one lift comes.|El botón de llamada de un ascensor es idempotente. Púlsalo cinco veces y viene un ascensor.','A coffee machine is not. Five coins, five coffees.|Una máquina de café no lo es. Cinco monedas, cinco cafés.','Here you see a good day: one request, one row, one receipt.|Aquí ves un buen día: una petición, una fila, un recibo.']},
  predict:{set:{fault:'ack'},at:f=>f.findIndex(x=>x.pack?.lost),text:['The payment was saved. The answer was lost. The app hears nothing, so it will send the same request again.|El pago se guardó. La respuesta se perdió. La app no oye nada, así que enviará la misma petición otra vez.'],
   ask:m=>({q:'How many payments will the table have at the end?|¿Cuántos pagos tendrá la tabla al final?',opts:[[`${m.charges}|${m.charges}`,'Yes. For this service, a retry and a new purchase look the same.|Sí. Para este servicio, un reintento y una compra nueva son iguales.'],['1, because it is the same purchase|1, porque es la misma compra','You know that. What in the request tells the service?|Tú lo sabes. ¿Qué parte de la petición se lo dice al servicio?'],['0, because the first try failed|0, porque el primer intento falló','Only the answer failed. Look at the table.|Solo falló la respuesta. Mira la tabla.']],why:'The service receives two equal requests, and nothing in them says that they are one purchase.|El servicio recibe dos peticiones iguales, y nada en ellas dice que son una sola compra.'})},
  watch:{set:{fault:'ack'},text:['Follow the lost answer, and then the second request. Look at the table and at the mail.|Sigue la respuesta perdida y luego la segunda petición. Mira la tabla y el correo.']},
  explain:{set:{mode:'unique',fault:'ack'},text:['The app creates a key for each purchase, not for each try. All the retries carry the same key.|La app crea una clave por compra, no por intento. Todos los reintentos llevan la misma clave.','The table has a UNIQUE rule on that key. The database refuses the second row, even if two copies of the service arrive at the same moment.|La tabla tiene una regla UNIQUE sobre esa clave. La base rechaza la segunda fila, aunque dos copias del servicio lleguen a la vez.','The service then answers with the first payment. The app gets a success, and it does not need to know that it was a retry.|El servicio responde entonces con el primer pago. La app recibe un éxito y no necesita saber que fue un reintento.'],
   moments:[['The answer is lost|Se pierde la respuesta',f=>f.findIndex(x=>x.pack?.lost)],['The database refuses the second row|La base rechaza la segunda fila',f=>f.findIndex(x=>x.hit===0)],['Two requests, one payment|Dos peticiones, un pago',f=>f.length-1]]},
  explore:{set:{mode:'unique',fault:'ack',losses:3},text:['Choose a protection and a failure. Which protection survives all the failures?|Elige una protección y un fallo. ¿Qué protección resiste todos los fallos?'],
   missions:[{say:'Charge twice with a service that looks in the table before it saves.|Cobra dos veces con un servicio que mira en la tabla antes de guardar.',done:(m,i)=>i.mode==='check'&&m.charges>1},{say:'Find a failure that keys in memory do not survive.|Encuentra un fallo que las claves en memoria no resisten.',done:(m,i)=>i.mode==='memory'&&m.charges>1},{say:'Send the same purchase two times or more without any protection, and still charge once.|Envía la misma compra dos veces o más sin protección y cobra una sola vez.',done:(m,i)=>i.mode==='none'&&m.sent>1&&m.charges===1}]},
  challenge:{kind:'code',say:'A list of requests arrives: first how many, then for each one its key (0 to 9) and its amount. Print the total charged. Each key is charged once. Now the program charges every request.|Llega una lista de peticiones: primero cuántas, y luego, para cada una, su clave (0 a 9) y su importe. Imprime el total cobrado. Cada clave se cobra una vez. Ahora el programa cobra todas las peticiones.',
   starter:'fun main() {\n    val seen = IntArray(10)\n    val n = readln().toInt()\n    var total = 0\n    for (i in 0 until n) {\n        val key = readln().toInt()\n        val amount = readln().toInt()\n        total += amount\n    }\n    println(total)\n}',
   solution:'if (seen[key] == 0) {\n    seen[key] = 1\n    total += amount\n}',cases,
   hints:['`seen` starts with ten zeros. What could position `key` tell you?|`seen` empieza con diez ceros. ¿Qué te podría decir la posición `key`?','Add the amount only if `seen[key]` is 0, and then write a 1 there.|Suma el importe solo si `seen[key]` es 0, y luego escribe ahí un 1.'],
   verify:src=>grade(src,[...cases,['0','0'],['4\n0\n5\n0\n5\n0\n5\n9\n1','6'],['3\n3\n20\n5\n20\n3\n20','40']])},
  reflect:{costs:['The keys take space, so services delete them after some time. A retry that comes later than that is a new purchase.|Las claves ocupan espacio, así que los servicios las borran pasado un tiempo. Un reintento posterior es una compra nueva.','If the same key arrives with another amount, refuse it. It is an error of the client.|Si la misma clave llega con otro importe, recházala. Es un error del cliente.'],
   mistakes:['Creating a new key in each try. Then every retry looks new again.|Crear una clave nueva en cada intento. Así cada reintento vuelve a parecer nuevo.','Looking first and saving later, without a UNIQUE rule.|Mirar primero y guardar después, sin una regla UNIQUE.','Saving the payment, and then sending the event in a second step that can fail. Save both in one transaction.|Guardar el pago y enviar el evento en un segundo paso que puede fallar. Guarda ambos en una transacción.'],
   real:['Payment companies accept a key in each request that charges.|Las empresas de pagos aceptan una clave en cada petición de cobro.','PUT and DELETE are defined as idempotent in HTTP. POST is not.|En HTTP, PUT y DELETE se definen como idempotentes. POST no.']}},
 recall:[()=>({q:'When should the app create the idempotency key?|¿Cuándo debe crear la app la clave de idempotencia?',opts:[['Once, when the purchase begins|Una vez, cuando empieza la compra','Right. All the tries share it.|Correcto. Todos los intentos la comparten.'],['In each try|En cada intento','Then each retry looks like a new purchase.|Así cada reintento parece una compra nueva.'],['When an error arrives|Cuando llega un error','The first try already left without a key.|El primer intento ya salió sin clave.']],why:'One key for each purchase, not for each request.|Una clave por compra, no por petición.'}),
  ()=>({q:'A service reads the table for the key, and saves if it is not there. What is missing?|Un servicio busca la clave en la tabla y guarda si no está. ¿Qué falta?',opts:[['A UNIQUE rule in the table|Una regla UNIQUE en la tabla','Right. Two requests can both read before one saves.|Correcto. Dos peticiones pueden leer antes de que una guarde.'],['A faster read|Una lectura más rápida','The gap gets smaller, but it is still there.|El hueco se reduce, pero sigue ahí.'],['Another retry|Otro reintento','Retries are what caused the problem.|Los reintentos causaron el problema.']],why:'Only the database can decide between two at the same moment.|Solo la base puede decidir entre dos en el mismo instante.'})]
}
