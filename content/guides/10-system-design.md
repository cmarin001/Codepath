# What is System Design?
Deciding which parts a system has, how they talk and what happens when one fails, to meet concrete needs. | Decidir qué partes tiene un sistema, cómo hablan y qué pasa si una falla, para cumplir necesidades concretas.
Changing a box in a drawing takes a minute. Changing it in production takes months. | Cambiar una caja en un dibujo toma un minuto. Cambiarla en producción, meses.
! Drawing Kafka before asking how many users there are. | Dibujar Kafka antes de preguntar cuántos usuarios hay.
? What makes one design better than another? | ¿Qué hace un diseño mejor que otro?
+ It meets the requirements with less cost and risk | Cumple los requisitos con menos coste y riesgo
- It has more boxes | Tiene más cajas
- It uses newer tools | Usa herramientas más nuevas
= Without requirements there is nothing to compare. | Sin requisitos no hay nada que comparar.

# Approaching System Design
A fixed order: requirements, numbers, API, data, simple diagram, bottlenecks and failures. | Un orden fijo: requisitos, números, API, datos, diagrama simple, cuellos de botella y fallos.
It prevents forgetting something under pressure, in a meeting or an interview. | Evita olvidos bajo presión, en una reunión o entrevista.
>kt
val usersPerDay = 1_000_000; val requestsEach = 20
val average = usersPerDay * requestsEach / 86_400
println("$average per second on average, plan for ${average * 5}") // 231 per second on average, plan for 1155
<
! Not saying your assumptions aloud. | No decir en voz alta tus supuestos.
? You are asked to “design a chat”. What is the first step? | Te piden «diseña un chat». ¿Cuál es el primer paso?
+ Ask who uses it, how many and what is essential | Preguntar quién lo usa, cuántos y qué es esencial
- Choose the database | Elegir la base de datos
- Draw five services | Dibujar cinco servicios
= A chat for 50 people and one for 50 million are different systems. | Un chat para 50 personas y uno para 50 millones son sistemas distintos.

# Performance vs Scalability
Performance: how fast it is for one user. Scalability: whether it remains so with many. | Rendimiento: cuán rápido es para un usuario. Escalabilidad: si sigue así con muchos.
The remedies differ, so first find out which one you lack. | Los remedios son distintos; averigua primero cuál te falta.
! Adding servers to a system that is slow with a single user. | Añadir servidores a un sistema lento con un solo usuario.
? One user waits 4 seconds at night with no load. What is the problem? | Un usuario espera 4 segundos de noche y sin carga. ¿Cuál es el problema?
+ Performance | Rendimiento
- Scalability | Escalabilidad
- Availability | Disponibilidad
= With more servers they would still wait 4 seconds. | Con más servidores seguiría esperando 4 segundos.

# Latency vs Throughput
Latency is the time of one operation. Throughput is how many finish per second. | Latencia es el tiempo de una operación. Throughput, cuántas terminan por segundo.
Grouping work raises throughput and often also latency. | Agrupar trabajo sube el throughput y a menudo también la latencia.
>kt
val workers = 20; val secondsEach = 0.1
println("${(workers / secondsEach).toInt()} per second") // 200 per second
<
! Looking only at the average. Look at p95 and p99. | Mirar solo el promedio. Mira p95 y p99.
? A truck of disks delivers 1 PB in a day. How is it? | Un camión con discos entrega 1 PB en un día. ¿Cómo es?
+ High throughput and high latency | Mucho throughput y mucha latencia
- Low in both | Bajo en ambos
- Low latency | Baja latencia
= Much data in total, but the first byte takes a day. | Muchos datos en total, pero el primer byte tarda un día.

# Availability vs Consistency
When copies cannot talk to each other, you answer with possibly old data or you refuse. | Cuando las copias no pueden comunicarse, respondes con datos quizá viejos o te niegas.
It is a business decision for each operation. | Es una decisión de negocio para cada operación.
! Letting the default of the database decide without knowing it. | Dejar que decida el valor por defecto de la base sin saberlo.
? The counter of views of a video. What do you prefer? | El contador de vistas de un vídeo. ¿Qué prefieres?
+ To answer, even if it is a little old | Responder, aunque sea algo viejo
- To show an error | Mostrar un error
- To stop the site | Parar el sitio
= Nobody is harmed by a count some seconds behind. | A nadie daña un conteo atrasado unos segundos.

# Consistency Patterns
How soon a write is seen by everyone: strong (at once), eventual (later) or weak (perhaps never). | Cuán pronto ven todos una escritura: fuerte (al instante), eventual (después) o débil (quizá nunca).
A system usually mixes them. | Un sistema suele mezclarlas.
! Demanding strong consistency for everything. You pay with time and availability. | Exigir consistencia fuerte en todo. Pagas con tiempo y disponibilidad.
? I change my name and the page still shows me the old one. What is the minimum guarantee missing? | Cambio mi nombre y la página me muestra el viejo. ¿Qué garantía mínima falta?
+ Reading your own writes | Leer tus propias escrituras
- Encryption | Cifrado
- A larger cache | Una caché mayor
= Others can see it later, but the author must see it now. | Otros pueden verlo después, pero el autor debe verlo ya.

# Strong Consistency
After a write is confirmed, every read sees it, whichever node answers. | Tras confirmarse una escritura, toda lectura la ve, responda el nodo que responda.
For balances, stock of the last unit and unique names. | Para saldos, la última unidad en stock y nombres únicos.
! Reading from a delayed replica and calling it strong. | Leer de una réplica atrasada y llamarlo fuerte.
? What does it cost between continents? | ¿Qué cuesta entre continentes?
+ Each write waits for a trip between them | Cada escritura espera un viaje entre ellos
- Nothing | Nada
- Only disk | Solo disco
= Light takes tens of milliseconds, and coordination needs replies. | La luz tarda decenas de milisegundos y coordinar exige respuestas.

# Eventual Consistency
If writes stop, all copies become equal after a while. Meanwhile they may differ. | Si cesan las escrituras, todas las copias se igualan tras un tiempo. Mientras, pueden diferir.
DNS works this way, and it is one of the largest systems that exist. | Así funciona DNS, uno de los mayores sistemas que existen.
! Not telling the interface. The user presses again because they do not see their change. | No avisar en la interfaz. El usuario pulsa de nuevo porque no ve su cambio.
? Two copies changed the same data. What do you need? | Dos copias cambiaron el mismo dato. ¿Qué necesitas?
+ A rule to resolve the conflict | Una regla para resolver el conflicto
- A faster disk | Un disco más rápido
- Nothing | Nada
= “The last one wins” is a rule, but it loses the other change. | «Gana el último» es una regla, pero pierde el otro cambio.

# Weak Consistency
After writing, reads may or may not see the value. There is no promise. | Tras escribir, las lecturas pueden ver o no el valor. No hay promesa.
Acceptable in calls and games: a lost moment is not repeated. | Aceptable en llamadas y juegos: un instante perdido no se repite.
! Using it for something that must be recovered. | Usarla para algo que deba recuperarse.
? In a video call the network drops for a second. What is preferable? | En una videollamada la red cae un segundo. ¿Qué es preferible?
+ To continue with the present | Continuar con el presente
- To replay the lost second | Repetir el segundo perdido
- To end the call | Terminar la llamada
= Late sound is worth less than current sound. | El sonido tardío vale menos que el actual.

# Availability Patterns
Ways to continue when a part fails: replacement by another and copies of the data. | Formas de seguir cuando falla una parte: reemplazarla por otra y copias de los datos.
Everything that exists once is a single point of failure. | Todo lo que existe una sola vez es un punto único de fallo.
! Two servers connected to one power strip. | Dos servidores conectados a la misma regleta.
? You have two applications and one database. Where is the risk? | Tienes dos aplicaciones y una base. ¿Dónde está el riesgo?
+ In the database | En la base de datos
- In the applications | En las aplicaciones
- There is none | No lo hay
= If it falls, both applications are useless. | Si cae, ambas aplicaciones no sirven.

# Fail-Over
Passing the work to a replacement when the main one fails. Active-passive waits, active-active shares. | Pasar el trabajo a un sustituto cuando falla el principal. Activo-pasivo espera; activo-activo reparte.
It shortens a failure from hours to seconds. | Acorta un fallo de horas a segundos.
! Two nodes that believe they are the main one. Both write, and the data diverge. | Dos nodos que se creen principales. Ambos escriben y los datos divergen.
? How do you know that failover works? | ¿Cómo sabes que el failover funciona?
+ By practising it | Practicándolo
- By reading the manual | Leyendo el manual
- By having never needed it | Porque nunca hizo falta
= A plan that was never tested is only a hope. | Un plan nunca probado es solo una esperanza.

