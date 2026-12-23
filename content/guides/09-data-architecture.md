# Relational Databases
Data in tables with rows and columns, joined by keys and queried with SQL. The database enforces the rules you declare. | Datos en tablas con filas y columnas, unidas por claves y consultadas con SQL. La base hace cumplir las reglas que declaras.
The sensible default for orders, users and money. | La opción sensata por defecto para pedidos, usuarios y dinero.
>sql
CREATE TABLE orders (
  id          bigint PRIMARY KEY,
  customer_id bigint NOT NULL REFERENCES customers(id),
  total_cents integer NOT NULL CHECK (total_cents >= 0)
);
<
! Keeping the rules only in code. Another program or a manual change skips them. | Dejar las reglas solo en el código. Otro programa o un cambio manual se las salta.
? Which rule stops an order for a customer that does not exist? | ¿Qué regla impide un pedido de un cliente que no existe?
+ The foreign key | La clave foránea
- The primary key | La clave primaria
- An index | Un índice
= REFERENCES makes the database check that the customer exists. | REFERENCES hace que la base compruebe que el cliente existe.

# PostgreSQL
An open source relational database with strict types, transactions, JSON columns and many extensions. | Una base relacional de código abierto con tipos estrictos, transacciones, columnas JSON y muchas extensiones.
One PostgreSQL covers most products for years: tables, text search and simple queues. | Un PostgreSQL cubre casi cualquier producto durante años: tablas, búsqueda de texto y colas simples.
>sql
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 7;
<
! Hundreds of open connections. Each one is a process. Use a pool. | Cientos de conexiones abiertas. Cada una es un proceso. Usa un pool.
? A transaction stays open for hours. What suffers? | Una transacción queda abierta durante horas. ¿Qué sufre?
+ Cleaning old row versions | La limpieza de versiones viejas de filas
- The DNS | El DNS
- Nothing | Nada
= VACUUM cannot remove versions that the open transaction could still see. | VACUUM no puede quitar versiones que esa transacción aún podría ver.

# MySQL
A very widespread open source relational database. Its InnoDB engine gives transactions and row locks. | Una base relacional de código abierto muy extendida. Su motor InnoDB da transacciones y bloqueos por fila.
Common on hosting plans and in large sites. | Común en planes de alojamiento y en sitios grandes.
! The old utf8 character set. It cannot store every character, such as emoji. Use utf8mb4. | El antiguo juego utf8. No guarda todos los caracteres, como los emoji. Usa utf8mb4.
? How does InnoDB order the rows on disk? | ¿Cómo ordena InnoDB las filas en disco?
+ By primary key | Por clave primaria
- By date | Por fecha
- By size | Por tamaño
= That is why a random primary key makes inserts more expensive. | Por eso una clave primaria aleatoria encarece las inserciones.

# MariaDB
A database born from MySQL’s code, developed by its community and some of its original authors. | Una base nacida del código de MySQL, desarrollada por su comunidad y parte de sus autores originales.
Many Linux distributions offer it instead of MySQL. | Muchas distribuciones Linux la ofrecen en lugar de MySQL.
! Assuming both are identical. They have separated in JSON, replication and functions. | Suponer que son idénticas. Se han separado en JSON, replicación y funciones.
? You move from MySQL to MariaDB. What do you do first? | Pasas de MySQL a MariaDB. ¿Qué haces primero?
+ Run your tests against a copy | Ejecutar tus pruebas contra una copia
- Change production directly | Cambiar producción directamente
- Rewrite all queries | Reescribir todas las consultas
= Most works the same, and your tests show what does not. | Casi todo funciona igual; tus pruebas muestran lo que no.

# MS SQL
Microsoft SQL Server: a commercial relational database with its own dialect, T-SQL, and strong tools. | Microsoft SQL Server: una base relacional comercial con su dialecto, T-SQL, y buenas herramientas.
Usual in companies with .NET and Windows. | Habitual en empresas con .NET y Windows.
>sql
SELECT TOP (10) id, total_cents FROM orders ORDER BY id DESC;
<
! WITH (NOLOCK) everywhere to go faster. You read data that may never be confirmed. | WITH (NOLOCK) en todas partes para ir más rápido. Lees datos que quizá nunca se confirmen.
? What replaces LIMIT 10 in T-SQL? | ¿Qué reemplaza a LIMIT 10 en T-SQL?
+ TOP (10)
- MAX 10
- HEAD 10
= Each database has its dialect, and OFFSET … FETCH also exists. | Cada base tiene su dialecto; también existe OFFSET … FETCH.

# Oracle
A commercial relational database for large organisations, with its procedural language PL/SQL. | Una base relacional comercial para grandes organizaciones, con su lenguaje procedural PL/SQL.
You will meet it in banks, telecoms and government. | La encontrarás en bancos, telecomunicaciones y gobierno.
! Forgetting that Oracle treats an empty text as NULL. | Olvidar que Oracle trata un texto vacío como NULL.
? In Oracle, does WHERE name = '' find empty names? | En Oracle, ¿WHERE name = '' encuentra nombres vacíos?
+ No, use IS NULL | No, usa IS NULL
- Yes | Sí
- Only on Mondays | Solo los lunes
= '' is NULL there, and nothing is equal to NULL. | Allí '' es NULL, y nada es igual a NULL.

# SQLite
A whole database in one file, used as a library inside your program. | Una base completa en un archivo, usada como biblioteca dentro de tu programa.
It is on every phone. Good for local apps, tests and small sites. | Está en todos los teléfonos. Buena para apps locales, pruebas y sitios pequeños.
>sql
PRAGMA journal_mode = WAL;   -- readers no longer block the writer
PRAGMA foreign_keys = ON;    -- off by default
<
! Placing the file on a network folder. Its locks may fail there. | Poner el archivo en una carpeta de red. Sus bloqueos pueden fallar allí.
? How many writers can work at the same instant? | ¿Cuántos escritores pueden trabajar en el mismo instante?
+ One | Uno
- One per table | Uno por tabla
- No limit | Sin límite
= Writes take turns. It is enough when they are short. | Las escrituras hacen turno. Basta cuando son cortas.

