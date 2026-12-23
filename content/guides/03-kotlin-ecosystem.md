# Coroutines
Work that can pause without blocking a thread. Thousands can share a few threads. | Trabajo que puede pausarse sin bloquear un hilo. Miles pueden compartir unos pocos hilos.
A backend mostly waits for databases and other services. Coroutines make that waiting cheap. | Un backend sobre todo espera a bases de datos y otros servicios. Las corrutinas abaratan esa espera.
>kt
import kotlinx.coroutines.*
val names = runBlocking {
    val a = async { delay(50); "Ana" }
    val b = async { delay(50); "Leo" }
    awaitAll(a, b)
}
println(names) // [Ana, Leo]
<
! Calling blocking code inside one, such as JDBC, without moving it to Dispatchers.IO. | Llamar dentro a código que bloquea, como JDBC, sin moverlo a Dispatchers.IO.
? What does a coroutine do with its thread while it is suspended? | ¿Qué hace una corrutina con su hilo mientras está suspendida?
+ It frees it for other work | Lo libera para otro trabajo
- It holds it | Lo retiene
- It ends it | Lo termina
= That is why a few threads can serve many waiting requests. | Por eso unos pocos hilos atienden muchas peticiones en espera.

# Suspending Functions
suspend marks a function that may pause. Only another suspending function or a coroutine can call it. | suspend marca una función que puede pausarse. Solo la llama otra función suspendida o una corrutina.
The code reads from top to bottom, with no callbacks. | El código se lee de arriba abajo, sin callbacks.
>kt
import kotlinx.coroutines.*
suspend fun price(): Int { delay(10); return 40 }
fun main() = runBlocking {
    val total = price() + price()
    println(total) // 80
}
<
! Thinking suspend means “in the background”. Two calls in a row still run one after the other. | Pensar que suspend significa «en segundo plano». Dos llamadas seguidas corren una tras otra.
? Two suspend calls of 100 ms, one after the other. How long do they take? | Dos llamadas suspend de 100 ms, una tras otra. ¿Cuánto tardan?
+ About 200 ms | Unos 200 ms
- About 100 ms | Unos 100 ms
- 0 ms
= Use async to run them at the same time. | Usa async para ejecutarlas a la vez.

# Coroutines Builders
launch starts work without a result, async returns a Deferred with one, and runBlocking connects ordinary code by blocking. | launch inicia trabajo sin resultado, async devuelve un Deferred con uno y runBlocking conecta código normal bloqueando.
Use coroutineScope to run several calls and wait for all of them. | Usa coroutineScope para lanzar varias llamadas y esperar a todas.
>kt
import kotlinx.coroutines.*
fun main() = runBlocking {
    val job = launch { delay(20); println("mail sent") }
    val total = async { 21 * 2 }
    println(total.await()) // 42
    job.join()
}
<
! runBlocking inside a request handler. It holds the thread you wanted to free. | runBlocking dentro de un manejador de peticiones. Retiene el hilo que querías liberar.
? You need the result of parallel work. Which builder? | Necesitas el resultado de un trabajo en paralelo. ¿Qué constructor?
+ async
- launch
- delay
= await on the Deferred gives you the value or the error. | await sobre el Deferred te da el valor o el error.

# Coroutines Behavior
Structured concurrency: a scope waits for its children, and a failure cancels the siblings. Cancellation is cooperative. | Concurrencia estructurada: un ámbito espera a sus hijos y un fallo cancela a los hermanos. La cancelación es cooperativa.
When a client leaves, the request can cancel everything it started. | Cuando un cliente se va, la petición puede cancelar todo lo que inició.
>kt
import kotlinx.coroutines.*
val r = runBlocking {
    withTimeoutOrNull(50) { delay(1000); "late" } ?: "gave up"
}
println(r) // gave up
<
! A long calculation that never suspends. It ignores cancellation. Call ensureActive() now and then. | Un cálculo largo que nunca se suspende. Ignora la cancelación. Llama a ensureActive() de vez en cuando.
? One child of coroutineScope fails. What happens to the others? | Falla un hijo de coroutineScope. ¿Qué pasa con los demás?
+ They are cancelled | Se cancelan
- They continue | Continúan
- They restart | Se reinician
= Use supervisorScope when the children must fail independently. | Usa supervisorScope cuando deban fallar por separado.

# Asynchronous Flow
A Flow sends several values over time. It is cold: nothing runs until someone collects it. | Un Flow envía varios valores en el tiempo. Es frío: nada corre hasta que alguien lo recolecta.
Good for reading large results in pieces or sending live updates. | Bueno para leer resultados grandes por partes o enviar novedades en vivo.
>kt
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*
fun ticks() = flow { for (i in 1..3) { delay(5); emit(i) } }
println(runBlocking { ticks().map { it * 10 }.toList() }) // [10, 20, 30]
<
! Creating a flow and never collecting it. The query never runs. | Crear un flow y no recolectarlo nunca. La consulta no se ejecuta.
? Two collectors read the same cold flow. How often does its block run? | Dos recolectores leen el mismo flow frío. ¿Cuántas veces corre su bloque?
+ Twice | Dos
- Once | Una
- Never | Ninguna
= Each collection starts again. shareIn makes a hot flow with one source. | Cada recolección empieza de nuevo. shareIn crea un flow caliente con una sola fuente.

# Coroutines Best practices
Receive the scope or dispatcher from outside, avoid GlobalScope and let CancellationException pass. | Recibe el ámbito o el dispatcher desde fuera, evita GlobalScope y deja pasar CancellationException.
Work without an owner keeps running after shutdown and hides its errors. | El trabajo sin dueño sigue tras el cierre y esconde sus errores.
>kt
import kotlinx.coroutines.*
suspend fun load(io: CoroutineDispatcher = Dispatchers.IO) = withContext(io) { "rows" }
fun main() = runBlocking { println(load()) } // rows
<
! catch (e: Exception) around a suspend call. It also swallows cancellation. Rethrow it. | catch (e: Exception) alrededor de una llamada suspend. También se traga la cancelación. Vuelve a lanzarla.
? Why pass the dispatcher as a parameter? | ¿Por qué pasar el dispatcher como parámetro?
+ Tests can replace it with a controlled one | Las pruebas pueden cambiarlo por uno controlado
- It makes the code run on the GPU | Hace que corra en la GPU
- Kotlin requires it | Kotlin lo exige
= A test dispatcher controls virtual time, so tests are fast and repeatable. | Un dispatcher de prueba controla el tiempo virtual; las pruebas son rápidas y repetibles.