# Availability in Numbers
The nines: 99.9% allows about 43 minutes down in a month, and 99.99% about 4. | Los nueves: 99,9% permite unos 43 minutos caídos al mes; 99,99%, unos 4.
Dependencies in series multiply, and the result is lower than each one. | Las dependencias en serie se multiplican y el resultado es menor que cada una.
>java
System.out.println(String.format(Locale.US, "%.1f minutes", 30 * 24 * 60 * 0.001)); // 43.2 minutes
System.out.println(String.format(Locale.US, "%.2f%%", 0.999 * 0.999 * 100)); // 99.80%
<
! Promising more nines than your provider. | Prometer más nueves que tu proveedor.
? A service needs two others, each at 99.9%. What is the best it can reach? | Un servicio necesita otros dos, cada uno al 99,9%. ¿Cuál es su máximo?
+ About 99.8% | Cerca de 99,8%
- 99.9%
- 100%
= Both must be up at the same time. | Ambos deben estar activos a la vez.

# Event-Driven
Work begins because something happened: a file arrived, an order was paid. | El trabajo empieza porque algo ocurrió: llegó un archivo, se pagó un pedido.
The result comes soon, and nobody asks in vain. | El resultado llega pronto y nadie pregunta en vano.
! Events that lose themselves without being noticed. Save them and count them. | Eventos que se pierden sin que se note. Guárdalos y cuéntalos.
? What should be the name of an event? | ¿Cómo debe llamarse un evento?
+ OrderPaid
- PayOrder
- DoIt
= It tells something that already happened. PayOrder is a command. | Cuenta algo que ya ocurrió. PayOrder es una orden.

# Schedule Driven
Work begins at a time: each night, every five minutes. | El trabajo empieza a una hora: cada noche, cada cinco minutos.
For closing, cleaning and reports. | Para cierres, limpiezas e informes.
>txt
# min hour day month weekday
30 2 * * *   /opt/app/cleanup      every day at 02:30
<
! Several copies of the service running the same task. Use a lock. | Varias copias del servicio ejecutando la misma tarea. Usa un bloqueo.
? The task takes 7 minutes and runs every 5. What happens? | La tarea tarda 7 minutos y corre cada 5. ¿Qué ocurre?
+ Executions overlap | Las ejecuciones se solapan
- It goes faster | Va más rápido
- Nothing | Nada
= Prevent a second one from starting while the first one works. | Impide que empiece la segunda mientras trabaja la primera.

# Returning Results
A background task needs a way to tell its result: a status page, a webhook or a message. | Una tarea en segundo plano necesita una forma de contar su resultado: consulta de estado, webhook o mensaje.
Without it the user does not know whether to wait or repeat. | Sin ella el usuario no sabe si esperar o repetir.
>txt
POST /exports          202 Accepted, Location: /exports/9
GET  /exports/9        200 { "status": "running", "done": 40 }
<
! Leaving “running” for ever when the worker dies. | Dejar «en curso» para siempre si el trabajador muere.
? Which code means “accepted, not finished yet”? | ¿Qué código significa «aceptado, aún sin terminar»?
+ 202
- 200
- 404
= Give the address where the progress can be checked. | Da la dirección donde consultar el avance.

# Content Delivery Networks
Servers spread around the world that keep copies near the users. | Servidores repartidos por el mundo que guardan copias cerca de los usuarios.
Less distance, and your server works less. | Menos distancia, y tu servidor trabaja menos.
! Personal answers stored in the shared copy. | Respuestas personales guardadas en la copia compartida.
? Your server is in Madrid and the user in Lima. What does the CDN mainly shorten? | Tu servidor está en Madrid y el usuario en Lima. ¿Qué acorta sobre todo la CDN?
+ The round trips | Los viajes de ida y vuelta
- The code | El código
- The price of the domain | El precio del dominio
= Distance has a cost that faster code does not remove. | La distancia tiene un coste que un código más rápido no quita.

# Push CDNs
You upload the files to the CDN when they change. | Tú subes los archivos a la CDN cuando cambian.
For large files that change little: installers, videos. | Para archivos grandes que cambian poco: instaladores, vídeos.
! Forgetting to upload the new version in the deployment. | Olvidar subir la versión nueva en el despliegue.
? Who decides what is in the CDN? | ¿Quién decide qué hay en la CDN?
+ You, by publishing it | Tú, al publicarlo
- The first visitor | El primer visitante
- The browser | El navegador
= Nothing is there until you send it. | No hay nada hasta que lo envías.

# Pull CDNs
The CDN asks your server the first time, and keeps the copy until it expires. | La CDN pide a tu servidor la primera vez y guarda la copia hasta que caduca.
Little work: you only configure the headers. | Poco trabajo: solo configuras las cabeceras.
! Clearing everything at the busiest hour. All requests return to your server. | Vaciarlo todo en la hora punta. Todas las peticiones vuelven a tu servidor.
? Who has the slow experience? | ¿Quién tiene la experiencia lenta?
+ The first visitor of each region | El primer visitante de cada región
- Everyone | Todos
- Nobody | Nadie
= That visit fills the copy for the following ones. | Esa visita llena la copia para las siguientes.

# LB vs Reverse Proxy
A load balancer distributes among several servers. A reverse proxy stands in front, even of one, for TLS, cache and rules. | Un balanceador reparte entre varios servidores. Un proxy inverso se pone delante, incluso de uno, para TLS, caché y reglas.
Nginx and others do both jobs. | Nginx y otros hacen ambos trabajos.
! Having a single balancer. It becomes the single point of failure. | Tener un solo balanceador. Se vuelve el punto único de fallo.
? You have one server and want HTTPS and compression. What do you need? | Tienes un servidor y quieres HTTPS y compresión. ¿Qué necesitas?
+ A reverse proxy | Un proxy inverso
- A load balancer | Un balanceador
- Another database | Otra base de datos
= There is nothing to distribute yet. | Aún no hay nada que repartir.

# Load Balancing Algorithms
Rules for choosing a server: in turns, fewest connections, by weight or by hash. | Reglas para elegir servidor: por turnos, menos conexiones, por peso o por hash.
If requests last very different times, turns distribute badly. | Si las peticiones duran tiempos muy distintos, los turnos reparten mal.
>java
var servers = List.of("a", "b", "c");
var out = new ArrayList<String>();
for (int i = 0; i < 5; i++) out.add(servers.get(i % servers.size()));
System.out.println(out); // [a, b, c, a, b]
<
! Sending traffic to a server that has just started and is still cold. | Enviar tráfico a un servidor recién arrancado y aún frío.
? Some requests last 10 ms and others 30 s. Which one suits? | Unas peticiones duran 10 ms y otras 30 s. ¿Cuál conviene?
+ Fewest connections | Menos conexiones
- By turns | Por turnos
- Alphabetical | Alfabético
= It avoids the one that is still busy. | Evita al que sigue ocupado.

# Layer 4 Load Balancing
Decides by address and port, without reading the content. | Decide por dirección y puerto, sin leer el contenido.
Very fast, and serves any TCP or UDP protocol. | Muy rápido y sirve a cualquier protocolo TCP o UDP.
! Expecting it to distribute by URL. It cannot see it. | Esperar que reparta por URL. No puede verla.
? You need to balance PostgreSQL connections. Which layer? | Necesitas balancear conexiones PostgreSQL. ¿Qué capa?
+ 4
- 7
- None | Ninguna
= It is not HTTP, and passing the TCP connection is enough. | No es HTTP, y basta pasar la conexión TCP.

# Layer 7 Load Balancing
Reads the HTTP request and decides by path, header or cookie. | Lee la petición HTTP y decide por ruta, cabecera o cookie.
You can send /api to one group and /images to another. | Puedes enviar /api a un grupo y /images a otro.
! Forgetting that it must open TLS, so it holds the certificate and sees the data. | Olvidar que debe abrir TLS; tiene el certificado y ve los datos.
? You want 5% of the users on the new version. Which layer? | Quieres al 5% de los usuarios en la versión nueva. ¿Qué capa?
+ 7
- 4
- 1
= A cookie or header keeps each user in the same version. | Una cookie o cabecera mantiene a cada usuario en la misma versión.

# Application Layer
The part that executes the business rules, between the web layer and the data. | La parte que ejecuta las reglas de negocio, entre la capa web y los datos.
If it keeps no state, you can add and remove copies freely. | Si no guarda estado, puedes añadir y quitar copias libremente.
! Keeping the session in the memory of one server. | Guardar la sesión en la memoria de un servidor.
? What makes any copy able to serve any request? | ¿Qué permite que cualquier copia atienda cualquier petición?
+ Keeping state outside it | Mantener el estado fuera
- More memory | Más memoria
- A longer name | Un nombre más largo
= Session in Redis, data in the database, files in object storage. | Sesión en Redis, datos en la base, archivos en almacenamiento de objetos.

# Service Discovery
How a service finds the current address of another when copies come and go. | Cómo un servicio halla la dirección actual de otro cuando las copias van y vienen.
In Kubernetes it is a DNS name. Consul and etcd offer registries. | En Kubernetes es un nombre DNS. Consul y etcd ofrecen registros.
! Remembering an address for ever in the client. | Recordar una dirección para siempre en el cliente.
? A copy dies without saying goodbye. How does the registry know? | Una copia muere sin despedirse. ¿Cómo lo sabe el registro?
+ Its health check fails | Falla su chequeo de salud
- It guesses | Lo adivina
- The user calls | Llama el usuario
= Whoever does not answer in time is removed. | Quien no responde a tiempo se elimina.

