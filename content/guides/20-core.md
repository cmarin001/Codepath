# Two Pointers
Two positions walk over the same list, usually one from each end, and each step rules out one position for good. | Dos posiciones recorren la misma lista, casi siempre una desde cada extremo, y cada paso descarta una posición para siempre.
It replaces a loop inside a loop. In a sorted list it finds a pair in one pass, without extra memory. | Reemplaza un ciclo dentro de otro. En una lista ordenada encuentra una pareja en una sola pasada, sin memoria adicional.
>kt
fun main() {
    val prices = listOf(2, 5, 8, 11, 14)
    var left = 0
    var right = prices.size - 1
    while (left < right && prices[left] + prices[right] != 16) {
        if (prices[left] + prices[right] < 16) left++ else right--
    }
    println("${prices[left]} + ${prices[right]}")  // 2 + 14
}
<
! Using it on a list that is not sorted. Then moving a pointer may skip the answer. | Usarlo en una lista sin ordenar. Entonces mover un puntero puede saltarse la respuesta.
? The sum of the two ends is too large. Which pointer moves? | La suma de los dos extremos es demasiado grande. ¿Qué puntero se mueve?
+ The right one, towards smaller numbers | El derecho, hacia números menores
- The left one, towards larger numbers | El izquierdo, hacia números mayores
- Both at once | Los dos a la vez
= Only the right pointer can make the sum smaller. | Solo el puntero derecho puede hacer menor la suma.

# Sliding Window
A stretch of neighbours that moves along a list. Each step adds the one that enters and removes the one that leaves. | Un tramo de vecinos que avanza por una lista. Cada paso suma el que entra y resta el que sale.
It answers “the best five minutes” or “requests in the last minute” without adding everything again. | Responde «los mejores cinco minutos» o «peticiones del último minuto» sin volver a sumar todo.
>kt
fun main() {
    val visits = listOf(3, 1, 4, 1, 5, 9, 2)
    var sum = visits.take(3).sum()
    var best = sum
    for (i in 3 until visits.size) {
        sum += visits[i] - visits[i - 3]
        best = maxOf(best, sum)
    }
    println(best)  // 16
}
<
! Forgetting the last window, or the first one. Count the windows of a short list by hand. | Olvidar la última ventana, o la primera. Cuenta a mano las ventanas de una lista corta.
? A window of 3 moves one place. How many numbers change? | Una ventana de 3 avanza un lugar. ¿Cuántos números cambian?
+ Two: one enters and one leaves | Dos: uno entra y otro sale
- Three | Tres
- All of them | Todos
= That is why the cost does not depend on the width. | Por eso el costo no depende del ancho.

# Fast and Slow Pointers
Two readers follow the same chain. One moves two steps while the other moves one. | Dos lectores siguen la misma cadena. Uno avanza dos pasos mientras el otro avanza uno.
If the chain has a loop, they meet. If it has an end, the slow one is in the middle when the fast one arrives. | Si la cadena tiene un ciclo, se encuentran. Si tiene final, el lento está en la mitad cuando el rápido llega.
>kt
fun main() {
    val next = listOf(1, 2, 3, 4, 2)  // 4 points back to 2
    var slow = next[0]
    var fast = next[next[0]]
    while (slow != fast) {
        slow = next[slow]
        fast = next[next[fast]]
    }
    println("They met, so there is a loop")  // They met, so there is a loop
}
<
! Moving the fast one without checking that there is a next step. | Mover el rápido sin comprobar que existe un paso siguiente.
? What does this method save, compared with writing down each visited place? | ¿Qué ahorra este método frente a anotar cada lugar visitado?
+ Memory: it keeps only two positions | Memoria: guarda solo dos posiciones
- The need to walk the chain | La necesidad de recorrer la cadena
- The comparison of places | La comparación de lugares
= It still walks the chain, but it remembers nothing else. | Sigue recorriendo la cadena, pero no recuerda nada más.

# Prefix Sum
A list where each place holds the total of everything up to there. | Una lista donde cada lugar guarda el total de todo lo anterior hasta ahí.
After one pass, the sum of any stretch is one subtraction. Reports with many ranges use it. | Después de una pasada, la suma de cualquier tramo es una resta. Lo usan los informes con muchos rangos.
>kt
fun main() {
    val sales = listOf(5, 2, 7, 3)
    val upTo = sales.runningFold(0) { total, n -> total + n }
    println(upTo)               // [0, 5, 7, 14, 17]
    println(upTo[4] - upTo[1])  // 12
}
<
! Leaving out the zero at the start. Then the first stretch needs a special case. | Omitir el cero del principio. Entonces el primer tramo necesita un caso especial.
? When does it stop being useful? | ¿Cuándo deja de ser útil?
+ When the numbers change between questions | Cuando los números cambian entre preguntas
- When there are many questions | Cuando hay muchas preguntas
- When the stretches are long | Cuando los tramos son largos
= One change forces you to repeat every total after it. | Un cambio obliga a repetir todos los totales que siguen.

