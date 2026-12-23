# Lambda Functions
A small function without a name, written between braces. With one parameter you can call it it. | Una función pequeña sin nombre, escrita entre llaves. Con un solo parámetro puedes llamarlo it.
You pass behaviour to other functions: which order to keep, how to sort, what to do on failure. | Entregas comportamiento a otras funciones: qué pedido conservar, cómo ordenar, qué hacer si falla.
>kt
val double = { n: Int -> n * 2 }
println(double(4)) // 8
println(listOf(1, 2, 3).map { it + 1 }) // [2, 3, 4]
<
! Nesting lambdas that all use it. Give each parameter a name. | Anidar lambdas que usan it. Ponle nombre a cada parámetro.
? What does { 1; 2; 3 } return when called? | ¿Qué devuelve { 1; 2; 3 } al llamarla?
+ 3
- 1
- A list | Una lista
= A lambda returns the value of its last expression. | Una lambda devuelve el valor de su última expresión.

# Function Types
The type of a function: (Int) -> Boolean takes an Int and gives a Boolean. | El tipo de una función: (Int) -> Boolean recibe un Int y da un Boolean.
It lets a service receive a rule as a dependency, and lets a test pass a fake one. | Permite que un servicio reciba una regla como dependencia y que una prueba pase una falsa.
>kt
val isAdult: (Int) -> Boolean = { it >= 18 }
fun admit(ages: List<Int>, rule: (Int) -> Boolean) = ages.count(rule)
println(admit(listOf(15, 18, 40), isAdult)) // 2
<
! A parameter of type (String, String, Int) -> String. Nobody remembers which is which. Use an interface. | Un parámetro de tipo (String, String, Int) -> String. Nadie recuerda cuál es cuál. Usa una interfaz.
? What does () -> Unit describe? | ¿Qué describe () -> Unit?
+ A function with no input and no useful result | Una función sin entrada ni resultado útil
- A function that returns null | Una función que devuelve null
- An empty list | Una lista vacía
= Unit means “finished, nothing to report”. | Unit significa «terminó, nada que informar».

# Higher-order Functions
A function that takes or returns another function. | Una función que recibe o devuelve otra función.
It removes repeated structure, such as “open, use, always close” or “try three times”. | Elimina estructura repetida, como «abrir, usar, cerrar siempre» o «probar tres veces».
>kt
fun <T> retry(times: Int, block: (Int) -> T): T {
    for (i in 1 until times) try { return block(i) } catch (e: Exception) { }
    return block(times)
}
println(retry(3) { if (it < 3) error("down") else "ok on $it" }) // ok on 3
<
! Retrying an operation that is not safe to repeat, such as a charge. | Reintentar una operación que no es seguro repetir, como un cobro.
? Which standard function is higher-order? | ¿Qué función estándar es de orden superior?
+ filter
- trim
- size
= filter receives a function that decides what stays. | filter recibe una función que decide qué se queda.

# parameters
Values a function needs. Kotlin has default values and lets you name arguments in the call. | Valores que una función necesita. Kotlin tiene valores por defecto y permite nombrar los argumentos en la llamada.
Names make calls readable: createUser(admin = true). | Los nombres hacen legible la llamada: createUser(admin = true).
>kt
fun page(number: Int = 1, size: Int = 20) = "$number/$size"
println(page()) // 1/20
println(page(size = 50)) // 1/50
<
! Changing a default that others rely on. It alters every call that never mentioned it. | Cambiar un valor por defecto del que otros dependen. Altera cada llamada que no lo menciona.
? Can a function assign a new value to its parameter? | ¿Puede una función asignar un valor nuevo a su parámetro?
+ No, parameters behave like val | No, los parámetros son como val
- Yes, always | Sí, siempre
- Only Int parameters | Solo los de tipo Int
= Make a new local value instead. The original input stays visible. | Crea un valor local nuevo. La entrada original sigue visible.

# Local Functions
A function declared inside another. It can read the variables around it. | Una función declarada dentro de otra. Puede leer las variables que la rodean.
Good for a step repeated only there, such as validating three fields. | Buena para un paso que se repite solo ahí, como validar tres campos.
>kt
fun register(name: String, city: String): String {
    fun check(value: String, field: String) = require(value.isNotBlank()) { "$field is empty" }
    check(name, "name"); check(city, "city")
    return "saved"
}
println(register("Ana", "Cali")) // saved
<
! Hiding a large rule inside. If it deserves its own test, move it out. | Esconder una regla grande dentro. Si merece su propia prueba, sácala.
? Who can call a local function? | ¿Quién puede llamar a una función local?
+ Only the function that contains it | Solo la función que la contiene
- The whole file | Todo el archivo
- Any class in the package | Cualquier clase del paquete
= Its scope ends with the enclosing function. | Su alcance termina con la función que la contiene.

# Member Functions
Functions that belong to a class and work with its data. | Funciones que pertenecen a una clase y trabajan con sus datos.
Put a rule next to the data it protects: account.withdraw(10), not a loose helper. | Pon la regla junto a los datos que protege: account.withdraw(10), no una utilidad suelta.
>kt
class Account(private var cents: Long) {
    fun withdraw(n: Long): Boolean {
        if (n > cents) return false
        cents -= n
        return true
    }
}
val a = Account(100)
println(a.withdraw(80)) // true
println(a.withdraw(80)) // false
<
! A class with only getters and setters. The rules end up copied everywhere else. | Una clase solo con getters y setters. Las reglas acaban copiadas en otras partes.
? Where should “a balance never goes below zero” live? | ¿Dónde debe estar «un saldo nunca baja de cero»?
+ In a member function of Account | En una función miembro de Account
- In each screen | En cada pantalla
- In a comment | En un comentario
= The class can then guarantee the rule for every caller. | Así la clase garantiza la regla para quien llame.