# Normalization
Saving each fact once. The customer’s name lives in customers, and orders keep only its id. | Guardar cada dato una vez. El nombre del cliente vive en customers y los pedidos guardan solo su id.
An update touches one row and nothing contradicts itself. | Una actualización toca una fila y nada se contradice.
! Linking an old invoice to the current price. The price at the time is a different fact. Keep it. | Enlazar una factura vieja al precio actual. El precio de entonces es otro dato. Guárdalo.
? A column holds "red,blue,green". What is wrong? | Una columna guarda "red,blue,green". ¿Qué está mal?
+ Several values live in one cell | Varios valores viven en una celda
- It has too many letters | Tiene demasiadas letras
- Nothing | Nada
= You cannot index or relate each colour. Use another table. | No puedes indexar ni relacionar cada color. Usa otra tabla.

# ACID
Four promises of a transaction: all or nothing, rules kept, no mixing with others, and it survives a power cut. | Cuatro promesas de una transacción: todo o nada, reglas cumplidas, sin mezclarse con otras y sobrevive a un corte de luz.
Without them, money can leave one account and never arrive in the other. | Sin ellas, el dinero puede salir de una cuenta y no llegar a la otra.
! Thinking isolation is always total. The default level usually allows some anomalies. | Creer que el aislamiento es siempre total. El nivel por defecto suele permitir anomalías.
? The server loses power after a confirmed COMMIT. Which letter protects the data? | El servidor pierde la luz tras un COMMIT confirmado. ¿Qué letra protege los datos?
+ D, durability | D, durabilidad
- A, atomicity | A, atomicidad
- I, isolation | I, aislamiento
= The change was already written to a durable log. | El cambio ya estaba escrito en un registro duradero.

# Transactions
A group of operations that succeeds or fails together, between BEGIN and COMMIT. | Un grupo de operaciones que tiene éxito o falla junto, entre BEGIN y COMMIT.
Needed whenever two writes only make sense together. | Necesarias cuando dos escrituras solo tienen sentido juntas.
>sql
BEGIN;
UPDATE accounts SET cents = cents - 500 WHERE id = 1 AND cents >= 500;
-- the application checks that exactly 1 row changed, or runs ROLLBACK
UPDATE accounts SET cents = cents + 500 WHERE id = 2;
COMMIT;
<
! Calling an external API inside. Locks stay held while you wait. | Llamar a una API externa dentro. Los bloqueos siguen tomados mientras esperas.
? The first UPDATE changes 0 rows. What must you do? | El primer UPDATE cambia 0 filas. ¿Qué debes hacer?
+ ROLLBACK
- COMMIT
- Repeat the second one | Repetir el segundo
= There was not enough money, so nothing must arrive. | No había dinero suficiente, así que nada debe llegar.

# N+1 Problem
One query brings a list, and then one more query runs for each element. | Una consulta trae una lista y luego corre otra por cada elemento.
It is invisible with 5 rows and stops the page with 500. | No se nota con 5 filas y detiene la página con 500.
>kt
var queries = 0
fun orders(): List<Int> { queries++; return (1..100).toList() }
fun customer(id: Int): String { queries++; return "c$id" }
fun customers(ids: List<Int>): Map<Int, String> { queries++; return ids.associateWith { "c$it" } }
orders().map { customer(it) }
println(queries) // 101
queries = 0
customers(orders())
println(queries) // 2
<
! Solving it with a cache first. Correct the query. | Resolverlo primero con caché. Corrige la consulta.
? How do you detect it? | ¿Cómo lo detectas?
+ Count the queries per request | Contar las consultas por petición
- Measure the size of the page | Medir el tamaño de la página
- Look at the logo | Mirar el logotipo
= The same query repeated with another id gives it away. | La misma consulta repetida con otro id lo delata.

# Failure Modes
The ways in which a database can fail: full disk, no connections, deadlock, replica behind, corrupt data. | Las formas en que puede fallar una base: disco lleno, sin conexiones, interbloqueo, réplica atrasada, datos dañados.
Decide beforehand what the application does in each one. | Decide de antemano qué hace la aplicación en cada una.
! A backup that was never restored. You do not know whether it works. | Un respaldo que nunca se restauró. No sabes si sirve.
? The database reports a deadlock and cancels your transaction. What is reasonable? | La base informa un interbloqueo y cancela tu transacción. ¿Qué es razonable?
+ Retry the full transaction a few times | Reintentar la transacción completa unas veces
- Restart the server | Reiniciar el servidor
- Ignore it | Ignorarlo
= The other one finished, so a new attempt usually works. | La otra terminó, así que un nuevo intento suele funcionar.

# More about Databases
The next level: how it stores, locks, plans queries and copies data. | El siguiente nivel: cómo guarda, bloquea, planifica consultas y copia datos.
Knowing it turns “the database is slow” into a precise cause. | Saberlo convierte «la base va lenta» en una causa precisa.
! Changing settings copied from a blog without measuring. | Cambiar ajustes copiados de un blog sin medir.
? A query became slow this week. What do you look at first? | Una consulta se volvió lenta esta semana. ¿Qué miras primero?
+ Its execution plan | Su plan de ejecución
- The brand of the disk | La marca del disco
- The language of the backend | El lenguaje del backend
= The plan shows whether it reads the whole table or uses an index. | El plan muestra si lee toda la tabla o usa un índice.

# Migrations
Numbered scripts that change the structure of the database, kept with the code and applied once in order. | Scripts numerados que cambian la estructura de la base, guardados con el código y aplicados una vez en orden.
Every environment ends with the same structure. | Todos los entornos acaban con la misma estructura.
>sql
-- V7__add_phone.sql  (step 1: compatible with the old version)
ALTER TABLE customers ADD COLUMN phone text;
<
! Editing a migration that already ran. Write a new one. | Editar una migración que ya se ejecutó. Escribe otra nueva.
? You want to rename a column without stopping the service. How? | Quieres renombrar una columna sin parar el servicio. ¿Cómo?
+ Add the new one, copy, change the code, then remove the old | Añadir la nueva, copiar, cambiar el código y luego quitar la vieja
- RENAME at noon | RENAME a mediodía
- Delete the table | Borrar la tabla
= During the deploy, the old and the new version live together. | Durante el despliegue conviven la versión vieja y la nueva.

