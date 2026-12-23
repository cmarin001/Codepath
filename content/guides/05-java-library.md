# Generic Collections
List<Order> accepts only orders, and the compiler checks it. ? extends T reads and ? super T writes. | List<Order> acepta solo pedidos y el compilador lo comprueba. ? extends T lee y ? super T escribe.
Mistakes appear while compiling and not at a customer. | Los errores aparecen al compilar y no ante un cliente.
>java
class U { static double sum(List<? extends Number> l) { double t = 0; for (var n : l) t += n.doubleValue(); return t; } }
System.out.println(U.sum(List.of(1, 2.5))); // 3.5
<
! A raw List without a type. You go back to casts and late errors. | Un List sin tipo. Vuelves a los casts y a los errores tardíos.
? At run time, can the JVM tell List<String> from List<Integer>? | En ejecución, ¿distingue la JVM List<String> de List<Integer>?
+ No, the type is erased | No, el tipo se borra
- Yes | Sí
- Only in debug mode | Solo en modo depuración
= Generics exist for the compiler. This is called type erasure. | Los genéricos existen para el compilador. Se llama borrado de tipos.

# Array vs ArrayList
An array has a fixed size and may hold primitives. ArrayList grows by itself and holds objects. | Un arreglo tiene tamaño fijo y puede guardar primitivos. ArrayList crece solo y guarda objetos.
Use List in business code and arrays for bytes or intensive numeric work. | Usa List en código de negocio y arreglos para bytes o cálculo intenso.
>java
var list = new ArrayList<>(List.of(1, 2));
list.add(3);
System.out.println(list.size()); // 3
int[] fixed = new int[2];
System.out.println(fixed.length); // 2
<
! Arrays.asList(...).add(x). Its size is fixed and it throws an exception. | Arrays.asList(...).add(x). Su tamaño es fijo y lanza una excepción.
? What does ArrayList do when it is full? | ¿Qué hace ArrayList cuando se llena?
+ Copies its data into a larger array | Copia sus datos a un arreglo mayor
- Throws an exception | Lanza una excepción
- Deletes the first element | Borra el primero
= That copy is rare, so adding is cheap on average. | Esa copia es rara, así que añadir es barato en promedio.

# Set
A collection without duplicates. HashSet is fast, LinkedHashSet keeps insertion order and TreeSet stays sorted. | Una colección sin duplicados. HashSet es rápido, LinkedHashSet guarda el orden de inserción y TreeSet se mantiene ordenado.
Answers “have I seen this?” without reading a list. | Responde «¿ya vi esto?» sin recorrer una lista.
>java
var s = new HashSet<String>();
System.out.println(s.add("a") + " " + s.add("a")); // true false
System.out.println(new TreeSet<>(List.of(3, 1, 2))); // [1, 2, 3]
<
! equals without hashCode. The set stores two “equal” objects. | equals sin hashCode. El conjunto guarda dos objetos «iguales».
? You need unique values in the order they arrived. Which one? | Necesitas valores únicos en el orden de llegada. ¿Cuál?
+ LinkedHashSet
- HashSet
- TreeSet
= HashSet promises no order and TreeSet sorts. | HashSet no promete orden y TreeSet ordena.

# Map
Finds a value by key. HashMap is the usual one, TreeMap sorts the keys and ConcurrentHashMap is for several threads. | Encuentra un valor por clave. HashMap es el habitual, TreeMap ordena claves y ConcurrentHashMap es para varios hilos.
merge and computeIfAbsent replace “if it is not there, put it”. | merge y computeIfAbsent reemplazan «si no está, ponlo».
>java
var count = new TreeMap<String, Integer>();
for (var w : "a b a".split(" ")) count.merge(w, 1, Integer::sum);
System.out.println(count); // {a=2, b=1}
<
! HashMap shared between threads. It can lose data. | HashMap compartido entre hilos. Puede perder datos.
? What does get return for a missing key? | ¿Qué devuelve get para una clave ausente?
+ null
- 0
- An exception | Una excepción
= getOrDefault lets you choose the answer. | getOrDefault te deja elegir la respuesta.