# varargs
vararg accepts any number of arguments and gives them to you as an array. * spreads an array into it. | vararg acepta cualquier cantidad de argumentos y te los da como arreglo. * reparte un arreglo en ellos.
listOf uses it. In your own code a List parameter is often clearer. | listOf lo usa. En tu código un parámetro List suele ser más claro.
>kt
fun sum(vararg n: Int) = n.sum()
val more = intArrayOf(3, 4)
println(sum(1, 2, *more)) // 10
<
! Forgetting the *. An array is not a list of separate arguments. | Olvidar el *. Un arreglo no es una lista de argumentos separados.
? How many vararg parameters can a function have? | ¿Cuántos parámetros vararg puede tener una función?
+ One | Uno
- Two | Dos
- As many as you like | Los que quieras
= With two, the compiler could not tell where the first ends. | Con dos, el compilador no sabría dónde termina el primero.

# Standard functions
let, run, with, apply and also run a block on an object. They differ in the name of the object and in what they return. | let, run, with, apply y also ejecutan un bloque sobre un objeto. Difieren en cómo lo nombran y qué devuelven.
apply configures an object and returns it. let transforms a value, often after ?. | apply configura un objeto y lo devuelve. let transforma un valor, a menudo tras ?.
>kt
val list = mutableListOf<Int>().apply { add(1); add(2) }
println(list) // [1, 2]
val size = "Ana".let { it.length }
println(size) // 3
<
! Chaining four of them. A plain variable with a name is easier to debug. | Encadenar cuatro. Una variable con nombre es más fácil de depurar.
? Which one returns the original object? | ¿Cuál devuelve el objeto original?
+ apply
- let
- run
= apply and also return the object. let, run and with return the result of the block. | apply y also devuelven el objeto. let, run y with devuelven el resultado del bloque.

# Tail-recursive Functions
tailrec turns a recursion into a loop when the recursive call is the very last action. | tailrec convierte una recursión en bucle cuando la llamada recursiva es la última acción.
It keeps a recursive definition without filling the call stack. | Conserva la definición recursiva sin llenar la pila de llamadas.
>kt
tailrec fun sum(n: Long, total: Long = 0): Long = if (n == 0L) total else sum(n - 1, total + n)
println(sum(100_000)) // 5000050000
<
! return n + sum(n - 1) is not a tail call: the addition happens afterwards. | return n + sum(n - 1) no es de cola: la suma ocurre después.
? Why does plain recursion fail on 100,000 steps? | ¿Por qué falla la recursión simple con 100 000 pasos?
+ Each call keeps a frame on the stack | Cada llamada ocupa un marco en la pila
- Int cannot count that far | Int no llega a ese número
- Kotlin forbids recursion | Kotlin prohíbe la recursión
= The stack has limited space. tailrec reuses a single frame. | La pila tiene espacio limitado. tailrec reutiliza un solo marco.

# Anonymous Functions
fun without a name. Unlike in a lambda, return leaves only that function and you can write the return type. | fun sin nombre. A diferencia de una lambda, return sale solo de esa función y puedes escribir el tipo de retorno.
Useful when a block has several exits. | Útil cuando un bloque tiene varias salidas.
>kt
val clean = listOf(3, -1, 5).map(fun(n: Int): Int {
    if (n < 0) return 0
    return n * 10
})
println(clean) // [30, 0, 50]
<
! Using it everywhere. For one expression a lambda is shorter. | Usarla en todas partes. Para una expresión la lambda es más corta.
? Where does return go in an anonymous function? | ¿A dónde vuelve return en una función anónima?
+ Out of the anonymous function | Fuera de la función anónima
- Out of the enclosing function | Fuera de la función que la rodea
- It does not compile | No compila
= A plain return belongs to the nearest fun. | Un return simple pertenece al fun más cercano.

# Extension Functions
Add a function to a type you do not own, without inheritance. Inside, this is the object. | Añaden una función a un tipo que no es tuyo, sin herencia. Dentro, this es el objeto.
They read well for conversions: order.toResponse(). | Se leen bien en conversiones: order.toResponse().
>kt
fun String.masked() = "*".repeat(length - 4) + takeLast(4)
println("4111222233334444".masked()) // ************4444
<
! Expecting an override. If the class has a member with the same signature, the member wins. | Esperar que sobrescriba. Si la clase tiene un miembro con la misma firma, gana el miembro.
? Can an extension read a private property of the class? | ¿Puede una extensión leer una propiedad privada de la clase?
+ No, it only sees the public part | No, solo ve la parte pública
- Yes, all of them | Sí, todas
- Only in tests | Solo en pruebas
= It is an ordinary function with a nicer call. It has no special access. | Es una función normal con una llamada más cómoda. No tiene acceso especial.

