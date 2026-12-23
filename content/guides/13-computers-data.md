# How Computers Work
A processor follows instructions, memory holds what is in use, storage keeps what must last, and devices bring data in and out. | Un procesador sigue instrucciones, la memoria guarda lo que está en uso, el almacenamiento lo que debe durar y los dispositivos traen y llevan datos.
Every slow request waits for one of the four: processor, memory, disk or network. | Toda petición lenta espera a uno de los cuatro: procesador, memoria, disco o red.
>txt
one processor step      1 second   (if we stretch time)
read main memory        ~4 minutes
read a fast SSD         ~2 days
message across an ocean ~5 years
<
! Buying a faster processor when the program is waiting for the disk. | Comprar un procesador más rápido cuando el programa espera al disco.
? What is lost when the power goes out? | ¿Qué se pierde al cortarse la luz?
+ What was only in memory | Lo que estaba solo en memoria
- What was on disk | Lo que estaba en disco
- Nothing | Nada
= That is why databases write to disk before they say “saved”. | Por eso las bases de datos escriben en disco antes de decir «guardado».

# How CPU Executes Programs
A loop: fetch an instruction, decode it, execute it, store the result. A program is a long list of these tiny instructions. | Un ciclo: traer una instrucción, decodificarla, ejecutarla y guardar el resultado. Un programa es una larga lista de instrucciones diminutas.
Your code is translated first. Kotlin becomes bytecode, and the JVM turns the busy parts into machine code. | Tu código se traduce antes. Kotlin pasa a bytecode y la JVM convierte las partes activas en código máquina.
>txt
total = price * 3
LOAD  R1, price
MUL   R1, R1, 3
STORE total, R1
<
! Measuring speed in the first second. The JVM has not compiled the hot code yet. | Medir la velocidad en el primer segundo. La JVM aún no ha compilado el código activo.
? One line of Kotlin equals… | Una línea de Kotlin equivale a…
+ Often several machine instructions | A menudo varias instrucciones de máquina
- Exactly one instruction | Exactamente una instrucción
- No instructions | Ninguna instrucción
= Read, compute and store are separate steps. That is why count++ can be interrupted. | Leer, calcular y guardar son pasos distintos. Por eso count++ puede interrumpirse.

# How Computers Calculate
Everything is bits, 0 or 1. Small circuits called gates combine them, and gates together can add and compare. | Todo son bits, 0 o 1. Circuitos pequeños llamados puertas los combinan, y juntas pueden sumar y comparar.
Numbers have a fixed size. A 32-bit Int ends at 2,147,483,647 and then wraps round. | Los números tienen tamaño fijo. Un Int de 32 bits acaba en 2.147.483.647 y luego da la vuelta.
>kt
println(5.toString(2)) // 101
println(Int.MAX_VALUE + 1) // -2147483648
<
! Using Int for an identifier or for cents that will grow. | Usar Int para un identificador o para céntimos que van a crecer.
? What is binary 110 in decimal? | ¿Qué es 110 binario en decimal?
+ 6
- 110
- 3
= 4 plus 2 plus 0. | 4 más 2 más 0.

# Bitwise Operators
They work on each bit: and keeps common ones, or joins them, xor marks differences, and shifts move everything left or right. | Actúan en cada bit: and deja los comunes, or los une, xor marca diferencias y los desplazamientos mueven todo a un lado.
Used for permission flags, network masks and compact storage. Linux file modes such as 754 are bits. | Se usan en permisos, máscaras de red y almacenamiento compacto. Los modos de Linux como 754 son bits.
>kt
val READ = 4; val WRITE = 2
val mine = READ or WRITE
println(mine) // 6
println(mine and WRITE != 0) // true
println(1 shl 10) // 1024
<
! Writing flags where a clear set of names would do. Save bits only when it matters. | Usar bits donde bastaba un conjunto de nombres. Ahorra bits solo cuando importe.
? Permissions are 5 (binary 101): read 4, write 2, execute 1. Can it write? | Los permisos son 5 (binario 101): leer 4, escribir 2, ejecutar 1. ¿Puede escribir?
+ No
- Yes | Sí
- Only at night | Solo de noche
= The middle bit is 0. | El bit del medio es 0.

