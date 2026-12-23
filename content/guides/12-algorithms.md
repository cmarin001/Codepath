# C and C++
Languages close to the machine. You ask for memory and give it back yourself; C++ adds classes and automatic cleanup. | Lenguajes cercanos a la máquina. Tú pides la memoria y la devuelves; C++ añade clases y limpieza automática.
Databases, browsers and language runtimes are written in them. You will read their errors even if you never write C. | Bases de datos, navegadores y entornos de lenguajes están escritos en ellos. Leerás sus errores aunque nunca escribas C.
! Using memory after giving it back. The program may work for months and then fail anywhere. | Usar memoria después de devolverla. El programa puede funcionar meses y luego fallar en cualquier parte.
? Who frees memory requested with malloc in C? | ¿Quién libera la memoria pedida con malloc en C?
+ The programmer, with free | El programador, con free
- A garbage collector | Un recolector de basura
- The operating system, line by line | El sistema operativo, línea a línea
= C has no garbage collector. The system only recovers everything when the process ends. | C no tiene recolector. El sistema solo recupera todo cuando termina el proceso.

# Data Structures
Ways to arrange data so that one question is cheap to answer: last in, by key, by order, by neighbour. | Formas de ordenar datos para que una pregunta salga barata: el último, por clave, por orden, por vecino.
Pick it by the operation you repeat most, not by the one you know best. | Elígela por la operación que más repites, no por la que mejor conoces.
>kt
val ids = (1..100_000).toList()
val set = ids.toHashSet()
println(ids.contains(100_000)) // true
println(set.contains(100_000)) // true
<
! Searching a list inside a loop. It works with ten rows and stops the server with a hundred thousand. | Buscar en una lista dentro de un bucle. Funciona con diez filas y para el servidor con cien mil.
? You check thousands of times whether an id exists. Which one fits? | Compruebas miles de veces si existe un id. ¿Cuál conviene?
+ A hash set | Un conjunto hash
- A linked list | Una lista enlazada
- A queue | Una cola
= The set jumps to the place where the id should be. | El conjunto salta al lugar donde debería estar el id.

# Linked List
Nodes that hold a value and a pointer to the next one. Adding at the front never moves the rest. | Nodos con un valor y un puntero al siguiente. Añadir al principio nunca mueve los demás.
In practice an array list is usually faster, because its elements sit together in memory. Caches and queues do use linked nodes. | En la práctica suele ganar una lista sobre arreglo, porque sus elementos están juntos en memoria. Cachés y colas sí usan nodos enlazados.
>kt
class Node(val value: Int, var next: Node? = null)
val head = Node(1, Node(2, Node(3)))
var n: Node? = head; var sum = 0
while (n != null) { sum += n.value; n = n.next }
println(sum) // 6
<
! Asking for element number 5,000. The list must walk there from the start. | Pedir el elemento 5.000. La lista debe caminar hasta allí desde el inicio.
? What is cheap in a linked list? | ¿Qué es barato en una lista enlazada?
+ Inserting beside a node you already hold | Insertar junto a un nodo que ya tienes
- Reading by position | Leer por posición
- Binary search | La búsqueda binaria
= Only two pointers change. | Solo cambian dos punteros.

# Hash Table
A key goes through a function that gives a slot number. You look in that slot instead of everywhere. | Una clave pasa por una función que da un número de casilla. Miras en esa casilla, no en todas.
Sessions, caches and joins rely on it. Two keys may share a slot, so equal keys must have equal hashes. | Sesiones, cachés y joins dependen de ella. Dos claves pueden compartir casilla, así que claves iguales deben tener hash igual.
>kt
data class Seat(val row: Char, val number: Int)
val sold = HashMap<Seat, String>()
sold[Seat('A', 7)] = "Ana"
println(sold[Seat('A', 7)]) // Ana
<
! Using a key that changes after it is stored. The table looks in the wrong slot and finds nothing. | Usar una clave que cambia tras guardarla. La tabla mira en otra casilla y no encuentra nada.
? What happens when two different keys get the same slot? | ¿Qué pasa si dos claves distintas caen en la misma casilla?
+ Both stay there and are told apart with equals | Ambas quedan ahí y se distinguen con equals
- The second replaces the first | La segunda reemplaza a la primera
- The table throws an error | La tabla lanza un error
= It is called a collision. It costs a few comparisons, not data. | Se llama colisión. Cuesta unas comparaciones, no datos.

# Asymptotic Notation
A way to say how cost grows, ignoring constants. O is an upper bound, Omega a lower bound and Theta both at once. | Una forma de decir cómo crece el coste sin contar constantes. O es cota superior, Omega cota inferior y Theta ambas a la vez.
Small o and small omega are strict versions: grows clearly slower, grows clearly faster. | La o pequeña y la omega pequeña son versiones estrictas: crece claramente más lento o más rápido.
! Reading O as “the exact time” or as “the worst case”. It is a limit on growth, and you choose the case. | Leer O como «el tiempo exacto» o «el peor caso». Es un límite del crecimiento, y tú eliges el caso.
? An algorithm always takes between 2n and 5n steps. What is it? | Un algoritmo siempre tarda entre 2n y 5n pasos. ¿Qué es?
+ Theta(n)
- Theta(n²)
- Theta(1)
= The same growth holds it from above and from below. | El mismo crecimiento lo limita por arriba y por abajo.

# Big O
How the work grows when the input grows. O(n) doubles with double data; O(n²) becomes four times bigger. | Cómo crece el trabajo cuando crece la entrada. O(n) se duplica con el doble de datos; O(n²) se hace cuatro veces mayor.
It warns you before production does. A query that is fine with 100 rows may be impossible with a million. | Te avisa antes que producción. Una consulta buena con 100 filas puede ser imposible con un millón.
>kt
fun pairs(n: Int): Int { var steps = 0; for (i in 0 until n) for (j in i + 1 until n) steps++; return steps }
println(pairs(10)) // 45
println(pairs(20)) // 190
<
! Comparing only Big O with small inputs. With 20 items the simple O(n²) loop may win. | Comparar solo Big O con entradas pequeñas. Con 20 elementos puede ganar el bucle simple O(n²).
? A loop over all users calls list.contains for each one. What is the cost? | Un bucle sobre todos los usuarios llama a list.contains en cada uno. ¿Cuál es el coste?
+ O(n²)
- O(n)
- O(log n)
= contains walks the list, and you do it n times. | contains recorre la lista, y lo haces n veces.