# Top K Elements
Keep only the K best seen so far, usually in a heap whose top is the worst of them. | Conservar solo los K mejores vistos hasta ahora, casi siempre en un montículo cuya cima es el peor de ellos.
You find the 10 best sellers among millions without sorting millions. | Encuentras los 10 más vendidos entre millones sin ordenar millones.
>kt
import java.util.PriorityQueue
fun main() {
    val best = PriorityQueue<Int>()
    for (n in listOf(7, 2, 9, 4, 8)) {
        best.add(n)
        if (best.size > 3) best.poll()
    }
    println(best.peek())  // 7
}
<
! Using a heap with the largest on top. To keep the best ones you must throw out the smallest. | Usar un montículo con el mayor arriba. Para conservar los mejores debes sacar el menor.
? What is on top of the heap that keeps the 3 largest numbers? | ¿Qué hay en la cima del montículo que conserva los 3 números mayores?
+ The smallest of the three | El menor de los tres
- The largest of all | El mayor de todos
- The last one that arrived | El último que llegó
= It is the one that leaves when a better one arrives. | Es el que sale cuando llega uno mejor.

# Union Find
A structure that remembers which things belong to the same group. It has two orders: join, and find the leader. | Una estructura que recuerda qué cosas están en el mismo grupo. Tiene dos órdenes: unir y buscar a quien representa el grupo.
It tells you if two servers can reach each other, or if a new cable is needed. | Dice si dos servidores pueden alcanzarse, o si hace falta un cable nuevo.
>kt
val leader = IntArray(5) { it }
fun find(x: Int): Int = if (leader[x] == x) x else find(leader[x]).also { leader[x] = it }
fun join(a: Int, b: Int) { leader[find(a)] = find(b) }
fun main() {
    join(0, 1); join(3, 4); join(1, 4)
    println(find(0) == find(3))  // true
    println(find(0) == find(2))  // false
}
<
! Joining the two things instead of their leaders. Half of the group stays behind. | Unir las dos cosas en vez de sus representantes. La mitad del grupo se queda atrás.
? There are 5 separate machines and 3 useful joins. How many groups are left? | Hay 5 máquinas separadas y 3 uniones útiles. ¿Cuántos grupos quedan?
+ 2
- 3
- 5
= Each join between different groups removes exactly one group. | Cada unión entre grupos distintos elimina exactamente un grupo.

# Intervals
Pairs with a start and an end, such as bookings. Sorted by start, only neighbours can overlap. | Parejas con un inicio y un final, como las reservas. Ordenadas por inicio, solo pueden cruzarse las vecinas.
Calendars, maintenance windows and price periods are all intervals. | Los calendarios, las ventanas de mantenimiento y los períodos de precios son intervalos.
>kt
fun main() {
    val meetings = listOf(9 to 11, 13 to 14, 10 to 12).sortedBy { it.first }
    val busy = mutableListOf<Pair<Int, Int>>()
    for ((from, to) in meetings) {
        val last = busy.lastOrNull()
        if (last != null && from <= last.second) busy[busy.size - 1] = last.first to maxOf(last.second, to)
        else busy.add(from to to)
    }
    println(busy)  // [(9, 12), (13, 14)]
}
<
! Taking the end of the last interval without comparing. A long one may contain a short one. | Tomar el final del último intervalo sin comparar. Uno largo puede contener a uno corto.
? What do you do first to merge intervals? | ¿Qué haces primero para unir intervalos?
+ Sort them by their start | Ordenarlos por su inicio
- Sort them by their length | Ordenarlos por su duración
- Compare every pair | Comparar todas las parejas
= Then one pass is enough. | Después basta una pasada.

# Dynamic Programming
Solve each small case once, keep its answer and build the large case from it. | Resolver cada caso pequeño una vez, guardar su respuesta y construir con ella el caso grande.
Plain recursion repeats the same small cases thousands of times. Keeping them turns hours into milliseconds. | La recursión simple repite miles de veces los mismos casos pequeños. Guardarlos convierte horas en milisegundos.
>kt
fun main() {
    val coins = listOf(1, 3, 4)
    val fewest = IntArray(7) { 99 }
    fewest[0] = 0
    for (amount in 1..6) for (c in coins)
        if (c <= amount) fewest[amount] = minOf(fewest[amount], fewest[amount - c] + 1)
    println(fewest[6])  // 2
}
<
! Taking the largest coin first. For 6 with coins 1, 3 and 4 that gives three coins; two are enough. | Tomar primero la moneda más grande. Para 6 con monedas de 1, 3 y 4 da tres monedas; bastan dos.
? When does this method help? | ¿Cuándo ayuda este método?
+ When the same small case appears many times | Cuando el mismo caso pequeño aparece muchas veces
- When every case is different | Cuando todos los casos son distintos
- Only with coins | Solo con monedas
= Keeping an answer pays only if you ask for it again. | Guardar una respuesta solo compensa si la vuelves a pedir.

