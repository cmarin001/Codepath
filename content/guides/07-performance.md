# Caching
Keeping a result close to avoid repeating slow work. Every cache needs a key, a limit and an expiry. | Guardar un resultado cerca para no repetir trabajo lento. Toda caché necesita clave, límite y caducidad.
Best for data that is read a lot and changes little. | Ideal para datos que se leen mucho y cambian poco.
>kt
val cache = HashMap<Int, String>(); var queries = 0
fun find(id: Int) = cache.getOrPut(id) { queries++; "product $id" }
repeat(5) { find(7) }
println(queries) // 1
<
! Caching private data under a shared key. One user sees the page of another. | Guardar datos privados con una clave compartida. Un usuario ve la página de otro.
? What do you measure to know if a cache helps? | ¿Qué mides para saber si una caché ayuda?
+ The share of requests it answers | La proporción de peticiones que responde
- The number of keys | El número de claves
- The size of the server | El tamaño del servidor
= A low hit rate adds a step and gives little back. | Una tasa de aciertos baja añade un paso y devuelve poco.

# Cache Invalidation
Removing or renewing a stored copy when the original changes. | Quitar o renovar una copia guardada cuando cambia el original.
Options: a short expiry, deleting the key after a write, or a version in the key. | Opciones: caducidad corta, borrar la clave tras escribir o poner una versión en la clave.
>txt
UPDATE product 7   ->  database
DELETE product:7   ->  cache
next read          ->  loads the new value
<
! Deleting before the write commits. Another request stores the old value again. | Borrar antes de confirmar la escritura. Otra petición vuelve a guardar el valor viejo.
? app.8f3a.js can be cached for a year. Why? | app.8f3a.js puede guardarse un año. ¿Por qué?
+ New content gets a new name | El contenido nuevo recibe otro nombre
- Files never change | Los archivos nunca cambian
- Browsers ignore the cache | Los navegadores ignoran la caché
= A version in the name makes invalidation unnecessary. | Una versión en el nombre hace innecesaria la invalidación.

# Cache Aside
The application asks the cache first. On a miss it reads the database and stores the result. | La aplicación pregunta primero a la caché. Si falta, lee la base de datos y guarda el resultado.
The most common pattern. If the cache fails, the service still works, more slowly. | El patrón más común. Si la caché falla, el servicio sigue, más lento.
! A popular key expires and a thousand requests go to the database at once. Let only one reload it. | Una clave popular caduca y mil peticiones van juntas a la base. Deja que solo una la recargue.
? Who writes into the cache in this pattern? | ¿Quién escribe en la caché en este patrón?
+ The application | La aplicación
- The database | La base de datos
- The browser | El navegador
= The cache stays at the side and knows nothing about the database. | La caché queda al lado y no sabe nada de la base.

# Connection Pooling
A set of open database connections that requests borrow and return. | Un conjunto de conexiones abiertas que las peticiones toman prestadas y devuelven.
Opening one costs network trips, encryption and login. The pool pays that once. | Abrir una cuesta viajes de red, cifrado y acceso. El pool lo paga una vez.
! Holding a connection while you call another service. Few requests exhaust the pool. | Retener una conexión mientras llamas a otro servicio. Pocas peticiones agotan el pool.
? The pool is empty and a request arrives. What happens? | El pool está vacío y llega una petición. ¿Qué ocurre?
+ It waits, and fails after a timeout | Espera y falla tras un tiempo límite
- A new server starts | Arranca un servidor nuevo
- The query is skipped | Se omite la consulta
= The wait shows up as slow requests while the database looks calm. | La espera aparece como lentitud mientras la base parece tranquila.

# Pool Size and Timeouts
A small pool is often faster than a large one: the database can only do as much work as its processors and disks allow. | Un pool pequeño suele ser más rápido que uno grande: la base solo trabaja lo que permiten sus procesadores y discos.
Multiply: instances × pool size must stay below the limit of the database. | Multiplica: instancias × tamaño del pool debe quedar bajo el límite de la base.
>kt
val instances = 12; val pool = 10; val limit = 100
println(instances * pool <= limit) // false
<
! Raising the size at each slow query. More connections compete for the same disk. | Subir el tamaño ante cada consulta lenta. Más conexiones compiten por el mismo disco.
? 100 requests/s hold a connection for 50 ms each. How many are in use on average? | 100 peticiones/s ocupan una conexión 50 ms cada una. ¿Cuántas hay en uso de media?
+ 5
- 50
- 100
= Little’s law: 100 × 0.05 = 5. Leave room for peaks. | Ley de Little: 100 × 0,05 = 5. Deja margen para picos.