# Common Growth Rates
From best to worst: constant 1, logarithmic log n, linear n, polynomial n², exponential 2ⁿ, factorial n!. | De mejor a peor: constante 1, logarítmica log n, lineal n, polinómica n², exponencial 2ⁿ, factorial n!.
For a million rows, log n is about 20 steps and n² is a million million. | Con un millón de filas, log n son unos 20 pasos y n² es un billón (un millón de millones).
>txt
n        log n    n        n²          2ⁿ
10       3        10       100         1,024
1,000    10       1,000    1,000,000   more than the atoms we can see
<
! Accepting an exponential solution because it passed the test with ten items. | Aceptar una solución exponencial porque pasó la prueba con diez elementos.
? The input doubles and the work grows by one step. Which growth is it? | La entrada se duplica y el trabajo crece un paso. ¿Qué crecimiento es?
+ Logarithmic | Logarítmico
- Linear | Lineal
- Exponential | Exponencial
= Each step halves the problem, so double the data needs one more. | Cada paso divide el problema en dos, así que el doble de datos pide uno más.

# Common Algorithms
A small family solves most daily problems: search, sort, count with a map, two pointers, traverse a graph, remember results. | Una familia pequeña resuelve casi todo lo diario: buscar, ordenar, contar con un mapa, dos punteros, recorrer un grafo, recordar resultados.
You rarely write them from zero. You need to recognise them so you call the right library function. | Rara vez los escribes desde cero. Debes reconocerlos para llamar a la función correcta de la biblioteca.
! Writing your own sort for production. The library version is faster and already tested. | Escribir tu propia ordenación para producción. La de la biblioteca es más rápida y ya está probada.
? You need the word that appears most in a text. What do you reach for first? | Necesitas la palabra más repetida de un texto. ¿Qué usas primero?
+ A map from word to count | Un mapa de palabra a cantidad
- Compare every word with every other | Comparar cada palabra con todas
- A binary search | Una búsqueda binaria
= One pass counts everything. | Una sola pasada lo cuenta todo.

# Recursion and Tail Recursion
A function that calls itself on a smaller case until a base case stops it. In tail recursion that call is the very last action. | Una función que se llama con un caso menor hasta que un caso base la detiene. En la recursión de cola esa llamada es la última acción.
Folders, comments and organisation charts are natural fits. Kotlin turns a tailrec function into a loop, Java does not. | Carpetas, comentarios y organigramas encajan muy bien. Kotlin convierte una función tailrec en bucle; Java no.
>kt
fun sum(n: Int): Long = if (n == 0) 0 else n + sum(n - 1)
tailrec fun sumTo(n: Int, total: Long = 0): Long = if (n == 0) total else sumTo(n - 1, total + n)
println(sum(100)) // 5050
println(sumTo(1_000_000)) // 500000500000
<
! Forgetting that each normal call takes stack space. A deep input ends in StackOverflowError. | Olvidar que cada llamada normal ocupa pila. Una entrada profunda acaba en StackOverflowError.
? Why is n + sum(n - 1) not a tail call? | ¿Por qué n + sum(n - 1) no es una llamada de cola?
+ The addition is still pending after it returns | La suma queda pendiente al volver
- It has a base case | Tiene un caso base
- It returns a number | Devuelve un número
= The caller must stay in memory to add n. | Quien llama debe seguir en memoria para sumar n.

# Linear Search
Look at each element until you find it. It needs no preparation and works on any order. | Mirar cada elemento hasta encontrarlo. No necesita preparación y sirve con cualquier orden.
For a short list it is the right answer. A full table scan is the same idea inside a database. | Para una lista corta es la respuesta correcta. Un recorrido completo de tabla es la misma idea en una base de datos.
>kt
val names = listOf("Ana", "Luis", "Eva")
println(names.indexOfFirst { it.startsWith("E") }) // 2
<
! Building an index for a list you read once. Preparing it costs more than the search. | Crear un índice para una lista que lees una vez. Prepararlo cuesta más que buscar.
? How many elements does it read when the value is missing? | ¿Cuántos elementos lee si el valor no está?
+ All of them | Todos
- Half | La mitad
- One | Uno
= Only at the end can you say it is not there. | Solo al final puedes decir que no está.

# Binary Search
In sorted data, look at the middle and throw away the half that cannot contain the value. Repeat. | En datos ordenados, mira el centro y descarta la mitad que no puede contener el valor. Repite.
A million items need about 20 looks. You also use it to find the commit that broke a test. | Un millón de elementos pide unas 20 miradas. También sirve para hallar el commit que rompió una prueba.
>kt
val prices = listOf(5, 9, 12, 20, 31)
println(prices.binarySearch(20)) // 3
println(prices.binarySearch(10)) // -3
<
! Using it on unsorted data. It answers “missing” for values that are there. | Usarla con datos sin ordenar. Responde «no está» para valores que sí están.
? What must be true before you use it? | ¿Qué debe cumplirse antes de usarla?
+ The data is sorted by the value you search | Los datos están ordenados por lo que buscas
- There are no repeated values | No hay valores repetidos
- The size is a power of two | El tamaño es potencia de dos
= Throwing half away is only safe when order tells you which half. | Descartar la mitad solo es seguro si el orden te dice cuál.

# Bubble, Selection and Insertion Sort
Three simple sorts. Bubble swaps neighbours, selection moves the smallest forward, insertion places each item among those already sorted. | Tres ordenaciones simples. Burbuja intercambia vecinos, selección adelanta el menor, inserción coloca cada elemento entre los ya ordenados.
All need about n² steps. Insertion is still used inside real libraries for short or nearly sorted pieces. | Todas piden cerca de n² pasos. Inserción aún se usa en bibliotecas reales para trozos cortos o casi ordenados.
>kt
val a = intArrayOf(4, 1, 3)
for (i in 1 until a.size) { val x = a[i]; var j = i - 1; while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; j-- }; a[j + 1] = x }
println(a.toList()) // [1, 3, 4]
<
! Choosing bubble sort for real data because it is easy to remember. | Elegir burbuja para datos reales porque es fácil de recordar.
? Which one is fast when the list is almost in order? | ¿Cuál es rápida si la lista está casi en orden?
+ Insertion | Inserción
- Selection | Selección
- None | Ninguna
= Each item moves only a little. Selection always searches the whole rest. | Cada elemento se mueve poco. Selección siempre busca en todo el resto.

# Merge Sort
Split the list in two, sort each half and merge them by taking the smaller front item. | Dividir la lista en dos, ordenar cada mitad y mezclarlas tomando el menor de los primeros.
Always n log n, and it keeps equal items in their order. Databases merge sorted files this way when data does not fit in memory. | Siempre n log n, y conserva el orden de los iguales. Las bases de datos mezclan así archivos ordenados que no caben en memoria.
>kt
fun merge(a: List<Int>, b: List<Int>): List<Int> { var i = 0; var j = 0
  return List(a.size + b.size) { if (j == b.size || i < a.size && a[i] <= b[j]) a[i++] else b[j++] } }