# Consistent Hashing
Servers and keys are placed on a circle. Each key belongs to the next server on the circle. | Los servidores y las claves se colocan en un círculo. Cada clave pertenece al siguiente servidor del círculo.
When a server is added, only a small part of the keys moves. With the remainder of a division, almost all of them move. | Al añadir un servidor se mueve solo una parte pequeña de las claves. Con el resto de una división se mueven casi todas.
>txt
circle:  A(10) ---- B(40) ---- C(80) ---- back to A
key 25  -> B        key 70 -> C        key 95 -> A
add D(60): only the keys between 40 and 60 move, from C to D
<
! One point per server. The parts come out uneven, so each server gets many points on the circle. | Un solo punto por servidor. Las partes quedan desiguales, por eso cada servidor recibe muchos puntos en el círculo.
? You have 4 cache servers on the circle and add a fifth. About how many keys move? | Tienes 4 servidores de caché en el círculo y añades otro. ¿Cuántas claves se mueven, más o menos?
+ One fifth | Una quinta parte
- All of them | Todas
- None | Ninguna
= The new server takes its share, and nobody else exchanges anything. | El servidor nuevo toma su parte y los demás no intercambian nada.

# SELECT and WHERE
SELECT chooses the columns, FROM the table and WHERE the rows. | SELECT elige las columnas, FROM la tabla y WHERE las filas.
It is the question behind almost every screen. The database reads WHERE before it builds the answer. | Es la pregunta detrás de casi toda pantalla. La base aplica WHERE antes de construir la respuesta.
>sql
SELECT id, cents FROM orders
WHERE status = 'paid' AND cents >= 5000
ORDER BY cents DESC;
<
! Mixing AND with OR without parentheses. AND is applied first. | Mezclar AND con OR sin paréntesis. AND se aplica primero.
? Which part decides the rows? | ¿Qué parte decide las filas?
+ WHERE
- SELECT
- ORDER BY
= SELECT decides the columns and ORDER BY only the order. | SELECT decide las columnas y ORDER BY solo el orden.

# NULL in SQL
NULL means “we do not know”. It is not zero and not an empty text. | NULL significa «no lo sabemos». No es cero ni un texto vacío.
A comparison with NULL is neither true nor false, so the row silently disappears from your report. | Una comparación con NULL no es verdadera ni falsa, así que la fila desaparece del informe sin avisar.
>sql
SELECT count(*) AS all_rows, count(phone) AS with_phone FROM customer;
SELECT name FROM customer WHERE phone IS NULL;
<
! Writing phone = NULL. It never matches. Use IS NULL. | Escribir phone = NULL. Nunca coincide. Usa IS NULL.
? A table has 10 rows and 3 have no phone. What does count(phone) return? | Una tabla tiene 10 filas y 3 no tienen teléfono. ¿Qué devuelve count(phone)?
+ 7
- 10
- 3
= count(column) skips the unknown values. | count(columna) omite los valores desconocidos.

# DISTINCT
Removes repeated rows from the answer. | Quita las filas repetidas de la respuesta.
It answers “which cities have customers?” without a list full of repeats. | Responde «¿en qué ciudades hay clientes?» sin una lista llena de repetidos.
>sql
SELECT DISTINCT city FROM customer ORDER BY city;
SELECT count(DISTINCT city) FROM customer;
<
! Adding DISTINCT to hide repeats caused by a wrong join. Repair the join. | Añadir DISTINCT para esconder repetidos causados por un join incorrecto. Repara el join.
? SELECT DISTINCT city, name. What must be unique? | SELECT DISTINCT city, name. ¿Qué debe ser único?
+ The pair of city and name | La pareja de ciudad y nombre
- The city | La ciudad
- The name | El nombre
= It looks at the whole row of the answer. | Mira la fila completa de la respuesta.

# LIMIT and OFFSET
LIMIT cuts the answer after some rows. OFFSET skips some before it starts. | LIMIT corta la respuesta después de unas filas. OFFSET salta algunas antes de empezar.
It gives you the first page of a list. Oracle and the standard write FETCH FIRST 10 ROWS ONLY. | Da la primera página de una lista. Oracle y el estándar escriben FETCH FIRST 10 ROWS ONLY.
>sql
SELECT id, cents FROM orders
ORDER BY cents DESC, id
LIMIT 10 OFFSET 20;   -- the third page of ten
<
! Using LIMIT without ORDER BY. The database may give you different rows each time. | Usar LIMIT sin ORDER BY. La base puede darte filas distintas cada vez.
? Why is OFFSET 1000000 slow? | ¿Por qué es lento OFFSET 1000000?
+ The database must walk past a million rows | La base debe pasar por un millón de filas
- It sends a million rows to you | Te envía un millón de filas
- It locks the table | Bloquea la tabla
= For deep pages, ask for the rows after the last one you saw. | Para páginas lejanas, pide las filas posteriores a la última que viste.

# GROUP BY
Puts rows with the same value together and gives one result row per group. | Junta las filas con el mismo valor y da una fila de resultado por grupo.
Sales per city, errors per hour, orders per person: every report uses it. | Ventas por ciudad, errores por hora, pedidos por persona: todo informe lo usa.
>sql
SELECT city, count(*) AS orders, sum(cents) AS total
FROM orders GROUP BY city ORDER BY total DESC;
<
! Asking for a column that is neither grouped nor inside a function such as sum. | Pedir una columna que no está agrupada ni dentro de una función como sum.
? 100 orders come from 4 cities. How many rows does GROUP BY city return? | 100 pedidos vienen de 4 ciudades. ¿Cuántas filas devuelve GROUP BY city?
+ 4
- 100
- 25
= One row for each different value. | Una fila por cada valor distinto.