# Database Indexes
A sorted structure that finds rows without reading the whole table. It speeds up reads and makes writes a little slower. | Una estructura ordenada que halla filas sin leer toda la tabla. Acelera lecturas y frena un poco las escrituras.
Create them for real queries: columns in WHERE, JOIN and ORDER BY. | Créalos para consultas reales: columnas en WHERE, JOIN y ORDER BY.
>sql
CREATE INDEX orders_customer_date ON orders (customer_id, created_at DESC);
EXPLAIN ANALYZE
SELECT id FROM orders WHERE customer_id = 7 ORDER BY created_at DESC LIMIT 20;
<
! WHERE lower(email) = 'x' with an index on email. The function hides the column. | WHERE lower(email) = 'x' con índice en email. La función oculta la columna.
? The index is (customer_id, created_at). Which search uses it badly? | El índice es (customer_id, created_at). ¿Qué búsqueda lo aprovecha mal?
+ Only by created_at | Solo por created_at
- Only by customer_id | Solo por customer_id
- By both | Por ambas
= Like a phone book: without the first surname, the order does not help. | Como una guía telefónica: sin el primer apellido, el orden no ayuda.

# ORMs
Object-relational mappers turn rows into objects and changes into SQL. | Los mapeadores objeto-relacional convierten filas en objetos y cambios en SQL.
Very productive for simple operations. Watch the queries they send. | Muy productivos en operaciones simples. Vigila las consultas que envían.
! Never looking at the SQL. One innocent line can send hundreds of queries. | No mirar nunca el SQL. Una línea inocente puede enviar cientos de consultas.
? What is a good test for a page that uses an ORM? | ¿Cuál es una buena prueba para una página con ORM?
+ Count the queries it sends | Contar las consultas que envía
- Count its classes | Contar sus clases
- Read the manual | Leer el manual
= A limit on queries detects the problem before production. | Un límite de consultas detecta el problema antes de producción.

# Lazy, Eager and Batch Loading
Lazy loads related data when you touch it, eager loads it together, and batch groups several requests into one. | Perezosa carga los datos relacionados al tocarlos, ansiosa los carga juntos y por lotes agrupa varias peticiones en una.
Choose for each screen: a list needs few fields and a detail page needs the lines. | Elige por pantalla: una lista necesita pocos campos y un detalle necesita las líneas.
! Marking everything as eager. A simple search brings half the database. | Marcar todo como ansioso. Una búsqueda simple trae media base de datos.
? You show 50 orders with their customer. Lazy loading sends how many queries in the worst case? | Muestras 50 pedidos con su cliente. ¿Cuántas consultas envía la carga perezosa en el peor caso?
+ 51
- 1
- 2
= One for the list and one for each customer. Batch loading needs two. | Una para la lista y una por cliente. Por lotes bastan dos.

# Pagination
Delivering a large list in parts. OFFSET is simple. Keyset pagination continues after the last row seen. | Entregar una lista grande por partes. OFFSET es simple. La paginación por clave continúa tras la última fila vista.
Always limit the page size on the server. | Limita siempre el tamaño de página en el servidor.
>sql
-- page after the order 981, always fast with an index on id
SELECT id, total FROM orders WHERE id < 981 ORDER BY id DESC LIMIT 20;
<
! OFFSET 100000. The database reads and throws away one hundred thousand rows. | OFFSET 100000. La base lee y descarta cien mil filas.
? New rows arrive while somebody pages with OFFSET. What can they see? | Llegan filas nuevas mientras alguien pagina con OFFSET. ¿Qué puede ver?
+ A repeated row | Una fila repetida
- Nothing at all | Nada
- A faster page | Una página más rápida
= The positions move. A key such as id does not. | Las posiciones se mueven. Una clave como id no.

