# Programming Paradigms
Styles of organising a program: steps (structured), objects that guard their data, or functions that transform values. | Estilos de organizar un programa: pasos (estructurado), objetos que cuidan sus datos o funciones que transforman valores.
Kotlin and Java mix them. Use objects at the borders of a system and functions for the calculations inside. | Kotlin y Java los mezclan. Usa objetos en los bordes del sistema y funciones para los cálculos de dentro.
>kt
val prices = listOf(300, 500)
var total = 0; for (p in prices) total += p
println(total) // 800
println(prices.sum()) // 800
<
! Defending one style for everything. The problem should choose. | Defender un estilo para todo. El problema debería elegir.
? A report filters, groups and adds rows. Which style reads best? | Un informe filtra, agrupa y suma filas. ¿Qué estilo se lee mejor?
+ Functional | Funcional
- Many classes with inheritance | Muchas clases con herencia
- Jumps with goto | Saltos con goto
= Each step takes a list and returns another. | Cada paso toma una lista y devuelve otra.

# Structured Programming
Only three shapes: do in order, choose, repeat. No jumping to any line. | Solo tres formas: hacer en orden, elegir, repetir. Sin saltar a cualquier línea.
It made programs readable from top to bottom. Every language you use is built on it. | Hizo que los programas se lean de arriba abajo. Todo lenguaje que uses se apoya en él.
>kt
fun fee(days: Int): Int { if (days <= 0) return 0; var sum = 0; for (d in 1..days) sum += if (d > 7) 50 else 100; return sum }
println(fee(8)) // 750
<
! Nesting five levels of if. Return early and the main path stays flat. | Anidar cinco niveles de if. Sal antes y el camino principal queda plano.
? Which of these is not one of the three shapes? | ¿Cuál no es una de las tres formas?
+ Jump to any line | Saltar a cualquier línea
- Repeat | Repetir
- Choose | Elegir
= Free jumps are what it removed. | Los saltos libres son lo que eliminó.

# Object Oriented Programming
Data and the operations that protect it live together. Other code asks the object instead of touching its data. | Los datos y las operaciones que los protegen viven juntos. El resto pide al objeto en vez de tocar sus datos.
Its use is not “modelling the world”. It is keeping a rule in one place. | No sirve para «modelar el mundo». Sirve para guardar una regla en un solo lugar.
>kt
class Account(private var cents: Int) {
  fun withdraw(x: Int): Boolean { if (x <= 0 || x > cents) return false; cents -= x; return true }
  fun balance() = cents }
val a = Account(500)
println(a.withdraw(900)) // false
println(a.balance()) // 500
<
! Classes with only getters and setters. Any code can break the rule again. | Clases con solo getters y setters. Cualquier código puede volver a romper la regla.
? Why is the balance private? | ¿Por qué el saldo es privado?
+ So every change passes the check | Para que todo cambio pase la comprobación
- To save memory | Para ahorrar memoria
- To make it faster | Para que sea más rápido
= Nobody can set a negative balance from outside. | Nadie puede poner un saldo negativo desde fuera.

# Polymorphism
One call, different behaviour depending on the real object. It needs a shared contract, not necessarily inheritance. | Una llamada y distinto comportamiento según el objeto real. Necesita un contrato común, no siempre herencia.
You add a new payment method without editing the code that charges. | Añades un método de pago sin tocar el código que cobra.
>kt
interface Pay { fun fee(cents: Int): Int }
class Card : Pay { override fun fee(cents: Int) = cents * 2 / 100 }
class Cash : Pay { override fun fee(cents: Int) = 0 }
fun main() {
  println(listOf(Card(), Cash()).map { it.fee(1000) }) // [20, 0]
}
<
! Asking for the type with a chain of ifs. Each new type means editing every chain. | Preguntar el tipo con una cadena de ifs. Cada tipo nuevo obliga a editar todas.
? Inheritance shares code. What does polymorphism share? | La herencia comparte código. ¿Qué comparte el polimorfismo?
+ A way of being called | Una forma de ser llamado
- Private data | Datos privados
- The same result | El mismo resultado
= The caller knows the contract and not the class. | Quien llama conoce el contrato, no la clase.

# Abstract and Concrete Classes
An abstract class leaves gaps and cannot be created. A concrete class fills them. Variants differ only in those gaps. | Una clase abstracta deja huecos y no se puede crear. Una concreta los rellena. Las variantes solo difieren en esos huecos.
Useful when the steps are fixed and one of them changes, as in exporting to CSV or PDF. | Útil cuando los pasos son fijos y uno cambia, como exportar a CSV o PDF.
>kt
abstract class Export { fun run(rows: List<String>) = rows.joinToString(mark()); abstract fun mark(): String }
class Csv : Export() { override fun mark() = "," }
println(Csv().run(listOf("a", "b"))) // a,b
<
! A tall family of classes to share two lines. Pass a function or an object instead. | Una gran familia de clases para compartir dos líneas. Pasa una función o un objeto.
? What can an abstract class do that a pure contract does not? | ¿Qué puede hacer una clase abstracta que un contrato puro no?
+ Keep shared state | Guardar estado común
- Be created with new | Crearse con new
- Have methods | Tener métodos
= It can own fields and a constructor. | Puede tener campos y constructor.

# Functional Programming
Build programs from functions that take values and return new ones, without changing anything outside. | Construir programas con funciones que reciben valores y devuelven otros, sin cambiar nada fuera.
Results depend only on the inputs, so tests are short and running in parallel is safe. | El resultado depende solo de las entradas: las pruebas son cortas y ejecutar en paralelo es seguro.
>kt
val orders = listOf("ana" to 300, "luis" to 200, "ana" to 100)
println(orders.groupBy({ it.first }, { it.second }).mapValues { it.value.sum() }) // {ana=400, luis=200}
<
! Hiding a database call inside map. It looks pure and it is not. | Esconder una llamada a la base dentro de map. Parece pura y no lo es.
? What makes a function easy to test? | ¿Qué hace fácil probar una función?
+ Same input, same output, no other effects | Misma entrada, misma salida, sin otros efectos
- That it is short | Que sea corta
- That it has comments | Que tenga comentarios
= Nothing has to be prepared around it. | No hay que preparar nada alrededor.

# Clean Code
Code the next person can understand and change without fear. Clear names, small parts, no surprises. | Código que la siguiente persona entiende y cambia sin miedo. Nombres claros, partes pequeñas, sin sorpresas.
The next person is often you, six months later, during an incident. | La siguiente persona sueles ser tú, seis meses después, en un incidente.
! Rewriting working code only for style, without tests. | Reescribir código que funciona solo por estilo y sin pruebas.
? What is the best sign that code is clean? | ¿Cuál es la mejor señal de que el código es limpio?
+ A teammate changes it correctly without asking you | Un compañero lo cambia bien sin preguntarte
- It has few lines | Tiene pocas líneas
- It uses many patterns | Usa muchos patrones
= Clarity is measured by the reader. | La claridad la mide quien lee.