# Queue
First in, first out. offer adds and poll takes. BlockingQueue makes the reader wait for work. | Primero en entrar, primero en salir. offer añade y poll saca. BlockingQueue hace esperar al lector.
Connects those who produce work with those who do it. | Conecta a quienes producen trabajo con quienes lo hacen.
>java
Queue<String> q = new ArrayDeque<>();
q.offer("first"); q.offer("second");
System.out.println(q.poll()); // first
System.out.println(q.size()); // 1
<
! A queue without a limit. If work arrives faster than it is done, memory ends. | Una cola sin límite. Si el trabajo llega más rápido de lo que se hace, se acaba la memoria.
? What does poll return on an empty queue? | ¿Qué devuelve poll en una cola vacía?
+ null
- An exception | Una excepción
- It waits | Espera
= remove throws and take, in BlockingQueue, waits. | remove lanza una excepción y take, en BlockingQueue, espera.

# Stack
Last in, first out. In Java use ArrayDeque with push and pop. The class Stack is old and slower. | Último en entrar, primero en salir. En Java usa ArrayDeque con push y pop. La clase Stack es antigua y más lenta.
Undo, nested brackets and the call stack itself work this way. | Deshacer, paréntesis anidados y la propia pila de llamadas funcionan así.
>java
var st = new ArrayDeque<Character>();
boolean ok = true;
for (char c : "(())".toCharArray()) { if (c == '(') st.push(c); else if (st.poll() == null) ok = false; }
System.out.println(ok && st.isEmpty()); // true
<
! Calling pop on an empty stack. It throws NoSuchElementException. | Llamar a pop en una pila vacía. Lanza NoSuchElementException.
? You push 1, 2 and 3. What does the first pop return? | Apilas 1, 2 y 3. ¿Qué devuelve el primer pop?
+ 3
- 1
- 2
= The last one to enter leaves first. | El último en entrar sale primero.

# Dequeue
A Deque is a queue with two ends: add and take at the front or the back. ArrayDeque implements it. | Un Deque es una cola con dos extremos: añade y saca por delante o por detrás. Lo implementa ArrayDeque.
Useful for “the last 100 events” and sliding windows. | Útil para «los últimos 100 eventos» y ventanas deslizantes.
>java
var last = new ArrayDeque<Integer>();
for (int i = 1; i <= 5; i++) { last.addLast(i); if (last.size() > 3) last.removeFirst(); }
System.out.println(last); // [3, 4, 5]
<
! Adding null. ArrayDeque does not accept it. | Añadir null. ArrayDeque no lo acepta.
? Which operations make a Deque act as a queue? | ¿Qué operaciones hacen que un Deque actúe como cola?
+ addLast and removeFirst | addLast y removeFirst
- addFirst and removeFirst | addFirst y removeFirst
- addLast and removeLast | addLast y removeLast
= Enter at one end and leave by the other. | Entrar por un extremo y salir por el otro.

# Iterator
Walks a collection with hasNext and next. remove deletes the last element returned. | Recorre una colección con hasNext y next. remove borra el último elemento devuelto.
If your class implements Iterable, for-each works with it. | Si tu clase implementa Iterable, for-each funciona con ella.
>java
var l = new ArrayList<>(List.of(1, 2, 3));
for (var it = l.iterator(); it.hasNext();) if (it.next() == 2) it.remove();
System.out.println(l); // [1, 3]
<
! Calling next twice in one turn. You skip an element. | Llamar a next dos veces en una vuelta. Te saltas un elemento.
? What happens when you call next with nothing left? | ¿Qué pasa si llamas a next sin elementos?
+ NoSuchElementException
- It returns null | Devuelve null
- It starts again | Vuelve a empezar
= Always ask hasNext first. | Pregunta siempre antes con hasNext.

# Lambda Expressions
A short function: (a, b) -> a + b. It can read local variables that never change. | Una función corta: (a, b) -> a + b. Puede leer variables locales que no cambian.
Used for comparators, streams, callbacks and tests. | Se usa en comparadores, streams, callbacks y pruebas.
>java
var names = new ArrayList<>(List.of("Leonor", "Ana"));
names.sort((a, b) -> a.length() - b.length());
System.out.println(names); // [Ana, Leonor]
<
! Changing a local variable inside. It must be effectively final. | Cambiar una variable local dentro. Debe ser efectivamente final.
? Which is the short form of x -> x.trim()? | ¿Cuál es la forma corta de x -> x.trim()?
+ String::trim
- trim()
- x::trim()
= A method reference names the method without calling it. | Una referencia a método lo nombra sin llamarlo.

