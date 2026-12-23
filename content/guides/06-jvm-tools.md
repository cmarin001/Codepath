# Build Tools
Programs that download libraries, compile, test and package with one command. | Programas que descargan bibliotecas, compilan, prueban y empaquetan con una orden.
They make “it builds” mean the same on every machine. | Hacen que «compila» signifique lo mismo en todas las máquinas.
! Copying .jar files into the repository. Nobody knows their version or origin. | Copiar archivos .jar al repositorio. Nadie sabe su versión ni origen.
? What is a transitive dependency? | ¿Qué es una dependencia transitiva?
+ A library that your library needs | Una biblioteca que necesita tu biblioteca
- A library without a version | Una biblioteca sin versión
- A test library | Una biblioteca de pruebas
= It enters your product too, with its own flaws. Review the full tree. | También entra en tu producto, con sus propios fallos. Revisa el árbol completo.

# Gradle
A build tool with scripts in Kotlin or Groovy. It runs a graph of tasks and skips those whose inputs did not change. | Una herramienta con scripts en Kotlin o Groovy. Ejecuta un grafo de tareas y omite las que no cambiaron.
The wrapper, gradlew, fixes the Gradle version for everybody. | El wrapper, gradlew, fija la versión de Gradle para todos.
>sh
./gradlew test
./gradlew dependencies --configuration runtimeClasspath
<
! Logic that runs while configuring. It slows down every command, even help. | Lógica que corre al configurar. Ralentiza toda orden, incluso help.
? A task shows UP-TO-DATE. What does it mean? | Una tarea muestra UP-TO-DATE. ¿Qué significa?
+ Its inputs did not change, so it was skipped | Sus entradas no cambiaron y se omitió
- It failed | Falló
- There is a new version | Hay una versión nueva
= Gradle compares inputs and outputs to save time. | Gradle compara entradas y salidas para ahorrar tiempo.

# Maven
A build tool based on conventions. pom.xml says what the project is, and a fixed series of phases does the work. | Una herramienta basada en convenciones. pom.xml dice qué es el proyecto y una serie fija de fases hace el trabajo.
Any Maven project looks familiar: src/main/java, src/test/java, target. | Todo proyecto Maven resulta conocido: src/main/java, src/test/java, target.
>sh
mvn verify              # compile, test, package and check
mvn dependency:tree     # who brings each library
<
! Different versions of one library. Maven picks the nearest in the tree, not the newest. | Versiones distintas de una biblioteca. Maven elige la más cercana en el árbol, no la más nueva.
? You run mvn package. Do the unit tests run? | Ejecutas mvn package. ¿Corren las pruebas unitarias?
+ Yes, test comes before package | Sí, test va antes de package
- No
- Only with a flag | Solo con una opción
= Each phase first runs all the phases before it. | Cada fase ejecuta antes todas las anteriores.

# Bazel
A build tool from Google for very large repositories in several languages. Each target declares its exact inputs. | Una herramienta de Google para repositorios muy grandes en varios lenguajes. Cada objetivo declara sus entradas exactas.
The result can be shared from a cache by the whole company. | El resultado puede compartirse desde una caché con toda la empresa.
! Adopting it for one small service. Its rules cost more than they save. | Adoptarlo para un servicio pequeño. Sus reglas cuestan más de lo que ahorran.
? When does Bazel pay off? | ¿Cuándo compensa Bazel?
+ With thousands of modules and long builds | Con miles de módulos y construcciones largas
- With one Kotlin service | Con un servicio Kotlin
- When there are no tests | Cuando no hay pruebas
= Its strict inputs allow safe reuse at large scale. | Sus entradas estrictas permiten reutilizar con seguridad a gran escala.

# Logging Frameworks
Libraries that write events with time, level and origin: ERROR, WARN, INFO, DEBUG. | Bibliotecas que escriben eventos con hora, nivel y origen: ERROR, WARN, INFO, DEBUG.
A log is what remains of a request after it fails at night. | Un registro es lo que queda de una petición que falló de noche.
! ERROR for things nobody must repair. People stop reading the alerts. | ERROR para cosas que nadie debe reparar. La gente deja de leer las alertas.
? A customer types a wrong password. Which level fits? | Un cliente escribe mal su contraseña. ¿Qué nivel conviene?
+ INFO
- ERROR
- No log is ever allowed | Nunca se permite registrar
= It is normal behaviour. Many in a row deserve an alert. | Es comportamiento normal. Muchas seguidas merecen una alerta.