# HAVING
A filter for groups. WHERE looks at rows before grouping; HAVING looks at the totals after it. | Un filtro para grupos. WHERE mira las filas antes de agrupar; HAVING mira los totales después.
“Cities with more than 100 orders” needs HAVING, because the count does not exist earlier. | «Ciudades con más de 100 pedidos» necesita HAVING, porque la cuenta no existe antes.
>sql
SELECT city, count(*) FROM orders
WHERE status = 'paid'
GROUP BY city HAVING count(*) > 100;
<
! Putting a condition on rows in HAVING. It works, but the database groups rows for nothing. | Poner en HAVING una condición sobre filas. Funciona, pero la base agrupa filas sin necesidad.
? You want only paid orders in the count. Where does that condition go? | Quieres contar solo los pedidos pagados. ¿Dónde va esa condición?
+ WHERE
- HAVING
- ORDER BY
= It is about each row, so it goes before the grouping. | Habla de cada fila, así que va antes de agrupar.

# JOIN
Combines rows of two tables that share a value. INNER keeps only the pairs. LEFT also keeps rows without a partner. | Combina filas de dos tablas que comparten un valor. INNER conserva solo las parejas. LEFT conserva además las filas sin pareja.
Facts live once in their own table. A join brings them together when you ask. | Cada dato vive una sola vez en su tabla. El join los reúne cuando preguntas.
>sql
SELECT c.name, count(o.id) AS orders
FROM customer c LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name;
<
! Filtering the right table in WHERE after a LEFT JOIN. The rows without a partner disappear. | Filtrar la tabla derecha en WHERE después de un LEFT JOIN. Desaparecen las filas sin pareja.
? You need every customer, even those who never bought. Which join? | Necesitas a toda la clientela, incluso a quien nunca compró. ¿Qué join?
+ LEFT JOIN
- INNER JOIN
- CROSS JOIN
= It fills the missing side with NULL. | Llena con NULL el lado que falta.

# Subqueries
A query inside another one. It can give one value, a list, or a yes or no with EXISTS. | Una consulta dentro de otra. Puede dar un valor, una lista, o un sí o no con EXISTS.
It answers questions with a step in the middle, such as “orders above the average”. | Responde preguntas con un paso intermedio, como «pedidos por encima del promedio».
>sql
SELECT id FROM orders WHERE cents > (SELECT avg(cents) FROM orders);
SELECT name FROM customer c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);
<
! NOT IN with a list that contains NULL. It returns no rows. NOT EXISTS is safe. | NOT IN con una lista que contiene NULL. No devuelve filas. NOT EXISTS es seguro.
? What does EXISTS look at? | ¿Qué mira EXISTS?
+ If there is at least one row | Si hay al menos una fila
- The value of the first column | El valor de la primera columna
- The number of columns | La cantidad de columnas
= That is why SELECT 1 is enough inside it. | Por eso basta SELECT 1 dentro.

# Common Table Expressions
WITH gives a name to a query, so the next one can use it like a table. | WITH da un nombre a una consulta, para que la siguiente la use como una tabla.
A long question becomes steps that you can read and test one by one. A recursive one walks a tree. | Una pregunta larga se vuelve pasos que puedes leer y probar uno por uno. Una recursiva recorre un árbol.
>sql
WITH totals AS (
  SELECT customer_id, sum(cents) AS spent FROM orders GROUP BY customer_id
)
SELECT customer_id FROM totals WHERE spent > (SELECT avg(spent) FROM totals);
<
! Believing that WITH always saves time. It makes the query clear; the plan decides the speed. | Creer que WITH siempre ahorra tiempo. Aclara la consulta; la velocidad la decide el plan.
? How long does the name given by WITH live? | ¿Cuánto vive el nombre que da WITH?
+ Only during that statement | Solo durante esa sentencia
- Until the session ends | Hasta que termina la sesión
- For ever, like a view | Para siempre, como una vista
= To keep it, create a view. | Para conservarlo, crea una vista.

# Set Operations
UNION joins two answers, INTERSECT keeps what is in both and EXCEPT what is only in the first. Oracle also writes MINUS. | UNION junta dos respuestas, INTERSECT conserva lo que está en ambas y EXCEPT lo que solo está en la primera. Oracle también escribe MINUS.
They compare two lists: who paid and who received, which files arrived and which are missing. | Comparan dos listas: quién pagó y quién recibió, qué archivos llegaron y cuáles faltan.
>sql
SELECT email FROM paid EXCEPT SELECT email FROM delivered;
<
! Using UNION when repeats matter. It removes them; UNION ALL keeps them. | Usar UNION cuando los repetidos importan. Los quita; UNION ALL los conserva.
? Which one finds the paid orders that nobody delivered? | ¿Cuál encuentra los pedidos pagados que nadie entregó?
+ paid EXCEPT delivered
- paid UNION delivered
- paid INTERSECT delivered
= It leaves what is only in the first list. | Deja lo que está solo en la primera lista.