# Functional Interfaces
Interfaces with a single abstract method. Java brings Function, Predicate, Supplier, Consumer and more. | Interfaces con un solo método abstracto. Java trae Function, Predicate, Supplier, Consumer y más.
They are the types that receive lambdas. | Son los tipos que reciben lambdas.
>java
Predicate<Integer> even = n -> n % 2 == 0;
Supplier<String> hi = () -> "hi";
System.out.println(even.negate().test(3) + " " + hi.get()); // true hi
<
! Writing your own when a standard one exists. Write one only if its name adds meaning. | Escribir la tuya cuando ya existe. Hazlo solo si el nombre aporta significado.
? Which one takes a value and returns nothing? | ¿Cuál recibe un valor y no devuelve nada?
+ Consumer
- Supplier
- Function
= A Consumer uses the value. A Supplier produces one. | Un Consumer usa el valor. Un Supplier lo produce.

# High Order Functions
Methods that take or return functions, such as sort, map or your own withRetry. | Métodos que reciben o devuelven funciones, como sort, map o tu propio withRetry.
They separate the policy, such as retrying, from the work. | Separan la política, como reintentar, del trabajo.
>java
class T { static <A> A timed(Supplier<A> work) { long t = System.nanoTime(); A r = work.get(); assert System.nanoTime() >= t; return r; } }
System.out.println(T.timed(() -> 6 * 7)); // 42
<
! Lambdas that throw checked exceptions. Supplier does not allow it. Define your own interface. | Lambdas que lanzan excepciones comprobadas. Supplier no lo permite. Define tu interfaz.
? What does Comparator.comparing(User::name) return? | ¿Qué devuelve Comparator.comparing(User::name)?
+ A new function that compares | Una función nueva que compara
- A sorted list | Una lista ordenada
- A name | Un nombre
= It receives a function and builds another from it. | Recibe una función y construye otra a partir de ella.

# Functional Composition
Joining small functions into one: andThen runs after and compose runs before. | Unir funciones pequeñas en una: andThen corre después y compose corre antes.
You build validation or conversion chains out of parts tested on their own. | Construyes cadenas de validación o conversión con partes probadas por separado.
>java
Function<Integer, Integer> twice = n -> n * 2, plus1 = n -> n + 1;
System.out.println(twice.andThen(plus1).apply(5)); // 11
System.out.println(twice.compose(plus1).apply(5)); // 12
<
! Very long chains. An intermediate value with a name is easier to inspect. | Cadenas muy largas. Un valor intermedio con nombre se inspecciona mejor.
? f.andThen(g).apply(x) equals… | f.andThen(g).apply(x) equivale a…
+ g(f(x))
- f(g(x))
- f(x) + g(x)
= First f, and then g with its result. | Primero f y luego g con su resultado.

# Exception Handling
Checked exceptions must be declared or caught. Unchecked ones, from RuntimeException, need not. try with resources closes for you. | Las comprobadas se declaran o capturan. Las no comprobadas, de RuntimeException, no. try con recursos cierra por ti.
Keep the original cause when you translate an error. | Conserva la causa original al traducir un error.
>java
try {
    try { Integer.parseInt("x"); }
    catch (NumberFormatException e) { throw new IllegalArgumentException("bad quantity", e); }
} catch (IllegalArgumentException e) {
    System.out.println(e.getMessage() + ", " + (e.getCause() != null)); // bad quantity, true
}
<
! catch (Exception e) {}. The program goes on with wrong data and no trace. | catch (Exception e) {}. El programa sigue con datos erróneos y sin rastro.
? You log an exception and throw it again at every layer. What is the effect? | Registras una excepción y la relanzas en cada capa. ¿Cuál es el efecto?
+ The same error appears many times in the logs | El mismo error aparece muchas veces en los registros
- It is fixed sooner | Se corrige antes
- It runs faster | Corre más rápido
= Log it once, where you handle it. | Regístrala una vez, donde la tratas.

