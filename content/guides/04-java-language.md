# Java
A typed, object-oriented language that compiles to bytecode for the JVM. New long-term versions keep old programs working. | Un lenguaje con tipos y orientado a objetos que se compila a bytecode de la JVM. Las versiones de largo soporte mantienen vivos los programas viejos.
Banks, shops and Android tools run on it. You will read Java even if you write Kotlin. | Bancos, tiendas y herramientas de Android corren sobre él. Leerás Java aunque escribas Kotlin.
>java
var names = List.of("Ana", "Leo");
for (var n : names) System.out.println("Hi " + n);
System.out.println(names.size()); // 2
<
! Learning from Java 6 material. Records, streams, switch expressions and virtual threads changed the style. | Aprender con material de Java 6. Records, streams, switch y los hilos virtuales cambiaron el estilo.
? Why do companies choose an LTS version? | ¿Por qué las empresas eligen una versión LTS?
+ It receives fixes for years | Recibe correcciones durante años
- It is the only free one | Es la única gratuita
- It has no bugs | No tiene errores
= Long support means fewer forced migrations. | El soporte largo significa menos migraciones forzadas.

# Java Basics
Variables, types, decisions, loops and methods: the pieces of every program. | Variables, tipos, decisiones, bucles y métodos: las piezas de todo programa.
You already know the ideas from Kotlin. Here you learn how Java writes them. | Ya conoces las ideas de Kotlin. Aquí aprendes cómo las escribe Java.
>java
int total = 0;
for (int price : new int[]{5, 10}) total += price;
System.out.println(total > 10 ? "large" : "small"); // large
<
! Forgetting that statements end with a semicolon and that parameters write the type first. | Olvidar que las sentencias terminan en punto y coma y que el tipo va antes del nombre.
? How do you write Kotlin’s val n = 3 in Java? | ¿Cómo escribes en Java el val n = 3 de Kotlin?
+ final int n = 3;
- val n = 3;
- int n == 3;
= final forbids reassignment. final var n = 3; also works. | final prohíbe reasignar. final var n = 3; también sirve.

# Basic Syntax
Code lives inside classes. Braces mark blocks, semicolons end statements and names distinguish capitals. | El código vive en clases. Las llaves marcan bloques, el punto y coma termina sentencias y los nombres distinguen mayúsculas.
The entry point is public static void main(String[] args). | El punto de entrada es public static void main(String[] args).
>java
int count = 3;          // type, name, value
String text = "items";  // classes start with a capital
System.out.println(count + " " + text); // 3 items
<
! if (x = 5). A single = assigns. Compare with ==. | if (x = 5). Un solo = asigna. Compara con ==.
? The public class Order must be in which file? | ¿En qué archivo debe estar la clase pública Order?
+ Order.java
- order.class
- Any name | Cualquier nombre
= The file and the public class share the exact name. | El archivo y la clase pública comparten el nombre exacto.

# Lifecycle of a Program
You write .java, javac creates .class bytecode, the JVM loads and checks it, and the JIT compiles hot parts to machine code. | Escribes .java, javac crea bytecode .class, la JVM lo carga y comprueba, y el JIT compila a código máquina lo más usado.
That is why a service is slower in its first minutes. | Por eso un servicio es más lento en sus primeros minutos.
>sh
javac Main.java   # creates Main.class
java Main         # starts the JVM
<
! Measuring speed right after the start. Let it warm up first. | Medir la velocidad recién arrancado. Déjalo calentar antes.
? Which part turns often-used bytecode into machine code? | ¿Qué parte convierte el bytecode frecuente en código máquina?
+ The JIT compiler | El compilador JIT
- javac
- The garbage collector | El recolector de basura
= It works while the program runs, using real measurements. | Trabaja mientras el programa corre, con mediciones reales.