# Understanding Packages
A package groups names and avoids clashes: shop.orders.Order and shop.stock.Order can both exist. | Un paquete agrupa nombres y evita choques: shop.orders.Order y shop.stock.Order pueden coexistir.
Group by feature, such as orders, instead of by kind, such as controllers. | Agrupa por funcionalidad, como orders, en vez de por tipo, como controllers.
>kt
package shop.orders
class Order(val id: Int)
fun main() { println(Order(1).javaClass.simpleName) } // Order
<
! Thinking that Kotlin checks the folder. It accepts any folder, but tools and people expect a match. | Pensar que Kotlin exige la carpeta. Acepta cualquiera, pero herramientas y personas esperan que coincida.
? What is the usual package for the company shop.example? | ¿Cuál es el paquete habitual para la empresa shop.example?
+ example.shop
- shop/example
- ShopExample
= The domain is written backwards to be unique. | El dominio se escribe al revés para ser único.

# Importing Packages
import lets you use a short name. as renames it when two names clash. | import permite usar un nombre corto. as lo renombra cuando dos nombres chocan.
Renaming keeps a database Order and an API Order apart in one file. | Renombrar separa un Order de base de datos y otro de la API en un archivo.
>kt
import java.time.LocalDate as Day
println(Day.of(2026, 1, 31).plusMonths(1)) // 2026-02-28
<
! Wildcard imports from two libraries. An update may add a name that clashes. | Importaciones con asterisco de dos bibliotecas. Una actualización puede añadir un nombre que choque.
? Can you import a top-level function? | ¿Puedes importar una función de nivel superior?
+ Yes, by its package and name | Sí, por su paquete y nombre
- No, only classes | No, solo clases
- Only from Java | Solo desde Java
= Kotlin functions can live outside classes and are imported like them. | Las funciones de Kotlin pueden vivir fuera de clases y se importan igual.

# Standard Library
The functions and types that come with Kotlin: collections, text, ranges, Result, time and more. | Las funciones y tipos que trae Kotlin: colecciones, texto, rangos, Result, tiempo y más.
Look here before adding a dependency. | Busca aquí antes de añadir una dependencia.
>kt
println("a-b-c".split("-").joinToString("+")) // a+b+c
println((1..6).chunked(3).map { it.sum() }) // [6, 15]
println("7".padStart(3, '0')) // 007
<
! Writing your own joinToString or groupBy. Yours will miss a case. | Escribir tu propio joinToString o groupBy. Al tuyo le faltará un caso.
? You need to split 1,000 ids into groups of 100. What do you do first? | Debes dividir 1000 ids en grupos de 100. ¿Qué haces primero?
+ Look in the standard library | Buscar en la biblioteca estándar
- Add a library | Añadir una biblioteca
- Write nested loops | Escribir bucles anidados
= chunked already exists. | chunked ya existe.

# Default Imports
Every file already imports kotlin.*, kotlin.collections.*, kotlin.io.*, kotlin.text.* and a few more. On the JVM also java.lang.*. | Cada archivo ya importa kotlin.*, kotlin.collections.*, kotlin.io.*, kotlin.text.* y algunos más. En la JVM también java.lang.*.
That is why println and listOf need no import. | Por eso println y listOf no necesitan import.
>kt
println(listOf("x").size) // 1
println(java.util.UUID(0, 1)) // 00000000-0000-0000-0000-000000000001
<
! Expecting java.util or java.time to be included. They are not. | Esperar que java.util o java.time estén incluidos. No lo están.
? Which one needs an import? | ¿Cuál necesita un import?
+ LocalDate
- mapOf
- String
= LocalDate lives in java.time, which is not a default import. | LocalDate está en java.time, que no se importa por defecto.

# Opt-in Requirements
Some APIs are marked as experimental. You accept the risk with @OptIn, otherwise the compiler warns or stops you. | Algunas API están marcadas como experimentales. Aceptas el riesgo con @OptIn; si no, el compilador avisa o te detiene.
Your own library can use it to publish something that may still change. | Tu propia biblioteca puede usarlo para publicar algo que aún puede cambiar.
>kt
@RequiresOptIn annotation class Preview
@Preview fun newPrice() = 5
@OptIn(Preview::class)
fun main() { println(newPrice()) } // 5
<
! Turning it on for the whole project. Nobody notices the next experimental call. | Activarlo en todo el proyecto. Nadie nota la siguiente llamada experimental.
? Where should you put @OptIn? | ¿Dónde conviene poner @OptIn?
+ On the smallest part that needs it | En la parte más pequeña que lo necesite
- In every file | En cada archivo
- Nowhere, it is only a comment | En ningún sitio, es solo un comentario
= A small scope shows exactly where an update may break. | Un alcance pequeño muestra dónde puede romper una actualización.

# Kotlin Libraries
Official libraries are published separately: kotlinx.coroutines, kotlinx.serialization, kotlinx-datetime, kotlin-test. | Las bibliotecas oficiales se publican aparte: kotlinx.coroutines, kotlinx.serialization, kotlinx-datetime, kotlin-test.
Separate versions let you update one without changing the language. | Las versiones separadas permiten actualizar una sin cambiar el lenguaje.
>kt?
dependencies {
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:VERSION")
    testImplementation(kotlin("test"))
}
<
! Adding a library for one function. Each one brings updates and security work. | Añadir una biblioteca por una función. Cada una trae actualizaciones y trabajo de seguridad.
? What should you check before adding a library? | ¿Qué debes revisar antes de añadir una biblioteca?
+ Its maintenance, licence and dependencies | Su mantenimiento, licencia y dependencias
- Its logo | Su logotipo
- Only its number of stars | Solo su número de estrellas
= You will depend on it for years. | Dependerás de ella durante años.