# Registers and RAM
Registers are a few tiny boxes inside the processor. RAM is far larger and much slower to reach. | Los registros son unas pocas cajas dentro del procesador. La RAM es mucho mayor y mucho más lenta de alcanzar.
When RAM fills up, the system moves pages to disk and everything crawls. Containers are killed at their limit instead. | Si la RAM se llena, el sistema mueve páginas al disco y todo se arrastra. A los contenedores se les mata al llegar al límite.
! Giving the JVM heap all the memory of a container. Threads and buffers need space too. | Dar al heap de la JVM toda la memoria del contenedor. Los hilos y búferes también necesitan espacio.
? Why does a processor copy a value into a register? | ¿Por qué el procesador copia un valor a un registro?
+ It can only calculate on what is close | Solo calcula con lo que tiene cerca
- To save it for ever | Para guardarlo siempre
- To share it with other machines | Para compartirlo con otras máquinas
= Arithmetic happens inside, not in RAM. | La aritmética ocurre dentro, no en la RAM.

# CPU Cache
Small, very fast memory between the processor and RAM. It loads neighbours together, usually 64 bytes at a time. | Memoria pequeña y muy rápida entre el procesador y la RAM. Carga vecinos juntos, normalmente de 64 en 64 bytes.
Reading memory in order can be many times faster than jumping around, with the same Big O. | Leer la memoria en orden puede ser muchas veces más rápido que saltar, con el mismo Big O.
>txt
grid[row][0], grid[row][1], grid[row][2]   neighbours: already in cache
grid[0][col], grid[1][col], grid[2][col]   a jump each time: back to RAM
<
! Optimising for it before measuring. In most services the database is the slow part. | Optimizar para ella antes de medir. En casi todo servicio lo lento es la base de datos.
? Why does an array usually beat a linked list when reading it all? | ¿Por qué un arreglo suele ganar a una lista enlazada al leerlo todo?
+ Its elements are neighbours in memory | Sus elementos son vecinos en memoria
- It has fewer elements | Tiene menos elementos
- It is sorted | Está ordenado
= One load brings several of the next values. | Una carga trae varios de los siguientes valores.

# Floating Point Math
Decimals stored in binary with limited digits. 0.1 has no exact form, so tiny errors appear. | Decimales guardados en binario con dígitos limitados. 0,1 no tiene forma exacta, así que aparecen errores mínimos.
Fine for physics and averages. For money use whole cents or BigDecimal. | Bien para física y promedios. Para dinero usa céntimos enteros o BigDecimal.
>kt
println(0.1 + 0.2) // 0.30000000000000004
println(java.math.BigDecimal("0.1") + java.math.BigDecimal("0.2")) // 0.3
println(10 + 20) // 30
<
! Comparing two decimals with ==. Ask whether they are close enough. | Comparar dos decimales con ==. Pregunta si están bastante cerca.
? How should a price be stored? | ¿Cómo se guarda un precio?
+ As whole cents | En céntimos enteros
- As a Double | Como Double
- As a Float, to save space | Como Float, para ahorrar espacio
= Whole numbers do not drift when you add thousands of them. | Los enteros no se desvían al sumar miles.

# Endianness
The order of the bytes in a number. Big-endian puts the largest part first, little-endian the smallest. | El orden de los bytes de un número. Big-endian pone primero la parte mayor; little-endian, la menor.
Network protocols use big-endian, and most processors little-endian. It matters only when you read raw bytes. | Los protocolos de red usan big-endian y casi todo procesador little-endian. Importa solo al leer bytes crudos.
>kt
import java.nio.ByteBuffer
import java.nio.ByteOrder
fun hex(o: ByteOrder) = ByteBuffer.allocate(4).order(o).putInt(258).array().toList()
println(hex(ByteOrder.BIG_ENDIAN)) // [0, 0, 1, 2]
println(hex(ByteOrder.LITTLE_ENDIAN)) // [2, 1, 0, 0]
<
! Reading a file from another system without checking the order. 1 becomes 16,777,216. | Leer un archivo de otro sistema sin revisar el orden. 1 se convierte en 16.777.216.
? Bytes 01 00 in little-endian are… | Los bytes 01 00 en little-endian son…
+ 1
- 256
- 100
= The first byte is the small part. | El primer byte es la parte pequeña.