# Data Types
Eight primitives hold the value itself: byte, short, int, long, float, double, char and boolean. Everything else is a reference to an object. | Ocho primitivos guardan el valor: byte, short, int, long, float, double, char y boolean. Lo demás es una referencia a un objeto.
A primitive cannot be null. Its wrapper Integer can. | Un primitivo no puede ser null. Su envoltorio Integer sí.
>java
Integer a = 1000, b = 1000;
System.out.println(a.equals(b)); // true
long big = 3_000_000_000L;
System.out.println(big); // 3000000000
<
! Comparing Integer with ==. It compares references outside a small cached range. | Comparar Integer con ==. Compara referencias fuera de un pequeño rango en caché.
? Integer x = null; int y = x; What happens? | Integer x = null; int y = x; ¿Qué ocurre?
+ NullPointerException
- y is 0 | y vale 0
- A compile error | Error de compilación
= Unboxing calls a method on null. | Al desempaquetar se llama a un método sobre null.

# Variables and Scopes
A variable lives inside the braces where it is declared. Fields live as long as their object. | Una variable vive dentro de las llaves donde se declara. Los campos viven lo que su objeto.
Declare each one close to its use. Short lives cause fewer mistakes. | Declara cada una cerca de su uso. Las vidas cortas causan menos errores.
>java
int total = 0;
for (int i = 0; i < 3; i++) { int square = i * i; total += square; }
System.out.println(total); // 5
<
! A field used as a temporary variable. Two requests on the same object mix their data. | Un campo usado como variable temporal. Dos peticiones sobre el mismo objeto mezclan sus datos.
? What is the value of an int local variable you never assigned? | ¿Cuánto vale una variable local int sin asignar?
+ None, it does not compile when read | Nada, no compila al leerla
- 0
- null
= Fields receive a default. Local variables do not. | Los campos reciben un valor por defecto. Las variables locales no.

# Type Casting
A small type converts to a larger one by itself. The other way needs a cast and can lose data. | Un tipo pequeño pasa a uno mayor por sí solo. Al revés hace falta un cast y puede perder datos.
For objects, a cast only changes how you look at the object. | En objetos, un cast solo cambia cómo miras el objeto.
>java
System.out.println((int) 9.99); // 9
System.out.println((int) 3_000_000_000L); // -1294967296
Object o = "text";
if (o instanceof String s) System.out.println(s.length()); // 4
<
! Cutting a long to int without a check. Math.toIntExact fails instead of lying. | Recortar un long a int sin comprobar. Math.toIntExact falla en lugar de mentir.
? What does (int) 9.99 give? | ¿Qué da (int) 9.99?
+ 9
- 10
- 9.99
= A cast cuts the decimals. Math.round rounds. | Un cast corta los decimales. Math.round redondea.

# Strings and Methods
String is immutable: trim, replace and toUpperCase return a new text. StringBuilder joins many pieces. | String es inmutable: trim, replace y toUpperCase devuelven un texto nuevo. StringBuilder une muchas piezas.
Compare contents with equals. | Compara el contenido con equals.
>java
String a = "hi", b = new String("hi");
System.out.println(a == b); // false
System.out.println(a.equals(b)); // true
System.out.println(String.join("-", "a", "b")); // a-b
<
! Building a long text with += in a loop. Each step copies everything. | Construir un texto largo con += en un bucle. Cada paso lo copia todo.
? After s.toUpperCase(); alone on a line, what is s? | Tras s.toUpperCase(); solo en una línea, ¿cuánto vale s?
+ The same as before | Lo mismo que antes
- In capitals | En mayúsculas
- null
= The new text was returned and nobody kept it. | El texto nuevo se devolvió y nadie lo guardó.

# Math Operations
Add, subtract, multiply, divide and take the remainder. Between integers, / drops the decimals. | Suma, resta, multiplicación, división y resto. Entre enteros, / descarta los decimales.
Percentages of money need a rounding rule. BigDecimal lets you state it. | Los porcentajes de dinero necesitan una regla de redondeo. BigDecimal permite indicarla.
>java
System.out.println(7 / 2); // 3
System.out.println(7 % 2); // 1
System.out.println(7 / 2.0); // 3.5
System.out.println(new BigDecimal("10.00").divide(new BigDecimal("3"), 2, RoundingMode.HALF_UP)); // 3.33
<
! new BigDecimal(0.1). The error of the double comes with it. Use text. | new BigDecimal(0.1). El error del double viene incluido. Usa texto.
? What does -7 % 3 give in Java? | ¿Qué da -7 % 3 en Java?
+ -1
- 2
- 1
= The result keeps the sign of the first number. Math.floorMod gives 2. | El resultado conserva el signo del primer número. Math.floorMod da 2.