# Test Library
kotlin.test gives assertEquals, assertFailsWith and @Test, and runs on top of JUnit. | kotlin.test ofrece assertEquals, assertFailsWith y @Test, y corre sobre JUnit.
Name tests as sentences between backticks to describe the rule. | Nombra las pruebas como frases entre acentos graves para describir la regla.
>kt?
class FeeTest {
    @Test fun `a payment of zero has no fee`() {
        assertEquals(0, fee(0))
    }
    @Test fun `a negative payment is rejected`() {
        assertFailsWith<IllegalArgumentException> { fee(-1) }
    }
}
<
! Swapping expected and actual. The failure message then points the wrong way. | Intercambiar el valor esperado y el real. El mensaje de fallo confunde.
? How do you test that invalid input is rejected? | ¿Cómo pruebas que una entrada inválida se rechaza?
+ assertFailsWith
- assertTrue(true)
- A try without assertions | Un try sin comprobaciones
= The test must fail when no exception is thrown. | La prueba debe fallar si no se lanza ninguna excepción.

# Serialization
Turning an object into JSON or bytes, and back. kotlinx.serialization writes that code while compiling. | Convertir un objeto en JSON o bytes, y al revés. kotlinx.serialization genera ese código al compilar.
Your JSON is a contract. Use separate request and response classes. | Tu JSON es un contrato. Usa clases separadas para petición y respuesta.
>kt?
@Serializable data class User(val id: Int, val nick: String? = null)
val u = Json.decodeFromString<User>("""{"id":1}""")
println(Json.encodeToString(u))
<
! Serializing the database entity. A new private column appears in the public API. | Serializar la entidad de la base de datos. Una columna privada nueva aparece en la API pública.
? A client sends an unknown field. What should you decide on purpose? | Un cliente envía un campo desconocido. ¿Qué debes decidir a propósito?
+ Whether to ignore it or reject the request | Si ignorarlo o rechazar la petición
- Which colour to log | Qué color registrar
- Nothing, it cannot happen | Nada, no puede pasar
= kotlinx.serialization rejects unknown keys by default. ignoreUnknownKeys changes that. | kotlinx.serialization rechaza claves desconocidas por defecto. ignoreUnknownKeys lo cambia.

# I/O Library
kotlinx-io offers buffers, sources and sinks that work on every Kotlin platform. | kotlinx-io ofrece búferes, fuentes y destinos que funcionan en todas las plataformas de Kotlin.
On a JVM-only backend, java.nio.file with Kotlin extensions is normally enough. | En un backend solo JVM suele bastar java.nio.file con las extensiones de Kotlin.
! Mixing two I/O styles in one module. Closing rules get confused. | Mezclar dos estilos de E/S en un módulo. Se confunden las reglas de cierre.
? When does kotlinx-io help most? | ¿Cuándo ayuda más kotlinx-io?
+ When code is shared between platforms | Cuando el código se comparte entre plataformas
- When you print text | Cuando imprimes texto
- When you use SQL | Cuando usas SQL
= java.nio exists only on the JVM. | java.nio existe solo en la JVM.

# Date & Time in Kotlin
On the JVM use java.time. In shared code use kotlinx-datetime. kotlin.time.Duration measures lengths of time. | En la JVM usa java.time. En código compartido, kotlinx-datetime. kotlin.time.Duration mide duraciones.
Durations with units avoid the question “is 30 seconds or milliseconds?”. | Las duraciones con unidad evitan la duda «¿30 son segundos o milisegundos?».
>kt
import kotlin.time.Duration.Companion.seconds
val limit = 90.seconds
println(limit) // 1m 30s
println(limit.inWholeMilliseconds) // 90000
<
! Storing local time without a zone. Twice a year it is ambiguous. | Guardar la hora local sin zona. Dos veces al año es ambigua.
? What do you store for “the moment the payment happened”? | ¿Qué guardas para «el momento en que ocurrió el pago»?
+ An instant in UTC | Un instante en UTC
- The local time as text | La hora local como texto
- Only the date | Solo la fecha
= Convert to the zone of the reader when you show it. | Conviértelo a la zona del lector al mostrarlo.

# JVM Metadata
Kotlin writes extra information in each class file, in the @Metadata annotation. A library can read it. | Kotlin escribe información extra en cada clase, en la anotación @Metadata. Una biblioteca puede leerla.
Tools use it to see nullability or default values that Java bytecode cannot express. | Las herramientas la usan para ver nulabilidad o valores por defecto que el bytecode no expresa.
>kt
class User(val name: String)
println(User::class.java.isAnnotationPresent(Metadata::class.java)) // true
<
! Removing it with an optimiser. Reflection-based libraries may stop working. | Eliminarla con un optimizador. Las bibliotecas basadas en reflexión pueden fallar.
? Who normally needs to read this metadata? | ¿Quién necesita leer estos metadatos?
+ Authors of tools and libraries | Quienes crean herramientas y bibliotecas
- Every endpoint | Cada endpoint
- The database | La base de datos
= Application code rarely touches it. | El código de aplicación rara vez la toca.

# Build Tool API
An interface through which build systems start the Kotlin compiler without depending on its internals. | Una interfaz con la que los sistemas de construcción lanzan el compilador sin depender de su interior.
It matters if you write a build plugin. In a normal project Gradle or Maven uses it for you. | Importa si escribes un plugin de construcción. En un proyecto normal Gradle o Maven lo usan por ti.
! Calling internal compiler classes from a plugin. They change without notice. | Llamar a clases internas del compilador desde un plugin. Cambian sin aviso.
? What does a stable build API protect you from? | ¿De qué protege una API de construcción estable?
+ Breaking with each compiler version | De romperse con cada versión del compilador
- Slow networks | De redes lentas
- Wrong business rules | De reglas de negocio erróneas
= The contract stays while the implementation changes. | El contrato se mantiene mientras cambia la implementación.