# Meaningful Names
A name says what the value means and its unit. A comment that explains a bad name should become the name. | Un nombre dice qué significa el valor y su unidad. Un comentario que explica un mal nombre debería ser el nombre.
timeoutMs and priceCents prevent real accidents; t and data do not. | timeoutMs y priceCents evitan accidentes reales; t y data no.
>kt
val d = 5 // days until the invoice expires
val daysUntilExpiry = 5
println(daysUntilExpiry == d) // true
<
! Names that lie. A function called getUser that also creates one. | Nombres que mienten. Una función getUser que además crea uno.
? Which name helps most? | ¿Qué nombre ayuda más?
+ retryDelaySeconds
- delay2
- myNumber
= It gives purpose and unit. | Da propósito y unidad.

# Consistent Style
One way of formatting and one word for each idea in the whole project. | Una forma de dar formato y una palabra para cada idea en todo el proyecto.
A formatter ends the discussion about spaces. People then review logic. | Un formateador acaba la discusión sobre espacios. Entonces se revisa la lógica.
>txt
Before: fetchUser  getOrder  loadInvoice  retrieveCart
After:  findUser   findOrder findInvoice  findCart
<
! Mixing a format change with a logic change in one commit. Nobody sees the bug. | Mezclar un cambio de formato con uno de lógica en un commit. Nadie ve el error.
? Who should check indentation? | ¿Quién debería revisar la sangría?
+ A tool | Una herramienta
- The most senior person | La persona más veterana
- The customer | El cliente
= People are expensive and get tired of it. | Las personas son caras y se cansan.

# Small Methods and Files
A method does one thing at one level of detail. A class has one reason to exist. | Un método hace una cosa a un solo nivel de detalle. Una clase tiene una razón para existir.
Small parts get a name, a test and a new use. | Las partes pequeñas reciben un nombre, una prueba y un nuevo uso.
>kt
fun valid(cart: List<Int>) = cart.isNotEmpty() && cart.all { it > 0 }
fun checkout(cart: List<Int>): String { if (!valid(cart)) return "rejected"; return "paid ${cart.sum()}" }
println(checkout(listOf(300, 200))) // paid 500
<
! Splitting until you jump across ten files to read one idea. | Partir hasta saltar por diez archivos para leer una idea.
? When should you extract a method? | ¿Cuándo conviene extraer un método?
+ When the piece deserves its own name | Cuando el trozo merece su propio nombre
- Always at line 10 | Siempre en la línea 10
- Never | Nunca
= The name is the benefit; the length is only a hint. | El beneficio es el nombre; el largo es solo una pista.

# Cyclomatic Complexity
The number of different paths through a function. Each if, case, loop or && adds one. | El número de caminos distintos por una función. Cada if, caso, bucle o && suma uno.
It tells you how many tests you need at least. Above ten, look for a table or split it. | Te dice cuántas pruebas necesitas como mínimo. Por encima de diez, busca una tabla o divídela.
>kt
val rate = mapOf("ES" to 21, "PT" to 23, "CO" to 19)
fun tax(country: String) = rate[country] ?: error("No rate for $country")
println(tax("CO")) // 19
<
! Lowering the number by hiding conditions in odd places. | Bajar el número escondiendo condiciones en sitios raros.
? A function has two separate ifs. What is its complexity? | Una función tiene dos ifs separados. ¿Cuál es su complejidad?
+ 3
- 2
- 1
= Start with one path and add one per decision. | Empieza con un camino y suma uno por decisión.

# Pure Functions
The result depends only on the arguments and nothing else changes. | El resultado depende solo de los argumentos y nada más cambia.
You can cache them, repeat them and run them in parallel. Keep calculations pure and leave clocks, files and databases outside. | Se pueden guardar, repetir y ejecutar en paralelo. Deja puros los cálculos y fuera los relojes, archivos y bases de datos.
>kt
fun expired(end: Int, today: Int) = today > end
println(expired(end = 10, today = 11)) // true
println(expired(end = 10, today = 10)) // false
<
! Reading the current time inside. The test passes today and fails tomorrow. | Leer la hora dentro. La prueba pasa hoy y falla mañana.
? Which one is pure? | ¿Cuál es pura?
+ total(prices)
- saveOrder(order)
- now()
= The other two touch or read the outside world. | Las otras dos tocan o leen el mundo exterior.

# Avoid Passing Nulls and Booleans
send(user, true, null) says nothing. Use two functions, a named option or a default value. | send(user, true, null) no dice nada. Usa dos funciones, una opción con nombre o un valor por defecto.
A null argument moves the question “what now?” into every function that receives it. | Un argumento null lleva la pregunta «¿y ahora qué?» a cada función que lo recibe.
>kt
enum class Speed { NORMAL, EXPRESS }
fun ship(id: Int, speed: Speed = Speed.NORMAL) = "$id:$speed"
fun main() {
  println(ship(7, Speed.EXPRESS)) // 7:EXPRESS
}
<
! Adding a third boolean to avoid writing a second function. | Añadir un tercer booleano para no escribir otra función.
? What does a boolean parameter often reveal? | ¿Qué revela a menudo un parámetro booleano?
+ The function does two things | La función hace dos cosas
- The function is fast | La función es rápida
- The name is good | El nombre es bueno
= One thing for true, another for false. | Una cosa con true y otra con false.

# Use Correct Constructs
Pick the tool that says what you mean: a set for unique things, an enum for fixed options, for-each when you do not need the index. | Elige la herramienta que dice lo que quieres: un conjunto para lo único, un enum para opciones fijas, for-each si no usas el índice.
The compiler then protects your intention. | Así el compilador protege tu intención.
>kt
enum class State { OPEN, PAID }
fun text(s: State) = when (s) { State.OPEN -> "pending"; State.PAID -> "done" }
fun main() {
  println(text(State.PAID)) // done
  println(setOf("a", "b", "a").size) // 2
}
<
! Using exceptions for normal results, like “the user does not exist”. | Usar excepciones para resultados normales, como «el usuario no existe».
? An order can be open, paid or cancelled. What fits? | Un pedido puede estar abierto, pagado o anulado. ¿Qué encaja?
+ An enum | Un enum
- A free text | Un texto libre
- Three booleans | Tres booleanos
= Nobody can write “payed”, or be paid and cancelled at once. | Nadie puede escribir «pagdo» ni estar pagado y anulado a la vez.

# Keep Framework Code Distant
The rules of the business do not mention Spring, HTTP or SQL. The framework calls them from the edge. | Las reglas del negocio no mencionan Spring, HTTP ni SQL. El framework las llama desde el borde.
You test rules in milliseconds and change the framework without rewriting them. | Pruebas las reglas en milisegundos y cambias de framework sin reescribirlas.
>txt
controller (HTTP)  ->  PlaceOrder (rules)  <-  SqlOrders (database)
                        knows neither side
<
! Passing the HTTP request object down to the calculation. | Pasar el objeto de la petición HTTP hasta el cálculo.
? Which class may import the web framework? | ¿Qué clase puede importar el framework web?
+ The controller | El controlador
- The discount rule | La regla del descuento
- The order | El pedido
= It is the only one that talks HTTP. | Es la única que habla HTTP.