fun sort(x: List<Int>): List<Int> = if (x.size < 2) x else merge(sort(x.take(x.size / 2)), sort(x.drop(x.size / 2)))
println(sort(listOf(5, 2, 9, 1))) // [1, 2, 5, 9]
<
! Forgetting that it needs extra space as large as the data. | Olvidar que necesita espacio extra tan grande como los datos.
? What does “stable” mean in a sort? | ¿Qué significa «estable» en una ordenación?
+ Equal items keep their original order | Los iguales conservan su orden original
- It always takes the same time | Siempre tarda lo mismo
- It never fails | Nunca falla
= That lets you sort by name and then by city. | Eso permite ordenar por nombre y después por ciudad.

# Quick Sort
Choose a pivot, put smaller items before it and larger ones after it, then do the same on each side. | Elegir un pivote, poner los menores antes y los mayores después, y repetir en cada lado.
Very fast on average and sorts in place. Bad pivots make it n², so libraries choose them with care. | Muy rápida en promedio y ordena en el sitio. Con malos pivotes llega a n², por eso las bibliotecas los eligen con cuidado.
! Always taking the first item as pivot. A list that is already sorted becomes the worst case. | Tomar siempre el primero como pivote. Una lista ya ordenada pasa a ser el peor caso.
? What makes quick sort slow? | ¿Qué vuelve lenta a quick sort?
+ Pivots that leave almost everything on one side | Pivotes que dejan casi todo en un lado
- Repeated halves | Mitades repetidas
- Using little memory | Usar poca memoria
= Then each step removes one item instead of half. | Entonces cada paso quita un elemento y no la mitad.

# Heap Sort
Build a heap, take the largest item, put it at the end and repair the heap. Repeat until it is empty. | Construir un montículo, sacar el mayor, ponerlo al final y reparar. Repetir hasta vaciarlo.
Always n log n with almost no extra memory. Some libraries switch to it when quick sort goes badly. | Siempre n log n casi sin memoria extra. Algunas bibliotecas cambian a ella cuando quick sort va mal.
>kt
val q = java.util.PriorityQueue(listOf(7, 3, 9))
println(List(3) { q.poll() }) // [3, 7, 9]
<
! Expecting equal items to keep their order. Heap sort is not stable. | Esperar que los iguales conserven su orden. Heap sort no es estable.
? What is its advantage over merge sort? | ¿Qué ventaja tiene sobre merge sort?
+ It needs almost no extra memory | Casi no necesita memoria extra
- It is stable | Es estable
- It is linear | Es lineal
= It works inside the same array. | Trabaja dentro del mismo arreglo.

# Tree
Nodes with one parent and any number of children, starting at a root. There are no cycles. | Nodos con un padre y cualquier número de hijos, empezando en una raíz. No hay ciclos.
Folders, categories, HTML and query plans are trees. | Las carpetas, las categorías, el HTML y los planes de consulta son árboles.
>kt
class Dir(val size: Int, val inside: List<Dir> = emptyList())
fun total(d: Dir): Int = d.size + d.inside.sumOf { total(it) }
println(total(Dir(1, listOf(Dir(4), Dir(2, listOf(Dir(3))))))) // 10
<
! Loading a category tree from SQL with one query per node. Use a recursive query. | Cargar un árbol de categorías con una consulta por nodo. Usa una consulta recursiva.
? Which structure is not a tree? | ¿Qué estructura no es un árbol?
+ Friends in a social network | Los amigos de una red social
- Folders on a disk | Las carpetas de un disco
- The tags of an HTML page | Las etiquetas de una página HTML
= Friendships form cycles and have no root. | Las amistades forman ciclos y no tienen raíz.

# Binary Tree
A tree where each node has at most two children. Full: every node has zero or two. Complete: every level is filled, the last from the left. | Un árbol donde cada nodo tiene como máximo dos hijos. Lleno: cero o dos en cada nodo. Completo: niveles llenos, el último desde la izquierda.
A complete tree fits in an array with no pointers, which is how heaps are stored. | Un árbol completo cabe en un arreglo sin punteros; así se guardan los montículos.
>txt
index      0
         1   2
        3 4 5
children of i:  2i+1  and  2i+2
<
! Thinking “binary” means sorted. A binary tree has no order unless a rule adds it. | Creer que «binario» significa ordenado. Un árbol binario no tiene orden si una regla no lo añade.
? In an array, where is the left child of position 2? | En un arreglo, ¿dónde está el hijo izquierdo de la posición 2?
+ 5
- 4
- 3
= 2 times 2 plus 1. | 2 por 2 más 1.

# Tree Traversal
Orders for visiting nodes. Pre-order: node first. In-order: left, node, right. Post-order: children first. | Órdenes para visitar nodos. Preorden: primero el nodo. Inorden: izquierda, nodo, derecha. Postorden: primero los hijos.
Copy a folder in pre-order, delete it in post-order, and read a search tree sorted in in-order. | Copia una carpeta en preorden, bórrala en postorden y lee ordenado un árbol de búsqueda en inorden.
>kt
class N(val v: Int, val l: N? = null, val r: N? = null)
fun inOrder(n: N?): List<Int> = if (n == null) emptyList() else inOrder(n.l) + n.v + inOrder(n.r)
println(inOrder(N(5, N(2), N(8, N(6))))) // [2, 5, 6, 8]
<
! Deleting a parent before its children. The children can no longer be reached. | Borrar un padre antes que sus hijos. Ya no se puede llegar a los hijos.
? You compute the size of every folder. Which order do you need? | Calculas el tamaño de cada carpeta. ¿Qué orden necesitas?
+ Post-order | Postorden
- Pre-order | Preorden
- Any order | Cualquiera
= A folder needs the totals of its children first. | Una carpeta necesita antes los totales de sus hijos.

# Binary Search Tree
A binary tree with a rule: smaller values go left, larger go right. Each step discards one side. | Un árbol binario con una regla: los menores a la izquierda y los mayores a la derecha. Cada paso descarta un lado.
It keeps data sorted while it changes, so it answers “the next one after x”. A hash table cannot. | Mantiene los datos ordenados mientras cambian y responde «el siguiente después de x». Una tabla hash no puede.
>kt
val slots = java.util.TreeSet(listOf(900, 1030, 1200))
println(slots.ceiling(1000)) // 1030
<
! Inserting values that are already sorted into a plain one. It becomes a linked list. | Insertar valores ya ordenados en uno simple. Se convierte en una lista enlazada.
? You want all orders between two dates. Which structure helps? | Quieres los pedidos entre dos fechas. ¿Qué estructura ayuda?
+ A search tree | Un árbol de búsqueda
- A hash table | Una tabla hash
- A stack | Una pila
= Order makes ranges possible. | El orden hace posibles los rangos.