# Collections
List keeps order, Set removes duplicates and Map finds a value by its key. | List mantiene el orden, Set elimina duplicados y Map encuentra un valor por su clave.
Choose by the question you ask: “which is third?”, “is it here?” or “what belongs to this id?”. | Elige según la pregunta: «¿cuál es el tercero?», «¿está aquí?» o «¿qué pertenece a este id?».
>kt
val tags = listOf("new", "sale", "new")
println(tags.toSet()) // [new, sale]
println(tags.groupingBy { it }.eachCount()) // {new=2, sale=1}
<
! Searching a long list for every request. Build a Map once and look up by key. | Buscar en una lista larga en cada petición. Construye un Map una vez y busca por clave.
? You must check 10,000 emails against a block list. What do you use? | Debes comparar 10 000 correos con una lista de bloqueo. ¿Qué usas?
+ Set
- List
- Pair
= contains on a hash set takes about the same time whatever its size. A list is read one by one. | contains en un conjunto hash tarda casi igual con cualquier tamaño. Una lista se lee uno por uno.

# Lists
An ordered collection with positions that start at 0. getOrNull avoids an error when the position does not exist. | Una colección ordenada con posiciones desde 0. getOrNull evita un error si la posición no existe.
The usual result of a query: rows in a known order. | El resultado habitual de una consulta: filas en un orden conocido.
>kt
val top = listOf("a", "b", "c")
println(top[0]) // a
println(top.getOrNull(9)) // null
println(top.lastIndex) // 2
<
! Asking for first() on a list that may be empty. firstOrNull makes you handle it. | Pedir first() en una lista que puede estar vacía. firstOrNull te obliga a tratarlo.
? What does listOf<Int>().first() do? | ¿Qué hace listOf<Int>().first()?
+ Throws NoSuchElementException | Lanza NoSuchElementException
- Returns null | Devuelve null
- Returns 0 | Devuelve 0
= first promises a value, and there is none. | first promete un valor y no hay ninguno.

# Maps
Pairs of key and value, with one value per key. Reading a missing key gives null. | Pares de clave y valor, con un valor por clave. Leer una clave ausente da null.
Good for counters, settings and lookups that replace a loop. | Buenos para contadores, configuración y búsquedas que reemplazan un bucle.
>kt
val stock = mutableMapOf("pen" to 3)
stock["ink"] = 1
stock["pen"] = stock.getValue("pen") - 1
println(stock) // {pen=2, ink=1}
println(stock["cap"] ?: 0) // 0
<
! Using a mutable object as a key. If it changes, the map can no longer find it. | Usar un objeto mutable como clave. Si cambia, el mapa ya no lo encuentra.
? You store a second value under the same key. What happens? | Guardas un segundo valor con la misma clave. ¿Qué pasa?
+ It replaces the first | Reemplaza al primero
- Both are kept | Se guardan ambos
- An error is thrown | Se lanza un error
= Keep a list as the value if you need several. | Guarda una lista como valor si necesitas varios.

# Sets
A collection without repeated elements. Equality is decided by equals and hashCode. | Una colección sin elementos repetidos. La igualdad la deciden equals y hashCode.
Remembering processed event ids in a set is a simple guard against duplicates. | Recordar los ids de eventos procesados en un conjunto es una guarda sencilla contra duplicados.
>kt
val seen = mutableSetOf<String>()
println(seen.add("evt-1")) // true
println(seen.add("evt-1")) // false
println(setOf(1, 2, 3) intersect setOf(2, 3, 4)) // [2, 3]
<
! Keeping that set only in memory. A restart forgets everything. | Guardar ese conjunto solo en memoria. Un reinicio lo olvida todo.
? What does add return when the element is already there? | ¿Qué devuelve add si el elemento ya está?
+ false
- true
- null
= add answers “did the set change?”. | add responde «¿cambió el conjunto?».

# read-only vs mutable
List offers only reading. MutableList also adds and removes. Both can point to the same object. | List solo ofrece lectura. MutableList también añade y quita. Ambos pueden apuntar al mismo objeto.
Return List from your classes, so nobody changes your state from outside. | Devuelve List desde tus clases para que nadie cambie tu estado desde fuera.
>kt
val inside = mutableListOf(1)
val view: List<Int> = inside
val copy = inside.toList()
inside.add(2)
println(view) // [1, 2]
println(copy) // [1]
<
! Thinking read-only means frozen. The owner can still change what you see. | Pensar que solo lectura es congelado. El dueño aún puede cambiar lo que ves.
? How do you hand out a list that will never change under the caller? | ¿Cómo entregas una lista que nunca cambie para quien la recibe?
+ Return inside.toList()
- Return inside as List | Devolver inside como List
- Declare inside as var | Declarar inside como var
= toList makes a copy. Changing the type alone gives a view of the same object. | toList hace una copia. Cambiar solo el tipo da una vista del mismo objeto.

# Sequences
A lazy chain: each element goes through every step before the next one starts, and only when a result is requested. | Una cadena perezosa: cada elemento pasa por todos los pasos antes del siguiente, y solo cuando se pide un resultado.
They help with large inputs or when you stop early, such as finding the first match. | Ayudan con entradas grandes o cuando paras pronto, como al buscar la primera coincidencia.
>kt
var steps = 0
val hit = (1..1000).asSequence().map { steps++; it * 2 }.first { it > 4 }
println("$hit after $steps") // 6 after 3
<
! Using them for ten elements. An ordinary list is usually faster there. | Usarlas para diez elementos. Ahí una lista normal suele ser más rápida.
? What runs in list.asSequence().map { println(it) } on its own? | ¿Qué se ejecuta en list.asSequence().map { println(it) } a solas?
+ Nothing yet | Nada todavía
- It prints every element | Imprime cada elemento
- It prints the first | Imprime el primero
= Without a final operation such as toList or sum, no step runs. | Sin una operación final como toList o sum, ningún paso corre.