# Organize Code by Actor
Group code by who asks for the changes: finance, support, warehouse. | Agrupar el código según quién pide los cambios: finanzas, soporte, almacén.
A request from finance should not break the screen of the warehouse. | Una petición de finanzas no debería romper la pantalla del almacén.
>txt
billing/    Invoice, Tax, Refund
warehouse/  Shelf, Picking
support/    Ticket, Reply
<
! Folders by technical type only: every change touches controllers, services and models. | Carpetas solo por tipo técnico: cada cambio toca controladores, servicios y modelos.
? Two teams use the same class and want opposite changes. What now? | Dos equipos usan la misma clase y piden cambios opuestos. ¿Qué haces?
+ Give each one its own | Dar a cada uno la suya
- Add a flag | Añadir un indicador
- Let the first one win | Que gane el primero
= They were two things that looked alike. | Eran dos cosas que se parecían.

# Command Query Separation
A method either changes something or answers something, never both. | Un método cambia algo o responde algo, nunca ambas cosas.
You can then ask as often as you like, in logs or in a debugger, without breaking anything. | Así puedes preguntar cuanto quieras, en registros o al depurar, sin romper nada.
>kt
class Queue2 { private val items = ArrayDeque(listOf("a", "b")); fun first() = items.first(); fun removeFirst() { items.removeFirst() } }
val q = Queue2(); q.first(); q.first()
println(q.first()) // a
<
! A getter that creates the record when it is missing. | Un getter que crea el registro si no existe.
? Which method breaks the rule? | ¿Qué método rompe la regla?
+ nextNumber(), which returns and advances | nextNumber(), que devuelve y avanza
- total()
- cancel()
= Two calls in a row give different answers. It may be worth it, but you should know. | Dos llamadas seguidas dan respuestas distintas. Puede valer la pena, pero hay que saberlo.

# Fast, Independent Tests
Each test prepares its own data, runs in milliseconds and gives the same result in any order. | Cada prueba prepara sus datos, corre en milisegundos y da el mismo resultado en cualquier orden.
Slow or random tests stop being run, and then they protect nobody. | Las pruebas lentas o aleatorias dejan de ejecutarse, y entonces no protegen a nadie.
! A test that needs the previous one to have created a user. | Una prueba que necesita que la anterior haya creado un usuario.
? A test fails only when it runs alone. Why? | Una prueba falla solo cuando corre sola. ¿Por qué?
+ It depends on another test | Depende de otra prueba
- The computer is slow | La computadora es lenta
- It has too many asserts | Tiene demasiadas comprobaciones
= Something it needs was left there by another. | Algo que necesita lo dejó otra.

# Keep It Simple and Refactor Often
Write the simplest thing that works, then improve its shape in small steps while the tests stay green. | Escribe lo más simple que funcione y mejora su forma en pasos pequeños con las pruebas en verde.
Small constant cleaning costs less than the big rewrite nobody approves. | Una limpieza pequeña y constante cuesta menos que la gran reescritura que nadie aprueba.
! Refactoring and adding a feature at the same time. If it fails, you do not know why. | Refactorizar y añadir una función a la vez. Si falla, no sabes por qué.
? What does refactoring change? | ¿Qué cambia al refactorizar?
+ The structure, not the behaviour | La estructura, no el comportamiento
- The behaviour | El comportamiento
- The language | El lenguaje
= The same tests must pass before and after. | Las mismas pruebas deben pasar antes y después.

# Design Principles
Short pieces of advice about dependencies: who knows whom, and what breaks when something changes. | Consejos breves sobre dependencias: quién conoce a quién y qué se rompe cuando algo cambia.
Use them as questions during review, not as laws. | Úsalos como preguntas al revisar, no como leyes.
! Applying every principle to a twenty-line script. | Aplicar todos los principios a un script de veinte líneas.
? What do most of them try to reduce? | ¿Qué intentan reducir casi todos?
+ The cost of the next change | El coste del próximo cambio
- The number of files | El número de archivos
- The time the program takes | El tiempo que tarda el programa
= Software spends most of its life being changed. | El software pasa casi toda su vida cambiando.

# SOLID
Five ideas: one reason to change, extend without editing, subtypes keep the promise, small interfaces, depend on contracts. | Cinco ideas: una razón para cambiar, extender sin editar, subtipos que cumplen la promesa, interfaces pequeñas, depender de contratos.
The last one is why Spring gives you an interface and lets you replace the real one in tests. | La última explica por qué Spring te da una interfaz y te deja reemplazar la real en las pruebas.
>kt
fun interface Clock { fun hour(): Int }
class Shop(private val clock: Clock) { fun open() = clock.hour() in 9..17 }
fun main() {
  println(Shop { 10 }.open()) // true
  println(Shop { 22 }.open()) // false
}
<
! An interface for every class, each with one implementation and no test that needs it. | Una interfaz para cada clase, con una sola implementación y ninguna prueba que la necesite.
? A subclass throws “not supported” in an inherited method. Which idea does it break? | Una subclase lanza «no soportado» en un método heredado. ¿Qué idea rompe?
+ Subtypes keep the promise (Liskov) | Subtipos que cumplen la promesa (Liskov)
- One reason to change | Una razón para cambiar
- Small interfaces only | Solo interfaces pequeñas
= Code that worked with the parent now fails. | El código que funcionaba con el padre ahora falla.

# DRY
Do not repeat yourself: each piece of knowledge lives in one place. | No te repitas: cada pieza de conocimiento vive en un solo lugar.
It is about knowledge, not about similar text. If the tax rate is in five files, one will be forgotten. | Habla de conocimiento, no de texto parecido. Si el impuesto está en cinco archivos, uno se olvidará.
! Joining two pieces that only look the same today. Tomorrow one changes and you add flags. | Unir dos trozos que hoy solo se parecen. Mañana uno cambia y añades indicadores.
? Two rules have the same code but belong to different departments. What do you do? | Dos reglas tienen el mismo código pero son de departamentos distintos. ¿Qué haces?
+ Keep them apart | Mantenerlas separadas
- Always join them | Unirlas siempre
- Delete one | Borrar una
= They change for different reasons. | Cambian por motivos distintos.

# YAGNI
You aren’t gonna need it. Do not build for a future nobody has asked for. | No lo vas a necesitar. No construyas para un futuro que nadie ha pedido.
Unused options still need tests, reading and repairs. | Las opciones sin uso también piden pruebas, lectura y arreglos.
! Using it as an excuse to skip validation or tests. Those are needed today. | Usarlo como excusa para saltarse validación o pruebas. Esas hacen falta hoy.
? “We might support ten currencies one day.” Today you sell in one. What do you build? | «Quizá un día tengamos diez monedas». Hoy vendes en una. ¿Qué construyes?
+ One currency, with its name stored | Una moneda, guardando su nombre
- A system for ten | Un sistema para diez
- Nothing until it is decided | Nada hasta que se decida
= Cheap to extend later, and nothing useless now. | Barato de ampliar después y nada inútil ahora.