# Extraneous Fetching
Asking for more data than you use: SELECT *, whole entities for a list, or filtering in the application. | Pedir más datos de los que usas: SELECT *, entidades enteras para una lista o filtrar en la aplicación.
Fewer columns mean less disk, less network and less memory. | Menos columnas son menos disco, menos red y menos memoria.
>sql
SELECT id, title FROM article ORDER BY id DESC LIMIT 20;  -- not the 2 MB body
<
! SELECT * in a shared query. A new image column makes every list slow. | SELECT * en una consulta compartida. Una columna nueva con imágenes vuelve lenta cada lista.
? You need the number of paid orders. What do you ask for? | Necesitas el número de pedidos pagados. ¿Qué pides?
+ SELECT count(*) with WHERE | SELECT count(*) con WHERE
- All orders, then size | Todos los pedidos y luego size
- The first page | La primera página
= One number travels instead of a table. | Viaja un número en vez de una tabla.

# Denormalization
Storing a copy or a precomputed total to avoid joins when reading. | Guardar una copia o un total precalculado para evitar uniones al leer.
A decision for read-heavy pages, taken after measuring. | Una decisión para páginas muy leídas, tomada tras medir.
! Two copies and no rule about which one is right. | Dos copias y ninguna regla sobre cuál es la correcta.
? What new duty comes with a stored total? | ¿Qué deber nuevo trae un total guardado?
+ Updating it with every change | Actualizarlo con cada cambio
- Deleting the original rows | Borrar las filas originales
- Removing indexes | Quitar índices
= Do it in the same transaction, or accept and state a delay. | Hazlo en la misma transacción, o acepta y declara un retraso.

# Join Optimization
A join is fast when both sides are small or indexed. The planner chooses the method using statistics. | Una unión es rápida cuando ambos lados son pequeños o tienen índice. El planificador elige el método con estadísticas.
Filter early, join on indexed keys and drop tables the result does not use. | Filtra pronto, une por claves con índice y quita tablas que el resultado no usa.
>sql
SELECT o.id FROM orders o
WHERE EXISTS (SELECT 1 FROM refund r WHERE r.order_id = o.id);
<
! Joining only to ask “is there one?” and then adding DISTINCT. EXISTS stops at the first. | Unir solo para preguntar «¿hay alguno?» y añadir DISTINCT. EXISTS para en el primero.
? A foreign key has no index in PostgreSQL. What is slow? | Una clave foránea no tiene índice en PostgreSQL. ¿Qué es lento?
+ Finding the children of a parent | Buscar los hijos de un padre
- Inserting the parent | Insertar el padre
- Reading by primary key | Leer por clave primaria
= PostgreSQL indexes the primary key, but not the foreign key for you. | PostgreSQL indexa la clave primaria, pero no la foránea por ti.

# Database Maintenance
Removing old data, refreshing statistics and recovering space. In PostgreSQL, VACUUM and ANALYZE do much of it. | Quitar datos viejos, actualizar estadísticas y recuperar espacio. En PostgreSQL, VACUUM y ANALYZE hacen gran parte.
Without it, the same query gets slower each month. | Sin él, la misma consulta empeora cada mes.
! Deleting ten million rows in one transaction. Work in batches or drop partitions. | Borrar diez millones de filas en una transacción. Trabaja por lotes o elimina particiones.
? The planner picks a bad plan after a large import. What helps first? | El planificador elige un mal plan tras una importación grande. ¿Qué ayuda primero?
+ ANALYZE, to refresh the statistics | ANALYZE, para actualizar estadísticas
- Restarting the application | Reiniciar la aplicación
- A longer password | Una contraseña más larga
= It was deciding with old numbers. | Decidía con números antiguos.

# Slow Query Log
The database writes down each query that passes a time limit. | La base de datos anota cada consulta que supera un límite de tiempo.
Combine it with totals: a 20 ms query run a million times costs more than one of 5 s. | Combínalo con totales: una consulta de 20 ms ejecutada un millón de veces cuesta más que una de 5 s.
>sql
ALTER SYSTEM SET log_min_duration_statement = '500ms';
SELECT pg_reload_conf();
<
! Logging parameters that hold personal data. | Registrar parámetros con datos personales.
? Query A: 5 s, 10 times a day. Query B: 20 ms, 1,000,000 times. Which loads the database more? | Consulta A: 5 s, 10 veces al día. B: 20 ms, 1 000 000 de veces. ¿Cuál carga más?
+ B
- A
- The same | Igual
= A adds up to 50 seconds. B adds up to more than five hours. | A suma 50 segundos. B suma más de cinco horas.