# INSERT
Adds new rows to a table. | Añade filas nuevas a una tabla.
Every order, message or payment begins with one. The rules of the table refuse a wrong row. | Todo pedido, mensaje o pago empieza con uno. Las reglas de la tabla rechazan una fila incorrecta.
>sql
INSERT INTO coupon (code, cents) VALUES ('HELLO', 500), ('BYE', 300);
INSERT INTO coupon (code, cents) VALUES ('HELLO', 700)
ON CONFLICT (code) DO UPDATE SET cents = excluded.cents;
<
! Leaving out the names of the columns. When somebody adds a column, the statement breaks. | Omitir los nombres de las columnas. Cuando alguien añade una columna, la sentencia se rompe.
? The same request arrives twice. How do you avoid two rows? | La misma petición llega dos veces. ¿Cómo evitas dos filas?
+ A unique key and ON CONFLICT | Una clave única y ON CONFLICT
- Two INSERT statements | Dos sentencias INSERT
- A longer text | Un texto más largo
= The key makes the second one harmless. | La clave hace inofensiva a la segunda.

# UPDATE
Changes values in the rows that match its WHERE. | Cambia valores en las filas que cumplen su WHERE.
The change and its condition travel together, so two people cannot buy the last seat. | El cambio y su condición viajan juntos, así que dos personas no pueden comprar el último asiento.
>sql
UPDATE seat SET buyer = 7
WHERE id = 42 AND buyer IS NULL
RETURNING id;   -- no row back means somebody was faster
<
! Forgetting WHERE. It changes the whole table. Run the same WHERE with SELECT first. | Olvidar WHERE. Cambia toda la tabla. Prueba antes el mismo WHERE con SELECT.
? UPDATE product SET price = 0; What happens? | UPDATE product SET price = 0; ¿Qué pasa?
+ Every product costs 0 | Todos los productos cuestan 0
- Nothing, it needs WHERE | Nada, necesita WHERE
- Only the first row changes | Cambia solo la primera fila
= WHERE is optional, and that is the danger. | WHERE es opcional, y ese es el peligro.

# DELETE
Removes the rows that match its WHERE. | Quita las filas que cumplen su WHERE.
Many systems mark a row as closed instead, so its history stays. Personal data may have to be removed for real. | Muchos sistemas marcan la fila como cerrada para conservar su historia. A veces los datos personales deben borrarse de verdad.
>sql
BEGIN;
DELETE FROM session WHERE last_seen < now() - interval '30 days';
-- look at the number of rows before you go on
COMMIT;
<
! Deleting millions of rows in one go. It holds locks for a long time; do it in small parts. | Borrar millones de filas de una vez. Mantiene bloqueos mucho tiempo; hazlo en partes pequeñas.
? You wrote a DELETE inside BEGIN and the number is wrong. What now? | Escribiste un DELETE dentro de BEGIN y el número no es correcto. ¿Y ahora?
+ ROLLBACK
- COMMIT
- Close the window and hope | Cerrar la ventana y esperar
= Until COMMIT, nothing is final. | Hasta COMMIT, nada es definitivo.

# Window Functions
A calculation over related rows that keeps each row. OVER says which rows, and in which order. | Un cálculo sobre filas relacionadas que conserva cada fila. OVER dice cuáles y en qué orden.
Ranking, running balance and “change since yesterday” need the detail and the total at once. | La clasificación, el saldo acumulado y «el cambio desde ayer» necesitan a la vez el detalle y el total.
>sql
SELECT day, cents,
  sum(cents) OVER (ORDER BY day) AS balance,
  cents - lag(cents) OVER (ORDER BY day) AS change
FROM movement;
<
! Putting a window function in WHERE. It is calculated later; wrap the query first. | Poner una función de ventana en WHERE. Se calcula después; envuelve antes la consulta.
? How does it differ from GROUP BY? | ¿En qué se diferencia de GROUP BY?
+ Every row stays in the answer | Cada fila sigue en la respuesta
- It is always faster | Siempre es más rápida
- It changes the table | Cambia la tabla
= GROUP BY folds the rows; a window looks at them. | GROUP BY pliega las filas; una ventana las mira.

# Cursors
A cursor walks through the answer of a query row by row, inside a program of the database. | Un cursor recorre la respuesta de una consulta fila por fila, dentro de un programa de la base.
It is for work that needs a decision per row, or for answers too large to load at once. | Sirve para un trabajo que pide una decisión por fila, o para respuestas demasiado grandes para cargarlas de una vez.
>sql
DO $$
DECLARE c CURSOR FOR SELECT id, cents FROM orders ORDER BY id; r record;
BEGIN
  OPEN c;
  LOOP
    FETCH c INTO r; EXIT WHEN NOT FOUND;
    RAISE NOTICE 'order % costs %', r.id, r.cents;
  END LOOP;
  CLOSE c;
END $$;
<
! Using a cursor for something that one UPDATE does. Row by row is usually far slower. | Usar un cursor para algo que hace un solo UPDATE. Ir fila por fila suele ser mucho más lento.
? Which task needs a cursor? | ¿Qué tarea necesita un cursor?
+ Decide each row from what happened with the one before | Decidir cada fila según lo que pasó con la anterior
- Raise every price by 5% | Subir todos los precios un 5 %
- Count the rows | Contar las filas
= The other two are one statement. | Las otras dos son una sola sentencia.