# CAP Theorem
When the network splits a distributed system, each part must choose: answer with possibly old data, or refuse. | Cuando la red parte un sistema distribuido, cada parte elige: responder con datos quizá viejos o negarse.
Choose per operation: a like can be late, a payment cannot. | Elige por operación: un «me gusta» puede llegar tarde, un pago no.
! “Choose two of three.” You do not choose whether the network fails. | «Elige dos de tres». No eliges si la red falla.
? A bank refuses transfers while two data centres cannot talk. What did it choose? | Un banco rechaza transferencias mientras dos centros no se comunican. ¿Qué eligió?
+ Consistency | Consistencia
- Availability | Disponibilidad
- Speed | Velocidad
= It prefers not to answer rather than answer wrongly. | Prefiere no responder a responder mal.

# Scaling Databases
In order: better queries and indexes, a larger machine, read replicas, partitions and, at the end, sharding. | En orden: mejores consultas e índices, una máquina mayor, réplicas de lectura, particiones y, al final, sharding.
Each step costs more to operate than the previous one. | Cada paso cuesta más de operar que el anterior.
! Sharding a database of 20 GB with a missing index. | Hacer sharding de una base de 20 GB a la que le falta un índice.
? You add replicas. Which load do they relieve? | Añades réplicas. ¿Qué carga alivian?
+ Reads | Lecturas
- Writes | Escrituras
- Both equally | Ambas por igual
= Each replica must repeat every write. | Cada réplica debe repetir todas las escrituras.

# NoSQL Databases
Databases with other models: documents, key and value, wide columns, graphs and time series. | Bases con otros modelos: documentos, clave y valor, columnas anchas, grafos y series de tiempo.
Useful when one access pattern dominates or data does not fit on one machine. | Útiles cuando domina un patrón de acceso o los datos no caben en una máquina.
! “No schema.” The schema still exists, but now it is spread in your code. | «Sin esquema». El esquema existe, pero ahora está disperso en tu código.
? What must you know before designing for NoSQL? | ¿Qué debes saber antes de diseñar para NoSQL?
+ Which queries you will make | Qué consultas harás
- The colour of the logo | El color del logotipo
- Nothing, it is flexible | Nada, es flexible
= Data is stored in the shape in which it will be read. | Los datos se guardan con la forma en que se leerán.

# MongoDB
A document database: it stores objects like JSON, with nested lists, in collections. | Una base de documentos: guarda objetos tipo JSON, con listas anidadas, en colecciones.
Good when an object is read and written complete, such as a product with variable attributes. | Buena cuando un objeto se lee y escribe entero, como un producto con atributos variables.
>txt
db.products.createIndex({ category: 1, price: 1 })
db.products.find({ category: "shoes" }).sort({ price: 1 })
<
! A list that grows without limit inside a document. The maximum is 16 MB. | Una lista que crece sin límite dentro de un documento. El máximo es 16 MB.
? Which data belongs inside the document? | ¿Qué datos van dentro del documento?
+ What is read together with it and stays small | Lo que se lee con él y sigue siendo pequeño
- Everything in the company | Todo lo de la empresa
- Nothing | Nada
= Embed what travels together, and reference the rest. | Incrusta lo que viaja junto y referencia el resto.

# CouchDB
A document database that speaks HTTP and is built to synchronise copies that were offline. | Una base de documentos que habla HTTP y está hecha para sincronizar copias que estuvieron sin conexión.
For applications in the field that work without a network and synchronise later. | Para aplicaciones de campo que trabajan sin red y sincronizan después.
! Ignoring conflicts. CouchDB picks a winner and keeps the others, but you must resolve them. | Ignorar conflictos. CouchDB elige un ganador y guarda los demás, pero tú debes resolverlos.
? What must you send to update a document? | ¿Qué debes enviar para actualizar un documento?
+ Its current revision, _rev | Su revisión actual, _rev
- Your password twice | Tu contraseña dos veces
- The entire database | Toda la base
= If somebody changed it earlier, you receive 409 instead of overwriting. | Si alguien lo cambió antes, recibes 409 en vez de sobrescribir.

# Redis
A server that keeps data structures in memory: texts, hashes, lists, sets and streams. | Un servidor que guarda estructuras de datos en memoria: textos, hashes, listas, conjuntos y streams.
Used for cache, sessions, counters, limits and short locks. | Se usa para caché, sesiones, contadores, límites y bloqueos cortos.
>txt
SET session:9f2c "7" EX 1800
INCR hits:2026-12-23
<
! KEYS * in production. It blocks everyone while it reads all. Use SCAN. | KEYS * en producción. Bloquea a todos mientras lee todo. Usa SCAN.
? Memory fills up and no eviction policy is set. What happens to new writes? | La memoria se llena y no hay política de expulsión. ¿Qué pasa con las escrituras?
+ They return an error | Devuelven un error
- They go to disk | Van al disco
- The oldest key leaves | Sale la clave más vieja
= The default noeviction policy refuses. Choose the policy for your use. | La política noeviction por defecto las rechaza. Elige la adecuada a tu uso.

# Memcached
A simple in-memory cache: key, value and expiry, with several threads. | Una caché en memoria sencilla: clave, valor y caducidad, con varios hilos.
Enough when you only need to keep results for a while. | Suficiente si solo necesitas guardar resultados un tiempo.
! Storing the only copy of something there. It disappears on restart. | Guardar ahí la única copia de algo. Desaparece al reiniciar.
? You need sorted rankings and lists. Memcached or Redis? | Necesitas clasificaciones ordenadas y listas. ¿Memcached o Redis?
+ Redis
- Memcached
- Neither can | Ninguno puede
= Memcached only knows opaque values. | Memcached solo conoce valores opacos.