# Character Encodings
Rules that turn letters into bytes. ASCII has 128 English characters. Unicode numbers every character, and UTF-8 stores each in 1 to 4 bytes. | Reglas que convierten letras en bytes. ASCII tiene 128 caracteres ingleses. Unicode numera todos y UTF-8 guarda cada uno en 1 a 4 bytes.
Use UTF-8 everywhere: files, database and HTTP. Names have accents and people send emoji. | Usa UTF-8 en todo: archivos, base de datos y HTTP. Los nombres llevan tildes y la gente envía emojis.
>kt
println("año".length) // 3
println("año".toByteArray(Charsets.UTF_8).size) // 4
println("ñ".toByteArray(Charsets.UTF_8).toString(Charsets.ISO_8859_1)) // Ã±
<
! Cutting text by bytes. You may split a letter in two. | Cortar texto por bytes. Puedes partir una letra en dos.
? A page shows “EspaÃ±a”. What happened? | Una página muestra «EspaÃ±a». ¿Qué pasó?
+ UTF-8 was read as another encoding | Se leyó UTF-8 como otra codificación
- The database lost data | La base de datos perdió datos
- The font is missing | Falta la fuente
= The bytes are right. The reader used the wrong rule. | Los bytes están bien. El lector usó la regla equivocada.

# Processes vs Threads
A process is a running program with its own memory. Threads live inside it and share that memory. | Un proceso es un programa en marcha con su propia memoria. Los hilos viven dentro y comparten esa memoria.
If a process dies the others go on. Threads are cheaper, but one can spoil the data of another. | Si un proceso muere, los demás siguen. Los hilos son más baratos, pero uno puede estropear los datos de otro.
>kt
var shared = 0
val t = Thread { shared = 7 }
t.start(); t.join()
println(shared) // 7
<
! Sharing a normal list between threads with no protection. | Compartir una lista normal entre hilos sin protección.
? Two services must not be able to crash each other. What separates them? | Dos servicios no deben poder tumbarse entre sí. ¿Qué los separa?
+ Different processes | Procesos distintos
- Different threads | Hilos distintos
- Different classes | Clases distintas
= The system gives each process its own memory. | El sistema da a cada proceso su propia memoria.

# Process Forking
On Unix, fork makes a copy of the current process. The child then usually replaces itself with another program using exec. | En Unix, fork copia el proceso actual. Luego el hijo suele reemplazarse por otro programa con exec.
The shell does it for every command. Memory is shared until one writes, so the copy is cheap. | La terminal lo hace con cada comando. La memoria se comparte hasta que uno escribe, así que copiar es barato.
>sh
echo "shell $$"
( echo "still $$, but the child is $BASHPID" )
<
! Forking inside a loop without waiting for the children. The process table fills up. | Hacer fork en un bucle sin esperar a los hijos. La tabla de procesos se llena.
? What does fork return to the parent? | ¿Qué devuelve fork al padre?
+ The number of the child process | El número del proceso hijo
- Always 0 | Siempre 0
- The program name | El nombre del programa
= The child receives 0, and that is how each knows its role. | El hijo recibe 0; así cada uno sabe su papel.

# Memory Management
Deciding when to take memory and when to give it back. The stack cleans itself when a function ends; the heap needs a collector, an owner or a programmer. | Decidir cuándo tomar memoria y cuándo devolverla. La pila se limpia al acabar la función; el heap necesita un recolector, un dueño o un programador.
Java and Kotlin collect garbage, Rust uses owners, C asks you. Leaks exist in all of them. | Java y Kotlin recolectan basura, Rust usa dueños y C te lo pide a ti. En todos hay fugas.
! Believing a garbage collector prevents leaks. A static list that only grows keeps everything alive. | Creer que un recolector evita las fugas. Una lista estática que solo crece mantiene todo vivo.
? When can the collector free an object? | ¿Cuándo puede liberar un objeto el recolector?
+ When nothing in use can reach it | Cuando nada en uso puede llegar a él
- After one minute | Tras un minuto
- When it is large | Cuando es grande
= Reachability decides, not age. | Decide si es alcanzable, no la edad.