# Profiling Performance
Measuring where the time goes. In a database, EXPLAIN ANALYZE shows the plan with real times and rows. | Medir a dónde va el tiempo. En una base, EXPLAIN ANALYZE muestra el plan con tiempos y filas reales.
Look for large differences between estimated and real rows. | Busca grandes diferencias entre filas estimadas y reales.
>sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM orders WHERE status = 'OPEN';
<
! EXPLAIN ANALYZE on a DELETE. It really runs. Use a transaction and ROLLBACK. | EXPLAIN ANALYZE sobre un DELETE. Se ejecuta de verdad. Usa una transacción y ROLLBACK.
? The plan shows Seq Scan on a table with 40 rows. Is it a problem? | El plan muestra Seq Scan en una tabla de 40 filas. ¿Es un problema?
+ No, reading it all is cheaper | No, leerla entera es más barato
- Yes, always | Sí, siempre
- Only at night | Solo de noche
= An index pays off in large tables with few matching rows. | Un índice compensa en tablas grandes con pocas coincidencias.

# Data Replication
Copies of the database on other machines. One accepts writes and the replicas serve reads or take over. | Copias de la base en otras máquinas. Una acepta escrituras y las réplicas sirven lecturas o toman el relevo.
Asynchronous copies arrive a little late. | Las copias asíncronas llegan un poco tarde.
! Writing and then reading from a replica. The user does not see their own change. | Escribir y luego leer de una réplica. El usuario no ve su propio cambio.
? Does a replica replace a backup? | ¿Una réplica reemplaza un respaldo?
+ No, a wrong DELETE is copied too | No, un DELETE erróneo también se copia
- Yes | Sí
- Only on Sundays | Solo los domingos
= Replication protects against machines failing, not against mistakes. | La replicación protege de máquinas que fallan, no de errores.

# Sharding Strategies
Splitting rows between databases by a key: by range, by hash or with a directory. | Repartir filas entre bases por una clave: por rango, por hash o con un directorio.
The last step after indexes, caching and replicas. | El último paso tras índices, caché y réplicas.
>kt
fun shard(customer: Long, n: Int) = Math.floorMod(customer.hashCode(), n)
println(shard(42, 4)) // 2
println(shard(42, 5)) // 2
println((1L..100).count { shard(it, 4) != shard(it, 5) }) // 80
<
! hash % n with a changing n. Here 80 of 100 customers would move. | hash % n con un n que cambia. Aquí se mudarían 80 de 100 clientes.
? Which key is best if every query belongs to a customer? | ¿Qué clave es mejor si cada consulta pertenece a un cliente?
+ customer_id
- created_at
- country | país
= Each query then goes to a single shard. | Cada consulta va así a un solo fragmento.

# Dependency Updates
Installing new versions of your libraries regularly, in small steps. | Instalar versiones nuevas de tus bibliotecas con regularidad y en pasos pequeños.
They bring security fixes and often better speed. | Traen correcciones de seguridad y a menudo más velocidad.
! Waiting two years and updating everything in one change. | Esperar dos años y actualizar todo en un cambio.
? A bot opens an update for a library. What lets you accept it calmly? | Un bot propone actualizar una biblioteca. ¿Qué te permite aceptarla con calma?
+ Good automated tests | Buenas pruebas automáticas
- The number of stars | El número de estrellas
- Ignoring the changelog | Ignorar los cambios
= The tests say whether your use still works. | Las pruebas dicen si tu uso sigue funcionando.

# Authorization
Deciding what a known person may do. Authentication says who; authorization says whether. | Decidir qué puede hacer una persona conocida. La autenticación dice quién; la autorización, si puede.
Check it on the server, for each request and each object. | Compruébala en el servidor, en cada petición y cada objeto.
>kt
data class Order(val id: Int, val owner: String)
fun canSee(user: String, admin: Boolean, o: Order) = admin || o.owner == user
println(canSee("leo", false, Order(7, "ana"))) // false
<
! Hiding the button and trusting it. Anyone can call the API directly. | Ocultar el botón y confiar en eso. Cualquiera puede llamar a la API.
? Ana changes /orders/7 to /orders/8 and sees Leo’s order. What was missing? | Ana cambia /orders/7 por /orders/8 y ve el pedido de Leo. ¿Qué faltaba?
+ An ownership check | Comprobar el dueño
- A login page | Una página de acceso
- HTTPS
= She was authenticated but not authorised for that object. | Estaba autenticada, pero no autorizada para ese objeto.