# DynamoDB
AWS’s managed key and document database. You access by partition key, and optionally by a sort key. | La base gestionada de clave y documento de AWS. Accedes por clave de partición y, si quieres, de orden.
Stable times at very large sizes, without servers to look after. | Tiempos estables a tamaños enormes, sin servidores que cuidar.
! Using Scan as a normal query. It reads and charges for the whole table. | Usar Scan como consulta normal. Lee y cobra toda la tabla.
? Every record of today has the same partition key. What happens? | Todos los registros de hoy tienen la misma clave de partición. ¿Qué ocurre?
+ One partition receives all the load | Una partición recibe toda la carga
- It becomes faster | Va más rápido
- Nothing | Nada
= A good key spreads the traffic. | Una buena clave reparte el tráfico.

# Firebase
Google’s platform for apps: real-time databases, sign-in, files and notifications, used directly from the client. | La plataforma de Google para apps: bases en tiempo real, acceso, archivos y notificaciones, usadas desde el cliente.
Launch a prototype without your own backend. | Lanza un prototipo sin backend propio.
! Leaving the security rules in test mode. Anybody can read or erase everything. | Dejar las reglas de seguridad en modo prueba. Cualquiera puede leer o borrar todo.
? If there is no backend, who decides what each user may read? | Si no hay backend, ¿quién decide qué puede leer cada usuario?
+ The security rules | Las reglas de seguridad
- The app | La app
- Nobody needs to | No hace falta nadie
= The app is in the user’s hands. The rules run on the server. | La app está en manos del usuario. Las reglas corren en el servidor.

# RethinkDB
A document database that sends changes to those who listen, through changefeeds. | Una base de documentos que envía los cambios a quien escucha, mediante changefeeds.
Interesting for its idea. Its company closed in 2016 and a community maintains it. | Interesante por su idea. Su empresa cerró en 2016 y la mantiene una comunidad.
! Choosing a database without checking how active the project is. | Elegir una base sin revisar cuán activo está el proyecto.
? Which modern option gives something similar with PostgreSQL? | ¿Qué opción moderna da algo parecido con PostgreSQL?
+ LISTEN/NOTIFY or logical replication | LISTEN/NOTIFY o replicación lógica
- A larger disk | Un disco más grande
- VACUUM
= Both tell others that something changed. | Ambas avisan a otros de que algo cambió.

# Influx DB
A database for time series: measurements with a time, tags and values. | Una base para series de tiempo: mediciones con instante, etiquetas y valores.
For sensors and metrics: many writes and queries by time range. | Para sensores y métricas: muchas escrituras y consultas por rango de tiempo.
! User ids as tags. Millions of series exhaust memory in many versions. | Ids de usuario como etiquetas. Millones de series agotan la memoria en muchas versiones.
? Which data suits it? | ¿Qué datos le convienen?
+ Temperature every ten seconds | La temperatura cada diez segundos
- Invoices with their lines | Facturas con sus líneas
- User passwords | Contraseñas de usuarios
= They arrive in order, hardly change, and are summarised by time. | Llegan en orden, casi no cambian y se resumen por tiempo.

# TimescaleDB
A PostgreSQL extension that splits tables by time automatically and compresses the old part. | Una extensión de PostgreSQL que parte tablas por tiempo automáticamente y comprime lo antiguo.
You keep SQL, joins and your tools, with measurements at scale. | Conservas SQL, joins y tus herramientas, con mediciones a gran escala.
>sql
SELECT create_hypertable('readings', 'time');
SELECT time_bucket('1 hour', time) AS hour, avg(value)
FROM readings GROUP BY hour ORDER BY hour;
<
! Queries without a time range. They open every piece. | Consultas sin rango de tiempo. Abren todos los trozos.
? How do you remove data older than 90 days cheaply? | ¿Cómo quitas barato los datos de más de 90 días?
+ Dropping whole chunks | Eliminando chunks enteros
- DELETE row by row | DELETE fila por fila
- Restarting | Reiniciando
= Removing a complete piece is almost immediate. | Quitar un trozo completo es casi inmediato.

# Cassandra
A distributed wide-column database without a main node. Writes scale by adding machines. | Una base distribuida de columnas anchas sin nodo principal. Las escrituras escalan añadiendo máquinas.
For huge volumes of events, with availability first. | Para volúmenes enormes de eventos, con la disponibilidad primero.
! Designing tables by entity. Here you design one table per query. | Diseñar tablas por entidad. Aquí se diseña una tabla por consulta.
? There are 3 copies, you write to 2 and read from 2. What do you gain? | Hay 3 copias, escribes en 2 y lees de 2. ¿Qué ganas?
+ Reads meet at least one copy with the last write | La lectura toca al menos una copia con la última escritura
- Half the disk | La mitad del disco
- Joins
= 2 + 2 is greater than 3, so both groups share a node. | 2 + 2 es mayor que 3; ambos grupos comparten un nodo.

# ScyllaDB
A database compatible with Cassandra, written in C++ with one piece of data per core. | Una base compatible con Cassandra, escrita en C++ con una parte de los datos por núcleo.
Less latency variation, since it has no JVM garbage collector. | Menos variación de latencia, pues no tiene recolector de basura de la JVM.
! Expecting it to correct a bad partition key. The model is the same. | Esperar que corrija una mala clave de partición. El modelo es el mismo.
? You know how to model for Cassandra. What changes with ScyllaDB? | Sabes modelar para Cassandra. ¿Qué cambia con ScyllaDB?
+ Mostly operation and performance | Sobre todo la operación y el rendimiento
- The entire query language | Todo el lenguaje de consulta
- It becomes relational | Se vuelve relacional
= It uses the same language, CQL, and the same drivers. | Usa el mismo lenguaje, CQL, y los mismos drivers.