# Balanced Trees
A tree is balanced when no side is much deeper than the other. Then its height stays near log n. | Un árbol está equilibrado si ningún lado es mucho más profundo que el otro. Así su altura queda cerca de log n.
Unbalanced trees lose their speed. AVL, red-black and B-trees repair themselves after each change. | Los árboles desequilibrados pierden su velocidad. AVL, rojinegros y B se reparan tras cada cambio.
! Measuring a tree by its number of nodes. Its height decides the cost of a search. | Medir un árbol por su número de nodos. La altura decide el coste de una búsqueda.
? A tree holds 1,000 nodes in a single line. How many steps can a search take? | Un árbol guarda 1.000 nodos en una sola línea. ¿Cuántos pasos puede tardar una búsqueda?
+ 1,000 | 1.000
- 10
- 1
= Without balance it behaves like a list. | Sin equilibrio se comporta como una lista.

# AVL Trees
A search tree where the heights of the two sides of any node differ by at most one. Rotations restore it after a change. | Un árbol de búsqueda donde las alturas de los dos lados de un nodo difieren como máximo en uno. Las rotaciones lo restauran.
Slightly faster to read than a red-black tree, slightly slower to write. | Algo más rápido al leer que un rojinegro y algo más lento al escribir.
>txt
insert 1, 2, 3        rotate left
1                         2
 \                       / \
  2            ->       1   3
   \
    3
<
! Learning rotations by heart before understanding that they keep the left-to-right order. | Memorizar rotaciones sin entender que conservan el orden de izquierda a derecha.
? What does a rotation never change? | ¿Qué no cambia nunca una rotación?
+ The sorted order of the values | El orden de los valores
- The root | La raíz
- The height | La altura
= It only changes who hangs from whom. | Solo cambia quién cuelga de quién.

# Red / Black Trees
A search tree that colours nodes red or black and follows a few rules, so no path is more than twice as long as another. | Un árbol de búsqueda que colorea nodos de rojo o negro y sigue unas reglas: ningún camino mide más del doble que otro.
It needs fewer repairs than AVL. Java uses it in TreeMap and in crowded HashMap slots. | Necesita menos reparaciones que AVL. Java lo usa en TreeMap y en las casillas llenas de HashMap.
>java
var stock = new TreeMap<String,Integer>(Map.of("pear", 3, "apple", 5, "fig", 1));
System.out.println(stock.firstKey()); // apple
System.out.println(stock.headMap("grape")); // {apple=5, fig=1}
<
! Using TreeMap when you never need order. HashMap is simpler and faster. | Usar TreeMap cuando nunca necesitas orden. HashMap es más simple y rápido.
? Why do libraries prefer it to AVL? | ¿Por qué las bibliotecas lo prefieren a AVL?
+ Fewer rotations when writing | Menos rotaciones al escribir
- It is perfectly balanced | Está perfectamente equilibrado
- It uses no colours | No usa colores
= It accepts a little imbalance in exchange for cheaper changes. | Acepta algo de desequilibrio a cambio de cambios más baratos.

# Multiway Trees (2-3, 2-3-4, K-ary)
Trees whose nodes have more than two children. A 2-3 node holds one or two keys; a 2-3-4 node, up to three; a K-ary node, up to K children. | Árboles cuyos nodos tienen más de dos hijos. Un nodo 2-3 guarda una o dos claves; un 2-3-4, hasta tres; uno K-ario, hasta K hijos.
More children per node means fewer levels. This idea leads to the B-tree of databases. | Más hijos por nodo significa menos niveles. Esta idea lleva al árbol B de las bases de datos.
! Thinking they grow downward. A full node splits and pushes a key up, so all leaves stay level. | Creer que crecen hacia abajo. Un nodo lleno se parte y sube una clave, así todas las hojas quedan al mismo nivel.
? A node keeps 100 children. How many levels reach a million items? | Un nodo guarda 100 hijos. ¿Cuántos niveles llegan a un millón?
+ 3
- 20
- 1,000 | 1.000
= 100 × 100 × 100 is a million. | 100 × 100 × 100 es un millón.

# B-Tree
A balanced tree with hundreds of keys per node. Each node fills one disk page, so a search reads very few pages. | Un árbol equilibrado con cientos de claves por nodo. Cada nodo ocupa una página de disco, así una búsqueda lee muy pocas.
It is the default index in PostgreSQL and MySQL. It serves equality, ranges and ORDER BY. | Es el índice por defecto en PostgreSQL y MySQL. Sirve para igualdad, rangos y ORDER BY.
>sql
CREATE INDEX orders_day ON orders (created_at);
SELECT * FROM orders WHERE created_at >= '2026-12-01' ORDER BY created_at LIMIT 20;
<
! Wrapping the column in a function, as in WHERE date(created_at) = …. The index cannot be used. | Envolver la columna en una función, como WHERE date(created_at) = …. El índice no se puede usar.
? Why not a binary tree on disk? | ¿Por qué no un árbol binario en disco?
+ It would need many more page reads | Pediría muchas más lecturas de página
- It cannot be sorted | No se puede ordenar
- It takes less space | Ocupa menos espacio
= Each level may cost a trip to the disk. | Cada nivel puede costar un viaje al disco.

# Heap
A complete tree where every parent is smaller than its children (or larger). The top is always the extreme value. | Un árbol completo donde cada padre es menor que sus hijos (o mayor). La cima es siempre el valor extremo.
Priority queues, schedulers and “the ten best” use it: adding and taking cost log n. | Colas de prioridad, planificadores y «los diez mejores» lo usan: añadir y sacar cuesta log n.
>kt
val jobs = java.util.PriorityQueue<Pair<Int, String>>(compareBy { it.first })
jobs += 5 to "report"; jobs += 1 to "payment"
println(jobs.poll().second) // payment
<
! Expecting the inside to be sorted. Only the top is guaranteed. | Esperar que el interior esté ordenado. Solo se garantiza la cima.
? What does a min-heap answer at once? | ¿Qué responde al instante un montículo mínimo?
+ The smallest item | El menor elemento
- The largest item | El mayor elemento
- Whether a value exists | Si existe un valor
= Every parent is smaller than its children, so the root wins. | Cada padre es menor que sus hijos, así que gana la raíz.