# Scheduling Algorithms
How the system shares the processor: in order of arrival, shortest first, by turns, or by priority. | Cómo reparte el sistema el procesador: por orden de llegada, primero el más corto, por turnos o por prioridad.
Your job queues need the same decision. One huge report should not hold up a hundred small emails. | Tus colas de trabajo piden la misma decisión. Un informe enorme no debe frenar cien correos pequeños.
>txt
jobs: A=10  B=1  C=1        average wait
arrival order  A B C        (0+10+11)/3 = 7
shortest first B C A        (0+1+2)/3  = 1
<
! Pure priority without ageing. Low-priority work may never run. | Prioridad pura sin envejecimiento. El trabajo de baja prioridad quizá nunca corra.
? What does round robin give? | ¿Qué ofrece el reparto por turnos?
+ A small slice to each one in turn | Una porción pequeña a cada uno por turno
- All the time to the first | Todo el tiempo al primero
- Priority to the largest | Prioridad al más grande
= Everybody advances, so the system feels responsive. | Todos avanzan, así que el sistema responde.

# CPU Interrupts
A signal that says “stop, something needs you”: a key was pressed, a packet arrived, a timer ended. | Una señal que dice «para, algo te necesita»: se pulsó una tecla, llegó un paquete, acabó un temporizador.
Thanks to them the processor does not keep asking. Event loops and epoll bring the same idea to servers. | Gracias a ellas el procesador no pregunta sin parar. Los bucles de eventos y epoll llevan esa idea a los servidores.
! Asking in a tight loop whether something is ready. It burns a whole core doing nothing. | Preguntar en un bucle cerrado si algo está listo. Quema un núcleo entero sin hacer nada.
? What happens to the program that was running? | ¿Qué pasa con el programa que estaba corriendo?
+ It is paused and continues later | Se pausa y sigue después
- It is closed | Se cierra
- It starts again | Empieza de nuevo
= Its state is saved before the signal is handled. | Su estado se guarda antes de atender la señal.

# Concurrency in Multiple Cores
Several cores really work at the same time. Each has its own cache, so they must agree on shared values. | Varios núcleos trabajan de verdad a la vez. Cada uno tiene su caché, así que deben ponerse de acuerdo en los valores compartidos.
The part that cannot be divided sets the limit. With 10% in sequence you never get past 10 times faster. | La parte que no se divide pone el límite. Con un 10 % en secuencia nunca pasas de 10 veces más rápido.
>kt
val total = java.util.stream.IntStream.rangeClosed(1, 1000).parallel().sum()
println(total) // 500500
fun speedup(serial: Double, cores: Int) = 1 / (serial + (1 - serial) / cores)
println(speedup(0.5, 1_000_000) < 2) // true
<
! Adding threads to work that waits for one lock. They only queue faster. | Añadir hilos a un trabajo que espera un solo candado. Solo hacen fila más rápido.
? Half of a job cannot be divided. What is the best possible speedup? | La mitad de un trabajo no se puede dividir. ¿Cuál es la mejor mejora posible?
+ 2 times | 2 veces
- As many times as cores | Tantas como núcleos
- 50 times | 50 veces
= The fixed half always remains. | La mitad fija siempre queda.

# Locks, Mutexes and Semaphores
A mutex lets one thread in at a time. A semaphore lets in up to N. Both protect something shared. | Un mutex deja entrar a un hilo cada vez. Un semáforo deja entrar hasta N. Ambos protegen algo compartido.
Use a mutex for a balance and a semaphore to allow at most ten calls to a weak service. | Usa un mutex para un saldo y un semáforo para permitir como máximo diez llamadas a un servicio débil.
>java
var lock = new java.util.concurrent.locks.ReentrantLock(); int[] sold = {0};
Runnable sell = () -> { for (int i = 0; i < 1000; i++) { lock.lock(); try { sold[0]++; } finally { lock.unlock(); } } };
var a = new Thread(sell); var b = new Thread(sell); a.start(); b.start(); a.join(); b.join();
System.out.println(sold[0]); // 2000
<
! Forgetting to release it when an error happens. Always unlock in finally. | Olvidar soltarlo cuando hay un error. Libera siempre en finally.
? Two threads each hold one lock and want the other’s. What is it called? | Dos hilos tienen un candado cada uno y quieren el del otro. ¿Cómo se llama?
+ Deadlock | Interbloqueo
- Cache miss | Fallo de caché
- Overflow | Desbordamiento
= Always taking locks in the same order prevents it. | Tomarlos siempre en el mismo orden lo evita.