# Iterators
An object that hands out elements one at a time with hasNext and next. for uses one for you. | Un objeto que entrega elementos de uno en uno con hasNext y next. for usa uno por ti.
You meet it directly when you remove elements while walking. | Lo usas directamente al eliminar elementos mientras recorres.
>kt
val n = mutableListOf(1, 2, 3, 4)
val it2 = n.iterator()
while (it2.hasNext()) if (it2.next() % 2 == 0) it2.remove()
println(n) // [1, 3]
<
! Calling list.remove inside a for over the same list. It throws ConcurrentModificationException. | Llamar a list.remove dentro de un for sobre la misma lista. Lanza ConcurrentModificationException.
? What is the short way to remove the even numbers? | ¿Cuál es la forma corta de quitar los pares?
+ n.removeAll { it % 2 == 0 }
- n.clear()
- for (x in n) n.remove(x)
= removeAll takes care of the iteration safely. | removeAll se encarga de recorrer de forma segura.

# Transformations
map changes each element, flatMap joins the lists it produces and zip pairs two lists. | map cambia cada elemento, flatMap une las listas que produce y zip empareja dos listas.
They turn database rows into responses without a mutable list. | Convierten filas de la base de datos en respuestas sin una lista mutable.
>kt
val orders = listOf(listOf("pen", "ink"), listOf("cap"))
println(orders.flatMap { it }) // [pen, ink, cap]
println(listOf("a", "b").zip(listOf(1, 2))) // [(a, 1), (b, 2)]
<
! Using map for its side effects. If you ignore the result, use forEach. | Usar map por sus efectos. Si ignoras el resultado, usa forEach.
? Each order has several lines and you want all lines in one list. Which one? | Cada pedido tiene varias líneas y quieres todas en una lista. ¿Cuál usas?
+ flatMap
- map
- zip
= map would give a list of lists. | map daría una lista de listas.

# Filtering
filter keeps what meets a condition. partition gives both groups. any, all and none answer yes or no. | filter conserva lo que cumple una condición. partition da ambos grupos. any, all y none responden sí o no.
Filter in the database when you can. Bringing a million rows to keep ten is slow. | Filtra en la base de datos cuando puedas. Traer un millón de filas para quedarte diez es lento.
>kt
val (paid, open) = listOf(5, 0, 8).partition { it > 0 }
println(paid) // [5, 8]
println(open) // [0]
println(listOf(5, 8).all { it > 0 }) // true
<
! filter { }.first(). Use first { }, which stops at the first match. | filter { }.first(). Usa first { }, que para en la primera coincidencia.
? What does emptyList<Int>().all { it > 5 } return? | ¿Qué devuelve emptyList<Int>().all { it > 5 }?
+ true
- false
- An exception | Una excepción
= No element breaks the rule. Check for empty separately when it matters. | Ningún elemento rompe la regla. Revisa aparte si está vacía cuando importe.

# Retrieving Collection Parts
take, drop, slice and chunked give pieces of a collection. windowed gives overlapping pieces. | take, drop, slice y chunked dan trozos de una colección. windowed da trozos solapados.
chunked(500) splits a large insert into batches a database accepts. | chunked(500) divide una inserción grande en lotes que la base acepta.
>kt
val n = (1..5).toList()
println(n.take(2)) // [1, 2]
println(n.drop(3)) // [4, 5]
println(n.chunked(2)) // [[1, 2], [3, 4], [5]]
<
! Paging in memory with drop and take. The whole table was already loaded. | Paginar en memoria con drop y take. La tabla entera ya se cargó.
? How many batches does (1..1050).chunked(500) give? | ¿Cuántos lotes da (1..1050).chunked(500)?
+ 3
- 2
- 500
= 500, 500 and a last one with 50. | 500, 500 y un último de 50.

# Retrieving single elements
first, last, single, find and elementAt return one element. The versions with OrNull give null instead of failing. | first, last, single, find y elementAt devuelven un elemento. Las versiones con OrNull dan null en vez de fallar.
single states that exactly one must exist, for example one active contract. | single afirma que debe existir exactamente uno, por ejemplo un contrato activo.
>kt
val ids = listOf(7, 9)
println(ids.singleOrNull()) // null
println(ids.find { it > 8 }) // 9
<
! Taking first when two should never exist. You hide corrupted data. | Tomar first cuando nunca deberían existir dos. Ocultas datos dañados.
? There must be exactly one admin and the list has two. What does single do? | Debe haber un solo administrador y la lista tiene dos. ¿Qué hace single?
+ Throws an exception | Lanza una excepción
- Returns the first | Devuelve el primero
- Returns null | Devuelve null
= It reports the broken rule right away. | Informa de inmediato que la regla se rompió.

# plus & minus Operators
The + and - operators build a new collection with an element added or removed. The original stays the same. | Los operadores + y - crean una colección nueva con un elemento añadido o quitado. La original no cambia.
They suit immutable state: state.copy(items = state.items + item). | Sirven para estado inmutable: state.copy(items = state.items + item).
>kt
val base = listOf(1, 2, 2)
println(base + 3) // [1, 2, 2, 3]
println(base - 2) // [1, 2]
println(base) // [1, 2, 2]
<
! Growing a list with + inside a long loop. Each turn copies everything. | Hacer crecer una lista con + en un bucle largo. Cada vuelta lo copia todo.
? What does listOf(2, 2) - 2 give? | ¿Qué da listOf(2, 2) - 2?
+ [2]
- []
- [2, 2]
= minus with one element removes only the first occurrence. | minus con un elemento quita solo la primera aparición.