# Gradle Plugins
A plugin adds tasks and conventions to a build. kotlin("jvm") teaches Gradle to compile Kotlin. | Un plugin añade tareas y convenciones a la construcción. kotlin("jvm") enseña a Gradle a compilar Kotlin.
Put rules shared by many modules in a convention plugin, not in copies. | Pon las reglas compartidas por varios módulos en un plugin de convención, no en copias.
>kt?
plugins {
    kotlin("jvm") version "VERSION"
    application
}
kotlin { jvmToolchain(21) }
<
! Applying a plugin you found without checking its author. It runs code on your machine and pipeline. | Aplicar un plugin sin revisar su autor. Ejecuta código en tu máquina y en el pipeline.
? What does jvmToolchain(21) do? | ¿Qué hace jvmToolchain(21)?
+ Builds with JDK 21 on every machine | Construye con JDK 21 en toda máquina
- Uses 21 threads | Usa 21 hilos
- Sets version 21 of Kotlin | Fija la versión 21 de Kotlin
= The toolchain removes differences between laptops. | La toolchain elimina diferencias entre portátiles.

# KDoc
Documentation written between /** and */ next to the code. @param and @return describe the contract. | Documentación escrita entre /** y */ junto al código. @param y @return describen el contrato.
Write the limits a caller cannot guess: units, errors, who closes what. | Escribe los límites que quien llama no adivina: unidades, errores, quién cierra qué.
>kt
/** Fee in cents. @param cents amount to send, never negative. */
fun fee(cents: Long) = maxOf(25, cents / 100)
println(fee(10_000)) // 100
<
! “Gets the name” above getName. It says nothing new. | «Obtiene el nombre» sobre getName. No dice nada nuevo.
? What is most useful in the KDoc of a money function? | ¿Qué es lo más útil en el KDoc de una función de dinero?
+ The unit of the amount | La unidad del importe
- The date it was written | La fecha en que se escribió
- The name of the file | El nombre del archivo
= Cents or euros? That mistake is expensive. | ¿Centavos o euros? Ese error sale caro.

# Dokka
The tool that turns KDoc into a documentation site. | La herramienta que convierte KDoc en un sitio de documentación.
Worth it for libraries used by other teams. | Vale la pena en bibliotecas que usan otros equipos.
>sh
./gradlew dokkaGenerate
<
! Generating pages from empty comments. Readers find names they already knew. | Generar páginas de comentarios vacíos. Quien lee halla nombres que ya conocía.
? When should the documentation be generated? | ¿Cuándo debe generarse la documentación?
+ In the pipeline, with each release | En el pipeline, con cada versión
- Once a year | Una vez al año
- By hand when someone asks | A mano cuando alguien la pide
= Then it always matches the published version. | Así siempre coincide con la versión publicada.

# TeamCity
A server from JetBrains that builds and tests each change. Its settings can be written in Kotlin. | Un servidor de JetBrains que construye y prueba cada cambio. Su configuración puede escribirse en Kotlin.
The ideas are the same as in GitHub Actions or GitLab CI: triggers, steps, artefacts and results. | Las ideas son las mismas que en GitHub Actions o GitLab CI: disparadores, pasos, artefactos y resultados.
! Configuring builds by hand in the web page. Nobody can review or restore them. | Configurar construcciones a mano en la web. Nadie puede revisarlas ni restaurarlas.
? Why store the build settings in the repository? | ¿Por qué guardar la configuración en el repositorio?
+ Changes are reviewed and can be undone | Los cambios se revisan y se pueden deshacer
- It makes builds free | Hace gratis las construcciones
- The server cannot save them | El servidor no puede guardarla
= The build is part of the product and needs history too. | La construcción es parte del producto y también necesita historial.

# Server-side Apps
Kotlin runs on the server with Spring Boot, Ktor, Quarkus, Micronaut or http4k. | Kotlin corre en el servidor con Spring Boot, Ktor, Quarkus, Micronaut o http4k.
Choose by team knowledge and needs. The domain code should not notice the framework. | Elige por conocimiento del equipo y necesidades. El dominio no debería notar el framework.
! Importing framework annotations in the domain. Changing or testing it becomes costly. | Importar anotaciones del framework en el dominio. Cambiarlo o probarlo se encarece.
? Your team knows Spring and must deliver in a month. Which is the sensible choice? | Tu equipo conoce Spring y debe entregar en un mes. ¿Qué es lo sensato?
+ Kotlin with Spring Boot | Kotlin con Spring Boot
- The newest framework | El framework más nuevo
- Writing your own server | Escribir tu propio servidor
= What a team can operate matters more than novelty. | Lo que un equipo sabe operar pesa más que la novedad.

# Ktor
A light framework from JetBrains, built on coroutines. You install only the features you need. | Un framework ligero de JetBrains, basado en corrutinas. Instalas solo las funciones que necesitas.
Fits small services and teams that want explicit code instead of annotations. | Conviene a servicios pequeños y equipos que prefieren código explícito a anotaciones.
>kt?
fun Application.module() {
    install(ContentNegotiation) { json() }
    routing {
        get("/orders/{id}") {
            val id = call.parameters["id"]?.toIntOrNull()
                ?: return@get call.respond(HttpStatusCode.BadRequest)
            call.respond(orders.find(id) ?: return@get call.respond(HttpStatusCode.NotFound))
        }
    }
}
<
! Calling JDBC directly in a handler. It blocks a thread that serves other requests. | Llamar a JDBC directamente en un manejador. Bloquea un hilo que atiende otras peticiones.
? How do you add JSON support to a Ktor server? | ¿Cómo añades JSON a un servidor Ktor?
+ Install a plugin | Instalando un plugin
- It is always active | Siempre está activo
- With an XML file | Con un archivo XML
= Ktor starts almost empty. Each capability is installed by name. | Ktor empieza casi vacío. Cada capacidad se instala por nombre.