# Conditionals
if, else and switch choose a path. The modern switch returns a value and does not fall through. | if, else y switch eligen un camino. El switch moderno devuelve un valor y no cae al caso siguiente.
Combine it with enums and sealed types so that no case is forgotten. | Combínalo con enums y tipos sellados para no olvidar ningún caso.
>java
int code = 404;
String text = switch (code / 100) {
    case 2 -> "ok";
    case 4 -> "client error";
    default -> "other";
};
System.out.println(text); // client error
<
! The old switch with : and no break. It runs the next case as well. | El switch viejo con : y sin break. Ejecuta también el caso siguiente.
? In case 4 -> "x", do you need break? | En case 4 -> "x", ¿hace falta break?
+ No
- Yes | Sí
- Only in the last case | Solo en el último
= The arrow form never falls through. | La forma con flecha nunca cae al siguiente.

# Loops
for with a counter, for-each over a collection, while and do-while. | for con contador, for-each sobre una colección, while y do-while.
Prefer for-each. It has no index to get wrong. | Prefiere for-each. No tiene índice que equivocar.
>java
int sum = 0;
for (int n : List.of(4, 5, 6)) { if (n == 5) continue; sum += n; }
System.out.println(sum); // 10
<
! i <= array.length. The last turn is out of bounds. | i <= array.length. La última vuelta sale de los límites.
? You must remove elements while you walk a list. What is safe? | Debes eliminar elementos mientras recorres una lista. ¿Qué es seguro?
+ list.removeIf(...)
- list.remove inside for-each | list.remove dentro de for-each
- Setting them to null | Ponerlos a null
= Changing the list inside for-each throws ConcurrentModificationException. | Cambiar la lista dentro de for-each lanza ConcurrentModificationException.

