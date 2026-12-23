# Introduction to Kotlin
Kotlin is a typed language from JetBrains. It usually compiles to JVM bytecode, the same format Java uses. | Kotlin es un lenguaje con tipos creado por JetBrains. Suele compilarse a bytecode de la JVM, el mismo formato que usa Java.
A backend team can add one Kotlin file to a Java service and keep every library it already has. | Un equipo backend puede añadir un archivo Kotlin a un servicio Java y conservar todas sus bibliotecas.
>kt
val items = listOf("bread", "milk")
println(items.size) // 2
<
! Kotlin is not “Java with less typing”. Null safety and immutable values change how you design. | Kotlin no es «Java con menos letras». La seguridad ante nulos y los valores inmutables cambian el diseño.
? Why can a Kotlin service use a Java library? | ¿Por qué un servicio Kotlin puede usar una biblioteca Java?
+ Both compile to JVM bytecode | Ambos se compilan a bytecode de la JVM
- Kotlin translates the library source first | Kotlin traduce antes el código de la biblioteca
- The library must be rewritten | Hay que reescribir la biblioteca
= The JVM runs bytecode. It does not care which language produced it. | La JVM ejecuta bytecode. No le importa qué lenguaje lo produjo.

# Why use Kotlin
It removes common mistakes at compile time: missing null checks, forgotten branches and accidental changes to data. | Elimina errores comunes al compilar: nulos sin revisar, ramas olvidadas y cambios accidentales de datos.
Fewer runtime surprises matter most in services nobody is watching at night. | Menos sorpresas en ejecución importan mucho en servicios que nadie vigila de noche.
>kt
data class User(val name: String, val email: String?)
val u = User("Ana", null)
println(u.email?.length ?: 0) // 0
<
! Choosing Kotlin for speed. Its bytecode performs much like Java’s. The gain is in safety and clarity. | Elegir Kotlin por velocidad. Su bytecode rinde parecido al de Java. La ganancia es seguridad y claridad.
? What is the strongest reason to choose Kotlin over Java for a new service? | ¿Cuál es la razón más sólida para elegir Kotlin en un servicio nuevo?
+ The compiler catches more mistakes | El compilador detecta más errores
- It always runs much faster | Siempre corre mucho más rápido
- It needs no JVM knowledge | No exige conocer la JVM
= Compile-time checks are the lasting benefit. You still run, tune and debug a JVM. | Las comprobaciones al compilar son el beneficio duradero. Aún ejecutas, ajustas y depuras una JVM.

# History of Kotlin
JetBrains announced Kotlin in 2011 and released 1.0 in 2016. Google supported it for Android in 2017 and preferred it from 2019. | JetBrains anunció Kotlin en 2011 y publicó la 1.0 en 2016. Google lo admitió en Android en 2017 y lo prefirió desde 2019.
Version 1.0 mattered to companies: from then on, the team promised backward compatibility. | La versión 1.0 importó a las empresas: desde ahí el equipo prometió compatibilidad hacia atrás.
! Reading an old tutorial. Before 1.3 coroutines were experimental, and their API looked different. | Leer un tutorial viejo. Antes de la 1.3 las corrutinas eran experimentales y su API era distinta.
? You find a 2017 coroutine example that does not compile. What is the likely cause? | Hallas un ejemplo de corrutinas de 2017 que no compila. ¿Cuál es la causa probable?
+ It used the experimental API | Usaba la API experimental
- Kotlin removed coroutines | Kotlin eliminó las corrutinas
- The JVM no longer supports it | La JVM ya no lo admite
= Coroutines became stable in Kotlin 1.3, in 2018. Check the date of what you read. | Las corrutinas fueron estables en Kotlin 1.3, en 2018. Revisa la fecha de lo que lees.

# Setting up the Environment
You need a JDK, the Kotlin compiler and an editor. A Gradle or Maven project downloads the compiler for you. | Necesitas un JDK, el compilador de Kotlin y un editor. Un proyecto Gradle o Maven descarga el compilador por ti.
In a team, the build file fixes the versions, so every machine produces the same program. | En un equipo, el archivo de construcción fija las versiones y cada máquina produce el mismo programa.
>sh
java -version
./gradlew run
<
! Installing Kotlin by hand and relying on it. The build must not depend on what one laptop has. | Instalar Kotlin a mano y depender de eso. La construcción no debe depender de lo que tenga un portátil.
? Where should the Kotlin version of a team project live? | ¿Dónde debe estar la versión de Kotlin de un proyecto en equipo?
+ In the build file, under version control | En el archivo de construcción, versionado
- In each developer’s system settings | En la configuración de cada persona
- In a chat message | En un mensaje de chat
= A version in the repository travels with the code. | Una versión en el repositorio viaja con el código.