# Tries
A tree of letters. Words that start the same share the same path. | Un árbol de letras. Las palabras que empiezan igual comparten camino.
Autocomplete, spell checkers and IP routing tables use it. The cost depends on the length of the word, not on how many there are. | Autocompletado, correctores y tablas de rutas IP lo usan. El coste depende del largo de la palabra, no de cuántas hay.
>kt
class T(val next: MutableMap<Char, T> = HashMap(), var end: Boolean = false)
val root = T()
for (w in listOf("car", "cart", "dog")) { var t = root; for (c in w) t = t.next.getOrPut(c) { T() }; t.end = true }
println(root.next['c']!!.next['a']!!.next['r']!!.next.keys) // [t]
<
! Forgetting to mark where a word ends. Then “car” is lost inside “cart”. | Olvidar marcar dónde acaba una palabra. Entonces «car» se pierde dentro de «cart».
? What does it do better than a hash table? | ¿Qué hace mejor que una tabla hash?
+ Find every word with a given prefix | Hallar las palabras con un prefijo
- Use less memory always | Usar siempre menos memoria
- Sort numbers | Ordenar números
= The prefix leads to a branch that holds them all. | El prefijo lleva a una rama que las contiene todas.

# K-D Trees
A tree for points. Each level splits by a different axis: first left or right, then above or below. | Un árbol para puntos. Cada nivel divide por un eje distinto: primero izquierda o derecha, luego arriba o abajo.
It finds the nearest shop without measuring every one. Databases use relatives such as R-trees for maps. | Halla la tienda más cercana sin medirlas todas. Las bases de datos usan parientes como los árboles R para mapas.
! Using it with hundreds of dimensions, as in text embeddings. It ends up visiting almost everything. | Usarlo con cientos de dimensiones, como en embeddings de texto. Acaba visitando casi todo.
? What question is it good at? | ¿Para qué pregunta sirve?
+ Which point is closest to me? | ¿Qué punto está más cerca de mí?
- Which word starts with “ca”? | ¿Qué palabra empieza por «ca»?
- What is the total? | ¿Cuál es el total?
= Whole regions that are too far are skipped. | Se saltan regiones enteras demasiado lejanas.

# Skip Lists
A sorted linked list with express lanes. Upper lanes jump many nodes; you go down when you pass the target. | Una lista enlazada ordenada con carriles rápidos. Los superiores saltan muchos nodos; bajas al pasarte del objetivo.
Coin flips choose the height of each node, so it needs no rotations. Redis sorted sets use it. | Lanzar monedas decide la altura de cada nodo, así no necesita rotaciones. Los sorted sets de Redis la usan.
>txt
lane 2:  1 ----------- 9
lane 1:  1 ---- 5 ---- 9
lane 0:  1  3   5   7  9  12
<
! Believing its speed is guaranteed. It is only very likely. | Creer que su velocidad está garantizada. Solo es muy probable.
? Why is it popular for concurrent maps? | ¿Por qué gusta para mapas concurrentes?
+ A change touches only nearby nodes | Un cambio toca solo nodos cercanos
- It uses no memory | No usa memoria
- It needs no order | No necesita orden
= A tree rotation would lock a wider area. | Una rotación de árbol bloquearía más zona.

# Graph
Points (vertices) joined by lines (edges). In a directed graph the line has an arrow; in an undirected one it works both ways. | Puntos (vértices) unidos por líneas (aristas). En un grafo dirigido la línea tiene flecha; en uno no dirigido vale en ambos sentidos.
Service calls, package dependencies and “people you may know” are graphs. | Las llamadas entre servicios, las dependencias de paquetes y «personas que quizá conozcas» son grafos.
! Forgetting to mark visited points. A cycle makes the program run for ever. | Olvidar marcar los puntos visitados. Un ciclo hace que el programa no termine nunca.
? “Ana follows Luis” in a social network is… | «Ana sigue a Luis» en una red social es…
+ A directed edge | Una arista dirigida
- An undirected edge | Una arista no dirigida
- A tree | Un árbol
= Luis may not follow her back. | Luis puede no seguirla a ella.

# Adjacency Matrix and List
Two ways to store a graph. The matrix has a cell for every pair; the list keeps only the neighbours of each point. | Dos formas de guardar un grafo. La matriz tiene una celda por pareja; la lista guarda solo los vecinos de cada punto.
Most real graphs have few edges, so the list saves a lot of memory. The matrix answers “are these two joined?” at once. | Casi todo grafo real tiene pocas aristas, así que la lista ahorra mucha memoria. La matriz responde al instante «¿están unidos?».
>kt
val next = mapOf("web" to listOf("orders", "users"), "orders" to listOf("db"), "users" to listOf("db"))
println(next["orders"]) // [db]
println(next.values.sumOf { it.size }) // 4
<
! A matrix for a million users. It needs a million million cells, almost all empty. | Una matriz para un millón de usuarios. Pide un billón de celdas, casi todas vacías.
? 10,000 pages with about 5 links each. What do you store? | 10.000 páginas con unos 5 enlaces cada una. ¿Qué guardas?
+ Adjacency lists | Listas de adyacencia
- A matrix | Una matriz
- A sorted array | Un arreglo ordenado
= 50,000 entries instead of 100 million cells. | 50.000 entradas en lugar de 100 millones de celdas.

# Breadth First Search
Visit all neighbours first, then their neighbours, with a queue. It grows like a ring in water. | Visitar primero todos los vecinos y luego los de ellos, con una cola. Crece como un anillo en el agua.
It finds the path with the fewest steps when every step costs the same. | Halla el camino con menos pasos cuando todos cuestan lo mismo.
>kt
val g = mapOf('A' to "BC", 'B' to "D", 'C' to "D", 'D' to "E", 'E' to "")
val steps = linkedMapOf('A' to 0); val queue = ArrayDeque(listOf('A'))
while (queue.isNotEmpty()) { val p = queue.removeFirst(); for (n in g[p]!!) if (n !in steps) { steps[n] = steps[p]!! + 1; queue.addLast(n) } }
println(steps) // {A=0, B=1, C=1, D=2, E=3}
<
! Marking a point when you take it out instead of when you add it. It enters the queue many times. | Marcar un punto al sacarlo y no al añadirlo. Entra muchas veces en la cola.
? Which structure drives it? | ¿Qué estructura lo mueve?
+ A queue | Una cola
- A stack | Una pila
- A heap | Un montículo
= First discovered, first explored. | El primero descubierto es el primero explorado.

# Depth First Search
Follow one path to its end, step back and try the next. Recursion or a stack remembers the way. | Seguir un camino hasta el final, retroceder y probar otro. La recursión o una pila recuerda el camino.
It detects circular dependencies and gives an order in which to build modules. | Detecta dependencias circulares y da un orden para construir módulos.
>kt
val needs = mapOf("app" to listOf("api", "db"), "api" to listOf("db"), "db" to emptyList())
val done = LinkedHashSet<String>()
fun build(m: String) { if (m in done) return; needs[m]!!.forEach(::build); done += m }
build("app"); println(done) // [db, api, app]
<
! Using it to find the shortest route. The first path it finds may be the longest. | Usarla para hallar la ruta más corta. El primer camino que encuentra puede ser el más largo.
? What tells you there is a cycle? | ¿Qué te dice que hay un ciclo?
+ Meeting a point that is still open on the current path | Encontrar un punto aún abierto en el camino actual
- Meeting a finished point | Encontrar un punto terminado
- Reaching a point without exits | Llegar a un punto sin salidas
= You came back to where you are. | Has vuelto a donde estabas.

