// The indices follow the stable lesson, module and drill IDs used by progress.
const guide=(()=>{
const units=`Kotlin uses types to describe which values are possible. Learn to read a declaration, follow a branch and predict what a function returns before running it.|Follow a missing amount through a default value and into a total. Would an explicit zero take the same path?
A data structure makes some operations cheap. A search algorithm uses facts about the input to skip work safely.|For a list of transfers, decide whether you need counts, the latest unmatched event or a position in sorted order.
An object combines data with rules for using it. Value objects describe what something is. Interfaces describe what another component can do.|Keep the currency on Money and ask a separate rate provider for the conversion rate. Which part should change when a bank changes its API?
A pure transformation produces a result from its inputs without changing them. Combining small transformations lets you inspect and test each intermediate result.|Try filtering failed transfers before grouping by currency. Would the same groups exist if you grouped first?
A coroutine can suspend while it waits, freeing its thread for other work. A scope tracks which operations belong together and when they must stop.|Imagine leaving a screen while two requests are pending. Which scope owns their results and who should cancel them?
Threads can interleave operations on shared memory. Visibility determines what a reader can observe, atomicity determines what can happen between steps, and liveness asks whether work can finish.|Draw the smallest sequence of reads and writes that breaks a counter. Then check whether the fix could leave a thread waiting forever.
A design pattern gives a name to a recurring design decision. Look for what changes and who should know about that change.|A checkout needs one pricing rule but may have many receipt listeners. Which relationship selects behavior and which broadcasts a fact?
A SQL query transforms sets of rows. Each join can change the number of rows, and grouping changes what a single result row represents.|Start with one user and three payments. At which stage should the output become one row per user?
Spring assembles application objects and routes HTTP requests. Separating transport, business rules and storage lets you change one layer and test the others independently.|Follow a payment lookup from a URL to a repository and back. Where should a missing record turn into an HTTP status?
Java records describe values, streams transform data and executors schedule work. Each abstraction leaves you responsible for a different boundary.|Before dispatching a reporting job, decide who owns its input list, how totals combine and who shuts down the workers.
Rust checks who owns a value and how long a reference can be used. Enums make absence and failure explicit in a function’s return type.|Design a parser that borrows the text and returns a number or a reason for failure. Can its caller still print the original text?
Systems code moves values across boundaries. Bytes need an agreed order, and messages need a clear owner and a signal that input has ended.|Trace a record from a byte buffer to a worker and then a ledger. Where could a truncated or duplicated record change the result?`.split('\n').map(s=>s.split('|'))

const notes=`Kotlin infers a type from the initializer. A val fixes the binding, while a var lets you replace the value. An object held by a val may still have mutable contents.|With val units = 4 and val price = 6L, units is an Int and price is a Long. Their product is the Long value 24. Assigning units = 5 would fail.
An expression body returns the value after the equals sign. A block body uses explicit control flow, which makes it useful for validating inputs before a calculation.|fun twice(n: Int) = n * 2 returns 8 for 4. To check a precondition first, use a block with require followed by return, or call a validating helper in the expression.
A when expression selects the first matching branch. A wider condition can hide a narrower one if you put it first.|For a score of 95, checking score >= 60 first returns “pass” before the 90-point honors branch can run. Check the narrower range first.
A nullable type can hold a value or null. The Elvis operator evaluates its fallback only when the left side is null. Zero is a present value.|With a default of 7, null becomes 7 and 0 stays 0. Replacing all nonpositive amounts would also change legitimate zero balances.
A loop visits one element at a time. An accumulator stores a summary of the part already processed, so you can compute a total without modifying the input.|For [4, −2, 3], the positive running totals are 4, 4 and 7. The ignored element leaves the running total unchanged.
A frequency map associates each distinct key with a count. An unseen key starts at zero. With typical hash lookups, one pass takes expected O(n) time and storage grows with distinct keys.|After A, B, A the map holds A twice and B once. Counting all three events as distinct loses the repeat.
A stack remembers unfinished work in reverse order. A closing bracket must match the most recent unmatched opener, and the stack must be empty at the end.|In ([)] the closing parenthesis meets [ on top. Equal numbers of openers and closers cannot detect this nesting error.
A lower bound is the first position whose value reaches a target. In a sorted list, a middle comparison lets you discard half the remaining range. Equality keeps the middle position eligible.|For [2, 5, 5, 9] and 5, index 2 matches but index 1 also matches. Continue left. For 10 the insertion point is 4. Halving gives O(log n) comparisons.
In sorted data, the two ends bound the useful sums. If the sum is too small, even the largest possible partner cannot rescue the left value. The opposite argument removes the right value.|For [1, 3, 6, 8] and 11, 1 + 8 is too small. Move left inward and 3 + 8 succeeds. Stop before the indices coincide. Each pointer moves at most n times.
A data class generates equality and copy operations from its primary constructor properties. A copy is shallow, so mutable objects inside it can still be shared.|Two separate USD values of 50 cents compare equal. Copying one with 60 cents leaves the original at 50. A list property would still point to the same list.
An interface specifies operations without choosing their implementation. Constructor injection lets the caller provide the collaborator that performs one of those operations.|A converter given a fixed rate of 3 produces 12 for 4 even offline. Changing to a remote rate source leaves the conversion rule intact.
A lambda describes a computation. Filter makes a keep-or-drop decision, while map produces one output per surviving input. Kotlin collection operations here build intermediate collections.|For [−3, 0, 2], keeping positives produces [2]. Doubling yields [4]. Mapping alone would leave three elements.
A higher-order function accepts or returns a function. A parameter of type (Int) -> Int promises one integer result for each integer argument.|For 12, a rule that subtracts 15 produces −3. Applying a zero floor afterward produces 0. Applying the floor only before the rule would still allow −3.
The order of transformations encodes a business rule. Selecting eligible events before deduplication determines which event represents an ID. Grouping then keeps currencies independent.|A failed A followed by paid A for 40 and a paid retry for 40 contributes 40. Deduplicating first loses the payment. Summing both successful rows doubles it.
Structured concurrency ties children to a parent scope. A scope completes only after its block and all of its children finish. Suspension lets another coroutine use the thread.|If children start together and finish at virtual times 30 and 80 ms, the caller resumes no earlier than 80 ms even if the block launched them immediately.
Async starts work and returns a Deferred. Await suspends until its result is ready. Independent operations can overlap if both start before the first wait.|A 70 ms lookup and a 120 ms lookup ideally take 120 ms together or 190 ms in sequence. If the second needs the first result, overlap would be incorrect.
Cancellation asks a coroutine to stop. Cancellable suspensions or explicit checks observe the request. A finally block releases resources, and joining waits for the child to finish.|Cancel a worker while it is in delay after tick 1. Cleanup runs before join returns. A tight loop without cancellation checks could continue working.
A volatile write publishes a value to subsequent reads of that field. This helps a worker observe a stop signal. Visibility alone cannot make several separate actions indivisible.|A reader can see stop change to true on its next check. If it is blocked indefinitely in another operation, changing the flag alone cannot wake it.
An increment reads, computes and writes. Two threads can read the same old value and overwrite one another. An atomic increment makes the whole update one indivisible operation.|Both workers read 7. Both compute 8 and write 8. The expected result is 9. Making the field volatile alone still allows this sequence.
Deadlock occurs when each participant waits for a resource held by another in a cycle. A single global order prevents a cycle because every acquisition moves toward a higher ID.|For transfers 2 to 9 and 9 to 2, both operations take lock 2 first. One waits before owning lock 9, so the other can finish.
Strategy treats an interchangeable algorithm as a dependency. The caller chooses a pricing policy, and checkout invokes the same operation for every policy.|For 200 cents, a standard rule may return 200 while a ten-percent discount returns 180. A new rule can be tested without editing checkout.
Observer lets subscribers react to an event without the publisher knowing each reaction. Taking a snapshot defines who receives the event when subscriptions change during delivery.|A and B are subscribed. A leaves during the first event. Both receive that event, and only B receives the second.
WHERE chooses individual rows before grouping. An aggregate combines the rows in each group. HAVING then chooses groups using the computed value.|Paid amounts 60 and 50 survive the row filter. A failed 90 drops out. The sum 110 clears a threshold of 100 even though neither payment alone does.
A left join keeps a left-hand row when no right-hand match exists. An ON condition defines a match. A later WHERE condition can remove the null-extended row.|A user with only failed payments has one placeholder row after a paid-only left join. COUNT(*) gives 1, while COUNT(payment.id) gives 0 because the key is null.
A Spring service contains a business operation. Its constructor declares what it needs, and Spring supplies a matching bean. Tests can construct the service directly with a fake.|A fake repository returns a payment for ID 8 and absence for ID 9. Both service paths can run without an HTTP server or database.
A controller translates HTTP to a service call. The service preserves business distinctions, and the repository retrieves the facts needed to make them.|An existing user without payments gets 200 with zero cents. An unknown user gets 404 under this contract. A total query alone can collapse those cases.
Java records prevent reassignment of components. A list component can still refer to mutable data. Copy the container on entry and choose immutable element types.|After creating a receipt from [A], append B to the caller’s list. A receipt holding a defensive copy still contains only A.
A collector describes how to combine stream elements. A grouping classifier picks the bucket and a downstream collector summarizes the contents of each bucket.|USD 4, EUR 6 and USD 9 produce USD 13 and EUR 6. A single sum would mix different units.
An executor separates submitted work from the threads that run it. A fixed pool limits active workers. A Future represents a pending result, and shutdown stops new submissions.|Two workers can start two of four tasks immediately. Task 2 may finish first, yet reading futures in submission order still presents task 1 first.
A borrowed string slice gives temporary read access to UTF-8 data. Ownership stays with the caller. Its length counts bytes, which may differ from the number of visible characters.|The string é occupies two UTF-8 bytes. Reading its byte length twice through a shared reference leaves the owner free to print it.
An enum represents one of several alternatives. Matching an Option forces the caller to consider both a present value and absence.|Some(0) renders the number zero. None can render “missing”. Using zero as a sentinel would erase this distinction.
A Result carries either success or an error. In a compatible function, the question mark extracts the success value or returns the error early.|Parsing [“4”, “x”, “6”] stops at x. The caller receives a parse error instead of a misleading partial sum of 4.
Byte order determines the weight of each byte. In big-endian order the first byte represents groups of 256. Check the slice length before indexing.|Bytes [2, 3] represent 2 × 256 + 3 = 515. Reversing their weights yields 770. A single byte cannot represent the complete field.
A channel moves records to one owner of the ledger. One writer avoids concurrent map updates. Deduplication is a separate rule that handles repeated delivery.|Two senders publish A for 30 and one publishes B for 5. Counting A once gives 35. The consumer can finish draining only after every sender is dropped.`.split('\n').map(s=>s.split('|'))

const reasoning=`Each unit contributes the same price. Multiplying the unit price by the number of units gives cents for one invoice.
Both balances use the same unit. Adding them preserves the combined value.
A discrepancy measures distance. Swapping the balances must leave the size of the gap unchanged.
Every item visits both stages. The slower stage limits the number that can finish.
Both clocks start together. The result becomes available when the slower request finishes.
The integer quotient counts complete groups. A partial box cannot increase that count.
Any leftover record needs its own page. An exact multiple needs no extra page.
A remainder counts the items left after removing as many complete groups as possible.
An odd sum gives a midpoint halfway between two integers. Choose the larger neighbor.
Each available slot absorbs one request. Waiting starts only when demand exceeds capacity.
Every elapsed millisecond consumes the budget. Once exhausted, the remaining allowance stays at zero.
The threshold applies to quantity. Compute the full bill before rounding the discount so fractional savings accumulate.
Only the units beyond the boundary pay the higher price. Split the order into two bands.
The percentage component rounds separately. A positive fractional cent of that fee requires a full cent.
A rate in tenths requires a scale change. Multiply before rounding to preserve fractional contributions.
Each copy contributes once to the numerator. The denominator counts copies, including repeated ones.
The axes are perpendicular. Their squared contributions add without a cross term.
Opposite sides contribute equal lengths. The perimeter counts edge segments, so a corner adds no extra segment.
There is one fewer interior coordinate than unit intervals on each axis. Every interior x can pair with every interior y.
A complete preceding row occupies 32 slots. The first column of the first row has offset zero.
Swapping endpoints preserves the interval. Include both endpoints, even when the interval contains just one value.
Choosing a first position leaves one fewer choice for the second. Each unordered pair appears in both directions.
A pair must belong to one team. Combining the teams before counting would introduce cross-team pairs.
Consecutive terms increase by one. Pairing outer terms gives a constant sum, with a possible middle term.
The remainder tells you how much of the final tile is occupied. An exact fit requires no padding.
Forward distance wraps at midnight. Crossing midnight adds a cycle, while identical times require no travel.
There are two routes around a ring. Their lengths add to one full revolution.
Convert hours to the same unit as the minutes before combining them.
The high byte counts blocks of 256. Incrementing x changes the result by a full block.
Here y carries the larger place value. Switching byte order changes the result whenever the bytes differ.
The remainder selects one of 17 buckets. Different keys can share a bucket, so a bucket number alone cannot identify a key.
After slot 31 the cursor returns to slot 0. A full revolution leaves the cursor unchanged.
A round ends after all workers take their two jobs. One extra job forces an additional round.
Memory adds across threads. Only the part above the fixed budget counts as excess.
The delay increases on each retry. The elapsed wait includes every delay, including the shortest one.
The departing subscriber still receives the first event. Each later event has one fewer recipient.
Every complete group of three contains one failed payment. A trailing partial group has no failure.
A miss replaces a normal read. If all reads already cost one unit, charge only the extra cost for each miss.
The fullest shard sets the allocation for all shards. Smaller shards can leave unused slots.
Consistent ordering makes the encoding independent of which lock was requested first. The base exceeds every possible ID.
A divisor shared by two numbers also divides their remainder. Replacing a pair with the smaller number and the remainder preserves the greatest common divisor.
The first shared tick is the least common multiple. Shared factors belong in the product only once.
Removing the lowest binary digit by integer division shortens a positive number by one bit.
The remainder after division by two reveals the last bit. A zero bit occupies space without adding to the count.
Remainder by ten extracts the final digit. Integer division by ten exposes the next digit.
Each extracted digit goes on the right of the new number. Shifting the previous result one decimal place creates room.
Consecutive squares bracket the product. Choose the lower root, including an exact square.
Test candidates only up to the smaller input. Both remainders must be zero for a candidate to count.
Each doubling multiplies the current value by two. Starting at or above the threshold takes zero steps.
Each step consumes the previous result. Taking a remainder after every step keeps the state bounded.`.split('\n')
const reports=[
 'A running sum changes only when a row qualifies.',
 'The first accepted score establishes the peak. Smaller scores leave it unchanged.',
 'Start with the first accepted value. A made-up initial zero could win against every positive score.',
 'Maintain a sum and a count. Dividing early throws away fractions that can affect the final average.',
 'The spread measures the gap between two extremes. One accepted value gives a spread of zero.',
 'The position belongs to the filtered sequence. A skipped row never increases the weight.',
 'The position in the retained sequence controls the sign. Skipping a row preserves the next sign.',
 'A decrease contributes zero but sets a new baseline for the next increase. The first retained value establishes the baseline.'
]
const extra={
 1:'Ch. 2 · §2.1 covers function syntax. For the require precondition, see Effective Java, Ch. 8, Item 49 for the related design principle.',
 5:'Kotlin in Action · Ch. 5, §5.2 · Collection operations',
 6:'Kotlin in Action · Ch. 6, §6.3 · Mutable collections',
 7:'Kotlin in Action · Ch. 2, §2.4 · Loop mechanics',
 8:'Kotlin in Action · Ch. 2, §2.4 · Loop mechanics',
 22:'Modern Java in Action · Ch. 6 · Grouping and reduction',
 23:'Modern Java in Action · Ch. 6 · Grouping and counting',
 24:'Head First Design Patterns · Ch. 1 · Programming to an interface',
 25:'Effective Java · Ch. 2, Item 5 · Dependency injection',
 26:'Ch. 4, Item 17 and Ch. 8, Item 50 cover immutable design. Java records came later.',
 28:'Java Concurrency in Practice · Ch. 7, §7.3 · Executor shutdown',
 33:'The Rust Programming Language · Ch. 9, §9.2 · Recoverable errors'
}
function locator(i){
 const [,k,part]=readings[i]
 return shelf[k][0]+' · '+(part.startsWith('§')?'Ch. '+part.slice(1).split('.')[0]+' · ':'')+part
}
const cases=`A cashier records 6 items at 25 cents each. Kotlin infers Int for 6 and Long for 25L. The product is 150L because one operand is Long. Converting after multiplication can be too late if two Int values overflow first. Which operand could you widen before multiplying?|Una cajera registra 6 artículos de 25 centavos. Kotlin infiere Int para 6 y Long para 25L. El producto es 150L porque un operando es Long. Convertir después de multiplicar puede ser demasiado tarde si dos Int ya se desbordaron. ¿Qué operando podrías ampliar antes de multiplicar?
A ticket costs 8 credits. A function accepts a quantity, checks it and returns the price times the quantity. Zero tickets cost zero. A negative quantity signals a caller error. Why should the check run before calculating a discount?|Una entrada cuesta 8 créditos. La función recibe la cantidad, la valida y devuelve el precio por la cantidad. Cero entradas cuestan cero. Una cantidad negativa señala un error de quien llama. ¿Por qué validar antes de calcular un descuento?
Shipping is free from 100 and discounted from 50. An order of 120 qualifies for both. If the discount branch runs first, the free option is unreachable for that order. Trace 49, 50, 99 and 100. Where should equality belong?|El envío es gratis desde 100 y tiene descuento desde 50. Un pedido de 120 cumple ambas condiciones. Si primero se evalúa el descuento, ese pedido nunca obtiene envío gratis. Sigue los casos 49, 50, 99 y 100. ¿Dónde debe incluirse la igualdad?
A delivery estimate of zero means the parcel is here. A missing estimate means the carrier has no data. With a default of 30 minutes, only the missing estimate becomes 30. What would a check for positive values accidentally discard?|Una estimación de cero indica que el paquete ya llegó. Si falta la estimación, el transportista no tiene datos. Con un valor predeterminado de 30 minutos, solo el dato ausente pasa a 30. ¿Qué descartarías por error si exigieras un valor positivo?
Scan prices [5, 0, 8] and keep only paid items. Start with a total of 0. Add 5, skip 0, then add 8. The total is 13 but the count is 2. What average would you get if you counted every entry instead?|Recorre los precios [5, 0, 8] y conserva solo los artículos pagados. Empieza en 0. Suma 5, omite 0 y suma 8. El total es 13 y la cantidad es 2. ¿Qué promedio obtendrías si contaras todas las entradas?
Read the events A, B, A. The first A creates a count of 1. B gets its own entry. The next A reads 1 and writes 2. A set would keep only the two names. What information would that lose?|Lee los eventos A, B, A. La primera A crea un contador en 1. B recibe su propia entrada. La siguiente A lee 1 y escribe 2. Un conjunto conservaría solo los dos nombres. ¿Qué información perderías?
In ([)] the first two characters open two groups. The most recent opening is a square bracket, so the next closing parenthesis is invalid. The totals still balance. Why must you remember the order as well as the count?|En ([)] los primeros dos caracteres abren dos grupos. El último en abrirse fue un corchete, así que el paréntesis de cierre es inválido. Las cantidades sí coinciden. ¿Por qué importa también el orden?
Search for 9 in [2, 5, 7, 9, 12]. The middle value is 7. Every value to its left is at most 7, so only [9, 12] remains. If the input were unsorted, which part of that argument would fail?|Busca 9 en [2, 5, 7, 9, 12]. El centro vale 7. A la izquierda todos los valores son como máximo 7, así que solo queda [9, 12]. Si la entrada estuviera desordenada, ¿qué parte del argumento fallaría?
Find a pair totaling 10 in [1, 3, 6, 7]. The ends make 8. Even the largest partner is too small for 1, so discard 1. The new ends make 10. Why would moving the right pointer first be risky?|Busca una pareja que sume 10 en [1, 3, 6, 7]. Los extremos suman 8. Ni el mayor compañero alcanza con 1, así que descarta el 1. Los nuevos extremos suman 10. ¿Por qué sería arriesgado mover primero el índice derecho?
Two amounts of 100 cents can represent different currencies. Equality needs both amount and currency. Enforce the currency check when adding, so callers cannot accidentally combine dollars and euros. Which fields must a map key include?|Dos importes de 100 centavos pueden representar monedas distintas. La igualdad requiere importe y moneda. Valida la moneda al sumar para impedir que se mezclen dólares y euros. ¿Qué campos debe incluir la clave de un mapa?
A checkout asks a price provider for a quote. In a test, supply a provider that always returns 12. In production, supply a remote client. The checkout calculation stays identical. Which behavior should both providers promise on a missing price?|Una caja pide una cotización a un proveedor. En una prueba, usa uno que siempre devuelva 12. En producción, usa un cliente remoto. El cálculo sigue igual. ¿Qué deben garantizar ambos si falta el precio?
Start with payments of 5 settled, 8 pending and 2 settled. Filter by status to keep 5 and 2, then extract amounts and sum to 7. If you extract amounts first, which decision can you no longer make?|Parte de pagos de 5 confirmado, 8 pendiente y 2 confirmado. Filtra por estado para conservar 5 y 2. Extrae los importes y suma 7. Si extraes primero los importes, ¿qué decisión ya no puedes tomar?
A report accepts a function that turns each order into a number. Pass a quantity selector to count units or a price selector to sum revenue. The traversal stays the same. What must the selector return for an empty order?|Un informe recibe una función que convierte cada pedido en un número. Pasa una función de cantidad para contar unidades o una de precio para sumar ingresos. El recorrido es el mismo. ¿Qué debería devolver la función para un pedido vacío?
A receipt for 12 was delivered twice and a second receipt for 7 arrived once. Deduplicate by receipt ID before grouping, giving 19. Deduplicating by price would also remove legitimate purchases at the same price. How would you test that risk?|Un recibo de 12 llegó dos veces y otro de 7 llegó una vez. Elimina duplicados por identificador antes de agrupar y obtendrás 19. Hacerlo por precio también eliminaría compras válidas del mismo importe. ¿Cómo probarías ese riesgo?
A screen loads a profile and its photo in a shared scope. Closing the screen cancels the parent and signals both children. A job launched in an unrelated scope can continue and publish stale data. Who should own a download that must survive navigation?|Una pantalla carga un perfil y su foto en un ámbito compartido. Al cerrarla se cancela el padre y se avisa a ambos hijos. Una tarea en otro ámbito puede continuar y publicar datos obsoletos. ¿Quién debería controlar una descarga que debe continuar al cambiar de pantalla?
Two independent lookups take 80 and 120 ms. Waiting for the first before starting the second costs about 200 ms. Starting both before awaiting can bring the wait near 120 ms. What changes if the second request needs an ID from the first?|Dos consultas independientes tardan 80 y 120 ms. Esperar la primera antes de iniciar la segunda cuesta unos 200 ms. Iniciar ambas antes de esperar puede reducirlo a unos 120 ms. ¿Qué cambia si la segunda necesita un identificador de la primera?
A coroutine reads a file in chunks. Cancellation arrives during a long calculation. Checking for cancellation between chunks lets the task exit and a finally block close the file. What happens if the loop never suspends or checks its state?|Una corrutina lee un archivo por bloques. La cancelación llega durante un cálculo largo. Comprobarla entre bloques permite salir y cerrar el archivo en finally. ¿Qué pasa si el ciclo nunca se suspende ni comprueba su estado?
One thread publishes a stop flag and another polls it. A volatile write followed by a read of that field provides visibility. An increment still needs a read, a calculation and a write. Which of those steps could another thread interrupt?|Un hilo publica una señal de parada y otro la consulta. Una escritura volatile seguida de una lectura del mismo campo aporta visibilidad. Un incremento aún requiere leer, calcular y escribir. ¿Entre qué pasos podría intervenir otro hilo?
Two workers read 10 at the same time. Each computes 11 and writes it back. Both calls finish, yet the counter gained only one. An atomic increment makes the update indivisible. Which final value would prove both increments were retained?|Dos trabajadores leen 10 al mismo tiempo. Cada uno calcula 11 y lo escribe. Ambos terminan, pero el contador solo aumentó en uno. Un incremento atómico hace indivisible la actualización. ¿Qué valor final demostraría que se conservaron ambos incrementos?
A transfer locks A then waits for B. Another locks B then waits for A. Neither can release its first lock. Acquiring accounts in ascending ID order removes the cycle. Which lock would a reverse transfer request first?|Una transferencia bloquea A y espera B. Otra bloquea B y espera A. Ninguna puede soltar su primer bloqueo. Adquirir las cuentas por identificador ascendente elimina el ciclo. ¿Qué bloqueo pediría primero una transferencia inversa?
A courier can charge a flat fee or charge by distance. The checkout supplies the journey to one selected pricing rule. Adding a weekend rule changes the choice of strategy. Which part of checkout should remain untouched?|Un mensajero puede cobrar una tarifa fija o por distancia. La caja entrega el trayecto a una única regla elegida. Añadir una tarifa de fin de semana cambia la selección de estrategia. ¿Qué parte de la caja debería permanecer intacta?
After a payment settles, an email sender and a metrics recorder both react. The publisher announces one event. Listeners subscribe independently. If the email fails, should the recorder still run, and where should failures be isolated?|Al confirmarse un pago reaccionan el servicio de correo y el de métricas. El emisor anuncia un evento y los receptores se suscriben por separado. Si falla el correo, ¿deben registrarse las métricas y dónde aislarías los fallos?
Store A has paid orders of 4 and 6 plus a cancelled order of 20. WHERE removes the cancelled row before SUM totals 10. HAVING can then test the group total. Why would filtering individual orders above 9 give a different result?|La tienda A tiene pedidos pagados de 4 y 6 y uno cancelado de 20. WHERE elimina el cancelado antes de que SUM obtenga 10. HAVING puede evaluar el total del grupo. ¿Por qué filtrar pedidos individuales mayores que 9 daría otro resultado?
Ana has two orders and Luis has none. A left join keeps a row for Luis with null order fields. COUNT(*) counts that row, while COUNT(order_id) ignores its null ID. Which count belongs on a customer activity report?|Ana tiene dos pedidos y Luis ninguno. Una unión izquierda conserva una fila para Luis con campos de pedido nulos. COUNT(*) cuenta esa fila y COUNT(order_id) ignora su identificador nulo. ¿Qué recuento corresponde a un informe de actividad?
A controller reads a transfer request. The service checks funds and coordinates changes. A repository loads and saves accounts. If a scheduled job also initiates transfers, where should the balance check live so both entry points enforce it?|El controlador recibe una transferencia. El servicio comprueba fondos y coordina cambios. El repositorio carga y guarda cuentas. Si una tarea programada también inicia transferencias, ¿dónde debe vivir la validación para aplicarse en ambos casos?
The server commits a payment but the response is lost. The client retries with the same key. Store the key and result atomically with the payment so the retry can return the original result. What if the same key arrives with a different amount?|El servidor confirma un pago y se pierde la respuesta. El cliente reintenta con la misma clave. Guarda clave y resultado de forma atómica con el pago para devolver el resultado original. ¿Qué pasa si la misma clave llega con otro importe?
A final field holds a list supplied by a caller. The caller later clears that list. A defensive copy protects the stored membership, but mutable elements can still change. Which parts of the object need their own copies?|Un campo final guarda una lista recibida. Después, quien la entregó la vacía. Una copia defensiva protege la composición de la lista, pero sus elementos mutables aún pueden cambiar. ¿Qué partes necesitan copias propias?
Collect orders A=4, B=2 and A=3 by customer. Grouping with a sum gives A=7 and B=2. A plain toMap without a merge function rejects duplicate keys. What merge rule would keep the largest order instead?|Agrupa los pedidos A=4, B=2 y A=3 por cliente. Agrupar sumando produce A=7 y B=2. Un toMap simple sin función de combinación rechaza claves repetidas. ¿Qué regla conservaría el pedido mayor?
A pool has two running jobs and one queued. Calling shutdown rejects new work but lets accepted jobs finish. Waiting with a deadline limits how long the caller blocks. What should happen if a job ignores interruption?|Un grupo tiene dos tareas activas y una en cola. shutdown rechaza trabajo nuevo y permite terminar el aceptado. Esperar con un plazo limita el bloqueo. ¿Qué debería pasar si una tarea ignora la interrupción?
A formatter needs to read a name, then the caller prints it again. Passing a shared reference lets the formatter inspect the text without taking ownership. A move would prevent the second use. When would an owned copy be worth its cost?|Una función necesita leer un nombre y luego quien la llama lo imprime de nuevo. Una referencia compartida permite inspeccionar el texto sin adquirir la propiedad. Una transferencia impediría el segundo uso. ¿Cuándo compensaría crear una copia propia?
An order is Pending, Paid with a receipt, or Declined with a reason. Matching on the variant gives each branch exactly the data it needs. Adding Refunded forces explicit matches without a wildcard to be revisited. What data should that variant carry?|Un pedido está pendiente, pagado con recibo o rechazado con motivo. Al comparar variantes, cada rama obtiene los datos que necesita. Añadir Reembolsado obliga a revisar las coincidencias sin comodín. ¿Qué datos llevaría esa variante?
A parser receives the text abc instead of an amount. Returning an error lets the caller show a validation message. Propagating it with ? exits the current function early. Which layer knows enough to explain the failure to the user?|Un analizador recibe abc en lugar de un importe. Devolver un error permite mostrar un mensaje de validación. Propagarlo con ? termina antes la función actual. ¿Qué capa sabe lo suficiente para explicar el fallo al usuario?
Two bytes 01 and 02 in hexadecimal represent 1 × 256 + 2 = 258 in big-endian order. Reverse the significance and you get 513. Both numbers are valid, so guessing can silently corrupt data. Which order does the format specify?|Los bytes hexadecimales 01 y 02 representan 1 × 256 + 2 = 258 en orden de mayor a menor peso. Al invertir los pesos obtienes 513. Ambos números son válidos y adivinar puede corromper datos sin aviso. ¿Qué orden especifica el formato?
Two producers send credits of 5 and 7 to one ledger owner. Arrival order can vary while the total stays 12. Close every sender so the receiver can finish. What should a test assert if delivery order is unspecified?|Dos productores envían abonos de 5 y 7 a un único responsable del registro. El orden puede cambiar y el total sigue siendo 12. Cierra todos los emisores para que el receptor termine. ¿Qué debe comprobar una prueba si el orden no está definido?`.split('\n').map(row=>row.split('|'))
if(typeof spanish!=='undefined'){
 for(const [en,es] of [...cases,['Reason through a case','Razona con un caso']])spanish.register(en,es)
}
function caseStudy(i){
 return '<h3>Reason through a case</h3><p>'+esc(cases[i][0])+'</p>'
}
function moduleIntro(m){
 const [summary,question]=units[m]
 const links=lessons.filter(l=>l.m===m).map(l=>`<li><b>${esc(l.title)}</b> · ${esc(locator(l.i))}</li>`).join('')
 return `<div class="study moduleStudy"><b>Module overview</b><p>${summary}</p><b>Think about it</b><p>${question}</p>${caseStudy(lessons.find(l=>l.m===m).i)}<details><summary>Reading by lesson</summary><ol>${links}</ol></details></div>`
}
function lesson(i){
 const [idea,example]=notes[i]
 return `<section class="study"><h3>How it works</h3><p>${esc(idea)}</p><div class="worked"><b>Example</b><p>${esc(example)}</p></div>${caseStudy(i)}</section>`
}
function more(i){
 return `<details class="further"><summary>Read more · ${esc(locator(i))}</summary>${extra[i]?'<p><b>Related reading</b> · '+esc(extra[i])+'</p>':''}${reading(i,true)}</details>`
}
function drill(item){
 const {k,f,m,rule}=item
 const [input,answer]=drills.fixtures(item)[0]
 const [n,...numbers]=input.split('\n').map(Number)
 const rows=Array.from({length:n},(_,i)=>numbers.slice(3*i,3*i+3))
 const preview=rows.map(([x,y,tag],i)=>{
   const keep=item.filter[3](tag,rows[i-1]?.[2]??-1)
   const value=drills.expected(item,rows.slice(0,i+1))
   return `<tr><td>${i+1}</td><td>${x}, ${y}</td><td>${tag}</td><td>${keep?'Keep':'Skip'}</td><td>${keep?rule.score(x,y):'—'}</td><td>${value}</td></tr>`
 }).join('')
 const related=[28,29,32,35,39].includes(k)?locator(rule.ref):''
 const focus=k>=40?'§2.4 · Repeated updates and loop conditions':
 [2,3,4,9,10,11,12,26,39].includes(k)?'§2.3 · Conditional expressions':'§2.1 · Functions and local values'
 return `<section class="study"><h2>How it works</h2><p>${reasoning[k]}</p>
 <p>${reports[m]}</p>${f>=3?'<p>Compare tags with the previous input row, even when that row was skipped.</p>':''}
 <details><summary>Walk through sample 1</summary>
 <p>Read each row from left to right. The last column shows what the program would print if the input ended here.</p>
 <div class="traceScroll" tabindex="0"><table><thead><tr><th>Row</th><th>x, y</th><th>Tag</th><th>Decision</th><th>Score</th><th>Result so far</th></tr></thead><tbody>${preview}</tbody></table></div>
 <p><b>Expected output</b> <code>${answer}</code></p></details>
 <details><summary>Read more · Kotlin in Action · Ch. 2 · ${focus}</summary>
 <p>Read §2.4 for the input loop and Ch. 5, §5.2 for filtering and transforming collections. ${f>=3?'Trace how the previous tag crosses iteration boundaries.':'Compare the rows before and after filtering.'}</p>
 <p>In Ch. 8, §8.1, look for higher-order functions. Which state would you pass to the next step to compute the report?</p>
 ${related?'<p><b>Related reading</b> · '+esc(related)+'</p>':''}
 <div data-local="K">${pdfLink('K')}</div><a href="https://livebook.manning.com/book/kotlin-in-action/chapter-2" target="_blank" rel="noopener">Online chapter</a></details></section>`
}

const design=`A load balancer divides requests among healthy instances. If one fails, the remaining instances must absorb its traffic. Two servers rated at 60 per second can handle 100 together but only 60 after a failure.
A cache trades freshness for faster repeated reads. At an 80% hit rate, only 20 of 100 reads reach the database. A stale entry can still return yesterday’s price.
A queue lets a producer run ahead of its consumers. If 90 jobs arrive per second and 70 leave, the backlog grows by 20 each second. A buffer buys time while you slow producers or add capacity.
A replica applies writes after the primary commits. A balance read from a lagging copy immediately after a transfer can show the old amount. Track which version the reader needs.
Partitioning routes records to owners using a key. Keeping one account’s entries together simplifies its totals, but a very busy account can overload a single shard.
Retries consume capacity too. If every failed call sends two more attempts while a dependency is down, a small outage can fill the caller’s entire worker pool.
Idempotency means a repeated request has the same business effect as one request. Record a unique transfer ID and the debit atomically so a lost response cannot trigger a second debit.
A database commit and an event publish can fail independently. An outbox saves the pending event with the change. A relay publishes it later, and consumers handle repeats.
A slot stays busy until its query finishes. With 100 ms per query, one slot can finish about ten queries per second. More callers can create a queue without increasing throughput.
A worker can crash after sending a receipt but before acknowledging it. A stable event ID lets the next worker recognize the retry. Check both delivery and duplicate effects.`.split('\n')
const shellNotes=`Your working directory is the starting point for relative paths. A leading dot hides a file from a normal listing, even when the file is readable.
An absolute path starts at the filesystem root. A relative path starts where you are. Moving into a project changes which file a short name resolves to.
A directory groups names. Copying creates an independent destination, so editing a copied configuration leaves the original intact.
A filename pattern can be interpreted by your shell before the search starts. Quotes let the search tool apply it inside each directory instead.
Permissions are separate for owner, group and others. Adding one execute bit can make a script runnable without broadening access for everyone.
Output redirection sends text into a file. Truncating twice loses the first line. Appending the second write preserves both lines.
A pipeline passes one command’s output to the next command as input. Filtering before counting measures only matching lines.
Consecutive duplicates form runs. In A B A, the two As are separate runs. Sorting first brings equal values together for a single count.
A running process, a listening port and a healthy endpoint are three different observations. A process can be alive while its HTTP handler fails.
Logs show the sequence before an outage. Restarting changes the current state, so preserve the evidence first and then check the user-visible endpoint.
A stopped container disappears from a running-only list. A healthy API process may still be unable to serve a request if its broker is offline.
Each connection remains occupied during a query. Doubling query time halves the ideal capacity of a fixed pool. Check whether the wait queue grows under sustained load.
Publishing records advances the end of a Kafka partition. Processing advances a consumer’s position. The distance between them is a measure of outstanding work.
A live subscriber can miss events while disconnected. A configured persistent stream retains matching messages so a consumer can catch up later.
A receipt can be accepted into a queue before any worker delivers it. Check that the backlog falls and processing succeeds after recovery.`.split('\n')
const flows=[
 ['A request can finish only when every required stage succeeds. Follow one request at a time and compare where it stopped with where the design expected it to go.','X',1],
 ['Capacity is limited by the busiest required resource. If 200 reads arrive each second and half hit the cache, compare the remaining 100 with database throughput.','J',8],
 ['A circuit breaker opens after repeated failures and rejects calls quickly. A later probe tests recovery. Use it when repeated waits would tie up the caller’s workers.','X',8],
 ['A saga coordinates local commits. If payment fails after inventory was reserved, a compensating step releases that reservation. Compensation can fail too, so make retries safe.','X',7]
]
const brokers=[
 ['Kafka retains records in ordered partitions. Two groups can read the same record independently. A group restarting before a commit may process an event twice.','F',4],
 ['Core NATS routes a publication to active subscribers on a subject. A queue group shares work among its members. An offline group cannot replay a missed live publication.','H',2],
 ['JetStream can store a publication before a consumer receives it. If an acknowledgment never arrives, the configured consumer can receive the same message again.','X',11],
 ['A RabbitMQ exchange routes a message into matching queues. A worker acknowledges processing. If it disconnects first, another worker may receive the delivery.','X',11]
]
function panel([idea,key,ch]){
 return `<details class="study labStudy"><summary>How it works · ${esc(shelf[key][0])} · Ch. ${ch}</summary><p>${esc(idea)}</p><b>Related reading</b> · ${esc(shelf[key][0])} · Ch. ${ch}<div data-local="${key}">${pdfLink(key)}</div></details>`
}
function terminal(i){
 const refs=[['N',2],['N',3],['N',4],['N',17],['N',9],['N',6],['N',6],['N',20],['N',10],['N',10],['N',10],['J',8],['F',4],['X',11],['X',11]]
 return panel([shellNotes[i],...refs[i]])
}
return {explanation:i=>notes[i]?.slice(),moduleIntro,lesson,more,drill,terminal,architecture:i=>panel([design[i],missions[i].ref[0],missions[i].ref[1].split(' · ')[0].slice(4)]),flow:i=>panel(flows[i]),message:i=>panel(brokers[i])}
})()