# OSI and TCP/IP Models
Two maps of the network in layers. OSI has seven. TCP/IP groups them into four: link, internet, transport, application. | Dos mapas de la red por capas. OSI tiene siete. TCP/IP las agrupa en cuatro: enlace, internet, transporte y aplicación.
They give words for faults: “layer 4 works, layer 7 does not” means the port answers but HTTP fails. | Dan palabras a los fallos: «la capa 4 funciona, la 7 no» significa que el puerto responde pero HTTP falla.
>txt
application   HTTP, DNS          the message
transport     TCP, UDP           the port, order and retries
internet      IP                 the address and the route
link          Ethernet, Wi-Fi    the next device
<
! Memorising layer names without being able to say which tool tests each one. | Memorizar las capas sin saber qué herramienta prueba cada una.
? Which layer knows the port number? | ¿Qué capa conoce el número de puerto?
+ Transport | Transporte
- Internet
- Link | Enlace
= TCP and UDP add ports so one machine can run many services. | TCP y UDP añaden puertos para que una máquina tenga muchos servicios.

# Sockets
One end of a network conversation: an address plus a port. A server listens on one and gets a new one for each client. | Un extremo de una conversación en red: una dirección y un puerto. El servidor escucha en uno y recibe otro nuevo por cada cliente.
Every HTTP library sits on sockets. “Too many open files” usually means connections nobody closed. | Toda biblioteca HTTP se apoya en sockets. «Too many open files» suele ser conexiones que nadie cerró.
>kt
import java.net.ServerSocket
import java.net.Socket
val server = ServerSocket(0)
val t = Thread { server.accept().use { it.getOutputStream().write("hello\n".toByteArray()) } }; t.start()
println(Socket("127.0.0.1", server.localPort).use { it.getInputStream().bufferedReader().readLine() }) // hello
<
! Assuming one write arrives as one read. TCP is a stream and may split or join messages. | Suponer que un envío llega en una sola lectura. TCP es un flujo y puede partir o unir mensajes.
? What identifies a TCP connection? | ¿Qué identifica una conexión TCP?
+ Both addresses and both ports | Las dos direcciones y los dos puertos
- Only the server port | Solo el puerto del servidor
- The user name | El nombre del usuario
= That is how thousands of clients share port 443. | Así miles de clientes comparten el puerto 443.

# Entity-Relationship Model
A drawing of the data before the tables: entities, their attributes, and how many of each relate to the other. | Un dibujo de los datos antes de las tablas: entidades, sus atributos y cuántos de cada una se relacionan.
One customer has many orders; an order has many products and a product many orders, so a table joins them. | Un cliente tiene muchos pedidos; un pedido tiene muchos productos y un producto muchos pedidos, así que una tabla los une.
>txt
CUSTOMER 1 ──── N ORDER 1 ──── N ORDER_LINE N ──── 1 PRODUCT
<
! Storing a list of product ids inside one text column. | Guardar una lista de ids de producto en una columna de texto.
? Students take many courses and courses have many students. What do you need? | Los alumnos toman muchos cursos y los cursos tienen muchos alumnos. ¿Qué necesitas?
+ A third table that joins them | Una tercera tabla que los una
- A course column in students | Una columna curso en alumnos
- Two databases | Dos bases de datos
= Each row of that table is one enrolment. | Cada fila de esa tabla es una matrícula.

# SQL Sublanguages: DDL, DML, DQL and DCL
DDL defines structure (CREATE, ALTER). DML changes rows (INSERT, UPDATE, DELETE). DQL asks (SELECT). DCL grants permissions (GRANT, REVOKE). | DDL define la estructura (CREATE, ALTER). DML cambia filas (INSERT, UPDATE, DELETE). DQL consulta (SELECT). DCL da permisos (GRANT, REVOKE).
The user of your application needs DML and DQL. It should not be able to drop a table. | El usuario de tu aplicación necesita DML y DQL. No debería poder borrar una tabla.
>sql
CREATE TABLE coupon (code TEXT PRIMARY KEY, cents INT NOT NULL);
INSERT INTO coupon VALUES ('HELLO', 500);
SELECT cents FROM coupon WHERE code = 'HELLO';
GRANT SELECT, INSERT ON coupon TO shop_app;
<
! Running the application as the database owner. One injection can then destroy everything. | Ejecutar la aplicación como dueña de la base. Una inyección podría destruirlo todo.
? Which group does ALTER TABLE belong to? | ¿A qué grupo pertenece ALTER TABLE?
+ DDL
- DML
- DCL
= It changes the shape, not the rows. | Cambia la forma, no las filas.