# Composition over Inheritance
Build an object from parts that it holds, instead of extending a parent. | Construye un objeto con partes que contiene, en vez de extender un padre.
Parts can be swapped or combined. A parent class ties you to everything it does. | Las partes se cambian o combinan. Una clase padre te ata a todo lo que hace.
>kt
class Service(private val send: (String) -> Unit) { fun pay() { send("paid") } }
val seen = mutableListOf<String>()
Service { seen += it }.pay()
println(seen) // [paid]
<
! Extending ArrayList to make a cart. Now anybody can call clear on it. | Extender ArrayList para hacer un carrito. Ahora cualquiera puede llamar a clear.
? “An invoice has a customer.” Which relation is it? | «Una factura tiene un cliente». ¿Qué relación es?
+ Composition | Composición
- Inheritance | Herencia
- Neither | Ninguna
= “Has a” is a part; “is a” would be inheritance. | «Tiene un» es una parte; «es un» sería herencia.

# Encapsulate What Varies
Find the part that changes and put it behind a stable door. | Encuentra la parte que cambia y ponla tras una puerta estable.
If shipping prices change each month, only the shipping rule should be edited. | Si los envíos cambian de precio cada mes, solo debe editarse la regla de envío.
>kt
val rules = mutableMapOf<String, (Int) -> Int>("ground" to { g -> 300 + g }, "air" to { g -> 900 + 3 * g })
fun price(kind: String, grams: Int) = rules.getValue(kind)(grams)
println(price("air", 100)) // 1200
<
! Guessing what will vary. Look in the history of the project: it tells you. | Adivinar qué variará. Mira el historial del proyecto: te lo dice.
? How do you find what varies? | ¿Cómo hallas lo que varía?
+ See which lines change most in Git | Ver qué líneas cambian más en Git
- Count the classes | Contar las clases
- Ask the compiler | Preguntar al compilador
= Past changes are the best evidence. | Los cambios pasados son la mejor evidencia.

# Program Against Abstractions
Depend on what something does, not on which class does it. | Depende de lo que algo hace, no de qué clase lo hace.
The code that sends receipts asks for a Mailer. Tests pass a fake one; production, the real one. | El código que envía recibos pide un Mailer. Las pruebas pasan uno falso; producción, el real.
>kt
interface Mailer { fun send(to: String) }
class Fake : Mailer { val sent = mutableListOf<String>(); override fun send(to: String) { sent += to } }
fun receipt(m: Mailer) = m.send("ana@example.com")
fun main() {
  val f = Fake(); receipt(f)
  println(f.sent.size) // 1
}
<
! An abstraction that leaks, with a method called runSql. | Una abstracción que deja ver el interior, con un método runSql.
? Which parameter type leaves more freedom? | ¿Qué tipo de parámetro deja más libertad?
+ List
- ArrayList
- LinkedList
= Any list can be passed. | Se puede pasar cualquier lista.

# Hollywood Principle
“Don’t call us, we’ll call you.” You give the framework your code and it decides when to run it. | «No nos llames, ya te llamaremos». Das tu código al framework y él decide cuándo ejecutarlo.
Spring controllers, test runners and event listeners work like this. | Así funcionan los controladores de Spring, los ejecutores de pruebas y los oyentes de eventos.
! Blocking inside a callback. The caller is waiting for you to return. | Bloquear dentro de un callback. Quien te llama espera a que vuelvas.
? Who calls a method marked @GetMapping? | ¿Quién llama a un método con @GetMapping?
+ The framework | El framework
- Your main function | Tu función main
- The database | La base de datos
= You register it; Spring calls it when a request arrives. | Tú lo registras; Spring lo llama al llegar una petición.

# Law of Demeter
Talk to your direct friends only. order.customer.address.city makes you depend on three classes. | Habla solo con tus amigos directos. order.customer.address.city te hace depender de tres clases.
Ask the order for the shipping city and its inside can change. | Pide al pedido la ciudad de envío y su interior podrá cambiar.
>kt
class Address(val city: String); class Customer(val address: Address)
class Order(private val customer: Customer) { fun shippingCity() = customer.address.city }
println(Order(Customer(Address("Cali"))).shippingCity()) // Cali
<
! Counting dots. list.filter{}.map{} is fine: it is the same kind of object each time. | Contar puntos. list.filter{}.map{} está bien: es siempre el mismo tipo de objeto.
? What is the cost of a long chain of getters? | ¿Qué coste tiene una larga cadena de getters?
+ A change in the middle breaks you | Un cambio en medio te rompe
- It uses more memory | Usa más memoria
- It does not compile | No compila
= You know details that are not yours. | Conoces detalles que no son tuyos.

# Tell, Don't Ask
Tell an object what to do instead of asking for its data and deciding outside. | Dile a un objeto qué hacer en vez de pedirle datos y decidir fuera.
The rule stays with the data, so nobody forgets the check. | La regla queda junto a los datos y nadie olvida la comprobación.
>kt
class Stock(private var units: Int) { fun take(n: Int) = (n <= units).also { if (it) units -= n } }
val s = Stock(3)
println(s.take(2)) // true
println(s.take(2)) // false
<
! Taking it too far: an object that prints itself, saves itself and sends emails. | Llevarlo al extremo: un objeto que se imprime, se guarda y envía correos.
? Which line follows the principle? | ¿Qué línea sigue el principio?
+ stock.take(2)
- if (stock.units >= 2) stock.units -= 2
- stock.units = 1
= The decision lives inside. | La decisión vive dentro.

# Coupling and Cohesion
Coupling: how much one part depends on another. Cohesion: how well the things inside a part belong together. | Acoplamiento: cuánto depende una parte de otra. Cohesión: cuánto encajan entre sí las cosas de una parte.
Aim for low coupling and high cohesion. Then a change stays in one place. | Busca bajo acoplamiento y alta cohesión. Así un cambio queda en un lugar.
! A “utils” file that grows for ever. Everything depends on it and nothing in it is related. | Un archivo «utils» que crece sin fin. Todo depende de él y nada dentro se relaciona.
? One small change forces edits in seven modules. What is wrong? | Un cambio pequeño obliga a editar siete módulos. ¿Qué falla?
+ High coupling | Acoplamiento alto
- High cohesion | Cohesión alta
- Too few classes | Pocas clases
= The modules know too much about each other. | Los módulos saben demasiado unos de otros.

# Boundaries
Lines where one part ends and another begins. Only simple data crosses them. | Líneas donde acaba una parte y empieza otra. Solo las cruzan datos simples.
Wrap an outside library in your own small class. When it changes, you edit one file. | Envuelve una biblioteca externa en una clase pequeña tuya. Cuando cambie, editas un archivo.
! Letting the types of a payment provider spread through all your code. | Dejar que los tipos de un proveedor de pagos se extiendan por todo tu código.
? What should cross the boundary of a module? | ¿Qué debería cruzar la frontera de un módulo?
+ Simple values and results | Valores simples y resultados
- Database rows | Filas de la base de datos
- Objects of the framework | Objetos del framework
= Then neither side knows how the other works. | Así ningún lado sabe cómo funciona el otro.

# Policy vs Detail
Policy is what the business decides: “refunds within 30 days”. Detail is how: PostgreSQL, a queue, a screen. | La política es lo que decide el negocio: «devoluciones en 30 días». El detalle es el cómo: PostgreSQL, una cola, una pantalla.
Details should depend on policy, so they can be replaced or decided later. | Los detalles deben depender de la política, para poder cambiarlos o decidirlos después.
! Starting a project by choosing the database before knowing the rules. | Empezar un proyecto eligiendo la base de datos antes de conocer las reglas.
? Which one is policy? | ¿Cuál es política?
+ A discount applies from three units | El descuento se aplica desde tres unidades
- Prices are cached in Redis | Los precios se guardan en Redis
- The API uses JSON | La API usa JSON
= It would still be true on paper. | Seguiría siendo cierto en papel.