# Arrays
A fixed-size row of values of one type. The size is length, without parentheses. | Una fila de tamaño fijo con valores de un tipo. El tamaño es length, sin paréntesis.
You find them in main(String[] args), bytes and fast numeric code. | Los hallas en main(String[] args), bytes y código numérico rápido.
>java
int[] a = {3, 1, 2};
Arrays.sort(a);
System.out.println(Arrays.toString(a)); // [1, 2, 3]
System.out.println(a.length); // 3
<
! Printing an array directly. You see something like [I@1b6d3586. | Imprimir un arreglo directamente. Ves algo como [I@1b6d3586.
? What does new int[3] contain at first? | ¿Qué contiene new int[3] al principio?
+ Three zeros | Tres ceros
- Three nulls | Tres null
- Nothing, its size is 0 | Nada, su tamaño es 0
= Numeric slots start at 0. Object slots start at null. | Las casillas numéricas empiezan en 0. Las de objetos, en null.

# Pass by Value / Pass by Reference
Java always passes a copy. For objects, what is copied is the reference, so both point to the same object. | Java siempre pasa una copia. En objetos se copia la referencia, así que ambos apuntan al mismo objeto.
A method can change your list, but it cannot replace your variable. | Un método puede cambiar tu lista, pero no reemplazar tu variable.
>java
class T { static void change(List<Integer> l, int n) { l.add(9); l = new ArrayList<>(); n = 0; } }
var list = new ArrayList<>(List.of(1)); int n = 5;
T.change(list, n);
System.out.println(list + " " + n); // [1, 9] 5
<
! Changing an argument silently. The caller does not expect it. | Cambiar un argumento en silencio. Quien llama no lo espera.
? A method does param = new User(). What does the caller see? | Un método hace param = new User(). ¿Qué ve quien llama?
+ Its old object | Su objeto de antes
- The new object | El objeto nuevo
- null
= Only the local copy of the reference changed. | Solo cambió la copia local de la referencia.

# Final Keyword
final on a variable forbids reassignment, on a method forbids overriding and on a class forbids inheritance. | final en una variable prohíbe reasignar, en un método prohíbe sobrescribir y en una clase prohíbe heredar.
Final fields make an object safe to share between threads once it is built. | Los campos final hacen seguro compartir un objeto entre hilos una vez construido.
>java
final List<String> l = new ArrayList<>();
l.add("ok");
System.out.println(l); // [ok]
<
! Believing that a final list cannot change. Only the variable is fixed. | Creer que una lista final no puede cambiar. Solo la variable es fija.
? Which one gives a list nobody can modify? | ¿Cuál da una lista que nadie puede modificar?
+ List.copyOf(list)
- final List
- new ArrayList<>(list)
= copyOf creates an unmodifiable copy. | copyOf crea una copia no modificable.

# Record
A class for data in one line. It writes the constructor, accessors, equals, hashCode and toString. | Una clase para datos en una línea. Escribe el constructor, accesores, equals, hashCode y toString.
Use it for requests, responses and map keys. | Úsalo para peticiones, respuestas y claves de mapas.
>java
record Money(long cents, String currency) {
    Money { if (cents < 0) throw new IllegalArgumentException("negative"); }
}
System.out.println(new Money(5, "EUR").equals(new Money(5, "EUR"))); // true
System.out.println(new Money(5, "EUR")); // Money[cents=5, currency=EUR]
<
! A record with a mutable list inside. Copy it with List.copyOf in the constructor. | Un record con una lista mutable dentro. Cópiala con List.copyOf en el constructor.
? How do you read the field cents of a record m? | ¿Cómo lees el campo cents de un record m?
+ m.cents()
- m.getCents()
- m.get("cents")
= The accessor has the name of the component. | El accesor lleva el nombre del componente.

# Optionals
Optional<T> says in the type that a result may be missing. map, filter and orElse work without null checks. | Optional<T> dice en el tipo que un resultado puede faltar. map, filter y orElse trabajan sin revisar null.
Return it from searches. Do not use it for fields or parameters. | Devuélvelo en búsquedas. No lo uses en campos ni parámetros.
>java
Optional<String> name = Optional.of("ana");
System.out.println(name.map(String::toUpperCase).orElse("none")); // ANA
System.out.println(Optional.<String>empty().orElse("none")); // none
<
! optional.get() without checking. It fails exactly like null, with another name. | optional.get() sin comprobar. Falla igual que null, con otro nombre.
? The default value is expensive to compute. Which one do you use? | El valor por defecto es costoso. ¿Cuál usas?
+ orElseGet(() -> compute())
- orElse(compute())
- get()
= The argument of orElse is computed always, even when it is not needed. | El argumento de orElse se calcula siempre, aunque no haga falta.

# Stream API
A chain of steps over data: filter, map, sorted and a final collect, sum or toList. It is lazy and used once. | Una cadena de pasos sobre datos: filter, map, sorted y un final collect, sum o toList. Es perezosa y de un solo uso.
Describes a report as a sentence instead of a loop with counters. | Describe un informe como una frase en vez de un bucle con contadores.
>java
var words = List.of("pen", "ink", "paper");
System.out.println(words.stream().filter(w -> w.length() == 3).map(String::toUpperCase).toList()); // [PEN, INK]
System.out.println(words.stream().collect(Collectors.groupingBy(String::length, Collectors.counting()))); // {3=2, 5=1}
<
! parallelStream by habit. It shares one pool with the whole program and is often slower. | parallelStream por costumbre. Comparte un pool con todo el programa y suele ser más lento.
? You call stream.map(...) and never a final operation. What runs? | Llamas a stream.map(...) sin operación final. ¿Qué se ejecuta?
+ Nothing | Nada
- Every element | Cada elemento
- The first element | El primer elemento
= Intermediate steps wait for a terminal operation. | Los pasos intermedios esperan una operación terminal.

# Basics of OOP
Objects join data with the rules that protect it. Four ideas: encapsulation, abstraction, inheritance and polymorphism. | Los objetos unen datos con las reglas que los protegen. Cuatro ideas: encapsulación, abstracción, herencia y polimorfismo.
Good objects let a team change the inside without touching the callers. | Buenos objetos permiten cambiar el interior sin tocar a quienes los usan.
>java
interface Shape { double area(); }
record Circle(double r) implements Shape { public double area() { return Math.PI * r * r; } }
record Square(double s) implements Shape { public double area() { return s * s; } }
System.out.println(new Square(3).area()); // 9.0
<
! Making classes for every noun. Start from behaviour that must be protected. | Crear clases por cada sustantivo. Empieza por el comportamiento que hay que proteger.
? What is polymorphism? | ¿Qué es el polimorfismo?
+ One call, a different behaviour for each type | Una llamada, distinto comportamiento según el tipo
- Several constructors | Varios constructores
- Copying objects | Copiar objetos
= area() works on any Shape, and each one answers in its own way. | area() funciona con cualquier Shape y cada una responde a su manera.

# Classes and Objects
A class is the design. new creates an object with its own copy of the fields. | Una clase es el diseño. new crea un objeto con su propia copia de los campos.
One Order class describes millions of orders. | Una clase Order describe millones de pedidos.
>java
class Counter { int n; void add() { n++; } }
var a = new Counter(); var b = new Counter();
a.add(); a.add();
System.out.println(a.n + " " + b.n); // 2 0
<
! Sharing one object with state between requests. | Compartir un objeto con estado entre peticiones.
? var c = a; c.add(); What changes? | var c = a; c.add(); ¿Qué cambia?
+ a too, it is the same object | También a, es el mismo objeto
- Only c | Solo c
- Nothing | Nada
= The assignment copies the reference, not the object. | La asignación copia la referencia, no el objeto.

# Attributes and Methods
Attributes, or fields, hold the state. Methods use and change it. | Los atributos, o campos, guardan el estado. Los métodos lo usan y lo cambian.
Keep fields private and offer methods with business names. | Mantén los campos privados y ofrece métodos con nombres del negocio.
>java
class Seat {
    private boolean taken;
    boolean reserve() { if (taken) return false; taken = true; return true; }
}
var s = new Seat();
System.out.println(s.reserve() + " " + s.reserve()); // true false
<
! setTaken(true) called from ten places. The rule “only once” lives nowhere. | setTaken(true) llamado desde diez sitios. La regla «solo una vez» no vive en ninguna parte.
? What does this mean inside a method? | ¿Qué significa this dentro de un método?
+ The object that received the call | El objeto que recibió la llamada
- The class file | El archivo de la clase
- The previous object | El objeto anterior
= It separates this.name, the field, from name, the parameter. | Distingue this.name, el campo, de name, el parámetro.

# Access Specifiers
private: the class. No word: the package. protected: also subclasses. public: everyone. | private: la clase. Sin palabra: el paquete. protected: además subclases. public: todos.
The narrower the access, the freer you are to change the code. | Cuanto más estrecho el acceso, más libre eres de cambiar el código.
>java
class Vault { private int code = 42; boolean open(int c) { return c == code; } }
System.out.println(new Vault().open(42)); // true
<
! public by habit. Each public method becomes a promise. | public por costumbre. Cada método público se vuelve una promesa.
? A class has no access word. Who can use it? | Una clase no lleva palabra de acceso. ¿Quién puede usarla?
+ Classes in the same package | Clases del mismo paquete
- Everyone | Todos
- Nobody | Nadie
= That is package-private, a useful default. | Es acceso de paquete, un buen valor por defecto.

# Encapsulation
Hide the data and expose operations that keep it valid. | Oculta los datos y expone operaciones que los mantengan válidos.
A wrong state cannot appear if no path leads to it. | Un estado incorrecto no aparece si ningún camino lleva a él.
>java
class Team {
    private final List<String> people = new ArrayList<>();
    void join(String p) { if (people.size() == 2) throw new IllegalStateException("full"); people.add(p); }
    List<String> people() { return List.copyOf(people); }
}
var t = new Team(); t.join("Ana");
System.out.println(t.people()); // [Ana]
<
! Returning the internal list. Anyone can add a third person. | Devolver la lista interna. Cualquiera puede añadir una tercera persona.
? Why does people() return a copy? | ¿Por qué people() devuelve una copia?
+ So that join stays the only way in | Para que join sea la única entrada
- To save memory | Para ahorrar memoria
- Because Java requires it | Porque Java lo exige
= Otherwise the limit could be skipped from outside. | Si no, el límite podría saltarse desde fuera.

# Abstraction
Showing what something does and hiding how. The user of an abstraction needs only its contract. | Mostrar qué hace algo y ocultar cómo. Quien usa una abstracción solo necesita su contrato.
Storage hides whether files go to disk or to the cloud. | Storage oculta si los archivos van al disco o a la nube.
>java
interface Storage { void save(String name, String text); }
class Memory implements Storage {
    final Map<String, String> m = new HashMap<>();
    public void save(String n, String t) { m.put(n, t); }
}
var mem = new Memory(); mem.save("a", "1");
System.out.println(mem.m); // {a=1}
<
! An abstraction that leaks: a method called uploadToS3 in the interface. | Una abstracción con fugas: un método uploadToS3 en la interfaz.
? What is a sign of a good abstraction? | ¿Qué indica una buena abstracción?
+ You can change the inside and callers do not notice | Cambias el interior y nadie lo nota
- It has many methods | Tiene muchos métodos
- Its name ends in Abstract | Su nombre termina en Abstract
= That freedom is its purpose. | Esa libertad es su propósito.

# Interfaces
A contract of methods. A class can implement several. default methods add behaviour without breaking old classes. | Un contrato de métodos. Una clase puede implementar varios. Los métodos default añaden comportamiento sin romper clases viejas.
Tests replace the real implementation with a simple one. | Las pruebas reemplazan la implementación real por una sencilla.
>java
interface Greeter { String name(); default String greet() { return "Hi " + name(); } }
Greeter g = () -> "Ana";
System.out.println(g.greet()); // Hi Ana
<
! An interface with twenty methods. Split it by who uses it. | Una interfaz con veinte métodos. Divídela según quién la usa.
? When can a lambda implement an interface? | ¿Cuándo puede una lambda implementar una interfaz?
+ When it has one abstract method | Cuando tiene un solo método abstracto
- Always | Siempre
- When it is empty | Cuando está vacía
= The lambda is the body of that single method. | La lambda es el cuerpo de ese único método.

# Inheritance
extends takes over fields and methods from one parent class. | extends hereda campos y métodos de una clase padre.
Use it when the child really is a kind of the parent. Otherwise hold the other object as a field. | Úsala si la hija realmente es un tipo del padre. Si no, guarda el otro objeto en un campo.
>java
class Animal { String sound() { return "..."; } }
class Cat extends Animal { @Override String sound() { return "meow"; } }
Animal a = new Cat();
System.out.println(a.sound()); // meow
<
! class Order extends ArrayList. An order has lines. It is not a list. | class Order extends ArrayList. Un pedido tiene líneas. No es una lista.
? Which is the better model for “a car has an engine”? | ¿Cuál es mejor modelo para «un coche tiene un motor»?
+ A field of type Engine | Un campo de tipo Engine
- Car extends Engine
- Engine extends Car
= “Has a” is composition. “Is a” may be inheritance. | «Tiene un» es composición. «Es un» puede ser herencia.

# Method Overloading / Overriding
Overloading: same name with other parameters, chosen when compiling. Overriding: a subclass replaces a method, chosen when running. | Sobrecarga: mismo nombre con otros parámetros, elegido al compilar. Sobrescritura: una subclase reemplaza un método, elegido al ejecutar.
Always write @Override. The compiler then finds typing mistakes. | Escribe siempre @Override. Así el compilador halla errores de escritura.
>java
class P { String f(Object o) { return "object"; } String f(String s) { return "text"; } }
Object o = "hello";
System.out.println(new P().f(o)); // object
System.out.println(new P().f("hello")); // text
<
! equals(Order o) instead of equals(Object o). It overloads and collections ignore it. | equals(Order o) en vez de equals(Object o). Sobrecarga y las colecciones lo ignoran.
? Why does f(o) print object? | ¿Por qué f(o) imprime object?
+ The overload is chosen from the declared type | La sobrecarga se elige por el tipo declarado
- The text is empty | El texto está vacío
- It is random | Es aleatorio
= o is declared as Object, and the compiler decides. | o está declarado como Object y decide el compilador.

# Static vs Dynamic Binding
Static binding is resolved when compiling: static, private and overloaded methods. Dynamic binding looks at the real object while running. | El enlace estático se resuelve al compilar: métodos static, private y sobrecargas. El dinámico mira el objeto real al ejecutar.
Dynamic binding is what lets a test replace a dependency. | El enlace dinámico permite que una prueba reemplace una dependencia.
>java
class A { static String s() { return "A"; } String d() { return "A"; } }
class B extends A { static String s() { return "B"; } @Override String d() { return "B"; } }
A x = new B();
System.out.println(x.d() + A.s()); // BA
<
! Trying to replace a static method in a test. Make it an ordinary method of a dependency. | Intentar reemplazar un método static en una prueba. Hazlo un método normal de una dependencia.
? A a = new B(); a.d() runs which version? | A a = new B(); ¿qué versión ejecuta a.d()?
+ That of B | La de B
- That of A | La de A
- Both | Ambas
= The real object decides for overridden methods. | El objeto real decide en los métodos sobrescritos.

# Static Keyword
static belongs to the class and not to an object. One value is shared by all. | static pertenece a la clase y no a un objeto. Un valor compartido por todos.
Good for constants and pure functions. Risky for data that changes. | Bueno para constantes y funciones puras. Peligroso para datos que cambian.
>java
class Tax { static final int RATE = 19; static int of(int n) { return n * RATE / 100; } }
System.out.println(Tax.of(200)); // 38
<
! A static list used as a cache. It grows until the memory ends. | Una lista static usada como caché. Crece hasta agotar la memoria.
? Can a static method use this? | ¿Puede un método static usar this?
+ No, there is no object | No, no hay objeto
- Yes | Sí
- Only in main | Solo en main
= It is called on the class, without an instance. | Se llama sobre la clase, sin instancia.

# Nested Classes
static nested classes are independent. Inner classes hold a hidden reference to the outer object. Local and anonymous ones live inside a method. | Las static anidadas son independientes. Las inner guardan una referencia oculta al objeto externo. Las locales y anónimas viven en un método.
A Builder is the classic static nested class. | Un Builder es la clase static anidada clásica.
>java
class Order { static class Line { int qty = 2; } }
System.out.println(new Order.Line().qty); // 2
Comparator<String> byLength = new Comparator<>() { public int compare(String a, String b) { return a.length() - b.length(); } };
System.out.println(byLength.compare("aaa", "a")); // 2
<
! An inner class without static that outlives its outer object. It keeps that memory busy. | Una clase interna sin static que vive más que su objeto externo. Retiene esa memoria.
? A nested class does not use the outer object. What do you write? | Una clase anidada no usa el objeto externo. ¿Qué escribes?
+ static class
- class
- final class
= static removes the hidden reference. | static elimina la referencia oculta.

# Enums
A closed list of constants that are real objects: they can have fields and methods. | Una lista cerrada de constantes que son objetos reales: pueden tener campos y métodos.
Express states and their allowed changes in one place. | Expresa estados y sus cambios permitidos en un solo lugar.
>java
enum State { NEW, PAID, SENT; boolean canShip() { return this == PAID; } }
System.out.println(State.PAID.canShip()); // true
System.out.println(Arrays.toString(State.values())); // [NEW, PAID, SENT]
<
! valueOf with text from outside. An unknown name throws an exception. | valueOf con texto externo. Un nombre desconocido lanza una excepción.
? How should you compare two enum values? | ¿Cómo se comparan dos valores de un enum?
+ With == | Con ==
- By their ordinal | Por su ordinal
- As lower-case text | Como texto en minúsculas
= Each constant exists only once, so == is safe and accepts null. | Cada constante existe una sola vez; == es seguro y admite null.

# Initializer Block
Code in braces inside a class. A static block runs once when the class loads. The other runs before each constructor. | Código entre llaves en una clase. El bloque static corre una vez al cargar la clase. El otro, antes de cada constructor.
You will read it in older code. A constructor or a field value is usually clearer. | Lo leerás en código antiguo. Un constructor o el valor de un campo suele ser más claro.
>java
class Order { static StringBuilder log = new StringBuilder(); { log.append("block "); } Order() { log.append("constructor"); } }
new Order();
System.out.println(Order.log); // block constructor
<
! A static block that can fail. The class becomes unusable: NoClassDefFoundError. | Un bloque static que puede fallar. La clase queda inutilizable: NoClassDefFoundError.
? You create three objects. How often does the static block run? | Creas tres objetos. ¿Cuántas veces corre el bloque static?
+ Once | Una
- Three times | Tres
- Never | Ninguna
= It belongs to the class, not to the objects. | Pertenece a la clase, no a los objetos.

# Object Lifecycle
new reserves memory and runs the constructor. When nothing can reach the object, the garbage collector may recover the memory. | new reserva memoria y ejecuta el constructor. Cuando nada alcanza el objeto, el recolector puede recuperar la memoria.
A memory leak in Java is an object you no longer need but can still reach. | Una fuga de memoria en Java es un objeto que ya no necesitas pero que aún se alcanza.
>java
class Conn implements AutoCloseable { public void close() { System.out.println("closed"); } }
try (var c = new Conn()) { System.out.println("in use"); } // in use
<
! Waiting for the collector to close files or connections. Use try with resources. | Esperar que el recolector cierre archivos o conexiones. Usa try con recursos.
? When exactly is an unreachable object removed? | ¿Cuándo se elimina exactamente un objeto inalcanzable?
+ At some moment the JVM chooses | En algún momento que elige la JVM
- At the closing brace | En la llave de cierre
- After one second | Tras un segundo
= You cannot rely on the moment, so close resources yourself. | No puedes confiar en el momento; cierra tú los recursos.

# Method Chaining
Each method returns an object, so the calls follow one another. Builders and streams use it. | Cada método devuelve un objeto y las llamadas se encadenan. Lo usan builders y streams.
Makes an object with many options readable. | Hace legible un objeto con muchas opciones.
>java
class Mail {
    String to = "", text = "";
    Mail to(String t) { to = t; return this; }
    Mail text(String t) { text = t; return this; }
}
System.out.println(new Mail().to("ana").text("hi").to); // ana
<
! One very long line. When it fails, the trace points to a line with ten calls. | Una línea muy larga. Cuando falla, la traza señala una línea con diez llamadas.
? What must each step return to allow the next call? | ¿Qué debe devolver cada paso para permitir el siguiente?
+ An object, often this | Un objeto, a menudo this
- void
- A boolean | Un booleano
= With void there is nothing to call next. | Con void no hay sobre qué llamar.

# Packages
Folders for classes, with a unique name such as com.shop.orders. They also define package-private access. | Carpetas para clases, con un nombre único como com.shop.orders. También definen el acceso de paquete.
Keep a feature together and hide its internal classes. | Mantén junta una funcionalidad y oculta sus clases internas.
>java
System.out.println(List.class.getPackageName()); // java.util
<
! Everything public because classes are spread over packages by layer. | Todo público porque las clases están repartidas por capas.
? Two classes named Date are needed in one file. What do you do? | Necesitas dos clases Date en un archivo. ¿Qué haces?
+ Write one with its full name | Escribir una con su nombre completo
- Rename java.util | Renombrar java.util
- It is impossible | Es imposible
= java.sql.Date and an imported java.util.Date can live together. | java.sql.Date y un java.util.Date importado pueden convivir.