# SLF4J
A common interface for logging. Your code calls SLF4J, and Logback or Log4j2 does the writing. | Una interfaz común para registrar. Tu código llama a SLF4J y Logback o Log4j2 escribe.
You can change the implementation without touching the code. | Puedes cambiar la implementación sin tocar el código.
>java?
private static final Logger log = LoggerFactory.getLogger(Payments.class);
log.info("payment accepted id={} cents={}", id, cents);
log.error("payment failed id={}", id, exception);
<
! Joining text with +. The message is built even if the level is off. Use {}. | Unir texto con +. El mensaje se construye aunque el nivel esté apagado. Usa {}.
? How do you include the stack trace? | ¿Cómo incluyes la traza?
+ Pass the exception as the last argument | Pasas la excepción como último argumento
- Write e.getMessage() | Escribes e.getMessage()
- Use two {} | Usas dos {}
= The message alone does not say where it happened. | El mensaje solo no dice dónde ocurrió.

# Logback
The usual implementation behind SLF4J and the default in Spring Boot. Appenders decide where the text goes. | La implementación habitual tras SLF4J y la predeterminada en Spring Boot. Los appenders deciden a dónde va el texto.
In containers write JSON to standard output and let the platform collect it. | En contenedores escribe JSON en la salida estándar y deja que la plataforma lo recoja.
! Log files without rotation. They fill the disk and stop the service. | Archivos de registro sin rotación. Llenan el disco y detienen el servicio.
? What does an appender define? | ¿Qué define un appender?
+ The destination of the events | El destino de los eventos
- The level of each class | El nivel de cada clase
- The language | El idioma
= Loggers have levels and appenders have destinations. | Los loggers tienen niveles y los appenders, destinos.

# Log4j2
An Apache logging library with very fast asynchronous loggers. | Una biblioteca de registro de Apache con loggers asíncronos muy rápidos.
In 2021 a flaw called Log4Shell let attackers run code through a logged text. Updating fast is part of the job. | En 2021 un fallo llamado Log4Shell permitió ejecutar código con un texto registrado. Actualizar rápido es parte del trabajo.
! Not knowing whether you use it. It may arrive through another library. | No saber si lo usas. Puede llegar a través de otra biblioteca.
? A flaw appears in a library. What is the first question? | Aparece un fallo en una biblioteca. ¿Cuál es la primera pregunta?
+ Where do we use it, and in which version? | ¿Dónde la usamos y en qué versión?
- Who wrote it? | ¿Quién la escribió?
- Is it popular? | ¿Es popular?
= A dependency inventory answers in minutes. | Un inventario de dependencias responde en minutos.

# TinyLog
A very small logging library for Java and Kotlin, with a simple static API. | Una biblioteca de registro muy pequeña para Java y Kotlin, con una API estática sencilla.
Fits small tools. In a Spring service stay with SLF4J. | Sirve para herramientas pequeñas. En un servicio Spring quédate con SLF4J.
! Bringing a second logging system into a service. Messages end up in two places. | Traer un segundo sistema de registro a un servicio. Los mensajes acaban en dos sitios.
? What do you weigh first when choosing between logging libraries? | ¿Qué valoras primero al elegir biblioteca de registro?
+ What your framework already uses | Lo que tu framework ya usa
- The smallest name | El nombre más corto
- The number of colours | El número de colores
= One path for all messages is easier to operate. | Un solo camino para los mensajes se opera mejor.

# Documentation
What the code cannot say: why it exists, how to start it, which decisions were taken and what to do when it fails. | Lo que el código no dice: por qué existe, cómo arrancarlo, qué decisiones se tomaron y qué hacer si falla.
A README with one command to run it saves the first day of each new person. | Un README con una orden para ejecutarlo ahorra el primer día de cada persona nueva.
! A wiki far from the code. It gets old in silence. | Un wiki lejos del código. Envejece en silencio.
? Where is a decision record best kept? | ¿Dónde conviene guardar un registro de decisión?
+ In the repository, next to the code | En el repositorio, junto al código
- In an email | En un correo
- In the memory of the author | En la memoria del autor
= It is reviewed with the change and remains searchable. | Se revisa con el cambio y sigue siendo buscable.