# Component Principles
Rules for packages and libraries: put together what changes together, do not force unused things, and avoid circles of dependencies. | Reglas para paquetes y bibliotecas: juntar lo que cambia junto, no imponer lo que no se usa y evitar círculos de dependencias.
Stable packages should be the ones others depend on. | Los paquetes estables deben ser aquellos de los que dependen otros.
>txt
bad:   orders -> billing -> orders        nobody can be released alone
good:  orders -> events <- billing
<
! A “common” library that every service must upgrade at the same time. | Una biblioteca «común» que todos los servicios deben actualizar a la vez.
? Module A needs B, and B needs A. What do you do? | El módulo A necesita a B, y B a A. ¿Qué haces?
+ Move what they share to a third one | Llevar lo que comparten a un tercero
- Release both always | Publicar siempre ambos
- Copy all the code | Copiar todo el código
= The circle disappears and each one can move alone. | El círculo desaparece y cada uno avanza solo.

# Architectural Principles
The same ideas at the size of a system: separate concerns, point dependencies towards the rules, delay decisions that are hard to undo. | Las mismas ideas a escala de sistema: separar asuntos, dirigir dependencias hacia las reglas y retrasar decisiones difíciles de deshacer.
Write down why you decided. The reason is what gets lost first. | Escribe por qué decidiste. La razón es lo primero que se pierde.
! Copying the architecture of a giant company for a team of four. | Copiar la arquitectura de una empresa gigante para un equipo de cuatro.
? Which decision deserves the most thought? | ¿Qué decisión merece más reflexión?
+ The one that is expensive to change | La que es cara de cambiar
- The name of a variable | El nombre de una variable
- The colour of the logs | El color de los registros
= Cheap decisions can be corrected tomorrow. | Las decisiones baratas se corrigen mañana.

# Design Patterns
Known solutions with a name. The “Gang of Four” book lists 23, for creating, joining and coordinating objects. | Soluciones conocidas con nombre. El libro de la «banda de los cuatro» reúne 23 para crear, unir y coordinar objetos.
The name saves a long explanation: “that is a strategy”, “put an adapter there”. | El nombre ahorra una larga explicación: «eso es una estrategia», «pon ahí un adaptador».
>kt
val discount: Map<String, (Int) -> Int> = mapOf("vip" to { it * 80 / 100 }, "none" to { it })
println(discount.getValue("vip")(1000)) // 800
<
! Looking for a place to use a pattern. The problem comes first. | Buscar dónde usar un patrón. Primero va el problema.
? In Kotlin, what often replaces a strategy class? | En Kotlin, ¿qué suele reemplazar a una clase estrategia?
+ A function passed as a value | Una función pasada como valor
- A global variable | Una variable global
- A comment | Un comentario
= A lambda already is an interchangeable behaviour. | Una lambda ya es un comportamiento intercambiable.

# Null Object Pattern
An object that does nothing, used instead of null. The caller needs no check. | Un objeto que no hace nada y se usa en lugar de null. Quien llama no necesita comprobar.
Handy for optional loggers or metrics. | Práctico para registros o métricas opcionales.
>kt
fun interface Log { fun write(s: String) }
fun main() {
  val silent = Log { }
  fun work(log: Log = silent): Int { log.write("start"); return 42 }
  println(work()) // 42
}
<
! Using it where absence is an error. A silent payment service loses money. | Usarlo donde la ausencia es un error. Un servicio de pagos silencioso pierde dinero.
? Where does it fit? | ¿Dónde encaja?
+ Optional metrics | Métricas opcionales
- The missing account of a transfer | La cuenta que falta en una transferencia
- A wrong password | Una contraseña incorrecta
= Doing nothing must be a correct answer. | No hacer nada debe ser una respuesta correcta.

# Type Object Pattern
Types become data. Instead of one class per product, one class Product points to a row that describes its kind. | Los tipos pasan a ser datos. En vez de una clase por producto, una clase Product apunta a una fila que describe su tipo.
New kinds are added without a release. Games and catalogues use it. | Se añaden tipos nuevos sin publicar otra versión. Lo usan juegos y catálogos.
>kt
data class Kind(val name: String, val taxPercent: Int)
class Item(val cents: Int, val kind: Kind) { fun tax() = cents * kind.taxPercent / 100 }
println(Item(1000, Kind("book", 4)).tax()) // 40
<
! Using it when each type needs different code. Data cannot describe any behaviour. | Usarlo cuando cada tipo necesita código distinto. Los datos no describen cualquier comportamiento.
? The shop adds new product kinds every week. What do you prefer? | La tienda añade tipos de producto cada semana. ¿Qué prefieres?
+ Rows in a table | Filas en una tabla
- A class for each | Una clase para cada uno
- An enum in the code | Un enum en el código
= No programmer is needed to add a row. | No hace falta un programador para añadir una fila.

# UML Diagrams
Standard drawings of software. Use case: who does what. Activity: steps and choices. State machine: allowed changes. | Dibujos estándar de software. Casos de uso: quién hace qué. Actividad: pasos y decisiones. Estados: cambios permitidos.
A state diagram of an order finds missing cases before any code. | Un diagrama de estados de un pedido halla casos olvidados antes del código.
>txt
[open] --pay--> [paid] --ship--> [sent]
   \--cancel--> [cancelled] <--refund--/  (only from paid)
<
! Drawing everything and never updating it. Draw what you need to discuss. | Dibujarlo todo y no actualizarlo. Dibuja lo que necesitas discutir.
? You want to know if a sent order can be cancelled. Which diagram answers? | Quieres saber si un pedido enviado se puede anular. ¿Qué diagrama responde?
+ State machine | Máquina de estados
- Use case | Casos de uso
- Class | Clases
= It shows every allowed change and, by absence, the forbidden ones. | Muestra cada cambio permitido y, por ausencia, los prohibidos.

# Class Diagrams
Boxes with classes, their data and operations, joined by lines that say how they relate. | Cajas con clases, sus datos y operaciones, unidas por líneas que dicen cómo se relacionan.
Good for the ten classes that matter. An editor can generate the rest. | Bueno para las diez clases que importan. El resto lo genera un editor.
>txt
Order ◆──── 1..* OrderLine        filled diamond: the lines die with the order
Order ────> Customer              arrow: knows
Card  ──▷ PaymentMethod           hollow triangle: is a kind of
<
! Showing every private field. The important relation gets lost. | Mostrar cada campo privado. La relación importante se pierde.
? What does “1..*” mean? | ¿Qué significa «1..*»?
+ At least one | Al menos uno
- Exactly one | Exactamente uno
- None or one | Ninguno o uno
= From one to any number. | De uno a cualquier número.