# Dijkstra's Algorithm
Finds the cheapest path when edges have different costs. It always continues from the nearest point not yet fixed. | Halla el camino más barato cuando las aristas tienen costes distintos. Siempre sigue desde el punto más cercano sin fijar.
Maps and network routers use it. A priority queue makes it fast. | Lo usan los mapas y los routers. Una cola de prioridad lo hace rápido.
>kt
val roads = mapOf("A" to mapOf("B" to 4, "C" to 1), "C" to mapOf("B" to 2), "B" to mapOf("D" to 5), "D" to emptyMap())
val cost = HashMap<String, Int>(); val q = java.util.PriorityQueue<Pair<Int, String>>(compareBy { it.first }); q += 0 to "A"
while (q.isNotEmpty()) { val (c, p) = q.poll(); if (p in cost) continue; cost[p] = c; for ((n, w) in roads[p]!!) q += c + w to n }
println(cost["D"]) // 8
<
! Using it with negative costs. It fixes a point too early and gives a wrong answer. | Usarlo con costes negativos. Fija un punto demasiado pronto y responde mal.
? From A to B costs 4, but A to C costs 1 and C to B costs 2. What is the cost to B? | De A a B cuesta 4, pero A a C cuesta 1 y C a B cuesta 2. ¿Cuál es el coste hasta B?
+ 3
- 4
- 7
= The detour is cheaper: 1 + 2. | El desvío es más barato: 1 + 2.

# Bellman-Ford Algorithm
Finds cheapest paths by relaxing every edge, again and again, once per point. Negative costs are allowed. | Halla caminos más baratos relajando todas las aristas, una y otra vez, tantas como puntos. Admite costes negativos.
Slower than Dijkstra, but it detects a negative cycle: a loop that makes the path cheaper for ever. | Más lento que Dijkstra, pero detecta un ciclo negativo: una vuelta que abarata el camino sin fin.
! Choosing it when no cost is negative. Dijkstra gives the same answer sooner. | Elegirlo cuando ningún coste es negativo. Dijkstra da la misma respuesta antes.
? After all the rounds one edge still improves a path. What does it mean? | Tras todas las rondas una arista aún mejora un camino. ¿Qué significa?
+ There is a negative cycle | Hay un ciclo negativo
- The graph is a tree | El grafo es un árbol
- One round was missing | Faltó una ronda
= Without such a cycle, everything is settled by then. | Sin un ciclo así, a esas alturas todo está fijado.

# A* Algorithm
Dijkstra with a guess: it adds an estimate of the distance left, so it explores towards the goal. | Dijkstra con una intuición: suma una estimación de lo que falta y así explora hacia la meta.
Games and route planners use it. The answer is optimal only if the estimate never exceeds the real cost. | Lo usan juegos y planificadores de rutas. La respuesta es óptima solo si la estimación nunca supera el coste real.
! An estimate that is too high. It is fast and returns a worse route. | Una estimación demasiado alta. Es rápida y devuelve una ruta peor.
? For roads on a map, which estimate is safe? | Para carreteras en un mapa, ¿qué estimación es segura?
+ The straight line distance | La distancia en línea recta
- Twice the straight line | El doble de la línea recta
- A random number | Un número al azar
= No road is shorter than the straight line. | Ninguna carretera es más corta que la recta.

# Spanning Trees: Kruskal and Prim
A spanning tree joins every point without cycles. The minimum one does it with the lowest total cost. | Un árbol de expansión une todos los puntos sin ciclos. El mínimo lo hace con el menor coste total.
Kruskal takes the cheapest edge that does not close a cycle. Prim grows from one point. Both help lay cables or group data. | Kruskal toma la arista más barata que no cierra un ciclo. Prim crece desde un punto. Ambos ayudan a tender cables o agrupar datos.
>kt
val edges = listOf(Triple(1, 'A', 'B'), Triple(2, 'B', 'C'), Triple(3, 'A', 'C'), Triple(4, 'C', 'D'))
val group = HashMap<Char, Char>(); fun root(x: Char): Char = group[x]?.let(::root) ?: x
var total = 0
for ((w, a, b) in edges.sortedBy { it.first }) if (root(a) != root(b)) { group[root(a)] = root(b); total += w }
println(total) // 7
<
! Expecting it to give the shortest path between two points. It minimises the whole network. | Esperar que dé el camino más corto entre dos puntos. Minimiza la red completa.
? How many edges join 10 points without cycles? | ¿Cuántas aristas unen 10 puntos sin ciclos?
+ 9
- 10
- 45
= Each new point after the first needs exactly one. | Cada punto nuevo tras el primero necesita justo una.

# Ford-Fulkerson Algorithm
Finds the most that can flow from a source to a sink through pipes with limits. It keeps adding flow while a path has room. | Halla cuánto puede fluir de un origen a un destino por tubos con límites. Añade flujo mientras quede un camino con espacio.
It also assigns people to shifts and finds the bottleneck of a network. | También asigna personas a turnos y halla el cuello de botella de una red.
! Not allowing flow to be sent back. Without reverse edges a bad first choice blocks the best answer. | No permitir devolver flujo. Sin aristas inversas, una mala primera elección impide la mejor respuesta.
? A route has pipes of 8, 3 and 10. How much can it carry? | Una ruta tiene tubos de 8, 3 y 10. ¿Cuánto puede llevar?
+ 3
- 8
- 21
= The narrowest pipe decides. | Decide el tubo más estrecho.

# Backtracking Problems
Try a choice, go on, and undo it when it fails. Mazes, N queens, the knight's tour and Hamiltonian paths are the classics. | Probar una opción, seguir y deshacerla si falla. Los laberintos, las N reinas, el caballo y los caminos hamiltonianos son los clásicos.
Timetables and puzzle-like rules need it. Reject bad choices early or the search explodes. | Horarios y reglas tipo rompecabezas lo necesitan. Descarta pronto las malas opciones o la búsqueda explota.
>kt
fun queens(n: Int, row: Int = 0, cols: List<Int> = emptyList()): Int = if (row == n) 1 else
  (0 until n).filter { c -> cols.withIndex().all { (r, x) -> x != c && row - r != kotlin.math.abs(x - c) } }.sumOf { queens(n, row + 1, cols + it) }