# IDEs
An integrated development environment joins the editor, compiler, debugger and refactoring tools. | Un entorno de desarrollo integrado une editor, compilador, depurador y herramientas de refactorización.
Its best help is understanding: go to a definition, find every use, rename safely. | Su mejor ayuda es entender: ir a una definición, hallar cada uso, renombrar sin riesgo.
! Letting the IDE be the only way to build. Your server has no IDE. | Que el IDE sea la única forma de construir. Tu servidor no tiene IDE.
? The project builds in your IDE but fails in the pipeline. What do you check first? | El proyecto compila en tu IDE pero falla en el pipeline. ¿Qué revisas primero?
+ The command-line build on your machine | La construcción por terminal en tu máquina
- The colour theme | El tema de colores
- The size of the pipeline screen | El tamaño de pantalla del pipeline
= The pipeline runs the command-line build. Reproduce exactly that. | El pipeline ejecuta la construcción por terminal. Reproduce exactamente eso.

# IntelliJ IDEA
JetBrains builds both this IDE and Kotlin, so language support arrives here first. | JetBrains crea este IDE y Kotlin, así que el soporte del lenguaje llega aquí primero.
The debugger can pause a running service, show every variable and evaluate an expression. | El depurador puede pausar un servicio, mostrar cada variable y evaluar una expresión.
! Pausing every thread on a shared server. Other people’s requests stop too. | Pausar todos los hilos en un servidor compartido. También se detienen las peticiones ajenas.
? A bug happens only when total is above 1000. Which breakpoint helps most? | Un fallo ocurre solo si total supera 1000. ¿Qué punto de interrupción ayuda más?
+ A conditional breakpoint | Uno condicional
- One on every line | Uno en cada línea
- One in the test folder | Uno en la carpeta de pruebas
= A condition stops only at the interesting case. | Una condición se detiene solo en el caso interesante.

# main Function
Execution of a Kotlin program starts in a function called main. It can sit outside any class. | La ejecución de un programa Kotlin empieza en una función llamada main. Puede estar fuera de toda clase.
In a service, main reads the configuration and starts the server. It should do little else. | En un servicio, main lee la configuración y arranca el servidor. Debería hacer poco más.
>kt
fun greeting(name: String) = "Hello, $name"
fun main() {
    println(greeting("Ana")) // Hello, Ana
}
<
! Putting business rules in main. A test cannot call half of main. | Poner reglas de negocio en main. Una prueba no puede llamar a media función main.
? Where should the price calculation of a program live? | ¿Dónde debe estar el cálculo de precios de un programa?
+ In a function that main calls | En una función que main llama
- Directly inside main | Directamente dentro de main
- In a comment above main | En un comentario sobre main
= A separate function can be tested and reused. | Una función separada se puede probar y reutilizar.

# Comments
Text the compiler ignores. Use // for one line and /* */ for a block. Kotlin blocks can be nested. | Texto que el compilador ignora. Usa // para una línea y /* */ para un bloque. En Kotlin los bloques se pueden anidar.
A good comment explains a reason the code cannot show, such as a legal rule or an outage. | Un buen comentario explica una razón que el código no muestra, como una regla legal o una caída.
>kt
// The bank rejects amounts below 100 cents.
val minimum = 100
println(minimum) // 100
<
! Repeating the code in words. When the code changes, the comment starts to lie. | Repetir el código en palabras. Cuando cambia el código, el comentario empieza a mentir.
? Which comment is worth keeping? | ¿Qué comentario vale la pena conservar?
+ “Partner sends duplicates after midnight” | «El proveedor envía duplicados tras la medianoche»
- “Add one to i” | «Sumar uno a i»
- “This is a variable” | «Esto es una variable»
= The first gives a reason that no reader could guess from the code. | El primero da una razón que nadie adivinaría leyendo el código.

# print & println
Both write text to standard output. println adds a line break at the end and print does not. | Ambas escriben texto en la salida estándar. println añade un salto de línea al final y print no.
Useful in small programs. A service should use a logger, which adds time, level and context. | Útiles en programas pequeños. Un servicio debe usar un registrador, que añade hora, nivel y contexto.
>kt
print("a")
print("b")
println("c") // abc
<
! Printing passwords or card numbers. Output often ends up in stored logs. | Imprimir contraseñas o números de tarjeta. La salida suele acabar en registros guardados.
? What do print("1") and then println("2") show? | ¿Qué muestran print("1") y luego println("2")?
+ 12 on one line | 12 en una línea
- 1 and 2 on two lines | 1 y 2 en dos líneas
- Only 2 | Solo 2
= print leaves the cursor on the same line. | print deja el cursor en la misma línea.