# Database Management
Creating databases, tables, roles and copies, and keeping them healthy. | Crear bases, tablas, roles y copias, y mantenerlas sanas.
Somebody must decide who may enter, when the copy is made and if it can be restored. | Alguien debe decidir quién entra, cuándo se hace la copia y si se puede restaurar.
>sql
CREATE TABLE member (id INT PRIMARY KEY, email TEXT NOT NULL UNIQUE);
CREATE INDEX member_email ON member (lower(email));
CREATE ROLE reader; GRANT SELECT ON member TO reader;
<
! Trusting a copy that nobody has restored. Practise the restore. | Confiar en una copia que nadie ha restaurado. Practica la restauración.
? The reporting tool only reads. What permission does it get? | La herramienta de informes solo lee. ¿Qué permiso recibe?
+ SELECT on the tables it needs | SELECT en las tablas que necesita
- The administrator account | La cuenta de administración
- ALL, to avoid problems | ALL, para evitar problemas
= A permission that nobody has cannot be misused. | Un permiso que nadie tiene no se puede usar mal.

# Database per Service
Each service owns its data. The others ask for it through an API or listen to its events. | Cada servicio es dueño de sus datos. Los demás los piden por una API o escuchan sus eventos.
One team can change its tables without breaking another team. | Un equipo puede cambiar sus tablas sin romper a otro equipo.
! Two services that write to the same table. They are one service in two pieces. | Dos servicios que escriben en la misma tabla. Son un solo servicio en dos pedazos.
? Invoices needs the name of a customer. What does it do? | Facturas necesita el nombre de un cliente. ¿Qué hace?
+ Asks the customer service, or keeps a copy from its events | Lo pide al servicio de clientes, o guarda una copia desde sus eventos
- Reads the customer table directly | Lee directamente la tabla de clientes
- Writes in the customer table | Escribe en la tabla de clientes
= Direct reading ties both teams to the same columns. | Leer directamente ata a los dos equipos a las mismas columnas.

# Saga
A long operation made of small local steps. If one fails, the earlier ones are undone with opposite steps. | Una operación larga hecha de pasos locales pequeños. Si uno falla, los anteriores se deshacen con pasos contrarios.
A trip with flight, hotel and payment has no single transaction, because each lives in another database. | Un viaje con vuelo, hotel y pago no tiene una sola transacción, porque cada parte vive en otra base.
>txt
book flight -> book hotel -> charge card (fails)
cancel hotel <- cancel flight        the opposite steps, last one first
<
! Forgetting that others see the middle. For a moment there is a booking that will not exist. | Olvidar que los demás ven lo intermedio. Por un momento hay una reserva que no existirá.
? The payment fails after booking the hotel. What does the saga do? | El pago falla después de reservar el hotel. ¿Qué hace la saga?
+ Cancels the hotel and then the flight | Cancela el hotel y luego el vuelo
- ROLLBACK in all the databases | ROLLBACK en todas las bases
- Leaves the bookings there | Deja las reservas ahí
= Each step is already saved, so it needs an opposite step. | Cada paso ya está guardado, así que necesita un paso contrario.

# Docker
Packs a program with everything it needs into an image. A container is that image running, apart from the rest. | Empaca un programa con todo lo que necesita en una imagen. Un contenedor es esa imagen en marcha, separada del resto.
The same image runs on your computer, in the tests and in production. | La misma imagen corre en tu computadora, en las pruebas y en producción.
>txt
FROM eclipse-temurin:21-jre
COPY app.jar /app.jar
USER 1000
CMD ["java", "-jar", "/app.jar"]
<
! Saving data inside the container. When it is replaced, the data goes with it. Use a volume. | Guardar datos dentro del contenedor. Cuando se reemplaza, se van con él. Usa un volumen.
? What is the difference between an image and a container? | ¿Qué diferencia hay entre una imagen y un contenedor?
+ The image is the recipe that is kept; the container is running | La imagen es la receta guardada; el contenedor está en marcha
- None | Ninguna
- The image is larger | La imagen es más grande
= Many containers can start from one image. | De una imagen pueden salir muchos contenedores.

# Kubernetes
You write how many copies you want, and it keeps that number running on a group of machines. | Escribes cuántas copias quieres, y mantiene ese número en marcha en un grupo de máquinas.
It replaces a copy that dies, spreads the traffic and changes versions step by step. | Reemplaza una copia que muere, reparte el tráfico y cambia de versión paso a paso.
>txt
kind: Deployment
spec:
  replicas: 3
  template: { spec: { containers: [ { name: api, image: shop/api:1.4 } ] } }
<
! Using it for one small service. It solves problems of many services and brings its own work. | Usarlo para un servicio pequeño. Resuelve problemas de muchos servicios y trae su propio trabajo.
? You asked for 3 copies and one dies. What happens? | Pediste 3 copias y una muere. ¿Qué pasa?
+ It starts another one | Arranca otra
- It waits for a person | Espera a una persona
- It lowers the number to 2 | Baja el número a 2
= It compares what you asked for with what exists, again and again. | Compara una y otra vez lo que pediste con lo que existe.