# SQL vs NoSQL
SQL: relations, transactions and free questions. NoSQL: a model made for one pattern and easy distribution. | SQL: relaciones, transacciones y preguntas libres. NoSQL: un modelo hecho para un patrón y fácil de distribuir.
Begin with SQL, and add the other when a number justifies it. | Empieza con SQL y añade el otro cuando un número lo justifique.
! Choosing NoSQL “because it scales” with 10,000 rows. | Elegir NoSQL «porque escala» con 10 000 filas.
? The business asks new questions every week. What suits it? | El negocio hace preguntas nuevas cada semana. ¿Qué le conviene?
+ SQL
- A key-value store | Un almacén clave-valor
- Text files | Archivos de texto
= Joins and GROUP BY answer questions not foreseen in the design. | Los joins y GROUP BY responden preguntas no previstas en el diseño.

# Federation
Dividing the database by function: users in one, products in another. | Dividir la base por función: usuarios en una, productos en otra.
Each one receives less load and has its own team. | Cada una recibe menos carga y tiene su propio equipo.
! Dividing tables that are always joined together. | Dividir tablas que siempre se consultan juntas.
? What becomes harder? | ¿Qué se vuelve más difícil?
+ A join between both | Un join entre ambas
- A backup of one | Un respaldo de una
- An index | Un índice
= You combine in the application, or copy the data you need. | Combinas en la aplicación o copias los datos que necesitas.

# SQL Tuning
Making queries read less: measure, view the plan, add the correct index, and measure again. | Lograr que las consultas lean menos: medir, ver el plan, añadir el índice correcto y volver a medir.
Often the cheapest improvement of the whole system. | A menudo es la mejora más barata de todo el sistema.
>sql
-- cannot use an index on created_at
WHERE date(created_at) = '2026-12-23'
-- can use it
WHERE created_at >= '2026-12-23' AND created_at < '2026-12-24'
<
! An index for each column. Each one makes writes slower. | Un índice por columna. Cada uno hace más lentas las escrituras.
? Which query deserves attention first? | ¿Qué consulta merece atención primero?
+ The one with the greatest total time | La de mayor tiempo total
- The longest text | La de texto más largo
- The newest one | La más nueva
= 5 ms executed a million times weighs more than 2 s once. | 5 ms ejecutados un millón de veces pesan más que 2 s una vez.

# Key-Value Store
A giant dictionary: you give a key and receive its value. | Un diccionario gigante: das una clave y recibes su valor.
Very fast for sessions, carts and cache. | Muy rápido para sesiones, carritos y caché.
! Needing to search by the content of the value. | Necesitar buscar por el contenido del valor.
? What should the key contain? | ¿Qué debe contener la clave?
+ All you will know when reading | Todo lo que sabrás al leer
- A random text | Un texto aleatorio
- The value | El valor
= For example cart:7, because you will know the user. | Por ejemplo cart:7, porque conocerás al usuario.

# Document Store
Keeps complete objects, usually JSON, and lets you search by their fields. | Guarda objetos completos, normalmente JSON, y permite buscar por sus campos.
Fits when each object has its own shape and is read whole. | Encaja cuando cada objeto tiene su forma y se lee entero.
! Copying the name of the author into a million documents and then having to change it. | Copiar el nombre del autor en un millón de documentos y luego tener que cambiarlo.
? What does it add over key-value? | ¿Qué añade frente a clave-valor?
+ Queries and indexes on inner fields | Consultas e índices por campos internos
- Memory | Memoria
- Tables | Tablas
= The database understands the structure of the value. | La base entiende la estructura del valor.

# Wide Column Store
Rows grouped by a partition key and ordered inside it, with columns that may vary. | Filas agrupadas por una clave de partición y ordenadas dentro, con columnas que pueden variar.
For “the last 50 messages of this chat” with enormous volume. | Para «los últimos 50 mensajes de este chat» con volumen enorme.
! Confusing it with a columnar database for analysis. | Confundirla con una base columnar para análisis.
? For messages of a chat, which partition key? | Para los mensajes de un chat, ¿qué clave de partición?
+ The chat id | El id del chat
- The text | El texto
- The current year | El año actual
= They stay together, ordered by time, and are read in one go. | Quedan juntos, ordenados por tiempo, y se leen de una vez.

# Graph Databases
They store nodes and relations, and follow a relation without searching the full table. | Guardan nodos y relaciones, y siguen una relación sin buscar en toda la tabla.
For networks of people, fraud and dependencies. | Para redes de personas, fraude y dependencias.
! Using one because “our data has relations”. Those of SQL usually suffice. | Usarla porque «nuestros datos tienen relaciones». Las de SQL suelen bastar.
? Which question calls for a graph? | ¿Qué pregunta pide un grafo?
+ Is there a path between these two accounts? | ¿Hay un camino entre estas dos cuentas?
- How much was sold today? | ¿Cuánto se vendió hoy?
- What is the email of user 7? | ¿Cuál es el correo del usuario 7?
= The number of steps is unknown beforehand. | No se sabe de antemano cuántos pasos hay.

# Write-through
Each write goes to the cache and to the database before answering. | Cada escritura va a la caché y a la base antes de responder.
The cache is ready for the next read. | La caché queda lista para la siguiente lectura.
! Filling it with data nobody reads. | Llenarla con datos que nadie lee.
? What does it cost? | ¿Qué cuesta?
+ Slower writes | Escrituras más lentas
- Old reads | Lecturas viejas
- Losing data on restart | Perder datos al reiniciar
= You wait for two destinations. | Esperas a dos destinos.

# Write-behind
You write to the cache and answer. The database receives it later, in groups. | Escribes en la caché y respondes. La base lo recibe después, en grupos.
Absorbs bursts of writes, such as counters. | Absorbe ráfagas de escrituras, como contadores.
>kt
val pending = mutableMapOf<String, Int>(); var writes = 0
repeat(1000) { pending.merge("views", 1, Int::plus) }
pending.forEach { _ -> writes++ }
println("${pending["views"]} views, $writes write") // 1000 views, 1 write
<
! Using it for payments. If the cache falls, what is pending is lost. | Usarla en pagos. Si cae la caché, se pierde lo pendiente.
? Where does it fit? | ¿Dónde encaja?
+ Counting views | Contar vistas
- Transfers | Transferencias
- Contracts | Contratos
= Losing a few seconds of views is acceptable. | Perder unos segundos de vistas es aceptable.

# Refresh Ahead
Renewing a popular value before it expires. | Renovar un valor popular antes de que caduque.
Nobody pays for the slow read. | Nadie paga la lectura lenta.
! Renewing what is no longer used. | Renovar lo que ya no se usa.
? When does it work best? | ¿Cuándo funciona mejor?
+ When you can predict what will be read | Cuando puedes predecir qué se leerá
- With random reads | Con lecturas aleatorias
- Without a cache | Sin caché
= The home page is an ideal example. | La portada es un ejemplo ideal.

# Client Caching
The browser or app keeps answers and does not ask again. | El navegador o la app guarda respuestas y no vuelve a pedir.
It costs you nothing and works even without a network. | No te cuesta nada y funciona incluso sin red.
! You cannot delete what is already on millions of devices. Change the file name. | No puedes borrar lo que ya está en millones de dispositivos. Cambia el nombre del archivo.
? How do you publish a new app.js cached for a year? | ¿Cómo publicas un app.js nuevo que estaba en caché un año?
+ With another name, such as app.7c1.js | Con otro nombre, como app.7c1.js
- Asking users to clear it | Pidiendo a los usuarios que la limpien
- Waiting a year | Esperando un año
= A different URL is a different entry. | Una URL distinta es otra entrada.

# CDN Caching
Copies at the edge of the network, shared by all visitors of a region. | Copias en el borde de la red, compartidas por todos los visitantes de una región.
Files and public pages do not reach your server. | Archivos y páginas públicas no llegan a tu servidor.
! Including useless parameters in the key. ?utm=1 and ?utm=2 are stored twice. | Incluir parámetros inútiles en la clave. ?utm=1 y ?utm=2 se guardan dos veces.
? Which answer must not be there? | ¿Qué respuesta no debe estar ahí?
+ My account with my data | Mi cuenta con mis datos
- The logo | El logotipo
- An article | Un artículo
= Another person could receive it. | Otra persona podría recibirla.

# Web Server Caching
The proxy, such as Nginx or Varnish, keeps answers from the application. | El proxy, como Nginx o Varnish, guarda respuestas de la aplicación.
One second of cache turns 1,000 requests into one. | Un segundo de caché convierte 1000 peticiones en una.
! Caching answers that set a cookie. You would share a session. | Guardar respuestas que fijan una cookie. Compartirías una sesión.
? A public list receives 1,000 requests per second. With 1 second of cache, how many arrive? | Una lista pública recibe 1000 peticiones por segundo. Con 1 segundo de caché, ¿cuántas llegan?
+ About one per second | Cerca de una por segundo
- 1,000 | 1000
- None ever | Ninguna nunca
= The rest read the copy. | El resto lee la copia.