# String Templates
A $ inside a string inserts a value. Use ${...} for an expression. | Un $ dentro de un texto inserta un valor. Usa ${...} para una expresión.
Readable messages and log lines come from templates. | De las plantillas salen mensajes y registros legibles.
>kt
val name = "Ana"
val cart = listOf(5, 7)
println("$name owes ${cart.sum()}") // Ana owes 12
<
! Building SQL with a template. User text can become a command. Use query parameters. | Construir SQL con una plantilla. El texto del usuario puede volverse una orden. Usa parámetros.
? What does "Total: $order.total" insert? | ¿Qué inserta "Total: $order.total"?
+ The whole order, then the text .total | El pedido entero y luego el texto .total
- The total of the order | El total del pedido
- Nothing | Nada
= Without braces the template stops at the name. Write ${order.total}. | Sin llaves la plantilla termina en el nombre. Escribe ${order.total}.

# Printing data
println calls toString on a value. Data classes and collections give readable text. Plain classes print a type name and a code. | println llama a toString. Las clases de datos y colecciones dan texto legible. Las clases simples imprimen tipo y código.
Knowing this tells you why a log says Order@1b6d3586. | Saberlo explica por qué un registro dice Order@1b6d3586.
>kt
data class Point(val x: Int, val y: Int)
println(Point(1, 2)) // Point(x=1, y=2)
println(listOf(1, 2)) // [1, 2]
<
! Printing a data class that holds a secret. toString shows every property in the constructor. | Imprimir una clase de datos con un secreto. toString muestra cada propiedad del constructor.
? A log line reads Order@1b6d3586. What is missing? | Un registro dice Order@1b6d3586. ¿Qué falta?
+ A useful toString in Order | Un toString útil en Order
- A bigger screen | Una pantalla más grande
- A faster logger | Un registrador más rápido
= The default toString shows only the class name and a hash code. | El toString por defecto solo muestra el nombre de la clase y un código.

# Variables
A variable gives a name to a value. Kotlin uses val for a name that never changes and var for one that can. | Una variable da nombre a un valor. Kotlin usa val para un nombre fijo y var para uno que cambia.
Clear names are the cheapest documentation a service has. | Los nombres claros son la documentación más barata de un servicio.
>kt
val price = 250
var quantity = 1
quantity += 2
println(price * quantity) // 750
<
! Reusing one variable for two meanings. The next reader will trust the wrong one. | Reutilizar una variable con dos significados. Quien lea después confiará en el equivocado.
? Which declaration fits a value read once from the settings? | ¿Qué declaración conviene a un valor leído una vez de la configuración?
+ val
- var
- Either, there is no difference | Cualquiera, no hay diferencia
= val states that nobody will assign it again, and the compiler enforces it. | val afirma que nadie lo reasignará, y el compilador lo exige.

# val vs var
val forbids a new assignment. It does not freeze the object it points to. | val prohíbe reasignar. No congela el objeto al que apunta.
Start with val. Each var is one more thing to track while you debug. | Empieza con val. Cada var es una cosa más que vigilar al depurar.
>kt
val names = mutableListOf("Ana")
names.add("Leo")
println(names) // [Ana, Leo]
<
! Believing val makes a list immutable. Use a read-only List type for that promise. | Creer que val vuelve inmutable una lista. Para esa promesa usa el tipo List de solo lectura.
? val cart = mutableListOf<Int>(). Which line does not compile? | val cart = mutableListOf<Int>(). ¿Qué línea no compila?
+ cart = mutableListOf(1)
- cart.add(1)
- cart.clear()
= Only the reassignment breaks val. Changing the contents is allowed. | Solo la reasignación rompe val. Cambiar el contenido está permitido.

# Type Inference
The compiler works out the type from the value, so val n = 3 is an Int. The type is still fixed. | El compilador deduce el tipo a partir del valor, así que val n = 3 es Int. El tipo sigue siendo fijo.
Write the type on public functions, so callers do not depend on a detail of the body. | Escribe el tipo en funciones públicas para que nadie dependa de un detalle del cuerpo.
>kt
val n = 3
val half = n / 2.0
println(half) // 1.5
<
! Thinking the variable is dynamic. Assigning text to an inferred Int does not compile. | Pensar que la variable es dinámica. Asignar texto a un Int deducido no compila.
? var count = 0; count = "zero". What happens? | var count = 0; count = "zero". ¿Qué ocurre?
+ A compile error | Un error de compilación
- count becomes a String | count pasa a ser String
- count becomes null | count pasa a ser null
= The type was fixed as Int on the first line. | El tipo quedó fijado como Int en la primera línea.