# Annotations
Labels that start with @. Alone they do nothing: the compiler, a tool or a framework reads them. | Etiquetas que empiezan con @. Solas no hacen nada: las lee el compilador, una herramienta o un framework.
@Override helps the compiler. @Transactional asks Spring to act around a method. | @Override ayuda al compilador. @Transactional pide a Spring actuar alrededor de un método.
>java
class Old { @Deprecated void a() {} void b() {} }
System.out.println(Old.class.getDeclaredMethod("a").isAnnotationPresent(Deprecated.class)); // true
<
! Calling a @Transactional method from the same class. The Spring proxy is not involved. | Llamar a un método @Transactional desde la misma clase. El proxy de Spring no interviene.
? You write your own @Audit annotation and nothing happens. Why? | Creas tu anotación @Audit y no pasa nada. ¿Por qué?
+ No code reads it | Ningún código la lee
- The name is too short | El nombre es muy corto
- Java forbids it | Java lo prohíbe
= An annotation is information. Somebody has to act on it. | Una anotación es información. Alguien debe actuar.

# Modules
module-info.java states what a module needs and which packages it shows to others. | module-info.java dice qué necesita un módulo y qué paquetes muestra a los demás.
The JDK itself is divided this way. jlink can build a smaller runtime with only what you use. | El propio JDK está dividido así. jlink puede crear un entorno menor con solo lo que usas.
>java?
module shop.orders {
    requires java.sql;
    exports shop.orders.api;
}
<
! Adding modules to a small service without a reason. Most applications use the class path. | Añadir módulos a un servicio pequeño sin razón. La mayoría usa el class path.
? A public class is in a package that is not exported. Who can use it? | Una clase pública está en un paquete no exportado. ¿Quién la usa?
+ Only its own module | Solo su propio módulo
- Everyone | Todos
- Nobody | Nadie
= exports adds a boundary above public. | exports añade una frontera por encima de public.

# Date and Time
java.time: Instant is a moment, LocalDate a calendar day, ZonedDateTime a moment with a zone and Duration a length. | java.time: Instant es un momento, LocalDate un día, ZonedDateTime un momento con zona y Duration una duración.
Store Instants. A birthday is a LocalDate. | Guarda Instants. Un cumpleaños es un LocalDate.
>java
System.out.println(LocalDate.of(2028, 2, 28).plusDays(1)); // 2028-02-29
System.out.println(Duration.between(Instant.EPOCH, Instant.ofEpochSecond(90))); // PT1M30S
<
! java.util.Date and SimpleDateFormat. The second is not safe between threads. | java.util.Date y SimpleDateFormat. El segundo no es seguro entre hilos.
? How do you make “now” testable? | ¿Cómo haces comprobable el «ahora»?
+ Receive a Clock | Recibir un Clock
- Wait in the test | Esperar en la prueba
- Change the time of the computer | Cambiar la hora del equipo
= Clock.fixed gives the same moment every time. | Clock.fixed da siempre el mismo momento.

# Regular Expressions
A pattern that describes text. Pattern compiles it once and Matcher applies it. | Un patrón que describe texto. Pattern lo compila una vez y Matcher lo aplica.
Good for short formats such as an order code. | Buenas para formatos cortos como un código de pedido.
>java
var p = Pattern.compile("([A-Z]{2})-(\\d+)");
var m = p.matcher("AB-120");
System.out.println(m.matches() + " " + m.group(2)); // true 120
<
! Parsing HTML or JSON with them. Use a parser. | Analizar HTML o JSON con ellas. Usa un analizador.
? Why can (a+)+b freeze a server? | ¿Por qué (a+)+b puede congelar un servidor?
+ Some texts make it try a huge number of paths | Algunos textos lo hacen probar muchísimos caminos
- It uses the network | Usa la red
- It needs capital letters | Necesita mayúsculas
= This is catastrophic backtracking. Avoid nested repetitions and limit the input. | Es retroceso catastrófico. Evita repeticiones anidadas y limita la entrada.

# I/O Operations
Streams move bytes. Readers and Writers move text with an encoding. Buffered versions group the work. | Los streams mueven bytes. Readers y Writers mueven texto con una codificación. Las versiones con búfer agrupan el trabajo.
Bytes for images and text for CSV. State UTF-8. | Bytes para imágenes y texto para CSV. Indica UTF-8.
>java
var in = new ByteArrayInputStream("ñ".getBytes(StandardCharsets.UTF_8));
System.out.println(in.available()); // 2
System.out.println(new String(in.readAllBytes(), StandardCharsets.UTF_8).length()); // 1
<
! Turning bytes into text with the encoding of the machine. Accents break on another server. | Pasar bytes a texto con la codificación del equipo. Los acentos se rompen en otro servidor.
? Which class reads text line by line? | ¿Qué clase lee texto línea por línea?
+ BufferedReader
- FileOutputStream
- ByteArrayInputStream
= It has readLine and lines. | Tiene readLine y lines.