# Vert.x
A toolkit for the JVM that reacts to events on a few threads called event loops. | Un conjunto de herramientas para la JVM que reacciona a eventos en unos pocos hilos llamados event loops.
Handles many connections with little memory. It has support for Kotlin coroutines. | Maneja muchas conexiones con poca memoria. Admite corrutinas de Kotlin.
! Blocking the event loop. Every connection on that thread waits. | Bloquear el event loop. Toda conexión de ese hilo espera.
? A handler computes for two seconds on the event loop. What do users see? | Un manejador calcula dos segundos en el event loop. ¿Qué ven los usuarios?
+ Other requests also freeze | Otras peticiones también se congelan
- Only that request is slow | Solo esa petición es lenta
- Nothing changes | Nada cambia
= Move heavy work to a worker thread. | Lleva el trabajo pesado a un hilo de trabajo.

# Code Organization
Small files with one topic, packages by feature and clear directions: the domain does not know the web layer. | Archivos pequeños con un tema, paquetes por funcionalidad y direcciones claras: el dominio no conoce la capa web.
A new person should find where to change a rule in minutes. | Una persona nueva debería hallar dónde cambiar una regla en minutos.
! A util package that everything uses. It becomes a drawer without a label. | Un paquete util que todo usa. Se vuelve un cajón sin etiqueta.
? Where would you put the rule “orders above 100 ship free”? | ¿Dónde pondrías la regla «pedidos de más de 100 viajan gratis»?
+ In the orders feature, in the domain | En la funcionalidad de pedidos, en el dominio
- In util
- In the controller | En el controlador
= Code that changes for the same reason lives together. | El código que cambia por la misma razón vive junto.

# I/O
Input and output: files, network and console. It is thousands of times slower than memory and it can fail. | Entrada y salida: archivos, red y consola. Es miles de veces más lenta que la memoria y puede fallar.
Plan for three things: failure, slowness and closing what you opened. | Prevé tres cosas: el fallo, la lentitud y cerrar lo que abriste.
>kt
val text = "a\nb\nc".reader().use { it.readLines() }
println(text) // [a, b, c]
<
! Opening a resource without use. After some hours the process runs out of file handles. | Abrir un recurso sin use. Tras unas horas el proceso agota los descriptores.
? What does use guarantee? | ¿Qué garantiza use?
+ The resource closes even after an error | El recurso se cierra incluso tras un error
- The read is faster | La lectura es más rápida
- The file exists | El archivo existe
= It is a try with finally, already written for you. | Es un try con finally, ya escrito por ti.

# Creating Files
Path and Files create files and folders. createTempFile gives a unique name. | Path y Files crean archivos y carpetas. createTempFile da un nombre único.
Containers lose their disk on restart. Store lasting files in object storage. | Los contenedores pierden su disco al reiniciar. Guarda lo duradero en un almacén de objetos.
>kt
import kotlin.io.path.*
val f = createTempFile("report", ".txt")
println(f.exists()) // true
f.deleteExisting()
println(f.exists()) // false
<
! Using a file name sent by a user. ../../etc/passwd leaves your folder. | Usar un nombre de archivo enviado por un usuario. ../../etc/passwd sale de tu carpeta.
? A user uploads “../../a.txt”. What name do you store? | Un usuario sube «../../a.txt». ¿Con qué nombre lo guardas?
+ One you generate | Uno generado por ti
- The one received | El recibido
- The one received in capitals | El recibido en mayúsculas
= Keep the original name only as text to show. | Conserva el nombre original solo como texto para mostrar.

# Writing & Reading Files
readText loads everything. useLines goes line by line. Always name the encoding when others wrote the file. | readText carga todo. useLines va línea por línea. Indica la codificación si otros escribieron el archivo.
A 2 GB file with readText can bring a server down. | Un archivo de 2 GB con readText puede tumbar un servidor.
>kt
import kotlin.io.path.*
val f = createTempFile()
f.writeText("5\n7\n")
println(f.useLines { it.sumOf(String::toInt) }) // 12
f.deleteExisting()
<
! Writing directly over an important file. If the process stops halfway you lose both versions. | Escribir directamente sobre un archivo importante. Si el proceso para a mitad pierdes ambas versiones.
? How do you replace a file safely? | ¿Cómo reemplazas un archivo con seguridad?
+ Write a temporary one, then rename it | Escribir uno temporal y luego renombrarlo
- Delete it and then write | Borrarlo y luego escribir
- Write it twice | Escribirlo dos veces
= Readers see the old file or the new one, never half of it. | Los lectores ven el archivo viejo o el nuevo, nunca la mitad.

# Buffered Streams
A buffer gathers small reads or writes and does them in one larger operation. | Un búfer reúne lecturas o escrituras pequeñas y las hace en una operación mayor.
Fewer system calls means much faster files and sockets. | Menos llamadas al sistema significa archivos y sockets mucho más rápidos.
>kt
val out = java.io.ByteArrayOutputStream()
out.bufferedWriter().use { w -> repeat(3) { w.write("row$it;") } }
println(out.toString()) // row0;row1;row2;
<
! Forgetting to flush or close. The last block never reaches the disk. | Olvidar flush o close. El último bloque nunca llega al disco.
? A file is missing its last lines. What is the first suspicion? | A un archivo le faltan las últimas líneas. ¿Cuál es la primera sospecha?
+ The writer was not closed | No se cerró el escritor
- The disk is too fast | El disco es demasiado rápido
- The lines were too long | Las líneas eran muy largas
= They were still in the buffer when the program ended. | Seguían en el búfer cuando terminó el programa.

# Java Interoperability
Kotlin calls Java and Java calls Kotlin inside the same project. | Kotlin llama a Java y Java llama a Kotlin dentro del mismo proyecto.
You can migrate file by file, starting with tests. | Puedes migrar archivo por archivo, empezando por las pruebas.
>kt
val list = java.util.ArrayList<String>()
list.add("from Java")
println(list.first()) // from Java
<
! Trusting that a Java method never returns null. Declare the type you accept. | Confiar en que un método Java nunca devuelve null. Declara el tipo que aceptas.
? What is a good first step to bring Kotlin into a Java service? | ¿Cuál es un buen primer paso para llevar Kotlin a un servicio Java?
+ One small, well-tested module | Un módulo pequeño y bien probado
- Converting everything in one weekend | Convertir todo en un fin de semana
- The payment core | El núcleo de pagos
= You learn with little risk and can go back. | Aprendes con poco riesgo y puedes volver atrás.