# Data Types in Kotlin
Every value has a type: Int, Long, Double, Boolean, Char, String and your own classes. All of them have methods. | Todo valor tiene un tipo: Int, Long, Double, Boolean, Char, String y tus propias clases. Todos tienen métodos.
The type decides what fits. Money needs Long cents or BigDecimal, never Double. | El tipo decide qué cabe. El dinero necesita Long en centavos o BigDecimal, nunca Double.
>kt
val cents: Long = 1_999
val total = cents * 3
println(total) // 5997
println(0.1 + 0.2 == 0.3) // false
<
! Storing money in Double. Small rounding errors add up in reports. | Guardar dinero en Double. Los pequeños errores de redondeo se acumulan en los informes.
? Which type suits an account balance? | ¿Qué tipo conviene a un saldo?
+ Long, counting cents | Long, contando centavos
- Double
- String
= Whole cents are exact. Double cannot represent 0.10 exactly. | Los centavos enteros son exactos. Double no puede representar 0,10 exactamente.

# Integers
Int has 32 bits, about ±2.1 billion. Long has 64. Passing the limit wraps around without an error. | Int tiene 32 bits, unos ±2100 millones. Long tiene 64. Al pasar el límite da la vuelta sin error.
Row identifiers and millisecond times outgrow Int. Use Long. | Los identificadores y los tiempos en milisegundos superan Int. Usa Long.
>kt
val max = Int.MAX_VALUE
println(max + 1) // -2147483648
println(max + 1L) // 2147483648
<
! Multiplying two Ints and storing the result in a Long. The overflow has already happened. | Multiplicar dos Int y guardar el resultado en un Long. El desborde ya ocurrió.
? How do you make an addition fail loudly on overflow? | ¿Cómo haces que una suma falle al desbordarse?
+ Math.addExact(a, b)
- a + b
- (a + b).toLong()
= addExact throws an exception. Converting afterwards keeps the wrong number. | addExact lanza una excepción. Convertir después conserva el número equivocado.

# Unsigned Integers
UInt and ULong hold only values from zero up, so the same bits reach twice as far. Write them with a u: 5u. | UInt y ULong guardan solo valores desde cero, y con los mismos bits llegan al doble. Se escriben con u: 5u.
They fit binary protocols and hashes, where bits matter more than arithmetic. | Sirven para protocolos binarios y hashes, donde importan más los bits que la aritmética.
>kt
val top: UInt = UInt.MAX_VALUE
println(top) // 4294967295
println(3u - 5u) // 4294967294
<
! Using UInt to mean “never negative”. A subtraction below zero wraps to a huge number. | Usar UInt para decir «nunca negativo». Una resta bajo cero da un número enorme.
? A stock is UInt 2 and you subtract 3. What do you get? | Un inventario es UInt 2 y restas 3. ¿Qué obtienes?
+ A very large number | Un número muy grande
- -1
- An exception | Una excepción
= Unsigned arithmetic wraps. Validate with an ordinary Int instead. | La aritmética sin signo da la vuelta. Valida con un Int normal.

# Floats
Double has 64 bits and Float has 32. Both store approximations in binary. | Double tiene 64 bits y Float 32. Ambos guardan aproximaciones en binario.
Good for measurements and averages. Wrong for money or for keys. | Buenos para medidas y promedios. Malos para dinero o claves.
>kt
val sum = 0.1 + 0.2
println(sum) // 0.30000000000000004
println(Math.abs(sum - 0.3) < 1e-9) // true
<
! Comparing two results with ==. Compare the distance with a small tolerance. | Comparar dos resultados con ==. Compara la distancia con una tolerancia pequeña.
? How should you test that an average is 0.3? | ¿Cómo pruebas que un promedio es 0,3?
+ Check that the difference is tiny | Comprobar que la diferencia es mínima
- Use == 0.3 | Usar == 0.3
- Convert it to Int | Convertirlo a Int
= Rounding makes exact equality unreliable. | El redondeo hace poco fiable la igualdad exacta.

# Booleans
true or false. The operators for “and” and “or” stop as soon as the answer is known. | true o false. Los operadores «y» y «o» se detienen en cuanto se conoce la respuesta.
That short circuit lets you check something cheap before calling something slow. | Ese atajo permite revisar algo barato antes de llamar a algo lento.
>kt
fun slow(): Boolean { println("asked"); return true }
val open = false
println(open && slow()) // false
<
! Passing several booleans to a function. ship(true, false) tells the reader nothing. | Pasar varios booleanos a una función. ship(true, false) no le dice nada al lector.
? In a && b(), when is b() called? | En a && b(), ¿cuándo se llama a b()?
+ Only when a is true | Solo si a es true
- Always | Siempre
- Only when a is false | Solo si a es false
= If a is false the whole result is false, so b() is skipped. | Si a es false todo el resultado es false, y b() se omite.