# File Operations
Files and Path create, copy, move, read and list. Files.lines reads without loading everything. | Files y Path crean, copian, mueven, leen y listan. Files.lines lee sin cargar todo.
Close Files.lines and Files.list with try. They keep the file open. | Cierra Files.lines y Files.list con try. Mantienen abierto el archivo.
>java
Path f = Files.createTempFile("a", ".txt");
Files.writeString(f, "one\ntwo");
try (var lines = Files.lines(f)) { System.out.println(lines.count()); } // 2
Files.delete(f);
System.out.println(Files.exists(f)); // false
<
! Asking exists and then opening. The file may vanish in between. Handle the exception. | Preguntar exists y luego abrir. El archivo puede desaparecer entre medias. Trata la excepción.
? How do you read a 10 GB log? | ¿Cómo lees un registro de 10 GB?
+ Files.lines
- Files.readString
- Files.readAllLines
= The other two load the whole file into memory. | Los otros dos cargan el archivo entero en memoria.

# Networking
HttpClient sends HTTP requests. Socket and ServerSocket work directly on TCP. | HttpClient envía peticiones HTTP. Socket y ServerSocket trabajan directamente sobre TCP.
Each call needs a connection timeout and a total timeout. | Cada llamada necesita un límite de conexión y otro total.
>java?
var client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(2)).build();
var request = HttpRequest.newBuilder(URI.create("https://api.example/orders/7"))
    .timeout(Duration.ofSeconds(5)).build();
var response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() != 200) throw new IOException("status " + response.statusCode());
<
! No timeout. A silent partner holds your threads for ever. | Sin límite de tiempo. Un proveedor mudo retiene tus hilos para siempre.
? HttpClient receives a 500. What does send do? | HttpClient recibe un 500. ¿Qué hace send?
+ Returns the response normally | Devuelve la respuesta con normalidad
- Throws an exception | Lanza una excepción
- Retries | Reintenta
= HTTP errors are answers. Check the status yourself. | Los errores HTTP son respuestas. Revisa tú el código.

# Cryptography
java.security and javax.crypto offer hashes, signatures and encryption. | java.security y javax.crypto ofrecen hashes, firmas y cifrado.
Use known recipes: AES-GCM to encrypt, SHA-256 for integrity and bcrypt or Argon2 for passwords. | Usa recetas conocidas: AES-GCM para cifrar, SHA-256 para integridad y bcrypt o Argon2 para contraseñas.
>java
var d = java.security.MessageDigest.getInstance("SHA-256").digest("a".getBytes());
System.out.println(HexFormat.of().formatHex(d).substring(0, 8)); // ca978112
<
! Random for tokens. It can be predicted. Use SecureRandom. | Random para tokens. Se puede predecir. Usa SecureRandom.
? Why is SHA-256 alone wrong for passwords? | ¿Por qué SHA-256 a solas es malo para contraseñas?
+ It is so fast that guesses are cheap | Es tan rápido que adivinar es barato
- It can be decrypted | Se puede descifrar
- It is too long | Es demasiado largo
= Password functions are slow on purpose and use a salt. | Las funciones para contraseñas son lentas a propósito y usan sal.

# Concurrency
Several tasks make progress in the same period. ExecutorService runs them on a limited set of threads. | Varias tareas avanzan en el mismo período. ExecutorService las ejecuta en un conjunto limitado de hilos.
The hard part is not starting threads but sharing data. | Lo difícil no es iniciar hilos sino compartir datos.
>java
var n = new AtomicInteger();
try (var pool = Executors.newFixedThreadPool(4)) { for (int i = 0; i < 1000; i++) pool.submit(n::incrementAndGet); }
System.out.println(n.get()); // 1000
<
! count++ from several threads. It reads, adds and writes: updates get lost. | count++ desde varios hilos. Lee, suma y escribe: se pierden cambios.
? What is the simplest way to avoid a race? | ¿Cuál es la forma más simple de evitar una carrera?
+ Not sharing data that changes | No compartir datos que cambian
- Adding more threads | Añadir más hilos
- Adding sleep | Añadir sleep
= Immutable data and separate copies need no locks. | Los datos inmutables y las copias separadas no necesitan bloqueos.