# Database Caching
The database keeps recent pages and plans in memory. | La base conserva en memoria páginas recientes y planes.
If the data in use fits in memory, reads hardly touch the disk. | Si los datos en uso caben en memoria, las lecturas casi no tocan el disco.
! Measuring a query twice and believing the second. It was already in memory. | Medir una consulta dos veces y creer la segunda. Ya estaba en memoria.
? How do you help this cache? | ¿Cómo ayudas a esta caché?
+ By reading fewer pages with good indexes | Leyendo menos páginas con buenos índices
- With SELECT * | Con SELECT *
- By restarting each night | Reiniciando cada noche
= Less useless data leaves room for the useful. | Menos datos inútiles dejan sitio a los útiles.

# Application Caching
The program keeps results in its memory or in Redis. | El programa guarda resultados en su memoria o en Redis.
You choose exactly what, how long and when to delete it. | Eliges exactamente qué, cuánto tiempo y cuándo borrarlo.
! A map that only grows. It is a memory leak. | Un mapa que solo crece. Es una fuga de memoria.
? With four copies and a cache in each one’s memory, what can happen? | Con cuatro copias y una caché en la memoria de cada una, ¿qué puede pasar?
+ They answer different values | Responden valores distintos
- They synchronise themselves | Se sincronizan solas
- Nothing | Nada
= Each expires at another moment. A shared cache avoids it. | Cada una caduca en otro momento. Una caché compartida lo evita.

# Asynchronism
Separating the request from the work: you accept now and do it later. | Separar la petición del trabajo: aceptas ahora y lo haces después.
The user does not wait for an email or a video. | El usuario no espera por un correo o un vídeo.
! Saying “done” when it is only queued. | Decir «hecho» cuando solo está en cola.
? Which work should stay synchronous? | ¿Qué trabajo debe seguir siendo síncrono?
+ Checking that the password is correct | Comprobar que la contraseña es correcta
- Sending the welcome email | Enviar el correo de bienvenida
- Creating thumbnails | Crear miniaturas
= The user needs that answer to continue. | El usuario necesita esa respuesta para seguir.

# Task Queues
Queues of jobs for workers, with retries, delays and priorities. | Colas de trabajos para procesos trabajadores, con reintentos, retrasos y prioridades.
You add workers when the queue grows. | Añades trabajadores cuando crece la cola.
! Putting a 20 MB file in the message. Put its address. | Poner un archivo de 20 MB en el mensaje. Pon su dirección.
? Which measure tells you that workers are missing? | ¿Qué medida te dice que faltan trabajadores?
+ The age of the oldest job grows | Crece la edad del trabajo más viejo
- The queue is empty | La cola está vacía
- The CPU is at 5% | La CPU está al 5%
= Work enters faster than it leaves. | El trabajo entra más rápido de lo que sale.

# Idempotent Operations
Doing them twice leaves the same result as doing them once. | Hacerlas dos veces deja el mismo resultado que hacerlas una.
The network makes you repeat, so a retry must not charge twice. | La red te obliga a repetir; un reintento no debe cobrar dos veces.
>kt
val done = mutableMapOf<String, String>(); var charges = 0
fun pay(key: String) = done.getOrPut(key) { charges++; "receipt $charges" }
println(pay("k1") + ", " + pay("k1")) // receipt 1, receipt 1
println(charges) // 1
<
! Creating a new key on each attempt. | Crear una clave nueva en cada intento.
? Which one is already idempotent? | ¿Cuál ya es idempotente?
+ status = 'paid'
- balance = balance - 10
- INSERT without a key | INSERT sin clave
= Assigning a fixed value twice gives the same. Subtracting twice does not. | Asignar un valor fijo dos veces da igual. Restar dos veces no.

# Communication
How the parts talk: direct call or message, text or binary, one-to-one or to many. | Cómo hablan las partes: llamada directa o mensaje, texto o binario, uno a uno o a muchos.
Each direct call adds its latency and its probability of failing. | Cada llamada directa suma su latencia y su probabilidad de fallar.
! No time limit. One slow service stops all those that wait. | Sin límite de tiempo. Un servicio lento detiene a todos los que esperan.
? The sender does not need an answer. What suits it? | Quien envía no necesita respuesta. ¿Qué conviene?
+ A message | Un mensaje
- A blocking call | Una llamada bloqueante
- A shared table for all | Una tabla compartida por todos
= The receiver can even be down for a moment. | El receptor puede incluso estar caído un momento.

# TCP
A connection that delivers bytes in order and resends those lost. | Una conexión que entrega bytes en orden y reenvía los perdidos.
HTTP/1.1, HTTP/2 and databases travel on it. | HTTP/1.1, HTTP/2 y las bases de datos viajan sobre él.
! Thinking that one send is one receive. TCP is a stream without message borders. | Creer que un envío es una recepción. TCP es un flujo sin límites entre mensajes.
? Why does it help to reuse connections? | ¿Por qué ayuda reutilizar conexiones?
+ It avoids repeating the handshake | Evita repetir el saludo inicial
- It uses more ports | Usa más puertos
- It removes encryption | Quita el cifrado
= Opening costs one round trip, and TLS adds another. | Abrir cuesta un viaje de ida y vuelta, y TLS añade otro.

# UDP
Independent packets without connection, order or guarantee of arrival. | Paquetes independientes sin conexión, orden ni garantía de llegada.
For DNS, voice, games, and as the base of QUIC and HTTP/3. | Para DNS, voz, juegos y como base de QUIC y HTTP/3.
! Using it and then rebuilding TCP badly on top. | Usarlo y luego reconstruir mal TCP encima.
? Why does voice prefer UDP? | ¿Por qué la voz prefiere UDP?
+ An old packet is no longer useful | Un paquete viejo ya no sirve
- It is encrypted | Va cifrado
- It always arrives | Siempre llega
= Waiting for a resend would stop the conversation. | Esperar un reenvío detendría la conversación.

# RPC
Calling a function of another machine as if it were local. gRPC is an example. | Llamar a una función de otra máquina como si fuera local. gRPC es un ejemplo.
Comfortable between internal services with a shared contract. | Cómodo entre servicios internos con un contrato compartido.
! Forgetting that there is a network: it can be slow, fail, or execute without you knowing. | Olvidar que hay una red: puede ir lenta, fallar o ejecutarse sin que lo sepas.
? The call ended by timeout. Was it executed? | La llamada terminó por timeout. ¿Se ejecutó?
+ You cannot know | No puedes saberlo
- Yes, always | Sí, siempre
- No, never | No, nunca
= Perhaps only the answer was lost. Repeat only if it is idempotent. | Quizá solo se perdió la respuesta. Repite solo si es idempotente.

# Performance Antipatterns
Common solutions that work with little load and fail with much. | Soluciones comunes que funcionan con poca carga y fallan con mucha.
Knowing their names speeds up the diagnosis. | Conocer sus nombres acelera el diagnóstico.
! Correcting by intuition without measuring first. | Corregir por intuición sin medir antes.
? When do they usually appear? | ¿Cuándo suelen aparecer?
+ When real load arrives | Cuando llega la carga real
- When compiling | Al compilar
- When naming the project | Al nombrar el proyecto
= That is why you test with realistic data and users. | Por eso se prueba con datos y usuarios realistas.

# Busy Database
The database does work that belongs elsewhere: formats, builds text, runs long procedures. | La base hace trabajo que no le toca: da formato, arma textos, ejecuta procedimientos largos.
It is the hardest part to scale. Do not spend it on that. | Es la parte más difícil de escalar. No la gastes en eso.
! Going to the other extreme: bringing a million rows to add them in the application. | Ir al otro extremo: traer un millón de filas para sumarlas en la aplicación.
? Where is a total of a million rows best calculated? | ¿Dónde conviene calcular el total de un millón de filas?
+ In the database, with SUM | En la base, con SUM
- In the browser | En el navegador
- In the application, row by row | En la aplicación, fila por fila
= Filtering and adding is its job. Formatting is not. | Filtrar y sumar es su trabajo. Dar formato no.

# Busy Frontend
Heavy work in the thread that attends users. All the rest waits. | Trabajo pesado en el hilo que atiende usuarios. Todo lo demás espera.
Move it to the background so that the interface keeps responding. | Muévelo a segundo plano para que la interfaz siga respondiendo.
! Creating a thread per task without a limit. The CPU is still the same. | Crear un hilo por tarea sin límite. La CPU sigue siendo la misma.
? The service creates PDFs while it attends requests and becomes slow. What do you do? | El servicio crea PDF mientras atiende peticiones y se vuelve lento. ¿Qué haces?
+ Send them to a queue with separate workers | Enviarlos a una cola con trabajadores aparte
- Make larger PDFs | Hacer PDF más grandes
- Remove the logs | Quitar los logs
= The requests no longer compete with the PDFs. | Las peticiones ya no compiten con los PDF.

# Chatty I/O
Many small requests where one larger one would do. | Muchas peticiones pequeñas donde bastaría una mayor.
Each trip has a fixed cost, however small the data. | Cada viaje tiene un coste fijo, por pequeño que sea el dato.
>kt
val tripMs = 20
println("one by one: ${50 * tripMs} ms, together: $tripMs ms") // one by one: 1000 ms, together: 20 ms
<
! Joining everything in one giant answer. That is the opposite antipattern. | Juntarlo todo en una respuesta gigante. Es el antipatrón contrario.
? A mobile screen makes 12 calls. What helps? | Una pantalla móvil hace 12 llamadas. ¿Qué ayuda?
+ One endpoint that returns what that screen needs | Un endpoint que devuelva lo que esa pantalla necesita
- A 13th call | Una llamada 13
- More colours | Más colores
= On a mobile network each trip can cost 100 ms. | En una red móvil cada viaje puede costar 100 ms.