# Kotlin/Java
Kotlin/JVM is the most used target. Your code becomes .class files for a chosen Java version. | Kotlin/JVM es el destino más usado. Tu código se vuelve archivos .class para una versión de Java.
The version you target must exist where the service runs. | La versión que eliges debe existir donde corre el servicio.
! UnsupportedClassVersionError at startup: it was compiled for a newer Java than the server has. | UnsupportedClassVersionError al arrancar: se compiló para un Java más nuevo que el del servidor.
? That error appears in production. What do you compare? | Aparece ese error en producción. ¿Qué comparas?
+ The JVM target with the installed Java | El destino JVM con el Java instalado
- The Kotlin files with Java files | Los archivos Kotlin con los Java
- The memory with the disk | La memoria con el disco
= A JVM runs older class files, but not newer ones. | Una JVM ejecuta clases más antiguas, pero no más nuevas.

# Java from Kotlin
Java getters appear as properties, and a lambda can replace an interface with one method. | Los getters de Java aparecen como propiedades y una lambda puede reemplazar una interfaz de un método.
Types without null information are shown as String!. You decide how to treat them. | Los tipos sin información de nulos se ven como String!. Tú decides cómo tratarlos.
>kt
val t = Thread { println("run") }
t.name = "worker"
println(t.name) // worker
t.start(); t.join()
<
! Spreading a String! through the code. Convert it to String or String? where it enters. | Repartir un String! por el código. Conviértelo a String o String? donde entra.
? What does String! mean in the IDE? | ¿Qué significa String! en el IDE?
+ Kotlin does not know if it can be null | Kotlin no sabe si puede ser null
- It is never null | Nunca es null
- It is important | Es importante
= It is a platform type. The check becomes your job. | Es un tipo de plataforma. Comprobarlo te toca a ti.

# Kotlin from Java
Java sees properties as getters and top-level functions as static methods of FileKt. @JvmStatic, @JvmOverloads and @Throws adjust the result. | Java ve las propiedades como getters y las funciones sueltas como métodos estáticos de FileKt. @JvmStatic, @JvmOverloads y @Throws lo ajustan.
Needed when a Kotlin library serves Java teams. | Necesario cuando una biblioteca Kotlin sirve a equipos Java.
>kt
class Tax { companion object { @JvmStatic fun of(n: Int) = n / 5 } }
fun main() { println(Tax.of(100)) } // 20
<
! Default parameters without @JvmOverloads. Java must pass every argument. | Parámetros por defecto sin @JvmOverloads. Java debe pasar todos los argumentos.
? Java cannot catch your IOException because it is “never thrown”. What do you add? | Java no puede capturar tu IOException porque «nunca se lanza». ¿Qué añades?
+ @Throws(IOException::class)
- @JvmStatic
- open
= Kotlin does not declare checked exceptions unless you ask for it. | Kotlin no declara excepciones comprobadas salvo que lo pidas.

# Kotlin Multiplatform
Shares Kotlin code between JVM, Android, iOS, web and native. expect declares a piece that each platform completes with actual. | Comparte código Kotlin entre JVM, Android, iOS, web y nativo. expect declara una pieza que cada plataforma completa con actual.
A backend can share request models and validation with the mobile app. | Un backend puede compartir modelos y validación con la app móvil.
>kt?
// commonMain
expect fun platformName(): String
// jvmMain
actual fun platformName() = "JVM"
<
! Sharing everything from day one. Begin with models and rules. | Compartir todo desde el primer día. Empieza por modelos y reglas.
? What is the safest thing to share first? | ¿Qué es lo más seguro para compartir primero?
+ Validation rules without platform calls | Reglas de validación sin llamadas de plataforma
- The database driver | El controlador de base de datos
- The screens | Las pantallas
= Pure code runs the same everywhere. | El código puro corre igual en todas partes.

# Kotlin/JavaScript
Compiles Kotlin to JavaScript for browsers or Node.js. | Compila Kotlin a JavaScript para navegadores o Node.js.
Interesting if you already share Kotlin code. Otherwise TypeScript has a larger community. | Interesante si ya compartes código Kotlin. Si no, TypeScript tiene una comunidad mayor.
! Ignoring the size of the download. The standard library travels too. | Ignorar el tamaño de la descarga. La biblioteca estándar también viaja.
? Which case favours Kotlin/JS? | ¿Qué caso favorece Kotlin/JS?
+ Reusing shared validation in the browser | Reutilizar validación compartida en el navegador
- A static page | Una página estática
- A SQL report | Un informe SQL
= Its value comes from shared code. | Su valor viene del código compartido.

# Kotlin/WASM
Compiles Kotlin to WebAssembly, a compact binary format that browsers and some servers run. | Compila Kotlin a WebAssembly, un formato binario compacto que ejecutan navegadores y algunos servidores.
Check its stability level and browser support before you depend on it. | Revisa su nivel de estabilidad y el soporte de navegadores antes de depender de él.
! Expecting it to touch the page by itself. It reaches the DOM through JavaScript. | Esperar que toque la página por sí solo. Llega al DOM a través de JavaScript.
? Where does WebAssembly stand out? | ¿Dónde destaca WebAssembly?
+ Heavy calculation | Cálculo pesado
- Changing one text | Cambiar un texto
- Storing passwords | Guardar contraseñas
= For small page changes the crossing costs more than it gives. | Para cambios pequeños el cruce cuesta más de lo que da.

# Kotlin/Native
Compiles to a program that needs no JVM. It starts quickly and uses little memory. | Compila a un programa que no necesita JVM. Arranca rápido y usa poca memoria.
Used for iOS, command-line tools and embedded systems. | Se usa para iOS, herramientas de terminal y sistemas embebidos.
! Expecting Java libraries to work. Only multiplatform or C libraries do. | Esperar que funcionen las bibliotecas Java. Solo las multiplataforma o de C.
? What is the main advantage for a command-line tool? | ¿Cuál es la ventaja principal en una herramienta de terminal?
+ It starts at once and needs no Java | Arranca al instante y no necesita Java
- It can use Spring | Puede usar Spring
- It needs no testing | No necesita pruebas
= The user gets a single executable. | El usuario recibe un solo ejecutable.