# Sequence Diagrams
Who calls whom, in time order from top to bottom. | Quién llama a quién, en orden de tiempo de arriba abajo.
The best drawing for an API flow or an incident. You see each wait and each place where something can fail. | El mejor dibujo para un flujo de API o un incidente. Ves cada espera y cada punto donde algo puede fallar.
>txt
Client        API          Bank
  |--- pay --->|            |
  |            |-- charge ->|
  |            |<-- ok -----|
  |<-- 201 ----|            |
<
! Drawing only the happy path. Add the arrow that never comes back. | Dibujar solo el camino feliz. Añade la flecha que nunca vuelve.
? What does the vertical direction show? | ¿Qué muestra la dirección vertical?
+ Time | El tiempo
- Importance | La importancia
- The number of servers | El número de servidores
= Lower means later. | Más abajo significa más tarde.

# Enterprise Patterns
Common answers for business applications: how to reach data, where rules live and what travels between layers. | Respuestas comunes para aplicaciones de negocio: cómo llegar a los datos, dónde viven las reglas y qué viaja entre capas.
Spring Data and Hibernate already implement many. Knowing the names explains their documentation. | Spring Data y Hibernate ya implementan muchos. Conocer los nombres aclara su documentación.
! Adding all the layers to an application that only stores a form. | Poner todas las capas en una aplicación que solo guarda un formulario.
? Which one hides how data is stored? | ¿Cuál oculta cómo se guardan los datos?
+ Repository | Repositorio
- DTO
- Transaction script | Script de transacción
= The caller sees something like a collection. | Quien llama ve algo parecido a una colección.

# Domain-Driven Design
Build the program around the business: its words, its rules and its natural borders. | Construir el programa alrededor del negocio: sus palabras, sus reglas y sus fronteras naturales.
Valuable when the rules are complex. For a simple list of contacts it is too much. | Valioso cuando las reglas son complejas. Para una simple lista de contactos es demasiado.
! Copying its patterns without ever talking to the people who know the business. | Copiar sus patrones sin hablar nunca con quienes conocen el negocio.
? “Product” means different things in sales and in the warehouse. What does it suggest? | «Producto» significa cosas distintas en ventas y en el almacén. ¿Qué sugiere?
+ Two models with a border | Dos modelos con una frontera
- One huge class | Una clase enorme
- To rename the company | Cambiar el nombre de la empresa
= Each context keeps the meaning it needs. | Cada contexto conserva el significado que necesita.

# Domain Language
The same words in conversations, code, tests and screens. | Las mismas palabras en conversaciones, código, pruebas y pantallas.
If support says “claim” and the code says “TicketType4”, each talk needs a translation. | Si soporte dice «reclamación» y el código «TicketType4», cada charla necesita traducción.
>txt
code:   policy.cancel(reason)
people: “we cancel the policy and note the reason”
<
! Inventing technical names because the business word seems too simple. | Inventar nombres técnicos porque la palabra del negocio parece demasiado simple.
? The business changes a word. What do you do with the code? | El negocio cambia una palabra. ¿Qué haces con el código?
+ Rename it there too | Cambiarla ahí también
- Leave it | Dejarla
- Add a comment | Añadir un comentario
= A name that nobody says any more misleads. | Un nombre que ya nadie usa confunde.

# Domain Models
Objects that hold the data and the rules of the business together. | Objetos que guardan juntos los datos y las reglas del negocio.
They can be tested with no database or web server. | Se prueban sin base de datos ni servidor web.
>kt
class Loan(val limit: Int) { private val books = mutableListOf<String>()
  fun take(b: String) { check(books.size < limit) { "limit reached" }; books += b }; fun count() = books.size }
val l = Loan(1); l.take("Dune")
println(runCatching { l.take("Emma") }.exceptionOrNull()?.message) // limit reached
<
! Making the model a mirror of the tables. Tables serve storage, the model serves rules. | Hacer del modelo un espejo de las tablas. Las tablas sirven para guardar; el modelo, para las reglas.
? Where does “a member borrows at most three books” belong? | ¿Dónde va «un socio toma como máximo tres libros»?
+ In the loan model | En el modelo de préstamo
- In the button | En el botón
- In the CSS | En el CSS
= Every entrance to the system then obeys it. | Así la obedece cualquier entrada al sistema.

# Anemic Models
Classes with only data, while all rules live in services. | Clases con solo datos, mientras todas las reglas viven en servicios.
Rules get repeated and forgotten. For simple forms it is fine; for complex rules it hurts. | Las reglas se repiten y se olvidan. Para formularios simples está bien; para reglas complejas duele.
>kt
class Anemic(var cents: Int)
val a = Anemic(100); a.cents = -50
println(a.cents) // -50
<
! Moving every line into the entity to avoid the label. Sending an email is not its job. | Mover cada línea a la entidad para evitar la etiqueta. Enviar un correo no es su trabajo.
? What is the typical sign? | ¿Cuál es la señal típica?
+ Public setters and huge services | Setters públicos y servicios enormes
- Few classes | Pocas clases
- Many tests | Muchas pruebas
= Nothing protects the data from a wrong value. | Nada protege los datos de un valor incorrecto.

# Entities
Things with an identity that lasts while their data changes. A customer who moves house is the same customer. | Cosas con una identidad que dura aunque cambien sus datos. Un cliente que se muda es el mismo cliente.
Compare them by id. | Compáralas por id.
>kt
class Customer(val id: Int, var city: String) { override fun equals(other: Any?) = other is Customer && other.id == id; override fun hashCode() = id }
println(Customer(7, "Lima") == Customer(7, "Quito")) // true
<
! Using the email as identity. People change it. | Usar el correo como identidad. La gente lo cambia.
? Which one is an entity? | ¿Cuál es una entidad?
+ A bank account | Una cuenta bancaria
- 5 euros | 5 euros
- A date | Una fecha
= You care which account it is, not only how much it holds. | Importa qué cuenta es, no solo cuánto tiene.

# Value Objects
Things defined only by their value: money, a date range, a colour. They have no identity and never change. | Cosas definidas solo por su valor: dinero, un rango de fechas, un color. No tienen identidad y nunca cambian.
They check themselves once, when created, and mixing euros with dollars becomes impossible. | Se comprueban una vez, al crearse, y mezclar euros con dólares se vuelve imposible.
>kt
data class Money(val cents: Int, val currency: String) { init { require(cents >= 0) }
  operator fun plus(o: Money): Money { require(currency == o.currency); return Money(cents + o.cents, currency) } }
println(Money(500, "EUR") == Money(500, "EUR")) // true
println((Money(500, "EUR") + Money(250, "EUR")).cents) // 750
<
! Passing plain numbers and texts everywhere. pay(300, 7) compiles in any order. | Pasar números y textos sueltos. pay(300, 7) compila en cualquier orden.
? How do you “change” a value object? | ¿Cómo se «cambia» un objeto valor?
+ You create a new one | Se crea otro
- With a setter | Con un setter
- By its id | Por su id
= It is like the number 5: you do not edit it. | Es como el número 5: no se edita.