println(queens(4)) // 2
println(queens(6)) // 4
<
! Forgetting to undo the choice before trying the next one. | Olvidar deshacer la opción antes de probar la siguiente.
? What makes it practical? | ¿Qué lo hace práctico?
+ Cutting branches that already break a rule | Cortar ramas que ya incumplen una regla
- Trying every full solution | Probar todas las soluciones completas
- Sorting the input | Ordenar la entrada
= One early cut removes thousands of useless attempts. | Un corte temprano elimina miles de intentos inútiles.

# Huffman Coding
Gives short codes to frequent symbols and long ones to rare symbols. It builds a tree by joining the two rarest again and again. | Da códigos cortos a los símbolos frecuentes y largos a los raros. Construye un árbol uniendo una y otra vez los dos menos frecuentes.
It is one part of gzip, PNG and JPEG. Your compressed API responses use it. | Forma parte de gzip, PNG y JPEG. Tus respuestas comprimidas de API lo usan.
>txt
text: aaaabbc
a -> 0     b -> 10     c -> 11
4·1 + 2·2 + 1·2 = 10 bits   (plain ASCII: 56 bits)
<
! Compressing data that is already compressed or random. It does not shrink and may grow. | Comprimir datos ya comprimidos o aleatorios. No se reduce y puede crecer.
? Why can the codes be read without separators? | ¿Por qué se leen los códigos sin separadores?
+ No code is the start of another | Ningún código es el inicio de otro
- All have the same length | Todos miden lo mismo
- There is a space after each one | Hay un espacio tras cada uno
= Symbols are leaves, so no path passes through another symbol. | Los símbolos son hojas, así que ningún camino pasa por otro símbolo.

# Cache Eviction: LRU, LFU and MFU
A full cache must forget something. LRU drops what was used longest ago, LFU what is used least, MFU what is used most. | Una caché llena debe olvidar algo. LRU quita lo usado hace más tiempo, LFU lo menos usado y MFU lo más usado.
LRU is the usual default. LFU resists one long scan that would empty an LRU cache. MFU is rare. | LRU es lo habitual. LFU resiste un recorrido largo que vaciaría una caché LRU. MFU es raro.
>java
var cache = new LinkedHashMap<String,Integer>(8, 0.75f, true) {
  protected boolean removeEldestEntry(Map.Entry<String,Integer> e) { return size() > 2; } };
cache.put("a", 1); cache.put("b", 2); cache.get("a"); cache.put("c", 3);
System.out.println(cache.keySet()); // [a, c]
<
! A map used as a cache without any limit. It is a memory leak with a nice name. | Un mapa usado como caché sin límite. Es una fuga de memoria con buen nombre.
? Limit 2. You store a and b, read a, then store c. What does LRU drop? | Límite 2. Guardas a y b, lees a y guardas c. ¿Qué quita LRU?
+ b
- a
- c
= Reading a made it recent. | Leer a la volvió reciente.

# String Search
Finding a piece of text inside another. Brute force tries each position and compares letter by letter. | Hallar un trozo de texto dentro de otro. La fuerza bruta prueba cada posición y compara letra a letra.
It is enough for short texts. For millions of documents you need an index, not a faster loop. | Basta para textos cortos. Para millones de documentos necesitas un índice, no un bucle más rápido.
>kt
val log = "GET /orders 500 GET /users 200"
println(log.indexOf("500")) // 12
println(Regex("GET").findAll(log).count()) // 2
<
! Searching user text with LIKE '%word%' on a huge table. A normal index does not help. | Buscar texto con LIKE '%palabra%' en una tabla enorme. Un índice normal no ayuda.
? Text of length n, pattern of length m. What is the worst case of brute force? | Texto de largo n y patrón de largo m. ¿Cuál es el peor caso de la fuerza bruta?
+ n × m
- n + m
- log n
= Every position may compare almost the whole pattern. | Cada posición puede comparar casi todo el patrón.

# Rabin-Karp Algorithm
Compares numbers instead of letters. It hashes the pattern and each window of text, and updates the hash as the window slides. | Compara números en vez de letras. Calcula el hash del patrón y de cada ventana, y lo actualiza al deslizarse.
Good for finding many patterns at once or copied passages. Backup tools use rolling hashes to detect changed blocks. | Sirve para buscar muchos patrones o pasajes copiados. Las copias de seguridad usan hashes deslizantes para detectar bloques cambiados.
! Trusting an equal hash without comparing the text. Different texts can share a hash. | Fiarse de un hash igual sin comparar el texto. Textos distintos pueden compartir hash.
? What does “rolling” mean here? | ¿Qué significa «deslizante» aquí?
+ The next hash is computed from the previous one | El hash siguiente sale del anterior
- The text is read backwards | El texto se lee al revés
- The hash is random | El hash es aleatorio
= Remove one letter, add another: the cost is constant. | Quita una letra y añade otra: el coste es constante.

# Knuth-Morris-Pratt and Boyer-Moore
Two searches that skip useless comparisons. KMP never goes back in the text. Boyer-Moore compares from the end of the pattern and jumps far. | Dos búsquedas que evitan comparaciones inútiles. KMP nunca retrocede en el texto. Boyer-Moore compara desde el final del patrón y salta lejos.
KMP suits streams, where you cannot rewind. GNU grep became famous with Boyer-Moore ideas. | KMP va bien con flujos, donde no se puede rebobinar. GNU grep se hizo famoso con ideas de Boyer-Moore.
! Implementing them by hand in an application. Use the library and measure first. | Implementarlos a mano en una aplicación. Usa la biblioteca y mide antes.
? Why does Boyer-Moore get faster with longer patterns? | ¿Por qué Boyer-Moore acelera con patrones más largos?
+ A mismatch can skip the whole length | Un fallo puede saltar todo el largo
- It reads the text twice | Lee el texto dos veces
- It sorts the text | Ordena el texto
= If the letter is not in the pattern, no position covering it can match. | Si la letra no está en el patrón, ninguna posición que la cubra puede coincidir.

# Suffix Arrays
All endings of a text, sorted. Any piece of the text is the start of some ending, so binary search finds it. | Todos los finales de un texto, ordenados. Cualquier trozo es el inicio de algún final, así que la búsqueda binaria lo halla.
Useful when one long text receives many searches, as in genetics. | Útil cuando un texto largo recibe muchas búsquedas, como en genética.
>kt
val s = "banana"
println(s.indices.sortedBy { s.substring(it) }) // [5, 3, 1, 0, 4, 2]
<
! Building it by storing every ending as a string. Keep only the positions. | Construirlo guardando cada final como texto. Guarda solo las posiciones.
? What does the array contain? | ¿Qué contiene el arreglo?
+ Positions where the endings start | Posiciones donde empiezan los finales
- The letters sorted | Las letras ordenadas
- The number of words | El número de palabras
= The text itself stays in one copy. | El texto queda en una sola copia.