# C Interoperability
cinterop reads a C header and creates Kotlin functions to call it from Kotlin/Native. | cinterop lee una cabecera de C y crea funciones Kotlin para llamarla desde Kotlin/Native.
Gives access to system libraries that have no Kotlin version. | Da acceso a bibliotecas del sistema sin versión Kotlin.
! Forgetting who frees the memory. C has no garbage collector. | Olvidar quién libera la memoria. C no tiene recolector de basura.
? What does memScoped { } do? | ¿Qué hace memScoped { }?
+ Frees its C memory on leaving the block | Libera su memoria de C al salir del bloque
- Encrypts memory | Cifra la memoria
- Doubles memory | Duplica la memoria
= Memory reserved inside lives exactly as long as the block. | La memoria reservada dentro vive lo que dura el bloque.

# Swift/Objective-C Interop.
Kotlin/Native produces a framework that an iOS app imports as if it were its own. | Kotlin/Native produce un framework que una app iOS importa como propio.
Names and errors look different in Swift. Review the public API with the iOS team. | Los nombres y errores se ven distintos en Swift. Revisa la API pública con el equipo iOS.
! An exception that is not declared with @Throws closes the app. | Una excepción no declarada con @Throws cierra la app.
? Who should review the shared API? | ¿Quién debe revisar la API compartida?
+ The people who call it from Swift | Quienes la llaman desde Swift
- Only backend | Solo backend
- Nobody, it is generated | Nadie, es generada
= A comfortable API in Kotlin can be awkward in Swift. | Una API cómoda en Kotlin puede ser incómoda en Swift.

# Compose Multiplatform
A UI toolkit that describes screens with functions and shares them between Android, iOS, desktop and web. | Un kit de interfaz que describe pantallas con funciones y las comparte entre Android, iOS, escritorio y web.
As a backend engineer you need its idea: the screen is a function of the state you send. | Como ingeniero backend te basta su idea: la pantalla es función del estado que envías.
! An API that needs five calls for one screen. Offer the state the screen needs. | Una API que exige cinco llamadas para una pantalla. Ofrece el estado que la pantalla necesita.
? In declarative UI, how do you change the screen? | En una interfaz declarativa, ¿cómo cambias la pantalla?
+ Change the state | Cambias el estado
- Edit each label by hand | Editas cada etiqueta a mano
- Restart the app | Reinicias la app
= The functions run again with the new state. | Las funciones corren otra vez con el estado nuevo.

# Android SDK
The tools and libraries for building Android apps: activities, permissions, storage and emulators. | Las herramientas y bibliotecas para crear apps Android: actividades, permisos, almacenamiento y emuladores.
Mobile clients lose connection and are updated late. Your API must accept old versions for months. | Los clientes móviles pierden conexión y se actualizan tarde. Tu API debe aceptar versiones viejas durante meses.
! Removing a field from the response because the new app does not use it. Old apps still do. | Quitar un campo de la respuesta porque la app nueva no lo usa. Las viejas sí.
? A phone sends the same payment twice after losing signal. What protects you? | Un teléfono envía dos veces el mismo pago tras perder señal. ¿Qué te protege?
+ An idempotency key | Una clave de idempotencia
- A longer password | Una contraseña más larga
- A bigger server | Un servidor más grande
= The server recognises the repeated key and returns the first result. | El servidor reconoce la clave repetida y devuelve el primer resultado.

# Android Studio
The IDE for Android, based on IntelliJ IDEA, with emulators and profilers. | El IDE para Android, basado en IntelliJ IDEA, con emuladores y perfiladores.
Its network inspector shows what the app really sends to your API. | Su inspector de red muestra lo que la app envía de verdad a tu API.
! Testing your API only with a fast connection. The emulator can slow it down. | Probar tu API solo con conexión rápida. El emulador puede ralentizarla.
? From the emulator, localhost points to… | Desde el emulador, localhost apunta a…
+ The emulator itself | El propio emulador
- Your computer | Tu computadora
- The production server | El servidor de producción
= Use 10.0.2.2 to reach your computer. | Usa 10.0.2.2 para llegar a tu computadora.

# Android Jetpack
A set of libraries for common app needs: Room for a local database, WorkManager for deferred work, ViewModel for state. | Un conjunto de bibliotecas para necesidades comunes: Room para base local, WorkManager para trabajo diferido, ViewModel para estado.
WorkManager retries when the network returns, so your endpoints will receive repeated and late requests. | WorkManager reintenta al volver la red, así que tus endpoints recibirán peticiones repetidas y tardías.
! Assuming requests arrive in the order they were made. | Suponer que las peticiones llegan en el orden en que se hicieron.
? An old update arrives after a newer one. What helps the server? | Una actualización vieja llega después de una nueva. ¿Qué ayuda al servidor?
+ A version number in the record | Un número de versión en el registro
- A larger screen | Una pantalla mayor
- More memory | Más memoria
= The server rejects a change made on an outdated version. | El servidor rechaza un cambio hecho sobre una versión obsoleta.

# Kotlin Scripting
A .kts file runs from top to bottom without main. Gradle build files are Kotlin scripts. | Un archivo .kts corre de arriba abajo sin main. Los archivos de Gradle son scripts de Kotlin.
Good for a repeated task that the team already understands in Kotlin. | Bueno para una tarea repetida que el equipo ya entiende en Kotlin.
>sh
kotlinc -script clean.main.kts
<
! Scripts that change production without a dry run. Print the plan first. | Scripts que cambian producción sin simulacro. Imprime antes el plan.
? What should a script that deletes files do first? | ¿Qué debe hacer primero un script que borra archivos?
+ Show what it would delete | Mostrar qué borraría
- Delete quickly | Borrar rápido
- Hide errors | Ocultar errores
= A dry run turns a disaster into a correction. | Un simulacro convierte un desastre en una corrección.