# Security Audits
Planned reviews of access, settings, dependencies and logs. | Revisiones planificadas de accesos, configuración, dependencias y registros.
Permissions pile up. An audit finds the ones nobody needs. | Los permisos se acumulan. Una auditoría halla los que nadie necesita.
! A report without owners or dates. Nothing changes. | Un informe sin responsables ni fechas. Nada cambia.
? A colleague left the company six months ago and still has access. What failed? | Un colega se fue hace seis meses y aún tiene acceso. ¿Qué falló?
+ Removing access and reviewing it | Retirar accesos y revisarlos
- The firewall | El cortafuegos
- The password length | El largo de la contraseña
= Leaving must close accounts at once, and the audit confirms it. | La salida debe cerrar cuentas de inmediato y la auditoría lo confirma.

# Hosting Close to Users
Distance costs time: light in fibre needs about 5 ms for each 1,000 km, and each request goes and returns. | La distancia cuesta tiempo: la luz en fibra tarda unos 5 ms por cada 1000 km, y cada petición va y vuelve.
Choose the region where most users are. | Elige la región donde está la mayoría de usuarios.
>kt
fun roundTripMs(km: Int) = 2 * km * 5 / 1000
println(roundTripMs(9000)) // 90
<
! Moving the server and leaving the database on another continent. | Mover el servidor y dejar la base de datos en otro continente.
? A page makes 10 requests in a row over a 90 ms trip. How much is only waiting? | Una página hace 10 peticiones seguidas con un viaje de 90 ms. ¿Cuánto es solo espera?
+ 900 ms
- 90 ms
- 9 ms
= Fewer trips help as much as a shorter distance. | Menos viajes ayudan tanto como menos distancia.

# HTTP Keep-Alive
Using the same connection for several requests. HTTP/1.1 does it by default. | Usar la misma conexión para varias peticiones. HTTP/1.1 lo hace por defecto.
It saves the TCP and TLS greeting each time. | Ahorra el saludo TCP y TLS cada vez.
! Creating a new HTTP client per call. Each one begins without connections. | Crear un cliente HTTP nuevo por llamada. Cada uno empieza sin conexiones.
? How should a service keep its HTTP client? | ¿Cómo debe mantener un servicio su cliente HTTP?
+ One shared for the life of the process | Uno compartido durante la vida del proceso
- One per request | Uno por petición
- One per user | Uno por usuario
= The shared client holds the pool of open connections. | El cliente compartido guarda el pool de conexiones abiertas.

# Prefetch and Preload
Fetching something before it is requested: preload for this page, prefetch for the next one. | Traer algo antes de que se pida: preload para esta página, prefetch para la siguiente.
On the server, warm a cache before opening traffic. | En el servidor, calienta la caché antes de abrir el tráfico.
>txt
Link: </fonts/main.woff2>; rel=preload; as=font; crossorigin
<
! Prefetching everything. You spend the data of people on phones. | Adelantarlo todo. Gastas los datos de quien usa el móvil.
? 80% of users open the detail after the list. What do you gain from prefetching it? | El 80% abre el detalle tras la lista. ¿Qué ganas al adelantarlo?
+ The detail appears at once for most | El detalle aparece al instante para la mayoría
- Less traffic | Menos tráfico
- Stronger security | Más seguridad
= You pay for the 20% that never open it. | Pagas por el 20% que nunca lo abre.

# Payload Size Limits
Rejecting requests or answers that are too large. | Rechazar peticiones o respuestas demasiado grandes.
One body of 2 GB can exhaust the memory of a server. | Un cuerpo de 2 GB puede agotar la memoria de un servidor.
>kt
fun status(bytes: Long, limit: Long = 1_000_000) = if (bytes > limit) 413 else 200
println(status(5_000_000)) // 413
<
! Trusting only Content-Length. It may be missing or false. Count while reading. | Confiar solo en Content-Length. Puede faltar o mentir. Cuenta mientras lees.
? Where is it best to stop a huge request? | ¿Dónde conviene detener una petición enorme?
+ As early as possible, at the proxy | Lo antes posible, en el proxy
- After saving it | Después de guardarla
- In the browser only | Solo en el navegador
= It should not reach your memory at all. | No debería llegar a tu memoria.