# Javadoc
Comments between /** and */ that become HTML pages. @param, @return and @throws describe the contract. | Comentarios entre /** y */ que se vuelven páginas HTML. @param, @return y @throws describen el contrato.
The JDK documentation itself is made this way. | La documentación del propio JDK se hace así.
>java
class Fees {
    /** Fee in cents.
     *  @throws IllegalArgumentException if cents is negative */
    static long of(long cents) { if (cents < 0) throw new IllegalArgumentException(); return cents / 100; }
}
System.out.println(Fees.of(500)); // 5
<
! Describing how it works inside. The caller needs what it promises. | Describir cómo funciona por dentro. Quien llama necesita lo que promete.
? What should @throws explain? | ¿Qué debe explicar @throws?
+ In which situation the exception appears | En qué situación aparece la excepción
- The line number | El número de línea
- Who wrote it | Quién lo escribió
= The caller can then avoid or handle that case. | Así quien llama puede evitar o tratar ese caso.

# Web Frameworks
They receive HTTP, choose the function that answers and convert JSON. Your part is the business. | Reciben HTTP, eligen la función que responde y convierten JSON. Tu parte es el negocio.
On the JVM: Spring Boot, Quarkus, Micronaut, Ktor and Javalin. | En la JVM: Spring Boot, Quarkus, Micronaut, Ktor y Javalin.
! Business rules inside controllers. Another entrance, such as a queue, cannot use them. | Reglas de negocio en los controladores. Otra entrada, como una cola, no puede usarlas.
? What should a controller do? | ¿Qué debe hacer un controlador?
+ Translate between HTTP and the domain | Traducir entre HTTP y el dominio
- Write SQL | Escribir SQL
- Calculate prices | Calcular precios
= Thin controllers keep the rules testable without a server. | Los controladores finos dejan las reglas comprobables sin servidor.

# Dependency Injection
An object receives what it needs instead of creating it. A container such as Spring can connect the pieces. | Un objeto recibe lo que necesita en vez de crearlo. Un contenedor como Spring puede conectar las piezas.
With a constructor you need no framework to test. | Con un constructor no necesitas framework para probar.
>java
interface Mailer { void send(String to); }
class Signup { final Mailer mail; Signup(Mailer m) { mail = m; } void join(String who) { mail.send(who); } }
var sent = new ArrayList<String>();
new Signup(sent::add).join("ana");
System.out.println(sent); // [ana]
<
! Injecting into private fields. Dependencies are hidden and tests need reflection. | Inyectar en campos privados. Las dependencias se ocultan y las pruebas necesitan reflexión.
? A constructor asks for nine dependencies. What does it tell you? | Un constructor pide nueve dependencias. ¿Qué te dice?
+ The class does too much | La clase hace demasiado
- Spring is slow | Spring es lento
- Field injection is better | Es mejor inyectar en campos
= The long list makes the problem visible. | La lista larga hace visible el problema.

# Spring (Spring Boot)
Spring connects your classes and adds web, data, security and messaging. Spring Boot configures sensible defaults and starts a server. | Spring conecta tus clases y añade web, datos, seguridad y mensajería. Spring Boot configura valores razonables y arranca un servidor.
The most common choice in JVM companies. | La opción más común en empresas con JVM.
>kt?
@RestController
class OrderController(private val orders: OrderService) {
    @GetMapping("/orders/{id}")
    fun one(@PathVariable id: Long): OrderResponse =
        orders.find(id)?.toResponse() ?: throw ResponseStatusException(HttpStatus.NOT_FOUND)
}
<
! State in a @Service field. Beans are shared by all requests by default. | Estado en un campo de @Service. Los beans se comparten entre todas las peticiones por defecto.
? How does Spring Boot know which database to use? | ¿Cómo sabe Spring Boot qué base de datos usar?
+ From the libraries present and your settings | Por las bibliotecas presentes y tu configuración
- It guesses from the class names | Lo adivina por los nombres
- It always uses Oracle | Siempre usa Oracle
= Auto-configuration reacts to the class path and to properties. | La autoconfiguración reacciona al class path y a las propiedades.