# Characters
A Char is one 16-bit UTF-16 unit, written in single quotes. Some symbols, such as emoji, need two. | Un Char es una unidad UTF-16 de 16 bits, entre comillas simples. Algunos símbolos, como los emojis, necesitan dos.
It explains why a name with an emoji can be longer than it looks. | Explica por qué un nombre con emoji puede medir más de lo que parece.
>kt
val c = '7'
println(c.digitToInt() + 1) // 8
println("😀".length) // 2
<
! Cutting text at a fixed length. You can split a symbol in half. | Cortar texto a una longitud fija. Puedes partir un símbolo por la mitad.
? What does '7'.code return? | ¿Qué devuelve '7'.code?
+ 55, its position in the table | 55, su posición en la tabla
- 7
- "7"
= code is the UTF-16 number. digitToInt gives the digit. | code es el número UTF-16. digitToInt da el dígito.

# Strings
Text that never changes. Each operation returns a new string. Triple quotes keep line breaks. | Texto que nunca cambia. Cada operación devuelve un texto nuevo. Las comillas triples conservan los saltos.
Clean user input at the edge: trim it, then check it. | Limpia la entrada del usuario al recibirla: recorta y luego comprueba.
>kt
val raw = "  Ana@Shop.example "
val email = raw.trim().lowercase()
println(email) // ana@shop.example
println(raw.length) // 19
<
! Ignoring the result. raw.trim() alone changes nothing. | Ignorar el resultado. raw.trim() a solas no cambia nada.
? In Kotlin, a == b on two strings compares… | En Kotlin, a == b entre dos textos compara…
+ Their contents | Su contenido
- Their memory address | Su dirección de memoria
- Only their length | Solo su longitud
= == calls equals. Use === to compare identity. | == llama a equals. Usa === para comparar identidad.

# Arrays in Kotlin
A fixed number of slots, reached by index from 0. IntArray stores raw numbers without wrapping each one in an object. | Un número fijo de casillas, con índice desde 0. IntArray guarda números sin envolver cada uno en un objeto.
Prefer List in business code. Arrays suit numeric work and Java calls. | Prefiere List en código de negocio. Los arreglos sirven para cálculo y llamadas a Java.
>kt
val a = intArrayOf(3, 1, 2)
a.sort()
println(a.joinToString()) // 1, 2, 3
println(a.contentEquals(intArrayOf(1, 2, 3))) // true
<
! Comparing arrays with ==. It checks identity. Use contentEquals. | Comparar arreglos con ==. Revisa identidad. Usa contentEquals.
? What is the last valid index of an array of size 4? | ¿Cuál es el último índice válido de un arreglo de tamaño 4?
+ 3
- 4
- 5
= Indices start at 0, so the last one is size - 1. | Los índices empiezan en 0, así que el último es size - 1.

# Type Checks & Casts
is asks for the type of a value. Inside the branch the compiler already treats it as that type. | is pregunta por el tipo de un valor. Dentro de la rama el compilador ya lo trata como ese tipo.
Common when an event stream carries several kinds of message. | Común cuando un flujo de eventos trae varios tipos de mensaje.
>kt
fun size(x: Any) = if (x is String) x.length else 0
println(size("four")) // 4
println(size(12)) // 0
<
! Forcing with as. A wrong guess throws ClassCastException. | Forzar con as. Si te equivocas lanza ClassCastException.
? After if (x is String), how do you call length? | Tras if (x is String), ¿cómo llamas a length?
+ x.length
- (x as String).length is required | Es obligatorio (x as String).length
- String.length(x)
= A smart cast makes the explicit one unnecessary. | La conversión inteligente hace innecesaria la explícita.

# Safe Casts
as? tries the conversion and gives null when it does not fit. | as? intenta la conversión y da null si no encaja.
Use it for data you do not control, together with a clear answer for null. | Úsala con datos que no controlas, junto con una respuesta clara para null.
>kt
val value: Any = 42
val text = value as? String
println(text ?: "not text") // not text
<
! Turning every failure into null and going on. The real problem appears far away. | Convertir todo fallo en null y seguir. El problema real aparece lejos.
? What does ("5" as? Int) return? | ¿Qué devuelve ("5" as? Int)?
+ null
- 5
- A ClassCastException | Una ClassCastException
= A cast never converts text. toIntOrNull does. | Una conversión de tipo no traduce texto. toIntOrNull sí.

# What is Null Safety?
The type says whether a value may be missing. String always has a value and String? may be null. | El tipo dice si un valor puede faltar. String siempre tiene valor y String? puede ser null.
The compiler makes you decide what a missing address or price means before release. | El compilador te obliga a decidir qué significa una dirección o un precio ausente antes de publicar.
>kt
fun label(city: String?) = city ?: "unknown"
println(label(null)) // unknown
println(label("Cali")) // Cali
<
! Trusting data that comes from Java. Without annotations Kotlin cannot know if it is null. | Confiar en datos que vienen de Java. Sin anotaciones Kotlin no puede saber si son null.
? When does Kotlin find most missing null checks? | ¿Cuándo detecta Kotlin la mayoría de nulos sin revisar?
+ When compiling | Al compilar
- When a customer reports it | Cuando un cliente avisa
- Never | Nunca
= The nullable type forces a decision before the program runs. | El tipo anulable obliga a decidir antes de ejecutar.