# Response Compression
Sending text smaller with gzip or Brotli when the client accepts it. | Enviar texto más pequeño con gzip o Brotli si el cliente lo acepta.
JSON often shrinks to a fifth or less. | El JSON suele quedar en una quinta parte o menos.
>java
var text = "{\"status\":\"paid\"},".repeat(500).getBytes();
var out = new ByteArrayOutputStream();
try (var gz = new java.util.zip.GZIPOutputStream(out)) { gz.write(text); }
System.out.println(out.size() < text.length / 20); // true
<
! Compressing JPEG or video. They are already compressed. | Comprimir JPEG o vídeo. Ya están comprimidos.
? Which header says what the client accepts? | ¿Qué cabecera dice lo que acepta el cliente?
+ Accept-Encoding
- Content-Type
- Authorization
= The server answers with Content-Encoding. | El servidor responde con Content-Encoding.

# Avoid Expensive Work per Request
Do costly work once: precompute, cache or move it to the background. | Haz el trabajo costoso una vez: precalcula, guarda o llévalo a segundo plano.
A request should only do what its answer needs. | Una petición solo debe hacer lo que su respuesta necesita.
>kt
val pattern = Regex("[A-Z]{2}-\\d+") // compiled once, outside the handler
fun valid(code: String) = pattern.matches(code)
println(valid("AB-12")) // true
<
! Reading the settings file or building a JSON mapper in each request. | Leer la configuración o crear un mapeador JSON en cada petición.
? A home page counts all sales on each visit. What is better? | Una portada cuenta todas las ventas en cada visita. ¿Qué es mejor?
+ Recalculate each minute and serve the result | Recalcular cada minuto y servir el resultado
- Count twice to be sure | Contar dos veces por seguridad
- Use a longer timeout | Usar más tiempo de espera
= Nobody notices a one-minute delay, and the database rests. | Nadie nota un minuto de retraso y la base descansa.

# Background Jobs
Work done outside the request: emails, reports, images. The user receives an answer at once. | Trabajo fuera de la petición: correos, informes, imágenes. El usuario recibe respuesta de inmediato.
The job must survive restarts, so save it before answering. | El trabajo debe sobrevivir a reinicios: guárdalo antes de responder.
! Starting a thread and answering. A deploy at that moment loses the work. | Lanzar un hilo y responder. Un despliegue en ese momento pierde el trabajo.
? A job may run twice after a failure. What must it be? | Un trabajo puede correr dos veces tras un fallo. ¿Cómo debe ser?
+ Idempotent | Idempotente
- Faster | Más rápido
- Private | Privado
= Repeating it must not send two emails or charge twice. | Repetirlo no debe enviar dos correos ni cobrar dos veces.

# Horizontal Scaling
Adding machines, while vertical scaling makes one machine larger. | Añadir máquinas, mientras el escalado vertical agranda una.
Vertical is simple and has a ceiling. Horizontal needs services without local state. | El vertical es simple y tiene techo. El horizontal exige servicios sin estado local.
! Sessions in the memory of one server. With two, users are logged out at random. | Sesiones en la memoria de un servidor. Con dos, la gente pierde la sesión al azar.
? You add five servers and nothing improves. What is likely? | Añades cinco servidores y nada mejora. ¿Qué es probable?
+ The limit is the database | El límite es la base de datos
- You need a different logo | Falta otro logotipo
- Servers are never useful | Los servidores no sirven
= Scale the part that is full, and find it by measuring. | Escala la parte saturada y hállala midiendo.

# Load Balancers
Share requests between healthy servers and hide the ones that fail. | Reparten peticiones entre servidores sanos y ocultan los que fallan.
They also let you replace servers one by one without a stop. | También permiten cambiar servidores uno a uno sin parar.
! A health check that only says “the process is alive” while the database is unreachable. | Una comprobación que solo dice «el proceso vive» cuando no alcanza la base de datos.
? What happens if there is only one load balancer? | ¿Qué pasa si solo hay un balanceador?
+ It becomes the single point of failure | Se vuelve el único punto de fallo
- Servers run faster | Los servidores van más rápido
- Nothing | Nada
= Use a managed one or a pair. | Usa uno gestionado o una pareja.