# ClickHouse
A columnar database for analysis: it reads only the columns you ask for and summarises billions of rows. | Una base columnar para análisis: lee solo las columnas que pides y resume miles de millones de filas.
For reports and events, beside your transactional database. | Para informes y eventos, junto a tu base transaccional.
! Inserting row by row. Send batches of thousands. | Insertar fila a fila. Envía lotes de miles.
? Which task suits it badly? | ¿Qué tarea le va mal?
+ Changing one order many times per second | Cambiar un pedido muchas veces por segundo
- Adding sales by country | Sumar ventas por país
- Counting visits | Contar visitas
= It is made for appending and summarising, not for small changes. | Está hecha para añadir y resumir, no para cambios pequeños.

# Neo4j
A graph database: nodes, relations with a type, and a language called Cypher. | Una base de grafos: nodos, relaciones con tipo y un lenguaje llamado Cypher.
For questions about paths: recommendations, fraud, permissions. | Para preguntas sobre caminos: recomendaciones, fraude, permisos.
>txt
MATCH (a:Person {name:'Ana'})-[:FRIEND*2]-(x:Person)
WHERE x <> a
RETURN DISTINCT x.name
<
! Unlimited paths, such as [:FRIEND*]. They can cross the full graph. | Caminos sin límite, como [:FRIEND*]. Pueden recorrer todo el grafo.
? What does FRIEND*2 look for? | ¿Qué busca FRIEND*2?
+ People two steps away | Personas a dos pasos
- Two friends only | Solo dos amigos
- Friends with two names | Amigos con dos nombres
= The number is the length of the path. | El número es la longitud del camino.

# AWS Neptune
AWS’s managed graph database, with the languages Gremlin, openCypher and SPARQL. | La base de grafos gestionada de AWS, con los lenguajes Gremlin, openCypher y SPARQL.
Graphs without managing servers, inside your private network. | Grafos sin administrar servidores, dentro de tu red privada.
! Trying to connect from your laptop. It normally lives inside a VPC. | Intentar conectar desde tu portátil. Normalmente vive dentro de una VPC.
? What do you accept when you choose a managed service like this? | ¿Qué aceptas al elegir un servicio gestionado así?
+ Less operation and more dependence on the provider | Menos operación y más dependencia del proveedor
- Free use | Uso gratuito
- No permissions | Ningún permiso
= An open query language reduces that dependence. | Un lenguaje de consulta abierto reduce esa dependencia.

# DGraph
A distributed graph database with its own query language and GraphQL support. | Una base de grafos distribuida con su propio lenguaje de consulta y soporte de GraphQL.
For graphs that do not fit on one machine. | Para grafos que no caben en una máquina.
! Choosing distribution before needing it. | Elegir distribución antes de necesitarla.
? Your graph has 50,000 relations. What is reasonable? | Tu grafo tiene 50 000 relaciones. ¿Qué es razonable?
+ Recursive queries in PostgreSQL | Consultas recursivas en PostgreSQL
- A cluster of 20 nodes | Un clúster de 20 nodos
- It cannot be stored | No se puede guardar
= WITH RECURSIVE resolves that size without another system. | WITH RECURSIVE resuelve ese tamaño sin otro sistema.

# Search Engines
Systems that prepare an inverted index: for each word, the documents that contain it. | Sistemas que preparan un índice invertido: por cada palabra, los documentos que la contienen.
They find by relevance, with typing mistakes, synonyms and filters. | Encuentran por relevancia, con errores de escritura, sinónimos y filtros.
>java
var docs = List.of("red shoes", "blue shoes", "red hat");
var index = new TreeMap<String, List<Integer>>();
for (int i = 0; i < docs.size(); i++)
    for (var w : docs.get(i).split(" ")) index.computeIfAbsent(w, k -> new ArrayList<>()).add(i);
System.out.println(index); // {blue=[1], hat=[2], red=[0, 2], shoes=[0, 1]}
<
! LIKE '%text%' over a million rows. A normal index does not help. | LIKE '%texto%' sobre un millón de filas. Un índice normal no ayuda.
? Where should the original data live? | ¿Dónde debe vivir el dato original?
+ In your main database | En tu base principal
- Only in the search engine | Solo en el buscador
- In the browser | En el navegador
= The index is a copy that you can rebuild. | El índice es una copia que puedes reconstruir.

# Elasticsearch
A distributed search engine over Lucene, with a JSON API. Also used for logs and aggregations. | Un buscador distribuido sobre Lucene, con API JSON. También se usa para logs y agregaciones.
Full-text search with relevance over large volumes. | Búsqueda de texto con relevancia sobre grandes volúmenes.
>txt
GET /products/_search
{ "query": { "match": { "title": { "query": "red shoos", "fuzziness": "AUTO" } } } }
<
! Letting it guess field types. An id read as a number is hard to change later. | Dejar que adivine los tipos. Un id leído como número es difícil de cambiar después.
? You save a document and search at once, but it is missing. Why? | Guardas un documento y buscas al instante, pero falta. ¿Por qué?
+ The index refreshes about once per second | El índice se refresca cerca de una vez por segundo
- It was lost | Se perdió
- The query is in English | La consulta está en inglés
= It is near real time, not immediate. | Es casi en tiempo real, no inmediato.

# Solr
A veteran search engine from Apache, also over Lucene, with faceted search. | Un buscador veterano de Apache, también sobre Lucene, con búsqueda por facetas.
Present in catalogues, libraries and existing company systems. | Presente en catálogos, bibliotecas y sistemas existentes de empresas.
! Comparing it with Elasticsearch only by fame. Both use the same core. | Compararlo con Elasticsearch solo por fama. Ambos usan el mismo núcleo.
? What is a facet? | ¿Qué es una faceta?
+ A count of results by value, such as brand | Un recuento de resultados por valor, como la marca
- A type of server | Un tipo de servidor
- A backup | Un respaldo
= They are the side filters in a shop: Nike (12), Puma (7). | Son los filtros laterales de una tienda: Nike (12), Puma (7).

