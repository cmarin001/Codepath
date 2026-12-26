// Written by scripts/lessons.mjs from the packs of short lessons. Do not edit: run npm run sync:site.
const visualPacks=[
{file:"see-p-dsa.js",name:"Data structures and patterns|Estructuras de datos y patrones",lessons:[
["d-search",5,"Halve it|Pártelo en dos","A million entries, twenty looks.|Un millón de entradas, veinte miradas.",["Binary Search","Linear Search","Big O","Two Pointers"]],
["d-chain",5,"Links in a chain|Eslabones","Each knows only the next one.|Cada uno solo conoce al siguiente.",["Linked List","Fast and Slow Pointers","Stack","Queue"]],
["d-heap",3,"The smallest on top|El menor arriba","Not sorted, but the most urgent is always at hand.|No ordenado, pero lo más urgente siempre a mano.",["Heap","Top K Elements","Heap Sort","Tree"]],
["d-dp",5,"Do not calculate twice|No calcules dos veces","Write small answers down, and build the large one from them.|Anota respuestas pequeñas y construye la grande con ellas.",["Dynamic Programming","Recursion and Tail Recursion","Big O"]],
["d-try",3,"Try, and take it back|Prueba y deshaz","Go on until it does not work. One step back, another way.|Sigue hasta que no funcione. Un paso atrás y otro camino.",["Backtracking Problems","Depth First Search","Recursion and Tail Recursion"]],
["d-graph",3,"Who belongs together, what comes first|Quién va junto, qué va primero","Two small tools for big graphs.|Dos herramientas pequeñas para grafos grandes.",["Union Find","Graph","Spanning Trees: Kruskal and Prim","Breadth First Search"]],
["d-smart",3,"Clever shelves|Estantes ingeniosos","A tree of letters, and a cache that forgets the right thing.|Un árbol de letras y una caché que olvida lo correcto.",["Tries","Cache Eviction: LRU, LFU and MFU","Hash Table","String Search"]]
]},
{file:"see-p-design1.js",name:"System design: speed and size|Diseño de sistemas: velocidad y tamaño",lessons:[
["d-trip",3,"The journey of one click|El viaje de un clic","You press Enter. In less than a second many computers work for you.|Pulsas Enter. En menos de un segundo, muchas computadoras trabajan para ti.",["How does the internet work?","DNS and how it works?","What is System Design?"]],
["d-speed",6,"Latency and throughput|Latencia y rendimiento","How long one person waits, and how many people you serve, are two different numbers.|Cuánto espera una persona y a cuántas personas atiendes son dos números distintos.",["Latency vs Throughput","Performance vs Scalability","Request Batching"]],
["d-napkin",3,"Sums on a napkin|Cuentas en una servilleta","Before you build, a few easy sums tell you how big it must be.|Antes de construir, unas cuentas fáciles te dicen el tamaño que necesitas.",["Approaching System Design","Availability in Numbers"]],
["d-scale",6,"Grow up or grow wide|Crecer hacia arriba o a lo ancho","One stronger server, or many equal ones? And where does your login stay?|¿Un servidor más fuerte, o muchos iguales? ¿Y dónde queda tu sesión?",["Horizontal Scaling","Performance vs Scalability","Twelve Factor Apps","Building For Scale"]],
["d-balance",5,"Sharing out the work|Repartir el trabajo","A load balancer stands at the door and sends each visitor to a free server.|Un balanceador está en la puerta y envía a cada visitante a un servidor libre.",["Load Balancers","Load Balancing Algorithms","Layer 4 Load Balancing","Layer 7 Load Balancing","LB vs Reverse Proxy","Fail-Over"]],
["d-cache",8,"Caching|Caché","Keep the answers that people ask for again and again close at hand.|Ten a mano las respuestas que la gente pide una y otra vez.",["Caching","Cache Aside","Cache Invalidation","Cache Eviction: LRU, LFU and MFU","Application Caching","Client Caching"]],
["d-cdn",5,"Copies around the world|Copias por todo el mundo","A CDN keeps your files in many cities, so nobody has to wait for the ocean.|Un CDN guarda tus archivos en muchas ciudades, para que nadie espere al océano.",["Content Delivery Networks","Push CDNs","Pull CDNs","CDN Caching","Static Content Hosting","Hosting Close to Users"]]
]},
{file:"see-p-design2.js",name:"System design: data|Diseño de sistemas: datos",lessons:[
["d-stores",5,"Which database?|¿Qué base de datos?","Tables, documents, keys, search: each one is good at one kind of question.|Tablas, documentos, claves, búsqueda: cada una es buena para un tipo de pregunta.",["SQL vs NoSQL","NoSQL Databases","Document Store","Key-Value Store","Wide Column Store","Graph Databases","Search Engines"]],
["d-index",6,"Indexes|Índices","A small sorted list tells the database where to look.|Una lista pequeña y ordenada le dice a la base de datos dónde mirar.",["Database Indexes","SQL Tuning","Slow Query Log","Index Table","Profiling Performance"]],
["d-engine",6,"Inside a database|Dentro de una base de datos","How a change survives a power cut, and why some databases write so fast.|Cómo sobrevive un cambio a un corte de luz, y por qué algunas bases escriben tan rápido.",["More about Databases","Failure Modes","Cassandra","ClickHouse","Database Maintenance"]],
["d-copies",6,"Copies of the database|Copias de la base de datos","Copies serve more readers and save you when one machine dies. But a copy is always a little late.|Las copias atienden a más lectores y te salvan cuando muere una máquina. Pero una copia siempre va un poco atrasada.",["Data Replication","Scaling Databases","Eventual Consistency","Fail-Over","Consistency Patterns"]],
["d-shards",3,"Splitting the data|Dividir los datos","When one database cannot take all the writing, give each machine a part.|Cuando una base de datos no puede con todo lo que se escribe, dale a cada máquina una parte.",["Sharding Strategies","Federation","Scaling Databases"]],
["d-ring",5,"Consistent hashing|Hash consistente","Add a machine, and only a few keys move house.|Añade una máquina y solo se mudan unas pocas claves.",["Consistent Hashing"]],
["d-ids",3,"Numbers that never repeat|Números que nunca se repiten","Many machines must give out ids at the same time, and no two may be equal.|Muchas máquinas deben repartir ids a la vez, y no puede haber dos iguales.",["Sharding Strategies","Distributed Architectures"]],
["d-cap",5,"When the cable is cut|Cuando se corta el cable","Two places hold the same data. They cannot talk. Do you answer, or do you say \"sorry\"?|Dos lugares tienen los mismos datos. No pueden hablarse. ¿Respondes o dices \"lo siento\"?",["CAP Theorem","PACELC","BASE","Availability vs Consistency","Strong Consistency","Weak Consistency","Eventual Consistency"]],
["d-vote",5,"Voting for a leader|Votar por un líder","How five machines agree on one boss, also when some of them are gone.|Cómo cinco máquinas se ponen de acuerdo en un jefe, aunque falten algunas.",["Leader Election","Clustering","Distributed Architectures"]],
["d-seat",5,"The last seat|El último asiento","Two people press \"buy\" in the same second. Only one may win.|Dos personas pulsan \"comprar\" en el mismo segundo. Solo una puede ganar.",["Transactions","ACID","Database Locking","Failure Modes"]],
["d-files",5,"Big files|Archivos grandes","Photos and videos do not belong in the database, and not in your servers either.|Las fotos y los videos no van en la base de datos, ni en tus servidores.",["Static Content Hosting","Valet Key","Claim Check","Payload Size Limits"]]
]},
{file:"see-p-design3.js",name:"System design: services that keep working|Diseño de sistemas: servicios que no se caen",lessons:[
["d-api",5,"Ways to talk to a server|Formas de hablar con un servidor","An API is a contract: what you may ask, and what comes back.|Una API es un contrato: qué puedes pedir y qué vuelve.",["Learn about APIs","REST","GraphQL","gRPC","Different API Styles","Versioning Strategies","Pagination","REST Principles","API Performance"]],
["d-queue",5,"A line for the work|Una fila para el trabajo","Put slow work in a queue, answer at once, and let workers do it one by one.|Pon el trabajo lento en una cola, responde enseguida y deja que otros lo hagan uno a uno.",["Task Queues","Message Brokers","Background Jobs","Queue-Based Load Leveling","Competing Consumers","Backpressure","Kafka","Sequential Convoy"]],
["d-topic",5,"Tell everybody once|Avisa a todos una vez","A shop shouts \"order paid!\" one time. Whoever cares, listens.|Una tienda grita \"¡pedido pagado!\" una vez. Quien lo necesita, escucha.",["Publisher/Subscriber","Event-Driven","Messaging","Kafka","RabbitMQ","Event Sourcing"]],
["d-live",3,"News without asking|Noticias sin preguntar","A chat message must appear by itself. But normally only the browser may start to talk.|Un mensaje de chat debe aparecer solo. Pero normalmente solo el navegador puede empezar a hablar.",["Real-Time Data","WebSockets","Server Sent Events","Long / Short Polling","Webhooks vs Polling"]],
["d-spare",6,"Nothing may be the only one|Nada puede ser único","Things break. Have two of each, in different places, and practise.|Las cosas se rompen. Ten dos de cada una, en lugares distintos, y practica.",["Availability in Numbers","Availability Patterns","Fail-Over","Reliability Patterns","Geodes","Deployment Stamps","Health Monitoring"]],
["d-limit",5,"Not so fast|No tan rápido","One wild client must not take the service away from everybody else.|Un cliente desbocado no debe quitarle el servicio a los demás.",["Rate Limiting","Throttling","Graceful Degradation","Noisy Neighbor","Backpressure"]],
["d-retry",6,"Try again, but politely|Reintentar con cuidado","A service is slow. What you do next decides whether it recovers or dies.|Un servicio está lento. Lo que hagas ahora decide si se recupera o muere.",["Timeouts and Retries","Retry","Circuit Breaker","Bulkhead","Retry Storm","Idempotent Operations","Graceful Degradation"]],
["d-watch",3,"Seeing inside|Ver por dentro","\"It is slow.\" Metrics say that, logs say what, traces say where.|\"Está lento.\" Las métricas dicen que sí, los logs qué, las trazas dónde.",["Observability","Monitoring","Visualization & Alerts","Telemetry","Instrumentation","Performance Monitoring","Prometheus, Grafana and ELK"]],
["d-split",6,"One big program or many small ones|Un programa grande o muchos pequeños","Microservices solve problems of big teams, and bring problems of networks.|Los microservicios resuelven problemas de equipos grandes y traen problemas de red.",["Microservices","Monolith","Strangler Fig","Database per Service","Coupling and Cohesion","Service Mesh","API Gateways","Service Discovery","Gateway Routing","Sidecar","SOA"]],
["d-saga",5,"All or nothing, over three services|Todo o nada, en tres servicios","A trip needs a flight, a hotel and a car. What if the car fails?|Un viaje necesita vuelo, hotel y coche. ¿Y si falla el coche?",["Saga","Compensating Transaction","Choreography","Scheduling Agent Supervisor","Transactions"]],
["d-batch",3,"All at once or as it comes|De una vez o según llega","Count the sales at night, or count each one the moment it happens?|¿Contar las ventas por la noche, o cada una en el momento?",["Materialized View","Schedule Driven","Kafka","Pipes and Filters","Event-Driven"]]
]},
{file:"see-p-design4.js",name:"System design: safety, releases and whole designs|Diseño de sistemas: seguridad, versiones y diseños completos",lessons:[
["d-login",6,"Proving who you are|Demostrar quién eres","How to keep passwords so that a thief finds nothing useful.|Cómo guardar contraseñas para que un ladrón no encuentre nada útil.",["Authentication","bcrypt","scrypt","MD5","SHA","JWT","Cookie Based Auth","Token Authentication","OAuth","OpenID","Basic Authentication","Federated Identity"]],
["d-who",6,"What you may do|Qué puedes hacer","Ana is signed in. That does not mean she may open every door.|Ana inició sesión. Eso no significa que pueda abrir todas las puertas.",["Authorization","RBAC","ABAC and PBAC","ReBAC","Scopes and Permissions","API Security","OWASP Risks","API Keys","Gatekeeper"]],
["d-secret",5,"Keeping secrets|Guardar secretos","On the road, on the disk, and the hardest part: where is the key?|En el camino, en el disco, y lo más difícil: ¿dónde está la llave?",["Hashing, Encryption and Encoding","Cryptography","PCI DSS","Personal Data: GDPR, CCPA and PII","Security Audits","HTTPS"]],
["d-tests",6,"Is it safe to change?|¿Es seguro cambiarlo?","Tests tell you in minutes what customers would tell you tomorrow.|Las pruebas te dicen en minutos lo que mañana te dirían los clientes.",["Testing","Unit Testing","Integration Testing","Functional Testing","Contract Testing","Mocking APIs","API Testing","Fast, Independent Tests"]],
["d-ship",8,"From your desk to everybody|De tu mesa a todo el mundo","Small changes, checked by machines, given to a few people first.|Cambios pequeños, comprobados por máquinas, dados primero a unas pocas personas.",["CI / CD","Semantic Versioning","Migrations","Git","Reliability Patterns"]],
["d-map",3,"Two levels of a design|Dos niveles de un diseño","First the map of the city, then the plan of one house.|Primero el mapa de la ciudad, luego el plano de una casa.",["What is System Design?","Approaching System Design","UML Diagrams","Class Diagrams","Architectural Principles"]],
["d-short",5,"Design it: short links|Diséñalo: enlaces cortos","A long address becomes `sho.rt/9kX2`. Think it through from the first question to the last.|Una dirección larga se vuelve `sho.rt/9kX2`. Piénsalo desde la primera pregunta hasta la última.",["Approaching System Design","HTTP Status Codes","Hash Table","Caching"]],
["d-feed",3,"Design it: a news feed|Diséñalo: un muro de noticias","You open the app and see what your friends wrote. Who prepared that list, and when?|Abres la app y ves lo que escribieron tus amistades. ¿Quién preparó esa lista y cuándo?",["Approaching System Design","Materialized View","Pagination","Performance vs Scalability","Redis"]],
["d-chat",5,"Design it: a chat app|Diséñalo: una app de chat","Ana writes \"Hi\", and Bob must see it at once, one time, in the right order, even if his phone is off.|Ana escribe \"Hola\" y Bob debe verlo enseguida, una vez, en orden, aunque su teléfono esté apagado.",["Approaching System Design","WebSockets","Real-Time Data","Idempotent Operations","Message Brokers"]]
]},
{file:"see-p-os1.js",name:"Operating systems: running programs|Sistemas operativos: ejecutar programas",lessons:[
["o-manager",6,"What an operating system does|Qué hace un sistema operativo","Three programs, one machine. Somebody has to keep the peace.|Tres programas, una máquina. Alguien debe mantener la paz.",["How Computers Work","CPU Interrupts","How CPU Executes Programs"]],
["o-process",6,"A process and its life|Un proceso y su vida","A program is a recipe. A process is the cooking.|Un programa es una receta. Un proceso es cocinarla.",["Processes vs Threads","Process Management","Memory Management"]],
["o-fork",5,"fork and exec|fork y exec","How one process becomes two, and how it turns into another program.|Cómo un proceso se vuelve dos, y cómo se convierte en otro programa.",["Process Forking","Process Management"]],
["o-threads",6,"Threads and talking|Hilos y comunicación","Several workers in one house, or several houses with a telephone.|Varios trabajadores en una casa, o varias casas con teléfono.",["Processes vs Threads","Threads","Concurrency in Multiple Cores","Concurrency","Pipes"]],
["o-sched",5,"Who runs next?|¿Quién sigue?","Many programs, one processor. Four simple rules, and what each one costs.|Muchos programas, un procesador. Cuatro reglas simples y lo que cuesta cada una.",["Scheduling Algorithms"]],
["o-mlfq",5,"Priorities, and a line that learns|Prioridades y una fila que aprende","Some work matters more. And a clever scheduler finds out by itself who is quick.|Hay trabajo más importante. Y un planificador listo descubre solo quién es rápido.",["Scheduling Algorithms"]]
]},
{file:"see-p-os2.js",name:"Operating systems: locks and deadlocks|Sistemas operativos: cerrojos y bloqueos",lessons:[
["o-race",6,"Race conditions and locks|Carreras y cerrojos","Two threads add one, and only one of them counts.|Dos hilos suman uno, y solo cuenta uno.",["Locks, Mutexes and Semaphores","Concurrency","Concurrency in Multiple Cores"]],
["o-sem",6,"Semaphores and monitors|Semáforos y monitores","A counter with a waiting room.|Un contador con sala de espera.",["Locks, Mutexes and Semaphores"]],
["o-classic",6,"Three famous problems|Tres problemas famosos","Producers, readers and hungry philosophers. Nearly every real problem looks like one of them.|Productores, lectores y filósofos con hambre. Casi todo problema real se parece a uno.",["Locks, Mutexes and Semaphores","Concurrency"]],
["o-deadlock",5,"Deadlock|Bloqueo mutuo","A waits for B, and B waits for A. Nothing moves again.|A espera a B y B espera a A. Nada vuelve a moverse.",["Locks, Mutexes and Semaphores","Database Locking"]],
["o-banker",3,"The careful banker|El banquero prudente","Lend only if everybody can still finish afterwards.|Presta solo si después todos aún pueden terminar.",["Locks, Mutexes and Semaphores"]]
]},
{file:"see-p-os3.js",name:"Operating systems: memory and disks|Sistemas operativos: memoria y discos",lessons:[
["o-address",5,"Every program begins at 0|Todo programa empieza en 0","Two programs both use address 100. How can that work?|Dos programas usan la dirección 100. ¿Cómo puede funcionar?",["Memory Management","Registers and RAM"]],
["o-paging",6,"Pages|Páginas","Cut everything into equal pieces, and every hole fits.|Corta todo en trozos iguales y cualquier hueco sirve.",["Memory Management","Registers and RAM","CPU Cache"]],
["o-fault",6,"More memory than there is|Más memoria de la que hay","Load a page only when somebody touches it. Until everybody touches too much.|Carga una página solo cuando alguien la toca. Hasta que todos tocan demasiado.",["Memory Management","System Load and Memory"]],
["o-victim",5,"Which page must go?|¿Qué página se va?","The memory is full, and one more wants in.|La memoria está llena y otra quiere entrar.",["Cache Eviction: LRU, LFU and MFU","Memory Management"]],
["o-disk",5,"Slow devices and disks|Dispositivos lentos y discos","The disk needs a thousand times longer than memory. Do not wait at its door.|El disco tarda mil veces más que la memoria. No esperes en su puerta.",["CPU Interrupts","Disk Usage and I/O","Synchronous I/O"]],
["o-files",6,"File systems|Sistemas de archivos","A disk knows only numbered blocks. Who makes names and folders out of them?|Un disco solo conoce bloques con número. ¿Quién hace de ellos nombres y carpetas?",["Files and Directories","File Systems and Mounts"]],
["o-protect",5,"Who may do what|Quién puede hacer qué","Nine letters, small powers, and computers inside computers.|Nueve letras, pocos poderes y computadoras dentro de computadoras.",["File Permissions","Users and Groups","Docker","LXC"]]
]},
{file:"see-p-net1.js",name:"Networks: from the cable to the address|Redes: del cable a la dirección",lessons:[
["n-net",6,"What a network is|Qué es una red","Small pieces on shared roads.|Trozos pequeños en caminos compartidos.",["How does the internet work?","Networking","Latency vs Throughput"]],
["n-layers",3,"Layers|Capas","Each floor does one job, and trusts the floor below.|Cada piso hace un trabajo y confía en el de abajo.",["OSI and TCP/IP Models","Networking"]],
["n-errors",6,"Broken bits|Bits rotos","Noise turns a 0 into a 1. How does the other side know?|El ruido convierte un 0 en 1. ¿Cómo lo sabe el otro lado?",["Networking"]],
["n-window",3,"Send without drowning|Enviar sin ahogar","Wait after every packet, or keep many on the way?|¿Esperar tras cada paquete o tener muchos en camino?",["TCP","Networking"]],
["n-share",6,"Many voices, one air|Muchas voces, un aire","If two speak at the same time, nobody understands anything.|Si dos hablan a la vez, nadie entiende nada.",["Networking","OSI and TCP/IP Models"]],
["n-lan",3,"Inside one house|Dentro de una casa","Every network card has a name burnt in. The switch learns who lives where.|Cada tarjeta de red tiene un nombre grabado. El switch aprende quién vive dónde.",["ARP and MAC Addresses","Networking"]],
["n-ip",6,"IP addresses|Direcciones IP","Street and house number, in one number.|Calle y número de casa, en un solo número.",["IP Addressing","Subnetting","Routing"]],
["n-nat",6,"One address for the whole house|Una dirección para toda la casa","You plug in, and it works. Who gave you an address?|Te conectas y funciona. ¿Quién te dio una dirección?",["DHCP","NAT","Network Diagnostics"]],
["n-route",5,"Finding the way|Encontrar el camino","No one has the whole map, but every packet arrives.|Nadie tiene todo el mapa, pero cada paquete llega.",["Routing","Dijkstra's Algorithm","Bellman-Ford Algorithm"]]
]},
{file:"see-p-net2.js",name:"Networks: from TCP to the web page|Redes: de TCP a la página web",lessons:[
["n-ports",3,"Ports, UDP and TCP|Puertos, UDP y TCP","The packet reached the computer. But which program wants it?|El paquete llegó a la computadora. ¿Pero qué programa lo quiere?",["TCP","UDP","Sockets"]],
["n-tcp",6,"TCP step by step|TCP paso a paso","A reliable conversation over an unreliable road.|Una conversación fiable por un camino que no lo es.",["TCP","Sockets","HTTP Keep-Alive"]],
["n-jam",3,"Jam on the Internet|Atasco en Internet","Nobody tells you how fast the road is. You must feel your way.|Nadie te dice qué velocidad admite el camino. Hay que tantear.",["TCP","Backpressure"]],
["n-dns",5,"DNS, the phone book|DNS, la guía","People like names, computers like numbers.|A la gente le gustan los nombres; a las computadoras, los números.",["DNS and how it works?","What is Domain Name?"]],
["n-http",5,"HTTP: question and answer|HTTP: pregunta y respuesta","The language of the web is short letters.|El idioma de la web son cartas cortas.",["What is HTTP?","HTTP Versions","HTTP Methods","HTTP Status Codes","HTTP Headers","Cookies"]],
["n-tls",5,"Secrets in public|Secretos en público","Everybody on the way can read the postcard. How do two strangers agree on a secret?|Todos en el camino pueden leer la postal. ¿Cómo acuerdan un secreto dos extraños?",["HTTPS","SSL/TLS","Public Key Cryptography"]],
["n-whole",3,"The whole trip again|Todo el viaje otra vez","You type a name and press Enter. Now you know every station.|Escribes un nombre y pulsas Enter. Ahora conoces cada estación.",["How does the internet work?","Browsers and how they work?","Prefetch and Preload"]]
]},
{file:"see-p-data1.js",name:"Databases: tables and questions|Bases de datos: tablas y preguntas",lessons:[
["b-why",5,"Why a database?|¿Por qué una base de datos?","Files work well, until two people use them.|Los archivos van bien, hasta que los usan dos personas.",["Relational Databases","Database Management","Views"]],
["b-er",5,"Draw before you build|Dibuja antes de construir","Which things are there, and how do they belong together?|¿Qué cosas hay y cómo se relacionan?",["Entity-Relationship Model","Relational Databases"]],
["b-keys",5,"Keys|Claves","How do you point at exactly one row?|¿Cómo señalas exactamente una fila?",["Relational Databases","PostgreSQL"]],
["b-algebra",5,"Six small tools|Seis herramientas","Every question to a database is built from a few simple cuts.|Toda pregunta a una base de datos se construye con unos pocos cortes.",["Relational Databases","SELECT and WHERE","JOIN","Set Operations"]],
["b-sql",5,"SQL in pictures|SQL en imágenes","You write it in one order, the database works in another.|Lo escribes en un orden y la base trabaja en otro.",["SELECT and WHERE","GROUP BY","HAVING","JOIN","NULL in SQL"]],
["b-normal",6,"One fact, one place|Un dato, un lugar","A table with everything in it looks practical, until you change something.|Una tabla con todo parece práctica, hasta que cambias algo.",["Normalization","Denormalization"]]
]},
{file:"see-p-data2.js",name:"Databases: trees and transactions|Bases de datos: árboles y transacciones",lessons:[
["b-tree",6,"The B+ tree|El árbol B+","A million rows, and you find one with four looks.|Un millón de filas y encuentras una con cuatro miradas.",["B-Tree","Database Indexes","Multiway Trees (2-3, 2-3-4, K-ary)"]],
["b-plan",5,"How the database thinks|Cómo piensa la base de datos","You say what, it chooses how. Between good and bad lies a factor of a thousand.|Tú dices qué y ella elige cómo. Entre bien y mal hay un factor de mil.",["SQL Tuning","Join Optimization","Profiling Performance","Database Indexes"]],
["b-acid",5,"Transactions|Transacciones","All or nothing, even if the power fails in the middle.|Todo o nada, aunque se vaya la luz en medio.",["Transactions","ACID","Failure Modes"]],
["b-order",5,"Two at the same time|Dos a la vez","Mixing the steps saves time. Which mixtures are harmless?|Mezclar los pasos ahorra tiempo. ¿Qué mezclas son inofensivas?",["Transactions","Concurrency","Database Locking"]],
["b-lock",6,"Locks and versions|Cerrojos y versiones","Make others wait, or show them an older picture.|Haz esperar a los demás o enséñales una foto anterior.",["Database Locking","Transactions"]]
]},
{file:"see-p-safe.js",name:"Security|Seguridad",lessons:[
["s-goals",5,"What do we protect?|¿Qué protegemos?","Secret, correct, and there when you need it.|Secreto, correcto y disponible cuando lo necesitas.",["Web Security","OWASP Risks","Server Security"]],
["s-cipher",5,"Secret writing|Escritura secreta","From moving letters to AES.|De mover letras a AES.",["Cryptography","Hashing, Encryption and Encoding"]],
["s-public",3,"Two keys|Dos claves","One to lock, one to open.|Una para cerrar, otra para abrir.",["Public Key Cryptography","Cryptography","SSL/TLS"]],
["s-sign",3,"Fingerprints and signatures|Huellas y firmas","How do you know that nobody changed the file?|¿Cómo sabes que nadie cambió el archivo?",["SHA","MD5","Hashing, Encryption and Encoding","Public Key Cryptography"]],
["s-web",5,"Three attacks on web pages|Tres ataques a páginas web","They all have one cause: trusting what comes from outside.|Todos tienen una causa: confiar en lo que viene de fuera.",["OWASP Risks","Web Security","CSP","CORS"]],
["s-memory",3,"Too much for the box|Demasiado para la caja","A field for eight letters gets twelve.|Un campo para ocho letras recibe doce.",["Memory Management","Server Security","Dependency Updates"]],
["s-net",5,"Attacks on the way|Ataques en el camino","Somebody listens, somebody pushes, and a doorman decides.|Alguien escucha, alguien empuja y un portero decide.",["Firewalls","VPN","Rate Limiting","Web Security"]]
]},
{file:"see-p-team.js",name:"Building software together|Construir software en equipo",lessons:[
["t-cycle",5,"How does a project run?|¿Cómo avanza un proyecto?","All at once, or in small rounds?|¿Todo de una vez o en rondas pequeñas?",["Clean Code","CI / CD"]],
["t-wish",3,"What is really wanted?|¿Qué se quiere de verdad?","\"It should be fast\" is not a requirement yet.|\"Que sea rápido\" aún no es un requisito.",["Clean Code","Documentation"]],
["t-guess",5,"How long will it take?|¿Cuánto tardará?","The sum of all work is not the end date.|La suma del trabajo no es la fecha final.",["Critical Paths","Approaching System Design"]],
["t-uml",5,"Three drawings|Tres dibujos","What is there, who says what when, and which states exist.|Qué hay, quién dice qué y cuándo, y qué estados existen.",["UML Diagrams","Class Diagrams","Sequence Diagrams"]],
["t-couple",3,"Belongs together, stands apart|Unido por dentro, separado por fuera","Good modules know much about themselves and little about others.|Un buen módulo sabe mucho de sí y poco de los demás.",["Coupling and Cohesion","SOLID","Encapsulate What Varies","Law of Demeter"]],
["t-pattern",5,"Three patterns that you meet everywhere|Tres patrones que verás en todas partes","Good answers to questions that come again and again.|Buenas respuestas a preguntas que se repiten.",["Design Patterns","Model-View-Controller","Hollywood Principle"]],
["t-care",5,"After the release|Después de publicar","Most of the work begins when the program is \"finished\".|La mayor parte del trabajo empieza cuando el programa está \"terminado\".",["Keep It Simple and Refactor Often","Refactoring","Dependency Updates","Clean Code"]]
]},
{file:"see-p-hard1.js",name:"Digital logic: bits and gates|Lógica digital: bits y puertas",lessons:[
["h-numbers",3,"Counting with two digits|Contar con dos cifras","A lamp is on or off. That is enough for all numbers.|Una lámpara está encendida o apagada. Basta para todos los números.",["How Computers Calculate","Bitwise Operators","Endianness"]],
["h-gates",3,"Gates|Puertas","Tiny decisions made of electricity.|Decisiones diminutas hechas de electricidad.",["How Computers Calculate","Bitwise Operators"]],
["h-algebra",3,"Calculating with yes and no|Calcular con sí y no","Fewer gates: cheaper, cooler, faster.|Menos puertas: más barato, más frío, más rápido.",["How Computers Calculate","Bitwise Operators","Cyclomatic Complexity"]],
["h-adder",3,"A circuit that adds|Un circuito que suma","Two gates can add. Everything else is repetition.|Dos puertas saben sumar. El resto es repetición.",["How Computers Calculate","Bitwise Operators"]],
["h-mux",3,"Choosing with bits|Elegir con bits","A railway switch for signals.|Un cambio de vías para señales.",["How Computers Work","How Computers Calculate"]],
["h-flip",5,"A circuit that remembers|Un circuito que recuerda","Two gates hold each other, and suddenly there is memory.|Dos puertas se sujetan y de pronto hay memoria.",["Registers and RAM","How Computers Work"]],
["h-machine",3,"Machines with states|Máquinas con estados","Memory plus logic: a circuit that waits for a pattern.|Memoria más lógica: un circuito que espera un patrón.",["How Computers Work","Regular Expressions"]]
]},
{file:"see-p-hard2.js",name:"Inside the processor|Dentro del procesador",lessons:[
["k-cpu",5,"Four parts and a road|Cuatro partes y un camino","Fetch, decode, execute. Some thousand million times per second.|Traer, descifrar, ejecutar. Miles de millones de veces por segundo.",["How Computers Work","How CPU Executes Programs","Registers and RAM"]],
["k-instr",5,"What an instruction looks like|Cómo es una instrucción","A number with parts: what to do, and with what.|Un número con partes: qué hacer y con qué.",["How CPU Executes Programs","Compiled Languages for Hot Paths"]],
["k-signed",6,"Numbers below zero|Números bajo cero","No minus sign needed. The highest place simply counts negative.|No hace falta el signo menos. El lugar más alto cuenta en negativo.",["How Computers Calculate","Bitwise Operators","Math Operations"]],
["k-float",5,"Numbers with a point|Números con coma","Why 0.1 + 0.2 is not quite 0.3.|Por qué 0.1 + 0.2 no es exactamente 0.3.",["Floating Point Math","Floats","Data Types"]],
["k-pipe",5,"A conveyor belt for instructions|Una cinta para instrucciones","Do not wait for one to be finished. Start the next.|No esperes a que una termine. Empieza la siguiente.",["How CPU Executes Programs","Performance vs Scalability"]],
["k-cache",6,"Memory in layers|Memoria por capas","Small and quick near you, large and slow far away.|Pequeña y rápida cerca, grande y lenta lejos.",["CPU Cache","Registers and RAM","Caching"]],
["k-io",3,"When a key is pressed|Cuando se pulsa una tecla","The processor is in the middle of something else. How does it notice?|El procesador está en otra cosa. ¿Cómo se entera?",["CPU Interrupts","Disk Usage and I/O"]]
]},
{file:"see-p-math.js",name:"Mathematics for computing|Matemáticas para informática",lessons:[
["m-logic",5,"True or false|Verdadero o falso","Whole sentences behave like switches.|Las frases enteras se portan como interruptores.",["Conditionals","Bitwise Operators","Booleans"]],
["m-proof",5,"How to be sure|Cómo estar seguro","A thousand examples prove nothing. One chain of reasons does.|Mil ejemplos no prueban nada. Una cadena de razones, sí.",["Recursion and Tail Recursion","Common Algorithms"]],
["m-sets",5,"Sets and relations|Conjuntos y relaciones","Bags without order, and arrows between things.|Bolsas sin orden y flechas entre cosas.",["Sets","Set","Set Operations","Maps"]],
["m-count",3,"Counting without counting|Contar sin contar","How many ways are there? Do not list them, think in steps.|¿Cuántas formas hay? No las escribas, piensa por pasos.",["Combinatorics","Probability","Basic Math Skills"]],
["m-rec",5,"A problem inside itself|Un problema dentro de sí","To move ten, first move nine.|Para mover diez, primero mueve nueve.",["Recursion and Tail Recursion","Asymptotic Notation","Merge Sort"]],
["m-chance",5,"Chance|Azar","Good cases over all cases. And what changes when you learn something.|Casos buenos entre todos. Y qué cambia al saber algo.",["Probability","Basic Math Skills"]],
["m-graph",5,"Points and lines|Puntos y líneas","Bridges, maps and friendships are the same drawing.|Puentes, mapas y amistades son el mismo dibujo.",["Graph","Adjacency Matrix and List","Tree","Spanning Trees: Kruskal and Prim","NP-Complete and NP-Hard"]],
["m-group",5,"Calculating like a clock|Calcular como un reloj","Groups: a few rules, and suddenly clocks, codes and cubes are the same.|Grupos: pocas reglas, y de pronto relojes, códigos y cubos son lo mismo.",["Basic Math Skills","Cryptography"]]
]},
{file:"see-p-theory.js",name:"What machines can do|Lo que pueden las máquinas",lessons:[
["c-dfa",5,"A machine with few states|Una máquina con pocos estados","It reads letter by letter and remembers only where it stands.|Lee letra a letra y solo recuerda dónde está.",["Regular Expressions","Conditionals"]],
["c-nfa",5,"Several ways at once|Varios caminos a la vez","If you do not know which way, take all of them.|Si no sabes cuál, toma todos.",["Regular Expressions","Regular Expressions in the Shell"]],
["c-pump",3,"What it cannot count|Lo que no puede contar","Few states, long word: it must run in a circle.|Pocos estados, palabra larga: debe dar vueltas.",["Regular Expressions"]],
["c-grammar",5,"Rules that build sentences|Reglas que construyen frases","Replace, replace, until only letters are left.|Reemplaza y reemplaza hasta que solo queden letras.",["Tree","Recursion and Tail Recursion","Stack"]],
["c-turing",5,"The strongest machine|La máquina más fuerte","A tape, a head, a small table. More is not possible.|Una cinta, un cabezal, una tabla pequeña. No se puede más.",["How Computers Work","Complexity Classes","P vs NP"]],
["c-np",6,"Easy to check, hard to find|Fácil de comprobar, difícil de hallar","The biggest open question in computing.|La mayor pregunta abierta de la informática.",["P vs NP","NP-Complete and NP-Hard","Famous Hard Problems","Complexity Classes"]]
]},
{file:"see-p-compiler.js",name:"Compilers|Compiladores",lessons:[
["g-phases",5,"From text to machine|Del texto a la máquina","Six stations, and each understands a bit more.|Seis estaciones, y cada una entiende un poco más.",["Compiled Languages for Hot Paths","Lifecycle of a Program","How CPU Executes Programs"]],
["g-down",3,"Reading from the top|Leer desde arriba","Each grammar rule becomes a function that calls others.|Cada regla se vuelve una función que llama a otras.",["Recursion and Tail Recursion","Tree","Stack"]],
["g-up",5,"Building from the bottom|Construir desde abajo","Collect pieces until they make something, then swap them for it.|Junta piezas hasta que formen algo y cámbialas por ello.",["Stack","Tree"]],
["g-mean",3,"Does it make sense?|¿Tiene sentido?","\"The house eats blue\" is good grammar and still nonsense.|\"La casa come azul\" es buena gramática y aun así un sinsentido.",["Type Checks & Casts","Variable Scopes","Type Inference","Hash Table"]],
["g-steps",5,"Small steps|Pasos pequeños","A language between yours and the machine's.|Un idioma entre el tuyo y el de la máquina.",["Compiled Languages for Hot Paths","Loops","Algorithm Choice"]],
["g-code",5,"The last station|La última estación","Only a few registers for many names.|Pocos registros para muchos nombres.",["How CPU Executes Programs","Registers and RAM","Memory Management"]]
]},
{file:"see-p-ml.js",name:"Machine learning|Aprendizaje automático",lessons:[
["ml-learn",5,"Learning from examples|Aprender de ejemplos","You do not write the rule. You show examples, and the rule is found.|No escribes la regla. Muestras ejemplos y la regla aparece.",["AI vs Traditional Coding","Learn the Basics","How LLMs work"]],
["ml-line",6,"The best line|La mejor recta","A guess, an error, a small step downhill. Again.|Una suposición, un error, un pasito cuesta abajo. Otra vez.",["Basic Math Skills","Learn the Basics"]],
["ml-fit",5,"Learned by heart|Aprendido de memoria","Perfect on the old, helpless with the new.|Perfecto con lo viejo, perdido con lo nuevo.",["Learn the Basics","AI vs Traditional Coding"]],
["ml-measure",3,"Is 99% good?|¿Es bueno un 99 %?","It depends on which mistakes are made.|Depende de qué errores comete.",["Probability","Learn the Basics"]],
["ml-class",5,"Which side?|¿De qué lado?","Three ways to separate two kinds.|Tres formas de separar dos clases.",["Vectors","Probability"]],
["ml-trees",5,"Twenty questions|Veinte preguntas","Ask the question that sorts best, then the next.|Haz la pregunta que mejor separa y luego la siguiente.",["Binary Tree","Probability"]],
["ml-groups",5,"Finding groups|Hallar grupos","No answers given. The points sort themselves.|Sin respuestas. Los puntos se ordenan solos.",["Vectors","Embeddings","Learn the Basics"]],
["ml-neuron",8,"A tiny brain|Un cerebro diminuto","Multiply, add, bend. That is one neuron.|Multiplica, suma, dobla. Eso es una neurona.",["How LLMs work","Learn the Basics","Basic Math Skills"]],
["ml-deep",5,"Seeing and talking|Ver y hablar","What stands behind picture search and chat.|Lo que hay tras la búsqueda de fotos y el chat.",["How LLMs work","Embeddings","Vectors","Streaming","Structured Outputs"]]
]},
{file:"see-p-c.js",name:"The language C|El lenguaje C",lessons:[
["cc-box",5,"A box with a name|Una caja con nombre","A type says how large the box is and what the bits mean.|El tipo dice qué tan grande es la caja y qué significan los bits.",["C and C++","Data Types","Type Casting"]],
["cc-flow",6,"This way or that|Por aquí o por allá","if chooses, for repeats, a function gets copies.|if elige, for repite, una función recibe copias.",["Conditionals","Loops","Pass by Value / Pass by Reference","Recursion and Tail Recursion","Variables and Scopes"]],
["cc-array",5,"Boxes in a row|Cajas en fila","Counting starts at 0, and nobody guards the end.|Se cuenta desde 0 y nadie vigila el final.",["Arrays","Data Structures","C and C++"]],
["cc-point",6,"The address of a box|La dirección de una caja","A pointer is a note that says where something is.|Un puntero es una nota que dice dónde está algo.",["C and C++","Memory Management","Registers and RAM"]],
["cc-heap",5,"Space on request|Espacio a pedido","malloc rents, free returns. Forget nothing, return nothing twice.|malloc alquila, free devuelve. No olvides nada, no devuelvas dos veces.",["Memory Management","C and C++"]],
["cc-struct",5,"One name for many values|Un nombre para muchos valores","Things that belong together travel together.|Lo que va junto viaja junto.",["Data Structures","Linked List","C and C++"]],
["cc-build",5,"From text to a program|Del texto al programa","Four stations, many files, and data that stays.|Cuatro estaciones, muchos archivos y datos que quedan.",["C and C++","File Operations","I/O Operations","Compiled Languages for Hot Paths"]]
]},
{file:"see-p-java1.js",name:"Java: language and objects|Java: lenguaje y objetos",lessons:[
["j-run",3,"How Java runs|Cómo corre Java","Written once, translated halfway, finished on every machine.|Escrito una vez, traducido a medias, terminado en cada máquina.",["Java","Lifecycle of a Program","Basic Syntax","Java Basics"]],
["j-types",5,"Types and choices|Tipos y decisiones","Each name has a type, and the compiler watches.|Cada nombre tiene un tipo y el compilador vigila.",["Data Types","Type Casting","Variables and Scopes","Conditionals","Loops","Math Operations"]],
["j-method",6,"Methods and arrays|Métodos y arreglos","Give work a name, give copies away, count from 0.|Da nombre al trabajo, entrega copias, cuenta desde 0.",["Arrays","Pass by Value / Pass by Reference","Method Overloading / Overriding","Recursion and Tail Recursion"]],
["j-text",5,"Text never changes|El texto nunca cambia","Each change makes a new text.|Cada cambio crea un texto nuevo.",["Strings and Methods"]],
["j-class",6,"Plan and thing|Plano y cosa","A class is the plan, an object the thing built from it.|Una clase es el plano, un objeto lo construido.",["Classes and Objects","Attributes and Methods","Static Keyword","Final Keyword","Encapsulation","Access Specifiers","Initializer Block","Packages","Object Lifecycle","Nested Classes"]],
["j-inherit",6,"A kind of|Un tipo de","A dog is an animal, and it answers in its own way.|Un perro es un animal y responde a su manera.",["Inheritance","Static vs Dynamic Binding","Polymorphism","Method Overloading / Overriding","Composition over Inheritance"]],
["j-contract",3,"A contract|Un contrato","\"I can do this\", however I do it.|\"Sé hacer esto\", sin importar cómo.",["Interfaces","Abstraction","Abstract and Concrete Classes","Program Against Abstractions"]]
]},
{file:"see-p-java2.js",name:"Java: data and tools|Java: datos y herramientas",lessons:[
["j-data",5,"Data in one line|Datos en una línea","record, enum, sealed: say what exists, and the compiler keeps watch.|record, enum, sealed: di qué existe y el compilador vigila.",["Record","Enums","Conditionals","Data Types"]],
["j-hash",5,"Found at once|Encontrado al instante","A map calculates where to look instead of searching.|Un mapa calcula dónde mirar en vez de buscar.",["Map","Set","Hash Table","Generic Collections"]],
["j-collect",6,"Which collection?|¿Qué colección?","List, queue, set, tree: each is good at something else.|Lista, cola, conjunto, árbol: cada uno sirve para algo.",["Array vs ArrayList","Generic Collections","Queue","Stack","Dequeue","Iterator","Heap","Set"]],
["j-generic",5,"A box with a label|Una caja con etiqueta","<T>: you decide later what goes in, and the compiler remembers.|<T>: decides después qué va dentro y el compilador lo recuerda.",["Generic Collections","Generic Constraints","Type Casting"]],
["j-error",8,"When something goes wrong|Cuando algo sale mal","An exception climbs until somebody catches it.|Una excepción sube hasta que alguien la atrapa.",["Exception Handling"]],
["j-stream",6,"A conveyor belt|Una cinta transportadora","Say what you want, not how to walk.|Di qué quieres, no cómo recorrer.",["Stream API","Lambda Expressions","Functional Interfaces","High Order Functions","Functional Composition","Optionals"]],
["j-world",6,"Time, files and labels|Tiempo, archivos y etiquetas","Where a program meets the outside world.|Donde el programa se encuentra con el mundo.",["Date and Time","I/O Operations","File Operations","Annotations","Character Encodings"]]
]},
{file:"see-p-java3.js",name:"Java: memory and threads|Java: memoria e hilos",lessons:[
["j-memory",5,"Where things live|Dónde viven las cosas","Calls on the stack, objects on the heap, and somebody who tidies up.|Llamadas en el stack, objetos en el heap y alguien que limpia.",["Memory Management","Garbage Collection","Memory Leaks","Object Lifecycle"]],
["j-thread",5,"Two things at once|Dos cosas a la vez","A thread is one more worker in the same kitchen.|Un hilo es una persona más en la misma cocina.",["Threads","Concurrency","Processes vs Threads"]],
["j-race",6,"One plus one is one|Uno más uno es uno","count++ looks like one step. It is three.|count++ parece un paso. Son tres.",["Locks, Mutexes and Semaphores","Java Memory Model","volatile keyword","Concurrency in Multiple Cores"]],
["j-wait",5,"Waiting for each other|Esperarse unos a otros","Sleep until something happens, instead of asking all the time.|Duerme hasta que pase algo, en vez de preguntar siempre.",["Locks, Mutexes and Semaphores","Concurrency","Queue"]],
["j-pool",6,"Reuse the workers|Reutiliza a quien trabaja","Do not hire a new cook for each egg.|No contrates un cocinero por cada huevo.",["Threads","Virtual Threads","Concurrency","Scheduling Algorithms"]]
]}
]