# Streaming Large Payloads
Sending or receiving in pieces, without holding everything in memory. | Enviar o recibir por partes, sin tener todo en memoria.
Memory stays the same for 1 MB and for 10 GB. | La memoria es la misma con 1 MB que con 10 GB.
>kt
val out = java.io.ByteArrayOutputStream()
val copied = ByteArray(100_000).inputStream().use { it.copyTo(out, bufferSize = 8192) }
println(copied) // 100000
<
! An error in the middle. The status 200 was already sent, so the client must notice an incomplete body. | Un error a la mitad. El 200 ya se envió, y el cliente debe notar el cuerpo incompleto.
? 50 users download a 1 GB report loaded in memory. How much memory? | 50 usuarios descargan un informe de 1 GB cargado en memoria. ¿Cuánta memoria?
+ About 50 GB | Unos 50 GB
- 1 GB
- 8 KB
= With streaming each one needs only a small buffer. | Por partes cada uno necesita solo un búfer pequeño.

# Code Profiling
A profiler samples a running program and shows which methods use time and memory. | Un perfilador muestrea un programa en marcha y muestra qué métodos usan tiempo y memoria.
A flame graph makes the widest block the first suspect. | En un flame graph el bloque más ancho es el primer sospechoso.
>sh
java -XX:StartFlightRecording=duration=60s,filename=app.jfr -jar app.jar
<
! Optimising by intuition. The slow part is rarely where you think. | Optimizar por intuición. Lo lento rara vez está donde crees.
? A method takes 2% of the time. You make it twice as fast. How much do you gain? | Un método ocupa el 2% del tiempo. Lo haces el doble de rápido. ¿Cuánto ganas?
+ About 1% | Cerca del 1%
- 50%
- 100%
= Only the largest parts are worth the effort. | Solo las partes grandes merecen el esfuerzo.

# Algorithm Choice
The right structure changes the growth: a set turns a search over a list into one step. | La estructura correcta cambia el crecimiento: un conjunto convierte una búsqueda en lista en un paso.
With small data everything is fast. Think about next year’s size. | Con pocos datos todo es rápido. Piensa en el tamaño del próximo año.
>kt
val a = (1..2000).toList(); val b = (1000..3000).toList()
val inB = b.toSet()
println(a.count { it in inB }) // 1001
<
! contains on a list inside a loop. 2,000 × 2,000 comparisons hide in one line. | contains sobre una lista dentro de un bucle. 2000 × 2000 comparaciones caben en una línea.
? The data grows 10 times. How much slower is an O(n²) step? | Los datos crecen 10 veces. ¿Cuánto más lento es un paso O(n²)?
+ 100 times | 100 veces
- 10 times | 10 veces
- 2 times | 2 veces
= The cost grows with the square of the size. | El coste crece con el cuadrado del tamaño.

# Critical Paths
The few routes that matter most, such as login and payment. Measure and protect them first. | Las pocas rutas que más importan, como el acceso y el pago. Mídelas y protégelas primero.
Improving a page nobody opens helps nobody. | Mejorar una página que nadie abre no ayuda a nadie.
! Equal effort for every endpoint. | El mismo esfuerzo para cada endpoint.
? Where do you begin to optimise a shop? | ¿Por dónde empiezas a optimizar una tienda?
+ The checkout, which is slow and used by everyone who buys | El pago, lento y usado por todo el que compra
- The yearly report | El informe anual
- The 404 page | La página 404
= Multiply time by use and by its value to the business. | Multiplica tiempo por uso y por su valor para el negocio.

# Compiled Languages for Hot Paths
Go or Rust can serve a small, heavy part with less memory and steadier times. | Go o Rust pueden atender una parte pequeña y pesada con menos memoria y tiempos más estables.
Consider it after profiling and after fixing queries and algorithms. | Considéralo tras perfilar y arreglar consultas y algoritmos.
! Rewriting a service that spends its time waiting for the database. The wait remains. | Reescribir un servicio que pasa el tiempo esperando a la base. La espera sigue.
? 90% of the time is SQL. How much can a faster language save at most? | El 90% del tiempo es SQL. ¿Cuánto puede ahorrar como máximo un lenguaje más rápido?
+ 10%
- 90%
- Half | La mitad
= Only the remaining tenth is your code. | Solo la décima parte restante es tu código.