# Quarkus
A framework that does much of its preparation while building. It starts fast and uses less memory. | Un framework que hace gran parte de la preparación al construir. Arranca rápido y usa menos memoria.
Good for containers that start and stop often. | Bueno para contenedores que arrancan y paran a menudo.
! Choosing it only for a start-up number. Check the libraries your team needs. | Elegirlo solo por una cifra de arranque. Comprueba las bibliotecas que tu equipo necesita.
? Why does it start faster? | ¿Por qué arranca más rápido?
+ It moves work from start-up to the build | Traslada trabajo del arranque a la construcción
- It has no features | No tiene funciones
- It does not use Java | No usa Java
= Scanning and wiring are already done when it starts. | El escaneo y las conexiones ya están hechos al arrancar.

# Play Framework
A web framework for Java and Scala with an asynchronous core and quick reload while developing. | Un framework web para Java y Scala con núcleo asíncrono y recarga rápida al desarrollar.
You will mainly meet it in existing products. | Lo hallarás sobre todo en productos existentes.
! Blocking its small default thread pool with JDBC. | Bloquear con JDBC su pequeño pool de hilos por defecto.
? You inherit a healthy Play service. What do you do first? | Heredas un servicio Play sano. ¿Qué haces primero?
+ Keep it updated and learn it | Mantenerlo actualizado y aprenderlo
- Rewrite it in another framework | Reescribirlo en otro framework
- Turn it off | Apagarlo
= A rewrite needs a stronger reason than taste. | Una reescritura exige una razón mayor que el gusto.

# Javalin
A very small web library for Java and Kotlin. You register routes with functions, without annotations. | Una biblioteca web muy pequeña para Java y Kotlin. Registras rutas con funciones, sin anotaciones.
Clear for learning HTTP and for internal tools. | Clara para aprender HTTP y para herramientas internas.
>kt?
fun main() {
    Javalin.create()
        .get("/health") { ctx -> ctx.result("ok") }
        .start(7070)
}
<
! Expecting security, transactions and migrations. You must add them. | Esperar seguridad, transacciones y migraciones. Debes añadirlas.
? What is the price of a very small framework? | ¿Cuál es el precio de un framework muy pequeño?
+ You choose and connect the rest | Eliges y conectas el resto
- It cannot use JSON | No puede usar JSON
- It only works on Windows | Solo funciona en Windows
= Less magic also means more decisions. | Menos magia también significa más decisiones.

# Database Access
From low to high level: JDBC, query tools such as jOOQ, and object mappers such as Hibernate. | De bajo a alto nivel: JDBC, herramientas de consulta como jOOQ y mapeadores como Hibernate.
Whatever you choose, you must be able to read the SQL it sends. | Elijas lo que elijas, debes poder leer el SQL que envía.
! A repository that returns open cursors or lazy objects to the web layer. | Un repositorio que devuelve cursores abiertos u objetos perezosos a la capa web.
? A report joins seven tables. Which tool is often simplest? | Un informe une siete tablas. ¿Qué suele ser lo más simple?
+ A written SQL query | Una consulta SQL escrita
- Loading seven entity graphs | Cargar siete grafos de entidades
- Seven HTTP calls | Siete llamadas HTTP
= SQL was designed for that question. | SQL se diseñó para esa pregunta.

# JDBC
The standard Java API for relational databases: Connection, PreparedStatement and ResultSet. | La API estándar de Java para bases relacionales: Connection, PreparedStatement y ResultSet.
Every mapper uses it underneath. | Todos los mapeadores la usan por debajo.
>java?
try (var c = dataSource.getConnection();
     var q = c.prepareStatement("SELECT cents FROM account WHERE id = ?")) {
    q.setLong(1, id);
    try (var rows = q.executeQuery()) {
        return rows.next() ? OptionalLong.of(rows.getLong("cents")) : OptionalLong.empty();
    }
}
<
! Joining user text into the SQL. Parameters prevent injection. | Unir texto del usuario al SQL. Los parámetros impiden la inyección.
? Why does each resource sit in a try? | ¿Por qué cada recurso va en un try?
+ So the connection returns to the pool on errors too | Para que la conexión vuelva al pool también con errores
- To make the query faster | Para acelerar la consulta
- Because SQL requires it | Porque SQL lo exige
= Leaked connections stop the whole service. | Las conexiones perdidas detienen todo el servicio.