# Nullable vs Non-nullable
Adding ? to a type accepts null. You then need a check before using its members. | Añadir ? a un tipo acepta null. Entonces necesitas una comprobación antes de usar sus miembros.
Keep nullable types at the edges. Inside the domain, ask for real values. | Deja los tipos anulables en los bordes. Dentro del dominio, exige valores reales.
>kt
val nick: String? = null
if (nick != null) println(nick.length) else println("no nick") // no nick
<
! Marking everything as nullable “just in case”. Each reader must then check everything. | Marcar todo como anulable «por si acaso». Cada lector debe revisar todo.
? Which parameter type suits a required email? | ¿Qué tipo conviene a un correo obligatorio?
+ String
- String?
- Any?
= String moves the check to the caller, where the value enters. | String lleva la comprobación a quien llama, donde entra el valor.

# Nullability Check Operators
?. calls only when there is a value. ?: gives a default. !! insists and throws when it is null. | ?. llama solo si hay valor. ?: da un valor por defecto. !! insiste y lanza un error si es null.
requireNotNull gives a clear message when a value must exist. | requireNotNull da un mensaje claro cuando un valor debe existir.
>kt
val city: String? = null
println(city?.uppercase()) // null
println(city?.length ?: 0) // 0
<
! Using !! to silence the compiler. You bring back the error the language was removing. | Usar !! para callar al compilador. Recuperas el error que el lenguaje eliminaba.
? What does user?.name ?: "guest" give when user is null? | ¿Qué da user?.name ?: "guest" si user es null?
+ "guest"
- null
- An exception | Una excepción
= The safe call gives null, and ?: replaces it. | La llamada segura da null y ?: lo reemplaza.

# Conditional Expressions
In Kotlin if and when return a value, so you can assign their result directly. | En Kotlin if y when devuelven un valor, así que puedes asignar su resultado directamente.
One val with a condition is easier to check than a var changed in three places. | Un val con una condición se revisa mejor que un var cambiado en tres sitios.
>kt
val total = 120
val shipping = if (total >= 100) 0 else 15
println(shipping) // 0
<
! Forgetting else. As an expression, every case must produce a value. | Olvidar else. Como expresión, cada caso debe producir un valor.
? Why does val x = if (ok) 1 not compile? | ¿Por qué val x = if (ok) 1 no compila?
+ There is no value when ok is false | No hay valor si ok es false
- if cannot be used with Int | if no se puede usar con Int
- val needs a semicolon | val necesita punto y coma
= An expression must always give a result. | Una expresión siempre debe dar un resultado.

# if as an expression
The last line of the chosen branch is the result. Kotlin has no ? : operator because if already does it. | La última línea de la rama elegida es el resultado. Kotlin no tiene el operador ? : porque if ya lo hace.
Return early from invalid cases to keep the main path flat. | Sal pronto de los casos inválidos para mantener plano el camino principal.
>kt
fun fee(amount: Int): Int {
    if (amount <= 0) return 0
    return if (amount > 1000) 10 else 25
}
println(fee(0)) // 0
println(fee(2000)) // 10
<
! Nesting four levels of if. Turn the invalid cases around and return. | Anidar cuatro niveles de if. Invierte los casos inválidos y retorna.
? val a = if (true) { 1; 2 } else 3. What is a? | val a = if (true) { 1; 2 } else 3. ¿Cuánto vale a?
+ 2
- 1
- 3
= A block gives the value of its last line. | Un bloque da el valor de su última línea.

# when
Compares a value with several cases and takes the first that matches. With a sealed type or an enum the compiler asks for every case. | Compara un valor con varios casos y toma el primero que encaja. Con un tipo sellado o un enum el compilador exige todos los casos.
Perfect for order states: add a state and the compiler shows every place to update. | Ideal para estados de pedido: añades un estado y el compilador señala cada lugar por actualizar.
>kt
fun grade(n: Int) = when {
    n >= 90 -> "A"
    n in 70..89 -> "B"
    else -> "C"
}
println(grade(90)) // A
println(grade(75)) // B
<
! Adding else to an enum “to be safe”. It hides the state you add later. | Añadir else a un enum «por seguridad». Oculta el estado que añadas después.
? In a when without an argument, two conditions are true. Which runs? | En un when sin argumento, dos condiciones son verdaderas. ¿Cuál se ejecuta?
+ The first one written | La primera escrita
- Both | Ambas
- The last one | La última
= when stops at the first match, so order matters. | when se detiene en la primera coincidencia; el orden importa.