# Ordering
sortedBy orders by a property. compareBy with thenBy breaks ties. The sort is stable. | sortedBy ordena por una propiedad. compareBy con thenBy desempata. El orden es estable.
Always define the tie-breaker. Without it pages can repeat or lose rows. | Define siempre el desempate. Sin él las páginas repiten o pierden filas.
>kt
data class P(val name: String, val age: Int)
val list = listOf(P("Leo", 30), P("Ana", 30), P("Zoe", 20))
println(list.sortedWith(compareBy({ it.age }, { it.name })).map { it.name }) // [Zoe, Ana, Leo]
<
! Comparing numbers stored as text. "10" comes before "9". | Comparar números guardados como texto. "10" va antes que "9".
? What does stable mean for a sort? | ¿Qué significa que un orden sea estable?
+ Equal elements keep their earlier order | Los iguales conservan su orden previo
- It never throws | Nunca falla
- It uses no memory | No usa memoria
= You can sort by name and then by age, and names stay ordered inside each age. | Puedes ordenar por nombre y luego por edad, y los nombres siguen ordenados en cada edad.

# Grouping
groupBy builds a Map from a key to its elements. groupingBy counts or folds without keeping the lists. | groupBy crea un Map de una clave a sus elementos. groupingBy cuenta o acumula sin guardar las listas.
It is GROUP BY in memory. For large tables let SQL do it. | Es GROUP BY en memoria. Con tablas grandes deja que lo haga SQL.
>kt
val words = listOf("ant", "bee", "ape")
println(words.groupBy { it.first() }) // {a=[ant, ape], b=[bee]}
println(words.groupingBy { it.first() }.eachCount()) // {a=2, b=1}
<
! Expecting a key with an empty list. Groups without elements do not appear. | Esperar una clave con lista vacía. Los grupos sin elementos no aparecen.
? No order was placed in May. What does groupBy { month } contain for May? | No hubo pedidos en mayo. ¿Qué contiene groupBy { month } para mayo?
+ Nothing, the key is absent | Nada, la clave no existe
- An empty list | Una lista vacía
- 0
= Fill the missing months yourself when a report needs them. | Completa tú los meses que falten si el informe los necesita.

# Aggregate Operations
sum, average, maxOrNull and fold turn many values into one. | sum, average, maxOrNull y fold convierten muchos valores en uno.
Decide what an empty input means before computing an average. | Decide qué significa una entrada vacía antes de calcular un promedio.
>kt
val n = listOf(4, 6)
println(n.average()) // 5.0
println(n.fold(1) { acc, x -> acc * x }) // 24
println(emptyList<Int>().maxOrNull()) // null
<
! Averaging averages. Groups of different size need weights. | Promediar promedios. Los grupos de distinto tamaño necesitan pesos.
? What does emptyList<Int>().average() return? | ¿Qué devuelve emptyList<Int>().average()?
+ NaN
- 0.0
- An exception | Una excepción
= Zero divided by zero is not a number. Handle the empty case first. | Cero entre cero no es un número. Trata antes el caso vacío.

# Defining Classes
A class describes objects: the data they hold and what they can do. In Kotlin the constructor goes next to the name. | Una clase describe objetos: los datos que guardan y lo que hacen. En Kotlin el constructor va junto al nombre.
Name it after a concept of the business, such as Invoice. | Nómbrala como un concepto del negocio, por ejemplo Invoice.
>kt
class Invoice(val id: Int, val cents: Long) {
    val isLarge get() = cents > 100_000
}
println(Invoice(1, 250_000).isLarge) // true
<
! A class called Manager or Helper. It usually collects unrelated work. | Una clase llamada Manager o Helper. Suele acumular trabajo sin relación.
? Can you inherit from an ordinary Kotlin class? | ¿Puedes heredar de una clase Kotlin normal?
+ No, unless it is marked open | No, salvo que esté marcada open
- Yes, always | Sí, siempre
- Only in the same file | Solo en el mismo archivo
= Classes are final by default, so inheritance is a decision. | Las clases son finales por defecto; heredar es una decisión.

# Creating Instances
Call the class like a function: Invoice(1, 500). There is no new. | Llama a la clase como a una función: Invoice(1, 500). No existe new.
Create services in one place and pass them in. Create values wherever you need them. | Crea los servicios en un solo lugar y pásalos. Crea los valores donde los necesites.
>kt
class Box(val n: Int)
val a = Box(1)
val b = Box(1)
println(a == b) // false
println(a.n == b.n) // true
<
! Creating a database client per request. Connections run out. | Crear un cliente de base de datos por petición. Se agotan las conexiones.
? Two ordinary objects have equal fields. What does == give? | Dos objetos normales tienen campos iguales. ¿Qué da ==?
+ false, unless equals is defined | false, salvo que se defina equals
- true
- A compile error | Un error de compilación
= Ordinary classes compare identity. Data classes compare their values. | Las clases normales comparan identidad. Las de datos comparan valores.