# Complexity Classes
Families of problems grouped by how hard they are to solve or to check. | Familias de problemas agrupadas por lo difícil que es resolverlos o comprobarlos.
Knowing the family saves weeks: for some problems you should look for a good answer, not the perfect one. | Conocer la familia ahorra semanas: en unos problemas conviene buscar una buena respuesta, no la perfecta.
! Mixing up “hard to solve” and “long to write”. The class is about growth, not about lines of code. | Confundir «difícil de resolver» con «largo de escribir». La clase habla del crecimiento, no de las líneas.
? What does a complexity class describe? | ¿Qué describe una clase de complejidad?
+ A problem | Un problema
- One particular program | Un programa concreto
- A computer | Una computadora
= A slow program does not make its problem hard. | Un programa lento no hace difícil su problema.

# P vs NP
P: problems solved in polynomial time. NP: problems whose answer can be checked in polynomial time. Co-NP: those where a “no” is easy to check. | P: problemas que se resuelven en tiempo polinómico. NP: los que se comprueban en tiempo polinómico. Co-NP: aquellos donde un «no» se comprueba fácil.
Nobody has proved whether P equals NP. Most experts think they differ. | Nadie ha demostrado si P es igual a NP. La mayoría de expertos cree que son distintas.
! Reading NP as “not polynomial”. It means nondeterministic polynomial, and P is inside it. | Leer NP como «no polinómico». Significa polinómico no determinista, y P está dentro.
? A finished sudoku is easy to check. What does that show? | Un sudoku terminado se comprueba fácil. ¿Qué indica eso?
+ It is in NP | Está en NP
- It is impossible | Es imposible
- It is not in P for certain | Seguro que no está en P
= Easy checking is the definition of NP. | Comprobar fácil es la definición de NP.

# NP-Complete and NP-Hard
NP-hard: at least as hard as everything in NP. NP-complete: NP-hard and also in NP. A fast answer to one would solve them all. | NP-difícil: al menos tan difícil como todo NP. NP-completo: NP-difícil y además dentro de NP. Una respuesta rápida a uno los resolvería todos.
When you meet one, use limits, approximations or a solver. Do not promise the perfect answer for any size. | Si encuentras uno, usa límites, aproximaciones o un solucionador. No prometas la respuesta perfecta para cualquier tamaño.
! Giving up. Small cases and “good enough” answers are often easy. | Rendirse. Los casos pequeños y las respuestas «suficientes» suelen ser fáciles.
? A client wants the perfect delivery route for 200 stops. What do you offer? | Un cliente quiere la ruta perfecta para 200 paradas. ¿Qué ofreces?
+ A very good route in seconds | Una ruta muy buena en segundos
- To try every order | Probar todos los órdenes
- Nothing, it is impossible | Nada, es imposible
= Trying every order would outlast the universe. | Probar todos los órdenes duraría más que el universo.

# Famous Hard Problems
Travelling salesman: shortest tour of all cities. Knapsack: best load under a weight. Longest path: the longest route without repeating points. | Viajante: la vuelta más corta por todas las ciudades. Mochila: la mejor carga con un peso límite. Camino más largo: sin repetir puntos.
Deliveries, budgets and advert selection are these problems with other names. | Los repartos, presupuestos y selección de anuncios son estos problemas con otro nombre.
>kt
val items = listOf(3 to 40, 4 to 50, 2 to 30) // weight to value
val best = IntArray(7)
for ((w, v) in items) for (room in 6 downTo w) best[room] = maxOf(best[room], best[room - w] + v)
println(best[6]) // 80
<
! Taking the item with the best value first. A greedy choice may leave wasted space. | Tomar primero lo de más valor. Una elección codiciosa puede dejar hueco sin usar.
? Knapsack becomes manageable when… | La mochila se vuelve manejable cuando…
+ The weight limit is a small whole number | El límite de peso es un entero pequeño
- There are more items | Hay más objetos
- Values are decimals | Los valores son decimales
= A table with one cell per weight remembers partial answers. | Una tabla con una celda por peso recuerda respuestas parciales.

# Basic Math Skills
Percentages, powers, logarithms, remainders and rounding. That covers most backend work. | Porcentajes, potencias, logaritmos, restos y redondeo. Eso cubre casi todo el trabajo de backend.
You use them for capacity estimates, prices, pages and time. | Los usas para estimar capacidad, precios, páginas y tiempo.
>kt
val perDay = 5_000_000L
println(perDay / 86_400) // 57
println((101 + 19) / 20) // 6
<
! Adding a 10% rise and then a 10% fall and expecting the same number. 100 becomes 99. | Subir un 10 % y bajar un 10 % y esperar el mismo número. 100 pasa a 99.
? 101 results, 20 per page. How many pages? | 101 resultados, 20 por página. ¿Cuántas páginas?
+ 6
- 5
- 5.05 | 5,05
= The last page holds a single result. | La última página tiene un solo resultado.

# Probability
How likely something is, from 0 to 1. Independent events multiply; the chance of “at least one” is 1 minus “none”. | Lo probable que es algo, de 0 a 1. Los sucesos independientes se multiplican; «al menos uno» es 1 menos «ninguno».
It explains why ten good services in a row fail often, and why identifiers collide. | Explica por qué diez buenos servicios en fila fallan a menudo y por qué chocan los identificadores.
>kt
println("%.3f".format(java.util.Locale.ROOT, Math.pow(0.99, 10.0))) // 0.904
<
! Treating linked failures as independent. Two servers in one rack fail together. | Tratar fallos ligados como independientes. Dos servidores en un mismo armario fallan juntos.
? A request needs 10 services, each up 99% of the time. How often does it work? | Una petición necesita 10 servicios, cada uno activo el 99 %. ¿Con qué frecuencia funciona?
+ About 90% | Cerca del 90 %
- 99%
- 9.9% | 9,9 %
= 0.99 multiplied ten times. | 0,99 multiplicado diez veces.

# Combinatorics
Counting arrangements without listing them. Choices in a row multiply; order may or may not matter. | Contar combinaciones sin enumerarlas. Las opciones seguidas se multiplican; el orden puede importar o no.
You use it to size passwords, identifiers and test cases. | Sirve para medir contraseñas, identificadores y casos de prueba.
>kt
var codes = 1L; repeat(6) { codes *= 10 }
println(codes) // 1000000
println(26L * 26 * 26 * 10 * 10 * 10) // 17576000
<
! Testing every combination of settings. Ten on/off switches already give 1,024. | Probar todas las combinaciones de ajustes. Diez interruptores ya dan 1.024.
? How many codes have 6 digits? | ¿Cuántos códigos hay de 6 dígitos?
+ 1,000,000 | 1.000.000
- 60
- 720
= Ten choices, six times in a row. | Diez opciones, seis veces seguidas.