# Loops in Kotlin
A loop repeats work: for walks through a collection or a range, while repeats while a condition holds. | Un bucle repite trabajo: for recorre una colección o un rango y while repite mientras se cumpla una condición.
Often map, filter or sum says the same with less room for error. | A menudo map, filter o sum dicen lo mismo con menos margen de error.
>kt
var total = 0
for (price in listOf(5, 10, 20)) total += price
println(total) // 35
<
! Calling a database inside a loop. One hundred items become one hundred queries. | Llamar a la base de datos dentro de un bucle. Cien elementos son cien consultas.
? You need one query for 100 ids. What should replace the loop? | Necesitas una consulta para 100 ids. ¿Qué reemplaza al bucle?
+ One query with all the ids | Una consulta con todos los ids
- A while loop | Un bucle while
- A longer timeout | Un tiempo de espera mayor
= The number of round trips costs more than the loop itself. | El número de viajes cuesta más que el propio bucle.

# for
for (x in source) walks through anything with an iterator. withIndex also gives the position. | for (x in source) recorre todo lo que tenga un iterador. withIndex da además la posición.
You rarely need an index. When you do, indices avoids off-by-one mistakes. | Rara vez necesitas un índice. Si lo necesitas, indices evita errores de uno.
>kt
for ((i, name) in listOf("Ana", "Leo").withIndex()) println("$i $name")
println((0 until 3).toList()) // [0, 1, 2]
<
! Using 0..list.size. The last turn reads outside the list. | Usar 0..list.size. La última vuelta lee fuera de la lista.
? Which range visits every index of a list of size 3? | ¿Qué rango visita cada índice de una lista de tamaño 3?
+ 0 until 3
- 0..3
- 1..3
= until leaves out the end, so it gives 0, 1 and 2. | until excluye el final y da 0, 1 y 2.

# while
Repeats while the condition is true. do-while runs the body once before checking. | Repite mientras la condición sea verdadera. do-while ejecuta el cuerpo una vez antes de comprobar.
Fits work of unknown length, such as reading pages until there are none. | Sirve para trabajo de longitud desconocida, como leer páginas hasta que no queden.
>kt
var left = 10
var trips = 0
while (left > 0) { left -= 4; trips++ }
println(trips) // 3
<
! A condition that never changes. Always bound retries by count or time. | Una condición que nunca cambia. Limita siempre los reintentos por cantidad o tiempo.
? How many times does do { } while (false) run its body? | ¿Cuántas veces ejecuta su cuerpo do { } while (false)?
+ Once | Una
- Never | Ninguna
- Forever | Infinitas
= do-while checks after the first run. | do-while comprueba después de la primera vuelta.

# break & continue
break leaves the loop. continue skips to the next turn. | break sale del bucle. continue salta a la vuelta siguiente.
They stop useless work as soon as the answer is known. | Evitan trabajo inútil en cuanto se conoce la respuesta.
>kt
var seen = 0
for (n in 1..10) {
    if (n % 2 == 0) continue
    if (n > 5) break
    seen += n
}
println(seen) // 9
<
! Several exits in a long loop. A function with return or first { } reads better. | Varias salidas en un bucle largo. Una función con return o first { } se lee mejor.
? You want the first unpaid invoice. Which is the clearest? | Quieres la primera factura sin pagar. ¿Qué es lo más claro?
+ invoices.firstOrNull { !it.paid }
- A loop with a flag and break | Un bucle con bandera y break
- Sorting all the invoices | Ordenar todas las facturas
= The name says the intention, and it stops at the first match. | El nombre dice la intención y se detiene en la primera coincidencia.

# Label Loops
A label such as outer@ names a loop, so break@outer can leave it from inside another. | Una etiqueta como outer@ nombra un bucle, y break@outer puede salir de él desde otro interior.
Useful when you search a grid. It is a sign that a function may be better. | Útil al buscar en una cuadrícula. Es señal de que quizá conviene una función.
>kt
var tries = 0
outer@ for (r in 1..3) for (c in 1..3) {
    tries++
    if (r * c == 4) break@outer
}
println(tries) // 5
<
! A plain break inside nested loops. It leaves only the inner one. | Un break simple en bucles anidados. Solo sale del interior.
? Which loop does an unlabelled break leave? | ¿De qué bucle sale un break sin etiqueta?
+ The nearest one | Del más cercano
- All of them | De todos
- The outermost one | Del más externo
= Only a label reaches an outer loop. | Solo una etiqueta alcanza un bucle externo.

# Ranges
1..5 includes both ends. 1..<5 and until leave out the end. in asks if a value belongs. | 1..5 incluye ambos extremos. 1..<5 y until excluyen el final. in pregunta si un valor pertenece.
Business limits read well: if (age in 18..65). | Los límites de negocio se leen bien: if (age in 18..65).
>kt
println(5 in 1..5) // true
println(5 in 1..<5) // false
println((5..1).toList()) // []
<
! Writing 5..1 to go backwards. That range is empty. Use downTo. | Escribir 5..1 para ir hacia atrás. Ese rango está vacío. Usa downTo.
? How many values does 0..10 contain? | ¿Cuántos valores contiene 0..10?
+ 11
- 10
- 9
= Both ends count. | Ambos extremos cuentan.