# Competitive Programming
Solving short problems with strict limits of time and memory. | Resolver problemas cortos con límites estrictos de tiempo y memoria.
Trains complexity and edge cases. It does not train maintenance, teamwork or operations. | Entrena complejidad y casos límite. No entrena mantenimiento, equipo ni operación.
>kt
val input = "3\n4 1 9".reader().buffered()
val n = input.readLine().toInt()
val a = input.readLine().split(" ").map(String::toInt)
println(a.take(n).max()) // 9
<
! Bringing its style to work: one-letter names and no tests. | Llevar su estilo al trabajo: nombres de una letra y sin pruebas.
? n is 100,000 and the limit is one second. Which complexity is reasonable? | n es 100 000 y el límite es un segundo. ¿Qué complejidad es razonable?
+ O(n log n)
- O(n²)
- O(2ⁿ)
= n² would be ten thousand million steps. | n² serían diez mil millones de pasos.

# Data Analysis
Loading, cleaning, grouping and drawing data to answer a question. | Cargar, limpiar, agrupar y dibujar datos para responder una pregunta.
A backend engineer uses it to study latency, errors and costs. | Un ingeniero backend la usa para estudiar latencia, errores y costes.
>kt
val ms = listOf(20, 22, 25, 21, 900).sorted()
println(ms.average()) // 197.6
println(ms[ms.size / 2]) // 22
<
! Reporting only the average. One slow request hides or distorts the picture. | Informar solo el promedio. Una petición lenta oculta o distorsiona la imagen.
? Which number describes the usual user in that example? | ¿Qué número describe al usuario habitual en ese ejemplo?
+ The median, 22 | La mediana, 22
- The average, 197.6 | El promedio, 197,6
- The maximum, 900 | El máximo, 900
= Four of five requests took around 22 ms. Look at the 900 separately. | Cuatro de cinco peticiones tardaron unos 22 ms. Mira el 900 aparte.

# Kotlin Notebooks
A document with text, code cells and results. Each cell runs on its own. | Un documento con texto, celdas de código y resultados. Cada celda se ejecuta por separado.
Good for exploring data or an API and leaving a readable trail. | Bueno para explorar datos o una API y dejar un rastro legible.
! Running cells out of order. The document works for you and fails for others. | Ejecutar celdas en desorden. El documento funciona para ti y falla para otros.
? How do you check that a notebook can be repeated? | ¿Cómo compruebas que un cuaderno se puede repetir?
+ Restart it and run everything from the top | Reiniciarlo y ejecutar todo desde arriba
- Read it once | Leerlo una vez
- Save it twice | Guardarlo dos veces
= A clean run shows hidden dependencies between cells. | Una ejecución limpia muestra dependencias ocultas entre celdas.

# Kotlin DataFrame
A library for tables: read CSV, JSON or SQL, then filter, group and join columns with types. | Una biblioteca para tablas: lee CSV, JSON o SQL y filtra, agrupa y une columnas con tipos.
Use it for files that fit in memory. For more, use the database. | Úsala con archivos que caben en memoria. Para más, usa la base de datos.
>kt?
val df = DataFrame.readCsv("orders.csv")
df.filter { "total"<Int>() > 100 }
    .groupBy("city").count()
<
! Guessing column types. A code such as 00123 loses its zeros if it is read as a number. | Adivinar tipos de columna. Un código como 00123 pierde los ceros si se lee como número.
? How should you read a postal code column? | ¿Cómo lees una columna de códigos postales?
+ As text | Como texto
- As Int | Como Int
- As Double | Como Double
= You never add postal codes, and the zeros matter. | Nunca sumas códigos postales y los ceros importan.

# Kandy
A Kotlin library for charts, made to work with DataFrame and notebooks. | Una biblioteca Kotlin para gráficos, pensada para DataFrame y cuadernos.
A chart of latency over time finds in seconds what a table hides. | Un gráfico de latencia en el tiempo muestra en segundos lo que una tabla esconde.
>kt?
df.plot {
    line { x("hour"); y("p95") }
}
<
! An axis that does not start at zero in a bar chart. Small differences look huge. | Un eje que no empieza en cero en un gráfico de barras. Diferencias pequeñas parecen enormes.
? Which chart shows how latency changes during a day? | ¿Qué gráfico muestra cómo cambia la latencia en un día?
+ A line chart | De líneas
- A pie chart | Circular
- A table | Una tabla
= A line shows change along time. | Una línea muestra el cambio en el tiempo.

# AI Development
Building features with language models from Kotlin: chat, search over documents and agents that call your functions. | Crear funciones con modelos de lenguaje desde Kotlin: chat, búsqueda en documentos y agentes que llaman a tus funciones.
Treat the model as an external service: slow, costly and sometimes wrong. | Trata el modelo como un servicio externo: lento, costoso y a veces equivocado.
! Executing what the model answers without checking it. | Ejecutar lo que responde el modelo sin comprobarlo.
? The model returns JSON for a refund. What do you do before paying? | El modelo devuelve un JSON para un reembolso. ¿Qué haces antes de pagar?
+ Validate it against your own rules | Validarlo con tus propias reglas
- Pay, the JSON is valid | Pagar, el JSON es válido
- Ask the model if it is sure | Preguntar al modelo si está seguro
= Correct format does not mean correct content or permission. | Formato correcto no significa contenido correcto ni permiso.

# Koog
A framework from JetBrains to build AI agents in Kotlin, with tools, memory and defined steps. | Un framework de JetBrains para crear agentes de IA en Kotlin, con herramientas, memoria y pasos definidos.
Consider it when a feature needs several steps and tools. For one question, a plain API call is enough. | Considéralo cuando una función necesite varios pasos y herramientas. Para una pregunta basta una llamada a la API.
! Giving an agent a tool that can delete or pay without a limit or confirmation. | Dar a un agente una herramienta que borra o paga sin límite ni confirmación.
? Which tool should an agent receive to answer order questions? | ¿Qué herramienta debe recibir un agente para responder sobre pedidos?
+ One that only reads the orders of that user | Una que solo lea los pedidos de ese usuario
- Full access to the database | Acceso total a la base de datos
- The administrator password | La contraseña de administración
= Give the least permission that answers the question. | Da el mínimo permiso que responda la pregunta.