# Improper Instantiation
Creating again and again something made to be shared, such as an HTTP client or a pool. | Crear una y otra vez algo hecho para compartirse, como un cliente HTTP o un pool.
Each creation opens connections and threads. | Cada creación abre conexiones e hilos.
! Sharing something that is not safe between threads, such as SimpleDateFormat. | Compartir algo que no es seguro entre hilos, como SimpleDateFormat.
? How many HttpClient objects does a normal service need? | ¿Cuántos HttpClient necesita un servicio normal?
+ One, reused | Uno, reutilizado
- One per request | Uno por petición
- One per user | Uno por usuario
= It is safe between threads and keeps its connections open. | Es seguro entre hilos y mantiene abiertas sus conexiones.

# Monolithic Persistence
Putting everything in the same store: orders, logs, sessions and files. | Meterlo todo en el mismo almacén: pedidos, logs, sesiones y archivos.
The noisy data harms the important data. | Los datos ruidosos perjudican a los importantes.
! Separating too early into six databases. | Separar demasiado pronto en seis bases.
? What do you take out first? | ¿Qué sacas primero?
+ Logs and large files | Logs y archivos grandes
- Orders | Los pedidos
- Users | Los usuarios
= They occupy much and do not need transactions. | Ocupan mucho y no necesitan transacciones.

# No Caching
Calculating or requesting the same thing again for each user although it hardly changes. | Calcular o pedir lo mismo para cada usuario aunque casi no cambie.
You pay many times for one answer. | Pagas muchas veces por una respuesta.
! Adding a cache without deciding when it is invalidated. | Añadir una caché sin decidir cuándo se invalida.
? Which data is a good candidate? | ¿Qué dato es buen candidato?
+ The list of countries | La lista de países
- The balance before paying | El saldo antes de pagar
- A one-time code | Un código de un solo uso
= Read a lot, changes little, and an old value does no harm. | Se lee mucho, cambia poco y un valor viejo no daña.

# Noisy Neighbor
One customer uses so many shared resources that the others suffer. | Un cliente usa tantos recursos compartidos que los demás sufren.
Common in products where many companies share a system. | Común en productos donde muchas empresas comparten sistema.
! Averaging. The total looks well while one customer blocks another. | Promediar. El total se ve bien mientras un cliente bloquea a otro.
? How do you contain it? | ¿Cómo lo contienes?
+ Limits per customer | Límites por cliente
- A message on the page | Un mensaje en la página
- Renaming the service | Renombrar el servicio
= Quotas, separate queues and metrics by customer. | Cuotas, colas separadas y métricas por cliente.

# Retry Storm
All clients retry at once and finish off a service that was recovering. | Todos los clientes reintentan a la vez y rematan a un servicio que se recuperaba.
Waiting longer each time, with randomness, avoids it. | Esperar más cada vez, con azar, lo evita.
! Retrying in each layer. The attempts multiply. | Reintentar en cada capa. Los intentos se multiplican.
? Three layers make 3 attempts each. How many arrive at the last one? | Tres capas hacen 3 intentos cada una. ¿Cuántos llegan al final?
+ 27
- 9
- 3
= 3 × 3 × 3. Decide one layer that retries. | 3 × 3 × 3. Decide una sola capa que reintente.

# Synchronous I/O
The thread stays still while it waits for disk or network. | El hilo se queda quieto mientras espera al disco o la red.
With few threads, some slow calls stop the service. | Con pocos hilos, unas llamadas lentas detienen el servicio.
! Blocking inside asynchronous code. You stop the event loop. | Bloquear dentro de código asíncrono. Detienes el event loop.
? 200 threads and each request waits 2 s. What is the maximum per second? | 200 hilos y cada petición espera 2 s. ¿Cuál es el máximo por segundo?
+ 100
- 400
- 200
= 200 divided by 2. Virtual threads or coroutines raise that limit. | 200 entre 2. Los hilos virtuales o corrutinas suben ese límite.

# Health Monitoring
Knowing whether each part is healthy, degraded or down now. | Saber si cada parte está sana, degradada o caída ahora.
The platform uses it to restart or withdraw copies. | La plataforma lo usa para reiniciar o retirar copias.
! A liveness check that depends on the database. If it falls, all copies restart. | Un chequeo de vida que depende de la base. Si cae, se reinician todas las copias.
? What does readiness mean? | ¿Qué significa readiness?
+ It can receive traffic now | Puede recibir tráfico ahora
- The process exists | El proceso existe
- The code is reviewed | El código está revisado
= A copy may be alive and still be loading. | Una copia puede estar viva y aún cargando.

# Availability Monitoring
Measuring what part of the time, or of the requests, the service answered well. | Medir qué parte del tiempo, o de las peticiones, el servicio respondió bien.
It is compared with a promise, the SLO. | Se compara con una promesa, el SLO.
! Measuring only from inside. DNS or the certificate can fail and you will not know. | Medir solo desde dentro. Pueden fallar DNS o el certificado sin que lo sepas.
? The objective is 99.9% of a million requests. How many may fail? | El objetivo es 99,9% de un millón de peticiones. ¿Cuántas pueden fallar?
+ 1,000 | 1000
- 10
- 100,000 | 100 000
= That is the error budget. Once spent, you slow down risky changes. | Ese es el presupuesto de error. Agotado, frenas cambios arriesgados.

# Performance Monitoring
Following times, volume and resources to see degradation before users complain. | Seguir tiempos, volumen y recursos para ver la degradación antes de las quejas.
Compare with last week, not only with a fixed limit. | Compara con la semana pasada, no solo con un límite fijo.
! Averages that hide the slowest 1%. | Promedios que esconden al 1% más lento.
? p99 is 3 seconds. What does it mean? | El p99 es 3 segundos. ¿Qué significa?
+ One in 100 requests takes 3 seconds or more | Una de cada 100 peticiones tarda 3 segundos o más
- 99% take 3 seconds | El 99% tarda 3 segundos
- The average is 3 | El promedio es 3
= With 100 requests per page, almost everyone meets one. | Con 100 peticiones por página, casi todos encuentran una.

# Security Monitoring
Recording and watching accesses, permission changes and unusual behaviour. | Registrar y vigilar accesos, cambios de permisos y comportamientos raros.
Without a record you will not know what was taken. | Sin registro no sabrás qué se llevaron.
! Logs that the attacker can delete. Send them to another place. | Logs que el atacante puede borrar. Envíalos a otro lugar.
? What deserves an alert? | ¿Qué merece una alerta?
+ 500 failed sign-ins followed by a success | 500 accesos fallidos seguidos de uno correcto
- A normal sign-in | Un acceso normal
- A visit to the home page | Una visita a la portada
= It suggests a guessed password. | Sugiere una contraseña adivinada.

# Usage Monitoring
Measuring what is used, how much and by whom. | Medir qué se usa, cuánto y quién.
It guides limits, prices and which function to retire. | Orienta límites, precios y qué función retirar.
! Keeping personal data that you do not need. | Guardar datos personales que no necesitas.
? You want to remove an old endpoint. What do you look at? | Quieres eliminar un endpoint viejo. ¿Qué miras?
+ Who still calls it | Quién lo llama aún
- Its number of lines | Su número de líneas
- Its age | Su edad
= You warn those clients before removing it. | Avisas a esos clientes antes de quitarlo.

# Visualization & Alerts
Dashboards to understand and alerts to act. | Paneles para entender y alertas para actuar.
A good dashboard answers in ten seconds: are users well? | Un buen panel responde en diez segundos: ¿están bien los usuarios?
! 60 graphs without order. | 60 gráficos sin orden.
? What must an alert include? | ¿Qué debe incluir una alerta?
+ What is affected and what to do first | Qué está afectado y qué hacer primero
- Only “ERROR” | Solo «ERROR»
- The full log | El log completo
= At three in the morning nobody wants to guess. | A las tres de la mañana nadie quiere adivinar.

# Cloud Design Patterns
Proven solutions for problems of distributed systems, with a name, a context and a cost. | Soluciones probadas para problemas de sistemas distribuidos, con nombre, contexto y coste.
Use them as vocabulary. | Úsalas como vocabulario.
! Applying ten at once. Each one adds parts that can fail. | Aplicar diez a la vez. Cada una añade piezas que pueden fallar.
? What do you read first about a pattern? | ¿Qué lees primero de un patrón?
+ When not to use it | Cuándo no usarlo
- Its logo | Su logotipo
- The year | El año
= It avoids solving a problem you do not have. | Evita resolver un problema que no tienes.