# Progressions
A range with a step and a direction: 0..10 step 5, or 3 downTo 1. | Un rango con paso y dirección: 0..10 step 5, o 3 downTo 1.
Handy to split work into batches by position. | Práctico para dividir trabajo en lotes por posición.
>kt
println((0..10 step 5).toList()) // [0, 5, 10]
println((3 downTo 1).toList()) // [3, 2, 1]
<
! A negative step. step must be positive, and downTo sets the direction. | Un paso negativo. step debe ser positivo y downTo marca la dirección.
? What is the last value of 1..10 step 4? | ¿Cuál es el último valor de 1..10 step 4?
+ 9
- 10
- 8
= It gives 1, 5 and 9. The next one would pass 10. | Da 1, 5 y 9. El siguiente pasaría de 10.

# Exceptions
An exception interrupts the normal path and climbs up the calls until something catches it. Kotlin does not force you to declare them. | Una excepción interrumpe el camino normal y sube por las llamadas hasta que algo la captura. Kotlin no obliga a declararlas.
Use them for the unexpected. For normal results, such as “card declined”, return a value. | Úsalas para lo inesperado. Para resultados normales, como «tarjeta rechazada», devuelve un valor.
>kt
val result = runCatching { "12x".toInt() }
println(result.isFailure) // true
println("12x".toIntOrNull()) // null
<
! Using exceptions as ordinary flow. The caller cannot see them in the type. | Usar excepciones como flujo normal. Quien llama no las ve en el tipo.
? A card is declined many times a day. How should the function report it? | Una tarjeta se rechaza muchas veces al día. ¿Cómo debe informarlo la función?
+ As one of its result values | Como uno de sus valores de resultado
- With System.exit | Con System.exit
- By returning null with no explanation | Devolviendo null sin explicación
= An expected outcome belongs in the return type, where callers must handle it. | Un resultado esperado va en el tipo de retorno, donde hay que tratarlo.

# Throwing Exceptions
throw stops the function with an error. require checks arguments and check verifies state. | throw detiene la función con un error. require revisa argumentos y check verifica el estado.
Fail at the entrance, with a message that includes the bad value. | Falla en la entrada, con un mensaje que incluya el valor incorrecto.
>kt
fun withdraw(amount: Int): Int {
    require(amount > 0) { "amount must be positive: $amount" }
    return amount
}
println(runCatching { withdraw(-5) }.exceptionOrNull()?.message) // amount must be positive: -5
<
! Throwing plain Exception. Callers cannot tell one failure from another. | Lanzar Exception a secas. Quien llama no distingue un fallo de otro.
? Which exception does require throw? | ¿Qué excepción lanza require?
+ IllegalArgumentException
- IllegalStateException
- NullPointerException
= require is about arguments. check throws IllegalStateException. | require trata de argumentos. check lanza IllegalStateException.

# Catching Exceptions
try runs the risky part, catch handles one type and finally always runs. In Kotlin try also returns a value. | try ejecuta lo arriesgado, catch trata un tipo y finally siempre corre. En Kotlin try también devuelve un valor.
Catch only where you can do something useful: retry, translate or answer. | Captura solo donde puedas hacer algo útil: reintentar, traducir o responder.
>kt
val port = try { "80a".toInt() } catch (e: NumberFormatException) { 8080 }
println(port) // 8080
<
! An empty catch. The error disappears and the data stays wrong. | Un catch vacío. El error desaparece y el dato queda mal.
? Where do you close a file so that it happens even after an error? | ¿Dónde cierras un archivo para que ocurra incluso tras un error?
+ In use { } or finally | En use { } o finally
- At the end of try | Al final de try
- In catch only | Solo en catch
= Both run on success and on failure. | Ambos corren con éxito y con fallo.

# return
Ends the function and gives back a value. Inside a lambda, return@label leaves only the lambda. | Termina la función y entrega un valor. Dentro de una lambda, return@etiqueta sale solo de la lambda.
Early returns for invalid input keep the rest readable. | Los retornos tempranos ante entradas inválidas mantienen legible el resto.
>kt
fun firstNegative(list: List<Int>): Int? {
    list.forEach { if (it < 0) return it }
    return null
}
println(firstNegative(listOf(4, -2, -9))) // -2
<
! Expecting return inside forEach to skip one element. It leaves the whole function. | Esperar que return dentro de forEach salte un elemento. Sale de toda la función.
? How do you skip one element inside forEach? | ¿Cómo saltas un elemento dentro de forEach?
+ return@forEach
- return
- break
= The label ends this call of the lambda and the next one goes on. | La etiqueta termina esta llamada de la lambda y sigue la siguiente.