# Views
A saved query that you use like a table. It stores no data; it runs each time. | Una consulta guardada que usas como una tabla. No almacena datos; se ejecuta cada vez.
It hides joins and private columns. A materialized view does store the result and must be refreshed. | Oculta joins y columnas privadas. Una vista materializada sí guarda el resultado y hay que refrescarla.
>sql
CREATE VIEW paid_orders AS
  SELECT id, customer_id, cents FROM orders WHERE status = 'paid';
SELECT sum(cents) FROM paid_orders;
<
! Views built on views built on views. Nobody can tell why the query is slow. | Vistas sobre vistas sobre vistas. Nadie sabe por qué la consulta va lenta.
? The table changes. What does a normal view show? | La tabla cambia. ¿Qué muestra una vista normal?
+ The new data | Los datos nuevos
- The data from when it was created | Los datos de cuando se creó
- An error | Un error
= The query runs again on each read. | La consulta se ejecuta en cada lectura.

# Stored Procedures
Code that lives and runs inside the database, called by name. | Código que vive y corre dentro de la base de datos y se llama por su nombre.
Useful for heavy work close to the data. The price is logic that is harder to test, version and move. | Útil para trabajo pesado cerca de los datos. El precio es lógica más difícil de probar, versionar y mover.
>sql
CREATE PROCEDURE move_money(origin INT, target INT, amount INT) LANGUAGE sql AS $$
  UPDATE account SET cents = cents - amount WHERE id = origin;
  UPDATE account SET cents = cents + amount WHERE id = target;
$$;
CALL move_money(1, 2, 500);
<
! Changing one by hand in production. Keep it in a migration, like any other code. | Cambiar uno a mano en producción. Guárdalo en una migración, como cualquier código.
? When does one make sense? | ¿Cuándo tiene sentido uno?
+ When it saves moving millions of rows | Cuando evita mover millones de filas
- For all business rules | Para todas las reglas de negocio
- To avoid learning SQL | Para no aprender SQL
= The work goes to the data instead of the data to the work. | El trabajo va a los datos y no al revés.

# Database Locking
The database reserves rows or tables while a transaction changes them. Others wait. | La base de datos reserva filas o tablas mientras una transacción las cambia. Los demás esperan.
Pessimistic: lock before reading. Optimistic: read a version and fail if it changed. The second suits rare conflicts. | Pesimista: bloquear antes de leer. Optimista: leer una versión y fallar si cambió. La segunda va bien con pocos conflictos.
>sql
SELECT stock FROM ticket WHERE id = 7 FOR UPDATE;          -- pessimistic
UPDATE ticket SET stock = stock - 1, version = 4
 WHERE id = 7 AND version = 3;                              -- optimistic: 0 rows means retry
<
! Calling an external service while holding a lock. Everybody waits for a network. | Llamar a un servicio externo con un bloqueo tomado. Todos esperan a la red.
? An optimistic update changes 0 rows. What does it mean? | Una actualización optimista cambia 0 filas. ¿Qué significa?
+ Somebody changed the row first | Alguien cambió la fila antes
- The table is empty | La tabla está vacía
- The database is down | La base está caída
= Read again and decide again. | Lee otra vez y decide otra vez.

# BASE
Basically Available, Soft state, Eventually consistent. The system always answers, and copies agree after a while. | Básicamente disponible, estado flexible y consistencia eventual. El sistema siempre responde y las copias coinciden al cabo de un rato.
It suits likes, feeds and catalogues. For balances, ACID is usually worth its cost. | Va bien para «me gusta», muros y catálogos. Para saldos, ACID suele merecer su coste.
! Choosing it without telling the product team that users may see old data. | Elegirlo sin avisar al equipo de producto de que se verán datos viejos.
? Which can live with BASE? | ¿Qué puede vivir con BASE?
+ A counter of views | Un contador de visitas
- A bank transfer | Una transferencia bancaria
- The last ticket of a concert | La última entrada de un concierto
= Nobody is harmed if the count is late by a second. | A nadie perjudica que el contador llegue un segundo tarde.