# Class Members
Everything declared inside a class: constructors, properties, functions, nested classes and a companion object. | Todo lo declarado en una clase: constructores, propiedades, funciones, clases anidadas y un objeto acompañante.
Keep public members few. Each one is a promise you must maintain. | Mantén pocos miembros públicos. Cada uno es una promesa que debes sostener.
>kt
class Temp private constructor(val c: Double) {
    companion object { fun fromF(f: Double) = Temp((f - 32) / 1.8) }
}
fun main() { println(Temp.fromF(212.0).c) } // 100.0
<
! Making a member public only for a test. Test the behaviour that uses it. | Hacer público un miembro solo para una prueba. Prueba el comportamiento que lo usa.
? Where does a function that belongs to the class, not to one object, go? | ¿Dónde va una función de la clase y no de un objeto?
+ In the companion object | En el companion object
- In init
- In a private property | En una propiedad privada
= You call it through the class name, as with fromF. | Se llama con el nombre de la clase, como fromF.

# Constructors
The primary constructor lists what an object needs. init checks it. Default values replace many overloads. | El constructor principal enumera lo que el objeto necesita. init lo comprueba. Los valores por defecto evitan sobrecargas.
An object that is valid from birth never has to be checked again. | Un objeto válido desde que nace no hay que volver a comprobarlo.
>kt
class Range(val from: Int, val to: Int = 10) {
    init { require(from <= to) { "from > to" } }
}
println(Range(3).to) // 10
println(runCatching { Range(5, 1) }.isFailure) // true
<
! Calling the network in a constructor. Creating an object should be fast and predictable. | Llamar a la red en un constructor. Crear un objeto debe ser rápido y predecible.
? When does init run? | ¿Cuándo se ejecuta init?
+ While each object is being created | Al crear cada objeto
- Once per program | Una vez por programa
- On the first function call | En la primera llamada a una función
= init is part of construction, so a failure prevents the object from existing. | init es parte de la construcción; un fallo impide que el objeto exista.

# Properties
val and var inside a class. A getter can compute the value each time. private set allows changes only from inside. | val y var dentro de una clase. Un getter puede calcular el valor cada vez. private set permite cambios solo desde dentro.
A computed property avoids storing the same fact twice. | Una propiedad calculada evita guardar dos veces el mismo dato.
>kt
class Cart {
    private val prices = mutableListOf<Int>()
    val total get() = prices.sum()
    fun add(p: Int) { prices += p }
}
val c = Cart(); c.add(5); c.add(7)
println(c.total) // 12
<
! A getter that calls a database. Readers expect a property to be cheap. | Un getter que llama a la base de datos. Quien lee espera que una propiedad sea barata.
? val total = prices.sum() without get. When is it computed? | val total = prices.sum() sin get. ¿Cuándo se calcula?
+ Once, when the object is created | Una vez, al crear el objeto
- On each read | En cada lectura
- When prices changes | Cuando cambia prices
= Without a getter it stores the first result, here 0. | Sin getter guarda el primer resultado, aquí 0.

# Methods
A method is a function of a class. A good one does one thing and says it in its name. | Un método es una función de una clase. Uno bueno hace una cosa y la dice en su nombre.
Tell the object what you want instead of asking for its data and deciding outside. | Dile al objeto lo que quieres en lugar de pedir sus datos y decidir fuera.
>kt
class Door { var open = false; private set
    fun toggle(): Boolean { open = !open; return open } }
val d = Door()
println(d.toggle()) // true
println(d.toggle()) // false
<
! A name such as getUser that also creates one. Say it: findOrCreateUser. | Un nombre como getUser que además crea. Dilo: findOrCreateUser.
? Which method name warns you that something changes? | ¿Qué nombre de método avisa de que algo cambia?
+ cancelOrder
- orderInfo
- isCancelled
= A verb of action announces the effect. | Un verbo de acción anuncia el efecto.

# Visibility Modifiers
public is the default. private limits use to the class or file, protected adds subclasses and internal means the same module. | public es lo normal. private limita a la clase o archivo, protected añade subclases e internal es el mismo módulo.
Start with private. Opening later is easy and closing later breaks callers. | Empieza con private. Abrir después es fácil; cerrar después rompe a otros.
>kt
class Pin(private val code: String) {
    fun matches(s: String) = s == code
}
println(Pin("1234").matches("1234")) // true
<
! Treating private as security. It guides programmers. It does not protect a secret in memory. | Tratar private como seguridad. Orienta a quien programa. No protege un secreto en memoria.
? Which one lets the whole module use a class, but hides it from other modules? | ¿Cuál permite usar una clase en todo el módulo y la oculta a otros?
+ internal
- protected
- private
= internal is the boundary of a Gradle or Maven module. | internal es el límite de un módulo Gradle o Maven.

# Data Classes
data class writes equals, hashCode, toString and copy from the constructor properties. | data class escribe equals, hashCode, toString y copy a partir de las propiedades del constructor.
Ideal for requests, responses and events. | Ideal para peticiones, respuestas y eventos.
>kt
data class Money(val cents: Long, val currency: String)
val a = Money(500, "EUR")
println(a == Money(500, "EUR")) // true
println(a.copy(cents = 900)) // Money(cents=900, currency=EUR)
<
! Expecting copy to be deep. Inner mutable objects are shared. | Esperar que copy sea profunda. Los objetos mutables internos se comparten.
? A property is declared in the body, not in the constructor. Does equals use it? | Una propiedad está en el cuerpo y no en el constructor. ¿equals la usa?
+ No
- Yes | Sí
- Only if it is val | Solo si es val
= Only constructor properties take part in the generated functions. | Solo las propiedades del constructor participan en las funciones generadas.