# IP Addressing
Each interface on a network has a number. IPv4 has 32 bits, written as four numbers from 0 to 255. | Cada interfaz de una red tiene un número. IPv4 tiene 32 bits, escritos como cuatro números de 0 a 255.
The ranges 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 are private: they are not reached from the internet. | Los rangos 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16 son privados: no se llega a ellos desde internet.
>sh?
ip -br address        # eth0  UP  10.0.4.17/24
<
! Listening on 127.0.0.1 inside a container. Only that container can reach it. | Escuchar en 127.0.0.1 dentro de un contenedor. Solo ese contenedor puede llegar.
? Which address can be reached from the internet? | ¿A cuál dirección se puede llegar desde internet?
+ 203.0.114.9
- 192.168.1.20
- 10.3.0.8
= The other two are private. | Las otras dos son privadas.

# Subnetting
Dividing a network into smaller ones. /24 means that the first 24 bits name the network and the rest name the machines. | Dividir una red en otras más pequeñas. /24 significa que los primeros 24 bits nombran la red y el resto, las máquinas.
The database lives in a network that the internet cannot reach. | La base de datos vive en una red a la que internet no puede llegar.
>txt
10.0.4.0/24    256 addresses, 254 for machines
10.0.4.0/26     64 addresses,  62 for machines
two addresses are taken: the network and the broadcast
<
! Choosing networks that overlap. Later you cannot connect them. | Elegir redes que se solapan. Después no puedes conectarlas.
? How many machines fit in a /28? | ¿Cuántas máquinas caben en una /28?
+ 14
- 28
- 16
= 4 bits are left: 16 addresses, minus the two reserved ones. | Quedan 4 bits: 16 direcciones, menos las dos reservadas.

# ARP and MAC Addresses
Inside one network, cards talk by their MAC address. ARP asks: who has this IP? | Dentro de una red, las tarjetas hablan por su dirección MAC. ARP pregunta: ¿quién tiene esta IP?
It explains why a machine is unreachable although its IP is right: nobody answered the question. | Explica por qué no se alcanza una máquina aunque su IP sea correcta: nadie respondió la pregunta.
>sh?
ip neighbour          # 10.0.4.1 dev eth0 lladdr 52:54:00:12:35:02 REACHABLE
<
! Believing every answer. ARP has no proof, so another machine can pretend to be the router. | Creer toda respuesta. ARP no exige pruebas, así que otra máquina puede hacerse pasar por el enrutador.
? You send a packet to another network. Whose MAC does it carry? | Envías un paquete a otra red. ¿De quién es la MAC que lleva?
+ The router’s | Del enrutador
- The final server’s | Del servidor final
- Nobody’s | De nadie
= The MAC serves only the next hop; the IP stays the same. | La MAC sirve solo para el siguiente salto; la IP no cambia.

# DHCP
Lends an address to each machine that arrives, with the router and the DNS server. | Presta una dirección a cada máquina que llega, junto con el enrutador y el servidor DNS.
Nobody writes addresses by hand. Four messages are enough: discover, offer, request and acknowledge. | Nadie escribe direcciones a mano. Bastan cuatro mensajes: descubrir, ofrecer, pedir y confirmar.
>txt
machine -> everybody: DISCOVER     server  -> OFFER 10.0.4.17
machine -> REQUEST 10.0.4.17       server  -> ACK, yours for 8 hours
<
! Two servers with the same range. They lend the same address twice. | Dos servidores con el mismo rango. Prestan dos veces la misma dirección.
? A laptop has the address 169.254.7.3. What happened? | Un portátil tiene la dirección 169.254.7.3. ¿Qué pasó?
+ No DHCP server answered | Ningún servidor DHCP respondió
- The internet is slow | Internet está lento
- The DNS is wrong | El DNS está mal
= It chose that address alone because nobody lent it one. | Eligió esa dirección por su cuenta porque nadie le prestó una.

# NAT
The router changes the private address of a packet for its own public one, and remembers who asked. | El enrutador cambia la dirección privada de un paquete por la suya pública, y recuerda quién preguntó.
A whole house or cloud network goes out with one public address. | Una casa o una red entera en la nube sale con una sola dirección pública.
>txt
10.0.4.17:51000 -> router -> 203.0.114.9:40001 -> server
the answer to port 40001 goes back to 10.0.4.17:51000
<
! Thinking that NAT is a firewall. It hides machines, but it decides nothing about what may pass. | Pensar que NAT es un cortafuegos. Oculta máquinas, pero no decide qué puede pasar.
? Why can nobody start a connection to your laptop at home? | ¿Por qué nadie puede iniciar una conexión hacia tu portátil en casa?
+ The router has no note for that port | El enrutador no tiene una nota para ese puerto
- The laptop has no IP | El portátil no tiene IP
- DNS forbids it | El DNS lo prohíbe
= Without a rule, it does not know which machine should get the packet. | Sin una regla, no sabe qué máquina debe recibir el paquete.

# Routing
Each machine has a table that says where to send a packet. The most specific line wins. | Cada máquina tiene una tabla que dice hacia dónde enviar un paquete. Gana la línea más específica.
A packet crosses many routers, and each one decides only the next step. | Un paquete cruza muchos enrutadores, y cada uno decide solo el paso siguiente.
>sh?
ip route
# default via 10.0.4.1 dev eth0
# 10.8.0.0/16 via 10.0.4.9 dev eth0
<
! Adding the way there and forgetting the way back. The other side also needs a route. | Añadir la ida y olvidar la vuelta. El otro lado también necesita una ruta.
? With that table, where does a packet to 10.8.3.4 go? | Con esa tabla, ¿adónde va un paquete para 10.8.3.4?
+ To 10.0.4.9 | A 10.0.4.9
- To 10.0.4.1 | A 10.0.4.1
- To both | A las dos
= /16 is more specific than the default route. | /16 es más específica que la ruta por defecto.