# Timeouts and Retries
A timeout limits the wait. A retry repeats after a growing pause with some randomness. | Un timeout limita la espera. Un reintento repite tras una pausa creciente con algo de azar.
Retry only temporary failures and operations that are safe to repeat. | Reintenta solo fallos temporales y operaciones seguras de repetir.
>kt
fun pauseMs(attempt: Int, random: Double) = (100 * (1 shl attempt) * random).toLong()
println((0..3).map { pauseMs(it, 1.0) }) // [100, 200, 400, 800]
<
! Retries in three layers with three tries each. One click becomes 27 calls. | Reintentos en tres capas con tres intentos cada una. Un clic se vuelve 27 llamadas.
? Which answer should you not retry? | ¿Qué respuesta no debes reintentar?
+ 400 Bad Request
- 503 Service Unavailable
- A connection timeout | Un límite de conexión agotado
= The same wrong request will fail again. | La misma petición errónea volverá a fallar.

# Request Batching
Joining many small operations into one trip. | Unir muchas operaciones pequeñas en un viaje.
Inserting 1,000 rows together avoids 999 waits. | Insertar 1000 filas juntas evita 999 esperas.
>sql
INSERT INTO event (id, kind) VALUES (1, 'open'), (2, 'click'), (3, 'close');
<
! A batch without a limit. One bad row can also undo all the others. | Un lote sin límite. Una fila mala puede deshacer todas las demás.
? Each trip costs 2 ms. How long do 1,000 separate inserts wait? | Cada viaje cuesta 2 ms. ¿Cuánto esperan 1000 inserciones separadas?
+ 2 seconds | 2 segundos
- 2 ms
- 20 ms
= In ten batches of 100 the wait falls to 20 ms. | En diez lotes de 100 la espera baja a 20 ms.

# Prometheus, Grafana and ELK
Prometheus collects numbers, Grafana draws them, and Elasticsearch, Logstash and Kibana store and search logs. | Prometheus recoge números, Grafana los dibuja, y Elasticsearch, Logstash y Kibana guardan y buscan registros.
Metrics say that something is wrong. Logs and traces say what. | Las métricas dicen que algo va mal. Los registros y trazas dicen qué.
>txt
histogram_quantile(0.95, sum by (le) (rate(http_seconds_bucket[5m])))
<
! A label with the user id. Millions of series bring Prometheus down. | Una etiqueta con el id de usuario. Millones de series tumban Prometheus.
? Which label is safe for a metric? | ¿Qué etiqueta es segura en una métrica?
+ The HTTP method | El método HTTP
- The email | El correo
- The request id | El id de petición
= It has only a few possible values. | Tiene solo unos pocos valores posibles.

# Asynchronous Logging
The request leaves the message in a queue and another thread writes it. | La petición deja el mensaje en una cola y otro hilo lo escribe.
A slow disk no longer slows down users. | Un disco lento ya no frena a los usuarios.
! Forgetting the full queue. Decide whether to wait or to drop messages, and count the drops. | Olvidar la cola llena. Decide si esperar o descartar mensajes, y cuenta los descartes.
? The process is killed suddenly. What may be missing? | El proceso muere de golpe. ¿Qué puede faltar?
+ The last messages in the queue | Los últimos mensajes de la cola
- All logs | Todos los registros
- The database | La base de datos
= Audit records need a safer path. | Los registros de auditoría necesitan un camino más seguro.

# Performance Testing and Benchmarks
Repeating the same load and comparing with a previous result. | Repetir la misma carga y comparar con un resultado anterior.
Kinds: load, for expected traffic; stress, to find the limit; soak, for many hours. | Tipos: carga, para el tráfico esperado; estrés, para hallar el límite; resistencia, durante horas.
>txt
export const options = {
  vus: 50, duration: '5m',
  thresholds: { http_req_duration: ['p(95)<300'], http_req_failed: ['rate<0.01'] },
}
<
! Testing with ten rows when production has ten million. | Probar con diez filas cuando producción tiene diez millones.
? A service becomes slower only after eight hours. Which test finds it? | Un servicio se vuelve lento solo tras ocho horas. ¿Qué prueba lo halla?
+ Soak | Resistencia
- A one-minute load test | Carga de un minuto
- A unit test | Una prueba unitaria
= Memory leaks need time to show. | Las fugas de memoria necesitan tiempo para verse.