# Threads
A thread is an independent line of execution. Platform threads are managed by the operating system and use around a megabyte of stack. | Un hilo es una línea de ejecución independiente. Los de plataforma los gestiona el sistema y usan cerca de un megabyte de pila.
Do not create them by hand for each request. Use a pool or virtual threads. | No los crees a mano por petición. Usa un pool o hilos virtuales.
>java
var out = new StringBuffer();
var t = new Thread(() -> out.append("work"));
t.start(); t.join();
System.out.println(out); // work
<
! Calling run() instead of start(). It works in the same thread. | Llamar a run() en vez de start(). Trabaja en el mismo hilo.
? What does join do? | ¿Qué hace join?
+ Waits for the thread to finish | Espera a que el hilo termine
- Joins two results | Une dos resultados
- Stops the thread | Detiene el hilo
= After join you also see everything the thread wrote. | Tras join también ves todo lo que el hilo escribió.

# Virtual Threads
Light threads managed by the JVM since Java 21. When one waits, it frees its platform thread. | Hilos ligeros gestionados por la JVM desde Java 21. Cuando uno espera, libera su hilo de plataforma.
One per request, with simple blocking code, serves thousands of waits. | Uno por petición, con código bloqueante sencillo, atiende miles de esperas.
>java
var done = new AtomicInteger();
try (var ex = Executors.newVirtualThreadPerTaskExecutor()) {
    for (int i = 0; i < 2000; i++) ex.submit(() -> { Thread.sleep(20); return done.incrementAndGet(); });
}
System.out.println(done.get()); // 2000
<
! Thinking they calculate faster. They help with waiting. The database still accepts only its own number of connections. | Pensar que calculan más rápido. Ayudan con la espera. La base de datos sigue aceptando solo sus conexiones.
? Which work benefits most? | ¿Qué trabajo se beneficia más?
+ Many calls to other services | Muchas llamadas a otros servicios
- Compressing one video | Comprimir un vídeo
- Sorting a list | Ordenar una lista
= Those calls spend their time waiting. | Esas llamadas pasan el tiempo esperando.

# Java Memory Model
The rules for when one thread sees what another wrote. Without a happens-before relation, there is no promise. | Las reglas sobre cuándo un hilo ve lo que otro escribió. Sin una relación happens-before no hay promesa.
Locks, volatile, start, join and concurrent collections create that relation. | Los bloqueos, volatile, start, join y las colecciones concurrentes crean esa relación.
>java
int[] box = {0};
var t = new Thread(() -> box[0] = 42);
t.start(); t.join();
System.out.println(box[0]); // 42
<
! “It works on my machine”. Another processor or the JIT can reorder the same code. | «En mi equipo funciona». Otro procesador o el JIT puede reordenar el mismo código.
? Why is reading box[0] safe here? | ¿Por qué es seguro leer box[0] aquí?
+ join comes after everything the thread did | join ocurre después de todo lo que hizo el hilo
- Arrays are always safe | Los arreglos siempre son seguros
- 42 is a small number | 42 es un número pequeño
= The end of a thread happens-before the return of join. | El fin de un hilo ocurre antes del retorno de join.

# volatile keyword
A volatile field is always read fresh, and a write is visible to other threads. It does not make several steps one. | Un campo volatile siempre se lee actualizado y lo escrito es visible a otros hilos. No convierte varios pasos en uno.
Right for a “stop” flag. | Correcto para una bandera de «parar».
>java
class W { volatile boolean stop; int loops; void run() { while (!stop) loops++; } }
var w = new W(); var t = new Thread(w::run);
t.start(); Thread.sleep(10); w.stop = true; t.join(1000);
System.out.println(t.isAlive()); // false
<
! volatile int n with n++. Updates are still lost. Use AtomicInteger. | volatile int n con n++. Se siguen perdiendo cambios. Usa AtomicInteger.
? What could happen to that loop without volatile? | ¿Qué podría pasar con ese bucle sin volatile?
+ It might never see the change and never stop | Podría no ver el cambio y no parar nunca
- It would not compile | No compilaría
- It would stop sooner | Pararía antes
= The JIT may assume that nobody else changes the field. | El JIT puede suponer que nadie más cambia el campo.