# DTOs
Data transfer objects: simple shapes that travel between systems, with no rules. | Objetos de transferencia: formas simples que viajan entre sistemas, sin reglas.
They separate your API from your tables. You can rename a column without breaking clients, and never send the password by accident. | Separan tu API de tus tablas. Puedes renombrar una columna sin romper clientes y nunca enviar la contraseña por error.
>kt
class User(val id: Int, val name: String, val passwordHash: String)
data class UserView(val id: Int, val name: String)
fun User.view() = UserView(id, name)
println(User(1, "Ana", "x9").view()) // UserView(id=1, name=Ana)
<
! Returning the database entity directly from the controller. | Devolver directamente la entidad de base de datos desde el controlador.
? You add a private column to a table. What protects the API? | Añades una columna privada a una tabla. ¿Qué protege la API?
+ A DTO that lists what goes out | Un DTO que lista lo que sale
- Hoping nobody looks | Confiar en que nadie mire
- A longer name | Un nombre más largo
= New columns stay inside unless you add them. | Las columnas nuevas quedan dentro si no las añades.

# Mappers
Code that moves data between two shapes, for example rows and objects, so neither knows the other. | Código que lleva datos entre dos formas, por ejemplo filas y objetos, para que ninguna conozca a la otra.
A plain function is often enough. Tools such as MapStruct write it when there are many fields. | Suele bastar una función simple. Herramientas como MapStruct la escriben cuando hay muchos campos.
>kt
data class Order(val id: Int, val cents: Int)
fun fromRow(r: Map<String, Any>) = Order(r["id"] as Int, r["total_cents"] as Int)
println(fromRow(mapOf("id" to 7, "total_cents" to 900))) // Order(id=7, cents=900)
<
! Putting business rules inside the mapper. Nobody will look for them there. | Poner reglas de negocio dentro del mapeador. Nadie las buscará ahí.
? What should a mapper do? | ¿Qué debe hacer un mapeador?
+ Only translate | Solo traducir
- Decide discounts | Decidir descuentos
- Send emails | Enviar correos
= One job: from one shape to another. | Un trabajo: de una forma a otra.

# Identity Maps
A memory of the objects already loaded in this unit of work. Asking twice for id 7 returns the same object. | Una memoria de los objetos ya cargados en esta unidad de trabajo. Pedir dos veces el id 7 devuelve el mismo objeto.
Hibernate’s session is one. It avoids repeated queries and two versions of one customer. | La sesión de Hibernate es uno. Evita consultas repetidas y dos versiones de un cliente.
>kt
class Session { var queries = 0; private val seen = HashMap<Int, Any>(); fun find(id: Int) = seen.getOrPut(id) { queries++; Any() } }
val s = Session()
println(s.find(7) === s.find(7)) // true
println(s.queries) // 1
<
! Keeping the session open for a million rows. The memory never empties. | Mantener la sesión abierta con un millón de filas. La memoria nunca se vacía.
? How long should it live? | ¿Cuánto debe vivir?
+ One request or transaction | Una petición o transacción
- The whole life of the server | Toda la vida del servidor
- One line | Una línea
= Later it would show old data. | Después mostraría datos viejos.

# Repositories
Something that looks like a collection of objects and hides how they are stored. | Algo que parece una colección de objetos y oculta cómo se guardan.
The rules ask for overdue invoices, not for SQL. A test uses a version in memory. | Las reglas piden facturas vencidas, no SQL. Una prueba usa una versión en memoria.
>kt
interface Invoices { fun overdue(today: Int): List<Int> }
class InMemory(private val due: Map<Int, Int>) : Invoices { override fun overdue(today: Int) = due.filterValues { it < today }.keys.toList() }
fun main() {
  println(InMemory(mapOf(1 to 5, 2 to 20)).overdue(10)) // [1]
}
<
! A repository for each table with findAll used everywhere. Filter in the database. | Un repositorio por tabla y findAll en todas partes. Filtra en la base de datos.
? What should its methods be named after? | ¿Qué deberían nombrar sus métodos?
+ Questions of the business | Preguntas del negocio
- SQL commands | Órdenes SQL
- Table columns only | Solo columnas de la tabla
= overdue says why you want the rows. | overdue dice para qué quieres las filas.

# Use Cases
One class or function per thing a user wants to achieve: place an order, cancel a booking. | Una clase o función por cada cosa que un usuario quiere lograr: hacer un pedido, anular una reserva.
It coordinates the steps and leaves the rules to the model. The list of use cases tells what the system does. | Coordina los pasos y deja las reglas al modelo. La lista de casos de uso cuenta qué hace el sistema.
>kt
class CancelBooking(val bookings: MutableMap<Int, String>, val notify: (Int) -> Unit) {
  fun run(id: Int): Boolean { if (bookings[id] != "open") return false; bookings[id] = "cancelled"; notify(id); return true } }
println(CancelBooking(mutableMapOf(7 to "open")) {}.run(7)) // true
<
! One OrderService with sixty methods. | Un OrderService con sesenta métodos.
? A command line tool needs to cancel bookings too. What do you reuse? | Una herramienta de consola también necesita anular reservas. ¿Qué reutilizas?
+ The use case | El caso de uso
- The web controller | El controlador web
- The HTML page | La página HTML
= It does not know who is calling. | No sabe quién lo llama.

# Transaction Script
One procedure per request: read, calculate, write, all in one place and one transaction. | Un procedimiento por petición: leer, calcular y escribir, todo en un lugar y una transacción.
The clearest option for simple rules. When scripts begin to repeat rules, move those rules to a model. | La opción más clara para reglas simples. Cuando los scripts repiten reglas, llévalas a un modelo.
>txt
begin
  read balance of A
  if balance < amount: rollback and answer 409
  subtract from A, add to B
commit
<
! Despising it. Many good systems never need more. | Despreciarlo. Muchos buenos sistemas nunca necesitan más.
? When should you leave it? | ¿Cuándo conviene dejarlo?
+ When several scripts copy the same rule | Cuando varios scripts copian la misma regla
- On the first day | El primer día
- When it has comments | Cuando tiene comentarios
= Repeated rules start to differ. | Las reglas repetidas empiezan a diferir.

# Architectural Styles
General shapes for a system: layers, services, events, peers. Each makes some things easy and others hard. | Formas generales de un sistema: capas, servicios, eventos, iguales. Cada una facilita unas cosas y dificulta otras.
Choose by the quality you need most: simple releases, scale, independence of teams. | Elige por la cualidad que más necesitas: entregas simples, escala, independencia de equipos.
! Choosing by fashion. Microservices without automation multiply your problems. | Elegir por moda. Microservicios sin automatización multiplican tus problemas.
? Three people, a new product, unclear rules. Which start is wise? | Tres personas, un producto nuevo, reglas poco claras. ¿Qué inicio es sensato?
+ A modular monolith | Un monolito modular
- Forty microservices | Cuarenta microservicios
- Peer to peer | Entre iguales
= Borders are cheap to move while everything is together. | Las fronteras son baratas de mover mientras todo está junto.

# Client-Server
One side asks, the other waits and answers. The server owns the data and the rules. | Un lado pide; el otro espera y responde. El servidor es dueño de los datos y las reglas.
Web, email and databases work this way. The server is where you protect and where you fail. | La web, el correo y las bases de datos funcionan así. El servidor es donde proteges y donde fallas.
! Trusting the client. Anyone can write their own. | Fiarse del cliente. Cualquiera puede escribir el suyo.
? Your API calls a database. What role does the API have there? | Tu API llama a una base de datos. ¿Qué papel tiene la API ahí?
+ Client | Cliente
- Server | Servidor
- None | Ninguno
= The role belongs to each conversation, not to the machine. | El papel es de cada conversación, no de la máquina.