# Messaging
Patterns for parts that talk through queues and topics instead of calling each other. | Patrones para partes que hablan por colas y topics en vez de llamarse.
The sender and receiver can work at different speeds. | Emisor y receptor pueden trabajar a velocidades distintas.
! Not planning for duplicates, disorder and invalid messages. | No prever duplicados, desorden y mensajes inválidos.
? You save an order and publish its event. Between both, the process dies. What fixes it? | Guardas un pedido y publicas su evento. Entre ambos muere el proceso. ¿Qué lo arregla?
+ An outbox table in the same transaction | Una tabla outbox en la misma transacción
- Publishing twice | Publicar dos veces
- A longer sleep | Una pausa más larga
= Another process reads the outbox and publishes until it succeeds. | Otro proceso lee la outbox y publica hasta lograrlo.

# Sequential Convoy
Related messages are processed in order, and different groups in parallel. | Los mensajes relacionados se procesan en orden y los grupos distintos en paralelo.
The events of an order keep their order without stopping the others. | Los eventos de un pedido mantienen su orden sin frenar a los demás.
! One global order for all. You lose parallelism. | Un orden global para todos. Pierdes el paralelismo.
? What defines the group? | ¿Qué define el grupo?
+ An id such as that of the order | Un id como el del pedido
- The hour | La hora
- The size | El tamaño
= Only the messages of the same order need order. | Solo los mensajes del mismo pedido necesitan orden.

# Scheduling Agent Supervisor
One part plans the steps, agents carry them out and a supervisor reviews what was left halfway. | Una parte planifica los pasos, unos agentes los ejecutan y un supervisor revisa lo que quedó a medias.
For long processes over services that fail. | Para procesos largos sobre servicios que fallan.
! State only in memory. After a restart nobody knows where it was. | Estado solo en memoria. Tras reiniciar nadie sabe por dónde iba.
? What does the supervisor do with a step that exceeded its time? | ¿Qué hace el supervisor con un paso que excedió su tiempo?
+ Retry it or undo what was done | Reintentarlo o deshacer lo hecho
- Ignore it | Ignorarlo
- Delete the history | Borrar el historial
= The recorded state lets it decide. | El estado registrado le permite decidir.

# Queue-Based Load Leveling
A queue between those who ask and those who work. Peaks wait, and the worker keeps its pace. | Una cola entre quien pide y quien trabaja. Los picos esperan y el trabajador mantiene su ritmo.
You size for the average, not for the peak. | Dimensionas para el promedio, no para el pico.
>kt
val arrivals = listOf(10, 0, 0, 2); val capacity = 4; var queue = 0
println(arrivals.map { queue = maxOf(0, queue + it - capacity); queue }) // [6, 2, 0, 0]
<
! Using it when the user needs the answer now. | Usarla cuando el usuario necesita la respuesta ya.
? The average arrival exceeds the capacity. What happens to the queue? | La llegada media supera la capacidad. ¿Qué pasa con la cola?
+ It grows without end | Crece sin fin
- It empties | Se vacía
- It stabilises | Se estabiliza
= A queue absorbs peaks, not a permanent lack. | Una cola absorbe picos, no una falta permanente.

# Publisher/Subscriber
One publishes an event, and each interested system receives its own copy. | Uno publica un evento y cada sistema interesado recibe su copia.
You add a new reader without touching the publisher. | Añades un lector nuevo sin tocar a quien publica.
! Changing the form of the event without a version. You break readers you do not know. | Cambiar la forma del evento sin versión. Rompes lectores que no conoces.
? Email and inventory must both react to a purchase. How? | Correo e inventario deben reaccionar a una compra. ¿Cómo?
+ Each with its own subscription | Cada uno con su suscripción
- Both on the same queue | Ambos en la misma cola
- Taking turns | Por turnos
= On one queue each message would go to only one of them. | En una sola cola cada mensaje iría solo a uno.

# Priority Queue
Urgent messages are attended first. | Los mensajes urgentes se atienden primero.
A password reset should not wait behind a newsletter. | Un cambio de contraseña no debe esperar tras un boletín.
>java
var q = new PriorityQueue<String>(Comparator.comparing((String s) -> s.charAt(0)));
q.add("2 newsletter"); q.add("1 password reset");
System.out.println(q.poll()); // 1 password reset
<
! The least urgent never leaves. Reserve some capacity for it. | Lo menos urgente nunca sale. Resérvale algo de capacidad.
? A simple way with a broker without priorities? | ¿Una forma simple con un broker sin prioridades?
+ Separate queues with their own workers | Colas separadas con sus trabajadores
- Send urgent messages twice | Enviar dos veces los urgentes
- Write URGENT in the text | Escribir URGENTE en el texto
= Each queue receives the capacity you decide. | Cada cola recibe la capacidad que decidas.

# Pipes and Filters
A long process divided into independent steps, each with an input and an output. | Un proceso largo dividido en pasos independientes, cada uno con entrada y salida.
You can test, reorder and scale each step. | Puedes probar, reordenar y escalar cada paso.
>kt
val trim = { s: String -> s.trim() }; val lower = { s: String -> s.lowercase() }
val steps = listOf(trim, lower)
println(steps.fold("  ANA@X.COM ") { text, step -> step(text) }) // ana@x.com
<
! Steps that share hidden state. They are no longer independent. | Pasos que comparten estado oculto. Dejan de ser independientes.
? The step that reads images takes 10 times longer. What do you do? | El paso que lee imágenes tarda 10 veces más. ¿Qué haces?
+ Run more copies of that step | Correr más copias de ese paso
- Duplicate the whole process | Duplicar todo el proceso
- Remove it | Quitarlo
= You add capacity only where it is missing. | Añades capacidad solo donde falta.

# Competing Consumers
Several workers take from the same queue, and each message goes to one of them. | Varios trabajadores toman de la misma cola y cada mensaje va a uno.
More workers, more work per second, and one can fall. | Más trabajadores, más trabajo por segundo, y uno puede caer.
! Depending on order. Two finish in whatever order they like. | Depender del orden. Dos terminan en cualquier orden.
? A worker dies in the middle of a message. What should happen? | Un trabajador muere a mitad de un mensaje. ¿Qué debe pasar?
+ It returns to the queue for another | Vuelve a la cola para otro
- It is lost | Se pierde
- All stop | Todos paran
= Because it had not confirmed yet, the broker delivers it again. | Como aún no había confirmado, el broker lo entrega de nuevo.

# Choreography
Each service reacts to events and publishes its own, without a director. | Cada servicio reacciona a eventos y publica los suyos, sin director.
Few couplings when there are few steps. | Poco acoplamiento cuando hay pocos pasos.
! Eight services in which nobody can explain the full process. | Ocho servicios en los que nadie sabe explicar el proceso completo.
? What is the alternative with a director called? | ¿Cómo se llama la alternativa con director?
+ Orchestration | Orquestación
- Replication | Replicación
- Compilation | Compilación
= One service knows the steps and gives the orders. | Un servicio conoce los pasos y da las órdenes.

# Claim Check
Large content is stored apart, and the message carries only its reference. | El contenido grande se guarda aparte y el mensaje lleva solo su referencia.
Brokers work better with small messages. | Los brokers trabajan mejor con mensajes pequeños.
! Deleting the content before the last consumer reads it. | Borrar el contenido antes de que lo lea el último consumidor.
? What goes in the message for a 200 MB video? | ¿Qué va en el mensaje para un vídeo de 200 MB?
+ Its address in the storage | Su dirección en el almacenamiento
- The video | El vídeo
- The video in Base64 | El vídeo en Base64
= Like a cloakroom: you carry the ticket, not the coat. | Como un guardarropa: llevas el ticket, no el abrigo.

# Async Request Reply
The API accepts with 202, works in the background, and the client asks for the state at an address. | La API acepta con 202, trabaja en segundo plano y el cliente consulta el estado en una dirección.
For work longer than an HTTP connection should last. | Para trabajo más largo de lo que debe durar una conexión HTTP.
! Telling nothing about how often to ask. Send Retry-After. | No decir cada cuánto preguntar. Envía Retry-After.
? The work finished. What can the status address do? | El trabajo terminó. ¿Qué puede hacer la dirección de estado?
+ Give the result or redirect to it | Dar el resultado o redirigir a él
- Start again | Empezar de nuevo
- Return 202 for ever | Devolver 202 para siempre
= The client knows that it can stop asking. | El cliente sabe que puede dejar de preguntar.

# Data Management
Patterns about where data lives, who may change it, and how copies are kept in agreement. | Patrones sobre dónde viven los datos, quién los cambia y cómo se mantienen de acuerdo las copias.
In distributed systems it is the most difficult part. | En sistemas distribuidos es la parte más difícil.
! Two services writing the same data. Nobody is responsible. | Dos servicios escribiendo el mismo dato. Nadie es responsable.
? Which rule avoids most conflicts? | ¿Qué regla evita la mayoría de conflictos?
+ Each datum has one owner that writes it | Cada dato tiene un dueño que lo escribe
- Everyone writes everything | Todos escriben todo
- No copies ever | Nunca hacer copias
= The others read or ask the owner to change it. | Los demás leen o piden el cambio al dueño.

# Valet Key
You give the client a temporary, limited link to upload or download directly from storage. | Das al cliente un enlace temporal y limitado para subir o bajar directo del almacenamiento.
Large files do not cross your server. | Los archivos grandes no cruzan tu servidor.
! A link that lasts a month and permits writing anywhere. | Un enlace que dura un mes y permite escribir en cualquier lugar.
? What should be limited? | ¿Qué debe limitarse?
+ Time, one file and one action | Tiempo, un archivo y una acción
- Only the colour | Solo el color
- Nothing | Nada
= If it leaks, it is of little use. | Si se filtra, sirve de poco.