# PACELC
It completes CAP. If there is a Partition, choose Availability or Consistency; Else, choose Latency or Consistency. | Completa CAP. Si hay una partición, elige disponibilidad o consistencia; si no, elige latencia o consistencia.
Networks are healthy most of the time, so the second half describes your ordinary day. | La red está sana casi siempre, así que la segunda mitad describe tu día normal.
>txt
Dynamo style   PA / EL   answers fast, may be old
Spanner style  PC / EC   waits, always agrees
<
! Quoting CAP to explain a slow write on a healthy network. That is the “else” part. | Citar CAP para explicar una escritura lenta con la red sana. Esa es la parte «si no».
? The network works well. Which choice remains? | La red funciona bien. ¿Qué elección queda?
+ Latency or consistency | Latencia o consistencia
- Availability or partition | Disponibilidad o partición
- None | Ninguna
= Asking more copies to confirm always takes longer. | Pedir confirmación a más copias siempre tarda más.

# Clustering
Several machines that act as one. They share work, or one waits to replace another. | Varias máquinas que actúan como una. Se reparten el trabajo o una espera para reemplazar a otra.
They need to know who is alive and who leads. An odd number of members makes majorities possible. | Necesitan saber quién vive y quién dirige. Un número impar de miembros permite mayorías.
! Two members. When they cannot see each other, neither has a majority. | Dos miembros. Si dejan de verse, ninguno tiene mayoría.
? A cluster of 5 needs a majority. How many can fail? | Un clúster de 5 necesita mayoría. ¿Cuántos pueden fallar?
+ 2
- 3
- 4
= Three remain, and three is more than half. | Quedan tres, y tres es más de la mitad.

# Public Key Cryptography
Two linked keys. What the public one locks, only the private one opens. What the private one signs, anybody can check. | Dos claves unidas. Lo que cierra la pública solo lo abre la privada. Lo que firma la privada lo comprueba cualquiera.
HTTPS, SSH and signed tokens depend on it. It is slow, so it usually exchanges a fast shared key. | HTTPS, SSH y los tokens firmados dependen de ella. Es lenta, así que suele servir para acordar una clave rápida compartida.
>java
var pair = java.security.KeyPairGenerator.getInstance("Ed25519").generateKeyPair();
var s = java.security.Signature.getInstance("Ed25519"); s.initSign(pair.getPrivate()); s.update("pay 5".getBytes()); byte[] mark = s.sign();
s.initVerify(pair.getPublic()); s.update("pay 5".getBytes()); System.out.println(s.verify(mark)); // true
s.initVerify(pair.getPublic()); s.update("pay 500".getBytes()); System.out.println(s.verify(mark)); // false
<
! Copying a private key into the repository or a chat. Treat it as lost and make a new one. | Copiar una clave privada al repositorio o a un chat. Dala por perdida y crea otra.
? You want anybody to verify that a message is yours. Which key signs? | Quieres que cualquiera verifique que un mensaje es tuyo. ¿Qué clave firma?
+ Your private key | Tu clave privada
- Your public key | Tu clave pública
- The reader’s key | La clave del lector
= Only you have it, and that is the proof. | Solo tú la tienes, y esa es la prueba.

# Hashing, Encryption and Encoding
Encoding changes the format and anybody can undo it. Encryption needs a key to undo. Hashing cannot be undone. | Codificar cambia el formato y cualquiera lo deshace. Cifrar necesita una clave para deshacerse. Un hash no se deshace.
Base64 for transport, AES for secrets you must read later, SHA-256 to detect changes, bcrypt or Argon2 for passwords. | Base64 para transportar, AES para secretos que leerás luego, SHA-256 para detectar cambios, bcrypt o Argon2 para contraseñas.
>kt
val code = java.util.Base64.getEncoder().encodeToString("secret".toByteArray())
println(code) // c2VjcmV0
println(String(java.util.Base64.getDecoder().decode(code))) // secret
val sha = java.security.MessageDigest.getInstance("SHA-256").digest("secret".toByteArray())
println(sha.size) // 32
<
! Believing Base64 protects anything. It takes one command to read it. | Creer que Base64 protege algo. Se lee con un comando.
? How do you store a password? | ¿Cómo se guarda una contraseña?
+ With a slow salted hash | Con un hash lento y con sal
- Encoded in Base64 | Codificada en Base64
- Encrypted with a key in the code | Cifrada con una clave en el código
= You only need to compare it, never to read it. | Solo necesitas compararla, nunca leerla.