# HTTP Caching
Headers that let browsers and CDNs reuse an answer without asking you, or by asking only whether it changed. | Cabeceras que permiten a navegadores y CDN reutilizar una respuesta sin preguntarte, o preguntando solo si cambió.
The fastest request is the one that never arrives. | La petición más rápida es la que nunca llega.
>txt
Cache-Control: public, max-age=31536000, immutable   (app.4f3a.js)
Cache-Control: no-cache                              (index.html)
ETag: "v42"  ->  If-None-Match: "v42"  ->  304
<
! public on a page with personal data. A shared cache gives it to someone else. | public en una página con datos personales. Una caché compartida se la da a otra persona.
? What does no-cache mean? | ¿Qué significa no-cache?
+ It may be stored, but must be checked before use | Puede guardarse, pero hay que validarla antes de usarla
- It must never be stored | Nunca debe guardarse
- It lasts one year | Dura un año
= The one that forbids storing is no-store. | La que prohíbe guardar es no-store.

# Architectural Patterns
Known ways to divide a system: layers, hexagonal, events, services. Each one makes some changes easy and others hard. | Formas conocidas de dividir un sistema: capas, hexagonal, eventos, servicios. Cada una facilita unos cambios y dificulta otros.
They give names so a team can discuss alternatives. | Dan nombres para que un equipo discuta alternativas.
! Choosing the pattern before knowing the problem. | Elegir el patrón antes de conocer el problema.
? In hexagonal architecture, who depends on whom? | En arquitectura hexagonal, ¿quién depende de quién?
+ The database adapter on the domain | El adaptador de base de datos, del dominio
- The domain on the database | El dominio, de la base de datos
- Nobody on anybody | Nadie de nadie
= The rules stay clean and are tested without infrastructure. | Las reglas quedan limpias y se prueban sin infraestructura.

# Monolith
One application that is built and deployed as a unit. | Una aplicación que se construye y despliega como una unidad.
Simple calls, one transaction and one place to look. An excellent start. | Llamadas simples, una transacción y un lugar donde mirar. Un excelente comienzo.
! Confusing monolith with disorder. It can have modules with clear limits. | Confundir monolito con desorden. Puede tener módulos con límites claros.
? What signal suggests separating a part? | ¿Qué señal sugiere separar una parte?
+ It needs to scale or deploy at another pace | Necesita escalar o desplegarse a otro ritmo
- The code has 10,000 lines | El código tiene 10 000 líneas
- It is fashionable | Está de moda
= Separate for a need that you can measure. | Separa por una necesidad que puedas medir.

# Microservices
Small services that each own their data and are deployed separately. | Servicios pequeños que poseen sus datos y se despliegan por separado.
They let many teams advance without waiting for each other. | Permiten que muchos equipos avancen sin esperarse.
! Sharing one database among them. A column change breaks five services. | Compartir una base entre ellos. Un cambio de columna rompe cinco servicios.
? What do you lose when you divide an order and its payment into two services? | ¿Qué pierdes al dividir un pedido y su pago en dos servicios?
+ One transaction covering both | Una transacción que cubra ambos
- The use of HTTP | El uso de HTTP
- The tests | Las pruebas
= Now you need messages, compensation and idempotence. | Ahora necesitas mensajes, compensación e idempotencia.

# SOA
Service-oriented architecture: company functions offered as shared services, often through a central bus. | Arquitectura orientada a servicios: funciones de empresa ofrecidas como servicios compartidos, a menudo con un bus central.
The predecessor of microservices. Many large companies still work this way. | La antecesora de los microservicios. Muchas grandes empresas aún trabajan así.
! Putting business rules inside the bus. It becomes a point nobody dares to touch. | Poner reglas de negocio en el bus. Se vuelve un punto que nadie se atreve a tocar.
? What is a typical difference from microservices? | ¿Cuál es una diferencia típica con los microservicios?
+ Larger shared services and a smart bus | Servicios compartidos mayores y un bus inteligente
- It does not use a network | No usa red
- It is only for Java | Es solo para Java
= Microservices prefer smart services and simple pipes. | Los microservicios prefieren servicios inteligentes y tuberías simples.

# Service Mesh
A layer of proxies beside each service that handles encryption, retries and metrics between them. | Una capa de proxies junto a cada servicio que gestiona cifrado, reintentos y métricas entre ellos.
Uniform rules for dozens of services without changing their code. | Reglas uniformes para decenas de servicios sin cambiar su código.
! Installing one for three services. You add more machinery than you save. | Instalarla para tres servicios. Añades más maquinaria de la que ahorras.
? The mesh retries 3 times and your code also 3. How many attempts can there be? | La malla reintenta 3 veces y tu código también 3. ¿Cuántos intentos puede haber?
+ Up to 16 | Hasta 16
- 3
- 6
= Each side makes 1 + 3 attempts, and 4 × 4 is 16. Retry in one place. | Cada lado hace 1 + 3 intentos, y 4 × 4 son 16. Reintenta en un solo lugar.

# Serverless
You upload functions, and the provider starts them for each event and charges for use. | Subes funciones; el proveedor las arranca con cada evento y cobra por uso.
For irregular work: images, webhooks, nightly tasks. | Para trabajo irregular: imágenes, webhooks, tareas nocturnas.
! Opening one database connection per instance. A peak uses them all. | Abrir una conexión de base por instancia. Un pico las agota.
? What is a cold start? | ¿Qué es un arranque en frío?
+ The extra time to prepare a new instance | El tiempo extra de preparar una instancia nueva
- A server without heating | Un servidor sin calefacción
- A failed deployment | Un despliegue fallido
= It happens when no instance is ready. | Ocurre cuando no hay instancia lista.