# Static Content Hosting
Images, styles and scripts are served from storage or a CDN, not from the application. | Imágenes, estilos y scripts se sirven desde almacenamiento o CDN, no desde la aplicación.
Cheaper, faster, and it leaves the server for what is dynamic. | Más barato, más rápido, y deja al servidor lo dinámico.
! A public bucket that also holds private files. | Un bucket público que también guarda archivos privados.
? Which file fits here? | ¿Qué archivo encaja aquí?
+ logo.svg
- The invoice of a customer | La factura de un cliente
- The balance | El saldo
= It is equal for all and does not need permission. | Es igual para todos y no necesita permiso.

# Materialized View
A prepared result saved as a table, so that it is not calculated on each read. | Un resultado preparado y guardado como tabla, para no calcularlo en cada lectura.
For totals and panels that join a lot of data. | Para totales y paneles que unen muchos datos.
>sql
CREATE MATERIALIZED VIEW sales_by_day AS
SELECT date(created_at) AS day, sum(total_cents) AS cents FROM orders GROUP BY 1;
REFRESH MATERIALIZED VIEW sales_by_day;
<
! Forgetting to refresh it and showing old figures as new. | Olvidar refrescarla y mostrar cifras viejas como nuevas.
? How does it differ from a normal view? | ¿En qué difiere de una vista normal?
+ It stores the result | Guarda el resultado
- It has another name only | Solo tiene otro nombre
- It accepts no filters | No acepta filtros
= A normal view repeats the query each time. | Una vista normal repite la consulta cada vez.

# Index Table
A table that you maintain to find by another field when the database only searches by its key. | Una tabla que mantienes para buscar por otro campo cuando la base solo busca por su clave.
For example email → id in a key-value store. | Por ejemplo correo → id en un almacén clave-valor.
>java
var users = Map.of(7, "ana@x.com", 8, "leo@x.com");
var byEmail = new HashMap<String, Integer>();
users.forEach((id, email) -> byEmail.put(email, id));
System.out.println(byEmail.get("leo@x.com")); // 8
<
! Updating the datum and not the index table. | Actualizar el dato y no la tabla índice.
? In PostgreSQL, what do you use instead? | En PostgreSQL, ¿qué usas en su lugar?
+ CREATE INDEX
- Another database | Otra base
- A text file | Un archivo de texto
= The database maintains it for you. | La base lo mantiene por ti.

# Event Sourcing
You save each change as an event. The current state is obtained by adding them up. | Guardas cada cambio como evento. El estado actual se obtiene sumándolos.
Complete history: you know why the balance is 70. | Historia completa: sabes por qué el saldo es 70.
>kt
val events = listOf(100, -50, 20)
println(events.sum()) // 70
println(events.runningFold(0, Int::plus)) // [0, 100, 50, 70]
<
! Using it for everything. Old events must be understood for ever. | Usarlo para todo. Los eventos viejos deben entenderse para siempre.
? There are millions of events. How do you read the state quickly? | Hay millones de eventos. ¿Cómo lees rápido el estado?
+ From a snapshot plus the later events | De una foto más los eventos posteriores
- Deleting events | Borrando eventos
- Reading everything each time | Leyendo todo cada vez
= The snapshot is a saved intermediate point. | La foto es un punto intermedio guardado.

# CQRS
Separating the model that writes from the one that reads. | Separar el modelo que escribe del que lee.
Each one takes the form that suits it and scales alone. | Cada uno toma la forma que le conviene y escala solo.
! Applying it to a simple form with two tables. | Aplicarlo a un formulario simple con dos tablas.
? The read model updates later. What must you accept? | El modelo de lectura se actualiza después. ¿Qué debes aceptar?
+ Reads somewhat behind | Lecturas algo atrasadas
- Lost writes | Escrituras perdidas
- No tests | No tener pruebas
= It is eventual consistency between the two sides. | Es consistencia eventual entre los dos lados.

# Design & Implementation
Patterns about how components are organised, deployed and evolved. | Patrones sobre cómo se organizan, despliegan y evolucionan los componentes.
A coherent design reduces what a new person must learn. | Un diseño coherente reduce lo que alguien nuevo debe aprender.
! Each service with a different way of configuring, logging and deploying. | Cada servicio con otra forma de configurar, registrar y desplegar.
? What gives the most value to standardise first? | ¿Qué aporta más estandarizar primero?
+ Deployment, configuration and logs | Despliegue, configuración y logs
- Variable names | Nombres de variables
- The editor | El editor
= They are touched each day and in each incident. | Se tocan cada día y en cada incidente.

# Strangler Fig
Replacing an old system little by little: a front layer sends each function to the old or the new one. | Reemplazar un sistema viejo poco a poco: una capa delante envía cada función al viejo o al nuevo.
You deliver value each week and can go back. | Entregas valor cada semana y puedes volver atrás.
! Never switching off the old one. You maintain two for ever. | No apagar nunca el viejo. Mantienes dos para siempre.
? Which function do you move first? | ¿Qué función mueves primero?
+ A small one with little risk | Una pequeña y de poco riesgo
- The entire payment system | Todo el sistema de pagos
- All on the same day | Todas el mismo día
= You prove the path before moving what is critical. | Pruebas el camino antes de mover lo crítico.

# Sidecar
An auxiliary process that travels beside each copy of the service: proxy, logs, secrets. | Un proceso auxiliar que viaja junto a cada copia del servicio: proxy, logs, secretos.
You add abilities without changing the code, in any language. | Añades capacidades sin cambiar el código, en cualquier lenguaje.
! A 200 MB sidecar beside a 50 MB service. | Un sidecar de 200 MB junto a un servicio de 50 MB.
? In Kubernetes, where does it live? | En Kubernetes, ¿dónde vive?
+ In the same pod | En el mismo pod
- In another cluster | En otro clúster
- In the browser | En el navegador
= They share network and life with the service. | Comparten red y vida con el servicio.

# Ambassador
An auxiliary that manages outgoing calls: finds the destination, retries, encrypts and measures. | Un auxiliar que gestiona las llamadas salientes: halla el destino, reintenta, cifra y mide.
Useful with old applications that you cannot modify. | Útil con aplicaciones viejas que no puedes modificar.
! Retrying operations that are not idempotent. | Reintentar operaciones no idempotentes.
? What does the application call? | ¿A qué llama la aplicación?
+ localhost, and the ambassador does the rest | localhost, y el embajador hace el resto
- The remote server directly | Al servidor remoto directamente
- Nothing | A nada
= The complexity of the network remains outside. | La complejidad de la red queda fuera.

# Leader Election
Among several equal copies, one is chosen to do a task that must not be repeated. | Entre varias copias iguales se elige una para una tarea que no debe repetirse.
If it falls, another one takes over. | Si cae, otra toma el relevo.
! The old leader wakes after a pause and still thinks it leads. Number each mandate. | El líder viejo despierta tras una pausa y aún cree que manda. Numera cada mandato.
? Why are 3 or 5 nodes used and not 2? | ¿Por qué se usan 3 o 5 nodos y no 2?
+ A majority remains if one fails | Queda mayoría si uno falla
- It is cheaper | Es más barato
- By tradition | Por tradición
= With 2, losing one leaves 1 of 2, which is not a majority. | Con 2, perder uno deja 1 de 2, que no es mayoría.

# Gateway Routing
One entry address that sends each path to the correct service. | Una dirección de entrada que envía cada ruta al servicio correcto.
You can divide or move services without telling the clients. | Puedes dividir o mover servicios sin avisar a los clientes.
! Business rules in the gateway. | Reglas de negocio en el gateway.
? You divide the orders service in two. What does the client change? | Divides en dos el servicio de pedidos. ¿Qué cambia el cliente?
+ Nothing | Nada
- All its URLs | Todas sus URL
- Its password | Su contraseña
= The route points to the new destination. | La ruta apunta al nuevo destino.

# Gateway Offloading
Passing common tasks to the gateway: TLS, limits, compression, token checks. | Pasar tareas comunes al gateway: TLS, límites, compresión, revisión de tokens.
They are solved once and not in each service. | Se resuelven una vez y no en cada servicio.
! Leaving services without checking permissions because “the gateway already did”. | Dejar los servicios sin comprobar permisos porque «ya lo hizo el gateway».
? Which check still belongs to the service? | ¿Qué comprobación sigue siendo del servicio?
+ Whether this order belongs to this user | Si este pedido es de este usuario
- The certificate | El certificado
- The compression | La compresión
= Only the service knows its data. | Solo el servicio conoce sus datos.

# Gateway Aggregation
The gateway makes several internal calls and returns a single answer. | El gateway hace varias llamadas internas y devuelve una sola respuesta.
The phone makes one trip and not five. | El móvil hace un viaje y no cinco.
! Failing completely because a secondary part did not answer. | Fallar por completo porque una parte secundaria no respondió.
? Three independent calls last 50, 80 and 200 ms in parallel. How long is the whole? | Tres llamadas independientes duran 50, 80 y 200 ms en paralelo. ¿Cuánto dura el conjunto?
+ About 200 ms | Unos 200 ms
- 330 ms
- 50 ms
= In parallel, the slowest one decides. | En paralelo manda la más lenta.