# Hibernate
An object-relational mapper. It follows changes in entities and writes the SQL when the transaction ends. | Un mapeador objeto-relacional. Sigue los cambios de las entidades y escribe el SQL al terminar la transacción.
It removes repetitive code. It does not remove the need to understand queries. | Elimina código repetitivo. No elimina la necesidad de entender consultas.
! Reading order.lines in a loop. Each order sends another query: the N+1 problem. | Leer order.lines en un bucle. Cada pedido envía otra consulta: el problema N+1.
? You change a loaded entity and never call save. What happens at commit? | Cambias una entidad cargada y no llamas a save. ¿Qué pasa al confirmar?
+ The change is written | El cambio se escribe
- It is lost | Se pierde
- An error | Un error
= Managed entities are compared with their first state. This is dirty checking. | Las entidades gestionadas se comparan con su estado inicial. Se llama dirty checking.

# Spring Data JPA
You declare an interface and Spring writes the repository. The name of a method becomes a query. | Declaras una interfaz y Spring escribe el repositorio. El nombre de un método se vuelve una consulta.
Saves time in simple searches. Write @Query for the others. | Ahorra tiempo en búsquedas simples. Escribe @Query para las demás.
>kt?
interface Orders : JpaRepository<Order, Long> {
    fun findTop20ByCustomerIdOrderByIdDesc(customerId: Long): List<Order>
    @Query("select o from Order o join fetch o.lines where o.id = :id")
    fun withLines(id: Long): Order?
}
<
! findAll() on a large table. It loads everything. | findAll() en una tabla grande. Lo carga todo.
? What does join fetch avoid here? | ¿Qué evita aquí join fetch?
+ A second query for the lines | Una segunda consulta para las líneas
- The transaction | La transacción
- The primary key | La clave primaria
= The order and its lines arrive together. | El pedido y sus líneas llegan juntos.

# EBean
An object mapper for Java and Kotlin without a persistence session. You save explicitly. | Un mapeador para Java y Kotlin sin sesión de persistencia. Guardas de forma explícita.
Known from Play projects. | Conocido en proyectos Play.
! Mixing it with Hibernate on the same tables. Each has its own cache. | Mezclarlo con Hibernate en las mismas tablas. Cada uno tiene su propia caché.
? What is the main difference with Hibernate? | ¿Cuál es la diferencia principal con Hibernate?
+ There is no session that tracks entities | No hay sesión que siga las entidades
- It does not use SQL | No usa SQL
- It works only in memory | Solo funciona en memoria
= You decide when each object is saved. | Tú decides cuándo se guarda cada objeto.

# JUnit
The standard test library for the JVM: @Test, assertions, @BeforeEach and @ParameterizedTest. | La biblioteca de pruebas estándar de la JVM: @Test, aserciones, @BeforeEach y @ParameterizedTest.
Each test gets a new object, so tests do not share fields. | Cada prueba recibe un objeto nuevo y no comparten campos.
>java?
@ParameterizedTest
@CsvSource({"0,0", "99,25", "10000,100"})
void feeDependsOnAmount(long cents, long fee) {
    assertEquals(fee, Fees.of(cents));
}
<
! Tests that must run in order. Each one must prepare its own data. | Pruebas que deben correr en orden. Cada una debe preparar sus datos.
? When is a parameterised test useful? | ¿Cuándo es útil una prueba parametrizada?
+ The same rule with many values | La misma regla con muchos valores
- One test for ten rules | Una prueba para diez reglas
- To skip assertions | Para omitir aserciones
= The edges of a rule become a readable table. | Los bordes de una regla se vuelven una tabla legible.

