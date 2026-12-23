// The curriculum graph and its routing rules. No DOM, no storage, no characters: callers pass the evidence in.
// Text is 'English|Español'. "topics" maps a roadmap.sh topic to the exact Codepath work that covers it:
//   n:id    lesson with the full 13 steps        l:7     core lesson          c:8.7   module challenge set (module.topic)
//   m:1     architecture mission                 t:10    terminal mission     w       workflow lab     k  message lab
// An empty list is an honest gap: the topic has verified reading but no Codepath exercise yet.
const curriculum=(()=>{
const stages=[
 'Think like an engineer|Pensar como ingeniero','Programming foundations|Fundamentos de programación','Programming paradigms|Paradigmas de programación',
 'Data structures and algorithms|Estructuras de datos y algoritmos','Developer tools|Herramientas de desarrollo','Computers and the internet|Computadoras e internet',
 'Software design|Diseño de software','Databases|Bases de datos','Backend development|Desarrollo backend','Frameworks|Frameworks',
 'Testing and quality|Pruebas y calidad','Concurrency and performance|Concurrencia y rendimiento','Distributed systems|Sistemas distribuidos',
 'Security and operations|Seguridad y operaciones','Advanced engineering|Ingeniería avanzada','Mastery|Maestría']
const M=(id,stage,title,why,needs,hours,rest={})=>({id,stage,title,why,needs,hours,topics:{},core:[],lessons:[],src:[],...rest})
const modules=[
 M('think',0,'Break a problem down|Descomponer un problema','Every program starts as a problem somebody described badly. Used before any code is written.|Todo programa empieza como un problema mal descrito. Se usa antes de escribir código.',[],2,{lessons:['need','split','state','pattern']}),
 M('logic',0,'Reason with conditions|Razonar con condiciones','Payments, logins and stock checks are decisions. A wrong AND costs real money.|Los pagos, los accesos y el inventario son decisiones. Un Y equivocado cuesta dinero.',['think'],2,{lessons:['truth','flow','edges']}),
 M('shape',0,'Give each part one job|Dar a cada parte una tarea','Code lives for years. Clear responsibilities decide whether it can change.|El código vive años. Las responsabilidades claras deciden si puede cambiar.',['logic'],2,{lessons:['roles','hunt','first']}),
 M('kotlin',1,'Kotlin foundations|Fundamentos de Kotlin','Your first language carries every later idea. Kotlin runs on the JVM used by many backends.|Tu primer lenguaje sostiene las ideas siguientes. Kotlin corre en la JVM, común en backends.',['shape'],14,{core:[0,1,2,3,4],course:0,src:['kotlin'],topics:{'Pick a Backend Language':['l:0','c:0.0']}}),
 M('java',1,'The Java path|La ruta de Java','Most JVM code you will read at work is Java.|La mayor parte del código JVM que leerás en el trabajo es Java.',['kotlin'],12,{core:[26,27,28],course:9,opt:true,language:2,src:['java'],topics:{'Java':['l:26','c:9.0','c:9.3']}}),
 M('rust',1,'The Rust path|La ruta de Rust','Rust catches memory and sharing mistakes before the program runs.|Rust detecta errores de memoria antes de ejecutar el programa.',['kotlin'],14,{core:[29,30,31],course:10,opt:true,language:3,src:['rust'],topics:{'Rust':['l:29','c:10.0','c:10.4']}}),
 M('languages',1,'Other backend languages|Otros lenguajes backend','Know what each one is good at so you can read a team’s stack.|Conoce para qué sirve cada uno y podrás leer el stack de un equipo.',['kotlin'],6,{opt:true,topics:{'Go':[],'PHP':[],'JavaScript':[],'Python':[],'C#':[],'Ruby':[]}}),
 M('oop',2,'Objects and interfaces|Objetos e interfaces','Services, repositories and tests all depend on a contract you can replace.|Servicios, repositorios y pruebas dependen de un contrato reemplazable.',['kotlin'],10,{core:[9,10],course:2,src:['kotlin']}),
 M('fp',2,'Functional thinking|Pensamiento funcional','Reports and data pipelines are map, filter and fold with business names.|Los informes y flujos de datos son map, filter y fold con nombres de negocio.',['kotlin'],10,{core:[11,12,13],course:3,src:['kotlin']}),
 M('dsa',3,'Data structures and algorithms|Estructuras de datos y algoritmos','The structure you choose decides if a request takes a millisecond or a minute.|La estructura elegida decide si una petición tarda un milisegundo o un minuto.',['kotlin'],20,{core:[5,6,7,8],course:1,labs:['master'],src:['visualgo']}),
 M('shell',4,'Linux and the shell|Linux y la terminal','Servers rarely have a screen. Logs, ports and processes are read here.|Los servidores rara vez tienen pantalla. Aquí se leen registros, puertos y procesos.',['shape'],5,{labs:['terminal'],terminal:[0,1,2,3,4,5,6,7,8,9],src:['linux']}),
 M('git',4,'Version control|Control de versiones','Teams change the same code every day without losing work.|Los equipos cambian el mismo código cada día sin perder trabajo.',['shell'],5,{src:['git'],topics:{'Version Control Systems':[],'Git':[],'Repo Hosting Services':[],'GitHub':[],'GitLab':[]}}),
 M('ai',4,'Working with AI tools|Trabajar con herramientas de IA','An assistant is useful when you can judge its answer. That is why this comes after the foundations.|Un asistente sirve cuando puedes juzgar su respuesta. Por eso va después de los fundamentos.',['oop'],8,{opt:true,topics:{'Learn the Basics':[],'How LLMs work':[],'AI vs Traditional Coding':[],'AI Assisted Coding':[],'Prompting Techniques':[],'Applications':[],'Code Reviews':[],'Documentation Generation':[],'Refactoring':[],'Integration Patterns':[],'Streaming':[],'Structured Outputs':[],'Function Calling':[],'RAGs':[],'Vectors':[],'Embeddings':[],'MCP':[],'Skills':[],'Agents':[],'Claude Code':[],'Copilot':[],'Grok Build':[],'Codex':[],'Gemini':[],'OpenAI':[],'Anthropic':[]}}),
 M('internet',5,'How a request travels|Cómo viaja una petición','When a page fails, you must know which stop on the way failed.|Cuando una página falla, debes saber qué parada del camino falló.',['kotlin'],4,{lessons:['names','request'],src:['mdn'],topics:{'Introduction':['n:names'],'How does the internet work?':['n:names'],'What is Domain Name?':['n:names'],'DNS and how it works?':['n:names'],'What is hosting?':['n:names'],'What is HTTP?':['n:request','c:8.8'],'Browsers and how they work?':['n:request']}}),
 M('frontend',5,'Frontend basics|Bases de frontend','You serve the browser. Knowing what it does with your answer prevents surprises.|Sirves al navegador. Saber qué hace con tu respuesta evita sorpresas.',['internet'],6,{opt:true,topics:{'Frontend Basics':[],'HTML':[],'CSS':[]}}),
 M('patterns',6,'Design patterns|Patrones de diseño','Named solutions let a team discuss a design in one sentence.|Las soluciones con nombre permiten hablar de un diseño en una frase.',['oop'],14,{core:[20,21],course:6,src:['guru']}),
 M('sql',7,'Relational databases and SQL|Bases relacionales y SQL','Most business data lives in tables. Questions about it are joins and groups.|Casi todos los datos de negocio viven en tablas. Sus preguntas son joins y grupos.',['kotlin'],14,{core:[22,23],course:7,src:['postgres'],topics:{'Relational Databases':['l:22','c:7.0'],'PostgreSQL':['c:7.6']}}),
 M('engines',7,'Other relational engines|Otros motores relacionales','The ideas transfer. Limits, types and tools differ.|Las ideas se trasladan. Cambian límites, tipos y herramientas.',['sql'],3,{opt:true,topics:{'MySQL':[],'MariaDB':[],'MS SQL':[],'Oracle':[],'SQLite':[]}}),
 M('dbdepth',7,'Transactions, indexes and schema change|Transacciones, índices y cambios de esquema','Double charges and slow pages usually start here.|Los cobros dobles y las páginas lentas suelen empezar aquí.',['sql'],10,{missions:[6],src:['postgres'],topics:{'More about Databases':['m:6'],'Transactions':['c:8.7','m:6'],'ACID':['m:6'],'Failure Modes':['m:6'],'Normalization':[],'ORMs':[],'Migrations':[],'Profiling Performance':[],'N+1 Problem':[],'Database Indexes':[]}}),
 M('nosql',7,'NoSQL and specialised stores|NoSQL y almacenes especializados','Know them well enough to say no. Most systems need very few.|Conócelos lo suficiente para decir no. La mayoría de sistemas necesita pocos.',['sql'],8,{opt:true,topics:{'NoSQL Databases':[],'MongoDB':[],'CouchDB':[],'DynamoDB':[],'Redis':['m:1'],'Firebase':[],'RethinkDB':[],'Cassandra':[],'ScyllaDB':[],'ClickHouse':[],'Influx DB':[],'TimescaleDB':[],'Neo4j':[],'AWS Neptune':[],'DGraph':[]}}),
 M('spring',9,'Spring Boot services|Servicios con Spring Boot','A framework removes plumbing. You still decide the boundaries.|Un framework quita la tubería. Los límites los decides tú.',['oop','sql','internet'],16,{core:[24,25],course:8,src:['spring']}),
 M('apis',8,'Design an HTTP API|Diseñar una API HTTP','An API is a promise other teams build on.|Una API es una promesa sobre la que construyen otros equipos.',['internet'],8,{core:[25],placement:false,src:['openapi','mdn'],topics:{'Learn about APIs':['l:25'],'REST':['l:25','c:8.1','c:8.8'],'JSON APIs':['c:8.5'],'Open API Specs':[]}}),
 M('styles',8,'Other API styles|Otros estilos de API','gRPC, GraphQL and SOAP solve narrower problems well.|gRPC, GraphQL y SOAP resuelven bien problemas más concretos.',['apis'],4,{opt:true,topics:{'gRPC':[],'GraphQL':[],'SOAP':[]}}),
 M('auth',8,'Authentication|Autenticación','Proving who is asking comes before every permission check.|Demostrar quién pregunta va antes de revisar permisos.',['apis'],8,{src:['owasp'],topics:{'Authentication':[],'Basic Authentication':[],'Cookie Based Auth':[],'Token Authentication':[],'JWT':[],'OAuth':[],'OpenID':[],'SAML':[]}}),
 M('realtime',8,'Real-time data|Datos en tiempo real','Chats, maps and dashboards cannot wait for a refresh.|Los chats, mapas y tableros no pueden esperar una recarga.',['apis'],5,{opt:true,topics:{'Real-Time Data':[],'WebSockets':[],'Server Sent Events':[],'Long / Short Polling':[]}}),
 M('webservers',8,'Web servers|Servidores web','Something must accept the connection before your code does.|Algo debe aceptar la conexión antes que tu código.',['internet','shell'],4,{terminal:[8],topics:{'Learn about Web Servers':['t:8'],'Nginx':[],'Apache':[],'Caddy':[],'MS IIS':[]}}),
 M('testing',10,'Testing and quality|Pruebas y calidad','A test is how you change code on Friday and sleep that night.|Una prueba te permite cambiar código el viernes y dormir esa noche.',['oop'],8,{topics:{'Testing':['c:2.9'],'Unit Testing':['c:2.9'],'Integration Testing':['c:8.9'],'Functional Testing':[]}}),
 M('coroutines',11,'Coroutines|Corrutinas','Waiting for three services at once is faster than waiting in line.|Esperar a tres servicios a la vez es más rápido que hacer fila.',['oop','fp'],12,{core:[14,15,16],course:4,src:['kotlin']}),
 M('threads',11,'Threads and shared data|Hilos y datos compartidos','Two buyers, one last ticket. This decides who gets it.|Dos compradores, una última entrada. Esto decide quién la recibe.',['oop'],14,{core:[17,18,19],course:5,src:['java']}),
 M('caching',11,'Caching|Caché','The fastest query is the one you do not repeat.|La consulta más rápida es la que no repites.',['sql','internet'],5,{missions:[1],topics:{'Caching':['m:1'],'Redis':['m:1'],'Memcached':[],'HTTP Caching':[]}}),
 M('messaging',12,'Messages between services|Mensajes entre servicios','An order must survive when the email service is asleep.|Un pedido debe sobrevivir aunque el servicio de correo duerma.',['spring','threads'],12,{labs:['messages'],missions:[2,7],terminal:[12,13],src:['kafka','nats','rabbit'],topics:{'Message Brokers':['k','m:2'],'Kafka':['k','t:12'],'RabbitMQ':['k']}}),
 M('resilience',12,'Survive failure and load|Resistir fallos y carga','Dependencies fail. Your job is to fail small.|Las dependencias fallan. Tu trabajo es fallar en pequeño.',['spring','threads'],10,{labs:['workflow'],missions:[5,8],terminal:[11],src:['sre'],topics:{'Building For Scale':['w','m:8'],'Circuit Breaker':['w','m:5'],'Backpressure':['m:2'],'Graceful Degradation':['m:5'],'Throttling':['m:8'],'Loadshifting':['m:2']}}),
 M('scaling',12,'Scale the data|Escalar los datos','One machine ends somewhere. Copies and partitions have a price.|Una máquina tiene un límite. Las copias y particiones tienen un precio.',['dbdepth'],8,{missions:[3,4],topics:{'Scaling Databases':['m:3','m:4'],'Data Replication':['m:3'],'Sharding Strategies':['m:4'],'CAP Theorem':['m:3']}}),
 M('security',13,'Web security|Seguridad web','Attackers read the same documentation you do.|Los atacantes leen la misma documentación que tú.',['apis','auth'],12,{src:['owasp'],topics:{'Web Security':[],'OWASP Risks':[],'HTTPS':[],'SSL/TLS':[],'CORS':[],'CSP':[],'Server Security':[],'MD5':[],'SHA':[],'scrypt':[],'bcrypt':[]}}),
 M('containers',13,'Containers|Contenedores','The program that worked on your laptop has to work somewhere else.|El programa que funcionó en tu portátil debe funcionar en otra parte.',['shell'],6,{terminal:[10],src:['docker','k8s'],topics:{'LXC':['t:10']}}),
 M('delivery',13,'Build and deploy safely|Construir y desplegar con seguridad','Small, checked releases break less and heal faster.|Las entregas pequeñas y verificadas fallan menos y se reparan antes.',['git','testing'],6,{topics:{'CI / CD':[]}}),
 M('observe',13,'See inside a running system|Ver dentro de un sistema vivo','You cannot repair what you cannot see at three in the morning.|No puedes reparar lo que no ves a las tres de la mañana.',['shell','spring'],5,{terminal:[9,14],src:['sre'],topics:{'Observability':['t:9','t:14'],'Monitoring':['t:9'],'Instrumentation':[],'Telemetry':[]}}),
 M('architecture',14,'Architecture and system design|Arquitectura y diseño de sistemas','Every design trades one pain for another. Choose which one you can live with.|Todo diseño cambia un problema por otro. Elige con cuál puedes vivir.',['patterns','messaging','resilience','scaling'],16,{labs:['architecture'],missions:[0],topics:{'Architectural Patterns':['m:0'],'Monolith':[],'Microservices':['m:5'],'SOA':[],'Serverless':[],'Service Mesh':[],'Twelve Factor Apps':[]}}),
 M('search',14,'Search engines|Motores de búsqueda','Finding “running shoe” when somebody typed “runing shoes”.|Encontrar «zapatilla» cuando alguien escribió «zapatila».',['nosql'],4,{opt:true,topics:{'Search Engines':[],'Elasticsearch':[],'Solr':[]}}),
 M('capstone',15,'Capstones and incidents|Proyectos finales e incidentes','Combine everything, defend your choices and recover a broken system.|Combina todo, defiende tus decisiones y recupera un sistema roto.',['architecture','observe','security'],24,{missions:[9],terminal:[14],labs:['architecture']}),
 M('systems',15,'Systems programming in Rust|Programación de sistemas en Rust','Bytes, channels and ledgers, with the compiler checking your work.|Bytes, canales y registros, con el compilador revisando tu trabajo.',['rust','threads'],12,{core:[32,33],course:11,opt:true,language:3,src:['rust']})
].sort((a,b)=>a.stage-b.stage)
const byId=Object.fromEntries(modules.map(m=>[m.id,m]))

// Which kind of proof can this module collect? Reading alone never becomes mastery.
const kind=m=>m.lessons.length?'lesson':m.core.length?'exercise':m.missions||m.terminal||Object.values(m.topics).some(x=>x.length)?'lab':'reading'
const units=m=>[...m.lessons.map(id=>'n:'+id),...m.core.map(i=>'l:'+i),...(m.missions||[]).map(i=>'m:'+i),...(m.terminal||[]).map(i=>'t:'+i)]

// ev(unit) → {passed, recalled, due, weak}; ev.proven(moduleId) → boolean; ev.challenges(courseModule) → passed count
function progress(m,ev){
 const list=units(m).map(u=>ev(u)),n=list.length,passed=list.filter(x=>x.passed).length
 const recalled=list.filter(x=>x.recalled&&!x.due&&!x.weak).length
 const extra=m.course==null?1:Math.min(1,ev.challenges(m.course)/50)
 return {total:n,passed,recalled,review:list.some(x=>x.passed&&(x.due||x.weak)),
  percent:n?Math.round(100*(.5*passed/n+.25*extra*(m.course==null?passed/n:1)+.25*recalled/n)):0,
  mastered:n>0&&passed===n&&recalled===n&&extra===1}
}
// A module without exercises can never hold a learner back.
const cleared=(m,ev)=>{const p=progress(m,ev);return ev.proven(m.id)||(p.total?p.passed===p.total:true)}
function status(m,ev){
 const p=progress(m,ev),open=m.needs.every(id=>cleared(byId[id],ev))
 if(p.review)return 'review'
 if(p.mastered)return 'mastered'
 if(p.total&&p.passed===p.total)return 'done'
 if(ev.proven(m.id))return 'proven'
 if(!open)return 'locked'
 return p.passed?'started':'open'
}
const missing=(m,ev)=>m.needs.filter(id=>!cleared(byId[id],ev))
function ancestors(id,out=new Set()){for(const n of byId[id].needs){if(!out.has(n)){ancestors(n,out);out.add(n)}}return [...out]}

// profile = [level, goal, language, format, time]. Older profiles without a time answer use the second option.
const minutes=[75,150,240,300],sessions=[5,5,2,5]
const focus=[['oop','fp','dsa'],['internet','sql','apis','spring'],['dsa','fp','sql'],['threads','testing','security']]
const goals=['oop','apis','dsa','threads']
function route(profile,ev){
 const [level=0,goal=0,language=0,,time=1]=profile||[]
 const entry=level===0?'think':level===1?'kotlin':goals[goal]
 const required=modules.filter(m=>!m.opt||m.language&&m.language===language)
 const prove=ancestors(entry).filter(id=>!cleared(byId[id],ev)&&canProve(byId[id]))
 const ready=required.filter(m=>['open','started','review'].includes(status(m,ev)))
 const teachable=ready.filter(m=>kind(m)!=='reading')
 const rank=m=>m.stage===0?-2:m.id==='kotlin'?-1:m.language===language&&language?0:focus[goal].includes(m.id)?1+focus[goal].indexOf(m.id)/10:2+m.stage
 const start=teachable.sort((a,b)=>rank(a)-rank(b))[0]||ready[0]||required[required.length-1]
 const left=required.filter(m=>!cleared(m,ev)||kind(m)==='reading').reduce((n,m)=>n+m.hours,0)
 return {start:start.id,entry,prove,required:required.map(m=>m.id),hours:left,weeks:Math.ceil(left*60/minutes[time]),sessions:sessions[time],minutes:minutes[time]}
}
const canProve=m=>m.placement!==false&&(m.lessons.length>0||m.core.length>0)
// All but one concept, and every coding task. Guessing one question right is not evidence.
const provenBy=(concepts,code)=>concepts.length>=2&&concepts.filter(Boolean).length>=Math.max(2,concepts.length-1)&&code.every(Boolean)
return {stages,modules,byId,kind,units,progress,status,cleared,missing,ancestors,route,canProve,provenBy}
})()
