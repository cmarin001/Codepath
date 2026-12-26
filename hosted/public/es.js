const spanish = (() => {
const dictionary = new Map()
function add(rows) {
  for (const row of rows.trim().split('\n')) {
    const [en,es] = row.split('|')
    if (!es) throw Error('Invalid Spanish translation: '+row)
    dictionary.set(en,es)
  }
}
add(`Curriculum|Programa
Review|Repaso
Progress|Progreso
Library|Biblioteca
Visualizer|Visualizador
Architecture|Arquitectura
Learning path|Ruta de aprendizaje
Spaced review|Repaso espaciado
Your progress|Tu progreso
Reading route|Ruta de lectura
Focused retry|Práctica de refuerzo
Review due|Repaso pendiente
Next review|Próximo repaso
Up next|A continuación
Review exercise|Repasar ejercicio
Continue exercise|Continuar ejercicio
Start exercise|Empezar ejercicio
Expand all|Expandir todo
Collapse all|Contraer todo
Progress and notes are saved in this browser.|El progreso y las notas se guardan en este navegador.
Struggling|Con dificultades
Due now|Pendiente
Mastered|Dominado
Revisit|Por repasar
In progress|En curso
New|Nuevo
Easy|Fácil
Medium|Intermedio
Hard|Difícil
Missed answers trigger a focused retry. After a pass, recall the concept after 1, 3, 7, 14 and then every 30 days. Early practice keeps your current review date.|Si fallas, harás una práctica de refuerzo. Si apruebas, repasarás el concepto después de 1, 3, 7 y 14 días y luego cada 30 días. Practicar antes no cambia la fecha del repaso.
Back to curriculum|Volver al programa
Upcoming|Próximos repasos
Pass an exercise to schedule your first review.|Aprueba un ejercicio para programar tu primer repaso.
Mastery requires a pass and a successful scheduled recall. Due concepts return to Revisit. Select a category to filter your history.|Para dominar un concepto, aprueba el ejercicio y el repaso programado. Los temas pendientes vuelven a «Por repasar». Elige una categoría para filtrar el historial.
No matching exercises yet.|Aún no hay ejercicios en esta categoría.
Close exercise|Cerrar ejercicio
Target skill|Habilidad objetivo
Capstone project|Proyecto final
Your exercise|Tu ejercicio
Visualize execution|Visualizar ejecución
Show hint|Mostrar pista
Recommended reading|Lectura recomendada
Solution notes or code|Notas o código de la solución
Work in your IDE and save your approach here…|Trabaja en tu IDE y guarda aquí tu enfoque…
Test cases|Casos de prueba
Run these in your IDE and check each passing case. This page checks your concept answer only.|Ejecuta las pruebas en tu IDE y marca las que pasen. Esta página solo evalúa la respuesta conceptual.
Capstone rubric|Rúbrica del proyecto
One point per criterion. Earn all four to pass.|Un punto por criterio. Necesitas los cuatro para aprobar.
Reflect|Reflexiona
Explain your reasoning…|Explica tu razonamiento…
Recall check|Prueba de memoria
Concept check|Pregunta conceptual
Short answer|Respuesta corta
Check answer|Comprobar respuesta
Save & close|Guardar y cerrar
Attempt history|Historial de intentos
Passed|Aprobado
Missed|Fallidos
Try this concept again|Vuelve a practicar este concepto
Rubric 4/4|Rúbrica 4/4
Next|Siguiente
Close|Cerrar
Concept correct. Complete the unchecked tests above, then check again to record your pass.|Respuesta correcta. Completa las pruebas pendientes y vuelve a comprobar para registrar el resultado.
Concept correct. Complete the unchecked tests and rubric criteria above, then check again to record your pass.|Respuesta correcta. Completa las pruebas y los criterios pendientes y vuelve a comprobar.
Kotlin fundamentals|Fundamentos de Kotlin
Data structures & algorithms|Estructuras de datos y algoritmos
Object-oriented programming|Programación orientada a objetos
Functional programming|Programación funcional
Kotlin coroutines|Corrutinas de Kotlin
Threads & race conditions|Hilos y condiciones de carrera
Design patterns|Patrones de diseño
SQL for backend developers|SQL para backend
Modern Java|Java moderno
Rust fundamentals|Fundamentos de Rust
Rust systems programming|Programación de sistemas en Rust
Read alongside your exercises|Combina lectura y práctica
Try the problem for 5 minutes. Read the indicated section for 15–20 minutes. Close the book, explain the idea and test your solution. Finish the 34 core readings in order, then choose an extension.|Intenta resolver el problema durante 5 minutos. Lee la sección indicada durante 15–20 minutos. Cierra el libro, explica la idea y prueba tu solución. Completa las 34 lecturas principales en orden y luego elige una ampliación.
Use the search term to find your copy. Section numbers follow the stated editions. If yours differs, search by topic. Online previews may require access. Printed page numbers can differ from PDF positions.|Usa el término de búsqueda para encontrar tu ejemplar. Las secciones corresponden a las ediciones indicadas. Si tu edición cambia, busca por tema. Las vistas previas pueden requerir acceso. La numeración impresa puede diferir del PDF.
Choose local PDFs|Elegir archivos PDF
Optional · Matched by filename for this session only. Files stay on this device.|Opcional. Los libros se identifican por nombre durante esta sesión y se quedan en este dispositivo.
Topic|Tema
All topics|Todos los temas
Core route|Ruta principal
Book|Libro
All books|Todos los libros
Clear filters|Quitar filtros
No readings match both filters. Clear a filter to see more.|Ninguna lectura coincide con ambos filtros. Quita uno para ver más.
Find in book|Buscar en el libro
Online chapter|Capítulo en línea
Current online edition|Edición actual en línea
Publisher contents|Índice de la editorial
After reading|Después de leer
Reading complete|Lectura completada
Practice|Practicar
Execution visualizer|Visualizador de ejecución
Open exercise|Abrir ejercicio
Exercise|Ejercicio
Attempts, fee|Intentos, tarifa
Cents, count|Centavos, cantidad
Sorted values|Valores ordenados
Input|Entrada
Target|Objetivo
Apply|Aplicar
Scenario|Escenario
Concurrent|Concurrente
Sequential|Secuencial
Lost update|Actualización perdida
Atomic|Atómico
Try|Prueba
Play|Reproducir
Pause|Pausar
Replay|Repetir
Reset|Reiniciar
Back|Atrás
Step|Paso
Playback speed|Velocidad de reproducción
Execution timeline|Línea de tiempo
Current state|Estado actual
Execution order|Orden de ejecución
Think it through|Reflexiona
Apply to recalculate the trace.|Pulsa Aplicar para recalcular la traza.
Complete|Completado
Founding missions|Misiones fundadoras
Workflow simulator|Simulador de flujos
Message lab|Laboratorio de mensajes
Trace this design or experiment with bottlenecks, circuit breakers and sagas.|Sigue el flujo de tu diseño o experimenta con cuellos de botella, circuit breakers y sagas.
Recall challenge|Reto de memoria
Components|Componentes
Drag or tap, then tap a slot. Reuse any part.|Arrastra un componente o tócalo y elige una posición. Puedes reutilizarlo.
Tap a placed part to remove it.|Toca un componente colocado para quitarlo.
Select a component first.|Primero elige un componente.
System diagram|Diagrama del sistema
Test scenario|Escenario de prueba
Trace flow|Seguir flujo
Run test|Ejecutar prueba
Mission cleared|Misión superada
Design passed|Diseño aprobado
Test failed|Prueba fallida
First pass|Primera aprobación
Next mission|Siguiente misión
Run the design to check its constraints. Then answer a trade-off question to clear the mission.|Prueba el diseño para verificar sus restricciones. Luego responde una pregunta sobre las ventajas y los costos de tu decisión.
Field guide|Guía de consulta
Read the section, then predict what fails first if traffic doubles.|Lee la sección y predice qué fallaría primero si se duplicara el tráfico.
Browse book readings|Explorar lecturas
Mission map|Mapa de misiones
Clear a mission, then rebuild it and answer a different question after 24 hours to earn mastery. Later reviews follow at 3, 7, 14 and 30 days. These are simplified models with illustrative capacities.|Supera una misión, reconstruye el diseño después de 24 horas y responde otra pregunta para demostrar dominio. Repasa a los 3, 7, 14 y 30 días. Las capacidades de estos modelos simplificados son ilustrativas.
Cleared|Superada
Retry|Reintentar
Offline|Sin conexión
My design|Mi diseño
Bottlenecks|Cuellos de botella
Circuit breaker|Circuit breaker
Edit design|Editar diseño
Read rate /s|Lecturas por segundo
Cache hits %|Aciertos de caché (%)
DB slots|Conexiones de BD
Query ms|Consulta (ms)
First calls offline|Llamadas iniciales sin conexión
Timeout threshold|Umbral de tiempos de espera
Saga recovery|Recuperación de saga
Failure point|Punto de fallo
Disabled|Desactivado
Enabled|Activado
No failure|Sin fallos
Payment declined|Pago rechazado
Shipment rejected|Envío rechazado
Shipment rejected + void timeout|Envío rechazado y anulación fuera de plazo
Run simulation|Ejecutar simulación
Follow a request through the current mission. Edit the diagram to fix a blocked step.|Sigue una solicitud en la misión actual. Edita el diagrama para corregir un bloqueo.
Change the incoming load and find the first setting where the queue grows.|Cambia la carga de entrada y encuentra el punto en que la cola empieza a crecer.
Compare ten calls to a partner that starts offline. The breaker skips two attempts after opening.|Compara diez llamadas a un proveedor que empieza desconectado. El circuito abierto omite dos intentos.
Follow order O42 across services. Compare the same failure with and without compensating actions.|Sigue el pedido O42 por los servicios. Compara el mismo fallo con y sin acciones de compensación.
Data after this step|Datos después de este paso
Trace log|Registro de la traza
Run summary|Resumen de ejecución
Previous|Anterior
What to investigate|Qué investigar
Design trade-off|Ventajas y costos del diseño
Revise my design|Revisar mi diseño
Inputs changed. Run the simulation to update the trace.|Los datos cambiaron. Ejecuta la simulación para actualizar la traza.
Illustrative simulation. Time labels show modeled events. Playback speed changes only the animation. Each run starts from a clean state.|Los tiempos son simulados. La velocidad solo afecta la animación. Cada ejecución comienza desde cero.
Trace position|Posición en la traza
Speed|Velocidad
Normal delivery|Entrega normal
Receipt workers offline|Procesadores de recibos sin conexión
Crash after first write|Caída tras la primera escritura
Events|Eventos
Workers|Procesadores
One|Uno
Two|Dos
Idempotency|Idempotencia
Publish & trace|Publicar y rastrear
Event data and routing|Datos y enrutamiento del evento
Account ID|ID de cuenta
USD cents|Centavos de USD
Key distribution|Distribución de claves
Sequential accounts|Cuentas consecutivas
One account|Una cuenta
Audit subscriber|Suscriptor de auditoría
Independent|Independiente
Off|Desactivado
Producer|Productor
Outbox relay|Publicador de outbox
Direct publish|Publicación directa
Receipts group|Grupo de recibos
Queue group|Grupo de cola
Durable pull|Consumo persistente
Receipts queue|Cola de recibos
Worker A|Procesador A
Worker B|Procesador B
Receipt DB|BD de recibos
Audit|Auditoría
Stored|Guardados
Pending|Pendientes
Deliveries|Entregas
Retries|Reintentos
Receipts|Recibos
Published|Publicados
Message timeline|Línea de tiempo de mensajes
Filter log by event|Filtrar registro por evento
All events|Todos los eventos
Delivery log|Registro de entregas
Event body|Contenido del evento
Transport metadata|Metadatos de transporte
Same events, different brokers|Mismos eventos, distintos brokers
Final totals for this run. Select a row to replay its trace.|Totales finales de la ejecución. Elige una fila para repetir la traza.
Transport|Transporte
DB writes|Escrituras en BD
What to look for|Qué observar
Read the broker documentation|Leer la documentación del broker
Publish to apply changes to all four traces.|Publica para aplicar los cambios a las cuatro trazas.
Live only · no stored backlog|Solo en vivo · sin cola persistente
Local simulation with synthetic payments, illustrative timings and a fixed delivery order. The audit subscriber stays online when enabled. Crashed workers restart before the next publication. An offline scenario reconnects workers after the entire batch. No messages leave this browser.|Simulación local con pagos ficticios, tiempos ilustrativos y orden de entrega fijo. La auditoría se mantiene activa si está habilitada. Los procesadores caídos se reinician antes de la siguiente publicación. Si están desconectados, vuelven después del lote completo. Los mensajes permanecen en el navegador.`)
add(`Variables and types|Variables y tipos
Declare an immutable binding and infer its type.|Declara un enlace inmutable e infiere su tipo.
Store 3 in attempts and 20 in fee. Print their product. Use read-only bindings and omit explicit types.|Guarda 3 en attempts y 20 en fee. Imprime su producto. Usa variables de solo lectura y omite los tipos explícitos.
Which keyword prevents reassignment in Kotlin?|¿Qué palabra clave impide la reasignación en Kotlin?
A binding can stay fixed even when its object changes.|La referencia puede permanecer fija aunque cambie el objeto.
Can a val point to a mutable list?|¿Puede un val apuntar a una lista mutable?
What changes if fee becomes 20L?|¿Qué cambia si fee pasa a ser 20L?
Functions and expressions|Funciones y expresiones
Return a value from an expression body.|Devuelve el resultado de una expresión.
Write total(cents, count) with an expression body. Reject negative counts with require.|Escribe total(cents, count) con un cuerpo de expresión. Rechaza cantidades negativas con require.
Which symbol introduces the expression body?|¿Qué símbolo introduce el cuerpo de expresión?
A block body needs an explicit return for an Int result.|Un cuerpo de bloque necesita un return explícito para devolver un Int.
What type is inferred for fun f() = 2L?|¿Qué tipo se infiere en fun f() = 2L?
When would a block body read better?|¿Cuándo sería más claro usar un bloque?
Control flow with when|Control de flujo con when
Partition input into disjoint cases.|Divide los datos en casos disjuntos.
Classify negative balances as debt, zero as empty and positives as credit using when.|Usa when para clasificar saldos negativos como debt, cero como empty y positivos como credit.
Two branches match. Which runs?|Si coinciden dos ramas, ¿cuál se ejecuta?
Evaluate branches from top to bottom.|Evalúa las ramas de arriba hacia abajo.
Which keyword catches remaining values?|¿Qué palabra clave cubre los demás valores?
How would you expose an overlapping condition?|¿Cómo detectarías condiciones superpuestas?
Null safety|Seguridad frente a nulos
Distinguish missing data from a valid zero.|Distingue un dato ausente de un cero válido.
Write amount(Int?) that defaults missing values to 10 without a non-null assertion.|Escribe amount(Int?) para devolver 10 si falta el valor, sin usar !!.
Which operator supplies a fallback for null?|¿Qué operador proporciona una alternativa cuando hay un null?
A safe call propagates null. An Elvis expression can replace it.|Una llamada segura propaga null. El operador Elvis puede reemplazarlo.
What does null ?: 7 return?|¿Qué devuelve null ?: 7?
When is defaulting a missing value dangerous?|¿Cuándo es peligroso asignar un valor por defecto?
Collections and loops|Colecciones y bucles
Traverse a list without mutating it.|Recorre una colección sin modificarla.
Return the sum of positive entries with a for loop. Leave the original list unchanged.|Devuelve la suma de los elementos positivos con un bucle for. Conserva la lista original.
Which type exposes read-only access?|¿Qué tipo ofrece acceso de solo lectura?
Separate what callers may do from how the data is stored.|Distingue las operaciones permitidas de la forma de almacenar los datos.
Does a read-only view guarantee deep immutability?|¿Una vista de solo lectura garantiza inmutabilidad profunda?
What if another reference modifies the list?|¿Qué pasa si otra referencia modifica la lista?
Frequency maps|Mapas de frecuencias
Build a histogram in one pass.|Cuenta elementos con un mapa.
Count occurrences of each payment ID using a mutable map. Compare with groupingBy and eachCount.|Cuenta las apariciones de cada ID de pago en un mapa mutable. Compara con groupingBy y eachCount.
Expected time with constant-time hashing per operation?|¿Cuál es el tiempo esperado si cada operación de hash tarda tiempo constante?
Each element contributes one increment.|Cada elemento incrementa un contador.
How many keys for [a,b,a,c]?|¿Cuántas claves hay para [a,b,a,c]?
What is the worst case for auxiliary space?|¿Cuál es el peor caso de espacio auxiliar?
Stacks and balanced input|Pilas y delimitadores equilibrados
Maintain last-in, first-out order.|Valida delimitadores anidados con una pila.
Use a mutable list as a stack to validate parentheses and square brackets. Reject early closing symbols.|Usa una lista mutable como pila para validar paréntesis y corchetes. Rechaza cierres prematuros.
Which opener must a closer match?|¿Con qué apertura debe coincidir un cierre?
Remove the last opener only after checking its type.|Verifica el tipo antes de quitar la última apertura.
Maximum stack depth for (([]))?|¿Qué profundidad máxima alcanza la pila para (([]))?
Why is counting symbols insufficient?|¿Por qué no basta con contar símbolos?
Binary search|Búsqueda binaria
Halve a sorted search interval.|Mantén un intervalo de búsqueda semiabierto.
Find the first index whose value is at least the target. Return size when absent. Use a half-open interval.|Busca el primer índice cuyo valor sea mayor o igual al objetivo. Si no existe, devuelve el tamaño. Usa un intervalo semiabierto.
If a[mid] equals target, what preserves the first match?|Si a[mid] es igual al objetivo, ¿cómo conservas la primera coincidencia?
Keep the candidate boundary while excluding larger indices.|Conserva el límite candidato y descarta índices mayores.
Worst-case search time on an array? Use Big O.|¿Cuál es el peor tiempo de búsqueda en un arreglo? Usa notación O grande.
Which invariant guarantees termination?|¿Qué invariante garantiza que el proceso termina?
Two pointers|Dos punteros
Move two indices through sorted data.|Recorre un arreglo ordenado desde ambos extremos.
Find whether two different entries in a sorted Int list sum to a target. Use Long for addition.|Determina si dos posiciones distintas de una lista ordenada de Int suman el objetivo. Suma con Long.
If the sum is too small, what moves?|Si la suma es demasiado pequeña, ¿qué cambia?
A smaller right value cannot raise the sum.|Reducir el valor de la derecha no aumenta la suma.
Can one element be used twice here?|¿Puedes usar el mismo elemento dos veces?
Why must the input be sorted?|¿Por qué debe estar ordenada la entrada?
Value objects|Objetos de valor
Model equality and copying.|Modela valores y crea copias.
Define a Money data class with currency and cents in its primary constructor. Copy with a new amount.|Define una data class Money con moneda y centavos en el constructor primario. Cópiala con otro importe.
What does generated copy do with nested objects?|¿Qué hace el método copy generado con los objetos anidados?
Generated members use primary constructor properties.|Los miembros generados usan las propiedades del constructor primario.
Does == check structural equality in Kotlin?|¿Comprueba == la igualdad estructural en Kotlin?
How could shared mutable state break a map key?|¿Cómo afectaría el estado mutable compartido a una clave de mapa?
Interfaces and composition|Interfaces y composición
Isolate a dependency behind a contract.|Inyecta una dependencia intercambiable.
Inject a RateSource into a converter. Test it with a fixed multiplier instead of a network call.|Inyecta RateSource en un conversor. Pruébalo con un multiplicador fijo sin llamar a la red.
Where should a required dependency arrive?|¿Dónde debe recibirse una dependencia obligatoria?
Make the dependency visible when the converter is created.|Haz visible la dependencia al crear el conversor.
Which Kotlin keyword declares a contract with multiple implementations?|¿Qué palabra clave de Kotlin declara un contrato con varias implementaciones?
What makes the fake interchangeable?|¿Por qué se puede sustituir el servicio por una implementación de prueba?
Lambdas and pipelines|Lambdas y transformaciones
Compose filter and map.|Encadena filtros y transformaciones.
Filter positive cents and double each surviving amount using a pipeline.|Filtra los importes positivos en centavos y duplica cada importe restante en una cadena de operaciones.
Which operation can change the element type?|¿Qué operación puede cambiar el tipo del elemento?
A predicate decides membership. A transformation constructs a result.|Un predicado decide qué conservar. Una transformación construye un resultado.
How many items survive filter { it > 0 } on [0,1,2]?|¿Cuántos elementos sobreviven a filter { it > 0 } sobre [0,1,2]?
When would changing operation order affect results?|¿Cuándo cambiaría el resultado al alterar el orden?
Higher-order functions|Funciones de orden superior
Pass a pricing rule as a function.|Recibe una función como argumento.
Implement quote(amount, rule) where rule maps Int to Int. Apply the rule once and clamp the result at zero.|Implementa quote(amount, rule). La regla transforma Int en Int. Aplícala una vez y limita el resultado a un mínimo de cero.
Which type accepts a transformation?|¿Qué tipo acepta una transformación?
Describe the input and output types independently.|Describe por separado los tipos de entrada y salida.
How many arguments does () -> Int take?|¿Cuántos argumentos recibe () -> Int?
Where should rounding belong?|¿Dónde debería hacerse el redondeo?
Payment summary|Resumen de pagos
Combine grouping and transformations in a pure function.|Combina filtrado, deduplicación y agrupación.
Build a Kotlin summary of successful payments by currency. Deduplicate by first successful ID before summing. Return sorted currency totals.|Resume los pagos exitosos por moneda en Kotlin. Conserva el primer pago exitoso de cada ID antes de sumar. Ordena los totales por moneda.
Which step must precede deduplication here?|¿Qué paso debe ocurrir antes de eliminar duplicados?
A failed attempt must leave the ID eligible.|Si un intento falla, su ID debe seguir siendo válido.
How many entries for three distinct USD payments after grouping by currency?|¿Cuántas entradas quedan al agrupar tres pagos distintos en USD por moneda?
How do you guard against overflow?|¿Cómo evitas el desbordamiento?
Coroutine scopes|Ámbitos de corrutinas
Tie work to a parent lifecycle.|Controla la vida de corrutinas hijas.
In a suspending function use coroutineScope to launch two children. Record when the caller regains control.|En una función suspendible usa coroutineScope para lanzar dos corrutinas hijas. Registra cuándo recupera el control quien llamó a la función.
Which builder starts a child without a result value?|¿Qué constructor inicia una corrutina hija sin valor de retorno?
Use a builder for fire-and-join work. A Deferred also implements Job.|Usa un constructor para iniciar una tarea y esperar su fin. Deferred también implementa Job.
Does delay block the worker thread?|¿Bloquea delay el hilo de trabajo?
What changes with an independent scope?|¿Qué cambia con un ámbito independiente?
Concurrent lookups|Consultas concurrentes
Overlap independent suspending calls.|Superpón tareas independientes.
Start two async requests inside coroutineScope and await both results. Compare elapsed virtual time to sequential calls.|Inicia dos solicitudes async dentro de coroutineScope y espera ambos resultados. Compara el tiempo virtual con el de llamadas secuenciales.
What allows overlap?|¿Qué permite superponer las solicitudes?
Await consumes a result that may already be computing.|await obtiene un resultado cuyo cálculo puede haber empezado.
Which Deferred method returns its result or throws?|¿Qué método de Deferred devuelve el resultado o lanza una excepción?
What if the second call needs the first result?|¿Qué pasa si la segunda llamada necesita el primer resultado?
Cancellation|Cancelación
Stop cooperative work without leaking resources.|Cancela una corrutina y libera recursos.
Launch a child that repeatedly calls delay inside try and records cleanup in finally. Cancel and join after the first tick.|Lanza una corrutina hija que llame repetidamente a delay dentro de try y registre la limpieza en finally. Tras el primer ciclo usa cancel y join.
What lets cancellation interrupt this loop?|¿Qué permite interrumpir este bucle al cancelar?
Cancellation is cooperative at cancellable suspension points.|La cancelación es cooperativa en los puntos de suspensión cancelables.
Which block handles cleanup even after cancellation?|¿Qué bloque ejecuta la limpieza incluso tras cancelar?
How would a CPU-bound loop observe cancellation?|¿Cómo detectaría la cancelación un bucle intensivo en CPU?
Thread visibility|Visibilidad entre hilos
Publish a stop signal safely.|Publica una señal de parada entre hilos.
On the JVM make a worker read a volatile stop flag. Set it from another thread and use a bounded join in a test.|En la JVM haz que un hilo lea una bandera de parada volatile. Actívala desde otro hilo y usa join con tiempo límite en la prueba.
What does volatile provide for the flag?|¿Qué garantiza volatile para la bandera?
A visible write alone cannot protect a sequence of operations.|Que una escritura sea visible no protege una secuencia de operaciones.
Is a volatile increment atomic?|¿Es atómico un incremento volatile?
Why can a passing stress test miss a visibility bug?|¿Por qué una prueba de estrés exitosa podría ocultar un error de visibilidad?
Lost updates|Actualizaciones perdidas
Protect shared read-modify-write operations.|Compara una carrera con una operación atómica.
Force two workers to read the same counter before writing using a barrier. Then replace the update with AtomicInteger.incrementAndGet and remove the barrier.|Usa una barrera para obligar a dos hilos a leer el mismo contador antes de escribir. Después usa AtomicInteger.incrementAndGet y quita la barrera.
Which operation is indivisible?|¿Qué operación es indivisible?
Draw each read and write on a timeline.|Dibuja cada lectura y escritura en una línea de tiempo.
Two workers each atomically add 500 to zero. Final count?|Dos hilos suman 500 cada uno de forma atómica a un contador en cero. ¿Cuál es el resultado?
When would a lock be better than one atomic variable?|¿Cuándo conviene un bloqueo en vez de una variable atómica?
Deadlock prevention|Prevención de interbloqueos
Enforce consistent lock ordering.|Ordena la adquisición de bloqueos.
Transfer units between two accounts. Acquire both locks by ascending unique ID. Handle self-transfers and reject overdrafts.|Transfiere unidades entre dos cuentas. Adquiere ambos bloqueos en orden ascendente de ID único. Maneja transferencias a la misma cuenta y rechaza sobregiros.
Which condition does ordering break?|¿Qué condición elimina el orden de adquisición?
Every transfer must agree on which account comes first.|Todas las transferencias deben coincidir en qué cuenta va primero.
For IDs 12 and 4, which locks first?|Para los ID 12 y 4, ¿cuál se bloquea primero?
How would you test liveness separately from correctness?|¿Cómo probarías por separado que el sistema avanza y que el resultado es correcto?
Strategy pattern|Patrón Strategy
Vary behavior by composition.|Encapsula algoritmos intercambiables.
Give a checkout interchangeable standard and premium discount policies. Keep the checkout independent of customer categories.|Implementa descuentos estándar y premium intercambiables. Mantén el proceso de compra independiente de las categorías de clientes.
What varies across strategies?|¿Qué cambia entre estrategias?
Move discount calculation behind a shared operation.|Expón el cálculo del descuento mediante una operación común.
Which pattern encapsulates interchangeable algorithms?|¿Qué patrón encapsula algoritmos intercambiables?
When would a lambda be sufficient?|¿Cuándo bastaría una lambda?
Observer pattern|Patrón Observer
Decouple event producers from subscribers.|Notifica a varios suscriptores.
Implement subscribe, unsubscribe and notify for payment events. Iterate over a snapshot so a listener can unsubscribe itself.|Implementa subscribe, unsubscribe y notify para eventos de pago. Recorre una copia para que un suscriptor pueda darse de baja al recibir el evento.
Which structure avoids mutation during traversal?|¿Qué estructura evita cambios durante el recorrido?
Separate membership changes from the current delivery.|Separa los cambios de suscripción de la entrega actual.
Which pattern supports one-to-many notifications?|¿Qué patrón permite notificaciones de uno a muchos?
What if one subscriber throws?|¿Qué ocurre si un suscriptor lanza una excepción?
Filtering and aggregation|Filtrado y agregación
Translate grouping into SQL.|Distingue el filtrado de filas del de grupos.
Given payments(user_id, cents, status), return each user's total paid cents. Keep totals above 100. Use WHERE for rows and HAVING for groups.|Con payments(user_id, cents, status), devuelve los centavos pagados por usuario. Conserva totales mayores a 100. Usa WHERE para filas y HAVING para grupos.
Which clause filters aggregated totals?|¿Qué cláusula filtra los totales agregados?
Group after selecting eligible rows.|Agrupa después de seleccionar las filas válidas.
Which aggregate adds cents?|¿Qué función de agregación suma los centavos?
How do null amounts affect your result?|¿Cómo afectan los importes nulos al resultado?
Outer joins|Uniones externas
Preserve users with no payments.|Conserva filas sin coincidencias.
Join users(id) to payments(id,user_id,status) to count paid payments per user. Put the status condition in ON. Count a non-null payment key.|Une users(id) y payments(id,user_id,status) para contar pagos exitosos por usuario. Incluye el estado en ON. Cuenta una clave de pago no nula.
Which join preserves all users on the left?|¿Qué unión conserva todos los usuarios de la izquierda?
An unmatched row has null payment columns.|Las columnas de pago de una fila sin coincidencia son nulas.
For one unmatched user what is COUNT(payments.id)?|¿Cuánto vale COUNT(payments.id) para un usuario sin coincidencias?
Why would COUNT(*) change the answer?|¿Por qué cambiaría la respuesta con COUNT(*)?
Service boundaries|Límites del servicio
Apply dependency injection in Spring Boot.|Aísla la lógica del acceso a datos.
In a Spring Boot project create a @Service with a constructor-injected PaymentRepository interface. Look up a payment or return absence. Unit test with a fake.|Crea un @Service en Spring Boot e inyecta la interfaz PaymentRepository por constructor. Busca un pago o devuelve ausencia. Usa una implementación de prueba.
Which dependency makes isolated testing easiest?|¿Qué dependencia facilita las pruebas aisladas?
Keep the service constructible in an ordinary test.|El servicio debe poder construirse en una prueba sencilla.
Do you need a Spring context to construct this service directly?|¿Necesitas un contexto de Spring para construir directamente el servicio?
Which behavior belongs outside the repository?|¿Qué comportamiento debería quedar fuera del repositorio?
Payments API|API de pagos
Connect an HTTP boundary to a query service.|Integra HTTP, servicios y SQL.
Build GET /users/{id}/total in Spring Boot with a controller, injected service and SQL repository. Return paid totals in cents and distinguish an absent user from zero payments.|Construye GET /users/{id}/total en Spring Boot con controlador, servicio inyectado y repositorio SQL. Devuelve el total pagado en centavos y distingue un usuario inexistente de uno sin pagos.
Which component should map absence to HTTP status?|¿Qué componente debe convertir la ausencia en un estado HTTP?
Keep HTTP decisions at the outer boundary.|Toma las decisiones HTTP en el límite externo.
What HTTP status represents an absent user here?|¿Qué estado HTTP representa aquí un usuario inexistente?
How would you verify the query independently?|¿Cómo verificarías la consulta de forma independiente?
Immutable Java values|Valores inmutables en Java
Defend against external mutation.|Protege los componentes de un record.
Write a Java record Receipt with a List of line items. Use immutable elements and copy the list in the compact constructor.|Crea un record Receipt de Java con una List de artículos. Usa elementos inmutables y copia la lista en el constructor compacto.
Which call creates an unmodifiable snapshot of a mutable list?|¿Qué llamada crea una copia no modificable de una lista mutable?
A view may still observe mutations to its backing collection.|Una vista puede reflejar modificaciones en la colección original.
Does a record automatically deep-copy its fields?|¿Un record copia automáticamente sus campos en profundidad?
What changes if a line item contains a mutable array?|¿Qué cambia si un artículo contiene un arreglo mutable?
Stream collectors|Colectores de streams
Group Java streams with collectors.|Agrupa flujos de Java con colectores.
Use groupingBy and summingLong to total cents by currency in Java. Compare the result with your Kotlin summary on unique paid inputs.|Usa groupingBy y summingLong para sumar centavos por moneda en Java. Compara con el resumen de Kotlin usando pagos exitosos únicos.
Which collector partitions by an arbitrary key?|¿Qué colector agrupa por una clave arbitraria?
Use a classifier with a downstream collector.|Combina un clasificador con un colector posterior.
Which terminal operation accepts a Collector?|¿Qué operación terminal acepta un Collector?
Why avoid mutating a shared map in parallel?|¿Por qué evitar modificar un mapa compartido en paralelo?
Executor lifecycle|Ciclo de vida del ejecutor
Bound task parallelism and shut down cleanly.|Limita el paralelismo y cierra el ejecutor.
Submit four Callable tasks to a fixed two-thread executor. Collect results in submission order and shut down in finally.|Envía cuatro tareas Callable a un ejecutor fijo de dos hilos. Recoge resultados en orden de envío y ciérralo en finally.
What holds a pending submitted result?|¿Qué representa un resultado pendiente de una tarea enviada?
Keep handles returned by submit and inspect each one.|Conserva los objetos devueltos por submit y revisa cada uno.
Which Future method waits and retrieves the result?|¿Qué método de Future espera y recupera el resultado?
How would you bound queued work as well?|¿Cómo limitarías también la cola de trabajo?
Ownership and borrowing|Propiedad y préstamos
Borrow data without consuming it.|Usa datos prestados sin consumirlos.
Write byte_len taking &str and returning usize. Call it twice on a borrowed String and print the original.|Escribe byte_len para recibir &str y devolver usize. Llámala dos veces con un String prestado e imprime el original.
What does &str provide?|¿Qué proporciona &str?
Accept the smallest read-only view you need.|Acepta la vista de solo lectura más pequeña que necesites.
Which keyword marks a mutable binding?|¿Qué palabra clave indica un enlace mutable?
Why might character count differ from length?|¿Por qué el número de caracteres puede diferir de la longitud?
Enums and matching|Enumeraciones y patrones
Handle absence exhaustively.|Maneja exhaustivamente la ausencia.
Match an Option<i64> to render missing or the amount as text. Preserve zero.|Usa match con Option<i64> para mostrar missing o el importe como texto. Conserva el cero.
Which variant represents absence?|¿Qué variante representa la ausencia?
Match the shape before extracting the value.|Identifica la variante antes de extraer el valor.
Which variant wraps a present value in Option?|¿Qué variante contiene un valor presente en Option?
When would Result convey more information?|¿Cuándo aportaría más información Result?
Recoverable errors|Errores recuperables
Propagate parse failures.|Propaga errores de conversión.
Parse a list of strings into i64 amounts and return a Result with their sum. Use ? to propagate the first parse failure.|Convierte cadenas en importes i64 y devuelve un Result con la suma. Usa ? para propagar el primer error.
Which operator propagates a compatible error?|¿Qué operador propaga un error compatible?
Keep the enclosing function fallible.|La función que lo contiene debe poder devolver un error.
Which variant holds a successful Result?|¿Qué variante contiene un Result exitoso?
How would you add the failing line number?|¿Cómo añadirías el número de la línea que falló?
Byte order|Orden de bytes
Decode a fixed-width binary field.|Decodifica un campo binario de ancho fijo.
Read the first two bytes of a slice as a big-endian u16. Return None on short input.|Lee los primeros dos bytes de un segmento como u16 en orden big-endian. Devuelve None si faltan datos.
Which byte is most significant in big-endian order?|¿Qué byte es el más significativo en big-endian?
The first byte contributes multiples of 256.|El primer byte aporta múltiplos de 256.
What decimal value does [0,9] encode?|¿Qué valor decimal codifica [0,9]?
How can you avoid indexing past the end?|¿Cómo evitarías acceder fuera del segmento?
Concurrent ledger|Libro contable concurrente
Combine message passing, ownership and deterministic tests.|Combina mensajes, propiedad y pruebas deterministas.
Build a Rust CLI that accepts ID and cents records from two producers via an mpsc channel. One consumer deduplicates identical records by ID and sums cents. Reject malformed lines and handle overflow.|Crea una CLI de Rust que reciba ID y centavos de dos productores por un canal mpsc. Un consumidor elimina registros idénticos por ID y suma los centavos. Rechaza líneas inválidas y controla el desbordamiento.
What permits the receiver iterator to terminate after draining?|¿Qué permite terminar al iterador del receptor tras vaciar el canal?
Give the consumer sole ownership of the ledger.|Da al consumidor la propiedad exclusiva del libro contable.
How many active senders should remain after shutdown?|¿Cuántos emisores activos deben quedar tras el cierre?
How would conflicting amounts for one ID change determinism?|¿Cómo afectarían al determinismo importes distintos para el mismo ID?`)
add(`Read the room|Explora el entorno
Print your starting directory, then list hidden files in your home folder. Find .profile.|Muestra tu directorio inicial y luego enumera sus archivos ocultos. Encuentra .profile.
pwd prints the current path. Add -a to a directory listing.|pwd imprime la ruta actual. Usa -a para incluir nombres ocultos.
A leading dot hides a name from a default listing. It does not restrict access.|Un punto inicial oculta el nombre en el listado predeterminado, pero no restringe el acceso.
Follow the path|Sigue la ruta
Enter the payments project in ~/projects and print config.env. Stay in that directory.|Entra en el proyecto payments de ~/projects y muestra config.env. Quédate en ese directorio.
Use tree to explore. cd changes how relative paths resolve.|Usa tree para explorar. cd cambia cómo se resuelven las rutas relativas.
A relative path starts at your working directory. An absolute path starts at /.|Las rutas relativas parten del directorio actual. Las absolutas empiezan en /.
Build a workspace|Prepara tu espacio
Create ~/lab and put a copy of the project config.env inside it. Keep the original.|Crea ~/lab y copia allí config.env del proyecto. Conserva el original.
Make the destination directory first. cp takes a source and a destination.|Primero crea el directorio de destino. cp recibe origen y destino.
You can now edit the copy without changing the project.|Ya puedes editar la copia sin modificar el proyecto.
Find the logs|Busca registros
Search /var for just the files ending in .log using find.|Busca en /var solo los archivos terminados en .log con find.
Quote the wildcard so find receives the pattern.|Pon el comodín entre comillas para que find reciba el patrón.
Quoting prevents the shell from expanding a wildcard before find runs.|Las comillas impiden que el intérprete expanda el comodín antes de ejecutar find.
Grant execution|Concede permiso de ejecución
Give only the owner execute permission on the supplied check.sh, keeping its read and write bits intact. Run it.|Añade permiso de ejecución solo al propietario de check.sh sin cambiar los permisos de lectura y escritura. Ejecútalo.
Inspect the current mode with stat. u+x changes only the owner bit.|Inspecciona los permisos con stat. u+x cambia solo el permiso de ejecución del propietario.
744 gives the owner read, write and execute rights. Others retain read access.|744 permite al propietario leer, escribir y ejecutar. Los demás solo pueden leer.
Write a handoff|Deja una nota
Save two lines in ~/notes/shift.txt. Write payments on line one and ready on line two.|Guarda dos líneas en ~/notes/shift.txt. Escribe payments en la primera y ready en la segunda.
Use > once, then >> to append. $TEAM expands to the team name.|Usa > una vez y luego >> para añadir. $TEAM contiene el nombre del equipo.
Redirection sends standard output into a file. A second > would erase the first line.|La redirección envía la salida estándar a un archivo. Usar > de nuevo borraría la primera línea.
Measure failures|Cuenta los fallos
Filter ERROR records from /var/log/api.log and pipe the result to wc to count lines.|Filtra los registros ERROR de /var/log/api.log y pasa el resultado a wc para contar líneas.
Compare the input and output row counts for grep and wc.|Compara las líneas de entrada y salida de grep y wc.
Three records become one summary line. A pipe passes output to the next command as input.|Tres registros se convierten en una línea de resumen. Una tubería pasa la salida al siguiente comando.
Group causes|Agrupa las causas
Count each distinct error cause in api.log with uniq. Output one row per cause, including the frequency.|Cuenta cada causa de error en api.log con uniq. Muestra una fila por causa con su frecuencia.
Filter errors, extract field 3 using spaces, then sort before counting.|Filtra errores, extrae el tercer campo usando espacios y ordena antes de contar.
uniq only merges adjacent matches. Sorting brings repeated causes together.|uniq solo combina coincidencias adyacentes. Ordenar reúne las causas repetidas.
Locate a listener|Localiza un puerto
List processes, check which port the API listens on and request its /health endpoint on localhost.|Lista los procesos, identifica el puerto de la API y consulta /health en localhost.
Use ps, ss and curl. Match the port to the project config.|Usa ps, ss y curl. Compara el puerto con la configuración del proyecto.
A running process can exist without a listening socket. HTTP tests one more layer.|Un proceso en ejecución puede no estar escuchando. HTTP comprueba una capa más.
Recover the API|Recupera la API
Inspect the API journal, bring the stopped service back and confirm a healthy HTTP response.|Revisa el registro de la API, inicia el servicio detenido y comprueba que la respuesta HTTP indique que está operativo.
Read journalctl by unit, start api with systemctl, then use curl.|Usa journalctl por unidad, inicia api con systemctl y prueba con curl.
Starting the service restores the listener. Check the endpoint before declaring recovery.|Al arrancar el servicio se restablece la escucha. Verifica el endpoint antes de declarar la recuperación.
Repair a container|Repara un contenedor
List stopped containers, read the broker logs, restart it with Docker and confirm the API returns UP.|Lista los contenedores detenidos, lee los registros del broker, reinícialo con Docker y confirma que la API devuelve UP.
docker ps hides stopped containers unless you add -a.|docker ps oculta los contenedores detenidos salvo que añadas -a.
The API was reachable while its dependency was down. Health checks can reveal partial failure.|La API respondía aunque su dependencia estaba caída. Una comprobación de estado permite detectar fallos parciales.
Size a connection pool|Dimensiona las conexiones
Run load 300 20 12 100. Then change only the slot count to find the smallest pool with no waiting after five seconds.|Ejecuta load 300 20 12 100. Cambia solo el número de conexiones hasta hallar el mínimo sin esperas tras cinco segundos.
Multiply cache misses per second by query time in seconds.|Multiplica los fallos de caché por segundo por la duración de la consulta en segundos.
At 240 misses per second and 100 ms per query, 24 slots just keep up. Bursts would need headroom.|Con 240 fallos por segundo y consultas de 100 ms, 24 conexiones apenas bastan. Los picos requieren margen.
Trace Kafka delivery|Rastrea entregas en Kafka
Publish three events. Inspect their trace. Drain two jobs and leave one pending.|Publica tres eventos. Observa la traza. Procesa dos tareas y deja una pendiente.
Use events publish, events trace and events drain. Processing is manual here.|Usa events publish, events trace y events drain. Aquí el procesamiento es manual.
A successful publish does not imply the consumer has finished. Pending work measures that gap.|Publicar con éxito no garantiza que el consumidor haya terminado. Las tareas pendientes reflejan esa diferencia.
Compare NATS delivery|Compara entregas en NATS
The worker is offline. Publish two via Core NATS, then switch to JetStream and publish two more. Start the worker and drain the backlog.|El procesador está desconectado. Publica dos eventos con Core NATS, cambia a JetStream y publica dos más. Inicia el procesador y vacía la cola.
Use events use jetstream while the worker is still offline.|Usa events use jetstream mientras el procesador siga desconectado.
Core NATS missed the offline subscriber. The configured JetStream consumer could catch up.|El suscriptor perdió los mensajes de Core NATS. El consumidor configurado en JetStream pudo recuperarlos.
Capstone · Receipt incident|Proyecto final · Incidente de recibos
Recover four pending RabbitMQ receipts. Inspect the backlog and worker journal, restore processing, then save the healthy /health response with zero pending to ~/report.json.|Recupera cuatro recibos pendientes en RabbitMQ. Revisa la cola y el registro del procesador, restablece el servicio y guarda la respuesta de /health sin pendientes en ~/report.json.
Check events status and journalctl before restarting the worker. Drain the queue before saving the response.|Consulta events status y journalctl antes de reiniciar el procesador. Vacía la cola antes de guardar la respuesta.
Recovery requires evidence of consumption. A healthy API alone cannot prove that receipts were processed.|Verifica que se consumieron los mensajes. El estado de la API por sí solo no demuestra que se procesaran los recibos.`)
add(`Terminal lab|Laboratorio de terminal
Practice in an isolated Linux simulation. Files and services stay in this tab.|Practica en una simulación de Linux aislada. Los archivos y servicios se quedan en esta pestaña.
Choose a terminal mission|Elige una misión de terminal
Free practice|Práctica libre
Guided path|Ruta guiada
Reset session|Reiniciar sesión
Terminal command|Comando de terminal
Type a command or help|Escribe un comando o help
Run ↵|Ejecutar ↵
Linux basics|Fundamentos de Linux
Text pipelines|Tuberías de texto
Service operations|Gestión de servicios
Distributed systems|Sistemas distribuidos
Related reading|Lectura relacionada
Reveal example|Ver ejemplo
✓ Mission complete|✓ Misión completada
Next mission →|Siguiente misión →
Free practice →|Práctica libre →
Run one command at a time or chain them with &&.|Ejecuta un comando a la vez o encadénalos con &&.
Recall challenge · Try without hints.|Reto de memoria · Inténtalo sin pistas.
Try help followed by the command name to check its syntax.|Escribe help y el nombre del comando para ver su sintaxis.
Check the exit status below. A search with no matches returns 1.|Comprueba el código de salida. Una búsqueda sin coincidencias devuelve 1.
Command finished. Check the goal for remaining steps.|Comando terminado. Consulta el objetivo para ver qué falta.
Sandbox|Entorno de práctica
Explore with tree, inspect /var/log, or stop a worker and observe a backlog.|Explora con tree, revisa /var/log o detén un procesador y observa cómo crece la cola.
Try events use nats and repeat. What survives downtime?|Prueba events use nats y repite. ¿Qué se conserva durante la caída?
Open visual message lab →|Abrir laboratorio de mensajes →
Command trace|Traza de comandos
Run a pipeline to see a sample of each stage’s output and its exit status. Zero means success.|Ejecuta una tubería para ver la salida y el código de cada etapa. Cero indica éxito.
Command reference|Referencia de comandos
Choose a command to put it in the prompt. Use ↑ and ↓ for history or Tab to complete a command. Type man followed by its name for syntax.|Elige un comando para insertarlo. Usa ↑ y ↓ para consultar el historial o Tab para completar un comando. Escribe man y su nombre para ver la sintaxis.
This shell supports selected flags, literal grep searches and the supplied check.sh script. Docker and systemctl control the same practice services. Codepath’s events and load commands use teaching models. Trace IDs restart per batch. No external network, package installs or host access.|Este intérprete admite opciones seleccionadas, búsquedas literales con grep y el script check.sh incluido. Docker y systemctl controlan los mismos servicios simulados. events y load son modelos didácticos. Los ID se reinician por lote. No hay red externa, instalación de paquetes ni acceso al equipo.
Progress is saved on this browser. Each mission starts fresh. Free practice keeps its session until you reload or reset.|El progreso se guarda en este navegador. Cada misión empieza desde cero. La práctica libre conserva su sesión hasta que recargues o reinicies.
Your progress now flags this concept for review. Use the short recall question to check your understanding.|El concepto queda pendiente de repaso. Comprueba tu comprensión con la pregunta corta.
Previously missed|Con errores previos
yes|sí
First match|La primera coincidencia
Last match|La última coincidencia
Both|Ambas
Most recent unmatched|La última sin pareja
Oldest unmatched|La primera sin pareja
Any opener|Cualquier apertura
Left index increases|Aumenta el índice izquierdo
Right index decreases|Disminuye el índice derecho
Both indices reset|Se reinician ambos índices
Shares references|Comparte referencias
Deep clones them|Crea copias profundas
Drops them|Los elimina
Global registry|Registro global
Hidden singleton|Singleton oculto
Filter successes|Filtrar pagos exitosos
Sort currencies|Ordenar monedas
Sum amounts|Sumar importes
Start both before awaiting|Iniciar ambas antes de esperar
Await each immediately|Esperar cada una de inmediato
Use Thread.sleep first|Usar primero Thread.sleep
Suspending delay|Suspensión con delay
An empty loop|Un bucle vacío
Reading a constant|Leer una constante
Visibility|Visibilidad
Compound atomicity|Atomicidad compuesta
Fair scheduling|Planificación equitativa
Circular wait|Espera circular
Mutual exclusion|Exclusión mutua
Algorithm|Algoritmo
Object identity only|Solo la identidad del objeto
Database schema|Esquema de la base de datos
Snapshot|Copia instantánea
Shared live iterator|Iterador compartido en vivo
Single global listener|Un único oyente global
Repository interface|Interfaz de repositorio
Static database connection|Conexión estática a la base de datos
Hard-coded HTTP client|Cliente HTTP fijo en el código
Controller|Controlador
SQL driver|Controlador SQL
Value object|Objeto de valor
Borrowed string slice|Segmento de cadena prestado
Owned growable buffer|Búfer propio ampliable
Exclusive mutable access|Acceso mutable exclusivo
First|Primero
Last|Último
Neither|Ninguno
Drop every sender|Liberar todos los emisores
Drop one sender|Liberar un emisor
Clone the receiver|Clonar el receptor
Correct totals per currency|Totales correctos por moneda
Duplicate and failed IDs covered|Cobertura de ID duplicados y fallidos
Input remains unchanged|Entrada sin cambios
Explain time and space costs|Explica el costo en tiempo y espacio
HTTP cases pass|Los casos HTTP pasan
SQL integration test covers missing rows|La prueba de integración SQL cubre filas ausentes
Service tested with a fake|Servicio probado con una implementación de prueba
Explain transaction and error boundaries|Explica los límites transaccionales y de errores
Duplicate and invalid cases tested|Casos duplicados e inválidos probados
Checked arithmetic handles overflow|Aritmética con control de desbordamiento
All workers join without hanging|Todos los hilos terminan sin bloquearse
Compare ownership with JVM synchronization|Compara la propiedad con la sincronización de la JVM
Clients|Clientes
Database|Base de datos
Load balancer|Balanceador
Cache|Caché
Queue|Cola
Worker|Procesador
Key router|Enrutador por clave
Read replica|Réplica de lectura
Primary|Principal
Unique key|Clave única
Ledger|Libro contable
Relay|Publicador
Kafka topic|Tema de Kafka
Rate limiter|Limitador de tasa
Partner|Proveedor
Bounded pool|Grupo limitado
Receipt store|Almacén de recibos
Safe consumer|Consumidor seguro
Payment API|API de pagos
Read API|API de lectura
Origin|Origen
Empty slot|Posición vacía
Order|Pedido
Inventory|Inventario
Payment|Pago
Shipping|Envío
Normal traffic|Tráfico normal
API A down|API A caída
API B down|API B caída
No lag|Sin retraso
Balanced IDs|ID equilibrados
Hot account|Cuenta de alta demanda
Healthy partner|Proveedor disponible
Partner timeout|Tiempo de espera agotado
Recovery probe|Prueba de recuperación
One submission|Un envío
Two retries|Dos reintentos
Conflicting amount|Importe en conflicto
Normal commit|Confirmación normal
Crash after commit|Caída tras confirmar
Crash after publish|Caída tras publicar
Relay restart|Reinicio del publicador
Triple delivery|Entrega triple
Backend and data|Backend y datos
Kotlin and the JVM|Kotlin y la JVM
Networks and deployment|Redes y despliegue
Programming foundations|Fundamentos de programación
Rust and systems|Rust y sistemas
Tools and interviews|Herramientas y entrevistas
Web and mobile|Web y móvil`)
add(`Survive a traffic spike|Resiste un pico de tráfico
Load balancing|Balanceo de carga
Handle 90 requests/s even if either API server fails. Spend at most 9 credits. The entry point costs 1 credit. The database can serve 250/s.|Atiende 90 solicitudes/s incluso si falla uno de los servidores API. Dispones de 9 créditos. El punto de entrada cuesta 1 crédito y la base de datos admite 250 solicitudes/s.
Protect the catalog|Protege el catálogo
Caching|Almacenamiento en caché
A catalog receives 500 reads/s. Its origin supports 120/s. Validate requests before looking up cached items. Only misses should reach the origin.|El catálogo recibe 500 lecturas/s y el origen admite 120. Valida las solicitudes antes de consultar la caché. Solo los fallos de caché deben llegar al origen.
Absorb a burst of jobs|Absorbe una ráfaga de tareas
Queues and backpressure|Colas y contrapresión
Accept 300 receipt jobs now and process them over 10 seconds at 30/s. Acknowledge only after durable enqueue. No new jobs arrive during the drain.|Acepta 300 tareas de recibos y procesa 30 por segundo durante 10 segundos. Confirma la recepción solo después de guardarlas en una cola persistente. No llegan nuevas tareas durante ese tiempo.
Read your own transfer|Lee tu propia transferencia
Replication and consistency|Replicación y consistencia
The first path serves an immediate balance check after a write. The second path offloads historical reports that tolerate 3 seconds of lag. Test how the copy behaves at different lag values.|La primera ruta consulta el saldo inmediatamente después de una escritura. La segunda sirve informes históricos que toleran 3 segundos de retraso. Prueba diferentes retrasos de la réplica.
Split the account ledger|Divide el libro contable
Partitioning|Particionamiento
Split writes between two owners. Even account IDs go to the first store and odd IDs to the second. Repeated writes for one account must reach the same owner.|Distribuye las escrituras entre dos almacenes. Envía las cuentas con ID par al primero y las impares al segundo. Una cuenta siempre debe llegar al mismo almacén.
Stop a retry storm|Frena una tormenta de reintentos
Isolation and recovery|Aislamiento y recuperación
Reject excess inbound traffic before it reaches the API. When the partner repeatedly times out, stop outbound calls temporarily and probe for recovery.|Rechaza el exceso de tráfico antes de la API. Si el proveedor agota repetidamente el tiempo de espera, interrumpe temporalmente las llamadas y comprueba su recuperación.
Prevent a double debit|Evita un débito doble
Transactions and idempotency|Transacciones e idempotencia
A response is lost after commit. Two retries carry the same request ID. Validate the command and enforce uniqueness in the ledger transaction so only one debit posts.|Se pierde una respuesta después de confirmar. Dos reintentos usan el mismo ID. Valida el comando y garantiza un ID único dentro de la transacción para registrar un solo débito.
Publish after commit|Publica después de confirmar
Transactional outbox|Outbox transaccional
A payment commits just before a process crash. Keep a durable event in the same database transaction and publish it later to a replayable log.|Un pago se confirma justo antes de una caída. Guarda el evento en la misma transacción de base de datos y publícalo luego en un registro reproducible.
Bound database pressure|Limita la presión sobre la base de datos
Capacity planning|Planificación de capacidad
The database can serve 20 simultaneous queries. Cap in-flight calls after the API, and reject excessive bursts before the API. Start with 100 ms per query, then vary latency.|La base de datos admite 20 consultas simultáneas. Limita la concurrencia después de la API y rechaza las ráfagas excesivas antes. Empieza con 100 ms por consulta y cambia la latencia.
Ship reliable receipts|Entrega recibos de forma fiable
Capstone · Event delivery|Proyecto final · Entrega de eventos
Design a payment-to-receipt pipeline. Survive a crash after the payment commits, replay the event after a publisher restart and store one receipt despite duplicate delivery.|Diseña un flujo desde el pago hasta el recibo. Tolera una caída después de confirmar el pago, vuelve a publicar tras reiniciar el publicador y almacena un solo recibo aunque haya entregas duplicadas.`)
add(`Start with index zero as the earliest possible answer.|El índice cero es la primera respuesta posible.
High is exclusive. The answer can be the array length.|El límite high es exclusivo. La respuesta puede ser la longitud del arreglo.
There are still elements to inspect.|Aún quedan elementos por examinar.
The boundaries meet. No elements remain to check.|Los límites coinciden. No quedan elementos por revisar.
Exclude the midpoint and everything before it.|Descarta el punto medio y todo lo anterior.
Keep this index as a possible answer while searching left for duplicates.|Conserva este índice como candidato y busca duplicados a la izquierda.
No value qualifies. Return the length.|Ningún valor cumple la condición. Devuelve la longitud.
Check cache|Consultar caché
One second of traffic|Un segundo de tráfico
Each request asks for one item.|Cada solicitud pide un elemento.
Hits return immediately. Only misses request a connection.|Los aciertos se resuelven de inmediato. Solo los fallos requieren una conexión.
Schedule queries|Programar consultas
Database demand|Demanda de la base de datos
Capacity|Capacidad
Waiting at 5 s|En espera a los 5 s
Commit payment and outbox row|Confirmar pago y registro de outbox
Create payment event|Crear evento de pago
Producer acknowledgement|Confirmación al productor
Publish acknowledgement|Confirmación de publicación
Publisher confirm|Confirmación al publicador
Select one subscriber|Elegir un suscriptor
Route to receipts queue|Enviar a la cola de recibos
Record available to group|Registro disponible para el grupo
Ready for durable consumer|Listo para el consumidor persistente
Suppress duplicate|Descartar duplicado
Duplicate receipt written|Recibo duplicado guardado
Save receipt|Guardar recibo
Crash after database commit|Caída tras confirmar en la base de datos
Workers reconnect|Los procesadores se reconectan
No live receipts subscriber|Sin suscriptor de recibos conectado
Pending IDs|ID pendientes
none|ninguno
Run without breaker|Ejecutar sin circuit breaker
Run with breaker|Ejecutar con circuit breaker
Run without saga|Ejecutar sin saga
Run with saga|Ejecutar con saga
The browser calculates this example from your inputs.|El navegador calcula este ejemplo con tus datos.
Guided example with selected execution steps.|Ejemplo guiado con pasos de ejecución seleccionados.
Logical SQL stages. The database may choose a different physical plan.|Etapas lógicas de SQL. La base de datos puede elegir otro plan físico.
Declare attempts with val. Predict the product type before changing fee to 20L.|Declara attempts con val. Predice el tipo del producto antes de cambiar fee a 20L.`)
add(`Kotlin infers Int from the literal. The binding cannot be reassigned.|Kotlin infiere Int a partir del literal. La variable no se puede reasignar.
Bind the fee before using it in the expression.|Asigna la tarifa antes de usarla en la expresión.
Bind the arguments in parameter order.|Asigna los argumentos en el orden de los parámetros.
The guard fails. Execution stops before multiplication.|La validación falla. La ejecución se detiene antes de multiplicar.
Zero is allowed. Continue into the expression.|El cero está permitido. Se evalúa la expresión.
The last expression supplies the return value.|La última expresión proporciona el valor de retorno.
Read the balance once.|Lee el saldo una sola vez.
Negative balance matches. Skip the remaining checks.|El saldo es negativo. Omite las demás comprobaciones.
Nonnegative balance. Try the next branch.|El saldo no es negativo. Prueba la siguiente rama.
Zero matches exactly.|El valor es exactamente cero.
This is not zero.|El valor es distinto de cero.
Only positive balances reach the fallback.|Solo los saldos positivos llegan a la rama por defecto.
The nullable type allows both a number and null.|Este tipo admite tanto un número como null.
Null selects the fallback.|El valor null activa la alternativa.
A present value survives, even when it is zero.|Se conserva el valor presente, incluso si es cero.
Start with an empty accumulator.|Empieza con un acumulador vacío.
Keep this positive value.|Conserva este valor positivo.
Discard this value before mapping.|Descarta este valor antes de transformar.
Missing keys start at zero. Existing keys reuse their previous count.|Las claves nuevas empiezan en cero. Las demás conservan el conteo anterior.
Update just this key.|Actualiza solo esta clave.
Push the opener. It must close first.|Apila el símbolo de apertura. Debe cerrarse primero.
Pop the most recent unmatched opener.|Extrae la última apertura sin pareja.
Matching pair. Continue.|Los símbolos coinciden. Continúa.
Wrong type or empty stack.|Tipo incorrecto o pila vacía.
No later character can repair this prefix.|Ningún carácter posterior puede corregir este prefijo.
Parsing succeeds. The ? operator unwraps the number.|La conversión funciona. El operador ? extrae el número.
Parsing fails. The ? operator returns early.|La conversión falla. El operador ? devuelve el error de inmediato.
Only parsed amounts reach the sum.|Solo se suman los importes convertidos.
Positive value. Enter the addition.|El valor es positivo. Procede a sumar.
Skip the addition and move on.|Omite la suma y continúa.
Add the current value to the running total.|Añade el valor actual al total acumulado.
Filtering is complete. Map now visits only the survivors.|Terminó el filtrado. map solo recorre los elementos que pasaron el filtro.
Every opener must have been removed.|La pila debe quedar sin aperturas pendientes.
No items remain. Return the accumulated value.|No quedan elementos. Devuelve el valor acumulado.
Your progress now flags this concept for review. Use the short recall question to check your understanding.|El concepto queda pendiente de repaso. Responde la pregunta corta para comprobar tu comprensión.
12 and 3 → 36|12 y 3 → 36
[] → empty map|[] → mapa vacío
equal fields → equal values|campos iguales → valores iguales
copy keeps original amount unchanged|la copia conserva intacto el importe original
rate 2, amount 4 → 8|tasa 2, importe 4 → 8
rate 0 → 0|tasa 0 → 0
10 with half → 5|10 con la regla de la mitad → 5
3 with minus 5 → 0|3 con la regla de restar 5 → 0
failed A then successful A → count once|A fallido y luego A exitoso → contar una vez
USD 3, EUR 2 → EUR 2 then USD 3|USD 3, EUR 2 → EUR 2 y luego USD 3
empty → empty|vacío → vacío
both children finish before return|ambas corrutinas hijas terminan antes del retorno
cancel parent → children stop at suspension|cancelar la corrutina padre → las hijas se detienen al suspenderse
100 ms and 200 ms delays → about 200 ms|esperas de 100 ms y 200 ms → unos 200 ms
child failure → scope fails|falla una hija → falla el ámbito
cleanup runs once|la limpieza se ejecuta una vez
no ticks after join|no hay ciclos después de join
initial false → work starts|valor inicial false → comienza el trabajo
signal true → exits within timeout|señal true → termina dentro del plazo
two stale reads at 0 → final 1|dos lecturas de 0 sin actualizar → resultado 1
two atomic updates → 2|dos actualizaciones atómicas → 2
opposite transfers finish within timeout|las transferencias opuestas terminan dentro del plazo
combined balance stays constant|el saldo total permanece constante
self-transfer → unchanged|transferencia a la misma cuenta → sin cambios
100 standard → 100|100 estándar → 100
two subscribers → two calls|dos suscriptores → dos llamadas
self-removal → skipped next time|baja propia → sin aviso la próxima vez
paid 60 + paid 50 → 110|pagado 60 + pagado 50 → 110
paid 100 → excluded|pagado 100 → excluido
failed 200 → excluded|fallido 200 → excluido
no payments → 0|sin pagos → 0
only failed → 0|solo fallidos → 0
two paid → 2|dos pagos exitosos → 2
known ID → payment|ID conocido → pago
unknown ID → absent|ID desconocido → ausente
unknown user → 404|usuario desconocido → 404
known without payments → 200 and zero|usuario conocido sin pagos → 200 y cero
failed payments excluded|pagos fallidos excluidos
mutate original list → receipt unchanged|modificar la lista original → recibo intacto
accessor list rejects add|la lista devuelta rechaza add
empty → empty map|vacío → mapa vacío
at most two active tasks|como máximo dos tareas activas
failed task → observed exception|tarea fallida → excepción detectada
pool terminates|el grupo de hilos termina
original still usable|el original sigue disponible
duplicate ID and amount → applied once|ID e importe duplicados → aplicado una vez
malformed line → reported|línea inválida → error informado
all senders dropped → consumer exits|todos los emisores liberados → el consumidor termina
The payment and event share one local transaction. The relay can publish after commit.|El pago y el evento comparten una transacción local. El publicador puede enviar el evento tras la confirmación.
The producer creates an event. Its ID stays stable across delivery attempts.|El productor crea un evento. Su ID permanece estable en cada intento de entrega.
The producer chooses account ID modulo two. Each partition belongs to one member of the receipts group. Audit reads with its own group. This run uses manual commits, retained records and a restart with the same assignment.|El productor usa el ID de cuenta módulo dos. Cada partición pertenece a un miembro del grupo de recibos. Auditoría usa su propio grupo. Esta ejecución conserva los registros, confirma manualmente y mantiene la asignación al reiniciar.
One live member of the receipts queue group gets each message. Audit is an independent subscriber. Worker selection is an example, not a guaranteed order. There is no stored backlog, consumer ACK or automatic replay.|Cada mensaje llega a un miembro conectado del grupo de recibos. Auditoría es un suscriptor independiente. El orden de selección puede variar. No hay almacenamiento de pendientes, ACK del consumidor ni reproducción automática.
Two workers can pull from one durable consumer. Audit has its own durable consumer. Explicit ACKs and a short illustrative AckWait allow redelivery. The stream uses limits retention.|Dos procesadores pueden solicitar eventos al mismo consumidor persistente. Auditoría tiene el suyo. Los ACK explícitos y un AckWait breve permiten repetir la entrega. El flujo usa retención por límites.
A topic exchange routes payments.posted into predeclared durable queues. Receipts workers compete on one queue with manual ACKs. Audit has a separate binding. Closing a channel requeues its unacknowledged delivery.|Un exchange de tipo topic dirige payments.posted a colas persistentes ya declaradas. Los procesadores compiten por una cola con ACK manual. Auditoría tiene su propio enlace. Cerrar el canal devuelve a la cola la entrega sin confirmar.
The broker retried a delivery, but the database applied the effect once. Preserve the same event ID on retries.|El broker reintentó la entrega y la base de datos aplicó el efecto una sola vez. Conserva el ID del evento en los reintentos.
The broker retained work while workers were away. Compare the same outage with Core NATS.|El broker conservó las tareas pendientes durante la desconexión. Compara la misma caída con Core NATS.
The same event created two receipts. Enable idempotency and repeat the crash.|El mismo evento creó dos recibos. Activa la idempotencia y repite la caída.
Compare worker deliveries with audit copies. Workers share the work while an independent subscription can see every event.|Compara las entregas con las copias de auditoría. Los procesadores se reparten el trabajo y la suscripción independiente puede observar cada evento.
The write happened before this crash. A crash before the write could lose the effect. Core NATS will not retry it.|La escritura ocurrió antes de la caída. Si la caída fuera anterior, se podría perder el efecto. Core NATS no lo reintentará.
One account key targets one partition. Adding a second worker does not split that key. Try alternating accounts.|Cada clave de cuenta va a una sola partición. Añadir otro procesador no divide esa clave. Prueba alternando cuentas.
Recall on|Repaso el
Next review on|Próximo repaso el
. You have demonstrated this concept on a scheduled review.|. Demostraste tu dominio en un repaso programado.
1 unassisted passes|1 aprobación sin ayuda
1 attempts|1 intento
1 exercises|1 ejercicio
1 due now|1 pendiente
1 extensions|1 ampliación
1 pending|1 pendiente
1 saved|1 guardado
1 missed|1 perdido
1 deliveries|1 entrega
1 writes|1 escritura
1 copies|1 copia
Review due now|Repaso pendiente
1 rows|1 fila
Review due|Repaso pendiente`)
add(`Settings|Ajustes
Full screen|Pantalla completa
Changes apply at once and stay on this device.|Los cambios se aplican al momento y se quedan en este dispositivo.
Editor and console|Editor y consola
Default settings|Ajustes iniciales
Text size|Tamaño del texto
Line spacing|Espacio entre líneas
Compact|Compacto
Normal|Normal
Wide|Amplio
Colours|Colores
Automatic|Automático
Light|Claro
Dark|Oscuro
Symbol keys|Teclas de símbolos
Show|Mostrar
Hide|Ocultar
Indentation|Sangría
2 spaces|2 espacios
4 spaces|4 espacios
Long lines|Líneas largas
Scroll|Desplazar
Wrap|Ajustar al ancho
Line numbers|Números de línea
Close brackets and quotes|Cerrar llaves y comillas
Automatically|Automáticamente
By hand|A mano
Live run starts after|La ejecución en vivo empieza tras
Debugger speed|Velocidad del depurador
Slow|Lenta
Fast|Rápida
Prompt|Indicador
User and folder|Usuario y carpeta
Folder only|Solo la carpeta
$ only|Solo $
Console height|Altura de la consola
Low|Baja
High|Alta
Copied|Copiado
Not copied|No se copió
Tidy|Ordenar
Copy|Copiar
Copy output|Copiar salida
Clear|Limpiar
Breakpoint|Pausa en la línea
Breakpoints|Pausas
Keyboard shortcuts|Atajos de teclado
Run the program|Ejecutar el programa
Indent or move back the selected lines|Aumentar o reducir la sangría de las líneas elegidas
Turn the selected lines into comments, or back|Convertir las líneas elegidas en comentarios, o al revés
Set or remove a pause on this line|Poner o quitar una pausa en esta línea
Undo|Deshacer
Leave the editor with the keyboard|Salir del editor con el teclado
Tab leaves the editor now|Ahora Tab sale del editor
Complete a command, a file or a folder|Completar un comando, un archivo o una carpeta
Earlier commands. Type the first letters to find only those|Comandos anteriores. Escribe las primeras letras para ver solo esos
Clear the console|Limpiar la consola
Drop the line you are writing|Descartar la línea que escribes
Erase the line|Borrar la línea
Previous command|Comando anterior
Next command|Comando siguiente
Live IDE|IDE interactivo
Open live IDE|Abrir IDE interactivo
Choose a coding exercise|Elige un ejercicio de programación
Playground|Práctica libre
Experiment with a short Kotlin program.|Experimenta con un programa corto de Kotlin.
Live|En vivo
Run|Ejecutar
Indent|Indentar
Reset code|Restablecer código
Undo reset|Deshacer reinicio
Download .kt|Descargar .kt
Standard input|Entrada estándar
One value per line|Un valor por línea
Console|Consola
Debugger|Depurador
First step|Inicio
End|Fin
Select a line number to pause playback there. Change the code or input to rerun. The console follows the selected step.|Elige un número de línea para pausar ahí. Cambia el código o la entrada para volver a ejecutar. La consola sigue el paso seleccionado.
Example checks|Pruebas de ejemplo
Select a case to load its input. These checks are separate from lesson progress.|Elige un caso para cargar su entrada. Estas pruebas son independientes del progreso de la lección.
Supported Kotlin features|Funciones de Kotlin disponibles
This browser interpreter supports a Kotlin subset. It skips full type checking and uses safe integers. It cannot run imports, libraries, threads or coroutines.|Este intérprete admite un subconjunto de Kotlin. No verifica todos los tipos y usa enteros seguros. No ejecuta importaciones, bibliotecas, hilos ni corrutinas.
Use one statement per line or separate statements with semicolons. Each run stops after 500 trace events. Download Main.kt for a full Kotlin compiler.|Usa una instrucción por línea o sepáralas con punto y coma. El límite es de 500 eventos por ejecución. Descarga Main.kt para usar un compilador completo de Kotlin.
Saved locally|Guardado local
Session only|Solo en esta sesión
Failed|Falló
Expected|Esperado
Actual|Obtenido
Stopped|Detenido
Running…|Ejecutando…
Run to update|Ejecuta para actualizar
Printed|Impresión
Validation|Validación
Call|Llamada
Defined|Definición
Updated|Actualización
Returned|Retorno
Branch|Condición
Iteration|Iteración
Loop condition|Condición del bucle
Division by zero|División por cero
Missing input line|Falta una línea de entrada
Expected an integer|Se esperaba un entero
Step limit reached. Check your loop condition.|Límite de pasos alcanzado. Revisa la condición del bucle.`)
add(`Coding drills|Ejercicios de código
← Coding drills|← Ejercicios de código
completed|completados
due for review|pendientes de repaso
Browse all|Ver todos
Resume|Continuar
Start coding|Empezar a programar
Edit code|Editar código
Kotlin model · Explore this part of the lesson here. Use the target toolchain for the complete assignment.|Modelo en Kotlin · Explora esta parte de la lección aquí. Usa las herramientas del lenguaje correspondiente para la tarea completa.
Select a case to load its input. Submit to run extra checks and record your result.|Elige un caso para cargar su entrada. Envía tu solución para ejecutar pruebas adicionales y registrar el resultado.
2,000 Kotlin exercises. Combine a calculation, a filter and a report. Each exercise has separate code, tests and review dates.|2000 ejercicios de Kotlin. Combina un cálculo, un filtro y un informe. Cada ejercicio tiene su propio código, pruebas y fechas de repaso.
Search by title or number|Buscar por título o número
Calculation|Cálculo
Filter|Filtro
Report|Informe
All calculations|Todos los cálculos
All filters|Todos los filtros
All reports|Todos los informes
All levels|Todos los niveles
All progress|Todos los estados
Difficulty|Dificultad
Page|Página
matches|resultados
Input starts with the row count. Each row uses three lines, x and y from 1 to 24 and a tag from 0 to 3. Preserve order. Print 0 if no rows qualify.|La entrada comienza con el número de filas. Cada fila usa tres líneas, x e y entre 1 y 24 y una etiqueta de 0 a 3. Mantén el orden. Imprime 0 si ninguna fila cumple la condición.
Use prior for the previous input tag and seen for the number of retained rows.|Usa prior para la etiqueta de la fila anterior y seen para el número de filas aceptadas.
Which input would change the result if you applied the filter after the report?|¿Qué entrada daría un resultado distinto si aplicaras el filtro después del informe?
Submit solution|Enviar solución
Debug this case|Depurar este caso
Next exercise|Siguiente ejercicio
All rows|Todas las filas
Keep every row.|Conserva todas las filas.
Even tags|Etiquetas pares
Keep rows with an even tag, including zero.|Conserva las filas con etiqueta par, incluido el cero.
Priority|Prioridad
Keep rows with tag 2 or 3.|Conserva las filas con etiqueta 2 o 3.
Changes|Cambios
Keep the first row and each row whose tag differs from the preceding input row.|Conserva la primera fila y las que tengan una etiqueta diferente a la fila de entrada anterior.
Rising tags|Etiquetas crecientes
Skip the first row. Keep rows whose tag is greater than the preceding input tag.|Omite la primera fila. Conserva las filas cuya etiqueta supere a la anterior.
Peak|Máximo
Minimum|Mínimo
Mean|Promedio
Spread|Rango
Weighted total|Total ponderado
Alternating balance|Saldo alternado
Total ascent|Ascenso total
Print the sum of retained scores.|Imprime la suma de los valores aceptados.
Print the largest retained score.|Imprime el mayor de los valores aceptados.
Print the smallest retained score.|Imprime el menor de los valores aceptados.
Print the average retained score rounded down.|Imprime el promedio de los valores aceptados redondeado hacia abajo.
Print the maximum retained score minus the minimum.|Imprime el máximo menos el mínimo de los valores aceptados.
Multiply each retained score by its one-based position among retained rows. Print the sum.|Multiplica cada valor por su posición entre las filas aceptadas, comenzando en 1. Imprime la suma.
Add the first retained score, subtract the second and keep alternating. Print the resulting balance.|Suma el primer valor aceptado, resta el segundo y sigue alternando. Imprime el saldo.
Between consecutive retained scores, add only positive increases. Print the total increase.|Acumula solo los incrementos positivos entre valores aceptados consecutivos. Imprime el incremento total.
Accumulate each accepted score.|Acumula cada valor aceptado.
Track a running maximum.|Guarda el máximo encontrado hasta ahora.
Initialize from the first retained score.|Inicializa con el primer valor aceptado.
Divide by the number kept only after the loop.|Divide por el número de filas aceptadas al terminar el bucle.
Update both bounds on every accepted row.|Actualiza ambos límites en cada fila aceptada.
Skipped rows do not increase the weight.|Las filas omitidas no aumentan el peso.
Use the parity of the retained count before incrementing it.|Usa la paridad del contador antes de incrementarlo.
Compare with the last accepted score and ignore decreases.|Compara con el último valor aceptado e ignora las disminuciones.
Invoice|Factura
Charge x cents per unit for y units.|Cobra x centavos por unidad por y unidades.
Combined balance|Saldo conjunto
Combine balances x and y.|Combina los saldos x e y.
Reconciliation|Conciliación
Find the absolute difference between x and y.|Calcula la diferencia absoluta entre x e y.
Shared capacity|Capacidad compartida
Two stages can process x and y items. Find the smaller capacity.|Dos etapas procesan x e y elementos. Calcula la capacidad menor.
Parallel requests|Solicitudes paralelas
Two calls start together and take x and y ms. Find the completion time.|Dos llamadas empiezan juntas y tardan x e y ms. Calcula cuándo terminan ambas.
Packing|Empaque
Pack x items into boxes of capacity y. Count full boxes only.|Agrupa x elementos en cajas de capacidad y. Cuenta solo las cajas llenas.
Paging|Paginación
Find pages needed for x records with y records per page. Include a partial page.|Calcula las páginas necesarias para x registros con y por página. Incluye la página incompleta.
Remainders|Residuos
After making full groups of y out of x items, count the leftovers.|Forma grupos de y con x elementos y cuenta los sobrantes.
Rounded midpoint|Punto medio redondeado
Average x and y, rounding halves up.|Promedia x e y y redondea las mitades hacia arriba.
Excess demand|Exceso de demanda
Demand is x and capacity is y. Count requests that must wait.|La demanda es x y la capacidad es y. Cuenta las solicitudes que deben esperar.
Time budget|Tiempo disponible
A call takes x ms out of a budget of y. Return unused time, never negative.|Una llamada consume x ms de un presupuesto de y. Calcula el tiempo restante, con mínimo cero.
Bulk discount|Descuento por volumen
Charge x per unit for y units. At 10 or more units subtract one fifth of the total, rounded down.|Cobra x por cada una de y unidades. Desde 10 unidades resta la quinta parte del total redondeada hacia abajo.
Two rates|Dos tarifas
Bill the first five units of x at y each. Bill extra units at double rate.|Cobra las primeras cinco unidades de x a precio y. Las adicionales cuestan el doble.
Transfer fee|Comisión de transferencia
Charge a fixed y cents plus 5% of x cents rounded up.|Cobra y centavos fijos más el 5 % de x redondeado hacia arriba.
Currency conversion|Conversión de moneda
Convert x using a rate of y tenths. Round to the nearest integer, halves up.|Convierte x con una tasa de y décimas. Redondea al entero más cercano y las mitades hacia arriba.
Weighted quote|Cotización ponderada
Average three copies of x with one copy of y. Round down.|Promedia tres copias de x y una de y. Redondea hacia abajo.
Square distance|Distancia al cuadrado
Compute the squared distance from (0,0) to (x,y).|Calcula la distancia al cuadrado desde (0,0) hasta (x,y).
Border|Borde
Count unit edges around a rectangle of width x and height y.|Cuenta las aristas unitarias del perímetro de un rectángulo de ancho x y altura y.
Grid interior|Interior de la cuadrícula
Count interior grid points of a rectangle with side lengths x and y. Exclude the boundary.|Cuenta los puntos interiores de coordenadas enteras de un rectángulo de lados x e y. Excluye el borde.
Row addresses|Dirección por fila
A grid has 32 columns. Convert one-based row x and column y to a zero-based linear index.|Una cuadrícula tiene 32 columnas. Convierte la fila x y la columna y, ambas desde 1, en un índice lineal desde 0.
Interval sum|Suma de intervalo
Sum all integers between x and y inclusive in either order.|Suma los enteros entre x e y, incluidos ambos extremos, en cualquier orden.
Pair count|Conteo de pares
Count unordered pairs of distinct positions among x + y positions.|Cuenta pares sin orden de posiciones distintas entre x + y posiciones.
Cross team|Equipos
Count pairs within each team of size x and y separately, then add the two counts.|Cuenta los pares dentro de cada equipo de tamaños x e y por separado y suma ambos conteos.
Arithmetic series|Serie aritmética
Sum y consecutive integers starting at x.|Suma y enteros consecutivos a partir de x.
Tile padding|Relleno
Count empty cells needed to round x up to a multiple of y. Return zero for an exact fit.|Calcula las celdas vacías necesarias para completar el siguiente múltiplo de y desde x. Si ya es múltiplo devuelve cero.
Clock distance|Distancia horaria
On a 24-hour clock find hours forward from x to y. Equal times mean zero.|En un reloj de 24 horas calcula las horas hacia adelante de x a y. Si coinciden devuelve cero.
Shortest route|Ruta más corta
Positions x and y lie on a 24-position ring. Find the shorter circular distance.|En un anillo de 24 posiciones calcula la menor distancia circular entre x e y.
Time decoding|Conversión de tiempo
Convert x hours and y minutes into total minutes.|Convierte x horas e y minutos a minutos totales.
High byte|Byte alto
Decode x as the high byte and y as the low byte of an unsigned integer.|Decodifica x como byte alto e y como byte bajo de un entero sin signo.
Low byte|Byte bajo
Decode x as the low byte and y as the high byte of an unsigned integer.|Decodifica x como byte bajo e y como byte alto de un entero sin signo.
Bucket routing|Asignación a grupos
Combine key x and salt y using 31 times the key plus the salt. Return the remainder modulo 17.|Multiplica la clave x por 31 y añade y. Devuelve el residuo módulo 17.
Ring buffer|Búfer circular
Advance a cursor by y slots from zero-based slot x in a 32-slot ring.|Avanza y posiciones desde el índice x en un anillo de 32 posiciones numeradas desde cero.
Worker rounds|Rondas de trabajo
Each of y workers handles two jobs per round. Count rounds for x jobs.|Cada uno de los y procesadores realiza dos tareas por ronda. Cuenta las rondas para x tareas.
Oversubscription|Exceso de memoria
Each of x threads needs y MB. Count MB above a 64 MB limit, with zero as the minimum.|Cada uno de los x hilos necesita y MB. Calcula los MB que superan el límite de 64, con mínimo cero.
Retry delay|Espera de reintentos
There are x retries with delays y, 2y, 3y and so on. Compute the total wait.|Hay x reintentos con esperas de y, 2y, 3y y así sucesivamente. Calcula la espera total.
Snapshot fanout|Envío a suscriptores
Send x events to y listeners. One listener leaves after the first event. Count callbacks.|Envía x eventos a y suscriptores. Uno se retira tras el primer evento. Cuenta las notificaciones.
Batch receipts|Recibos por lote
Out of x payments each worth y, every third payment fails. Sum successful amounts.|De x pagos de importe y, cada tercer pago falla. Suma los importes exitosos.
Cache misses|Fallos de caché
There are x reads and every y-th read misses. Each miss costs 10 units and each hit costs 1. Compute total cost.|De x lecturas falla una de cada y. Cada fallo cuesta 10 y cada acierto cuesta 1. Calcula el costo total.
Shard replicas|Espacio por partición
Distribute x records evenly over y shards. Allocate equal space for every shard and count total slots needed.|Distribuye x registros uniformemente entre y particiones. Reserva el mismo espacio para todas y cuenta las posiciones totales.
Lock order|Orden de bloqueos
Encode a pair of lock IDs as the smaller ID times 32 plus the larger ID.|Codifica dos ID de bloqueo como el menor multiplicado por 32 más el mayor.
Common stride|Paso común
Find the greatest common divisor of x and y.|Calcula el máximo común divisor de x e y.
Synchronized timers|Temporizadores sincronizados
Two timers repeat every x and y ticks. Find their first positive shared tick.|Dos temporizadores se repiten cada x e y ciclos. Encuentra el primer ciclo positivo en que coinciden.
Binary width|Ancho binario
Count bits needed to represent the positive product of x and y.|Cuenta los bits necesarios para representar el producto positivo de x e y.
Set bits|Bits activos
Count the ones in the binary representation of x + y.|Cuenta los unos de la representación binaria de x + y.
Digit sum|Suma de dígitos
Sum the decimal digits of x times y.|Suma los dígitos decimales del producto de x e y.
Reverse digits|Dígitos invertidos
Reverse the decimal digits of x times y. Ignore leading zeroes in the result.|Invierte los dígitos del producto de x e y. Ignora los ceros iniciales.
Square root|Raíz cuadrada
Find the largest integer whose square is at most x times y.|Encuentra el mayor entero cuyo cuadrado no supere x por y.
Common factors|Factores comunes
Count positive integers that divide both x and y.|Cuenta los enteros positivos que dividen tanto a x como a y.
Double until ready|Duplicaciones
Count how often x must double to reach or exceed y.|Cuenta cuántas veces debes duplicar x para alcanzar o superar y.
Polynomial checksum|Suma de control
Start at x. Repeat y times, multiplying by 3 and adding 1. Reduce modulo 97 after every update.|Empieza en x. Repite y veces la operación de multiplicar por 3 y sumar 1. Reduce módulo 97 en cada paso.`)
add(`Module overview|Resumen del módulo
Think about it|Para reflexionar
Reading by lesson|Lectura por lección
How it works|Cómo funciona
Read more|Leer más
Walk through sample 1|Paso a paso del ejemplo 1
Read each row from left to right. The last column shows what the program would print if the input ended here.|Lee cada fila de izquierda a derecha. La última columna muestra qué imprimiría el programa si la entrada terminara aquí.
Result so far|Resultado parcial
Decision|Decisión
Row|Fila
Score|Puntuación
Skip|Omitir
Keep|Conservar
Expected output|Salida esperada
Related reading|Lectura relacionada`)
add(`100 exercises|100 ejercicios
50 distinct passes approve this module. Complete all 100 to earn Sharper.|Aprueba 50 ejercicios distintos para superar el módulo. Completa los 100 para alcanzar el nivel Sharper.
Module approval|Aprobación de módulos
Module reviews|Repasos por módulo
Pass the concept check and the code tests in each exercise. Retries and reviews count once. You can choose any level.|Supera la pregunta conceptual y las pruebas de código en cada ejercicio. Los reintentos y repasos cuentan una sola vez. Puedes elegir cualquier nivel.
Each module requires 50 distinct exercise passes. Core lessons and separate coding drills are practice.|Cada módulo requiere aprobar 50 ejercicios distintos. Las lecciones y el banco de código sirven para practicar.
All 100 exercises|Los 100 ejercicios
Concept guide|Guía conceptual
Concept check|Pregunta conceptual
Where to use it|Dónde usarlo
How it works and why|Cómo funciona y por qué
When to reconsider|Cuándo reconsiderarlo
Kotlin implementation|Implementación en Kotlin
Follow the implementation|Sigue la implementación
Next step|Paso siguiente
Submit both parts|Enviar ambas partes
Core lessons|Lecciones principales
Coding challenge|Reto de programación
Basic|Básico
Intermediate|Intermedio
Advanced|Avanzado
Expert|Experto
Book notes and local PDF|Notas del libro y PDF local
Unfinished|Pendientes
Pattern atlas|Atlas de patrones
Creational|Creacionales
Structural|Estructurales
Behavioral|De comportamiento`)
add(`Ranked journey|Camino de ligas
Choose your character|Elige tu personaje
Start in Wood V. Solve challenges to climb the leagues.|Empieza en Madera V. Supera retos para ascender de liga.
Enter league|Entrar a la liga
Play ranked|Jugar en liga
Character select|Selección de personaje
Every character starts in Wood V. Switch anytime without losing progress.|Todos empiezan en Madera V. Puedes cambiar de personaje sin perder el progreso.
Fox mage|Mago zorro
Panda guard|Guardián panda
Owl scholar|Búho sabio
Cat scout|Explorador felino
Angora mage|Mago angora
Tabby ranger|Guardabosques atigrado
Choose|Elegir
Selected|Seleccionado
Switch character|Cambiar personaje
Back to league|Volver a la liga
Next rank|Siguiente rango
Daily challenge|Reto del día
Daily cleared|Reto diario superado
Next daily at midnight|Nuevo reto a medianoche
Pass this challenge today. It also fills a matching open slot.|Supera este reto hoy. También cuenta para un cupo libre de su dificultad.
Daily complete. Finish the remaining wins today to advance.|Reto diario completado. Consigue las victorias restantes hoy para ascender.
Play daily challenge|Jugar el reto del día
Review challenge|Repasar el reto
Promotion quests|Misiones de ascenso
Practice focus|Tema de práctica
The focus guides suggestions. Today’s assigned challenge stays fixed.|El tema orienta las sugerencias. El reto de hoy no cambia.
Promotion earned|Ascenso conseguido
Keep collecting wins for your next rank. A fresh daily unlocks at local midnight.|Sigue acumulando victorias para el siguiente rango. El reto cambia a medianoche, hora local.
Legend reached|Llegaste a Leyenda
Ladder complete|Todas las ligas completadas
All 16 promotions complete. Keep your skills sharp in the curriculum.|Has logrado los 16 ascensos. Sigue practicando en el programa.
League path|Recorrido de ligas
Each row shows what you need to reach the next rank.|Cada fila muestra los requisitos para alcanzar el siguiente rango.
Final league|Liga final
Current|Actual
How to rank up|Cómo ascender
Fill all five slots (100%) and pass today’s challenge. The final requirement triggers promotion automatically, once per local calendar day.|Completa los cinco cupos (100 %) y supera el reto de hoy. El ascenso es automático al cumplir ambos requisitos, una vez por día local.
Wins carry over at midnight. The daily resets at midnight. A solve can satisfy both a daily and one slot. Failed attempts cost nothing.|Las victorias se conservan a medianoche y el reto diario se renueva. Una solución puede cumplir el reto y llenar un cupo. Los errores no restan puntos.
Use any of the 1,200 module exercises or 2,000 drills. Basic counts as Easy, Intermediate as Medium, and Advanced or Expert as Hard. The 34 core lessons are unranked practice.|Usa cualquiera de los 1200 ejercicios de módulo o los 2000 de práctica. Básico cuenta como fácil, intermedio como medio y avanzado o experto como difícil. Las 34 lecciones principales no cuentan para la liga.
Each exercise can fill a slot only once across the entire ladder. A repeat or a full difficulty never removes progress. Module approval still needs 50 distinct module passes.|Cada ejercicio llena un cupo una sola vez en todo el recorrido. Las repeticiones y los cupos completos no restan progreso. Aprobar un módulo requiere superar 50 ejercicios distintos de ese módulo.
Ranked win|Victoria de liga
Already credited|Ya contabilizado
Difficulty quota full|Cupos de dificultad completos
Rank up!|¡Ascendiste!
View league|Ver liga
Choose your character to start ranked play|Elige tu personaje para competir
New day · Check ranked challenge|Nuevo día · Consulta el reto
Legend|Leyenda
Wood II|Madera II
Wood I|Madera I
Bronze II|Bronce II
Bronze I|Bronce I
Silver II|Plata II
Silver I|Plata I
Gold II|Oro II
Gold I|Oro I
Platinum II|Platino II
Platinum I|Platino I
Emerald II|Esmeralda II
Emerald I|Esmeralda I
Diamond II|Diamante II
Diamond I|Diamante I
Master II|Maestro II
Master I|Maestro I`)
add(`Sovereign reached|Llegaste a Soberano
All 36 promotions complete. Keep earning Legendary stars.|Completaste los 36 ascensos. Sigue ganando estrellas legendarias.
Reach level 10|Alcanza el nivel 10
Training camp|Campo de entrenamiento
Pass nine different module exercises or drills to unlock Ranked at level 10. Previous passes count.|Supera nueve ejercicios o prácticas diferentes para desbloquear las ligas en el nivel 10. Los anteriores cuentan.
Train|Entrenar
Level|Nivel
Ends|Termina
Ranked season|Temporada de ligas
Rank Marks|Marcas de liga
Fortitude|Fortaleza
Loss shields|Escudos de protección
Ranked Rewards Track|Ruta de recompensas
season marks|marcas de temporada
Equipped|Equipado
Equip title|Equipar título
Three-month seasons reset rank to Wood V, marks, stars and shields. Keep your level, unlocked titles and course progress.|Cada tres meses vuelves a Madera V y se reinician marcas, estrellas y escudos. Conservas tu nivel, títulos y progreso del curso.
Legendary Ranked|Liga legendaria
Unlock at Master|Se desbloquea en Maestro
Star earned · New match tomorrow|Estrella ganada · Nueva partida mañana
Play for a star|Jugar por una estrella
One separate Hard challenge per day. Earn a star instead of a Rank Mark.|Un reto difícil adicional al día. Gana una estrella en lugar de una marca.
Season history|Historial de temporadas
First miss risks one mark|El primer fallo puede costarte una marca
No marks at risk|Sin marcas en riesgo
Fortitude shield used|Escudo de fortaleza usado
One Rank Mark lost|Perdiste una marca
Retries are safe|Reintentos sin penalización
Legendary star earned|Estrella legendaria ganada
A daily win can fill one slot. Only your first failed daily submission can cost one current mark. Retries and regular practice are safe.|Una victoria diaria puede llenar una casilla. Solo el primer fallo del reto diario puede costarte una marca. Los reintentos y la práctica normal no tienen penalización.
Each new Rank Mark adds 20 Fortitude. Every 100 protects one mark, up to two shields. Recovering a lost mark grants no extra rewards. Module approval still needs 50 distinct passes.|Cada nueva marca suma 20 de fortaleza. Cada 100 protege una marca, hasta dos escudos. Recuperar una marca no da recompensas extra. Aprobar un módulo requiere 50 ejercicios diferentes.
Master|Maestro
Grandmaster|Gran Maestro
Challenger|Retador
Sovereign|Soberano
Trailblazer|Pionero
Ironheart|Corazón de hierro
Code artisan|Artesano del código
Goldsmith|Orfebre
Mastermind|Mente maestra
Crown keeper|Guardián de la corona
Wood V|Madera V
Wood IV|Madera IV
Wood III|Madera III
Iron IV|Hierro IV
Iron III|Hierro III
Iron II|Hierro II
Iron I|Hierro I
Bronze IV|Bronce IV
Bronze III|Bronce III
Silver IV|Plata IV
Silver III|Plata III
Gold IV|Oro IV
Gold III|Oro III
Platinum IV|Platino IV
Platinum III|Platino III
Emerald IV|Esmeralda IV
Emerald III|Esmeralda III
Diamond IV|Diamante IV
Diamond III|Diamante III`)
add(`THE CHRONICLES OF MOTIFF|LAS CRÓNICAS DE MOTIFF
Kingdoms of the Lost Sun|Reinos del Sol Perdido
MOTIFF is the heart of the Twelve Lands. When Veyr stole the last line of history, twelve kingdoms woke without a future. Six travelers still remember a fragment. Choose whose story you will restore.|MOTIFF es el corazón de las Doce Tierras. Cuando Veyr robó la última línea de la historia, doce reinos despertaron sin futuro. Seis viajeros aún recuerdan un fragmento. Elige qué historia vas a recuperar.
The Shepherd and the Sixth Note|El pastor y la sexta nota
The House of the Little Lamp|La Casa de la Pequeña Lámpara
The Last Hearth|El último hogar
The Mountain That Walked|La montaña que caminaba
The Atlas of Unborn Stars|El atlas de las estrellas por nacer
Courier of the Broken Moon|Mensajera de la Luna Rota
Saffron Quay|Muelle del Azafrán
Skip opening|Omitir introducción
Next scene →|Escena siguiente →
Enter the kingdom|Entrar al reino
Inspired by David’s story|Inspirado en la historia de David
Psalm 23|Salmo 23
Will you guide Mango home? Briar Jack has hidden a scrap of his blanket in the thorn gate. Count the thorns to recover the first thread of his story.|¿Guiarás a Mango a casa? Jack el Espinoso escondió un retazo de su manta en la puerta de espinas. Cuenta las espinas para recuperar el primer hilo de su historia.
Will you walk with him? Briar Jack has sealed the road to the refuge. Help Limón repair the gatehouse register before nightfall.|¿Lo acompañarás? Jack el Espinoso cerró el camino al refugio. Ayuda a Limón a reparar el registro de la entrada antes de que anochezca.
At the Little Lamp, Mara put the register in his paws. “When you have counted the beds,” she said, “go out and count the people waiting.”|En la Pequeña Lámpara, Mara puso el registro entre sus patas. «Cuando termines de contar las camas —le dijo—, sal y cuenta a las personas que esperan».
The Peace of the Twelve Lands|La Paz de las Doce Tierras
The sixth note|La sexta nota
Watch the homecoming|Ver el regreso a casa
The palace has returned. Someone is waiting by the river.|El palacio ha vuelto. Alguien espera junto al río.
Kingdom|Reino
Market|Mercado
Paths|Rutas
Story|Historia
Close ×|Cerrar ×
Switch hero|Cambiar de héroe
Ranked play|Jugar en liga
Explore paths|Explorar rutas
Career paths|Rutas profesionales
Choose a hero|Elige un héroe
Atlas of the twelve lands|Atlas de las Doce Tierras
Continue the story|Continuar la historia
First clear|Primera victoria
bounty|de recompensa
View leagues|Ver ligas
THE NIGHT BAZAAR|EL BAZAR NOCTURNO
Outfit your hero|Viste a tu héroe
Current outfit|Atuendo actual
Buy & equip|Comprar y equipar
Equip|Equipar
Unequip|Quitar
Owned|En tu colección
Preview any item before buying. Compatible heroes share purchases and keep separate outfits. Relics depend on the hero’s role. All gear is cosmetic.|Prueba cada artículo antes de comprarlo. Los héroes compatibles comparten compras y conservan sus propios atuendos. Las reliquias dependen del rol. El equipo solo cambia la apariencia.
Earn ◈ 10 / 15 / 25 on the first clear of each Easy / Medium / Hard challenge, plus boss bounties. No real money.|Gana ◈ 10 / 15 / 25 al superar por primera vez un reto fácil, intermedio o difícil, además de las recompensas de los jefes. No se usa dinero real.`)
// Spanish lesson text and challenge prompts, keyed by the original source string.
for(const [source,target] of Object.entries({
 "Type inference": "Inferencia de tipos",
 "A checkout stores a constant unit price and a quantity.": "Precio fijo y cantidad en una compra.",
 "A numeric initializer determines its type. A Long operand widens the product. Assign the result to a val when the total must stay fixed.": "El inicializador determina el tipo. Un operando Long amplía el producto antes de asignarlo.",
 "x cents per unit, y units. Return the bill in cents.": "Calcula el total de y unidades a x centavos.",
 "Immutable bindings": "Referencias inmutables",
 "A receipt records a starting balance before a credit arrives.": "Saldo antes de un abono.",
 "Keep the original for the audit trail. A new binding can represent the updated balance without overwriting the previous one.": "Conserva el saldo original en un val y guarda el actualizado en otro para poder auditarlo.",
 "x original cents, y credited cents. Return the new balance.": "Suma y centavos al saldo x.",
 "Expression functions": "Funciones de expresión",
 "A reusable pricing function returns the unpaid amount.": "Importe pendiente de una factura.",
 "A single expression can specify a result directly. A signed result preserves overpayment as a negative balance.": "Una sola expresión devuelve la diferencia. Un valor negativo indica pago de más.",
 "x cost, y paid. Return signed outstanding cents.": "Resta el pago y al costo x conservando el signo.",
 "Guard conditions": "Condiciones de guarda",
 "A payout must stay inside an available limit.": "Transferencia con límite.",
 "Check the limit before applying a change. A cap accepts a smaller amount, while require would reject the entire request.": "Comprueba el disponible antes de enviar. Un tope reduce el envío y require rechazaría la operación.",
 "x requested, y available. Return the amount sent under a cap.": "Envía lo solicitado x sin superar y.",
 "Ordered branches": "Ramas ordenadas",
 "Shipments above a threshold receive free delivery.": "Envío gratuito según el total.",
 "The first matching branch wins. Decide explicitly whether the threshold itself qualifies. A strict comparison leaves equality in the paid tier.": "Se ejecuta la primera rama aplicable. La comparación estricta excluye el umbral.",
 "x total, y threshold. Return fee 0 above the threshold and 5 otherwise.": "Devuelve 0 si x supera y. En otro caso cobra 5.",
 "Nullable defaults": "Valores predeterminados ante nulos",
 "A feed encodes a missing delay as zero and supplies a default.": "Demora ausente codificada con cero.",
 "Translate the sentinel once at the boundary. The Elvis operator only handles null, so a real zero would otherwise remain a present value.": "Convierte el indicador en null antes de usar Elvis, que no sustituye un cero real.",
 "x delay code, y fallback. Return y for a zero code, otherwise x.": "Devuelve y si x es cero. En otro caso devuelve x.",
 "Integer division": "División entera",
 "The service forms complete batches before dispatch.": "Lotes completos de registros.",
 "For nonnegative counts, integer division drops the partial batch. Keep the remainder for the next run.": "Con enteros positivos se descarta la fracción. Reserva el residuo para la próxima ejecución.",
 "x records, y records per batch. Return full batches.": "Cuenta los lotes completos de y elementos entre x registros.",
 "Remainders": "Residuos",
 "A worker ring assigns a request to a zero-based slot.": "Asignación circular de solicitudes.",
 "Taking the remainder wraps a growing counter into a fixed range. A multiple of the slot count maps to the first slot.": "El residuo recorre posiciones desde cero. Los múltiplos del tamaño vuelven al principio.",
 "x request ID, y workers. Return the slot.": "Asigna la solicitud x a una de y posiciones.",
 "Half-open ranges": "Intervalos semiabiertos",
 "A report slices a list between two indices.": "Recorte de una lista.",
 "An exclusive end makes adjacent slices meet without overlap. Reversed bounds in an ascending until range yield no iterations.": "Excluir el final evita solapamientos. Un intervalo ascendente invertido queda vacío.",
 "x start, y exclusive end. Return the number of visits.": "Cuenta las posiciones desde x hasta y sin incluir y.",
 "Running totals": "Totales acumulados",
 "An import numbers the records from one and adds a fixed opening amount.": "Numeración de registros importados.",
 "An accumulator describes the processed prefix. Each step adds its current index exactly once. Check the empty prefix first.": "El acumulador resume lo procesado. Suma cada índice una sola vez.",
 "x records, y opening amount. Return y plus the sum from 1 through x.": "Suma a y los números del 1 al x.",
 "Array offsets": "Desplazamiento en arreglos",
 "A grid stores rows consecutively in one array.": "Cuadrícula almacenada por filas.",
 "Every preceding row occupies the full width. Zero-based coordinates need no extra offset for the first row.": "Cada fila anterior ocupa el ancho completo. Los índices empiezan en cero.",
 "x zero-based row, y column in an eight-column grid. Return the flat offset.": "Halla el índice lineal de la fila x y columna y con ocho columnas.",
 "Frequency map": "Mapa de frecuencias",
 "A webhook counter receives a batch with a repeated key.": "Eventos repetidos con la misma clave.",
 "Hash lookup locates the existing bucket. Updating that bucket keeps one entry per distinct ID regardless of its frequency.": "Una tabla de dispersión permite actualizar el contador sin duplicar la clave.",
 "x previous occurrences, y new occurrences. Return the new frequency.": "Suma y apariciones a las x anteriores.",
 "Stack depth": "Profundidad de pila",
 "A parser tries to close a run of nested parentheses.": "Validación de paréntesis.",
 "Each closer consumes the most recent opener. Once the stack is empty, another closer is an error even if more openers arrive later.": "Cada cierre consume una apertura. Cerrar una pila vacía indica un error.",
 "x open parentheses, y closing ones. Return remaining depth or −1 for an unmatched closer.": "Con x aperturas e y cierres devuelve la profundidad restante o −1 si sobran cierres.",
 "Queue backlog": "Cola pendiente",
 "A first-in first-out queue drains up to a worker limit.": "Trabajos a la espera de ejecución.",
 "Arrival order determines which items leave. The count cannot become negative when workers outnumber queued items.": "Cada trabajador toma como máximo una tarea. La cola nunca queda con tamaño negativo.",
 "x waiting jobs, y workers taking one each. Return jobs left.": "Calcula cuántos de x trabajos quedan tras asignar uno a cada uno de y trabajadores.",
 "Hash buckets": "Cubetas de dispersión",
 "A lookup table assigns numeric keys to buckets.": "Distribución de claves.",
 "Remainders bound the bucket index. Two keys a table width apart collide, so compare full keys inside the bucket.": "El residuo limita el índice al número de cubetas, aunque varias claves pueden coincidir.",
 "x key, y buckets. Return its zero-based bucket.": "Ubica la clave x en y cubetas numeradas desde cero.",
 "Lower bound": "Límite inferior",
 "A sorted list contains each integer from zero up to a limit once.": "Inserción en una lista ordenada.",
 "The insertion point counts values strictly below the target. A target beyond the last value belongs at the size of the list.": "Busca el primer elemento mayor o igual al objetivo. Si no existe, usa la longitud.",
 "x list length with values 0 through x−1, y target. Return lower-bound index.": "Busca la posición de inserción de y en la lista de 0 a x−1.",
 "Two pointers": "Dos punteros",
 "Two cursors bound a candidate interval in sorted data.": "Recorrido desde extremos opuestos.",
 "A pair needs distinct positions. Each inward move removes one candidate endpoint and shrinks the index gap.": "Cada avance simultáneo reduce en dos la distancia pendiente.",
 "x left index, y right index. Return inward left moves until the cursors meet, zero if crossed.": "Cuenta los avances izquierdos desde x hacia y hasta encontrarse o cruzarse. Si ya se cruzaron devuelve 0.",
 "Sliding window": "Ventana deslizante",
 "An alert scans every complete fixed-width window.": "Análisis de segmentos consecutivos.",
 "The last valid start is the length minus the width. Including start zero contributes one extra window when the data is long enough.": "Solo se admite un inicio si caben todos los elementos de la ventana.",
 "x elements, y window width. Count complete windows with stride one.": "Cuenta las ventanas completas de ancho y en x elementos con paso uno.",
 "Complete tree": "Árbol completo",
 "A binary heap stores children in a zero-based array.": "Montículo en un arreglo.",
 "The children of index i occupy 2i+1 and 2i+2. A computed child must still be checked against the array size.": "Con índices desde cero el hijo izquierdo ocupa el doble del índice más uno. Comprueba los límites.",
 "x parent index, y heap size. Return the left child index or −1 if absent.": "Devuelve el hijo izquierdo de x en un montículo de tamaño y o −1 si falta.",
 "Pair enumeration": "Enumeración de pares",
 "An audit compares every unordered pair within one group and checks a baseline separately.": "Comparaciones entre miembros.",
 "The first element pairs with all later elements. Each later element has one fewer partner. Excluding self-pairs removes the diagonal.": "Cada pareja aparece dos veces si importa el orden. Divide por dos para contarla una vez.",
 "x group members, y baseline checks. Count distinct unordered pairs plus y.": "Suma a y las parejas distintas sin orden de x miembros.",
 "Constructor state": "Estado del constructor",
 "A wallet starts with an opening balance and an initial deposit.": "Apertura de cuenta.",
 "A constructor can establish a valid state once. Keeping mutation behind methods gives future changes one place to enforce rules.": "El constructor establece el saldo válido antes de entregar el objeto.",
 "x opening balance, y deposit. Return initial balance.": "Devuelve el saldo inicial x más el depósito y.",
 "Value equality": "Igualdad por valor",
 "Two monetary amounts share a currency and are compared by value.": "Importes en la misma moneda.",
 "Data classes use primary constructor properties for equality. Object identity would reject separate objects holding equal amounts.": "La igualdad estructural compara los datos aunque sean instancias diferentes.",
 "x and y cents in the same currency. Return 1 for equal values, 0 otherwise.": "Devuelve 1 si x e y centavos son iguales y 0 si difieren.",
 "Copy semantics": "Semántica de copia",
 "A quote creates a discounted copy for a campaign.": "Descuento sobre una copia.",
 "Copying replaces selected fields while the original survives. Nested mutable references can still be shared, so keep value fields immutable.": "copy crea otra instancia y conserva el precio original. Las referencias internas pueden compartirse.",
 "x original price, y discount. Return the copied price with a zero floor.": "Descuenta y del precio x sin bajar de cero.",
 "Encapsulation": "Encapsulación",
 "An account rejects a withdrawal that exceeds the balance.": "Retiro sin sobregiro.",
 "One operation checks the invariant before changing state. A public mutable balance would allow callers to bypass validation.": "El objeto valida la operación antes de modificar su propio saldo.",
 "x balance, y requested. Return unchanged x on overdraft, otherwise remaining balance.": "Conserva x si el retiro y supera el saldo. Si alcanza, devuelve el resto.",
 "Getter logic": "Propiedades calculadas",
 "An invoice exposes its remaining amount as a derived property.": "Deuda actual de un pedido.",
 "Deriving the value on access removes the need to synchronize a second mutable field after each change.": "Calcular al consultar evita almacenar un saldo que pueda quedar desactualizado.",
 "x total, y paid. Return signed amount due.": "Devuelve el total x menos el pago y con signo.",
 "Interface dispatch": "Despacho por interfaz",
 "A checkout calls a rate provider selected by configuration.": "Conversión mediante un proveedor.",
 "The caller knows the operation. The concrete implementation supplies a rate without requiring the checkout to inspect provider types.": "El cliente depende del contrato. La implementación elegida aplica su tasa.",
 "x cents, y integer multiplier supplied by a provider. Return converted cents.": "Convierte x centavos con el multiplicador entero y.",
 "Composition": "Composición",
 "A shipment uses a capacity policy inside a dispatcher.": "Despacho de paquetes.",
 "Give the dispatcher a policy object so replacing the policy leaves routing intact. An inheritance hierarchy would bind the choice earlier.": "El servicio consulta una política independiente que determina cuánto puede enviar.",
 "x packages, y policy limit. Return number dispatched.": "Despacha x paquetes con límite y.",
 "Delegation": "Delegación",
 "A wrapper counts calls while forwarding work to a storage interface.": "Medición de llamadas externas.",
 "Delegating unchanged methods keeps the wrapper small. Count at the public boundary to avoid counting internal retries twice.": "El delegado puede reintentar internamente sin volver a pasar por el contador público.",
 "x public calls, y internal retries. Return the public counter only.": "Cuenta solo las x llamadas públicas y excluye los y reintentos.",
 "Subtype contract": "Contrato de subtipo",
 "A replacement repository promises at least a minimum capacity.": "Capacidad de un proveedor alternativo.",
 "A client relying on the original guarantee must work unchanged with the replacement. Weakening the guarantee breaks substitutability.": "Toda implementación debe cumplir la capacidad que promete el contrato.",
 "x offered, y required. Return 1 if capacity satisfies the contract, otherwise 0.": "Devuelve 1 si la oferta x alcanza el requisito y o 0 si no.",
 "Dependency inversion": "Inversión de dependencias",
 "A service test injects a clock returning a fixed time.": "Pruebas de vencimiento.",
 "A stable time source makes expiration reproducible. Comparing deadlines at equality forces a precise rule about expiry.": "Inyecta un reloj para controlar el instante sin depender de la hora real.",
 "x current tick, y deadline. Return 1 at or after expiry, otherwise 0.": "Devuelve 1 si x alcanza o supera el vencimiento y. En otro caso devuelve 0.",
 "Pure functions": "Funciones puras",
 "A checkout calculates a signed discount without mutating the cart.": "Cálculo del importe neto.",
 "A result depending only on the arguments can be replayed in tests. Reading a global promotion flag would add a hidden input.": "Los mismos argumentos producen el mismo resultado sin modificar estado externo.",
 "x gross, y cut. Return the signed net.": "Resta el descuento y al bruto x con signo.",
 "Predicate": "Predicado",
 "A filter selects transfers meeting a minimum.": "Filtrado por importe mínimo.",
 "A predicate answers one Boolean question for each input. It can keep or drop a record without changing its contents.": "Una condición booleana decide qué elementos se conservan.",
 "x amount, y minimum. Return 1 when kept, 0 when dropped.": "Devuelve 1 si x alcanza el mínimo y y 0 en otro caso.",
 "Map": "Transformación con map",
 "A currency conversion applies a constant rate to every entry.": "Conversión de importes.",
 "Map preserves the number and order of elements. Each input contributes exactly one transformed value.": "map produce un resultado por cada elemento de entrada.",
 "x amount, y rate. Return the mapped value.": "Multiplica el importe x por la tasa y.",
 "Fold": "Reducción con fold",
 "A running balance consumes a stream of credits.": "Actualización de saldos.",
 "Fold starts with a seed, including for an empty stream. Each call returns the entire next state.": "Cada paso recibe el acumulado anterior y produce el siguiente.",
 "x current balance, y credit. Return the next balance.": "Añade el abono y al saldo x.",
 "Function parameters": "Parámetros de función",
 "A caller supplies a fee function to a quote service.": "Cálculo de tarifas variables.",
 "The function type describes inputs and result. Passing the function lets the caller substitute a new rule without editing the quote service.": "Recibir la regla como argumento permite sustituirla sin cambiar el recorrido.",
 "x price, y policy threshold. A rule charges 5 unless x exceeds y. Return the fee.": "Cobra 5 salvo que el precio x supere el umbral y. En ese caso cobra 0.",
 "Function composition": "Composición de funciones",
 "A pricing pipeline discounts before computing a doubled reward.": "Bonificación después de un descuento.",
 "Reordering stages changes the result. A floor at zero prevents a negative reward from a large discount.": "La salida de una función alimenta la siguiente. Aplica el mínimo antes de duplicar.",
 "x gross, y discount. Return twice the nonnegative remainder.": "Descuenta y de x, limita el resultado a cero como mínimo y duplícalo.",
 "Grouping": "Agrupación",
 "A report groups payments into two currencies.": "Saldos por moneda.",
 "Each key owns its own subtotal. Updating the wrong bucket silently adds values with different units.": "Cada clave mantiene un subtotal independiente para evitar mezclar divisas.",
 "x dollars in USD bucket, y euros in EUR bucket. Return only the USD subtotal.": "Con x dólares e y euros devuelve solo el subtotal en dólares.",
 "Distinct keys": "Claves distintas",
 "Two paid events may represent a retry of the same ID.": "Detección de pagos duplicados.",
 "Deduplicating by key preserves the first occurrence. Deduplicating by the entire object would retain retries with different timestamps.": "Un conjunto conserva una sola entrada por identificador.",
 "x and y payment IDs. Return the number of distinct IDs.": "Cuenta los identificadores distintos entre x e y.",
 "Lazy evaluation": "Evaluación diferida",
 "A sequence stops after collecting enough results.": "Consulta con límite.",
 "A lazy pipeline requests only the elements needed downstream. A take limit can avoid traversing the rest of a long source.": "Una secuencia deja de transformar cuando take ya obtuvo los elementos solicitados.",
 "x available elements, y take limit. Count transformations when all qualify.": "Con x elementos válidos y límite y cuenta las transformaciones ejecutadas.",
 "Nested data": "Datos anidados",
 "A report flattens two groups into a single sequence.": "Líneas en pedidos.",
 "Concatenation preserves each group’s local order. A nested map would still have one list per group.": "flatMap concatena los resultados internos en una sola colección.",
 "x and y line counts for two orders. Return the flattened size.": "Calcula el tamaño aplanado de dos pedidos con x e y líneas.",
 "Sequential suspension": "Suspensión secuencial",
 "Two suspending calls run one after another.": "Dos esperas consecutivas.",
 "A suspension releases the thread while waiting. The caller still waits for the first result before entering the next call.": "Suspender libera el hilo, pero la segunda espera comienza al terminar la primera.",
 "x and y milliseconds for two sequential delays. Return elapsed time.": "Calcula el tiempo de dos esperas sucesivas de x e y milisegundos.",
 "Structured scope": "Ámbito estructurado",
 "Two children start together inside a scope.": "Dos tareas hijas simultáneas.",
 "A parent waits for its slowest child before returning. Returning from the block alone cannot end a scope with active children.": "El ámbito no termina hasta que finalice la última hija.",
 "x and y child durations. Return the ideal completion time.": "Calcula la duración ideal con tareas de x e y unidades.",
 "Deferred result": "Resultado diferido",
 "An async result becomes ready before or after its consumer arrives.": "Espera de una respuesta asíncrona.",
 "Await returns immediately when the result is ready. Otherwise the caller suspends for the remaining interval.": "await solo suspende durante el tiempo que aún falta para obtener el resultado.",
 "x result-ready time, y await time. Return extra time waiting.": "El resultado llega en x y se solicita en y. Devuelve la espera adicional.",
 "Delayed start": "Inicio diferido",
 "A lazy computation starts only when awaited.": "Tarea programada.",
 "A lazy Deferred needs a start signal. Waiting before that signal shifts the whole completion time.": "La duración se cuenta desde el instante en que comienza el trabajo.",
 "x start time, y duration. Return finish time.": "Calcula el final con inicio x y duración y.",
 "Parallel speedup": "Aceleración en paralelo",
 "Independent lookups overlap instead of waiting in sequence.": "Operaciones independientes.",
 "Starting both together can save the duration of the shorter call. Shared resource limits may reduce that saving.": "El ahorro equivale al tiempo durante el cual ambas operaciones se solapan.",
 "x and y durations. Return ideal time saved by overlap.": "Calcula el ahorro ideal al solapar duraciones x e y.",
 "Timeout boundary": "Límite de espera",
 "A request must finish strictly before a deadline in this simulation.": "Presupuesto de tiempo.",
 "Define ties explicitly in a test clock. Real cancellation can race with completion, so avoid assuming a particular scheduler order.": "Este modelo considera agotado el plazo justo al alcanzarlo.",
 "x duration, y budget. Return 1 if the model times out at or beyond the budget, otherwise 0.": "Devuelve 1 si la duración x alcanza o supera el presupuesto y o 0 en otro caso.",
 "Cooperative checks": "Comprobaciones cooperativas",
 "A CPU loop checks for cancellation every few iterations.": "Cancelación durante un cálculo.",
 "A request remains pending until the next check. Shorter intervals improve responsiveness and add work per iteration.": "Una tarea intensiva debe comprobar periódicamente si puede continuar.",
 "x iteration of request, y check interval. Return iterations to next multiple, zero if already there.": "Desde la iteración x cuenta los pasos hasta un múltiplo de y, incluido el actual.",
 "Cleanup time": "Tiempo de limpieza",
 "A worker closes a resource after receiving cancellation.": "Liberación de recursos al cancelar.",
 "A finally block still runs during cancellation. Waiting for termination includes time spent releasing the resource.": "El bloque finally puede tardar en terminar después de recibir la señal.",
 "x cancellation tick, y cleanup duration. Return completion tick.": "Calcula el final si se cancela en x y limpiar toma y unidades.",
 "Bounded concurrency": "Concurrencia limitada",
 "Independent calls run in equal-size waves.": "Solicitudes por tandas.",
 "A last partial wave needs a time slot. An unbounded fan-out can overwhelm a dependency even when the caller rarely blocks.": "El límite restringe el número de operaciones simultáneas. Una tanda parcial también cuenta.",
 "x calls, y calls per wave. Return number of waves.": "Calcula las tandas para x llamadas con capacidad y.",
 "Sibling cancellation": "Cancelación de tareas hermanas",
 "One child fails while a sibling is doing cancellable work.": "Fallo en un ámbito compartido.",
 "In an ordinary scope a non-cancellation failure cancels siblings. A supervisor changes that policy. Assume immediate observation here.": "Un fallo cancela las tareas hermanas que siguen activas en un ámbito ordinario.",
 "x sibling duration, y failure time. Return sibling active time with immediate cancellation.": "Con duración x y fallo en y calcula el tiempo activo si la cancelación es inmediata.",
 "Read and write": "Lectura y escritura",
 "A single owner applies credits one at a time.": "Abono en una cuenta compartida.",
 "Serial updates see the latest state. This provides a baseline for comparing concurrent outcomes.": "Leer, sumar y escribir son pasos separados que requieren protección conjunta.",
 "x balance, y credit. Return updated balance.": "Devuelve el saldo x después de abonar y.",
 "Lost increments": "Incrementos perdidos",
 "Several workers read one snapshot before writing their increment.": "Varios hilos leen el mismo contador.",
 "The last write replaces earlier writes computed from the same stale snapshot. More workers do not fix the lost updates.": "Cada escritor sobrescribe al anterior con el mismo valor calculado.",
 "x initial value, y workers all reading x. Return the final value after each writes x+1.": "Calcula el final si y hilos leen x y cada uno escribe x+1.",
 "Atomic update": "Actualización atómica",
 "Every worker increments a shared AtomicInteger once.": "Contador concurrente.",
 "A successful increment has a single observable effect. Atomicity on one counter does not combine separate account updates.": "Un incremento atómico combina lectura y escritura sin perder actualizaciones.",
 "x initial count, y workers. Return final atomic count.": "Parte de x y suma un incremento por cada uno de y trabajadores.",
 "Volatile visibility": "Visibilidad con volatile",
 "A worker polls a stop signal at regular boundaries.": "Consulta periódica de una señal.",
 "A volatile read can observe the published flag. The worker still needs to reach a polling point before it can react.": "volatile permite ver la publicación al leer, pero no obliga a consultar antes.",
 "x publication tick, y polling interval. Return delay until the next check including the current tick.": "Desde la publicación x calcula la demora hasta la próxima consulta cada y pasos, incluida la actual.",
 "Compare and set": "Comparación e intercambio",
 "A writer attempts an update against an expected snapshot.": "Actualización condicional.",
 "A compare-and-set succeeds only when the observed value equals the expected one. On failure recompute using fresh state.": "La escritura atómica solo procede cuando el valor sigue siendo el esperado.",
 "x current, y expected. Return 1 for success or 0 for failure.": "Devuelve 1 si el valor actual x coincide con y. Si no, devuelve 0.",
 "Lock ordering": "Orden de bloqueos",
 "Two transfers need the same pair of account locks.": "Operación sobre dos recursos.",
 "Ordering by stable ID makes the first acquisition independent of transfer direction. Every code path must follow the order.": "Adquirir bloqueos en un orden global evita ciclos de espera.",
 "x and y lock IDs. Return the first ID under ascending order.": "Devuelve el primero de los identificadores x e y en orden ascendente.",
 "Critical section": "Sección crítica",
 "A serialized operation holds a shared lock for a fixed duration.": "Trabajo bajo un mismo bloqueo.",
 "The lock admits one holder at a time. Adding workers increases contention when all work is inside the lock.": "Un único hilo entra a la vez. El tiempo protegido se acumula.",
 "x operations, y milliseconds inside the lock each. Return total serialized time.": "Calcula el tiempo serializado de x operaciones de y milisegundos.",
 "Permit pool": "Reserva de permisos",
 "A semaphore limits access to a remote service.": "Acceso mediante semáforo.",
 "A worker needs a permit before using the service. Release in a finally block so failures cannot reduce capacity forever.": "Los permisos limitan la cantidad de tareas que pueden entrar simultáneamente.",
 "x ready tasks, y permits. Return waiting tasks.": "Cuenta las tareas en espera con x listas e y permisos.",
 "Bounded join": "Espera limitada con join",
 "A caller waits for a thread up to a deadline.": "Espera de un hilo con plazo.",
 "A timed join can return while the worker remains alive. Check its state before assuming work finished.": "La espera termina al completarse el hilo o agotarse el plazo.",
 "x remaining duration, y timeout. Return time spent waiting.": "Calcula la espera si faltan x unidades y el plazo es y.",
 "Pool saturation": "Saturación de hilos",
 "A fixed pool drains equal-duration work.": "Cola de un ejecutor.",
 "Workers can handle at most one such job per round. Queued work waits even if every submitted Future exists already.": "Cada ronda procesa hasta una tarea por hilo. Incluye la última ronda parcial.",
 "x jobs, y worker threads. Return rounds to finish.": "Calcula las rondas para x tareas en y hilos.",
 "Row predicate": "Predicado de fila",
 "A report keeps payments meeting a minimum.": "Filtro de importes.",
 "WHERE removes rows before grouping. A failed predicate contributes nothing to a later sum.": "WHERE descarta filas antes de agruparlas. La comparación inclusiva acepta el límite.",
 "x cents, y limit. Return 1 when selected, otherwise 0.": "Devuelve 1 si x centavos alcanzan y y 0 en otro caso.",
 "Projection": "Proyección",
 "A report exposes outstanding cents per row.": "Saldo por factura.",
 "An expression in SELECT changes output columns without changing row count. Aliasing names the derived value for its caller.": "SELECT puede calcular una columna sin cambiar las filas originales.",
 "x due, y paid. Return signed remaining amount.": "Resta el pago y a la deuda x con signo.",
 "Null handling": "Tratamiento de nulos",
 "An outer join supplies no amount for an unmatched user.": "Códigos opcionales.",
 "COALESCE returns the first non-null value. A real zero must remain zero unless the schema explicitly encodes absence that way.": "NULLIF convierte el cero reservado en NULL. COALESCE elige el primer valor disponible.",
 "x code with zero reserved for missing, y fallback. Return resolved code.": "Sustituye el código x por y solo si x es cero.",
 "A currency report aggregates two rows in the same group.": "Transacciones de la misma moneda.",
 "GROUP BY selects the unit of the result. Only add amounts when both rows use the same unit.": "GROUP BY reúne filas por clave y SUM calcula cada subtotal.",
 "x and y same-currency amounts. Return the group sum.": "Suma los importes x e y del mismo grupo.",
 "Distinct count": "Conteo distinto",
 "A report counts unique users across two non-null events.": "Usuarios únicos.",
 "Repeated user IDs contribute once to COUNT DISTINCT. Regular COUNT would count both records.": "COUNT DISTINCT elimina duplicados antes de contar.",
 "x and y user IDs. Return the number of unique users.": "Cuenta los usuarios distintos con identificadores x e y.",
 "Having": "Filtro de grupos",
 "A dashboard hides small groups after aggregation.": "Informe de subtotales.",
 "HAVING evaluates the completed subtotal. Applying its threshold to individual rows can remove a qualifying group.": "HAVING evalúa el resultado de la agrupación.",
 "x subtotal, y limit. Return 1 when shown, 0 otherwise.": "Devuelve 1 si el subtotal x alcanza el límite y o 0 si no.",
 "Inner join": "Unión interna",
 "Two tables contain multiple rows for the same key.": "Tablas relacionadas por clave.",
 "Every matching pair contributes a result row. Joining before summing can multiply money values accidentally.": "Cada fila izquierda se combina con todas las coincidencias de la derecha.",
 "x left rows and y right rows sharing one key. Return matching pairs.": "Cuenta las parejas con x filas izquierdas e y derechas de la misma clave.",
 "Left join": "Unión izquierda",
 "A report keeps customers with no receipts.": "Clientes con o sin recibos.",
 "An unmatched customer still contributes one null-extended row. Counting the receipt ID would instead give zero for that customer.": "LEFT JOIN conserva una fila con valores nulos cuando falta la coincidencia.",
 "x receipts per customer, y customers. Return joined rows including placeholders.": "Cuenta filas para y clientes con x recibos cada uno, incluidos los clientes sin recibo.",
 "Pagination": "Paginación",
 "A page skips records already displayed.": "Resultados ordenados.",
 "A stable unique ordering makes each offset meaningful. A skip past the end returns no rows. Here no page-size limit applies.": "OFFSET omite las primeras filas. Un orden estable evita saltos entre páginas.",
 "x records, y skipped. Return remaining rows.": "Calcula cuántas de x filas quedan tras omitir y.",
 "Pre-aggregation": "Agregación previa",
 "Two independent one-to-many tables contribute to a single report.": "Cargos y devoluciones.",
 "Aggregate each child table first to prevent a cross product. Then subtract one refund subtotal from one charge subtotal.": "Sumar antes de unir evita multiplicar importes al combinar varias relaciones.",
 "x charges, y refunds for a matched user. Return signed net.": "Resta las devoluciones y a los cargos x con signo.",
 "Constructor injection": "Inyección por constructor",
 "A service accepts a configurable transaction cap.": "Límite configurable.",
 "The constructor makes the dependency explicit. A test can inject a deterministic cap without starting the application.": "El constructor declara las dependencias necesarias y permite sustituirlas al probar.",
 "x requested, y configured cap. Return approved amount under a cap.": "Aprueba lo solicitado x sin superar y.",
 "Request mapping": "Asignación de solicitudes",
 "A controller resolves a numeric path variable to one known resource.": "Consulta por identificador.",
 "Routing extracts a value before a repository lookup. A valid identifier can still name a resource that does not exist.": "El controlador traduce la ausencia del recurso a un estado HTTP.",
 "x requested ID, y sole existing ID. Return 200 on match and 404 otherwise.": "Devuelve 200 si x coincide con el único identificador y o 404 si no.",
 "Request validation": "Validación de solicitudes",
 "A controller rejects amounts below a configured minimum.": "Importes recibidos por HTTP.",
 "Validate at the boundary before triggering work. The domain should protect the same invariant for non-HTTP callers.": "Rechazar datos inválidos antes de llamar al servicio evita efectos secundarios.",
 "x amount, y minimum. Return 400 below the minimum or 200 otherwise.": "Devuelve 400 si x es menor que y o 200 en otro caso.",
 "Service calculation": "Cálculo del servicio",
 "A payment service calculates remaining credit.": "Crédito disponible.",
 "Put business arithmetic in the service so both scheduled jobs and controllers get the same answer.": "La regla pertenece al servicio y puede probarse sin iniciar el servidor.",
 "x limit, y used. Return available credit.": "Descuenta el consumo y del límite x con mínimo cero.",
 "Repository totals": "Totales del repositorio",
 "An endpoint displays the sum of two paid rows.": "Pagos almacenados.",
 "The repository returns a domain value instead of exposing raw JDBC rows. The service can be tested with a fake total.": "El repositorio devuelve la suma sin cargar cada entidad en memoria.",
 "x and y paid cents. Return the total cents.": "Suma los pagos x e y en centavos.",
 "Page requests": "Solicitudes paginadas",
 "An API returns the number of pages in a collection.": "Consulta por páginas.",
 "The final partial page still needs a link. A page size must be positive before doing division.": "Una página parcial sigue contando. Una consulta vacía necesita cero páginas.",
 "x items, y page size. Return total page count.": "Calcula las páginas para x elementos de y en y.",
 "Idempotent POST": "POST idempotente",
 "A client retries a request using the same idempotency key.": "Reintentos de creación.",
 "A durable unique constraint prevents duplicate work. A separate read followed by an insert can race.": "Una restricción única sobre la clave impide insertar dos veces la misma solicitud.",
 "x and y request keys. Count created records with an initially empty repository.": "Cuenta los registros creados con claves x e y partiendo de una tabla vacía.",
 "Transaction rollback": "Reversión de transacciones",
 "A service attempts a debit that requires sufficient funds.": "Débito con fondos limitados.",
 "A failed transaction should preserve the prior balance. Put the read and write under suitable concurrency control in the same transaction.": "Si falla la operación se revierte el cambio completo.",
 "x balance, y debit. Return balance after success or unchanged after rollback.": "Resta y al saldo x si hay fondos. Si no, conserva x.",
 "Error mapping": "Conversión de errores",
 "A controller maps a resource version conflict to HTTP 409.": "Actualización con control de versión.",
 "A stale client must re-read state before retrying. Keep response mapping separate from the version comparison.": "Una versión obsoleta indica un conflicto con el estado actual.",
 "x current version, y supplied version. Return 200 on match or 409 otherwise.": "Devuelve 200 si la versión x coincide con y o 409 si difiere.",
 "Integration boundary": "Límite de integración",
 "A test tracks outbound work for each chunk of a batch.": "Envío a un servicio externo.",
 "Verify interactions as well as response status. A success response can hide repeated network calls.": "Agrupar registros reduce llamadas. También se envía el grupo incompleto.",
 "x records, y records per request. Return expected outbound calls.": "Cuenta las solicitudes para x registros con capacidad y.",
 "Record equality": "Igualdad de registros",
 "Two records carry a single numeric component.": "Importes en registros Java.",
 "Records generate value-based equals from components. Comparing references with == can miss equal values in separate instances.": "Un record genera igualdad a partir de sus componentes.",
 "x and y cents. Return 1 when the records are equal or 0 otherwise.": "Devuelve 1 si los registros de x e y centavos coinciden y 0 si difieren.",
 "Defensive copies": "Copias defensivas",
 "A receipt copies its lines before the caller edits the source.": "Recibo basado en una lista externa.",
 "List.copyOf freezes the list structure. Mutable elements still need a copying policy.": "Copiar la lista impide que cambios posteriores alteren el recibo.",
 "x original lines, y lines appended afterward to the source. Return the receipt size.": "Calcula el tamaño de la copia de x líneas si luego se añaden y al original.",
 "Optional fallback": "Alternativa con Optional",
 "A lookup supplies a default when a value is unavailable.": "Código ausente.",
 "Optional models presence explicitly. Converting a reserved zero to empty is a domain decision that should happen at the boundary.": "Un Optional vacío permite elegir un valor alternativo explícito.",
 "x code with zero reserved, y default. Return resolved code.": "Sustituye el código x por y si x es cero.",
 "Stream filtering": "Filtrado de flujos",
 "A report counts amounts above or equal to its lower bound.": "Selección de pagos.",
 "Intermediate operations run when a terminal operation consumes the stream. Count measures selected elements.": "filter conserva los elementos que cumplen el predicado.",
 "x single amount, y minimum. Return selected row count.": "Cuenta si el único importe x alcanza el mínimo y.",
 "Primitive mapping": "Transformación de primitivos",
 "An item maps to a line total in a primitive stream.": "Total de una línea.",
 "mapToLong gives a primitive result and lets sum combine it. Widen an operand before multiplication for large values.": "mapToInt transforma cada elemento en un entero sin envolverlo como objeto.",
 "x price, y units for one line. Return its total.": "Calcula el total de y unidades de precio x.",
 "Grouping collector": "Colector de agrupación",
 "Two transactions share a currency key.": "Subtotales por clave.",
 "groupingBy selects the bucket and summingLong combines its values. The result holds a subtotal per key.": "groupingBy separa las claves y el colector interno suma sus importes.",
 "x and y amounts under the same key. Return the subtotal.": "Calcula el subtotal de x e y bajo la misma clave.",
 "Short-circuit evaluation": "Evaluación de cortocircuito",
 "A stream takes the first few elements from a source.": "Lectura parcial de un flujo.",
 "A sequential limit can stop traversal early. Filtering first can require reading more source values.": "limit deja de pedir elementos cuando alcanza el máximo solicitado.",
 "x source elements, y limit. Return output size without filtering.": "Cuenta la salida de x elementos sin filtrar con límite y.",
 "Future retrieval": "Obtención de futuros",
 "A caller waits for two independent futures submitted together.": "Dos trabajos independientes.",
 "Retrieving results in order affects when the caller sees each result. The work itself can overlap on separate workers.": "Envía ambos antes de esperar los resultados para permitir el solapamiento.",
 "x and y durations with two workers. Return earliest total elapsed time.": "Calcula la duración ideal de dos trabajos de tiempos x e y con dos hilos.",
 "Fixed executor": "Ejecutor fijo",
 "A pool processes more jobs than available threads.": "Tareas simultáneas.",
 "A submitted job can be queued even when submission succeeds. Bound the queue separately in production.": "Cuando todos los hilos están ocupados las tareas restantes esperan en cola.",
 "x ready jobs, y worker threads. Return initially queued jobs.": "Cuenta cuántas de x tareas quedan inicialmente en cola con y hilos.",
 "Orderly shutdown": "Cierre ordenado",
 "A pool shuts down after accepting a batch.": "Finalización de un ejecutor.",
 "Shutdown stops new submissions while allowing accepted jobs to drain. Termination still needs a separate wait.": "shutdown rechaza nuevas tareas y deja terminar las aceptadas.",
 "x accepted jobs, y workers. Return rounds to drain equal jobs after shutdown.": "Calcula las rondas para terminar x tareas iguales con y hilos.",
 "Shared borrow": "Préstamo compartido",
 "A function reads a slice several times.": "Lectura sin consumir datos.",
 "A shared reference lets a caller retain ownership. Repeated reads leave the original byte length unchanged.": "Una referencia compartida permite consultar el contenido conservando la propiedad.",
 "x initial bytes, y read calls. Return remaining bytes.": "Calcula los bytes restantes después de y consultas a x bytes.",
 "UTF-8 length": "Longitud en UTF-8",
 "A string combines ASCII letters with two-byte characters.": "Tamaño de una cadena.",
 "String length counts bytes. Character counts and grapheme counts can differ from storage length.": "len mide bytes. Un carácter puede ocupar varias posiciones.",
 "x ASCII letters, y two-byte characters. Return UTF-8 bytes.": "Cuenta los bytes de x letras ASCII e y caracteres de dos bytes.",
 "Borrowed slices": "Segmentos prestados",
 "A parser reads an exclusive byte range.": "Acceso parcial a un búfer.",
 "A slice borrows part of a buffer. Check the bounds before indexing and use byte slices for arbitrary binary ranges.": "Una vista toma prestada la región indicada sin copiarla. Valida los extremos antes de indexar.",
 "x start, y exclusive end in a large buffer. Return slice length or 0 for reversed bounds.": "Calcula la longitud desde x hasta y excluido. Devuelve 0 si se invierten.",
 "Mutable borrow": "Préstamo mutable",
 "One owner extends a byte vector through a mutable reference.": "Ampliación de un vector.",
 "Exclusive access keeps other code from reading while the vector may reallocate. The caller gets control back when the borrow ends.": "La referencia mutable concede acceso exclusivo durante la modificación.",
 "x original bytes, y appended. Return final length.": "Calcula la longitud tras añadir y bytes a los x iniciales.",
 "Option matching": "Coincidencia con Option",
 "A lookup returns Some for every stored ID except a reserved missing code.": "Valor opcional.",
 "Matching makes both paths explicit. Keep absence distinct from an ordinary number when zero is a valid value.": "match obliga a considerar tanto Some como None.",
 "x encoded result, zero means None. Return y for None or x otherwise.": "Devuelve y si x es cero y representa None. Si no, devuelve x.",
 "Enum guards": "Guardas de enumeraciones",
 "A payment event receives special handling above a threshold.": "Revisión de pagos.",
 "A match guard narrows one variant. A fallback arm still needs to handle the remaining values.": "Una guarda añade una condición al patrón de una variante.",
 "x paid amount, y threshold. Return 1 if flagged, otherwise 0.": "Devuelve 1 si el importe x alcanza el umbral y o 0 si no.",
 "Result propagation": "Propagación de Result",
 "A parser stops after its first invalid record.": "Lectura que puede fallar.",
 "The question mark returns the error to the caller. Later records are never attempted after that failure.": "El operador ? propaga el primer error y evita procesar los registros siguientes.",
 "x input length, y one-based first bad position. Return the number attempted, including the bad record when present.": "Cuenta los intentos entre x entradas si la primera inválida ocupa la posición y desde 1. Inclúyela.",
 "Checked subtraction": "Resta verificada",
 "A wallet must avoid unsigned underflow.": "Débito sin desbordamiento.",
 "checked_sub returns None when the result would be negative. The caller can map that absence to a domain error.": "checked_sub devuelve None cuando el resultado no se puede representar.",
 "x balance, y debit. Return remaining amount or −1 to encode None.": "Resta y al saldo x o devuelve −1 si no alcanza.",
 "Iterator reduction": "Reducción de iteradores",
 "A report consumes two successful parser results.": "Suma progresiva.",
 "A Result-aware fold can stop on failure. Successful values update the accumulator exactly once.": "El acumulador recibe el siguiente valor válido en cada paso.",
 "x accumulated amount, y next valid value. Return updated sum.": "Añade el valor y al acumulado x.",
 "Ownership transfer": "Transferencia de propiedad",
 "A sender moves a vector into a consumer and the consumer appends records.": "Entrega de un vector.",
 "Passing by value transfers ownership. The sender cannot use the moved vector unless ownership is returned.": "Tras mover el vector, su nuevo dueño puede modificarlo y el anterior deja de usarlo.",
 "x original records, y appended. Return length after the move and resize.": "Calcula la longitud al mover x registros y añadir y.",
 "Big-endian decoding": "Decodificación de mayor a menor",
 "A network header carries an unsigned two-byte length.": "Lectura de datos de red.",
 "The first byte counts blocks of 256. Reading in host order would make the result platform dependent.": "El primer byte aporta los múltiplos de 256 y el segundo las unidades.",
 "x first byte, y second byte. Return big-endian value.": "Decodifica x seguido de y con el byte más significativo primero.",
 "Little-endian decoding": "Decodificación de menor a mayor",
 "A binary file stores a low byte first.": "Lectura de datos binarios locales.",
 "The second byte now has the larger weight. Test asymmetric bytes to expose reversed decoding.": "El segundo byte aporta los múltiplos de 256.",
 "x first byte, y second byte. Return little-endian value.": "Decodifica x seguido de y con el byte menos significativo primero.",
 "Frame validation": "Validación de tramas",
 "A receiver needs a full payload before dispatch.": "Recepción parcial de mensajes.",
 "A single read may return part of a frame. Retain the prefix until the rest arrives.": "Una lectura puede devolver solo parte de una trama. Conserva lo recibido hasta completarla.",
 "x required bytes, y received bytes. Return bytes still needed.": "Calcula cuántos bytes faltan si se requieren x y llegaron y.",
 "Fixed-width records": "Registros de ancho fijo",
 "An input buffer ends with a possible partial record.": "Búfer con fragmento final.",
 "chunks_exact exposes only complete chunks to the decoder. Preserve the remainder for the next read.": "chunks_exact entrega bloques completos y permite consultar el sobrante.",
 "x bytes, y record width. Return complete records.": "Cuenta registros completos de ancho y en x bytes.",
 "Alignment padding": "Relleno de alineación",
 "A binary writer aligns the next field.": "Escritura de campos binarios.",
 "Padding advances to the nearest valid boundary. An already aligned offset stays unchanged.": "Avanza hasta el próximo límite válido. Si ya está alineado no añadas bytes.",
 "x byte offset, y alignment. Return padding bytes.": "Calcula el relleno desde la posición x con alineación y.",
 "Message passing": "Paso de mensajes",
 "Two producers send records to one receiver.": "Dos productores y un receptor.",
 "A receiver can drain the channel after all sender handles drop. A forgotten sender may leave iteration waiting forever.": "El receptor puede vaciar la cola al cerrarse el último emisor.",
 "x and y messages sent reliably by two producers. Return received count after drain.": "Cuenta los mensajes recibidos tras vaciar el canal con envíos fiables de x e y mensajes.",
 "Channel capacity": "Capacidad del canal",
 "A bounded queue receives messages while its consumer pauses.": "Consumidor en pausa.",
 "A blocking send waits when the buffer fills. A nonblocking try_send reports rejected attempts instead.": "El envío sin bloqueo falla si no quedan espacios libres.",
 "x attempted nonblocking sends, y empty slots. Return successful sends.": "Cuenta los éxitos de x intentos sin bloqueo con y espacios.",
 "Ledger retries": "Reintentos contables",
 "A consumer receives two records carrying event IDs.": "Eventos de pago repetidos.",
 "A single ledger owner serializes writes but cannot distinguish retries without stored identity. Retain processed IDs.": "Un solo escritor serializa las operaciones, pero debe recordar las claves para evitar duplicados.",
 "x and y event IDs. Return unique effects.": "Cuenta los efectos únicos de los eventos x e y.",
 "Thread joining": "Espera de hilos",
 "Two producers start together and a caller joins their handles.": "Dos productores paralelos.",
 "A join waits for completion and surfaces a panic as an error. Starting both before joining allows overlap.": "join espera el final de cada hilo y permite detectar fallos.",
 "x and y worker durations. Return ideal time until both joins finish.": "Calcula el tiempo ideal hasta que terminen ambos hilos de duraciones x e y.",
 "Checked accumulation": "Acumulación verificada",
 "An eight-bit counter must report overflow to its caller.": "Contador de ocho bits.",
 "checked_add separates the valid maximum from an overflow. Test both sides of the boundary with a counter near its limit.": "checked_add distingue el valor máximo válido de un desbordamiento.",
 "x current offset above 248, y increment. Return 248+x+y or −1 if the sum exceeds 255. Restrict x to 0…7.": "Devuelve 248+x+y o −1 si supera 255. Usa x entre 0 y 7.",
 "Kotlin uses types to describe which values are possible. Learn to read a declaration, follow a branch and predict what a function returns before running it.": "Kotlin usa tipos para delimitar los valores posibles. Lee una declaración, sigue una rama y predice qué devuelve la función antes de ejecutarla.",
 "Follow a missing amount through a default value and into a total. Would an explicit zero take the same path?": "Sigue un importe ausente desde su valor predeterminado hasta el total. ¿Un cero explícito seguiría el mismo camino?",
 "A data structure makes some operations cheap. A search algorithm uses facts about the input to skip work safely.": "Cada estructura facilita ciertas operaciones. Los algoritmos aprovechan las propiedades de los datos para evitar trabajo innecesario.",
 "For a list of transfers, decide whether you need counts, the latest unmatched event or a position in sorted order.": "En una lista de transferencias, ¿necesitas frecuencias, el último evento sin pareja o una posición ordenada?",
 "An object combines data with rules for using it. Value objects describe what something is. Interfaces describe what another component can do.": "Los objetos combinan datos y reglas. Un objeto de valor describe algo y una interfaz define qué se puede hacer con él.",
 "Keep the currency on Money and ask a separate rate provider for the conversion rate. Which part should change when a bank changes its API?": "¿Qué debe validar una cuenta y qué puede delegar en una política externa?",
 "A pure transformation produces a result from its inputs without changing them. Combining small transformations lets you inspect and test each intermediate result.": "Las funciones puras transforman datos sin cambiarlos. Divide un cálculo en pasos que puedas probar por separado.",
 "Try filtering failed transfers before grouping by currency. Would the same groups exist if you grouped first?": "¿Qué pasa si cambias el orden de filtrado y transformación?",
 "A coroutine can suspend while it waits, freeing its thread for other work. A scope tracks which operations belong together and when they must stop.": "Una corrutina puede suspenderse y liberar el hilo mientras espera. El ámbito agrupa tareas y controla su duración.",
 "Imagine leaving a screen while two requests are pending. Which scope owns their results and who should cancel them?": "Si se cancela una petición, ¿qué tareas hijas deberían detenerse?",
 "Threads can interleave operations on shared memory. Visibility determines what a reader can observe, atomicity determines what can happen between steps, and liveness asks whether work can finish.": "Los hilos intercalan operaciones. La visibilidad determina qué se observa y la atomicidad qué cambios son indivisibles.",
 "Draw the smallest sequence of reads and writes that breaks a counter. Then check whether the fix could leave a thread waiting forever.": "¿Cómo pueden perderse incrementos aunque todos los hilos vean el contador?",
 "A design pattern gives a name to a recurring design decision. Look for what changes and who should know about that change.": "Un patrón da nombre a una decisión de diseño recurrente. Identifica qué cambia y quién debe conocer ese cambio.",
 "A checkout needs one pricing rule but may have many receipt listeners. Which relationship selects behavior and which broadcasts a fact?": "¿Cómo añadirías una política de precios sin modificar el proceso de compra?",
 "A SQL query transforms sets of rows. Each join can change the number of rows, and grouping changes what a single result row represents.": "SQL transforma conjuntos de filas. Una unión puede multiplicarlas y una agrupación cambia lo que representa cada resultado.",
 "Start with one user and three payments. At which stage should the output become one row per user?": "¿Qué representa una fila antes y después de agrupar por cliente?",
 "Spring assembles application objects and routes HTTP requests. Separating transport, business rules and storage lets you change one layer and test the others independently.": "Spring construye objetos y dirige las solicitudes HTTP. Separar transporte, negocio y almacenamiento facilita probar cada parte.",
 "Follow a payment lookup from a URL to a repository and back. Where should a missing record turn into an HTTP status?": "¿Dónde validarías un importe y dónde convertirías un fallo en respuesta HTTP?",
 "Java records describe values, streams transform data and executors schedule work. Each abstraction leaves you responsible for a different boundary.": "Java ofrece registros para valores, flujos para transformaciones y ejecutores para tareas concurrentes.",
 "Before dispatching a reporting job, decide who owns its input list, how totals combine and who shuts down the workers.": "¿Quién protege los datos mutables y quién cierra el ejecutor?",
 "Rust checks who owns a value and how long a reference can be used. Enums make absence and failure explicit in a function’s return type.": "Rust comprueba la propiedad y la duración de las referencias. Las enumeraciones hacen explícitos los errores y la ausencia de datos.",
 "Design a parser that borrows the text and returns a number or a reason for failure. Can its caller still print the original text?": "¿Cuándo es suficiente prestar un valor en vez de transferirlo?",
 "Systems code moves values across boundaries. Bytes need an agreed order, and messages need a clear owner and a signal that input has ended.": "Al comunicar sistemas hay que acordar el orden de los bytes, quién recibe cada mensaje y cómo termina la transmisión.",
 "Trace a record from a byte buffer to a worker and then a ledger. Where could a truncated or duplicated record change the result?": "¿Cómo distingue el receptor un mensaje parcial del final de la entrada?",
 "Kotlin infers a type from the initializer. A val fixes the binding, while a var lets you replace the value. An object held by a val may still have mutable contents.": "Kotlin infiere el tipo a partir del valor inicial. val impide reasignar la referencia y var permite cambiarla. El objeto referenciado aún puede ser mutable.",
 "With val units = 4 and val price = 6L, units is an Int and price is a Long. Their product is the Long value 24. Assigning units = 5 would fail.": "Con val precio = 20, el tipo es Int. Con 20L es Long. Predice el tipo de precio * 3.",
 "An expression body returns the value after the equals sign. A block body uses explicit control flow, which makes it useful for validating inputs before a calculation.": "Una función de expresión devuelve lo que sigue al signo igual. Un bloque permite validar argumentos antes de devolver el resultado.",
 "fun twice(n: Int) = n * 2 returns 8 for 4. To check a precondition first, use a block with require followed by return, or call a validating helper in the expression.": "Si la cantidad es negativa, recházala antes de multiplicar por el precio.",
 "A when expression selects the first matching branch. A wider condition can hide a narrower one if you put it first.": "when selecciona la primera rama válida. Una condición amplia puede ocultar otra más específica.",
 "For a score of 95, checking score >= 60 first returns “pass” before the 90-point honors branch can run. Check the narrower range first.": "Si pruebas primero si la nota supera 60, una nota de 95 nunca llegará a la rama para más de 90.",
 "A nullable type can hold a value or null. The Elvis operator evaluates its fallback only when the left side is null. Zero is a present value.": "Un tipo anulable admite null. El operador Elvis solo evalúa la alternativa si falta el valor.",
 "With a default of 7, null becomes 7 and 0 stays 0. Replacing all nonpositive amounts would also change legitimate zero balances.": "Con importe ?: 10, null produce 10 y el número 0 conserva su valor.",
 "A loop visits one element at a time. An accumulator stores a summary of the part already processed, so you can compute a total without modifying the input.": "Un bucle visita elementos y el acumulador resume la parte procesada.",
 "For [4, −2, 3], the positive running totals are 4, 4 and 7. The ignored element leaves the running total unchanged.": "Al sumar 2, 4 y 1, el acumulador pasa de 0 a 2, luego a 6 y finalmente a 7.",
 "A frequency map associates each distinct key with a count. An unseen key starts at zero. With typical hash lookups, one pass takes expected O(n) time and storage grows with distinct keys.": "Un mapa de frecuencias guarda un contador por clave. Una clave nueva empieza en cero.",
 "After A, B, A the map holds A twice and B once. Counting all three events as distinct loses the repeat.": "Al leer A, B, A quedan dos apariciones de A y una de B.",
 "A stack remembers unfinished work in reverse order. A closing bracket must match the most recent unmatched opener, and the stack must be empty at the end.": "Una pila recuerda aperturas pendientes. Cada cierre debe corresponder a la apertura más reciente.",
 "In ([)] the closing parenthesis meets [ on top. Equal numbers of openers and closers cannot detect this nesting error.": "En ([)] el primer cierre no corresponde al corchete que está encima.",
 "A lower bound is the first position whose value reaches a target. In a sorted list, a middle comparison lets you discard half the remaining range. Equality keeps the middle position eligible.": "El límite inferior es la primera posición cuyo valor alcanza el objetivo. Descarta la mitad que ya no puede contenerlo.",
 "For [2, 5, 5, 9] and 5, index 2 matches but index 1 also matches. Continue left. For 10 the insertion point is 4. Halving gives O(log n) comparisons.": "En [1,3,3], el primer 3 ocupa el índice 1. Para 4 se devuelve 3.",
 "In sorted data, the two ends bound the useful sums. If the sum is too small, even the largest possible partner cannot rescue the left value. The opposite argument removes the right value.": "En datos ordenados, la suma de los extremos permite descartar uno sin perder una solución.",
 "For [1, 3, 6, 8] and 11, 1 + 8 is too small. Move left inward and 3 + 8 succeeds. Stop before the indices coincide. Each pointer moves at most n times.": "Si la suma es menor que el objetivo, mueve el puntero izquierdo hacia valores mayores.",
 "A data class generates equality and copy operations from its primary constructor properties. A copy is shallow, so mutable objects inside it can still be shared.": "Una clase de datos genera igualdad y copia a partir de las propiedades del constructor principal.",
 "Two separate USD values of 50 cents compare equal. Copying one with 60 cents leaves the original at 50. A list property would still point to the same list.": "Dos importes de 5 en monedas distintas deben ser diferentes. Incluye la moneda en el constructor.",
 "An interface specifies operations without choosing their implementation. Constructor injection lets the caller provide the collaborator that performs one of those operations.": "Una interfaz define operaciones. La delegación permite reutilizar una implementación existente.",
 "A converter given a fixed rate of 3 produces 12 for 4 even offline. Changing to a remote rate source leaves the conversion rule intact.": "Un contador puede registrar llamadas antes de delegarlas en un servicio de pagos.",
 "A lambda describes a computation. Filter makes a keep-or-drop decision, while map produces one output per surviving input. Kotlin collection operations here build intermediate collections.": "Una lambda representa un cálculo que se pasa como valor. filter selecciona y map transforma.",
 "For [−3, 0, 2], keeping positives produces [2]. Doubling yields [4]. Mapping alone would leave three elements.": "Filtra los positivos de [−1,2,3] y duplica los restantes para obtener [4,6].",
 "A higher-order function accepts or returns a function. A parameter of type (Int) -> Int promises one integer result for each integer argument.": "Una función de orden superior recibe o devuelve funciones. Su tipo indica qué datos acepta y qué resultado produce.",
 "For 12, a rule that subtracts 15 produces −3. Applying a zero floor afterward produces 0. Applying the floor only before the rule would still allow −3.": "Pasa una regla de descuento como (Int) -> Int y pruébala con distintos precios.",
 "The order of transformations encodes a business rule. Selecting eligible events before deduplication determines which event represents an ID. Grouping then keeps currencies independent.": "El orden de las transformaciones decide qué valores llegan a cada grupo.",
 "A failed A followed by paid A for 40 and a paid retry for 40 contributes 40. Deduplicating first loses the payment. Summing both successful rows doubles it.": "Filtra pagos fallidos antes de agrupar por moneda para excluirlos de los totales.",
 "Structured concurrency ties children to a parent scope. A scope completes only after its block and all of its children finish. Suspension lets another coroutine use the thread.": "La concurrencia estructurada enlaza las tareas hijas con su ámbito. El padre espera a que terminen.",
 "If children start together and finish at virtual times 30 and 80 ms, the caller resumes no earlier than 80 ms even if the block launched them immediately.": "Si una solicitud inicia dos consultas, su cancelación debe alcanzar ambas.",
 "Async starts work and returns a Deferred. Await suspends until its result is ready. Independent operations can overlap if both start before the first wait.": "async devuelve un resultado diferido. Inicia las tareas independientes antes de esperar con await.",
 "A 70 ms lookup and a 120 ms lookup ideally take 120 ms together or 190 ms in sequence. If the second needs the first result, overlap would be incorrect.": "Dos esperas simultáneas de 2 y 3 segundos tardan unos 3 segundos. En serie tardan 5.",
 "Cancellation asks a coroutine to stop. Cancellable suspensions or explicit checks observe the request. A finally block releases resources, and joining waits for the child to finish.": "La cancelación es cooperativa. Un cálculo largo debe comprobar su estado y liberar recursos al terminar.",
 "Cancel a worker while it is in delay after tick 1. Cleanup runs before join returns. A tight loop without cancellation checks could continue working.": "Comprueba isActive dentro del bucle y usa finally para cerrar el archivo.",
 "A volatile write publishes a value to subsequent reads of that field. This helps a worker observe a stop signal. Visibility alone cannot make several separate actions indivisible.": "Una escritura volatile publica los cambios anteriores para quien lea después esa señal.",
 "A reader can see stop change to true on its next check. If it is blocked indefinitely in another operation, changing the flag alone cannot wake it.": "Escribe el resultado antes de activar la bandera. Lee la bandera antes de consultar el resultado.",
 "An increment reads, computes and writes. Two threads can read the same old value and overwrite one another. An atomic increment makes the whole update one indivisible operation.": "Incrementar implica leer, calcular y escribir. Usa una operación atómica o protege los tres pasos.",
 "Both workers read 7. Both compute 8 and write 8. The expected result is 9. Making the field volatile alone still allows this sequence.": "Dos hilos leen 7 y escriben 8. El resultado correcto tras dos incrementos era 9.",
 "Deadlock occurs when each participant waits for a resource held by another in a cycle. A single global order prevents a cycle because every acquisition moves toward a higher ID.": "Un interbloqueo ocurre cuando cada participante espera un recurso que otro retiene.",
 "For transfers 2 to 9 and 9 to 2, both operations take lock 2 first. One waits before owning lock 9, so the other can finish.": "Si ambos hilos adquieren primero A y luego B, evitan el ciclo A-B y B-A.",
 "Strategy treats an interchangeable algorithm as a dependency. The caller chooses a pricing policy, and checkout invokes the same operation for every policy.": "Estrategia encapsula algoritmos intercambiables detrás de una operación común.",
 "For 200 cents, a standard rule may return 200 while a ten-percent discount returns 180. A new rule can be tested without editing checkout.": "El carrito puede recibir una política normal o promocional sin modificar el flujo de compra.",
 "Observer lets subscribers react to an event without the publisher knowing each reaction. Taking a snapshot defines who receives the event when subscriptions change during delivery.": "Observador permite suscribirse a eventos sin acoplar al emisor con cada receptor.",
 "A and B are subscribed. A leaves during the first event. Both receive that event, and only B receives the second.": "Copia la lista antes de notificar si los receptores pueden cancelar su suscripción durante la entrega.",
 "WHERE chooses individual rows before grouping. An aggregate combines the rows in each group. HAVING then chooses groups using the computed value.": "WHERE filtra filas antes de agrupar. HAVING decide qué grupos aparecen después de calcular los agregados.",
 "Paid amounts 60 and 50 survive the row filter. A failed 90 drops out. The sum 110 clears a threshold of 100 even though neither payment alone does.": "Filtra pagos confirmados y conserva solo clientes cuya suma supere el límite.",
 "A left join keeps a left-hand row when no right-hand match exists. An ON condition defines a match. A later WHERE condition can remove the null-extended row.": "LEFT JOIN conserva filas de la izquierda aunque falten coincidencias.",
 "A user with only failed payments has one placeholder row after a paid-only left join. COUNT(*) gives 1, while COUNT(payment.id) gives 0 because the key is null.": "Un cliente sin pagos aporta una fila a COUNT(*) y cero a COUNT(pago.id).",
 "A Spring service contains a business operation. Its constructor declares what it needs, and Spring supplies a matching bean. Tests can construct the service directly with a fake.": "El servicio contiene las reglas de negocio. Spring le entrega sus colaboradores por el constructor.",
 "A fake repository returns a payment for ID 8 and absence for ID 9. Both service paths can run without an HTTP server or database.": "Prueba el servicio con un repositorio en memoria sin iniciar un servidor HTTP.",
 "A controller translates HTTP to a service call. The service preserves business distinctions, and the repository retrieves the facts needed to make them.": "El controlador convierte HTTP en una llamada al servicio. El servicio distingue errores de negocio del resultado correcto.",
 "An existing user without payments gets 200 with zero cents. An unknown user gets 404 under this contract. A total query alone can collapse those cases.": "Un recurso ausente se puede traducir a 404 y una entrada inválida a 400.",
 "Java records prevent reassignment of components. A list component can still refer to mutable data. Copy the container on entry and choose immutable element types.": "Los registros de Java impiden reasignar componentes, pero los objetos que contienen pueden cambiar.",
 "After creating a receipt from [A], append B to the caller’s list. A receipt holding a defensive copy still contains only A.": "Usa List.copyOf al construir un recibo para aislarlo de modificaciones posteriores.",
 "A collector describes how to combine stream elements. A grouping classifier picks the bucket and a downstream collector summarizes the contents of each bucket.": "Un colector describe cómo acumular y combinar elementos de un flujo.",
 "USD 4, EUR 6 and USD 9 produce USD 13 and EUR 6. A single sum would mix different units.": "Agrupa por moneda y suma los centavos de cada grupo por separado.",
 "An executor separates submitted work from the threads that run it. A fixed pool limits active workers. A Future represents a pending result, and shutdown stops new submissions.": "Un ejecutor separa la entrega de tareas de su ejecución. El propietario debe cerrarlo al terminar.",
 "Two workers can start two of four tasks immediately. Task 2 may finish first, yet reading futures in submission order still presents task 1 first.": "Con dos hilos y cinco tareas largas, tres esperan al inicio.",
 "A borrowed string slice gives temporary read access to UTF-8 data. Ownership stays with the caller. Its length counts bytes, which may differ from the number of visible characters.": "Un segmento de cadena prestado permite leer sin transferir la propiedad y no puede sobrevivir al dueño.",
 "The string é occupies two UTF-8 bytes. Reading its byte length twice through a shared reference leaves the owner free to print it.": "Una función puede recibir &str y devolver una parte de la entrada mientras esta siga viva.",
 "An enum represents one of several alternatives. Matching an Option forces the caller to consider both a present value and absence.": "Una enumeración representa una alternativa entre varias. match exige considerar los casos posibles.",
 "Some(0) renders the number zero. None can render “missing”. Using zero as a sentinel would erase this distinction.": "Some(0) representa un cero presente. None representa ausencia.",
 "A Result carries either success or an error. In a compatible function, the question mark extracts the success value or returns the error early.": "Result contiene un éxito o un error. El operador ? devuelve el error al llamador y evita continuar.",
 "Parsing [“4”, “x”, “6”] stops at x. The caller receives a parse error instead of a misleading partial sum of 4.": "Si falla el segundo registro, el tercero no se procesa al propagar el error.",
 "Byte order determines the weight of each byte. In big-endian order the first byte represents groups of 256. Check the slice length before indexing.": "El orden de los bytes determina qué posición tiene más peso al reconstruir un entero.",
 "Bytes [2, 3] represent 2 × 256 + 3 = 515. Reversing their weights yields 770. A single byte cannot represent the complete field.": "Los bytes [1,0] representan 256 si el primero pesa más o 1 si pesa menos.",
 "A channel moves records to one owner of the ledger. One writer avoids concurrent map updates. Deduplication is a separate rule that handles repeated delivery.": "Un canal entrega mensajes a un único responsable del registro. Aun así, hay que detectar duplicados.",
 "Two senders publish A for 30 and one publishes B for 5. Counting A once gives 35. The consumer can finish draining only after every sender is dropped.": "El receptor termina de vaciar el canal cuando se descarta el último emisor.",
 "Each unit contributes the same price. Multiplying the unit price by the number of units gives cents for one invoice.": "Multiplica el precio unitario por la cantidad de unidades.",
 "Both balances use the same unit. Adding them preserves the combined value.": "Los saldos usan la misma unidad, por lo que puedes sumarlos directamente.",
 "A discrepancy measures distance. Swapping the balances must leave the size of the gap unchanged.": "La diferencia absoluta mide la distancia sin importar el orden.",
 "Every item visits both stages. The slower stage limits the number that can finish.": "Cada elemento pasa por ambas etapas. Suma sus tiempos.",
 "Both clocks start together. The result becomes available when the slower request finishes.": "Los relojes empiezan juntos. El más lento determina el final.",
 "The integer quotient counts complete groups. A partial box cannot increase that count.": "El cociente entero cuenta solo los grupos completos.",
 "Any leftover record needs its own page. An exact multiple needs no extra page.": "Si quedan registros sueltos necesitas otro grupo.",
 "A remainder counts the items left after removing as many complete groups as possible.": "El residuo cuenta los elementos que no completan un grupo.",
 "An odd sum gives a midpoint halfway between two integers. Choose the larger neighbor.": "Si la suma es impar, la división entera descarta la fracción del punto medio.",
 "Each available slot absorbs one request. Waiting starts only when demand exceeds capacity.": "Cada espacio disponible absorbe un trabajo. La espera nunca es negativa.",
 "Every elapsed millisecond consumes the budget. Once exhausted, the remaining allowance stays at zero.": "Cada milisegundo transcurrido reduce el tiempo disponible.",
 "The threshold applies to quantity. Compute the full bill before rounding the discount so fractional savings accumulate.": "Compara con el umbral antes de aplicar el cargo.",
 "Only the units beyond the boundary pay the higher price. Split the order into two bands.": "Solo cuentan las unidades que superan el límite.",
 "The percentage component rounds separately. A positive fractional cent of that fee requires a full cent.": "Multiplica antes de dividir para conservar la precisión del porcentaje.",
 "A rate in tenths requires a scale change. Multiply before rounding to preserve fractional contributions.": "Una tasa en décimas requiere dividir el producto por diez.",
 "Each copy contributes once to the numerator. The denominator counts copies, including repeated ones.": "Cada copia aporta una vez el tamaño del original.",
 "The axes are perpendicular. Their squared contributions add without a cross term.": "Los ejes son perpendiculares. Calcula cada distancia por separado.",
 "Opposite sides contribute equal lengths. The perimeter counts edge segments, so a corner adds no extra segment.": "Los lados opuestos tienen la misma longitud. Cuenta cada uno dos veces.",
 "There is one fewer interior coordinate than unit intervals on each axis. Every interior x can pair with every interior y.": "Los intervalos interiores son uno menos que los puntos.",
 "A complete preceding row occupies 32 slots. The first column of the first row has offset zero.": "Cada fila anterior ocupa el ancho completo.",
 "Swapping endpoints preserves the interval. Include both endpoints, even when the interval contains just one value.": "Intercambiar los extremos conserva la distancia absoluta.",
 "Choosing a first position leaves one fewer choice for the second. Each unordered pair appears in both directions.": "Tras elegir una posición, exclúyela y evita contar dos veces la misma pareja.",
 "A pair must belong to one team. Combining the teams before counting would introduce cross-team pairs.": "Ambos miembros de la pareja deben pertenecer al mismo grupo.",
 "Consecutive terms increase by one. Pairing outer terms gives a constant sum, with a possible middle term.": "Los términos consecutivos aumentan de uno en uno. Empareja los extremos.",
 "The remainder tells you how much of the final tile is occupied. An exact fit requires no padding.": "El residuo indica cuánto falta para la siguiente frontera.",
 "Forward distance wraps at midnight. Crossing midnight adds a cycle, while identical times require no travel.": "La distancia hacia adelante vuelve al inicio al cruzar el límite.",
 "There are two routes around a ring. Their lengths add to one full revolution.": "Compara las dos rutas del círculo y toma la menor.",
 "Convert hours to the same unit as the minutes before combining them.": "Convierte las horas a minutos antes de sumar.",
 "The high byte counts blocks of 256. Incrementing x changes the result by a full block.": "El byte alto indica cuántos bloques de 256 hay.",
 "Here y carries the larger place value. Switching byte order changes the result whenever the bytes differ.": "Aquí el segundo byte aporta los múltiplos de 256.",
 "The remainder selects one of 17 buckets. Different keys can share a bucket, so a bucket number alone cannot identify a key.": "El residuo elige una posición dentro del intervalo permitido.",
 "After slot 31 the cursor returns to slot 0. A full revolution leaves the cursor unchanged.": "Después de la posición 31 el cursor vuelve a cero.",
 "A round ends after all workers take their two jobs. One extra job forces an additional round.": "Una ronda termina cuando cada trabajador ha atendido una tarea.",
 "Memory adds across threads. Only the part above the fixed budget counts as excess.": "Suma la memoria que utiliza cada hilo.",
 "The delay increases on each retry. The elapsed wait includes every delay, including the shortest one.": "El retraso aumenta en cada intento. Sigue la secuencia paso a paso.",
 "The departing subscriber still receives the first event. Each later event has one fewer recipient.": "El suscriptor que se retira deja de recibir mensajes posteriores.",
 "Every complete group of three contains one failed payment. A trailing partial group has no failure.": "Cuenta primero los grupos completos de tres.",
 "A miss replaces a normal read. If all reads already cost one unit, charge only the extra cost for each miss.": "Un fallo de caché sustituye una lectura rápida por otra más costosa.",
 "The fullest shard sets the allocation for all shards. Smaller shards can leave unused slots.": "La partición más llena determina la capacidad necesaria.",
 "Consistent ordering makes the encoding independent of which lock was requested first. The base exceeds every possible ID.": "Ordenar los recursos de forma consistente evita ciclos de espera.",
 "A divisor shared by two numbers also divides their remainder. Replacing a pair with the smaller number and the remainder preserves the greatest common divisor.": "Un divisor común divide ambos números sin dejar residuo.",
 "The first shared tick is the least common multiple. Shared factors belong in the product only once.": "La primera coincidencia es el menor múltiplo común positivo.",
 "Removing the lowest binary digit by integer division shortens a positive number by one bit.": "Eliminar el último dígito binario equivale a dividir por dos.",
 "The remainder after division by two reveals the last bit. A zero bit occupies space without adding to the count.": "El residuo al dividir por dos identifica el último bit.",
 "Remainder by ten extracts the final digit. Integer division by ten exposes the next digit.": "El residuo al dividir por diez extrae la última cifra.",
 "Each extracted digit goes on the right of the new number. Shifting the previous result one decimal place creates room.": "Incorpora cada cifra extraída al extremo del nuevo número.",
 "Consecutive squares bracket the product. Choose the lower root, including an exact square.": "Compara cuadrados consecutivos para encontrar la raíz entera.",
 "Test candidates only up to the smaller input. Both remainders must be zero for a candidate to count.": "Solo es necesario probar candidatos hasta el menor de los dos números.",
 "Each doubling multiplies the current value by two. Starting at or above the threshold takes zero steps.": "Cada duplicación multiplica el valor anterior por dos.",
 "Each step consumes the previous result. Taking a remainder after every step keeps the state bounded.": "Cada paso depende del anterior. Aplica el módulo en cada actualización.",
 "A running sum changes only when a row qualifies.": "La suma cambia solo al aceptar una fila.",
 "The first accepted score establishes the peak. Smaller scores leave it unchanged.": "El primer valor aceptado establece el máximo. Solo lo supera uno mayor.",
 "Start with the first accepted value. A made-up initial zero could win against every positive score.": "Inicializa el mínimo con el primer valor válido para que un cero artificial no altere el resultado.",
 "Maintain a sum and a count. Dividing early throws away fractions that can affect the final average.": "Conserva la suma y la cantidad. Divide al final para no perder fracciones.",
 "The spread measures the gap between two extremes. One accepted value gives a spread of zero.": "El rango es la diferencia entre extremos. Con un solo valor es cero.",
 "The position belongs to the filtered sequence. A skipped row never increases the weight.": "La posición se cuenta después de filtrar. Las filas descartadas no aumentan el peso.",
 "The position in the retained sequence controls the sign. Skipping a row preserves the next sign.": "La posición filtrada determina el signo. Saltar una fila conserva el turno.",
 "A decrease contributes zero but sets a new baseline for the next increase. The first retained value establishes the baseline.": "Un descenso aporta cero pero establece la base siguiente. El primer valor establece la base inicial.",
 "A load balancer divides requests among healthy instances. If one fails, the remaining instances must absorb its traffic. Two servers rated at 60 per second can handle 100 together but only 60 after a failure.": "El equilibrador reparte solicitudes entre servidores sanos. Dos servidores de 60 solicitudes por segundo admiten 100 juntos, pero solo 60 si falla uno.",
 "A cache trades freshness for faster repeated reads. At an 80% hit rate, only 20 of 100 reads reach the database. A stale entry can still return yesterday’s price.": "La caché acelera lecturas repetidas a cambio de posible desactualización. Define cuándo invalidar los datos.",
 "A queue lets a producer run ahead of its consumers. If 90 jobs arrive per second and 70 leave, the backlog grows by 20 each second. A buffer buys time while you slow producers or add capacity.": "Una cola absorbe ráfagas. Si llegan más tareas de las que se procesan, crece la espera.",
 "A replica applies writes after the primary commits. A balance read from a lagging copy immediately after a transfer can show the old amount. Track which version the reader needs.": "Una réplica aplica cambios después del primario. Una lectura inmediata puede devolver el valor anterior.",
 "Partitioning routes records to owners using a key. Keeping one account’s entries together simplifies its totals, but a very busy account can overload a single shard.": "La clave de partición decide el destino de cada registro. Una clave muy frecuente concentra carga.",
 "Retries consume capacity too. If every failed call sends two more attempts while a dependency is down, a small outage can fill the caller’s entire worker pool.": "Los reintentos también consumen capacidad. Limita los intentos y espacia las llamadas.",
 "Idempotency means a repeated request has the same business effect as one request. Record a unique transfer ID and the debit atomically so a lost response cannot trigger a second debit.": "Una operación idempotente conserva el mismo efecto aunque se repita la solicitud.",
 "A database commit and an event publish can fail independently. An outbox saves the pending event with the change. A relay publishes it later, and consumers handle repeats.": "Guardar y publicar son operaciones separadas. Una bandeja de salida transaccional guarda el evento junto con el cambio.",
 "A slot stays busy until its query finishes. With 100 ms per query, one slot can finish about ten queries per second. More callers can create a queue without increasing throughput.": "La conexión queda ocupada hasta terminar la consulta. La duración y el tamaño del grupo limitan el rendimiento.",
 "A worker can crash after sending a receipt but before acknowledging it. A stable event ID lets the next worker recognize the retry. Check both delivery and duplicate effects.": "Si un proceso falla después de enviar un recibo y antes de confirmar, la entrega puede repetirse. Detecta duplicados.",
 "Your working directory is the starting point for relative paths. A leading dot hides a file from a normal listing, even when the file is readable.": "Las rutas relativas parten del directorio actual. Los nombres que empiezan con punto normalmente están ocultos.",
 "An absolute path starts at the filesystem root. A relative path starts where you are. Moving into a project changes which file a short name resolves to.": "Una ruta absoluta empieza en la raíz. Una relativa depende de tu ubicación.",
 "A directory groups names. Copying creates an independent destination, so editing a copied configuration leaves the original intact.": "Un directorio agrupa nombres. Copiar crea un archivo independiente y mover cambia la ubicación.",
 "A filename pattern can be interpreted by your shell before the search starts. Quotes let the search tool apply it inside each directory instead.": "El intérprete puede expandir patrones antes de ejecutar el comando. Usa comillas para conservar el patrón.",
 "Permissions are separate for owner, group and others. Adding one execute bit can make a script runnable without broadening access for everyone.": "Los permisos distinguen propietario, grupo y otros. Lectura vale 4, escritura 2 y ejecución 1.",
 "Output redirection sends text into a file. Truncating twice loses the first line. Appending the second write preserves both lines.": "La redirección envía la salida a un archivo. > sustituye el contenido y >> añade al final.",
 "A pipeline passes one command’s output to the next command as input. Filtering before counting measures only matching lines.": "Una tubería conecta la salida de un comando con la entrada del siguiente.",
 "Consecutive duplicates form runs. In A B A, the two As are separate runs. Sorting first brings equal values together for a single count.": "uniq agrupa repeticiones consecutivas. Ordena antes para reunir valores dispersos.",
 "A running process, a listening port and a healthy endpoint are three different observations. A process can be alive while its HTTP handler fails.": "Comprueba por separado el proceso, el puerto y la respuesta del servicio.",
 "Logs show the sequence before an outage. Restarting changes the current state, so preserve the evidence first and then check the user-visible endpoint.": "Los registros muestran la secuencia anterior al fallo. Filtra por servicio y revisa los últimos eventos.",
 "A stopped container disappears from a running-only list. A healthy API process may still be unable to serve a request if its broker is offline.": "Un contenedor detenido desaparece de la lista de activos. Incluye los detenidos para diagnosticarlo.",
 "Each connection remains occupied during a query. Doubling query time halves the ideal capacity of a fixed pool. Check whether the wait queue grows under sustained load.": "Una conexión permanece ocupada mientras trabaja. Si todas están ocupadas las solicitudes esperan.",
 "Publishing records advances the end of a Kafka partition. Processing advances a consumer’s position. The distance between them is a measure of outstanding work.": "La publicación avanza el final del registro. La diferencia con la posición confirmada indica el retraso.",
 "A live subscriber can miss events while disconnected. A configured persistent stream retains matching messages so a consumer can catch up later.": "Un suscriptor desconectado puede perder mensajes en directo. La persistencia permite recuperarlos.",
 "A receipt can be accepted into a queue before any worker delivers it. Check that the backlog falls and processing succeeds after recovery.": "Una cola puede aceptar un recibo antes de que el consumidor termine. La confirmación indica que ya lo procesó.",
 "A request can finish only when every required stage succeeds. Follow one request at a time and compare where it stopped with where the design expected it to go.": "Sigue una solicitud por cada etapa obligatoria. Todas deben completarse para que tenga éxito.",
 "Capacity is limited by the busiest required resource. If 200 reads arrive each second and half hit the cache, compare the remaining 100 with database throughput.": "El recurso obligatorio más ocupado limita la capacidad. Compara la demanda por segundo con la capacidad de cada etapa.",
 "A circuit breaker opens after repeated failures and rejects calls quickly. A later probe tests recovery. Use it when repeated waits would tie up the caller’s workers.": "El cortacircuitos se abre tras fallos repetidos y rechaza llamadas rápidamente. Después permite una prueba de recuperación.",
 "A saga coordinates local commits. If payment fails after inventory was reserved, a compensating step releases that reservation. Compensation can fail too, so make retries safe.": "Una saga coordina transacciones locales. Si falla el pago después de reservar inventario, una compensación libera la reserva.",
 "Kafka retains records in ordered partitions. Two groups can read the same record independently. A group restarting before a commit may process an event twice.": "Kafka conserva registros ordenados por partición. Dos grupos leen de forma independiente. Reiniciar antes de confirmar puede repetir una entrega.",
 "Core NATS routes a publication to active subscribers on a subject. A queue group shares work among its members. An offline group cannot replay a missed live publication.": "NATS básico entrega a suscriptores activos. Un grupo distribuye el trabajo y pierde los mensajes enviados mientras está desconectado.",
 "JetStream can store a publication before a consumer receives it. If an acknowledgment never arrives, the configured consumer can receive the same message again.": "JetStream puede almacenar mensajes antes de entregarlos. Si falta la confirmación, el consumidor puede recibirlos otra vez.",
 "A RabbitMQ exchange routes a message into matching queues. A worker acknowledges processing. If it disconnects first, another worker may receive the delivery.": "RabbitMQ dirige mensajes a las colas correspondientes. Si un trabajador se desconecta antes de confirmar, otro puede recibir la entrega.",
 "Repair a result": "Corregir un resultado",
 "Fix the incorrect adjustment in the starter. Print the result of one pair.": "Corrige el ajuste erróneo del código inicial e imprime el resultado de un par.",
 "Trace the value before the final addition.": "Sigue el valor antes de la suma final.",
 "Implement the rule": "Implementa la regla",
 "Implement evaluate(x, y) for one input pair. Print its result.": "Implementa evaluate(x, y) para un par e imprime el resultado.",
 "Translate the contract into a Kotlin expression. Try equal inputs.": "Expresa la regla en Kotlin y prueba valores iguales.",
 "Check a prediction": "Comprobar una predicción",
 "Read x, y and a proposed result. Print 1 if the proposed result is correct, 0 otherwise.": "Lee x, y y la predicción. Imprime 1 si es correcta y 0 si falla.",
 "Compare the prediction to the computed result.": "Compara la predicción con el resultado calculado.",
 "Combine two cases": "Combinar dos casos",
 "Read two independent pairs. Print the sum of the two results.": "Lee dos pares independientes e imprime la suma de sus resultados.",
 "Call the same rule twice and keep both results.": "Aplica la misma regla dos veces y guarda ambos resultados.",
 "Measure change": "Medir el cambio",
 "Read two independent pairs. Print the absolute difference between their results.": "Lee dos pares e imprime la diferencia absoluta entre los resultados.",
 "Subtract the smaller result from the larger one.": "Resta el resultado menor del mayor.",
 "Count matches": "Contar coincidencias",
 "Print how many pairs produce the target result.": "Imprime cuántos pares producen el objetivo.",
 "Increment the counter only on equality.": "Incrementa el contador solo si hay igualdad.",
 "Locate the last match": "Ubicar la última coincidencia",
 "Print the last zero-based index producing the target or −1 if none matches.": "Imprime el último índice desde cero que produce el objetivo o −1 si no aparece.",
 "Keep updating the index on every match.": "Actualiza el índice en cada coincidencia.",
 "Audit a batch": "Auditar un lote",
 "Print the sum of all results including any error codes. Return 0 for no rows.": "Imprime la suma de resultados incluidos los códigos de error. Sin filas devuelve 0.",
 "Treat this as a numeric audit. Include negative codes.": "Incluye también los códigos negativos.",
 "Find the peak": "Encontrar el máximo",
 "Print the largest result or 0 for no rows. A negative peak is valid.": "Imprime el mayor resultado o 0 si no hay filas. El máximo puede ser negativo.",
 "Initialize the maximum from the first real result.": "Inicializa el máximo con el primer resultado real.",
 "Longest matching run": "Racha más larga",
 "Print the longest consecutive run of results equal to the target. Return 0 for no matches.": "Imprime la mayor cantidad de resultados consecutivos iguales al objetivo o 0 si no hay coincidencias.",
 "Reset the current run on a miss. Keep the best length separately.": "Reinicia la racha cuando falle y conserva el máximo aparte.",
 "A regional store needs a receipt writer and payment client that always match.": "Una tienda regional necesita una impresora de recibos y un cliente de pagos compatibles.",
 "A wrapper must block a statement read before it reaches storage.": "Un intermediario debe bloquear la consulta del extracto antes de acceder al almacenamiento.",
 "A dispatcher needs to persist an action and run it later.": "Un despachador debe guardar una acción y ejecutarla después.",
 "A fixed client expects cents but a legacy interface accepts whole units.": "Un cliente usa centavos y una interfaz antigua acepta solo unidades enteras.",
 "A client chooses one of several shipping algorithms on each request.": "El cliente elige un algoritmo de envío en cada solicitud.",
 "Several independent form controls need a central coordinator to set a button state.": "Varios controles necesitan un coordinador que actualice un botón.",
 "An editor must restore its earlier state without exposing its internal representation.": "Un editor debe recuperar un estado anterior sin revelar sus datos internos.",
 "Several new reports must traverse a stable family of ledger entry types.": "Varios informes nuevos deben recorrer tipos estables de movimientos contables.",
 "Factory Method": "Método fábrica",
 "A delivery workflow is fixed, but each region supplies its own courier.": "Cada región elige su mensajero.",
 "Put creation behind an overridable method. The base workflow asks for a courier and uses its contract. A region changes only the creator, so the dispatch sequence stays in one place.": "La subclase crea el producto que usará el flujo común.",
 "For one stable product, injecting a courier directly is simpler. Abstract Factory becomes useful when several products must match.": "Evita crear subclases para una elección trivial.",
 "x parcels, y cents per parcel from the selected courier. Return the quote.": "Cotiza x paquetes a y centavos cada uno.",
 "Dispatch an order": "Despachar",
 "City creates a bike courier": "Crear mensajero local",
 "The courier quotes per parcel": "Cotizar por paquete",
 "Dispatch": "Despacho",
 "City.create": "City.create",
 "Bike courier": "Ciclista",
 "send asks the subclass for a product before calling quote.": "El despacho pide al creador un mensajero antes de cotizar.",
 "How can you introduce a second region without copying send?": "¿Qué cambia al añadir una región?",
 "Abstract Factory": "Fábrica abstracta",
 "A checkout needs a payment client and a receipt printer configured for the same region.": "Un cliente y una impresora deben ser compatibles.",
 "Choose a family once. The factory returns two different products through stable interfaces. Switching the family replaces both products together and avoids incompatible combinations.": "Una fábrica crea una familia completa de productos.",
 "Adding a new product type changes every factory. Use a single factory method if only one component varies.": "Añadir otro tipo de producto obliga a cambiar todas las fábricas.",
 "x processing fee, y printing fee. Return total cost for one matching pair.": "Suma el costo de procesar x y el de imprimir y.",
 "Choose local family": "Elegir familia",
 "Create client and printer": "Crear cliente e impresora",
 "Combine the two charges": "Sumar cargos",
 "Local": "Local",
 "Pay": "Pago",
 "Print": "Impresión",
 "Both products come from the same regional factory.": "La misma fábrica proporciona ambos productos.",
 "What prevents a caller from mixing providers?": "¿Qué impide combinar familias?",
 "Builder": "Constructor por pasos",
 "A quote has optional services and must be validated before release.": "Una cotización ofrece cargos opcionales.",
 "Collect choices in a temporary builder. Build checks the combined state and produces an independent final value. The client controls the order of optional steps.": "Acumula opciones y valida el resultado antes de entregarlo.",
 "For two ordinary optional arguments, Kotlin named parameters are usually enough. Keep the mutable builder out of shared state.": "Para pocos argumentos bastan parámetros con nombre.",
 "x base price, y selected fee. Return final price.": "Añade la tarifa y al precio x.",
 "Start a quote": "Iniciar",
 "Add an optional fee": "Añadir tarifa",
 "Validate and freeze the result": "Validar y cerrar",
 "QuoteBuilder": "QuoteBuilder",
 "fee(2)": "fee(2)",
 "Quote(7)": "Quote(7)",
 "Changing the builder later leaves the earlier quote intact.": "La tarifa se suma al precio inicial antes de construir el valor.",
 "Which validation belongs in build rather than fee?": "¿Cuándo se valida el resultado?",
 "Prototype": "Prototipo",
 "A customer duplicates a saved payment plan and changes one field.": "Se necesita una variante de un plan guardado.",
 "Copy an existing configured instance. The copy starts with the original settings and receives a new limit. An immutable original remains usable for future copies.": "Copia el original y reemplaza solo lo que cambia.",
 "Kotlin copy is shallow. Copy mutable nested collections explicitly when the new object must own them.": "Una copia superficial puede compartir objetos mutables.",
 "x original limit, y replacement limit. Return the original after copying.": "Copia el límite x con el nuevo valor y. Devuelve el original.",
 "Read the saved plan": "Leer plan",
 "Copy with a new limit": "Cambiar límite al copiar",
 "Inspect the unchanged original": "Consultar original",
 "Original": "Original",
 "Saved plan 5": "Plan 5",
 "Revised plan 2": "Nuevo plan 2",
 "Both values originate from one configuration but have different limits.": "La copia modifica el límite sin alterar el plan anterior.",
 "What happens if both copies contain the same mutable list?": "¿Qué datos seguirían compartidos?",
 "Singleton": "Instancia única",
 "Several jobs need the same stateless currency lookup within a process.": "Varios clientes consultan una misma tabla.",
 "A Kotlin object initializes one accessible instance per class loader. Multiple callers reuse that identity. Immutable lookup data avoids coordinating updates.": "Kotlin inicializa el objeto una vez por cargador de clases.",
 "A singleton cannot enforce uniqueness across servers. Mutable global state can make tests depend on order. Prefer injected instances for request-specific state.": "El estado global mutable dificulta las pruebas y exige sincronización.",
 "x first calls, y later calls in one class loader. Return number of initialized tables for these calls.": "Cuenta las tablas inicializadas por x llamadas y luego y llamadas con el mismo cargador.",
 "Two callers request a table": "Solicitar tabla",
 "Kotlin initializes the object once": "Inicializar una vez",
 "Both references point to it": "Compartir referencia",
 "CurrencyTable": "CurrencyTable",
 "Caller A": "Cliente A",
 "Caller B": "Cliente B",
 "Both lookups converge on the same object identity.": "Ambos clientes reciben la misma instancia.",
 "Would a second JVM see that same object?": "¿Qué cambia con dos cargadores?",
 "Adapter": "Adaptador",
 "A legacy gateway accepts dollars while checkout speaks cents.": "Una pasarela antigua acepta unidades enteras.",
 "Implement the interface the client expects. Translate units at one boundary and delegate to the existing service. Reject unrepresentable values instead of silently truncating money.": "El adaptador traduce la interfaz y comprueba las unidades.",
 "A decorator keeps the same contract and adds behavior. Avoid an adapter when both components already agree on the units.": "Evita redondear sin una decisión explícita.",
 "x minor units, y units per whole. Return whole units or −1 if conversion is inexact.": "Convierte x unidades menores a grupos de y o devuelve −1 si sobra algo.",
 "Checkout sends cents": "Enviar centavos",
 "Adapter verifies exact divisibility": "Comprobar divisibilidad",
 "Legacy gateway receives whole units": "Enviar unidades",
 "Gateway": "Pasarela",
 "Legacy": "Anterior",
 "300 cents becomes 3 dollars at the interface boundary.": "El adaptador comprueba la conversión antes de delegar.",
 "How should a gateway respond to 301 cents?": "¿Qué ocurre si sobra un centavo?",
 "Bridge": "Puente",
 "Alerts vary independently by urgency and delivery channel.": "La urgencia y el canal varían por separado.",
 "Keep the alert hierarchy separate from transport implementations. Each alert holds a channel. Adding an urgent alert then works with every channel without creating a subclass per pairing.": "La alerta decide la frecuencia y delega la entrega en su canal.",
 "If there is only one stable dimension, a simple injected function may suffice. An adapter instead repairs a mismatch with an existing interface.": "Separar dos dimensiones fijas añade complejidad.",
 "x deliveries, y cost per delivery. Return the transport cost.": "Calcula x envíos a y por envío.",
 "Create urgent alert": "Crear alerta",
 "Alert selects repeat count": "Elegir repeticiones",
 "Channel computes delivery cost": "Calcular costo",
 "Urgent": "Urgente",
 "Channel": "Canal",
 "SMS": "SMS",
 "Urgency determines the repeat count. SMS determines cost per delivery.": "La alerta usa el canal elegido para calcular el costo.",
 "Could you add an email channel without subclassing Urgent?": "¿Qué cambia al añadir otro canal?",
 "Composite": "Objeto compuesto",
 "An invoice contains individual charges and nested bundles.": "Un pedido contiene productos y paquetes.",
 "Give a leaf and a group the same total operation. The group asks each child for its total, so recursion works for any nesting depth.": "Cada nodo ofrece la misma operación y los grupos suman sus hijos.",
 "Use a list for flat data. Reject cycles in user-built trees or recursive traversal may never finish.": "Evita ciclos al construir el árbol.",
 "x left subtree total, y right subtree total. Return parent total.": "Combina los subtotales x e y de ambos subárboles.",
 "Ask a bundle for its total": "Consultar paquete",
 "Each child returns its own subtotal": "Obtener subtotales",
 "Parent combines the results": "Sumar resultados",
 "Bundle": "Paquete",
 "Line 2": "Línea 2",
 "Bundle of 4": "Paquete de 4",
 "A parent sees the same total operation on both child types.": "La raíz agrega el importe de una línea y de otro paquete.",
 "Which object should know whether the second child is nested?": "¿Cómo se calcula un paquete vacío?",
 "Decorator": "Decorador",
 "A checkout can include optional insurance without changing the base quote.": "Un seguro modifica el precio base.",
 "Wrap the original quote using its own interface. Calling the outer quote delegates inward and then adds insurance. Wrappers can stack, so the sequence matters for percentage charges.": "Un envoltorio mantiene la interfaz y añade comportamiento al delegar.",
 "A proxy controls access. Here the intent is adding behavior. For a permanent fee, one calculation can be easier to follow.": "El orden de los decoradores puede cambiar el resultado.",
 "x base price, y insurance charge. Return wrapped price.": "Añade el seguro y al precio base x.",
 "Caller asks for insured price": "Pedir precio asegurado",
 "Wrapper queries base quote": "Consultar base",
 "Wrapper adds insurance": "Añadir seguro",
 "Caller": "Llamador",
 "Insured +2": "Seguro +2",
 "Base price 6": "Base 6",
 "The outer call waits for the inner answer before adding its fee.": "El seguro se suma después de consultar la base.",
 "Would a percentage tax before insurance give the same result as after?": "¿Importa aplicar primero el descuento?",
 "Facade": "Fachada",
 "A mobile app needs one operation to estimate order cost across subsystems.": "Una aplicación necesita una sola cotización.",
 "Expose one entry point for a common sequence. The facade calls inventory and shipping, then returns a combined answer. This limits how many subsystem details clients must learn.": "Una operación sencilla coordina inventario y envío.",
 "A facade cannot make independent writes atomic. Keep business rules in their owners so the facade stays small.": "Evita concentrar todas las reglas del negocio en la fachada.",
 "x goods subtotal, y shipping. Return the estimate.": "Suma el envío y al subtotal x.",
 "App requests an estimate": "Pedir estimación",
 "Facade queries stock and shipping": "Consultar servicios",
 "App receives one quote": "Recibir total",
 "Orders": "Pedidos",
 "Stock 4": "Existencias 4",
 "Shipping 3": "Envío 3",
 "One method coordinates two independent services.": "La fachada reúne los dos cargos para el cliente.",
 "Where should a stock-specific validation rule live?": "¿Qué dependencias desconoce el cliente?",
 "Flyweight": "Objeto ligero",
 "Thousands of receipt lines reuse a few currency formats.": "Muchas líneas usan los mismos formatos.",
 "Share immutable data by key. Each line keeps its own amount outside the shared format. Separating shared and per-use state saves space when duplication is large.": "Comparte el estado común inmutable y pasa los datos variables por separado.",
 "Measure memory before adding a pool. An unbounded key space can retain objects forever. This example assumes single-threaded access.": "El ahorro depende de cuánto se repitan las claves.",
 "x and y format IDs. Return the number of unique format objects required.": "Cuenta los formatos únicos para los identificadores x e y.",
 "Read two format keys": "Leer claves",
 "Reuse or create each format": "Reutilizar formatos",
 "Count shared objects": "Contar objetos",
 "Format 2": "Formato 2",
 "Line A": "Línea A",
 "Line B": "Línea B",
 "Both lines reuse one format. Their amounts remain separate.": "Las dos líneas pueden compartir formato sin compartir contenido.",
 "Which fields would make sharing unsafe?": "¿Qué datos pertenecen a cada línea?",
 "Proxy": "Representante",
 "A statement service should read a record only for its owner.": "Acceso protegido a un extracto.",
 "Present the same read interface as the underlying service. Check permission before delegating so denied requests never reach storage. A real service derives identity from a verified session.": "El representante verifica permisos antes de delegar en el servicio real.",
 "Keep the underlying service inaccessible to untrusted callers. Hiding a button alone cannot enforce access.": "También debes proteger el acceso directo al recurso.",
 "x requester ID, y owner ID. Return 1 if allowed or 0 if denied.": "Devuelve 1 si el solicitante x es el dueño y o 0 en caso contrario.",
 "Request a statement": "Pedir extracto",
 "Compare requester to owner": "Comprobar dueño",
 "Delegate or deny": "Delegar o denegar",
 "User 2": "Usuario 2",
 "Guard owner 3": "Dueño 3",
 "View": "Vista",
 "The guard rejects the request before invoking View.": "La comprobación impide una lectura no autorizada.",
 "What happens if another route exposes the underlying View?": "¿Se llega a consultar el extracto?",
 "Chain of Responsibility": "Cadena de responsabilidad",
 "A refund passes through ordered approval levels until someone can authorize it.": "Un reembolso puede requerir aprobación superior.",
 "Each handler knows its own limit and the next handler. A matching handler stops forwarding. Order determines who gets the first chance to respond.": "Cada responsable resuelve la petición o la envía al siguiente.",
 "Define the end of the chain explicitly. A required sequence in which every step must run may be clearer as a pipeline.": "Define qué ocurre si nadie puede resolverla.",
 "x requested, y first limit. Return level 1 for x at most y, otherwise level 2.": "Devuelve nivel 1 si x no supera y o nivel 2 si lo supera.",
 "Submit refund": "Enviar reembolso",
 "First approver checks limit": "Revisar límite",
 "Escalate only if necessary": "Escalar si hace falta",
 "Refund 6": "Reembolso 6",
 "Limit 3": "Límite 3",
 "Limit 10": "Límite 10",
 "The first handler forwards. The second accepts and stops.": "El primero deriva la petición y el segundo la aprueba.",
 "Who responds if every handler declines?": "¿Por qué importa el orden?",
 "Command": "Comando",
 "A scheduled credit needs to be stored as work and executed later.": "Un abono se ejecutará más tarde.",
 "Capture the receiver and arguments in a request object. A scheduler depends only on execute. It can queue or log requests without understanding account arithmetic.": "Encapsula la acción y los datos para poder encolarla.",
 "Running the same command twice can duplicate a payment. Use durable request identities for real retries. A direct call is enough for immediate work.": "Los reintentos requieren controlar los efectos duplicados.",
 "x initial balance, y credit. Return balance after one execution.": "Aplica una vez el abono y al saldo x.",
 "Queue a credit": "Encolar abono",
 "Scheduler invokes execute": "Invocar execute",
 "Account receives the amount": "Recibir importe",
 "Queue": "Cola",
 "Credit +2": "Abono +2",
 "Wallet 3": "Saldo 3",
 "The queued object captures the receiver and the credit amount.": "El programador ejecuta la acción sobre la cuenta.",
 "How would a duplicate command change the final balance?": "¿Qué pasa al repetirla?",
 "Interpreter": "Intérprete",
 "Analysts express approval limits as a tiny rule language.": "Los analistas combinan reglas de aprobación.",
 "Represent each expression as a node with an evaluation operation. A comparison node reads the amount and an AND node combines two child rules. The tree is built directly here.": "Un árbol representa expresiones que se evalúan sobre los mismos datos.",
 "Large grammars need dedicated tooling. For one fixed condition, a Boolean expression is easier to maintain.": "Una gramática grande requiere herramientas especializadas.",
 "x amount, y minimum. Return 1 when x reaches both y and 3, otherwise 0.": "Devuelve 1 si x alcanza tanto y como 3 o 0 si falla.",
 "Build a rule tree": "Construir árbol",
 "Evaluate the two minimum checks": "Evaluar mínimos",
 "Combine both answers": "Combinar",
 "And": "Y lógico",
 "AtLeast 2": "Mínimo 2",
 "AtLeast 3": "Mínimo 3",
 "The left check succeeds on 2. The right fails, so the result is false.": "Ambas comparaciones deben cumplirse.",
 "How could you support OR without editing AtLeast?": "¿Cómo añadirías una alternativa?",
 "Iterator": "Iterador",
 "A report consumes only the first few rows of a ledger.": "Un informe recorre filas sin conocer su almacenamiento.",
 "Expose traversal with hasNext and next. The consumer can stop early without knowing whether data lives in an array, a tree or a paged source.": "El cursor guarda la posición y permite avanzar bajo demanda.",
 "Keep one cursor per traversal. Reusing an exhausted cursor yields no values. Standard collection iterators usually suffice.": "Modificar la colección durante el recorrido puede invalidarlo.",
 "x available rows, y requested. Return rows visited.": "Cuenta las filas visitadas si hay x disponibles y se piden y.",
 "Obtain a fresh cursor": "Obtener cursor",
 "Advance while data remains": "Avanzar",
 "Stop at the requested count": "Detenerse al alcanzar el límite",
 "Report": "Informe",
 "Cursor": "Cursor",
 "Rows 4 and 8": "Filas 4 y 8",
 "A third request finds an exhausted cursor.": "El cursor separa el recorrido de la estructura interna.",
 "Why would two reports need two separate iterators?": "¿Dos recorridos comparten posición?",
 "Mediator": "Mediador",
 "A form enables submission only when its two controls agree.": "Varios campos controlan el mismo botón.",
 "Route changes to a coordinator. It reads both controls and updates the button. Neither field needs a reference to its sibling.": "El coordinador actualiza los controles sin que se conozcan entre ellos.",
 "Keep domain validation separate. A mediator coordinating every screen can accumulate unrelated responsibilities.": "Demasiadas reglas pueden sobrecargar al coordinador.",
 "x and y entered codes. Return 1 for equal codes or 0 otherwise.": "Devuelve 1 si los códigos x e y coinciden o 0 si difieren.",
 "Edit a field": "Editar campo",
 "Coordinator reads both values": "Leer ambos valores",
 "Coordinator updates the button": "Actualizar botón",
 "Form": "Formulario",
 "Field A": "Campo A",
 "Field B": "Campo B",
 "The mediator compares both inputs and updates the button.": "El coordinador compara los datos antes de habilitar el botón.",
 "Where should a third field announce a change?": "¿Dónde agregarías otro campo?",
 "Memento": "Recuerdo",
 "A user edits a quote and wants to undo the last change.": "Un editor necesita deshacer cambios.",
 "Let the owner capture its state in a snapshot. A history manager stores the snapshot and asks the owner to restore it later. Immutable snapshots cannot drift with later edits.": "El objeto guarda una instantánea y sabe cómo restaurarla.",
 "Large snapshots cost memory. Restoring local state cannot reverse an external bank transfer.": "Guardar demasiadas versiones puede consumir memoria.",
 "x original, y edited amount. Return amount after undo.": "Edita x para obtener y. Devuelve el importe después de deshacer.",
 "Save original amount": "Guardar original",
 "Edit the draft": "Editar borrador",
 "Restore the snapshot": "Restaurar copia",
 "Draft 3": "Borrador 3",
 "Snapshot 3": "Copia 3",
 "Restored 3": "Restaurado 3",
 "The snapshot survives the intermediate edit to 8.": "La restauración recupera el importe anterior.",
 "Can undo also cancel a payment sent to a bank?": "¿Quién conoce el estado interno?",
 "Observer": "Observador",
 "Receipts and analytics both react to a completed payment.": "Varios receptores siguen los mismos eventos.",
 "Subscribers register with a publisher. On a payment it traverses a snapshot of listeners. A listener leaving during notification affects the next event.": "El emisor notifica a los suscriptores registrados.",
 "This in-memory example is synchronous and has no durable delivery. Slow or failing observers can delay the publisher.": "Controla las bajas y las notificaciones repetidas.",
 "x events, y stable listeners. Return total callback invocations.": "Cuenta las notificaciones de x eventos para y suscriptores estables.",
 "Publish an event": "Publicar",
 "Snapshot the subscribers": "Copiar suscriptores",
 "Notify each listener once": "Notificar una vez",
 "Events": "Eventos",
 "Listener A": "Receptor A",
 "Listener B": "Receptor B",
 "Each publication calls two listeners. Three publications produce six calls.": "Cada receptor recibe el mismo evento.",
 "What happens if A unsubscribes during the first delivery?": "¿Qué ocurre si uno se retira durante la entrega?",
 "State": "Estado",
 "A ticket changes how it handles payment after the first success.": "Una operación cambia según el estado del pago.",
 "The current state decides the response and the next state. Once paid, another payment request leaves the ticket paid. A strategy is usually selected externally instead.": "Cada estado implementa su respuesta y controla la transición.",
 "A simple enum and a when expression are often enough for a tiny lifecycle. Define behavior for repeated and invalid events.": "Para pocos casos basta una condición simple.",
 "x previous payments, y new payments. Return 1 if paid after the events or 0 if unpaid.": "Con x pagos anteriores e y nuevos devuelve 1 si ya se pagó o 0 si falta pagar.",
 "Start unpaid": "Iniciar pendiente",
 "First payment enters Paid": "Registrar pago",
 "Repeated payments stay Paid": "Mantener pagado",
 "Open": "Abierto",
 "Paid": "Pagado",
 "Paid again": "Pago repetido",
 "The same pay operation has different effects before and after the transition.": "Pagar produce efectos distintos antes y después de la transición.",
 "Which object decides what a repeated event does?": "¿Quién decide qué hacer al repetir el pago?",
 "Strategy": "Estrategia",
 "A checkout selects a different discount policy for each campaign.": "Cada compra puede usar una política diferente.",
 "Pass the chosen algorithm to checkout through a function or interface. The caller selects the policy. Checkout remains responsible for applying it once.": "El cliente selecciona un algoritmo mediante una interfaz común.",
 "Use a function for stateless rules. State is a better fit when previous events determine the next behavior.": "Evita clases adicionales si basta una función.",
 "x cost, y discount. Return price after discount with a zero floor.": "Descuenta y de x sin bajar de cero.",
 "Select a policy": "Elegir política",
 "Apply it to the cart": "Aplicar al carrito",
 "Return the discounted price": "Devolver precio",
 "Checkout": "Compra",
 "Sale policy": "Promoción",
 "Price 5": "Precio 5",
 "The selected policy removes two units from seven.": "La política descuenta dos unidades de siete.",
 "Who selects the algorithm, and could it change between requests?": "¿Quién elige el algoritmo en cada solicitud?",
 "Template Method": "Método plantilla",
 "Several reports need the same validation and export sequence with a different adjustment.": "Una exportación tiene pasos fijos y un ajuste variable.",
 "Keep the algorithm order in a final method. A subclass overrides only the variable step. This prevents a report variant from silently dropping validation.": "La clase base fija el orden y permite especializar un paso.",
 "Inheritance fixes the surrounding workflow. Prefer a strategy when callers must swap behavior at runtime.": "La herencia acopla las variantes a la clase base.",
 "x original, y adjustment subtracted by the hook. Return twice the nonnegative adjusted value.": "Resta y de x, limita a cero como mínimo y duplica.",
 "Validate the input": "Validar",
 "Invoke the adjustment hook": "Invocar ajuste",
 "Apply the common zero floor": "Aplicar mínimo",
 "Validate 5": "Validar 5",
 "Adjust to 3": "Ajustar a 3",
 "Export 6": "Exportar 6",
 "The subclass controls only the middle operation.": "La subclase controla solo la operación intermedia.",
 "Can a subclass skip validation by overriding export?": "¿Puede omitir la validación?",
 "Visitor": "Visitante",
 "A ledger needs a new net-total report across stable charge and refund types.": "Nuevos informes recorren tipos de movimientos estables.",
 "Each entry calls a type-specific method on the visitor. The entry chooses the overload using its own type. The visitor supplies the operation, so a new report can be added separately.": "Cada elemento selecciona la operación del visitante que corresponde a su tipo.",
 "Adding a new entry type requires changing every visitor. Prefer normal methods if types change frequently and operations are stable.": "Añadir un tipo de elemento obliga a revisar los visitantes.",
 "x charges, y refunds. Return signed net.": "Devuelve el neto de cargos x menos devoluciones y con signo.",
 "Pass a report to each entry": "Visitar entradas",
 "Entries select their visit overload": "Elegir sobrecarga",
 "Report sums signed contributions": "Sumar con signo",
 "Net visitor": "Visitante",
 "Charge +7": "Cargo +7",
 "Refund −2": "Reembolso −2",
 "Each entry selects a different overload. Net receives both contributions.": "Cada movimiento elige una sobrecarga y aporta al total.",
 "How many visitors must change when you introduce a new entry type?": "¿Cuántos visitantes cambiarían con un nuevo tipo?",
 "High Warden of the Obsidian Kernel": "Guardián supremo del núcleo de obsidiana",
 "Linux administrator": "Administración de Linux",
 "Read permissions, reason about capacity and plan disk blocks.": "Interpreta permisos, calcula capacidad y planifica bloques de disco.",
 "Archon of the Eternal Forge": "Arconte de la forja eterna",
 "Backend engineer": "Ingeniería de servicios",
 "Protect request budgets and understand queues and retries.": "Gestiona los tiempos de respuesta, las colas y los reintentos.",
 "Oracle of the Thousand Minds": "Oráculo de las mil mentes",
 "AI engineer": "Ingeniería de IA",
 "Evaluate predictions, batch examples and budget context.": "Evalúa predicciones, prepara lotes y administra el contexto.",
 "Dawnweaver of the Crystal Veil": "Tejedor del alba del velo de cristal",
 "Frontend engineer": "Ingeniería de interfaces",
 "Lay out cards, size images and reason about frame budgets.": "Distribuye tarjetas, dimensiona imágenes y calcula tiempos por fotograma.",
 "Sentinel of the Unbroken Seal": "Centinela del sello invicto",
 "Cybersecurity": "Ciberseguridad",
 "Apply least privilege, manage sessions and interpret security alerts.": "Aplica privilegios mínimos, gestiona sesiones y analiza alertas.",
 "Stormlord of the Celestial Fleet": "Señor de las tormentas de la flota celestial",
 "DevOps": "DevOps",
 "Plan replicas, rolling releases and reliability budgets.": "Planifica réplicas, despliegues graduales y objetivos de fiabilidad.",
 "Legendary Master of the Six Crowns": "Maestro legendario de las seis coronas",
 "Legendary Master": "Maestro legendario",
 "Complete all 18 trials across the six orders. Each victory carries over.": "Supera las 18 pruebas de las seis órdenes.",
 "The permission scroll": "El pergamino de permisos",
 "x is one octal permission digit (0–7). Print 1 if it grants writing and 0 otherwise. Ignore y.": "x es un dígito octal de 0 a 7. Imprime 1 si permite escribir y 0 si no. Ignora y.",
 "In chmod, read is 4, write is 2 and execute is 1. Look at the second binary digit.": "En chmod, leer vale 4, escribir 2 y ejecutar 1.",
 "6 grants read and write": "6 permite leer y escribir",
 "5 grants read and write": "5 permite leer y escribir",
 "The crowded archive": "El archivo lleno",
 "x MiB are used on a y MiB volume. Print the whole percentage used, rounding down.": "Usas x MiB de y MiB. Imprime el porcentaje entero hacia abajo.",
 "df reports capacity by filesystem. du estimates space used by a directory tree. Multiply before integer division.": "df mide la capacidad del sistema de archivos.",
 "Use df for filesystem capacity": "Consulta la capacidad con df",
 "Use pwd for filesystem capacity": "Consulta la capacidad con pwd",
 "The last block": "El último bloque",
 "Store an x-byte file in blocks of y bytes. Print unused bytes inside the final block. An empty file wastes zero.": "Calcula los bytes libres del último bloque al guardar x bytes en bloques de y. Un archivo vacío desperdicia cero.",
 "Partial blocks still occupy a whole allocation unit. A file ending exactly on a boundary has zero slack.": "Un bloque parcial también ocupa espacio.",
 "Count a partial block once": "Cuenta el bloque parcial una vez",
 "Discard the partial block": "Descarta el bloque parcial",
 "A flood of orders": "Avalancha de pedidos",
 "x requests arrive while the worker can serve y. Print the number left waiting. The queue begins empty.": "Llegan x solicitudes y se pueden atender y. Imprime las pendientes si la cola estaba vacía.",
 "Excess work accumulates in a queue. A bounded queue limits memory growth and lets the service reject excess demand.": "El exceso de demanda acumula trabajo.",
 "Bound the waiting queue": "Limita la cola",
 "Always accept an unlimited backlog": "Acepta solicitudes sin límite",
 "The duplicate courier": "El mensajero duplicado",
 "x events arrive, including y duplicate deliveries. Print how many distinct events remain.": "Llegan x eventos con y duplicados. Cuenta los eventos distintos.",
 "A retried message can reach the same handler twice. Recording a stable event ID with the change can prevent repeating a side effect.": "Una entrega repetida debe conservar su identidad.",
 "Reuse the original event ID": "Reutiliza el identificador original",
 "Issue a fresh ID on every retry": "Crea otro identificador en cada intento",
 "The last millisecond": "El último milisegundo",
 "The caller gives x milliseconds. Two serial calls each cost y milliseconds. Reserve another 5 ms for the response. Print the nonnegative time remaining.": "Del plazo x resta dos llamadas sucesivas de y ms y reserva 5 ms para responder. Devuelve el resto con mínimo cero.",
 "A deadline applies to the entire request. Pass remaining time downstream and bound each retry.": "Todas las operaciones consumen el mismo plazo.",
 "Share a single deadline": "Comparte un único plazo",
 "Give every retry the full budget again": "Renueva el plazo en cada intento",
 "The oracle’s judgment": "El juicio del oráculo",
 "x predictions are true positives and y are false positives. Print precision as a whole percent rounded down.": "Con x positivos verdaderos e y falsos positivos, imprime el porcentaje entero de precisión hacia abajo.",
 "Precision answers how many positive predictions were correct. Recall measures how many actual positives were detected.": "La precisión mide cuántas predicciones positivas fueron correctas.",
 "Use predicted positives as denominator": "Divide por los positivos predichos",
 "Use all actual positives as denominator": "Divide por todos los positivos reales",
 "The caravan of samples": "La caravana de muestras",
 "Divide x examples into batches of size y. Print the number of batches, including a partial last one.": "Divide x ejemplos en lotes de y. Incluye el último aunque esté incompleto.",
 "A batch is a group of examples processed together. Dropping an incomplete final batch can exclude evaluation examples.": "Cada ejemplo debe participar en la evaluación.",
 "Keep every evaluation example": "Conserva todos los ejemplos",
 "Silently drop the remainder": "Descarta el resto sin avisar",
 "Window of prophecy": "Ventana de profecía",
 "A model has an x-token context limit. Reserve y tokens for the answer and 8 tokens for fixed instructions. Print the remaining nonnegative input capacity.": "Del límite x reserva y unidades para responder y 8 para instrucciones. Devuelve el espacio restante sin bajar de cero.",
 "Input and output share a finite context in this model. Keep essential instructions and trim low-priority material first.": "Los documentos y la respuesta comparten la ventana de contexto.",
 "Reserve answer space before adding documents": "Reserva espacio para responder antes de añadir documentos",
 "Fill the entire budget with documents": "Usa todo el espacio para documentos",
 "The responsive hall": "La sala adaptable",
 "Fit cards of width y in a container of width x. Each adjacent pair needs a 2 px gap. Print the maximum number that fits.": "Calcula cuántas tarjetas de ancho y caben en un espacio de ancho x con 2 px entre tarjetas.",
 "For n cards there are n − 1 gaps. Add one gap to the container and to each card before dividing.": "Solo hay separación entre tarjetas contiguas.",
 "Count gaps only between cards": "Cuenta los espacios interiores",
 "Add a gap after every card": "Añade espacio después de cada tarjeta",
 "Paint the banner": "Pinta el estandarte",
 "An image is x CSS pixels wide. The device has integer pixel ratio y. Print the minimum source width for a one-to-one physical pixel match.": "Calcula el ancho físico de una imagen de x píxeles CSS con densidad y.",
 "A dense screen uses multiple device pixels per CSS pixel. Responsive image candidates let browsers select an appropriate source.": "El ancho real depende de la densidad del dispositivo.",
 "Offer width variants": "Ofrece varios anchos",
 "Always fetch the largest image": "Descarga siempre la imagen mayor",
 "The frozen frame": "El fotograma congelado",
 "A scene has a 16 ms frame budget. Scripting takes x ms and rendering takes y ms. Print how far over budget the frame runs, or zero.": "El código tarda x ms y el dibujo y ms. Calcula cuánto se exceden los 16 ms sin bajar de cero.",
 "Long tasks can delay input and paint. Profile the expensive stage before changing rendering behavior.": "Ambas etapas consumen el tiempo disponible.",
 "Measure both stages": "Mide ambas etapas",
 "Ignore rendering time": "Ignora el dibujo",
 "Narrow the gate": "Estrecha la puerta",
 "An account holds x permissions and needs exactly y of them. Return how many unnecessary grants should be removed.": "Una cuenta tiene x permisos y necesita y. Cuenta los sobrantes.",
 "Least privilege limits each identity to permissions required for its role. Review inherited grants as well as direct ones.": "El privilegio mínimo reduce el acceso innecesario.",
 "Review effective permissions": "Revisa los permisos efectivos",
 "Give every account an admin role": "Da permisos administrativos a todos",
 "The expired seal": "El sello vencido",
 "A session is x minutes old with lifetime y. Print 1 if still valid, 0 at expiry or later.": "Una sesión lleva x minutos y dura y. Devuelve 1 si sigue vigente o 0 al vencer o después.",
 "Expiry must be enforced when the service handles a request. A visible countdown is only feedback.": "Comprueba el vencimiento al autorizar cada solicitud.",
 "Validate expiry on the server": "Valida el plazo en el servidor",
 "Trust a client countdown": "Confía en el contador del cliente",
 "The signal tower": "La torre de señales",
 "x alerts are confirmed incidents. Another y are false alarms. Print false alarms as a whole percentage of all alerts, rounded down.": "Con x incidentes e y falsas alarmas, calcula el porcentaje entero de falsas alarmas hacia abajo.",
 "This measures the fraction of raised alerts that are false. It differs from the false positive rate over all actual negatives.": "Compara las falsas alarmas con todas las alertas.",
 "Review a labeled alert sample": "Revisa una muestra clasificada",
 "Treat every alert as a confirmed incident": "Da por confirmado cada aviso",
 "The replica fleet": "La flota de réplicas",
 "x requests arrive per second. Each replica can handle y. Print the minimum replica count with at least one spare beyond estimated demand.": "Para x solicitudes por segundo y capacidad y por réplica, calcula cuántas necesitas incluyendo una de reserva.",
 "Round demand up to the next whole replica before adding spare capacity. Real sizing also considers latency and peak load.": "Redondea hacia arriba antes de añadir la reserva.",
 "Plan capacity for a replica failure": "Planifica el fallo de una réplica",
 "Assume all replicas remain healthy": "Supón que todas funcionarán",
 "A rolling dawn": "Amanecer gradual",
 "x replicas are desired. At most y may be unavailable during a rollout. Print the minimum available count.": "Se desean x réplicas y pueden faltar y. Calcula la disponibilidad mínima.",
 "Readiness determines which instances can serve traffic. Wait for replacements to be ready before retiring more old instances.": "Espera a que las nuevas réplicas estén listas antes de retirar las anteriores.",
 "Gate replacement on readiness": "Comprueba que estén listas",
 "Route requests to every starting process": "Envía tráfico durante el arranque",
 "The error treasury": "El tesoro de errores",
 "A 99% success objective allows one failure per 100 requests. x requests have completed and y failed. Print the remaining whole failure budget, clamped at zero.": "Con un objetivo del 99 %, calcula cuántos fallos enteros quedan para x solicitudes e y fallos. Usa cero como mínimo.",
 "A service level objective defines a target over a window. An exhausted budget is a reason to prioritize reliability work.": "El presupuesto admite un fallo por cada cien solicitudes.",
 "Review failures before expanding the rollout": "Revisa los fallos antes de ampliar el despliegue",
 "Reset the counter at every deployment": "Reinicia el contador en cada despliegue",
 "Check save status above before switching devices.": "Verifica arriba que se haya guardado el progreso antes de cambiar de dispositivo.",
 "Check save status above.": "Verifica arriba el estado del guardado.",
 "Loading progress…": "Cargando progreso…",
 "Your first program": "Tu primer programa",
 "A program is a list of instructions. Read these three lines from top to bottom. Each": "Un programa es una lista de instrucciones. Lee estas tres líneas de arriba abajo. Cada",
 "gives a number a name. The star multiplies two numbers and": "le da un nombre a un número. El asterisco multiplica dos números y",
 "displays the result.": "muestra el resultado.",
 "Two bags hold four apples each. What number will appear?": "Hay dos bolsas con cuatro manzanas cada una. ¿Qué número aparecerá?",
 "Show answer": "Mostrar respuesta",
 "8 apples. The computer replaces bags with 2 and apples with 4, then calculates 2 × 4. Try changing the numbers in your first exercise.": "8 manzanas. El programa sustituye bags por 2 y apples por 4. Luego calcula 2 × 4. Prueba otros números en tu primer ejercicio.",
 "Try lesson 1": "Probar la primera lección",
 "Use full curriculum": "Ver el programa completo",
 "Collapse": "Contraer",
 "Expand": "Expandir",
 "You have demonstrated this concept on a scheduled review.": "Demostraste tu dominio del concepto en un repaso programado.",
 "Start": "Inicio",
 "Approved": "Aprobado",
 "Sharper": "Dominio avanzado",
 "Show": "Mostrar",
 "Rule": "Regla",
 "Goal": "Objetivo",
 "Example": "Ejemplo",
 "Sample input in order": "Entrada de ejemplo en orden",
 "This editor runs a simplified Kotlin model of the behavior. Use the relevant language toolchain for the full implementation above.": "Este editor ejecuta un modelo simplificado en Kotlin. Para ejecutar la implementación completa usa las herramientas del lenguaje correspondiente.",
 "Concept check passed.": "Comprobación conceptual superada.",
 "Interpreter is an additional GoF pattern. Use the print reference above.": "Intérprete es otro patrón de GoF. Consulta la referencia impresa anterior.",
 "Page numbers follow the original Addison-Wesley printing, ISBN 9780201633610. Search the pattern name in another edition.": "La paginación corresponde a la edición original de Addison-Wesley, ISBN 9780201633610. En otras ediciones busca el patrón por nombre.",
 "Run as its own Kotlin file": "Ejecuta el ejemplo en un archivo Kotlin independiente",
 "The first two numbers form one pair. Only the result of that pair is printed.": "Los dos primeros números forman un par. Solo se imprime su resultado.",
 "Check your understanding": "Comprueba lo aprendido",
 "Continue": "Continuar",
 "Due": "Pendientes",
 "All": "Todos",
 "Read x, then y.": "Lee primero x y después y.",
 "Read x, then y, then the prediction.": "Lee x, después y y al final la predicción.",
 "Read x₁, y₁, x₂, y₂ in that order.": "Lee x₁, y₁, x₂, y₂ en ese orden.",
 "Answer the concept check above, then submit both parts.": "Responde la pregunta conceptual antes de enviar ambas partes.",
 "Try again": "Inténtalo de nuevo",
 "Try again.": "Inténtalo de nuevo.",
 "Find a topic or number": "Busca un tema o número",
 "No exercises match this filter.": "Ningún ejercicio coincide con este filtro.",
 "Choose a pattern for the diagram, Kotlin code and print reference. Exercises 93–100 compare similar patterns.": "Elige un patrón para ver el diagrama, el código Kotlin y la referencia impresa. Los ejercicios 93–100 comparan patrones similares.",
 "23 implementations": "23 implementaciones",
 "Related core lesson": "Lección principal relacionada",
 "✓ Passed": "✓ Aprobado",
 "Review due": "Repaso pendiente",
 "Next exercise": "Siguiente ejercicio",
 "Recommended": "Recomendado",
 "Draft updated": "Borrador actualizado",
 "Tag": "Etiqueta",
 "Compare tags with the previous input row, even when that row was skipped.": "Compara las etiquetas con las de la fila anterior aunque se haya omitido.",
 "Functions, variables and control flow": "Funciones, variables y control de flujo",
 "Working with collections and types": "Colecciones y tipos",
 "Classes, objects and interfaces": "Clases, objetos e interfaces",
 "Collection operations and lambdas": "Operaciones sobre colecciones y lambdas",
 "Builders and jobs, then Ch. 5 for async": "Constructores y tareas, luego cap. 5 para async",
 "Thread safety, then Ch. 8 for pools": "Seguridad entre hilos, luego cap. 8 para grupos de hilos",
 "Filtering, Ch. 8": "Filtrado, cap. 8",
 "Grouping, Ch. 10": "Agrupación, cap. 10",
 "Joins": "Uniones",
 "Web development, pp. 75–131, Ch. 4": "Desarrollo web, pp. 75–131, cap. 4",
 "SQL access, pp. 133–182, Ch. 8": "Acceso SQL, pp. 133–182, cap. 8",
 "Testing, pp. 343–379": "Pruebas, pp. 343–379",
 "Streams and collectors": "Flujos y colectores",
 "Ownership, Ch. 6": "Propiedad, cap. 6",
 "Matches, Ch. 9": "Coincidencias, cap. 9",
 "Errors": "Errores",
 "Representing data in memory": "Representación de datos en memoria",
 "Repeated updates and loop conditions": "Actualizaciones sucesivas y condiciones de bucle",
 "Conditional expressions": "Expresiones condicionales",
 "Functions and local values": "Funciones y valores locales",
 "Read §2.4 for the input loop and Ch. 5, §5.2 for filtering and transforming collections. Trace how the previous tag crosses iteration boundaries.": "Consulta §2.4 sobre el bucle de entrada y el cap. 5, §5.2 sobre filtros y transformaciones. Sigue la etiqueta anterior entre iteraciones.",
 "Read §2.4 for the input loop and Ch. 5, §5.2 for filtering and transforming collections. Compare the rows before and after filtering.": "Consulta §2.4 sobre el bucle de entrada y el cap. 5, §5.2 sobre filtros y transformaciones. Compara las filas antes y después del filtro.",
 "In Ch. 8, §8.1, look for higher-order functions. Which state would you pass to the next step to compute the report?": "Consulta las funciones de orden superior en el cap. 8, §8.1. ¿Qué estado pasarías al siguiente paso para calcular el informe?",
 "Use the folder and search term to find your copy. Section numbers follow the stated editions. If yours differs, search by topic. Online previews may require access. Printed page numbers can differ from PDF positions.": "Usa la carpeta y el término de búsqueda para encontrar tu ejemplar. Las secciones corresponden a las ediciones indicadas. Si tu edición cambia, busca por tema. Las vistas previas pueden requerir acceso y la paginación impresa puede diferir del PDF.",
 "Browser storage unavailable. Progress is temporary.": "El almacenamiento del navegador no está disponible. El progreso es temporal.",
 "Storage unavailable. Changes will last only until you reload.": "Sin almacenamiento. Los cambios se perderán al recargar.",
 "Browser storage unavailable. This result lasts only until reload.": "Sin almacenamiento. El resultado se perderá al recargar.",
 "Browser storage unavailable. Rank changes will last only in this tab.": "Sin almacenamiento. Los cambios de rango solo durarán en esta pestaña.",
 "Storage unavailable · progress lasts for this tab.": "Sin almacenamiento · El progreso solo durará en esta pestaña.",
 "Choose your calling": "Elige tu vocación",
 "Trials": "Pruebas",
 "← Career paths": "← Rutas profesionales",
 "Choose the sound engineering decision": "Elige la decisión técnica adecuada",
 "Submit trial": "Enviar prueba",
 "THE SEVEN ORDERS": "LAS SIETE ÓRDENES",
 "Leagues only": "Solo ligas",
 "Order mastered": "Orden dominada",
 "Begin trial": "Iniciar prueba",
 "Active": "Activa",
 "Join order": "Unirse a la orden",
 "Kotlin simulation": "Simulación en Kotlin",
 "Choose a parallel curriculum. Change orders anytime and keep your victories. League challenges continue independently.": "Elige una ruta paralela. Cambia de orden cuando quieras y conserva tus victorias. Los retos de liga siguen por separado.",
 "Reach Diamond IV to open the orders. Preview their trials below. League challenges continue independently.": "Alcanza Diamante IV para desbloquear las órdenes. Puedes consultar sus pruebas aquí. Los retos de liga siguen por separado.",
 "Mission": "Misión",
 "Slot": "Posición",
 "Stage": "Etapa",
 "Circuit breaker": "Cortacircuitos",
 "Empty": "Vacío",
 "At 100 ms per query, what is the ideal throughput ceiling?": "Con 100 ms por consulta, ¿cuál es el rendimiento máximo ideal?",
 "The copy currently trails by 2 seconds.": "La copia lleva 2 segundos de retraso.",
 "Test how the copy behaves at different lag values.": "Prueba la copia con distintos retrasos.",
 "Each query occupies one slot for 100 ms.": "Cada consulta ocupa una posición durante 100 ms.",
 "Start with 100 ms per query, then vary latency.": "Empieza con 100 ms por consulta y cambia la latencia.",
 "Your mission diagram has missing or misplaced parts. This sandbox uses a separate example until you correct the design.": "Al diagrama le faltan piezas o están mal ubicadas. El simulador usa otro ejemplo hasta que corrijas el diseño.",
 "Navigation": "Navegación",
 "Exploring the System": "Exploración del sistema",
 "Manipulating Files and Directories": "Manejo de archivos y directorios",
 "Searching for Files": "Búsqueda de archivos",
 "Permissions": "Permisos",
 "Redirection": "Redirección",
 "Text Processing": "Procesamiento de texto",
 "Processes": "Procesos",
 "Containers": "Contenedores",
 "Record available": "Registro disponible",
 "No output": "Sin salida",
 "Task Execution": "Ejecución de tareas",
 "Kafka Consumers": "Consumidores de Kafka",
 "Applying Thread Pools": "Uso de grupos de hilos",
 "Concurrency, channels": "Concurrencia y canales",
 "All 100 complete": "100 completados",
 "Pattern atlas": "Atlas de patrones",
 "☾": "☾",
 "Integer outside the supported range": "Entero fuera del intervalo admitido",
 "String too long": "Cadena demasiado larga",
 "Trace too large. Use a smaller example.": "Traza demasiado grande. Usa un ejemplo más pequeño.",
 "Maximum 8000 characters": "Máximo de 8000 caracteres",
 "Expected a name": "Se esperaba un nombre",
 "Expected true or false": "Se esperaba true o false",
 "Too many nested calls": "Demasiadas llamadas anidadas",
 "Use at most 100 items": "Usa como máximo 100 elementos",
 "Use at most 100 scalar items": "Usa como máximo 100 valores simples",
 "println takes at most one value": "println admite como máximo un valor",
 "Execution limit reached": "Se alcanzó el límite de ejecución",
 "Expected a value": "Se esperaba un valor",
 "Type mismatch": "Tipos incompatibles",
 "No matching branch": "Ninguna rama coincide",
 "Expected a list or range": "Se esperaba una lista o un intervalo",
 "Add fun main() or a statement": "Añade fun main() o una instrucción",
 "Return outside a function": "return fuera de una función",
 "Invalid program": "Programa inválido",
 "Next review on": "Próximo repaso el",
 "A kingdom restored": "Un reino restaurado",
 "Use your cookbook edition": "Consulta tu edición del recetario",
 "Mutable collections": "Colecciones mutables",
 "Loop mechanics": "Funcionamiento de los bucles",
 "Grouping and reduction": "Agrupación y reducción",
 "Grouping and counting": "Agrupación y conteo",
 "Programming to an interface": "Programación orientada a interfaces",
 "Dependency injection": "Inyección de dependencias",
 "Ch. 4, Item 17 and Ch. 8, Item 50 cover immutable design. Java records came later.": "El cap. 4, apartado 17 y el cap. 8, apartado 50 explican el diseño inmutable. Los registros de Java aparecieron después.",
 "Executor shutdown": "Cierre del ejecutor",
 "Language": "Idioma",
 "Change language": "Cambiar idioma",
 "Open PDF": "Abrir PDF",
 "Folder": "Carpeta",
 "Input": "Entrada",
 "Output": "Salida",
 "Codepath Linux · practice shell": "Codepath Linux · terminal de práctica",
 "Count matching payment IDs in a fixed list. Change the list to test another distribution.": "Cuenta los identificadores de pago coincidentes en una lista fija. Modifica la lista para probar otra distribución.",
 "Track stack depth for one delimiter type. Each 1 opens and each -1 closes. Reject an early close.": "Sigue la profundidad de la pila. Cada 1 abre y cada −1 cierra. Rechaza un cierre prematuro.",
 "Copy an amount, apply a change to the copy and print both amounts.": "Copia un importe, modifica la copia e imprime ambos valores.",
 "Treat the second input as a supplied exchange rate. Compare results for the same amount.": "Usa la segunda entrada como tasa de cambio. Compara resultados con el mismo importe.",
 "Print twice each positive amount in input order.": "Imprime el doble de cada importe positivo en el orden de entrada.",
 "Apply a fixed adjustment to a quote and enforce a zero floor.": "Aplica un ajuste fijo a la cotización sin bajar de cero.",
 "Two attempts share one ID. Negative amounts mean failure. Count the first success and add a separate valid payment.": "Dos intentos comparten identificador. Los valores negativos indican un fallo. Cuenta el primer éxito y añade un pago válido independiente.",
 "Model two children starting at time zero. Print when their scope can return.": "Dos tareas hijas comienzan en cero. Imprime cuándo puede terminar su ámbito.",
 "Compare sequential and concurrent completion times for independent requests. Print both durations.": "Compara el tiempo en serie y en paralelo de solicitudes independientes. Imprime ambas duraciones.",
 "Count completed ticks strictly before cancellation. The cancellation tick itself is excluded.": "Cuenta los ciclos completos anteriores a la cancelación sin incluir el de la cancelación.",
 "Model visibility with an explicit refresh flag. A stale reader keeps the initial value.": "Simula la visibilidad con una señal de actualización. Sin actualizar se conserva el valor inicial.",
 "Simulate two increments. Compare a stale snapshot with a second read after the first write.": "Simula dos incrementos. Compara la copia desactualizada con una segunda lectura después de la primera escritura.",
 "Establish a lock order independent of transfer direction. Print the lower ID first.": "Ordena los bloqueos sin depender del sentido de la transferencia. Imprime primero el identificador menor.",
 "Choose between a standard price and a 10% discount using the premium flag. Round the discount down.": "Elige el precio normal o un descuento del 10 % según la categoría del cliente. Redondea el descuento hacia abajo.",
 "Count callbacks across two deliveries. Listeners who leave during the first delivery still receive it.": "Cuenta las notificaciones de dos entregas. Quien se retire durante la primera aún la recibe.",
 "Simulate WHERE and HAVING for a single user. Negative values represent failed payments. Print the paid sum only above 100.": "Simula WHERE y HAVING para un usuario. Los negativos son pagos fallidos. Imprime la suma pagada solo si supera 100.",
 "Model a left join for one user. Zero denotes a missing payment and a negative ID denotes a failed payment. Count paid matches.": "Simula una unión izquierda. Cero indica pago ausente y un identificador negativo indica fallo. Cuenta los pagos exitosos.",
 "Model a repository lookup with one stored record. Print the amount for a matching ID or missing.": "Consulta un repositorio con un registro. Imprime el importe si coincide el identificador o missing si falta.",
 "Model HTTP mapping for an existing user flag and a paid total. Return 404 or print 200 followed by the total.": "Simula una respuesta HTTP según la existencia del usuario y el total pagado. Devuelve 404 o imprime 200 seguido del total.",
 "Compare an amount snapshot to a later update of its source. Print the snapshot first.": "Compara una copia del importe con una actualización posterior del original. Imprime primero la copia.",
 "Group three amounts by currency. The first and last are USD. Print EUR then USD.": "Agrupa tres importes por moneda. El primero y el último son USD. Imprime EUR y después USD.",
 "Calculate how many rounds a fixed pool needs for equal-duration tasks.": "Calcula cuántas rondas necesita un grupo fijo de hilos para tareas de igual duración.",
 "Calculate UTF-8 length from counts of ASCII and two-byte characters.": "Calcula la longitud UTF-8 a partir de caracteres ASCII y caracteres de dos bytes.",
 "Model an optional amount. A presence flag of 1 preserves a valid zero.": "Modela un importe opcional. La señal de presencia 1 conserva un cero válido.",
 "Model early failure using a validity flag for the second amount. Print Err or the sum.": "Simula un fallo anticipado con una señal de validez para el segundo importe. Imprime Err o la suma.",
 "Decode two unsigned bytes in big-endian order.": "Decodifica dos bytes sin signo empezando por el más significativo.",
 "Model a single consumer. Deduplicate equal IDs and report conflicting amounts for the same ID.": "Simula un consumidor. Elimina identificadores repetidos y detecta importes contradictorios para el mismo identificador.",
 "Begin at the smallest value.": "Empieza por el valor más pequeño.",
 "Pair it with the largest.": "Combínalo con el mayor.",
 "Two distinct indices remain.": "Quedan dos índices distintos.",
 "Widen before adding to avoid Int overflow.": "Amplía el tipo antes de sumar para evitar un desbordamiento de Int.",
 "The sum differs from the target.": "La suma difiere del objetivo.",
 "Even the smallest partner is too large for this right value.": "Hasta el menor de los valores posibles es demasiado grande para este extremo derecho.",
 "These two entries reach the target.": "Estos dos valores suman el objetivo.",
 "Fewer than two candidates remain.": "Quedan menos de dos candidatos.",
 "A single position cannot be used twice.": "Una misma posición no puede usarse dos veces.",
 "Create the original value.": "Crea el valor original.",
 "Copy changes cents in a new object. Currency is retained.": "La copia cambia los centavos en otro objeto y conserva la moneda.",
 "Generated equality compares both properties. The original still holds 20.": "La igualdad generada compara ambas propiedades. El original todavía contiene 20.",
 "Supply a predictable implementation of the functional interface.": "Proporciona una implementación predecible de la interfaz funcional.",
 "The converter stores the dependency for later use.": "El conversor guarda la dependencia para usarla después.",
 "The converter multiplies 4 by the injected rate without a network call.": "El conversor multiplica 4 por la tasa inyectada sin consultar la red.",
 "Define a function without calling it.": "Define una función sin invocarla.",
 "Apply the rule once to the amount.": "Aplica la regla al importe una vez.",
 "The caller applies a lower bound after pricing.": "Después de calcular el precio, el llamador aplica un límite inferior.",
 "Discard the failed A before checking IDs.": "Descarta el pago A fallido antes de comprobar los identificadores.",
 "Keep the first paid row per ID.": "Conserva la primera fila pagada de cada identificador.",
 "Build a bucket per currency.": "Crea un grupo por moneda.",
 "Visit each bucket separately.": "Recorre cada grupo por separado.",
 "Add cents within each currency.": "Suma los centavos de cada moneda.",
 "Order by currency key for stable output.": "Ordena por moneda para obtener una salida estable.",
 "Enter a scope that owns both children.": "Entra en el ámbito que contiene ambas tareas hijas.",
 "The first child suspends without holding the thread.": "La primera tarea se suspende y libera el hilo.",
 "The second delay overlaps the first.": "La segunda espera se solapa con la primera.",
 "A finishes. B still keeps the scope alive.": "A termina. El ámbito sigue activo por B.",
 "The last child completes.": "Termina la última tarea hija.",
 "Only now can the caller continue.": "Solo ahora puede continuar quien hizo la llamada.",
 "Start a 100 ms lookup.": "Inicia una consulta de 100 ms.",
 "Start B immediately so its 200 ms delay overlaps A.": "Inicia B de inmediato para que su espera de 200 ms se solape con A.",
 "A produces 4 after 100 ms.": "A devuelve 4 después de 100 ms.",
 "B produces 7. Both results are available.": "B devuelve 7. Ambos resultados están listos.",
 "The longer delay determines the 200 ms total.": "La espera más larga determina el total de 200 ms.",
 "B must now wait its full 200 ms.": "B debe esperar ahora sus 200 ms completos.",
 "Sequential delays add to 300 ms.": "Las esperas en serie se suman.",
 "Launch a child job.": "Inicia una tarea hija.",
 "Suspend until the first tick.": "Suspende hasta el primer ciclo.",
 "Parent waits independently.": "El padre espera de forma independiente.",
 "One delay completes.": "Termina la primera espera.",
 "Start a second cancellable delay.": "Inicia una segunda espera cancelable.",
 "Request cancellation during the delay.": "Solicita la cancelación durante la espera.",
 "Cancellation exits the loop through finally.": "La cancelación sale del bucle y ejecuta finally.",
 "Join returns only after cleanup.": "join solo termina tras la limpieza.",
 "Start a worker.": "Inicia un hilo de trabajo.",
 "The first read permits one unit of work.": "La primera lectura permite una unidad de trabajo.",
 "Write the volatile flag.": "Escribe la señal volatile.",
 "The next volatile read observes true. Exit the loop.": "La siguiente lectura volatile observa true y sale del bucle.",
 "In this schedule the worker finishes before the timeout.": "En esta ejecución el hilo termina antes de que venza el plazo.",
 "Both workers share one counter.": "Ambos hilos comparten un contador.",
 "Copy the shared value into a private local.": "Copia el valor compartido en una variable local privada.",
 "A waits for B to read.": "A espera a que B lea.",
 "Both have read zero. Release both workers.": "Ambos leyeron cero. Permite que los dos continúen.",
 "A stores 0 + 1.": "A guarda 0 + 1.",
 "B uses its stale zero and overwrites 1 with 1. Switch to Atomic to compare.": "B usa el cero anterior y sobrescribe 1 con 1. Cambia al modo atómico para comparar.",
 "Use one shared atomic counter.": "Usa un contador atómico compartido.",
 "A completes one indivisible update.": "A completa una actualización indivisible.",
 "B increments the updated value. Neither write is lost.": "B incrementa el valor actualizado. Ambas escrituras se conservan.",
 "A transfers from 12 to 4. Both transfers choose the same order.": "A transfiere de 12 a 4. Ambas transferencias eligen el mismo orden.",
 "A acquires the smaller ID.": "A adquiere el bloqueo de menor identificador.",
 "B waits without holding lock 12. No circular dependency.": "B espera sin retener el bloqueo 12. No hay dependencia circular.",
 "A can acquire the second lock.": "A puede adquirir el segundo bloqueo.",
 "Move 2 units and release both locks. Total stays at 10.": "Transfiere 2 unidades y libera ambos bloqueos. El total sigue siendo 10.",
 "B can now finish in the same order.": "B ya puede terminar en el mismo orden.",
 "Choose a discount algorithm outside checkout.": "Elige el algoritmo de descuento fuera del proceso de compra.",
 "Inject the function so checkout can delegate pricing.": "Inyecta la función para delegar el cálculo del precio.",
 "The selected strategy returns 90.": "La estrategia seleccionada devuelve 90.",
 "Copy membership before notification.": "Copia la lista de suscriptores antes de notificar.",
 "A unsubscribes itself. The snapshot still contains both.": "A cancela su suscripción. La copia aún contiene a ambos.",
 "B still receives this event.": "B también recibe este evento.",
 "The next snapshot contains only B.": "La siguiente copia solo contiene a B.",
 "SQL logical order starts with the input rows.": "El orden lógico de SQL comienza con las filas de entrada.",
 "Remove failed payments before grouping.": "Descarta los pagos fallidos antes de agrupar.",
 "Group the three rows into two users.": "Agrupa las tres filas por sus dos usuarios.",
 "100 is equal to the threshold. Only 110 exceeds it.": "100 es igual al umbral. Solo 110 lo supera.",
 "Project the surviving user and sum.": "Selecciona el usuario restante y su suma.",
 "Only paid records are eligible matches. C has only a failed payment.": "Solo coinciden los pagos exitosos. C solo tiene uno fallido.",
 "A gets two rows. Preserve C with null payment fields.": "A obtiene dos filas. Conserva a C con campos de pago nulos.",
 "Collect matches by user ID.": "Reúne las coincidencias por identificador de usuario.",
 "COUNT ignores null payment IDs. Counting rows would give C one.": "COUNT ignora los identificadores de pago nulos. Contar filas daría uno para C.",
 "Only ID 7 exists in the fake.": "El repositorio de prueba solo contiene el identificador 7.",
 "Inject the fake directly.": "Inyecta directamente el repositorio de prueba.",
 "Lookup delegates to the supplied repository.": "La búsqueda se delega en el repositorio suministrado.",
 "The missing key returns absence.": "La clave no existe y la consulta indica ausencia.",
 "Route GET /users/7/total to the handler.": "Dirige GET /users/7/total al controlador.",
 "Spring binds the path value.": "Spring asigna el valor de la ruta al parámetro.",
 "The query finds an existing user with no paid records. The service returns zero.": "El usuario existe pero no tiene pagos confirmados. El servicio devuelve cero.",
 "Zero is present. Skip the absent-user fallback.": "El cero está presente. Omite la alternativa para usuarios ausentes.",
 "Create a mutable source.": "Crea una fuente mutable.",
 "Snapshot immutable elements into an unmodifiable list.": "Copia los elementos inmutables en una lista no modificable.",
 "The source grows independently.": "La fuente crece de forma independiente.",
 "The receipt still contains just A.": "El recibo aún contiene solo A.",
 "Read two USD payments.": "Lee dos pagos en USD.",
 "The classifier sends both records into the same bucket.": "El clasificador coloca ambos registros en el mismo grupo.",
 "The downstream collector adds 3 and 5 within that bucket.": "El colector interno suma 3 y 5 dentro del grupo.",
 "Two workers can run concurrently.": "Dos hilos pueden trabajar al mismo tiempo.",
 "Submit four equal 100 ms tasks. Two wait in the queue.": "Envía cuatro tareas de 100 ms. Dos esperan en cola.",
 "The second pair starts after 100 ms. At 200 ms all four have finished. Read futures in submission order.": "El segundo par empieza a los 100 ms. A los 200 ms terminan las cuatro. Lee los resultados en orden de envío.",
 "Release pool resources even if a future throws.": "Libera los recursos del ejecutor aunque se produzca una excepción.",
 "The String owns the UTF-8 buffer.": "El objeto String es dueño del búfer UTF-8.",
 "Borrow the string. One character occupies two bytes.": "Toma prestada la cadena. Un carácter ocupa dos bytes.",
 "Borrow again because ownership stayed with s.": "Puedes volver a pedirla prestada porque s conserva la propiedad.",
 "The original owner remains usable.": "El propietario original sigue disponible.",
 "Zero is wrapped as a present value.": "El cero se representa como un valor presente.",
 "Inspect the enum variant before extracting data.": "Comprueba la variante antes de extraer los datos.",
 "Bind n to zero and return its textual form. Skip None.": "Asigna cero a n y devuelve su representación textual. Omite None.",
 "Read the most significant byte.": "Lee el byte más significativo.",
 "Read the least significant byte.": "Lee el byte menos significativo.",
 "Missing second byte. Return None.": "Falta el segundo byte. Devuelve None.",
 "A sends the first record.": "A envía el primer registro.",
 "One consumer owns the set. The first insertion succeeds.": "Un único consumidor controla el conjunto. La primera inserción tiene éxito.",
 "Checked addition succeeds.": "La suma verificada tiene éxito.",
 "B sends an identical record.": "B envía un registro idéntico.",
 "Insertion returns false. Skip addition.": "La inserción devuelve false. Omite la suma.",
 "Both producers dropped their senders. The empty channel closes.": "Ambos productores liberaron sus emisores. El canal vacío se cierra.",
 "Even the largest partner is too small for this left value.": "Incluso el mayor valor posible es demasiado pequeño para este extremo izquierdo.",
 "List.of(list) as a nested list": "List.of(list) como lista anidada",
 "get() then set()": "get() seguido de set()",
 "count++ on volatile int": "count++ sobre un entero volatile",
 "Vanderkam · 62 items": "Vanderkam · 62 apartados",
 "Request received": "Solicitud recibida",
 "Follow the same trace ID as work moves between components.": "Sigue el mismo identificador de traza al pasar de un componente a otro.",
 "This stage meets the routing requirement.": "Esta etapa cumple el requisito de enrutamiento.",
 "Wrong component": "Componente incorrecto",
 "Missing component": "Falta un componente",
 "There is no destination for this step. Place a component and try again.": "Este paso no tiene destino. Coloca un componente y vuelve a intentarlo.",
 "Blocked": "Bloqueado",
 "Blocked at": "Bloqueado en",
 "Status": "Estado",
 "Incomplete": "Incompleto",
 "Check health": "Comprobar estado",
 "The balancer excludes unhealthy servers before assigning requests.": "El equilibrador excluye los servidores con fallos antes de asignar solicitudes.",
 "Route": "Enrutar",
 "Skip offline server": "Omitir servidor desconectado",
 "Capacity is": "La capacidad es",
 "Health checks removed this endpoint.": "Las comprobaciones de estado eliminaron este destino.",
 "Read catalog": "Leer catálogo",
 "This run serves everyone. Test the loss of the larger node. The remaining capacity is below 90/s.": "Esta ejecución atiende a todos. Prueba a perder el nodo mayor. La capacidad restante es inferior a 90/s.",
 "Authorize request": "Autorizar solicitud",
 "Validate access before checking shared data.": "Valida el acceso antes de consultar datos compartidos.",
 "Split hits and misses": "Separar aciertos y fallos",
 "Hits return directly. Only the missing items need a database read.": "Los aciertos devuelven datos de inmediato. Solo los fallos requieren consultar la base de datos.",
 "Fetch missing items": "Obtener los datos que faltan",
 "The origin can handle 120 reads each second.": "El origen admite 120 lecturas por segundo.",
 "Populate cache": "Llenar la caché",
 "Store fetched values with an expiry policy.": "Guarda los valores obtenidos con una política de vencimiento.",
 "Cached": "En caché",
 "Durable enqueue": "Encolar con persistencia",
 "Only acknowledge once the queue accepts the jobs.": "Confirma solo cuando la cola haya aceptado los trabajos.",
 "Accepted": "Aceptado",
 "Drain batch": "Procesar lote",
 "Independent workers take the next batch. Waiting jobs stay in the queue.": "Los trabajadores independientes toman el siguiente lote. La espera aumenta la latencia.",
 "Check deadline": "Comprobar plazo",
 "At the deadline,": "Al vencer el plazo,",
 "Read committed balance": "Consultar saldo confirmado",
 "The debit is already visible on the primary.": "El débito ya es visible en el nodo primario.",
 "Run historical report": "Ejecutar informe histórico",
 "The second request uses an asynchronous copy. Its permitted lag is 3 s.": "La segunda consulta usa una copia asíncrona que puede estar retrasada.",
 "Too stale": "Demasiado desactualizado",
 "Choose owner": "Elegir responsable",
 "Even": "Par",
 "Write account 42": "Escribir cuenta 42",
 "All writes for the same key land here.": "Todas las escrituras de la misma clave llegan aquí.",
 "Compare traffic": "Comparar tráfico",
 "Odd accounts use the other owner. This is background traffic, not a second write for account 42.": "Las cuentas impares usan el otro nodo. Este tráfico ocurre en segundo plano.",
 "Admit request": "Admitir solicitud",
 "The inbound rate is below the limit. The partner can still fail.": "La tasa de entrada es inferior al límite. El problema está en el servicio externo.",
 "Request quote": "Solicitar cotización",
 "Call the partner through the failure policy.": "Llama al proveedor mediante la política de gestión de fallos.",
 "Closed": "Cerrado",
 "Half-open": "Semiabierto",
 "Receive quote": "Recibir cotización",
 "The partner responded successfully.": "El proveedor respondió correctamente.",
 "Return unavailable": "Responder que no está disponible",
 "No network call is attempted while open.": "Mientras el circuito está abierto se evitan las llamadas de red.",
 "Validate command": "Validar orden",
 "Attach the request ID to the amount.": "Adjunta el identificador de la solicitud al importe.",
 "Claim key": "Reservar clave",
 "Reserve P7 within the ledger transaction.": "Reserva P7 dentro de la transacción contable.",
 "Commit transfer": "Confirmar transferencia",
 "The debit and key become durable together.": "El débito y la clave quedan guardados juntos.",
 "Committed": "Confirmado",
 "Resubmit P7": "Reenviar P7",
 "The caller did not receive the first response.": "El cliente no recibió la primera respuesta.",
 "Reject mismatch": "Rechazar discrepancia",
 "Reuse result": "Reutilizar resultado",
 "Commit event E7": "Confirmar evento E7",
 "The payment and outbox row share one transaction.": "El pago y el registro de salida comparten una transacción.",
 "Crash before publish": "Fallo antes de publicar",
 "Committed data survives the crash. A new relay can read the row.": "Los datos confirmados sobreviven al fallo. Otro publicador puede continuar.",
 "Read pending row": "Leer fila pendiente",
 "Restart relay": "Reiniciar publicador",
 "The relay reads committed events.": "El publicador lee eventos confirmados.",
 "No sent marker exists. Publish E7 again.": "Falta la marca de envío. Vuelve a publicar E7.",
 "Running": "En ejecución",
 "Append E7": "Añadir E7",
 "A durable append can succeed before the publisher records success.": "El registro puede quedar guardado antes de que el publicador reciba la confirmación.",
 "Crash after append": "Fallo después de añadir",
 "The sent marker was never saved.": "Nunca se guardó la marca de envío.",
 "Record success": "Registrar éxito",
 "Mark the row sent after broker acknowledgement.": "Marca la fila como enviada cuando el intermediario confirme.",
 "Claim event ID": "Reservar identificador de evento",
 "The consumer writes the key and receipt atomically.": "El consumidor guarda la clave y el recibo de forma atómica.",
 "E7 already exists. Skip the second effect.": "E7 ya existe. Evita repetir el efecto.",
 "Commit receipt": "Confirmar recibo",
 "The effect is durable. The consumer can acknowledge.": "El efecto ya es duradero. El consumidor puede confirmar la entrega.",
 "Admit 180/s": "Admitir 180/s",
 "Assume a burst below the 200/s admission limit.": "Supón una ráfaga por debajo del límite de 200/s.",
 "Prepare query": "Preparar consulta",
 "Every request needs one query.": "Cada solicitud necesita una consulta.",
 "Acquire slots": "Adquirir conexiones",
 "Finish one second": "Completar un segundo",
 "Assume a steady flow with no other overhead.": "Supón un flujo constante sin costos adicionales.",
 "Demand exceeds throughput by 80/s. Reduce query time or limit admissions. Increasing pool size would exceed the database limit.": "La demanda supera la capacidad en 80/s. Reduce la duración de las consultas o aumenta la capacidad.",
 "Outstanding work competes for": "El trabajo pendiente compite por",
 "Finish second": "Finalizar segundo",
 "The pool and query time set a ceiling of": "El número de conexiones y la duración de las consultas fijan un límite de",
 "The database queue grows by about": "La cola de la base de datos crece aproximadamente",
 "Exactly saturated. Any jitter can create a queue. Leave room for bursts.": "Saturación exacta. Cualquier variación puede generar una cola.",
 "Request": "Solicitud",
 "Calls run sequentially with 100 ms between attempts.": "Las llamadas se ejecutan en serie con 100 ms entre intentos.",
 "Bypassed": "Omitido",
 "Fail fast": "Rechazar de inmediato",
 "Cooldown is active. No call reaches the partner.": "El circuito está en pausa. Ninguna llamada llega al proveedor.",
 "Pass through": "Permitir llamada",
 "Admit one probe. Its outcome decides whether to resume.": "Admite una prueba. Su resultado determina si se vuelve a cerrar el circuito.",
 "The call can proceed.": "La llamada puede continuar.",
 "Partner timed out": "El proveedor agotó el plazo",
 "Partner responded": "El proveedor respondió",
 "The caller waits until the 500 ms timeout.": "El cliente espera hasta agotar los 500 ms.",
 "The partner returns in 40 ms.": "El proveedor responde en 40 ms.",
 "Circuit": "Circuito",
 "Record response": "Registrar respuesta",
 "Skip two calls, then allow one probe.": "Omite dos llamadas y permite una de prueba.",
 "Count this timeout toward the threshold.": "Cuenta este vencimiento para el umbral de fallos.",
 "Success resets the failure counter.": "El éxito reinicia el contador de fallos.",
 "Timeouts": "Plazos agotados",
 "Fast rejects": "Rechazos inmediatos",
 "Successes": "Éxitos",
 "Partner wait": "Espera del proveedor",
 "Healthy dependency. Protection adds no availability benefit in this run.": "La dependencia funciona bien. La protección no mejora la disponibilidad en este caso.",
 "Compared with calling on every attempt, avoid": "En comparación con llamar en cada intento, se evitan",
 "Repeated slow failures occupy callers. Enable the breaker to compare avoided waits and any healthy requests rejected during cooldown.": "Los fallos lentos y repetidos mantienen al cliente ocupado. Activa el cortacircuitos.",
 "Create order": "Crear pedido",
 "Each service owns a different database and commits locally.": "Cada servicio tiene su propia base de datos y confirma su propia transacción.",
 "Free": "Libre",
 "Reserve stock": "Reservar existencias",
 "Inventory commits reservation R42.": "Inventario confirma la reserva R42.",
 "Reserved": "Reservado",
 "Card declined": "Tarjeta rechazada",
 "Authorize payment": "Autorizar pago",
 "Payment was definitively rejected. No hold exists.": "El pago fue rechazado de forma definitiva. No hay retención.",
 "Payment service commits hold H42.": "Pagos confirma la retención H42.",
 "Declined": "Denegado",
 "Held": "Retenido",
 "Shipment booked": "Envío reservado",
 "The carrier confirmed that it cannot ship.": "El transportista confirmó que no puede realizar el envío.",
 "The carrier accepted the shipment.": "El transportista aceptó el envío.",
 "Rejected": "Rechazado",
 "Booked": "Reservado",
 "Confirmed": "Confirmado",
 "Inconsistent": "Inconsistente",
 "Cancelled": "Cancelado",
 "Void timed out": "Se agotó el plazo de anulación",
 "Outcome unknown. Reconcile H42 before retrying. The hold is still active.": "Resultado desconocido. Verifica H42 antes de reintentar.",
 "Void hold H42": "Anular retención H42",
 "Send an idempotent compensation keyed by the original hold.": "Envía una compensación idempotente con la clave original.",
 "Voided": "Anulado",
 "Release R42": "Liberar R42",
 "Release only the stock reserved by this order.": "Libera solo el inventario reservado para este pedido.",
 "The order failed but earlier local commits remain.": "El pedido falló y aún hay cambios locales confirmados.",
 "Compensations finished. The order can be marked cancelled.": "Las compensaciones terminaron. Ya se puede cancelar el pedido.",
 "All local steps succeeded.": "Todos los pasos locales se completaron.",
 "Compensations": "Compensaciones",
 "Stock": "Existencias",
 "A failed downstream step leaves committed work behind. Enable a saga to issue compensating actions in reverse order.": "Un fallo posterior deja cambios ya confirmados en otros servicios.",
 "Use a saga when independent services commit related changes and meaningful compensations exist. Persist progress and retry safely. Within one database, prefer a local transaction. A void is a new action and cannot erase history.": "Usa una saga para coordinar cambios relacionados entre servicios independientes.",
 "Kafka": "Kafka",
 "Core NATS": "Core NATS",
 "Live subject": "Canal en directo",
 "JetStream": "JetStream",
 "Persistent stream": "Flujo persistente",
 "RabbitMQ": "RabbitMQ",
 "Topic exchange": "Intercambiador por tema",
 "Relay publishes": "El publicador envía",
 "Publish": "Publicar",
 "Append a record to partition": "Añadir un registro a la partición",
 "Send to current subscribers on this subject.": "Enviar a los suscriptores actuales del tema.",
 "The stream stores a record with sequence": "El flujo guarda un registro con la secuencia",
 "The exchange evaluates bindings for this routing key.": "El intercambiador evalúa las vinculaciones de esta clave de enrutamiento.",
 "The broker confirms publication. The receipt has not been written yet.": "El intermediario confirma la publicación. El recibo aún no se ha guardado.",
 "Producer confirmation": "Confirmación del productor",
 "Audit observes": "Auditoría observa",
 "A separate group reads this same record and commits its own next offset.": "Otro grupo lee el mismo registro y confirma su propia posición siguiente.",
 "An independent subscriber receives a live copy.": "Un suscriptor independiente recibe una copia en directo.",
 "A separate durable consumer processes and acknowledges the record.": "Otro consumidor persistente procesa y confirma el registro.",
 "An independent audit queue receives a copy and its consumer acknowledges it.": "Una cola de auditoría independiente recibe una copia y su consumidor la confirma.",
 "There is no queue group member online. This event cannot be recovered from Core NATS.": "No hay miembros conectados al grupo. Core NATS no puede recuperar el evento.",
 "The group delivers to one worker, not every worker.": "El grupo entrega el mensaje a un único trabajador.",
 "Receipt workers are offline. The record remains available.": "Los trabajadores de recibos están desconectados. El registro sigue disponible.",
 "The receipts binding matches payments.posted. The queue holds this delivery.": "La vinculación de recibos coincide con payments.posted. El mensaje entra en la cola.",
 "Pending counts records beyond the committed group offsets.": "Los pendientes son los registros posteriores a la posición confirmada del grupo.",
 "The durable consumer tracks progress separately from stream storage.": "El consumidor persistente mantiene su avance por separado.",
 "One consumer on the receipts queue receives this delivery.": "Un consumidor de la cola de recibos recibe esta entrega.",
 "One active group member handles the message.": "Un miembro activo del grupo procesa el mensaje.",
 "The unique event ID already exists. Return the saved outcome and skip a second write.": "El identificador ya existe. Devuelve el resultado guardado.",
 "The retry repeated a committed effect because no event ID was checked.": "El reintento repitió un efecto confirmado porque faltaba la detección de duplicados.",
 "Store the receipt and unique event ID atomically.": "Guarda el recibo y el identificador único en una operación atómica.",
 "Store the receipt without checking for a previous delivery.": "Guarda el recibo sin comprobar si ya se procesó antes.",
 "Core NATS has no consumer acknowledgment or automatic retry. The saved receipt remains.": "Core NATS carece de confirmación del consumidor y reentrega automática.",
 "The receipt is durable, but the broker has not recorded consumer progress.": "El recibo es duradero, pero el intermediario aún no recibió la confirmación.",
 "Resume at last commit": "Reanudar desde la última confirmación",
 "AckWait expires": "Vence AckWait",
 "Requeue on channel close": "Volver a encolar al cerrar el canal",
 "The restarted member reads the uncommitted offset again.": "El miembro reiniciado lee desde la posición sin confirmar.",
 "No ACK arrived before the deadline. Deliver the same stream sequence again.": "No llegó la confirmación a tiempo. Repite la entrega.",
 "The broker requeues the message for an available consumer. The new delivery tag belongs to its channel.": "El intermediario vuelve a encolar el mensaje para otro trabajador disponible.",
 "Commit next offset": "Confirmar la posición siguiente",
 "Acknowledge delivery": "Confirmar entrega",
 "The next offset is": "La siguiente posición es",
 "Consumer progress advances. The retained record can still serve other consumers.": "El consumidor avanza. El registro conservado sigue disponible.",
 "The queue can remove its acknowledged copy. Audit has independent delivery state.": "La cola elimina su copia confirmada. La auditoría es independiente.",
 "No historical messages are available. New publications can now reach this group.": "No hay historial disponible. Se reciben las publicaciones nuevas.",
 "Resume from the durable backlog. Drain the pending deliveries.": "Reanuda desde la cola persistente y procesa los pendientes.",
 "The offline group missed": "El grupo desconectado perdió",
 "Use at most 16 items and 65 characters.": "Usa como máximo 16 elementos y 65 caracteres.",
 "Enter up to 16 parentheses or square brackets.": "Introduce hasta 16 paréntesis o corchetes.",
 "Use short IDs or numbers, separated by commas.": "Usa identificadores cortos o números separados por comas.",
 "Use comma-separated integers from −9999 to 9999.": "Usa enteros de −9999 a 9999 separados por comas.",
 "Sort the values in ascending order first.": "Ordena los valores de menor a mayor.",
 "Enter a whole number for the target.": "Introduce un entero como objetivo.",
 "Expected one value.": "Se esperaba un valor.",
 "Expected two integers.": "Se esperaban dos enteros.",
 "Each byte must be between 0 and 255.": "Cada byte debe estar entre 0 y 255.",
 "Main": "Principal",
 "Parent": "Padre",
 "No queue grows in this model. A cache helps repeated reads only when the freshness policy allows it. Compare a cold cache at 0% hits.": "En este modelo la cola no crece. La caché ayuda en lecturas repetidas si se tolera la antigüedad de los datos. Compara con una caché vacía al 0 % de aciertos.",
 "Circuit open": "Circuito abierto",
 "Circuit closed": "Circuito cerrado",
 "Circuit half-open": "Circuito semiabierto",
 "Sign out": "Cerrar sesión",
 "Saved": "Guardado",
 "Saved to account": "Guardado en la cuenta",
 "✓ Saved to account": "✓ Guardado en tu cuenta",
 "✓ Saved": "✓ Guardado",
 "Guest · Progress stays in this browser": "Invitado · Progreso local",
 "Guest · This account is outside the study group": "Invitado · Cuenta fuera del grupo",
 "Sign in with ChatGPT": "Entrar con ChatGPT",
 "Switch account": "Cambiar cuenta",
 "Another session saved changes. Your copy is paused.": "Otra sesión guardó cambios. Tu copia está en pausa.",
 "Download my copy": "Descargar mi copia",
 "Load account version": "Cargar versión guardada",
 "Discard the unsynced copy in this browser?": "¿Descartar los cambios locales sin sincronizar?",
 "Unsaved · Check connection or draft size": "Sin guardar · Revisa la conexión o el tamaño",
 "Saving…": "Guardando…",
 "Is the work saved on this browser yours? Import only your own work.": "¿Es tuyo el progreso local? Importa solo tu trabajo.",
 "Import my progress": "Importar mi progreso",
 "Start fresh": "Empezar desde cero",
 "Save now": "Guardar",
 "First steps": "Primeros pasos",
 "Leave with changes still pending?": "¿Salir con cambios pendientes?",
 "Could not load your workspace.": "No se pudo cargar tu espacio.",
 "Retry": "Reintentar",
 "Declare attempts with val. Predict the product type before changing fee to 20L.": "Declara attempts con val. Predice el tipo del producto antes de cambiar fee a 20L.",
 "§2.1 · Functions and variables": "§2.1 · Funciones y variables",
 "Functions and variables": "Funciones y variables",
 "Convert the expression into a block. Explain why a negative count never reaches multiplication.": "Convierte la expresión en un bloque. Explica por qué una cantidad negativa no llega a multiplicarse.",
 "§2.1 · Expression bodies, then §2.5 · Exceptions": "§2.1 · Cuerpos de expresión, luego §2.5 · Excepciones",
 "Write two overlapping conditions. Reverse them and predict the result for zero.": "Invierte dos condiciones que se solapan y predice el resultado para cero.",
 "§2.3 · Choices with when": "§2.3 · Decisiones con when",
 "Choices with when": "Decisiones con when",
 "Trace null, zero and a positive amount. Explain which cases evaluate the fallback.": "Prueba null, cero y un importe positivo. Explica cuándo se usa la alternativa.",
 "§6.1 · Nullability and fallback values": "§6.1 · Nulabilidad y valores alternativos",
 "Nullability and fallback values": "Nulabilidad y valores alternativos",
 "Sum the positive amounts twice. Show that the source list has not changed.": "Suma dos veces los valores positivos y verifica que la lista original no cambió.",
 "§2.4 · Loops, then §6.3 · Collections": "§2.4 · Bucles, luego §6.3 · Colecciones",
 "Count three repeated IDs by hand. Explain why a lookup avoids scanning the previous IDs.": "Cuenta tres identificadores repetidos a mano y compara el costo de usar una lista.",
 "Ch. 5 · Hash tables": "Cap. 5 · Tablas de dispersión",
 "Hash tables": "Tablas de dispersión",
 "Draw the stack after each character of ([)]. Identify the first impossible closing symbol.": "Dibuja la pila tras cada carácter de ([)]. Identifica el primer cierre inválido.",
 "Ch. 4 · Stack data structures": "Cap. 4 · Pilas",
 "Stack data structures": "Pilas",
 "Trace [1,3,3] with target 3. Adapt ordinary binary search to keep the first matching index.": "Busca 3 en [1,3,3] y adapta la búsqueda para encontrar la primera aparición.",
 "Ch. 11 · Binary search": "Cap. 11 · Búsqueda binaria",
 "Binary search": "Búsqueda binaria",
 "Start with the 2-sum part. Prove why moving one endpoint eliminates a whole set of pairs.": "Empieza con la suma de dos elementos. Demuestra por qué puedes mover un extremo.",
 "§1.4 · Analysis of algorithms, exercise 1.4.15": "§1.4 · Análisis de algoritmos, ejercicio 1.4.15",
 "Analysis of algorithms, exercise 1.4.15": "Análisis de algoritmos, ejercicio 1.4.15",
 "Compare two Money values, then copy one. Explain what happens to a nested mutable list.": "Compara dos valores Money y copia uno. Explica qué propiedades intervienen.",
 "§4.3 · Generated methods and data classes": "§4.3 · Métodos generados y clases de datos",
 "Generated methods and data classes": "Métodos generados y clases de datos",
 "Define RateSource. Supply a fake and name the one change needed to swap it out.": "Define RateSource y reemplázala por una implementación de prueba.",
 "§4.1 · Interfaces, then §4.3 · Delegation": "§4.1 · Interfaces, luego §4.3 · Delegación",
 "Write down the list after each operation. Check how many times the mapper runs.": "Escribe la lista tras cada operación y comprueba el orden.",
 "§5.1 and §5.2 · Lambdas and collection operations": "§5.1 y §5.2 · Lambdas y operaciones sobre colecciones",
 "Lambdas and collection operations": "Lambdas y operaciones sobre colecciones",
 "Write the type of the pricing rule before implementing two interchangeable rules.": "Escribe el tipo de la regla de precios antes de implementarla.",
 "§8.1 · Function types and parameters": "§8.1 · Tipos y parámetros de función",
 "Function types and parameters": "Tipos y parámetros de función",
 "Draw the rows after filtering, deduplication and grouping. Explain why the order matters.": "Dibuja las filas después de filtrar, eliminar duplicados y agrupar.",
 "§5.2 · Collection operations and grouping": "§5.2 · Operaciones y agrupación de colecciones",
 "Collection operations and grouping": "Operaciones y agrupación de colecciones",
 "Draw a parent and two children. Mark the earliest instant the parent can return.": "Dibuja un padre y dos hijos. Marca cuándo puede terminar el padre.",
 "Ch. 3 · Coroutine builders and jobs": "Cap. 3 · Constructores de corrutinas y tareas",
 "Coroutine builders and jobs": "Constructores de corrutinas y tareas",
 "Predict the finish time for delays of 100 and 200 ms. Compare both modes in Visualizer.": "Predice el tiempo de dos demoras de 100 y 200 ms en serie y en paralelo.",
 "Ch. 5 · Async and await": "Cap. 5 · Uso de async y await",
 "Async and await": "Uso de async y await",
 "Cancel during the second delay. Explain how cleanup still executes and what join waits for.": "Cancela durante la segunda espera y explica la limpieza.",
 "Ch. 3 · Managing jobs, then Ch. 4 · Suspension": "Cap. 3 · Gestión de tareas, luego cap. 4 · Suspensión",
 "Draw a writer and a reader of a stop flag. Explain why visibility alone cannot protect count++.": "Dibuja quién escribe y quién lee una bandera de parada.",
 "§3.1 · Visibility, especially §3.1.4": "§3.1 · Visibilidad, especialmente §3.1.4",
 "Visibility, especially §3.1.4": "Visibilidad, especialmente §3.1.4",
 "Interleave two reads before either write. Compare the result with an atomic increment.": "Intercala dos lecturas antes de las escrituras y compara con el incremento atómico.",
 "§2.2 · Atomicity, then §15.2 · Compare-and-swap": "§2.2 · Atomicidad, luego §15.2 · Comparación e intercambio",
 "Draw the wait cycle for opposite transfers. Remove the cycle by imposing one order.": "Dibuja el ciclo de espera entre transferencias opuestas y elimínalo.",
 "§10.1 · Deadlock, especially lock ordering": "§10.1 · Interbloqueos y orden de adquisición",
 "Deadlock, especially lock ordering": "Interbloqueos y orden de adquisición",
 "Extract discount calculation. Add a new policy without changing checkout.": "Extrae el descuento y añade una política sin modificar el cobro.",
 "Ch. 1 · Encapsulating interchangeable behavior": "Cap. 1 · Encapsulación de comportamientos intercambiables",
 "Encapsulating interchangeable behavior": "Encapsulación de comportamientos intercambiables",
 "Unsubscribe a listener during delivery. Predict who receives the next event.": "Retira un suscriptor durante la entrega y predice quién recibirá el siguiente evento.",
 "Ch. 2 · One-to-many notifications": "Cap. 2 · Notificaciones de uno a muchos",
 "One-to-many notifications": "Notificaciones de uno a muchos",
 "Cross out failed rows before grouping. Decide whether a total of exactly 100 passes.": "Descarta las filas fallidas antes de agrupar. Decide dónde filtrar los totales.",
 "Ch. 4 · Filtering, then Ch. 8 · Grouping and aggregates": "Cap. 4 · Filtrado, luego cap. 8 · Agrupación y agregados",
 "Draw a user with no payments. Compare COUNT(*) with COUNT(p.id) on the joined row.": "Dibuja un usuario sin pagos. Compara COUNT(*) con el conteo de identificadores de pago.",
 "Ch. 10 · Outer joins, with Ch. 8 on COUNT": "Cap. 10 · Uniones externas y cap. 8 sobre COUNT",
 "Outer joins, with Ch. 8 on COUNT": "Uniones externas y cap. 8 sobre COUNT",
 "Build a service with a fake repository without starting Spring. Identify who constructs each object.": "Construye un servicio con un repositorio de prueba sin iniciar Spring.",
 "Ch. 3 · Inversion of control and dependency injection": "Cap. 3 · Inversión de control e inyección de dependencias",
 "Inversion of control and dependency injection": "Inversión de control e inyección de dependencias",
 "Read only the controller, query and testing examples. Trace an unknown user and a known user with no payments.": "Lee los ejemplos de controlador, consulta y pruebas. Sigue una petición.",
 "Ch. 3 · Web development, pp. 75–131 · Ch. 4 · SQL access, pp. 133–182 · Ch. 8 · Testing, pp. 343–379": "Cap. 3 · Desarrollo web, pp. 75–131 · Cap. 4 · Acceso SQL, pp. 133–182 · Cap. 8 · Pruebas, pp. 343–379",
 "Apply the copying principle to a Java record. Mutate the source list and compare both objects.": "Copia una lista en un registro Java y luego modifica el original.",
 "Ch. 4, Item 17 and Ch. 8, Item 50 · Immutability and defensive copies": "Cap. 4, apartado 17 y cap. 8, apartado 50 · Inmutabilidad y copias defensivas",
 "Immutability and defensive copies": "Inmutabilidad y copias defensivas",
 "Translate the Kotlin payment summary to a Java collector. Test both on the same paid rows.": "Convierte el resumen de pagos de Kotlin en un colector de Java.",
 "§6.2 and §6.3 · Summarizing and grouping": "§6.2 y §6.3 · Resumen y agrupación",
 "Summarizing and grouping": "Resumen y agrupación",
 "Draw four tasks on two workers. Mark result retrieval, exceptions and shutdown separately.": "Distribuye cuatro tareas entre dos hilos. Marca cuándo se recogen los resultados.",
 "§6.2 · Executors and §6.3 · Parallel work within a task": "§6.2 · Ejecutores y §6.3 · Paralelismo dentro de una tarea",
 "Call byte_len twice on the same string. Explain why the original is still valid.": "Llama dos veces a byte_len con la misma cadena y explica por qué es posible.",
 "§4.1–4.3 · Ownership, borrowing and slices": "§4.1–4.3 · Propiedad, préstamos y segmentos",
 "Ownership, borrowing and slices": "Propiedad, préstamos y segmentos",
 "Trace Some(0) and None through an exhaustive match. Explain why they differ.": "Sigue Some(0) y None en una expresión match exhaustiva.",
 "§6.1–6.2 · Enums and match": "§6.1–6.2 · Enumeraciones y match",
 "Enums and match": "Enumeraciones y match",
 "Desugar ? into a match. Identify which inputs are skipped when parsing fails.": "Reescribe ? con match. Identifica las entradas omitidas tras el fallo.",
 "§9.2 · Recoverable errors": "§9.2 · Errores recuperables",
 "Recoverable errors": "Errores recuperables",
 "Decode [1,0] in both byte orders by hand. Explain the result of a one-byte input.": "Decodifica [1,0] en ambos órdenes. Explica qué ocurre con un solo byte.",
 "§5.2.1 · Byte order": "§5.2.1 · Orden de bytes",
 "Byte order": "Orden de bytes",
 "Draw two producers and a single ledger owner. Mark when the final sender disappears.": "Dibuja dos productores y un responsable del registro. Marca el cierre del último emisor.",
 "§16.1–16.2 · Threads and message passing": "§16.1–16.2 · Hilos y paso de mensajes",
 "Threads and message passing": "Hilos y paso de mensajes",
 "Count the comparisons in a linear scan and in binary search for 16 values.": "Compara el número de pasos de búsqueda lineal y binaria para 16 valores.",
 "Ch. 2 · Complexity": "Cap. 2 · Complejidad",
 "Complexity": "Complejidad",
 "Time complexity": "Complejidad temporal",
 "Compare eager and lazy pipelines with take(1). Count each predicate call.": "Compara evaluación inmediata y diferida con take(1). Cuenta las llamadas al predicado.",
 "§5.3 · Lazy collection operations": "§5.3 · Operaciones diferidas",
 "Lazy collection operations": "Operaciones diferidas",
 "Sequences": "Secuencias",
 "Turn three payment edge cases into one parameterized test.": "Convierte tres casos límite de pagos en una prueba parametrizada.",
 "Index · JUnit Jupiter test inputs": "Índice · Datos de prueba de JUnit Jupiter",
 "JUnit Jupiter test inputs": "Datos de prueba de JUnit Jupiter",
 "Parameterized tests": "Pruebas parametrizadas",
 "Use a barrier to reproduce the lost update without sleeping.": "Reproduce una actualización perdida usando una barrera sin pausas.",
 "Ch. 12 · Testing concurrent programs": "Cap. 12 · Pruebas de programas concurrentes",
 "Testing concurrent programs": "Pruebas de programas concurrentes",
 "Testing for correctness": "Pruebas de corrección",
 "Replace the fake repository with a persistent implementation. Keep the service test unchanged.": "Sustituye el repositorio de prueba por uno persistente.",
 "Compare the Java endpoint with the Kotlin controller. Use the newer Kotlin book for Boot 3 setup.": "Compara el controlador de Java con su equivalente en Kotlin.",
 "§6.1 · REST controllers": "§6.1 · Controladores REST",
 "REST controllers": "Controladores REST",
 "RestController": "RestController",
 "Count SQL statements while loading ten users and their payments. Eliminate redundant reads.": "Cuenta las consultas al cargar diez usuarios y sus datos relacionados.",
 "Index · Fetch strategies": "Índice · Estrategias de carga",
 "Fetch strategies": "Estrategias de carga",
 "Fetching": "Carga de datos",
 "Force a transfer to fail halfway through. Check both balances after rollback.": "Provoca un fallo a mitad de una transferencia y comprueba la reversión.",
 "Ch. 12 · Transactions": "Cap. 12 · Transacciones",
 "Transactions": "Transacciones",
 "Rollback": "Reversión",
 "Publish a payment event keyed by account. Predict which consumer can process its next event.": "Publica un pago con clave y sigue su entrega al grupo.",
 "Ch. 3 · Producers, then Ch. 4 · Consumers": "Cap. 3 · Productores, luego cap. 4 · Consumidores",
 "Consumer groups": "Grupos de consumidores",
 "Simulate delivery of one payment twice. Explain where the deduplication record belongs.": "Simula dos entregas del mismo pago y comprueba el efecto.",
 "Ch. 7 · Transactions, then Ch. 11 · Stream processing": "Cap. 7 · Transacciones, luego cap. 11 · Procesamiento de flujos",
 "Idempotence": "Idempotencia",
 "Draw which packages can depend on the HTTP controller, service and SQL adapter.": "Dibuja qué paquetes pueden depender del controlador HTTP.",
 "Ch. 22 · The clean architecture": "Cap. 22 · Arquitectura limpia",
 "The clean architecture": "Arquitectura limpia",
 "Dependency rule": "Regla de dependencias",
 "Design a paginated payment history. Describe how to avoid losing a row when new records arrive.": "Diseña un historial de pagos paginado y define su orden.",
 "Index · Request design": "Índice · Diseño de solicitudes",
 "Request design": "Diseño de solicitudes",
 "Compare the channel example with your ledger. Test a bounded channel with a slow receiver.": "Compara el canal del ejemplo con el registro contable.",
 "Index · Thread communication": "Índice · Comunicación entre hilos",
 "Thread communication": "Comunicación entre hilos",
 "Channels": "Canales",
 "Port the ledger to Go. Compare channel closure and synchronization with Rust.": "Pasa el registro a Go. Compara el cierre de canales.",
 "Ch. 8 · Goroutines and channels, then Ch. 9 · Shared memory": "Cap. 8 · Gorutinas y canales, luego cap. 9 · Memoria compartida",
 "Emit a sequence number and sensor value over serial. Write down the record format.": "Envía una secuencia y un valor de sensor por el puerto serie.",
 "Ch. 4 · Serial communication": "Cap. 4 · Comunicación en serie",
 "Serial communication": "Comunicación en serie",
 "Serial": "Comunicación en serie",
 "Read the sensor stream and flag missing sequence numbers.": "Lee los datos del sensor y detecta números de secuencia ausentes.",
 "Index · Serial communication": "Índice · Comunicación en serie",
 "Serial port": "Puerto serie",
 "Count failed payments in a log using a pipeline. Explain stdin and stdout.": "Cuenta los pagos fallidos de un registro con una tubería.",
 "Ch. 6 · Redirection": "Cap. 6 · Redirección",
 "Pipelines": "Tuberías",
 "Repeat one small edit across three test cases.": "Repite una edición en tres casos de prueba.",
 "Ch. 1 · The Vim way": "Cap. 1 · El método Vim",
 "The Vim way": "El método Vim",
 "Dot command": "Comando de punto",
 "Resolve conflicting changes to one test in a disposable repository.": "Resuelve cambios incompatibles en una misma función.",
 "Index · Branching": "Índice · Ramas",
 "Branching": "Ramas",
 "Merge conflicts": "Conflictos de fusión",
 "Containerize the API. Rebuild after a code change and inspect which layers are reused.": "Empaqueta la API en un contenedor y vuelve a construir la imagen tras un cambio.",
 "Index · Container images": "Índice · Imágenes de contenedores",
 "Container images": "Imágenes de contenedores",
 "Dockerfile": "Dockerfile",
 "Prove that the binary search interval strictly shrinks after every iteration.": "Demuestra que la búsqueda binaria conserva su invariante.",
 "Index · Proof techniques": "Índice · Técnicas de demostración",
 "Proof techniques": "Técnicas de demostración",
 "Mathematical induction": "Inducción matemática",
 "Solve a duplicate detection problem twice and explain the time and memory tradeoff.": "Resuelve un problema de detección de duplicados.",
 "Ch. 1 · Arrays and strings": "Cap. 1 · Arreglos y cadenas",
 "Arrays and strings": "Arreglos y cadenas",
 "Model a nullable API field in TypeScript and compare the runtime checks with Kotlin.": "Modela en TypeScript un campo de API que puede ser nulo.",
 "Item 1 · TypeScript and JavaScript": "Apartado 1 · TypeScript y JavaScript",
 "TypeScript and JavaScript": "TypeScript y JavaScript",
 "Relationship": "Relación",
 "Build two independent counters and explain which binding each callback retains.": "Construye dos contadores independientes y explica su estado.",
 "Ch. 5 · Scope closure": "Cap. 5 · Cierres y ámbito",
 "Scope closure": "Cierres y ámbito",
 "Closure": "Cierre",
 "Style an overdue exercise. Predict which of two competing rules wins.": "Aplica estilos a un ejercicio vencido y predice qué regla gana.",
 "Index · Selectors": "Índice · Selectores",
 "Selectors": "Selectores",
 "Specificity": "Especificidad",
 "Split the curriculum into list and lesson components. Write down what data crosses the boundary.": "Divide el programa en componentes de lista y lección.",
 "Ch. 4 · Component basics": "Cap. 4 · Fundamentos de componentes",
 "Component basics": "Fundamentos de componentes",
 "Component": "Componente",
 "Sketch a mobile exercise card as a widget tree before implementing it.": "Dibuja el árbol de componentes de una tarjeta de ejercicio móvil.",
 "Ch. 4 · Widgets and layout": "Cap. 4 · Componentes y diseño",
 "Widgets and layout": "Componentes y diseño",
 "Layout": "Diseño",
 "Read a payment CSV in chunks and explain why the whole file need not fit in memory.": "Lee un CSV de pagos por bloques y explica el uso de memoria.",
 "Index · Streams": "Índice · Flujos",
 "Streams": "Flujos",
 "Draw a client and server from socket creation through close.": "Dibuja cliente y servidor desde la creación de la conexión hasta el cierre.",
 "Ch. 4 · Basic TCP sockets": "Cap. 4 · Conexiones TCP básicas",
 "Basic TCP sockets": "Conexiones TCP básicas",
 "Connect": "Conexión",
 "Draw the route from a browser through NGINX to a Spring controller.": "Traza la ruta desde el navegador hasta Spring a través de NGINX.",
 "Index · Reverse proxy": "Índice · Proxy inverso",
 "Reverse proxy": "Proxy inverso",
 "Proxy_pass": "proxy_pass",
 "Substitute an argument into a lambda by hand. Compare with invoking a Kotlin function value.": "Sustituye un argumento en una lambda y compara con la llamada en Kotlin.",
 "Index · Evaluating expressions": "Índice · Evaluación de expresiones",
 "Evaluating expressions": "Evaluación de expresiones",
 "Reduction": "Reducción",
 "Separate input, update and rendering in a small simulation. Explain how replay depends on deterministic updates.": "Separa entrada, actualización y dibujo. Explica cómo reproducir una simulación.",
 "Index · Updating state": "Índice · Actualización de estado",
 "Updating state": "Actualización de estado",
 "Game loop": "Bucle de juego",
 "The Last Hearth": "El último hogar",
 "Cinderfen": "Ciénaga de Ceniza",
 "On the coldest night of the war, Ember carried the last living flame in a cracked teacup. It spoke in the voice of her missing sister.": "En la noche más fría de la guerra, Ember llevó la última llama viva en una taza agrietada. Hablaba con la voz de su hermana desaparecida.",
 "The Ash Regent sealed every chimney in the valley and made a law against dawn. Ember must find the names of the twelve stolen fires.": "El Regente de Ceniza selló las chimeneas y prohibió el amanecer. Ember debe encontrar los nombres de los doce fuegos robados.",
 "The teacup trembles. A familiar pawprint appears in the soot.": "La taza tiembla. En el hollín aparece una huella conocida.",
 "Her sister steps out of the kiln carrying a tray of bread. Ember lights the first public hearth, where even a stranger can come in from the cold.": "Su hermana sale del horno con una bandeja de pan. Ember inaugura el primer hogar público, donde hasta un desconocido puede refugiarse del frío.",
 "Ember finds the first spark under a loaf of frozen bread.": "Ember encuentra la primera chispa bajo un pan congelado.",
 "The bells ring in her sister’s four-note rhythm.": "Las campanas repiten las cuatro notas de su hermana.",
 "A smuggler returns the broken handle of the teacup.": "Un contrabandista devuelve el asa rota de la taza.",
 "The mirror shows a hand knocking on the inside of a kiln.": "El espejo muestra una mano golpeando desde dentro del horno.",
 "A coin melts into a tiny copper key.": "Una moneda se derrite y se convierte en una llave de cobre.",
 "A stolen hour thaws the baker’s ovens.": "Una hora robada descongela los hornos.",
 "The orchard gives up a basket of warm coals.": "El huerto entrega una cesta de brasas.",
 "A prism splits one flame into twelve colors.": "Un prisma divide la llama en doce colores.",
 "Her sister’s handwriting covers the kiln door.": "La letra de su hermana cubre la puerta del horno.",
 "The missing recipe calls for a fire freely shared.": "La receta requiere compartir el fuego libremente.",
 "Eleven fires are awake. The last one is inside the teacup.": "Once fuegos despiertan. El último está en la taza.",
 "Ember needs a guide. Each program you repair opens a road through the twelve lands. Your first enemy, Briar Jack, waits in Whisperwood.": "Ember necesita tu ayuda. Cada programa que repares abrirá un camino por las doce tierras. Jack el Espinoso te espera en el Bosque de los Susurros.",
 "Remove the false adjustment to recover the next fragment of The Last Hearth.": "Elimina el ajuste falso para recuperar el siguiente fragmento de «El último hogar».",
 "Restore the lost rule to recover the next fragment of The Last Hearth.": "Restaura la regla perdida para recuperar el siguiente fragmento de «El último hogar».",
 "Verify a prophecy to recover the next fragment of The Last Hearth.": "Comprueba la profecía para recuperar el siguiente fragmento de «El último hogar».",
 "Join two fragments to recover the next fragment of The Last Hearth.": "Une dos fragmentos para recuperar el siguiente fragmento de «El último hogar».",
 "Compare the two fragments to recover the next fragment of The Last Hearth.": "Compara ambos fragmentos para recuperar el siguiente fragmento de «El último hogar».",
 "Count the matching signals to recover the next fragment of The Last Hearth.": "Cuenta las señales iguales para recuperar el siguiente fragmento de «El último hogar».",
 "Locate the final signal to recover the next fragment of The Last Hearth.": "Localiza la última señal para recuperar el siguiente fragmento de «El último hogar».",
 "Sum the hidden values to recover the next fragment of The Last Hearth.": "Suma los fragmentos para recuperar el siguiente fragmento de «El último hogar».",
 "Find the strongest signal to recover the next fragment of The Last Hearth.": "Encuentra la señal más fuerte para recuperar el siguiente fragmento de «El último hogar».",
 "Trace the longest uninterrupted signal to recover the next fragment of The Last Hearth.": "Sigue la secuencia más larga para recuperar el siguiente fragmento de «El último hogar».",
 "The Mountain That Walked": "La montaña que caminaba",
 "Verdant Gate": "Puerta Verde",
 "Moss woke inside his father’s armor. The city that he had promised to defend was walking away on twelve enormous stone legs.": "Moss despertó dentro de la armadura de su padre. La ciudad que prometió defender se alejaba sobre doce patas de piedra.",
 "A glass general stole the command bells. If the city crosses the salt flats, its gardens and everyone inside will turn to dust.": "Un general de cristal robó las campanas de mando. Si la ciudad cruza el salar, sus jardines y habitantes se convertirán en polvo.",
 "One bell rings under the road. A garden sprouts through the stones.": "Una campana suena bajo el camino. Brota un jardín entre las piedras.",
 "Moss returns the bells to the gardeners. The city kneels at the river, and his father opens the gate from inside.": "Moss devuelve las campanas a los jardineros. La ciudad se arrodilla junto al río y su padre abre la puerta desde dentro.",
 "Moss finds a seed caught in his father’s visor.": "Moss encuentra una semilla en el visor de su padre.",
 "The first command bell orders the city to slow down.": "La primera campana ordena reducir la marcha.",
 "A captain saw someone waving from inside the western gate.": "Un capitán vio un saludo desde la puerta occidental.",
 "The glass shows a crack in the general’s armor.": "El cristal revela una grieta en la armadura del general.",
 "The road tax bought a thousand barrels of fresh water.": "El peaje pagó mil barriles de agua dulce.",
 "Moss changes the rhythm of the city’s enormous feet.": "Moss cambia el ritmo de los pasos de la ciudad.",
 "A root points toward the last river.": "Una raíz señala el último río.",
 "The city turns. Its shadow falls across the flats.": "La ciudad gira y su sombra cruza el salar.",
 "The general’s glass heart opens like a flower.": "El corazón de cristal se abre como una flor.",
 "A note from his father reads “Ring the low bell twice.”": "Una nota de su padre dice «Toca dos veces la campana grave».",
 "One step from the water, the city raises its final foot.": "A un paso del agua, la ciudad levanta la última pata.",
 "Moss needs a guide. Each program you repair opens a road through the twelve lands. Your first enemy, Briar Jack, waits in Whisperwood.": "Moss necesita tu ayuda. Cada programa que repares abrirá un camino por las doce tierras. Jack el Espinoso te espera en el Bosque de los Susurros.",
 "Remove the false adjustment to recover the next fragment of The Mountain That Walked.": "Elimina el ajuste falso para recuperar el siguiente fragmento de «La montaña que caminaba».",
 "Restore the lost rule to recover the next fragment of The Mountain That Walked.": "Restaura la regla perdida para recuperar el siguiente fragmento de «La montaña que caminaba».",
 "Verify a prophecy to recover the next fragment of The Mountain That Walked.": "Comprueba la profecía para recuperar el siguiente fragmento de «La montaña que caminaba».",
 "Join two fragments to recover the next fragment of The Mountain That Walked.": "Une dos fragmentos para recuperar el siguiente fragmento de «La montaña que caminaba».",
 "Compare the two fragments to recover the next fragment of The Mountain That Walked.": "Compara ambos fragmentos para recuperar el siguiente fragmento de «La montaña que caminaba».",
 "Count the matching signals to recover the next fragment of The Mountain That Walked.": "Cuenta las señales iguales para recuperar el siguiente fragmento de «La montaña que caminaba».",
 "Locate the final signal to recover the next fragment of The Mountain That Walked.": "Localiza la última señal para recuperar el siguiente fragmento de «La montaña que caminaba».",
 "Sum the hidden values to recover the next fragment of The Mountain That Walked.": "Suma los fragmentos para recuperar el siguiente fragmento de «La montaña que caminaba».",
 "Find the strongest signal to recover the next fragment of The Mountain That Walked.": "Encuentra la señal más fuerte para recuperar el siguiente fragmento de «La montaña que caminaba».",
 "Trace the longest uninterrupted signal to recover the next fragment of The Mountain That Walked.": "Sigue la secuencia más larga para recuperar el siguiente fragmento de «La montaña que caminaba».",
 "The Atlas of Unborn Stars": "El atlas de las estrellas por nacer",
 "The Sky Archive": "Archivo Celeste",
 "Every owl in the Archive was born beneath a named star. Vesper hatched beneath a hole in the sky.": "Cada búho nacía bajo una estrella con nombre. Vesper nació bajo un hueco en el cielo.",
 "An ink serpent has been eating tomorrow’s pages. To write her own constellation, Vesper must read the letters hiding in the margins.": "Una serpiente de tinta devora las páginas del mañana. Vesper debe leer las letras escondidas en los márgenes para escribir su constelación.",
 "A new pinprick of light opens in the midnight atlas.": "Un punto de luz aparece en el atlas de medianoche.",
 "The lost pages scatter across the sky. Vesper leaves one page blank so that the next child can choose a star.": "Las páginas perdidas se esparcen por el cielo. Vesper deja una en blanco para que el próximo niño elija su propia estrella.",
 "A pinhole in a leaf reveals the first missing star.": "Un orificio en una hoja revela la primera estrella perdida.",
 "The sexton kept a letter inside a hollow bell.": "El sacristán guardó una carta en una campana hueca.",
 "A compass points straight up.": "La brújula señala hacia arriba.",
 "Vesper sees a younger version of herself drawing the sky.": "Vesper se ve de pequeña dibujando el cielo.",
 "The king’s vault contains the index of forgotten names.": "La bóveda real contiene el índice de nombres olvidados.",
 "A frozen minute gives her time to copy a constellation.": "Un minuto congelado le permite copiar una constelación.",
 "The roots form an arrow toward the Spire.": "Las raíces forman una flecha hacia la torre.",
 "Light reveals a sentence written in invisible ink.": "La luz revela una frase escrita con tinta invisible.",
 "A guard returns the lost atlas cover.": "Un guardia devuelve la tapa del atlas.",
 "The serpent coughs up tomorrow’s first page.": "La serpiente expulsa la primera página del mañana.",
 "Vesper dips her feather in the last drop of living ink.": "Vesper moja la pluma en la última gota de tinta viva.",
 "Vesper needs a guide. Each program you repair opens a road through the twelve lands. Your first enemy, Briar Jack, waits in Whisperwood.": "Vesper necesita tu ayuda. Cada programa que repares abrirá un camino por las doce tierras. Jack el Espinoso te espera en el Bosque de los Susurros.",
 "Remove the false adjustment to recover the next fragment of The Atlas of Unborn Stars.": "Elimina el ajuste falso para recuperar el siguiente fragmento de «El atlas de las estrellas por nacer».",
 "Restore the lost rule to recover the next fragment of The Atlas of Unborn Stars.": "Restaura la regla perdida para recuperar el siguiente fragmento de «El atlas de las estrellas por nacer».",
 "Verify a prophecy to recover the next fragment of The Atlas of Unborn Stars.": "Comprueba la profecía para recuperar el siguiente fragmento de «El atlas de las estrellas por nacer».",
 "Join two fragments to recover the next fragment of The Atlas of Unborn Stars.": "Une dos fragmentos para recuperar el siguiente fragmento de «El atlas de las estrellas por nacer».",
 "Compare the two fragments to recover the next fragment of The Atlas of Unborn Stars.": "Compara ambos fragmentos para recuperar el siguiente fragmento de «El atlas de las estrellas por nacer».",
 "Count the matching signals to recover the next fragment of The Atlas of Unborn Stars.": "Cuenta las señales iguales para recuperar el siguiente fragmento de «El atlas de las estrellas por nacer».",
 "Locate the final signal to recover the next fragment of The Atlas of Unborn Stars.": "Localiza la última señal para recuperar el siguiente fragmento de «El atlas de las estrellas por nacer».",
 "Sum the hidden values to recover the next fragment of The Atlas of Unborn Stars.": "Suma los fragmentos para recuperar el siguiente fragmento de «El atlas de las estrellas por nacer».",
 "Find the strongest signal to recover the next fragment of The Atlas of Unborn Stars.": "Encuentra la señal más fuerte para recuperar el siguiente fragmento de «El atlas de las estrellas por nacer».",
 "Trace the longest uninterrupted signal to recover the next fragment of The Atlas of Unborn Stars.": "Sigue la secuencia más larga para recuperar el siguiente fragmento de «El atlas de las estrellas por nacer».",
 "Courier of the Broken Moon": "Mensajera de la luna rota",
 "Tideglass": "Mar de Cristal",
 "Nova delivered a sealed letter to the moon. When she broke the wax, the moon split in two and the sea stood still.": "Nova llevó una carta sellada a la luna. Al romper la cera, la luna se partió y el mar se detuvo.",
 "A false postmaster switched her letter with a curse. Twelve witnesses are trapped between the frozen waves.": "Un falso cartero cambió la carta por una maldición. Doce testigos están atrapados entre las olas congeladas.",
 "A drop of salt water slides down the face of a wave.": "Una gota de agua salada resbala por una ola.",
 "The two halves meet in the reflection of a single drop. Nova delivers the real letter, and the tide carries the witnesses home.": "Las dos mitades se unen en el reflejo de una gota. Nova entrega la carta auténtica y la marea lleva a casa a los testigos.",
 "A drop falls from the frozen tide.": "Cae una gota de la marea helada.",
 "The sexton admits he forged a postal stamp.": "El sacristán admite que falsificó un sello postal.",
 "Nova finds the first witness inside a glass bottle.": "Nova encuentra al primer testigo dentro de una botella.",
 "The reflection of the seal reads backwards.": "El reflejo del sello se lee al revés.",
 "A receipt proves the postmaster paid for a second envelope.": "Un recibo demuestra que el cartero pagó otro sobre.",
 "Nova rewinds the moment when the letters changed hands.": "Nova retrocede hasta el intercambio de cartas.",
 "The first wave breaks over the gardens.": "La primera ola rompe sobre los jardines.",
 "The seven lights reveal a path across the water.": "Siete luces revelan un camino sobre el agua.",
 "The general surrenders a bag of undelivered mail.": "El general entrega una bolsa de correo sin repartir.",
 "A washed-out address reappears in blue ink.": "Una dirección borrada reaparece en tinta azul.",
 "Nova holds the true letter against the broken moon.": "Nova alza la carta auténtica ante la luna rota.",
 "Nova needs a guide. Each program you repair opens a road through the twelve lands. Your first enemy, Briar Jack, waits in Whisperwood.": "Nova necesita tu ayuda. Cada programa que repares abrirá un camino por las doce tierras. Jack el Espinoso te espera en el Bosque de los Susurros.",
 "Remove the false adjustment to recover the next fragment of Courier of the Broken Moon.": "Elimina el ajuste falso para recuperar el siguiente fragmento de «Mensajera de la luna rota».",
 "Restore the lost rule to recover the next fragment of Courier of the Broken Moon.": "Restaura la regla perdida para recuperar el siguiente fragmento de «Mensajera de la luna rota».",
 "Verify a prophecy to recover the next fragment of Courier of the Broken Moon.": "Comprueba la profecía para recuperar el siguiente fragmento de «Mensajera de la luna rota».",
 "Join two fragments to recover the next fragment of Courier of the Broken Moon.": "Une dos fragmentos para recuperar el siguiente fragmento de «Mensajera de la luna rota».",
 "Compare the two fragments to recover the next fragment of Courier of the Broken Moon.": "Compara ambos fragmentos para recuperar el siguiente fragmento de «Mensajera de la luna rota».",
 "Count the matching signals to recover the next fragment of Courier of the Broken Moon.": "Cuenta las señales iguales para recuperar el siguiente fragmento de «Mensajera de la luna rota».",
 "Locate the final signal to recover the next fragment of Courier of the Broken Moon.": "Localiza la última señal para recuperar el siguiente fragmento de «Mensajera de la luna rota».",
 "Sum the hidden values to recover the next fragment of Courier of the Broken Moon.": "Suma los fragmentos para recuperar el siguiente fragmento de «Mensajera de la luna rota».",
 "Find the strongest signal to recover the next fragment of Courier of the Broken Moon.": "Encuentra la señal más fuerte para recuperar el siguiente fragmento de «Mensajera de la luna rota».",
 "Trace the longest uninterrupted signal to recover the next fragment of Courier of the Broken Moon.": "Sigue la secuencia más larga para recuperar el siguiente fragmento de «Mensajera de la luna rota».",
 "Untangle the gate’s counting vines.": "Desenreda las enredaderas de la puerta.",
 "Repair the register of stolen bells.": "Repara el registro de campanas robadas.",
 "Decode the convoy’s cargo manifest.": "Descifra la carga del convoy.",
 "Find the lie among the reflected records.": "Detecta la mentira en los registros reflejados.",
 "Reconcile the tribute ledger.": "Cuadra las cuentas del tributo.",
 "Restart the stalled sequence.": "Reinicia la secuencia detenida.",
 "Trace a signal through the roots.": "Sigue una señal entre las raíces.",
 "Reassemble the broken light paths.": "Reconstruye los caminos de luz.",
 "Find the flaw in the sentry formation.": "Encuentra el fallo en la formación.",
 "Read the records before the ink dries.": "Lee los registros antes de que se seque la tinta.",
 "Stabilize the last crossing.": "Estabiliza el último cruce.",
 "Restore the final line of reality.": "Restaura la última línea de la realidad."
})) dictionary.set(source,target)
for(const [en,es] of Object.entries({
 "Print your working directory.": "Muestra el directorio actual.",
 "List entries. -a includes hidden names, -l shows modes.": "Lista las entradas. -a incluye las ocultas y -l muestra los permisos.",
 "Change directory. Try .., ~ or -.": "Cambia de directorio. Prueba .., ~ o -.",
 "Show the current user.": "Muestra el usuario actual.",
 "Show the simulated system.": "Muestra el sistema simulado.",
 "Show a directory and its descendants.": "Muestra un directorio y sus descendientes.",
 "Search by name or type.": "Busca por nombre o tipo.",
 "Create a directory. -p creates parents.": "Crea un directorio. -p crea las carpetas superiores necesarias.",
 "Create an empty file if missing.": "Crea un archivo vacío si aún no existe.",
 "Copy a file.": "Copia un archivo.",
 "Move or rename a file.": "Mueve un archivo o cambia su nombre.",
 "Remove a file in the sandbox.": "Elimina un archivo del simulador.",
 "Remove an empty directory.": "Elimina un directorio vacío.",
 "Read files or piped text.": "Lee archivos o texto recibido por una tubería.",
 "Print words. Use > to replace a file or >> to append.": "Imprime texto. Usa > para sustituir el archivo o >> para añadir al final.",
 "Show the first N lines.": "Muestra las primeras N líneas.",
 "Show the last N lines.": "Muestra las últimas N líneas.",
 "Literal text search, case-insensitive, inverted, numbered or counted. No regex.": "Busca texto literal. Puedes ignorar mayúsculas, invertir, numerar o contar sin expresiones regulares.",
 "Count lines, words or UTF-8 bytes.": "Cuenta líneas, palabras o bytes UTF-8.",
 "Sort lines, reverse, compare numbers or deduplicate.": "Ordena líneas, invierte el orden, compara números o elimina duplicados.",
 "Merge consecutive identical lines. -c counts repeats.": "Combina líneas consecutivas idénticas. -c cuenta las repeticiones.",
 "Extract one field using a single separator.": "Extrae un campo con un único separador.",
 "Change simulated file modes.": "Cambia los permisos simulados de los archivos.",
 "Inspect mode and size.": "Consulta permisos y tamaño.",
 "Set a session variable.": "Define una variable de sesión.",
 "List session variables.": "Lista las variables de sesión.",
 "Show recent commands.": "Muestra los comandos recientes.",
 "Clear terminal output.": "Limpia la salida de la terminal.",
 "Show supported syntax. Use | for stdout, > or >> for files, && for success and ; for a sequence.": "Muestra la sintaxis disponible. Usa | para canalizar la salida, > o >> para archivos, && para continuar tras un éxito y punto y coma para ejecutar en secuencia.",
 "Open the concise lab reference.": "Abre la referencia breve del laboratorio.",
 "Inspect running services.": "Inspecciona los servicios activos.",
 "Show listening TCP ports.": "Muestra los puertos TCP en escucha.",
 "Manage mock services.": "Gestiona servicios simulados.",
 "Read a service journal.": "Lee el registro de un servicio.",
 "Check the practice API. Only local simulated requests are supported.": "Consulta la API de práctica. Solo se admiten solicitudes locales simuladas.",
 "Inspect the same mock services as containers.": "Inspecciona los servicios simulados como contenedores.",
 "Set the transport when empty. events publish N, events status, events trace, events drain N. Jobs wait until drained. Core NATS needs a live worker.": "Elige el transporte con la cola vacía. Prueba events publish N, events status, events trace y events drain N. Core NATS requiere un trabajador activo.",
 "Simulate five seconds of reads. Example: load 300 20 12 100": "Simula cinco segundos de lecturas. Prueba load 300 20 12 100."
})) dictionary.set(en,es)
function translate(s) {
  if(dictionary.has(s))return dictionary.get(s)
  // Match complete templates before splitting compound labels.
  let m
  if((m=s.match(/^(Read .*?) Use one integer per line\. Inputs satisfy 0 ≤ x ≤ 7 and ([01]) ≤ y ≤ 7\. Print one integer\.$/)))
    return translate(m[1])+' Usa un entero por línea. Las entradas cumplen 0 ≤ x ≤ 7 y '+m[2]+' ≤ y ≤ 7. Imprime un entero.'
  if(s.startsWith('Read n (0–12),'))return 'Lee n (0–12), '+(s.includes('target')?'luego el objetivo y ':'')+'después n pares de x e y.'
  if((m=s.match(/^Which (trade-off|use case|explanation|code excerpt|model contract) belongs with (.+) in this lesson\?$/)))
    return '¿Qué '+({'trade-off':'desventaja','use case':'caso de uso',explanation:'explicación','code excerpt':'fragmento de código','model contract':'regla del modelo'})[m[1]]+' corresponde a «'+translate(m[2])+'» en esta lección?'
  if((m=s.match(/^(.+)\. Compare (.+) and (.+)\.$/)))return translate(m[1]+'.')+' Compara '+translate(m[2])+' y '+translate(m[3])+'.'
  if((m=s.match(/^Compare with (.+)$/)))return 'Comparar con '+translate(m[1])
  if((m=s.match(/^The two results are (.+) and (.+?)\. (.*)$/)))return 'Los resultados son '+m[1]+' y '+m[2]+'. '+(m[3].startsWith('Add')?'Súmalos.':'Calcula la diferencia absoluta.')
  if((m=s.match(/^The (\d+) results in input order are (\[.*?\])\. (.*)$/)))return 'Resultados en orden de entrada ('+m[1]+') '+m[2]+'. '+m[3].replace('Add all values, including repeated ones.','Suma todos los valores, incluidos los repetidos.').replace('Take the largest value in this sequence.','Toma el mayor valor de la secuencia.').replace('The target is ','El objetivo es ').replace('Matching indices are ','Los índices coincidentes son ')
  if((m=s.match(/^(Read more|How it works) · (.*)$/)))return translate(m[1])+' · '+translate(m[2])
  if(s.includes(' · ')){
    const parts=s.split(' · ')
    for(let i=1;i<parts.length;i++){
      const tail=parts.slice(i).join(' · ')
      if(dictionary.has(tail))return translate(parts.slice(0,i).join(' · '))+' · '+dictionary.get(tail)
    }
  }
  if((m=s.match(/^(Resume|Continue|Review|Retry|Practice|Start coding) (#\d+)$/)))return translate(m[1])+' '+m[2]
  if((m=s.match(/^(#\d+|✓|◇|◆) (.+)$/)))return m[1]+' '+translate(m[2])
  if((m=s.match(/^(Revisit the concept\. |Revisit your decision\. )(.+)$/)))return (s.includes('your decision')?'Revisa tu decisión. ':'Repasa el concepto. ')+translate(m[2])
  if((m=s.match(/^(.+) Inputs are nonnegative integers and y is positive\. Replace -1 with your result\.$/)))return translate(m[1])+' Las entradas son enteros no negativos e y es positivo. Sustituye −1 por el resultado.'
  if((m=s.match(/^In main\(\), (.+) returns (.+)\.$/)))return 'En main(), '+m[1]+' devuelve '+m[2]+'.'
  if((m=s.match(/^(Creational|Structural|Behavioral) pattern$/)))return 'Patrón '+translate(m[1]).toLowerCase()
  if((m=s.match(/^(\w+) excerpt$/)))return 'Fragmento de '+m[1]
  if((m=s.match(/^(.+) · Folder$/)))return translate(m[1])+' · Carpeta'
  if((m=s.match(/^(.+) and §(.+)$/))&&s.startsWith('§'))return m[1]+' y §'+m[2]
  if(!s.includes('·')){
    const dynamic=s.replace(/^For x = 4 and y = 2, the rule returns (.+)\. For x = 0 and y = 3 it returns (.+)\.$/,'Con x = 4 e y = 2, la regla devuelve $1. Con x = 0 e y = 3 devuelve $2.')
      .replace('The third input is the prediction. Compare it with the computed value ','La tercera entrada es la predicción. Compárala con el valor calculado ')
      .replace(/^Design decision /,'Decisión de diseño ').replace(/^Ch\. /,'Cap. ').replace(/, Item /g,', apartado ').replace(/ and Ch\. /g,' y cap. ')
      .replace(/^(\d+) attempt$/,'$1 intento').replace(/^(\d+) due$/,'$1 pendientes').replace(/ code checks$/,' pruebas de código')
      .replace(/ distinct passes$/,' ejercicios distintos aprobados').replace(/ distinct pass$/,' ejercicio distinto aprobado')
      .replace(/ more for approval$/,' más para aprobar').replace(/ more for Sharper$/,' más para el dominio avanzado')
      .replace(/^Expected (.+), found (.+)$/,'Se esperaba $1 y se encontró $2').replace('Se esperaba an expression','Se esperaba una expresión').replace(/^Expected /,'Se esperaba ').replace(/^Got /,'Se obtuvo ').replace(/^Try again\. Input /,'Reintenta. Entrada ').replace(' should produce ',' debería producir ').replace('. Your result was ','. Obtuviste ').replace(/ tests passed\.$/,' pruebas superadas.')
      .replace(/(\d+)(st|nd|rd|th) ed\./g,'$1.ª ed.').replace(' per filename',' según el archivo').replace(' numbering',' (numeración)')
    if(dynamic!==s)return dynamic
  }

  const errors={'Unexpected character':'Carácter inesperado','Unsupported type':'Tipo no admitido','Duplicate function':'Función duplicada','Unknown variable':'Variable desconocida','Duplicate variable':'Variable duplicada','Unsupported function':'Función no admitida','Unsupported member':'Miembro no admitido','Cannot reassign val':'No puedes reasignar val','Index out of bounds:':'Índice fuera de los límites:'}
  for(const [prefix,value] of Object.entries(errors))if(s.startsWith(prefix+' '))return value+s.slice(prefix.length)

  if(s.endsWith(' combines both bytes.'))return s.replace(' combines both bytes.',' combina ambos bytes.')
  if((m=s.match(/^Slot (\d+) needs this behavior\. (.+)$/)))return 'La posición '+m[1]+' necesita este comportamiento. '+translate(m[2])
  if(s.endsWith(' This leaves a required operation unhandled.'))return translate(s.slice(0,s.lastIndexOf(' This leaves')))+' Queda una operación necesaria sin atender.'
  if((m=s.match(/^The database queue grows by about (.+?)\/s\. At this latency you need (\d+) slots/)))return 'La cola crece unas '+m[1]+' consultas por segundo. Con esta latencia se necesitan '+m[2]+' conexiones para mantener el ritmo. Comprueba el margen de la base de datos antes de aumentar la concurrencia. Reduce el tiempo de consulta o aumenta los aciertos de caché.'
  if((m=s.match(/^Compared with calling on every attempt, avoid (\d+) timeouts and skip (\d+) healthy/)))return 'Se evitan '+m[1]+' esperas agotadas y se omiten '+m[2]+' llamadas sanas. La pausa puede retrasar la recuperación. Usa el cortacircuitos junto con plazos acotados ante fallos repetidos.'
  if((m=s.match(/^The offline group missed (\d+) messages/)))return 'El grupo desconectado perdió '+m[1]+' mensajes. Usa una cola o un flujo persistente si los trabajadores deben recuperar el retraso.'
  if((m=s.match(/^Starting from “(.+?)”\./)))return 'Partimos de «'+translate(m[1])+'». Este experimento es independiente del diseño original.'
  if(!s.includes('·')){
    const lab=s.replace(/^Append a record to partition (\d+) at offset (\d+)\./,'Añade un registro a la partición $1 en la posición $2.')
      .replace(/^Worker (.) owns partition (\d+) in this group\./,'El trabajador $1 gestiona la partición $2 de este grupo.')
      .replace(/^Worker (.) pulls the next delivery\./,'El trabajador $1 solicita la siguiente entrega.')
      .replace(/^The stream stores a record with sequence /,'El flujo guarda un registro con la secuencia ')
      .replace(/^The next offset is (\d+)\. The log record stays available to other groups\./,'La siguiente posición es $1. El registro sigue disponible para otros grupos.')
      .replace(/^Request (\d+)$/,'Solicitud $1').replace(/^Drain batch (\d+)$/,'Procesar lote $1')
      .replace(/^Route (\d+) requests\/s$/,'Dirigir $1 solicitudes/s')
      .replace(/^Capacity is (.+)\/s\. Both branches receive work from the balancer\./,'Capacidad de $1/s. El equilibrador distribuye trabajo a ambas ramas.')
      .replace(/^(\d+) requests\/s reach the database, below its 250\/s limit\./,'Llegan $1 solicitudes/s a la base de datos, por debajo del límite de 250/s.')
      .replace(/^At the deadline, (\d+) of 300 receipts have been saved\./,'Al vencer el plazo se guardaron $1 de 300 recibos.')
      .replace(/^20 slots × 1000 ms divided by (.+) ms per query\./,'20 conexiones × 1000 ms divididos por $1 ms por consulta.')
      .replace(/^Outstanding work competes for (\d+) slots\. One slot handles (.+) queries\/s\./,'El trabajo pendiente compite por $1 conexiones. Cada una admite $2 consultas/s.')
      .replace(/^The pool and query time set a ceiling of /,'La cantidad de conexiones y el tiempo de consulta fijan un límite de ')
    if(lab!==s)return lab
  }


 if(/^\d+ of 12 modules approved$/.test(s)) return s.split(' ')[0]+' de 12 módulos aprobados'
 if(/^\d+\/50 to approve$/.test(s))return s.split(' ')[0]+' para aprobar'


  // Translate composite labels after the special templates above.
  const note = ' Highlighted lines show the current operation. Click a visited or upcoming line to jump to it. Timing is simulated. Playback at 1× advances one step per second.'
  if (s.endsWith(note)) return translate(s.slice(0,-note.length))+' La línea resaltada indica la operación actual. Haz clic en otra línea para saltar a ella. El tiempo es simulado. A velocidad 1× se muestra un paso por segundo.'
  if (s.includes('·')) return s.split('·').map(v=>v.replace(/^(\s*)(.*?)(\s*)$/,(_,l,m,r)=>l+translate(m)+r)).join('·')
  const numbered = s.match(/^([✓↻]?\s*\d+\. |(?:Kotlin|Rust|SQL|Java) +\/ +)(.+)$/)
  if (numbered) return numbered[1]+translate(numbered[2])
  if (s.startsWith('Review due · ')) return 'Repaso pendiente · '+translate(s.slice(13))
  if (s.startsWith('Next review on ')) return s.replace('Next review on ','Próximo repaso el ').replace('You have demonstrated this concept on a scheduled review.','Demostraste el dominio del concepto en un repaso programado.')
  return s
    .replace(/^(\d+) of (\d+) exercises$/,'$1 de $2 ejercicios')
    .replace(' is evaluated before println writes the result.', ' se evalúa antes de que println imprima el resultado.')
    .replace(/^Read item (\d+) in input order\.$/,'Lee el elemento $1 en orden de entrada.')
    .replace(/^Double (.+) and append it in order\.$/,'Duplica $1 y añádelo en orden.')
    .replace(/^Module (\d+)$/,'Módulo $1')
    .replace(/^(\d+) exercises$/,'$1 ejercicios')
    .replace(/^Review \((\d+)\)$/,'Repaso ($1)')
    .replace(/^(\d+) due now$/,'$1 pendientes')
    .replace(/^(\d+) attempts$/,'$1 intentos')
    .replace(/^(\d+) of (\d+) core readings$/,'$1 de $2 lecturas principales')
    .replace(/^(\d+) extensions$/,'$1 ampliaciones')
    .replace(/^(\d+) books matched. Open a matched PDF from its reading card.$/,'Libros identificados: $1. Abre el PDF desde su ficha.')
    .replace(/^Read index (\d+)$/,'Lectura del índice $1')
    .replace(/^Step (\d+)/,'Paso $1').replace(/^Column (\d+)$/,'Columna $1').replace(/^Line (\d+)/,'Línea $1')
    .replace(/ ticks /,' ciclos ').replace(/ \(simulated\)$/,' (simulado)')
    .replace(/^Mission (\d+)$/,'Misión $1').replace(/^Slot (\d+)/,'Posición $1').replace(/, empty$/,', vacía')
    .replace(/^Hint (\d+)/,'Pista $1').replace(/ placed$/,' colocados').replace(/ cleared$/,' superadas')
    .replace(/ mastered$/,' dominadas').replace(/^Recall on /,'Repaso el ')
    .replace(/ commands$/,' comandos').replace(/ complete$/,' completadas')
    .replace(/^Review due now$/,'Repaso pendiente').replace(/^Review (\w+ \d+)/,'Repaso $1')
    .replace(/ unassisted passes$/,' aprobaciones sin ayuda')
    .replace(/^(Exit|exit) (\d+)/,'Código de salida $2').replace(/^(\d+) rows/,'$1 filas').replace(/^1 row/,'1 fila')
    .replace(/^● (\w+) up$/,'● $1 activo').replace(/^● (\w+) down$/,'● $1 detenido')
    .replace(/^(\d+) pending$/,'$1 pendientes').replace(/^(\d+) saved$/,'$1 guardados').replace(/^(\d+) missed$/,'$1 perdidos')
    .replace(/ deliveries$/,' entregas').replace(/ writes$/,' escrituras').replace(/ copies$/,' copias').replace(/ partitions$/,' particiones')
    .replace(/^(.+) assumptions$/,'Supuestos de $1').replace(/^Finish second (\d+)$/,'Fin del segundo $1')
    .replace(/^Relay publishes /,'El publicador envía ').replace(/^Publish /,'Publicar ').replace(/^Audit observes /,'Auditoría observa ').replace(/^Worker (.) receives /,'El procesador $1 recibe ')
    .replace(/^Integer division rounds down. Inspect index (\d+).$/,'La división entera redondea hacia abajo. Examina el índice $1.')
    .replace(/^Index (\d+) holds the first value at least (.+)\.$/,'El índice $1 contiene el primer valor mayor o igual a $2.')
    .replace(' is true. Everything to its left is also too small.',' es verdadero. Todo a la izquierda también es demasiado pequeño.')
    .replace(' is false. This could be the first qualifying value. Check earlier positions.',' es falso. Podría ser la primera coincidencia. Revisa las posiciones anteriores.')
}
const accounts = new Map(Object.entries({
 "Invitado · Progreso local": "Guest · Progress stays in this browser",
 "Invitado · Cuenta fuera del grupo": "Guest · This account is outside the study group",
 "Entrar con ChatGPT": "Sign in with ChatGPT",
 "Cambiar cuenta": "Switch account",
 "✓ Guardado en tu cuenta": "✓ Saved to account",
 "Otra sesión guardó cambios. Tu copia está en pausa.": "Another session saved changes. Your copy is paused.",
 "Descargar mi copia": "Download my copy",
 "Cargar versión guardada": "Load account version",
 "¿Descartar los cambios locales sin sincronizar?": "Discard the unsynced copy in this browser?",
 "Sin guardar · Revisa la conexión o el tamaño": "Unsaved · Check connection or draft size",
 "Guardando…": "Saving…",
 "Cerrar sesión": "Sign out",
 "¿Es tuyo el progreso local? Importa solo tu trabajo.": "Is the work saved on this browser yours? Import only your own work.",
 "Importar mi progreso": "Import my progress",
 "Empezar desde cero": "Start fresh",
 "Guardar": "Save now",
 "Primeros pasos": "First steps",
 "¿Salir con cambios pendientes?": "Leave with changes still pending?",
 "No se pudo cargar tu espacio.": "Could not load your workspace.",
 "Reintentar": "Retry"
}))
return {translate,accountSource:text=>accounts.get(text)??text,register:(en,es)=>dictionary.set(en,es)}
})()