# Twelve Factor Apps
Twelve practices for services that are easy to deploy: configuration outside the code, no local state, logs as a stream. | Doce prácticas para servicios fáciles de desplegar: configuración fuera del código, sin estado local, logs como flujo.
The same build goes from testing to production without changes. | El mismo artefacto va de pruebas a producción sin cambios.
! Saving uploaded files on the server’s disk. The next copy does not have them. | Guardar archivos subidos en el disco del servidor. La siguiente copia no los tiene.
? Where should the database password go? | ¿Dónde va la contraseña de la base?
+ In the environment or a secret manager | En el entorno o un gestor de secretos
- In the repository | En el repositorio
- In a comment | En un comentario
= The code can be public without exposing anything. | El código podría ser público sin exponer nada.

# Message Brokers
An intermediary that receives messages, keeps them and delivers them when the consumer can. | Un intermediario que recibe mensajes, los guarda y los entrega cuando el consumidor puede.
The one who sends does not wait, and a fallen consumer does not lose work. | Quien envía no espera y un consumidor caído no pierde trabajo.
! Assuming exactly one delivery. Repeated messages arrive. | Suponer una sola entrega. Llegan mensajes repetidos.
? How do you make a repeated message harmless? | ¿Cómo haces inofensivo un mensaje repetido?
+ Remember its id and ignore it the second time | Recordar su id e ignorarlo la segunda vez
- Turn off the broker | Apagar el broker
- Answer faster | Responder más rápido
= That is an idempotent consumer. | Eso es un consumidor idempotente.

# RabbitMQ
A broker with queues and exchanges that route each message by rules. | Un broker con colas y exchanges que dirigen cada mensaje según reglas.
Ideal for tasks: each message is done by one worker and then removed. | Ideal para tareas: cada mensaje lo hace un trabajador y luego se elimina.
! Confirming before doing the work. If you fall, the message is lost. | Confirmar antes de hacer el trabajo. Si caes, el mensaje se pierde.
? A message fails again and again. Where should it go? | Un mensaje falla una y otra vez. ¿A dónde debe ir?
+ To a dead letter queue | A una cola de mensajes muertos
- To the front of the queue for ever | Al frente de la cola para siempre
- To the browser | Al navegador
= It stops blocking the rest and you can examine it. | Deja de bloquear al resto y puedes examinarlo.

# Kafka
A distributed log: events are appended to partitions and stay there for days. Each group remembers how far it read. | Un registro distribuido: los eventos se añaden a particiones y quedan días. Cada grupo recuerda hasta dónde leyó.
Several systems read the same events, and a new one can start from the beginning. | Varios sistemas leen los mismos eventos y uno nuevo puede empezar desde el principio.
>java
int partitions = 3;
for (var key : List.of("order-1", "order-2", "order-1"))
    System.out.print(Math.floorMod(key.hashCode(), partitions) + " ");
System.out.println();
System.out.println("order-1".hashCode() == "order-1".hashCode()); // true
<
! More consumers than partitions in a group. The extra ones do nothing. | Más consumidores que particiones en un grupo. Los sobrantes no hacen nada.
? How do you keep the events of one order in order? | ¿Cómo mantienes en orden los eventos de un pedido?
+ Use the order id as the key | Usar el id del pedido como clave
- Use one topic per event | Usar un topic por evento
- Send them slowly | Enviarlos despacio
= The same key goes to the same partition, and order is guaranteed there. | La misma clave va a la misma partición, y allí se garantiza el orden.

# LXC
Linux containers that behave like a light machine with its own system, not like one packaged application. | Contenedores de Linux que se comportan como una máquina ligera con su sistema, no como una aplicación empaquetada.
Useful for laboratories and separate environments on one server. | Útiles para laboratorios y entornos separados en un servidor.
! Treating them as a virtual machine for security. They share the kernel. | Tratarlos como máquina virtual en seguridad. Comparten el kernel.
? What do LXC and Docker share? | ¿Qué comparten LXC y Docker?
+ Kernel namespaces and cgroups | Namespaces y cgroups del kernel
- The image format | El formato de imagen
- The company | La empresa
= The same kernel tools with a different purpose. | Las mismas herramientas del kernel con distinto propósito.

# Building For Scale
Preparing a system so that more load is resolved with more resources, not with a rewrite. | Preparar un sistema para que más carga se resuelva con más recursos, no reescribiendo.
Begin by finding the current bottleneck. | Empieza hallando el cuello de botella actual.
! Building for a million users when you have a hundred. | Construir para un millón de usuarios cuando tienes cien.
? You double the application servers and nothing improves. What does it suggest? | Duplicas los servidores de aplicación y nada mejora. ¿Qué sugiere?
+ The limit is elsewhere, perhaps the database | El límite está en otro lado, quizá la base
- You need ten times more | Necesitas diez veces más
- The language is slow | El lenguaje es lento
= Adding capacity helps only at the bottleneck. | Añadir capacidad solo ayuda en el cuello de botella.

# Graceful Degradation
Continuing to give the essential when a secondary part fails. | Seguir dando lo esencial cuando falla una parte secundaria.
If recommendations fail, the shop shows popular products and keeps selling. | Si fallan las recomendaciones, la tienda muestra productos populares y sigue vendiendo.
>kt
fun recommended(): List<String> = error("service down")
val shown = runCatching { recommended() }.getOrDefault(listOf("popular 1", "popular 2"))
println(shown) // [popular 1, popular 2]
<
! Hiding the failure without recording it. Nobody will repair it. | Ocultar el fallo sin registrarlo. Nadie lo reparará.
? Which part must not be replaced by an invented value? | ¿Qué parte no debe sustituirse por un valor inventado?
+ The balance of an account | El saldo de una cuenta
- Suggested articles | Artículos sugeridos
- An avatar | Un avatar
= A false balance is worse than an honest error. | Un saldo falso es peor que un error honesto.