# External Config Store
Configuration in a central place, outside the package of each application. | Configuración en un lugar central, fuera del paquete de cada aplicación.
You change a limit without redeploying, and all copies see the same. | Cambias un límite sin redesplegar y todas las copias ven lo mismo.
! Changing it without review or history. It can break as much as code. | Cambiarla sin revisión ni historia. Puede romper tanto como el código.
? The store does not answer at start-up. What is prudent? | El almacén no responde al arrancar. ¿Qué es prudente?
+ Use the last known good copy | Usar la última copia buena conocida
- Invent values | Inventar valores
- Start without limits | Arrancar sin límites
= It avoids that its failure stops everything. | Evita que su fallo lo detenga todo.

# Compute Resource Consolidation
Joining several small tasks on the same machine to use it better. | Juntar varias tareas pequeñas en la misma máquina para aprovecharla.
Ten machines at 5% cost more than one at 50%. | Diez máquinas al 5% cuestan más que una al 50%.
! Joining those whose peaks coincide. | Juntar las que tienen picos a la vez.
? What should not be mixed? | ¿Qué no conviene mezclar?
+ Something critical with something experimental | Algo crítico con algo experimental
- Two small jobs | Dos trabajos pequeños
- Two night tasks | Dos tareas nocturnas
= A failure of one would bring down the other. | El fallo de una derribaría a la otra.

# Backends for Frontend
A backend made for each type of client: one for the web, another for mobile. | Un backend hecho para cada tipo de cliente: uno para web, otro para móvil.
Each receives exactly what its screens need. | Cada uno recibe justo lo que necesitan sus pantallas.
! Copying the business rules in each one. | Copiar las reglas de negocio en cada uno.
? You have a single web client. Do you need it? | Tienes un único cliente web. ¿Lo necesitas?
+ Probably not | Probablemente no
- Yes, always | Sí, siempre
- Yes, three | Sí, tres
= The pattern solves clients with different needs. | El patrón resuelve clientes con necesidades distintas.

# Anti-Corruption Layer
A translator between your model and that of an external or old system. | Un traductor entre tu modelo y el de un sistema externo o viejo.
Its strange names and codes do not enter your code. | Sus nombres y códigos raros no entran en tu código.
>kt
enum class Status { ACTIVE, CLOSED }
fun fromLegacy(code: String) = when (code) { "01", "A" -> Status.ACTIVE; "99" -> Status.CLOSED; else -> error("unknown $code") }
fun main() { println(fromLegacy("A")) } // ACTIVE
<
! Turning an unknown code into a default value in silence. | Convertir en silencio un código desconocido en un valor por defecto.
? You change provider. What do you have to rewrite? | Cambias de proveedor. ¿Qué tienes que reescribir?
+ The layer | La capa
- All the system | Todo el sistema
- Nothing at all | Nada en absoluto
= The rest speaks only your language. | El resto solo habla tu idioma.

# Reliability Patterns
Ways to keep serving when something fails: retry, isolate, cut, undo and check. | Formas de seguir sirviendo cuando algo falla: reintentar, aislar, cortar, deshacer y comprobar.
In a distributed system something is always failing. | En un sistema distribuido siempre está fallando algo.
! Not practising the failure until the real day. | No practicar el fallo hasta el día real.
? Which protection comes before all others in a remote call? | ¿Qué protección va antes que las demás en una llamada remota?
+ A time limit | Un límite de tiempo
- A larger log | Un log más grande
- Another language | Otro lenguaje
= Without it, neither retry nor circuit breaker gets to act. | Sin él, ni el reintento ni el circuit breaker llegan a actuar.

# Deployment Stamps
Complete and equal copies of the system, each with a group of customers. | Copias completas e iguales del sistema, cada una con un grupo de clientes.
A failure affects only its group, and you grow by adding copies. | Un fallo afecta solo a su grupo y creces añadiendo copias.
! Changing one by hand. They stop being equal. | Cambiar una a mano. Dejan de ser iguales.
? How do you publish a risky version? | ¿Cómo publicas una versión arriesgada?
+ First on one stamp | Primero en una copia
- On all at once | En todas a la vez
- On none | En ninguna
= The damage stays limited to those customers. | El daño queda limitado a esos clientes.

# Geodes
The service lives in many regions, and any one can attend any user. | El servicio vive en muchas regiones y cualquiera puede atender a cualquier usuario.
Near to everybody, and a region can disappear. | Cerca de todos, y una región puede desaparecer.
! Forgetting laws that oblige data to stay in one country. | Olvidar leyes que obligan a dejar datos en un país.
? How does it differ from Deployment Stamps? | ¿En qué difiere de Deployment Stamps?
+ Any region serves any user | Cualquier región sirve a cualquier usuario
- It uses only one region | Usa una sola región
- It has no data | No tiene datos
= With stamps, each customer belongs to one copy. | Con stamps, cada cliente pertenece a una copia.

# Health Endpoint Monitoring
An address such as /health that an external monitor asks regularly. | Una dirección como /health que un monitor externo consulta con regularidad.
It checks from outside what a user would find. | Comprueba desde fuera lo que hallaría un usuario.
! Publishing versions, addresses and errors there for everyone. | Publicar ahí versiones, direcciones y errores para todos.
? /health always returns 200, whatever happens. What is it worth? | /health siempre devuelve 200, pase lo que pase. ¿Cuánto vale?
+ It only proves that the process answers | Solo prueba que el proceso responde
- It proves that all works | Prueba que todo funciona
- It speeds up the site | Acelera el sitio
= Check the essential dependencies in the readiness check. | Comprueba las dependencias esenciales en el chequeo de readiness.

# Bulkhead
Separating resources in compartments, as in a ship, so that one leak does not sink everything. | Separar recursos en compartimentos, como en un barco, para que una vía de agua no hunda todo.
Reports have 5 threads and payments have theirs. | Los informes tienen 5 hilos y los pagos los suyos.
>java
var reports = new java.util.concurrent.Semaphore(2);
System.out.println(reports.tryAcquire() + " " + reports.tryAcquire() + " " + reports.tryAcquire()); // true true false
<
! Too many compartments. Each stays half empty. | Demasiados compartimentos. Cada uno queda medio vacío.
? Reports exhaust their threads. What happens to payments? | Los informes agotan sus hilos. ¿Qué pasa con los pagos?
+ They continue | Siguen
- They stop | Se detienen
- They are charged twice | Se cobran dos veces
= They do not share that limit. | No comparten ese límite.

# Compensating Transaction
An action that undoes the effect of a step already confirmed: refund, release the reservation. | Una acción que deshace el efecto de un paso ya confirmado: reembolsar, liberar la reserva.
Needed when a process crosses services and one common ROLLBACK does not exist. | Necesaria cuando un proceso cruza servicios y no existe un ROLLBACK común.
>kt
val undo = ArrayDeque<String>()
undo.addFirst("release room"); undo.addFirst("refund card")
println(undo.toList()) // [refund card, release room]
<
! Thinking that it erases the past. The customer sees a charge and a refund. | Creer que borra el pasado. El cliente ve un cobro y un reembolso.
? The compensation also fails. What do you do? | La compensación también falla. ¿Qué haces?
+ Retry it and, at the end, alert a person | Reintentarla y, al final, avisar a una persona
- Forget it | Olvidarla
- Charge again | Cobrar otra vez
= That is why it must be idempotent and recorded. | Por eso debe ser idempotente y quedar registrada.

# Retry
Trying again after a temporary failure, waiting longer each time and with some randomness. | Intentar de nuevo tras un fallo temporal, esperando más cada vez y con algo de azar.
Many network failures disappear by themselves. | Muchos fallos de red desaparecen solos.
>kt
println(List(4) { attempt -> 100 * (1 shl attempt) }) // [100, 200, 400, 800]
<
! Retrying a 400. The request is wrong and will continue to be. | Reintentar un 400. La petición está mal y seguirá mal.
? Which one do you retry? | ¿Cuál reintentas?
+ 503
- 400
- 403
= It says “not available now”. The others will not change by waiting. | Dice «no disponible ahora». Los otros no cambian por esperar.

# System Design in the AI Era
Systems that include models: slow, costly answers that vary and must be checked. | Sistemas que incluyen modelos: respuestas lentas, costosas, variables y que hay que comprobar.
The known tools still apply: queues, cache, limits, observability. | Las herramientas conocidas siguen valiendo: colas, caché, límites, observabilidad.
! Letting the model execute irreversible actions without a check. | Dejar que el modelo ejecute acciones irreversibles sin control.
? The model provider is down. What should your product have? | El proveedor del modelo está caído. ¿Qué debe tener tu producto?
+ A time limit and a useful alternative | Un límite de tiempo y una alternativa útil
- An endless wait | Una espera infinita
- An invented answer | Una respuesta inventada
= It is one more external dependency, and it can fail. | Es una dependencia externa más y puede fallar.
