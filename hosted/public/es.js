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
Architecture lab|Laboratorio de arquitectura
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
add(`Live IDE|IDE interactivo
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
2,000 Kotlin exercises. Combine a calculation, a filter and a report. Each exercise has separate code, tests and review dates.|2.000 ejercicios de Kotlin. Combina un cálculo, un filtro y un informe. Cada ejercicio tiene su propio código, pruebas y fechas de repaso.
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
Use any of the 1,200 module exercises or 2,000 drills. Basic counts as Easy, Intermediate as Medium, and Advanced or Expert as Hard. The 34 core lessons are unranked practice.|Usa cualquiera de los 1.200 ejercicios de módulo o los 2.000 de práctica. Básico cuenta como fácil, intermedio como medio y avanzado o experto como difícil. Las 34 lecciones principales no cuentan para la liga.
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
function translate(s) {
 if(/^\d+ of 12 modules approved$/.test(s)) return s.split(' ')[0]+' de 12 módulos aprobados'
 if(/^\d+\/50 to approve$/.test(s))return s.split(' ')[0]+' para aprobar'
 if(s.startsWith('Read more · '))return 'Leer más · '+s.slice(12)
 if(s.startsWith('How it works · '))return 'Cómo funciona · '+s.slice(15)
  if (dictionary.has(s)) return dictionary.get(s)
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
    .replace(/^Step (\d+)/,'Paso $1').replace(/^Line (\d+)/,'Línea $1')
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
return {translate,register:(en,es)=>dictionary.set(en,es)}
})()