# Throttling
Limiting how many requests are accepted from someone in a period. The rest receive 429. | Limitar cuántas peticiones se aceptan de alguien en un período. El resto recibe 429.
One client cannot use the capacity of all. | Un cliente no puede gastar la capacidad de todos.
>java
int tokens = 3; // capacity of the bucket
var out = new ArrayList<Integer>();
for (int i = 0; i < 5; i++) out.add(tokens-- > 0 ? 200 : 429);
System.out.println(out); // [200, 200, 200, 429, 429]
<
! Counting in the memory of each server. With four servers the limit is four times larger. | Contar en la memoria de cada servidor. Con cuatro servidores el límite es cuatro veces mayor.
? Which header tells the client when to return? | ¿Qué cabecera dice al cliente cuándo volver?
+ Retry-After
- Content-Type
- ETag
= A good client waits that time. | Un buen cliente espera ese tiempo.

# Backpressure
The one that receives tells the one that sends to slow down, instead of filling up until it falls. | Quien recibe dice a quien envía que frene, en vez de llenarse hasta caer.
Bounded queues keep memory and waiting times under control. | Las colas acotadas mantienen bajo control la memoria y las esperas.
>java
var q = new ArrayBlockingQueue<Integer>(2);
System.out.println(q.offer(1) + " " + q.offer(2) + " " + q.offer(3)); // true true false
<
! Unbounded queues. They hide the problem until memory ends. | Colas sin límite. Ocultan el problema hasta agotar la memoria.
? The bounded queue is full. Which is a valid answer? | La cola acotada está llena. ¿Cuál es una respuesta válida?
+ Reject or make the producer wait | Rechazar o hacer esperar al productor
- Enlarge it for ever | Ampliarla para siempre
- Delete the database | Borrar la base de datos
= Saying no early is cheaper than failing late. | Decir no pronto cuesta menos que fallar tarde.

# Loadshifting
Moving work that is not urgent to moments or places with less load. | Mover trabajo no urgente a momentos o lugares con menos carga.
Reports at night leave the day for customers. | Los informes de noche dejan el día para los clientes.
! Scheduling everything at 00:00. You have created a new peak. | Programarlo todo a las 00:00. Has creado un pico nuevo.
? Which task can be moved? | ¿Qué tarea puede moverse?
+ The monthly report | El informe mensual
- Validating a payment | Validar un pago
- Signing in | Iniciar sesión
= Nobody is waiting for it at that moment. | Nadie lo espera en ese momento.

# Circuit Breaker
It stops calling a service that keeps failing, waits, and then tries again with a few calls. | Deja de llamar a un servicio que falla seguido, espera y vuelve a probar con pocas llamadas.
You answer quickly, and the other service can recover. | Respondes rápido y el otro servicio puede recuperarse.
>kt
var failures = 0; var called = 0
fun call(): String {
    if (failures >= 3) return "open"
    called++; failures++; return "failed"
}
println(List(5) { call() }) // [failed, failed, failed, open, open]
println(called) // 3
<
! Counting a 404 as a failure of the service. It answered well. | Contar un 404 como fallo del servicio. Respondió bien.
? What does the half-open state do? | ¿Qué hace el estado semiabierto?
+ Lets a few calls through to test | Deja pasar pocas llamadas para probar
- Lets half of the data through | Deja pasar la mitad de los datos
- Closes the program | Cierra el programa
= If they work, it closes and normal traffic returns. | Si funcionan, se cierra y vuelve el tráfico normal.

# Observability
Being able to answer new questions about the system from what it emits: logs, metrics and traces. | Poder responder preguntas nuevas sobre el sistema con lo que emite: logs, métricas y trazas.
You find a failure nobody had foreseen without publishing new code. | Hallas un fallo que nadie previó sin publicar código nuevo.
! Three tools without a common id. You cannot pass from one to another. | Tres herramientas sin un id común. No puedes pasar de una a otra.
? Which signal shows where one slow request spent its time? | ¿Qué señal muestra dónde gastó el tiempo una petición lenta?
+ A trace | Una traza
- A counter | Un contador
- The version | La versión
= It divides the request into steps with their duration. | Divide la petición en pasos con su duración.

# Instrumentation
Adding to the code what is needed to emit signals: timers, counters, spans. | Añadir al código lo necesario para emitir señales: cronómetros, contadores, spans.
OpenTelemetry does much of it automatically and works with many tools. | OpenTelemetry hace mucho automáticamente y sirve con muchas herramientas.
! Recording passwords, tokens or cards. | Registrar contraseñas, tokens o tarjetas.
? What do you instrument first? | ¿Qué instrumentas primero?
+ Incoming requests and calls to other systems | Las peticiones entrantes y llamadas a otros sistemas
- Every line | Cada línea
- Only the errors | Solo los errores
= At those edges you see volume, errors and duration. | En esos bordes ves volumen, errores y duración.

# Telemetry
The data that a system sends about itself, and the path it follows: emit, collect, store. | Los datos que un sistema envía sobre sí mismo y su camino: emitir, recoger, guardar.
A collector in the middle filters, samples and changes destination without touching the application. | Un colector en medio filtra, muestrea y cambia el destino sin tocar la aplicación.
! Keeping everything for ever. The cost may exceed that of the service. | Guardarlo todo para siempre. El coste puede superar al del servicio.
? You keep 10% of the traces. Which should always be kept? | Guardas el 10% de las trazas. ¿Cuáles conviene conservar siempre?
+ Those with errors or very slow | Las que tienen errores o son muy lentas
- The shortest | Las más cortas
- Those from Monday | Las del lunes
= They are the ones you will want to read. | Son las que querrás leer.

# Monitoring
Watching known measures and alerting when they leave their range. | Vigilar medidas conocidas y avisar cuando salen de su rango.
Four are enough to begin: latency, traffic, errors and saturation. | Cuatro bastan para empezar: latencia, tráfico, errores y saturación.
! Alerts that require no action. People learn to ignore them all. | Alertas que no exigen acción. La gente aprende a ignorarlas todas.
? Which alert deserves to wake someone? | ¿Qué alerta merece despertar a alguien?
+ 5% of payments are failing | Falla el 5% de los pagos
- CPU at 71% for a minute | CPU al 71% durante un minuto
- A new user | Un usuario nuevo
= Alert on what users suffer, and investigate causes afterwards. | Alerta por lo que sufren los usuarios y luego investiga las causas.