# TestNG
A test library with groups, dependencies between tests and parallel runs in its settings. | Una biblioteca de pruebas con grupos, dependencias entre pruebas y ejecución paralela por configuración.
Common in older end-to-end suites. | Común en suites de extremo a extremo antiguas.
! It reuses one object for all the methods of a class. Fields keep values between tests. | Reutiliza un objeto para todos los métodos de una clase. Los campos conservan valores entre pruebas.
? You move a JUnit class to TestNG and tests start to interfere. What is a likely cause? | Pasas una clase de JUnit a TestNG y las pruebas interfieren. ¿Cuál es una causa probable?
+ The fields are now shared | Ahora se comparten los campos
- TestNG has no assertions | TestNG no tiene aserciones
- Java changed | Java cambió
= JUnit creates one object per test by default. | JUnit crea un objeto por prueba por defecto.

# Mocking > Mockito
A mock is a fake object that you program and question. when defines an answer and verify checks a call. | Un mock es un objeto falso que programas e interrogas. when define una respuesta y verify comprueba una llamada.
For limits you do not control, such as a payment provider. | Para límites que no controlas, como un proveedor de pagos.
>java?
var gateway = mock(Gateway.class);
when(gateway.charge(500)).thenReturn(Result.DECLINED);
assertFalse(new Checkout(gateway).pay(500));
verify(gateway, times(1)).charge(500);
<
! Mocking everything. The test then repeats the code and breaks with each refactoring. | Simular todo. La prueba repite el código y se rompe con cada refactorización.
? Which object should you not mock? | ¿Qué objeto no conviene simular?
+ A simple value such as Money | Un valor simple como Money
- An email sender | Un remitente de correo
- A payment provider | Un proveedor de pagos
= Real values are easy to create and always honest. | Los valores reales son fáciles de crear y siempre honestos.

# REST Assured
A Java library to test HTTP APIs with given, when and then. | Una biblioteca Java para probar API HTTP con given, when y then.
Checks what a client really sees: status, headers and JSON. | Comprueba lo que un cliente ve de verdad: código, cabeceras y JSON.
>java?
given().header("Authorization", "Bearer " + token)
.when().get("/orders/7")
.then().statusCode(200).body("id", equalTo(7));
<
! Testing only the happy path. Include 400, 401, 403 and 404. | Probar solo el camino feliz. Incluye 400, 401, 403 y 404.
? Which test protects one customer from another? | ¿Qué prueba protege a un cliente de otro?
+ Asking for somebody else’s order and expecting 403 or 404 | Pedir el pedido ajeno y esperar 403 o 404
- Asking for your own order | Pedir tu propio pedido
- Checking the logo | Comprobar el logotipo
= Access rules need tests that try to break them. | Las reglas de acceso necesitan pruebas que intenten romperlas.

# JMeter
A tool that simulates many users against a service and measures time and errors. | Una herramienta que simula muchos usuarios contra un servicio y mide tiempos y errores.
Run it from the terminal. The window is only to design the plan. | Ejecútala desde la terminal. La ventana es solo para diseñar el plan.
>sh
jmeter -n -t checkout.jmx -l results.jtl
<
! Testing from the same machine that runs the service. They compete for the processor. | Probar desde la misma máquina del servicio. Compiten por el procesador.
? Which result tells most about unhappy users? | ¿Qué resultado dice más sobre usuarios descontentos?
+ The 95th or 99th percentile | El percentil 95 o 99
- The average | El promedio
- The number of threads | El número de hilos
= The average hides the slowest requests. | El promedio esconde las peticiones más lentas.

# Cucumber-JVM
Runs examples written in plain language: Given, When, Then. Each sentence calls a Java or Kotlin method. | Ejecuta ejemplos escritos en lenguaje común: Given, When, Then. Cada frase llama a un método Java o Kotlin.
Worth it when business people read or write the examples. | Vale la pena si la gente del negocio lee o escribe los ejemplos.
>txt
Scenario: a large order ships free
  Given a cart of 120 euros
  When the customer pays
  Then shipping costs 0 euros
<
! Scenarios that describe clicks. They should describe rules. | Escenarios que describen clics. Deben describir reglas.
? Only programmers read your scenarios. What is a simpler option? | Solo programadores leen tus escenarios. ¿Qué es más simple?
+ JUnit tests with clear names | Pruebas JUnit con nombres claros
- More scenarios | Más escenarios
- No tests | Ninguna prueba
= The extra layer pays off only with other readers. | La capa extra compensa solo con otros lectores.