# Interfaces in Kotlin
A list of what an object can do, without saying how. It may include default bodies. | Una lista de lo que un objeto puede hacer, sin decir cómo. Puede incluir cuerpos por defecto.
Depend on PaymentGateway, not on one provider. Tests pass a fake one. | Depende de PaymentGateway, no de un proveedor. Las pruebas pasan uno falso.
>kt
interface Clock { fun now(): Long }
class Fixed(private val t: Long) : Clock { override fun now() = t }
fun expired(limit: Long, clock: Clock) = clock.now() > limit
fun main() { println(expired(100, Fixed(101))) } // true
<
! An interface for each class “by rule”. Add it when a second implementation or a boundary exists. | Una interfaz por clase «por norma». Añádela cuando exista otra implementación o una frontera.
? How many interfaces can a class implement? | ¿Cuántas interfaces puede implementar una clase?
+ Several | Varias
- Only one | Solo una
- None if it has a superclass | Ninguna si tiene superclase
= One superclass at most, but any number of interfaces. | Una superclase como máximo, pero cualquier número de interfaces.

# Abstract Class
A class you cannot create directly. It mixes finished parts with abstract ones that subclasses complete. | Una clase que no puedes crear directamente. Mezcla partes terminadas con otras abstractas que completan las subclases.
Use it when related types share state and steps. | Úsala cuando tipos relacionados comparten estado y pasos.
>kt
abstract class Report {
    abstract fun body(): String
    fun print() = "== " + body() + " =="
}
class Sales : Report() { override fun body() = "42 sales" }
println(Sales().print()) // == 42 sales ==
<
! Inheriting only to reuse a helper. Pass that helper as a dependency. | Heredar solo para reutilizar una utilidad. Pasa esa utilidad como dependencia.
? What can an abstract class have that an interface cannot? | ¿Qué puede tener una clase abstracta que una interfaz no?
+ Stored state | Estado guardado
- Functions with a body | Funciones con cuerpo
- Abstract functions | Funciones abstractas
= Interfaces have default bodies too, but no fields of their own. | Las interfaces también tienen cuerpos por defecto, pero no campos propios.

# Inheritance in Kotlin
A subclass takes over the members of an open class and may override those marked open. | Una subclase hereda los miembros de una clase open y puede sobrescribir los marcados open.
Every subclass must be usable where the parent is expected. | Cada subclase debe poder usarse donde se espera la clase padre.
>kt
open class Notice { open fun text() = "hi" }
class Loud : Notice() { override fun text() = super.text().uppercase() }
val n: Notice = Loud()
println(n.text()) // HI
<
! A deep family tree. A change at the top breaks classes you never open. | Un árbol profundo. Un cambio arriba rompe clases que nunca abres.
? A Square that extends Rectangle breaks setWidth. What failed? | Un Square que hereda de Rectangle rompe setWidth. ¿Qué falló?
+ The subclass does not keep the promise of the parent | La subclase no cumple la promesa del padre
- Kotlin forbids squares | Kotlin prohíbe cuadrados
- The method needed private | El método necesitaba private
= Code that sets the width does not expect the height to change. | El código que fija el ancho no espera que cambie el alto.

# Nested & Inner Classes
A nested class lives inside another only for organisation. An inner class also keeps a reference to the outer object. | Una clase anidada vive dentro de otra solo por organización. Una inner guarda además una referencia al objeto externo.
Nested is the default, and it avoids holding objects in memory by accident. | Anidada es lo normal y evita retener objetos en memoria por accidente.
>kt
class Order(val id: Int) {
    class Line(val sku: String)
    inner class Receipt { fun title() = "Order $id" }
}
fun main() {
    println(Order.Line("pen").sku) // pen
    println(Order(7).Receipt().title()) // Order 7
}
<
! Marking a class as inner without need. It keeps the whole outer object alive. | Marcar una clase como inner sin necesidad. Mantiene vivo todo el objeto externo.
? Line does not use anything from Order. Which form fits? | Line no usa nada de Order. ¿Qué forma conviene?
+ Nested, without inner | Anidada, sin inner
- inner
- abstract
= Without a reference it is simpler and lighter. | Sin referencia es más simple y ligera.

# Object Declarations
object declares a class with a single instance, created on first use. companion object is the one attached to a class. | object declara una clase con una única instancia, creada en el primer uso. companion object es el asociado a una clase.
Suitable for constants and functions without state. | Adecuado para constantes y funciones sin estado.
>kt
object Ids { private var n = 0; fun next() = ++n }
fun main() {
    println(Ids.next()) // 1
    println(Ids.next()) // 2
}
<
! Global mutable state, as in this example. Two threads can receive the same number. | Estado global mutable, como en este ejemplo. Dos hilos pueden recibir el mismo número.
? Why are objects with state hard to test? | ¿Por qué cuesta probar objetos con estado?
+ One test leaves changes for the next | Una prueba deja cambios a la siguiente
- They cannot have functions | No pueden tener funciones
- They do not compile in tests | No compilan en pruebas
= The single instance lives through the whole run. | La única instancia vive durante toda la ejecución.

# Property Delegates
by hands the reading and writing of a property to another object. lazy computes a value once, on first use. | by entrega la lectura y escritura de una propiedad a otro objeto. lazy calcula un valor una vez, en el primer uso.
Useful for expensive values that some requests never need. | Útil para valores costosos que algunas peticiones nunca necesitan.
>kt
var runs = 0
val report by lazy { runs++; "done" }
println(runs) // 0
println(report + report) // donedone
println(runs) // 1
<
! Using lazy for a value that later changes. The first answer stays forever. | Usar lazy para un valor que luego cambia. La primera respuesta queda para siempre.
? When does a lazy block run? | ¿Cuándo corre un bloque lazy?
+ On the first read | En la primera lectura
- When the object is created | Al crear el objeto
- On each read | En cada lectura
= Afterwards the stored result is returned. | Después se devuelve el resultado guardado.