# Firewalls
A list of rules that says which connections may pass. A good one refuses everything that is not on the list. | Una lista de reglas que dice qué conexiones pueden pasar. Una buena rechaza todo lo que no está en la lista.
The database accepts only the application. A mistake elsewhere does not reach the data. | La base acepta solo a la aplicación. Un error en otra parte no llega a los datos.
>txt
chain input { type filter hook input priority 0; policy drop;
  ct state established,related accept
  tcp dport 443 accept
  ip saddr 10.0.4.0/24 tcp dport 22 accept }
<
! Closing port 22 while you are connected through it. You lock yourself out. | Cerrar el puerto 22 mientras estás conectado por él. Te dejas fuera.
? What should happen to a connection that no rule mentions? | ¿Qué debe pasar con una conexión que ninguna regla menciona?
+ It is refused | Se rechaza
- It is accepted | Se acepta
- It waits | Espera
= Then a forgotten service stays closed. | Así un servicio olvidado queda cerrado.

# VPN
An encrypted tunnel between two points, as if a private cable joined them. | Un túnel cifrado entre dos puntos, como si los uniera un cable privado.
It joins two offices, or lets a person reach internal systems from home. | Une dos oficinas, o permite que una persona llegue a sistemas internos desde casa.
>txt
[Interface]  Address = 10.9.0.2/24
[Peer]       AllowedIPs = 10.0.4.0/24      only this goes through the tunnel
<
! Trusting everybody who is inside. A stolen laptop is inside too. | Confiar en toda persona que está dentro. Un portátil robado también está dentro.
? What does a VPN not protect? | ¿Qué no protege una VPN?
+ What happens after the end of the tunnel | Lo que pasa después del final del túnel
- The data on the café’s Wi-Fi | Los datos en el Wi-Fi de la cafetería
- The path between both ends | El camino entre los dos extremos
= Beyond the tunnel, the packet travels as usual. | Más allá del túnel, el paquete viaja como siempre.

# File Systems and Mounts
The file system organises the disk into files and directories. Mounting hangs it on a directory of the only tree. | El sistema de archivos organiza el disco en archivos y directorios. Montar lo cuelga en un directorio del único árbol.
A service stops when /var is full, although / has room: they may be different disks. | Un servicio se detiene cuando /var está lleno, aunque / tenga espacio: pueden ser discos distintos.
>sh?
df -h /var            # size, used and free
mount | grep /var     # which disk it is
<
! Copying files to a mount point before mounting. The disk covers them and they seem lost. | Copiar archivos en un punto de montaje antes de montar. El disco los cubre y parecen perdidos.
? The disk has free space but no file can be created. What do you check? | El disco tiene espacio pero no se puede crear ningún archivo. ¿Qué revisas?
+ The inodes, with df -i | Los inodos, con df -i
- The screen | La pantalla
- The DNS | El DNS
= Millions of tiny files use up the entries before the space. | Millones de archivos diminutos agotan las entradas antes que el espacio.

# Users and Groups
Every process and file has an owner. A group gives the same permission to several people. | Cada proceso y cada archivo tiene dueño. Un grupo da el mismo permiso a varias personas.
Each service gets its own user, so a broken one cannot touch the files of another. | Cada servicio recibe su propio usuario, así uno comprometido no puede tocar los archivos de otro.
>sh?
sudo useradd --system --shell /usr/sbin/nologin shop
sudo usermod -aG deploy ana
id ana
<
! Writing usermod -G without -a. It removes the person from the other groups. | Escribir usermod -G sin -a. Saca a la persona de los demás grupos.
? Three people must edit one directory. What do you do? | Tres personas deben editar un directorio. ¿Qué haces?
+ A group with write permission | Un grupo con permiso de escritura
- chmod 777
- One shared password | Una contraseña compartida
= Everybody else stays out, and each action keeps its author. | Los demás quedan fuera y cada acción conserva a su autor.

# Services
Programs that run in the background. On most servers systemd starts them, restarts them and keeps their log. | Programas que corren en segundo plano. En la mayoría de servidores systemd los arranca, los reinicia y guarda su registro.
Your API must come back by itself after a restart at three in the morning. | Tu API debe volver sola después de un reinicio a las tres de la mañana.
>sh?
sudo systemctl enable --now shop
systemctl status shop
journalctl -u shop --since "10 minutes ago"
<
! Starting without enabling. It works until the next restart. | Arrancar sin habilitar. Funciona hasta el próximo reinicio.
? The service falls again and again. What do you read first? | El servicio se cae una y otra vez. ¿Qué lees primero?
+ Its log | Su registro
- The manual of the kernel | El manual del núcleo
- The size of the screen | El tamaño de la pantalla
= The reason is almost always in the last lines. | El motivo casi siempre está en las últimas líneas.