# Peer-to-Peer
Every member asks and answers. There is no central server. | Cada miembro pide y responde. No hay servidor central.
File sharing, some video calls and blockchains use it. It resists failures but is hard to control and secure. | Lo usan el intercambio de archivos, algunas videollamadas y las cadenas de bloques. Resiste fallos, pero es difícil de controlar y proteger.
! Forgetting how peers find each other. Almost always a small server helps at first. | Olvidar cómo se encuentran los miembros. Casi siempre ayuda un pequeño servidor al principio.
? What happens to capacity when more peers join? | ¿Qué pasa con la capacidad al entrar más miembros?
+ It grows with them | Crece con ellos
- It is divided | Se divide
- It disappears | Desaparece
= Each one brings its own resources. | Cada uno trae sus recursos.

# Distributed Architectures
Parts run on different machines and talk through a network that can be slow, fail or repeat messages. | Las partes corren en máquinas distintas y hablan por una red que puede ir lenta, fallar o repetir mensajes.
You gain scale and independence and pay with partial failures: one half works and the other does not. | Ganas escala e independencia y pagas con fallos parciales: una mitad funciona y la otra no.
! Treating a remote call like a local one. Add a timeout and decide what happens when it ends. | Tratar una llamada remota como local. Pon un tiempo límite y decide qué pasa al agotarse.
? You called another service and got no answer. Did it do the work? | Llamaste a otro servicio y no respondió. ¿Hizo el trabajo?
+ You cannot know | No puedes saberlo
- No
- Yes | Sí
= The answer may be what got lost. That is why operations should be repeatable. | Quizá se perdió la respuesta. Por eso las operaciones deben poder repetirse.

# Component-Based Architecture
Structural styles divide a system into replaceable pieces with a clear contract. | Los estilos estructurales dividen un sistema en piezas reemplazables con un contrato claro.
Modules of a monolith, plug-ins and interface libraries are examples. | Los módulos de un monolito, los complementos y las bibliotecas de interfaz son ejemplos.
! Components that read each other’s tables. The contract is broken from below. | Componentes que leen las tablas de otros. El contrato se rompe por debajo.
? What makes a component replaceable? | ¿Qué hace reemplazable a un componente?
+ Others use only its contract | Los demás usan solo su contrato
- It is small | Es pequeño
- It is written in Kotlin | Está escrito en Kotlin
= Nothing depends on how it works inside. | Nada depende de cómo funciona por dentro.

# Layered Architecture
Levels with a fixed direction: presentation, application, domain, data. Each one uses only the one below. | Niveles con dirección fija: presentación, aplicación, dominio y datos. Cada uno usa solo el de abajo.
Easy to explain and to find things. In the hexagonal version the domain sits in the centre and depends on nobody. | Fácil de explicar y de encontrar cosas. En la versión hexagonal el dominio está en el centro y no depende de nadie.
>txt
web        controllers
application use cases
domain     rules
data       SQL, files, other services
<
! Layers that only pass data along. Remove the ones that decide nothing. | Capas que solo pasan datos. Quita las que no deciden nada.
? A controller runs SQL directly. What was skipped? | Un controlador ejecuta SQL directamente. ¿Qué se saltó?
+ The rules in between | Las reglas del medio
- The browser | El navegador
- Nothing important | Nada importante
= The next entrance to that data will forget them. | La próxima entrada a esos datos las olvidará.

# Model-View-Controller
Model: data and rules. View: what is shown. Controller: receives the request and joins the two. | Modelo: datos y reglas. Vista: lo que se muestra. Controlador: recibe la petición y une ambos.
Spring MVC follows it. In an API the view is the JSON. | Spring MVC lo sigue. En una API la vista es el JSON.
! Fat controllers. If a rule is there, it exists only for the web. | Controladores gordos. Si una regla está ahí, existe solo para la web.
? Where does “no refunds after 30 days” go? | ¿Dónde va «sin devoluciones tras 30 días»?
+ Model | Modelo
- View | Vista
- Controller | Controlador
= It must hold for any way of asking. | Debe cumplirse sea cual sea la forma de pedir.

# Microkernel
A small core plus plug-ins. The core knows how to load and call them, not what they do. | Un núcleo pequeño y complementos. El núcleo sabe cargarlos y llamarlos, no qué hacen.
Editors, build tools and tax engines by country use it. | Lo usan editores, herramientas de construcción y motores de impuestos por país.
>kt
fun interface Plugin { fun run(text: String): String }
fun main() {
  val plugins = listOf(Plugin { it.trim() }, Plugin { it.uppercase() })
  println(plugins.fold("  hi ") { t, p -> p.run(t) }) // HI
}
<
! Plug-ins that need the internals of the core. Each new version breaks them. | Complementos que necesitan el interior del núcleo. Cada versión nueva los rompe.
? A new country needs its own tax rules. What do you add? | Un país nuevo necesita sus reglas de impuestos. ¿Qué añades?
+ A plug-in | Un complemento
- An if in the core | Un if en el núcleo
- Another copy of the system | Otra copia del sistema
= The core stays the same. | El núcleo queda igual.

# Blackboard Pattern
Several specialists read and write on a shared board until the solution appears. Nobody knows the full path beforehand. | Varios especialistas leen y escriben en una pizarra común hasta que aparece la solución. Nadie conoce antes el camino completo.
Used in speech recognition, diagnosis and some systems of AI agents. | Se usa en reconocimiento de voz, diagnóstico y algunos sistemas de agentes de IA.
! No rule that says when to stop. The specialists keep improving for ever. | Ninguna regla que diga cuándo parar. Los especialistas mejoran sin fin.
? When does it make sense? | ¿Cuándo tiene sentido?
+ When the order of the steps is unknown | Cuando no se conoce el orden de los pasos
- For a login form | Para un formulario de acceso
- For adding numbers | Para sumar números
= With a known order, a simple pipeline is clearer. | Con un orden conocido, es más clara una secuencia simple.

# PoSA Patterns
Patterns from the series “Pattern-Oriented Software Architecture”: layers, pipes and filters, broker, reactor, proactor and more. | Patrones de la serie «Pattern-Oriented Software Architecture»: capas, tuberías y filtros, broker, reactor, proactor y otros.
Reactor explains Netty, Nginx and Node.js: one thread waits for many events and hands out the work. | Reactor explica Netty, Nginx y Node.js: un hilo espera muchos eventos y reparte el trabajo.
! Blocking the thread of a reactor. Every connection stops. | Bloquear el hilo de un reactor. Se paran todas las conexiones.
? How does a reactor serve 10,000 connections with few threads? | ¿Cómo atiende un reactor 10.000 conexiones con pocos hilos?
+ It acts only when one has something ready | Actúa solo cuando una tiene algo listo
- It opens 10,000 processes | Abre 10.000 procesos
- It rejects most of them | Rechaza la mayoría
= Waiting costs almost nothing when nobody holds a thread. | Esperar casi no cuesta si nadie ocupa un hilo.