# Sealed Class
A closed family: all direct subtypes live in the same package and module, so the compiler knows them all. | Una familia cerrada: todos los subtipos directos están en el mismo paquete y módulo, y el compilador los conoce.
Model results with it: Paid, Declined, Unknown. when must handle each one. | Modela resultados con ella: Paid, Declined, Unknown. when debe tratar cada uno.
>kt
sealed interface Payment
data class Paid(val id: String) : Payment
data object Declined : Payment
fun text(p: Payment) = when (p) { is Paid -> "ok ${p.id}"; Declined -> "no" }
fun main() { println(text(Paid("7"))) } // ok 7
<
! Adding else to that when. The compiler can no longer warn about a new case. | Añadir else a ese when. El compilador ya no puede avisar de un caso nuevo.
? You add Refunded to the family. What happens in a when without else? | Añades Refunded a la familia. ¿Qué pasa en un when sin else?
+ It stops compiling until you handle it | Deja de compilar hasta que lo trates
- It returns null | Devuelve null
- Nothing | Nada
= That error lists every place that must change. | Ese error enumera cada lugar que debe cambiar.

# Enum Class
A fixed set of named values. Each can carry data. | Un conjunto fijo de valores con nombre. Cada uno puede llevar datos.
Better than text for a state: a typing mistake does not compile. | Mejor que texto para un estado: un error de escritura no compila.
>kt
enum class Plan(val seats: Int) { FREE(1), TEAM(10) }
fun main() {
    println(Plan.TEAM.seats) // 10
    println(Plan.valueOf("FREE")) // FREE
}
<
! Storing ordinal in a database. Reordering the values changes old data. Store the name. | Guardar ordinal en la base de datos. Reordenar los valores cambia datos viejos. Guarda el nombre.
? When do you prefer a sealed class to an enum? | ¿Cuándo prefieres una clase sellada a un enum?
+ When each case carries different data | Cuando cada caso lleva datos distintos
- When there are only two cases | Cuando solo hay dos casos
- When the values are constants | Cuando los valores son constantes
= Every enum value has the same fields. Sealed subtypes can differ. | Todos los valores de un enum tienen los mismos campos. Los subtipos sellados pueden diferir.

# Class Generics
A type with a parameter: Box<T> works for any T and the compiler still checks it. out only produces T and in only consumes it. | Un tipo con parámetro: Box<T> sirve para cualquier T y el compilador lo comprueba. out solo produce T e in solo consume.
You write one repository or one page of results for every entity. | Escribes un repositorio o una página de resultados para cada entidad.
>kt
class Page<out T>(val items: List<T>, val next: Int?)
val p: Page<Any> = Page(listOf("a", "b"), null)
println(p.items.size) // 2
<
! Using Any to accept everything. You lose the check and need casts. | Usar Any para aceptar todo. Pierdes la comprobación y necesitas conversiones.
? Why is MutableList<String> not a MutableList<Any>? | ¿Por qué MutableList<String> no es MutableList<Any>?
+ Someone could add a number to it | Alguien podría añadirle un número
- String is not an Any | String no es un Any
- Lists cannot hold Any | Las listas no guardan Any
= Writing breaks the promise. A read-only List<String> does work as List<Any>. | Escribir rompe la promesa. Un List<String> de solo lectura sí sirve como List<Any>.

# Inline Class
@JvmInline value class wraps one value in its own type, usually without creating an extra object. | @JvmInline value class envuelve un valor en su propio tipo, normalmente sin crear un objeto extra.
UserId and OrderId stop being two Longs you can swap by accident. | UserId y OrderId dejan de ser dos Long que puedes intercambiar por error.
>kt
@JvmInline value class UserId(val value: Long)
fun find(id: UserId) = "user ${id.value}"
fun main() { println(find(UserId(5))) } // user 5
<
! Two parameters of type Long next to each other. The compiler accepts them in the wrong order. | Dos parámetros Long seguidos. El compilador los acepta en el orden equivocado.
? What does find(5L) do here? | ¿Qué hace aquí find(5L)?
+ It does not compile | No compila
- It converts 5 by itself | Convierte 5 por sí solo
- It fails when running | Falla al ejecutar
= UserId is a different type, and that is its purpose. | UserId es otro tipo, y ese es su propósito.

# Type Aliases
typealias gives another name to an existing type. It does not create a new type. | typealias da otro nombre a un tipo existente. No crea un tipo nuevo.
It shortens long function types or nested maps. | Acorta tipos de función largos o mapas anidados.
>kt
typealias Rule = (Int) -> Boolean
fun check(n: Int, r: Rule) = r(n)
fun main() { println(check(4) { it % 2 == 0 }) } // true
<
! Using it to tell ids apart. Both names are still Long. Use a value class. | Usarlo para distinguir ids. Ambos nombres siguen siendo Long. Usa una value class.
? typealias Euros = Int and typealias Dollars = Int. Can you mix them? | typealias Euros = Int y typealias Dollars = Int. ¿Puedes mezclarlos?
+ Yes, they are the same type | Sí, son el mismo tipo
- No, it does not compile | No, no compila
- Only with a cast | Solo con conversión
= An alias is only a second name. | Un alias es solo un segundo nombre.
