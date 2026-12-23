# HTTP Versions
HTTP/1.1 sends one exchange at a time per connection. HTTP/2 mixes many on one. HTTP/3 does it over QUIC, which runs on UDP. | HTTP/1.1 envía un intercambio cada vez por conexión. HTTP/2 mezcla muchos en una. HTTP/3 lo hace sobre QUIC, que usa UDP.
Your code barely changes: methods, headers and codes are the same. Usually the proxy in front speaks the new ones. | Tu código casi no cambia: métodos, cabeceras y códigos son los mismos. Suele ser el proxy quien habla las nuevas.
>sh
curl -sI --http2 https://example.com | head -1
<
! Keeping tricks from HTTP/1.1, such as joining all files into one, without measuring again. | Conservar trucos de HTTP/1.1, como unir todos los archivos, sin volver a medir.
? One lost packet stops every exchange of an HTTP/2 connection. Why not in HTTP/3? | Un paquete perdido frena todos los intercambios de HTTP/2. ¿Por qué no en HTTP/3?
+ QUIC orders each stream separately | QUIC ordena cada flujo por separado
- UDP never loses packets | UDP nunca pierde paquetes
- It sends everything twice | Lo envía todo dos veces
= TCP delivers one single line of bytes, so all wait. | TCP entrega una sola fila de bytes, así que todos esperan.

# HTTP Methods
The verb of the request. GET reads, POST creates or acts, PUT replaces, PATCH changes a part, DELETE removes. | El verbo de la petición. GET lee, POST crea o actúa, PUT reemplaza, PATCH cambia una parte, DELETE borra.
Safe ones change nothing. Idempotent ones can be repeated with the same final result: GET, PUT and DELETE, but not POST. | Los seguros no cambian nada. Los idempotentes se repiten con el mismo resultado final: GET, PUT y DELETE, pero no POST.
>txt
GET    /orders/7      read
POST   /orders        create, twice means two orders
PUT    /orders/7      replace, twice means the same order
DELETE /orders/7      remove, twice still means removed
<
! Deleting with a GET link. A browser that preloads pages will delete for you. | Borrar con un enlace GET. Un navegador que precarga páginas borrará por ti.
? The network failed and you do not know if it arrived. Which one can you repeat without risk? | Falló la red y no sabes si llegó. ¿Cuál puedes repetir sin riesgo?
+ PUT
- POST
- None | Ninguno
= The final state is the same after one or ten. | El estado final es el mismo tras uno o diez.

# HTTP Status Codes
Three digits that summarise the answer. 2xx worked, 3xx look elsewhere, 4xx you made a mistake, 5xx the server did. | Tres dígitos que resumen la respuesta. 2xx funcionó, 3xx mira en otro sitio, 4xx te equivocaste tú, 5xx el servidor.
Clients decide with them: retry a 503, never a 400. Alerts also count them. | Los clientes deciden con ellos: reintentar un 503, nunca un 400. Las alertas también los cuentan.
>txt
201 created            400 the request is wrong     500 our bug
204 done, no body      401 who are you?             502 the server behind failed
304 use your copy      403 I know you, and no       503 busy, come back later
                       404 not here    409 conflict    429 too many
<
! Answering 200 with {"error": …}. Monitoring sees a healthy system. | Responder 200 con {"error": …}. La monitorización ve un sistema sano.
? The user is logged in but may not see this invoice. Which code? | El usuario ha iniciado sesión pero no puede ver esta factura. ¿Qué código?
+ 403
- 401
- 500
= 401 asks who you are. Here we already know. | 401 pregunta quién eres. Aquí ya lo sabemos.

# HTTP Headers
Lines of name and value that travel with the message: format, language, cache, credentials, size. | Líneas de nombre y valor que viajan con el mensaje: formato, idioma, caché, credenciales, tamaño.
They carry facts about the message, while the body carries the content. | Llevan datos sobre el mensaje; el cuerpo lleva el contenido.
>txt
Content-Type: application/json      what I am sending
Accept: application/json            what I want back
Authorization: Bearer eyJ…          who I am
Cache-Control: max-age=60           how long you may keep it
X-Request-Id: 8f2c…                 so we can find it in the logs
<
! Writing the Authorization header to the logs. The logs now hold passwords. | Escribir la cabecera Authorization en los registros. Ahora guardan contraseñas.
? Are header names case sensitive? | ¿Importan las mayúsculas en los nombres de cabecera?
+ No
- Yes | Sí
- Only in POST | Solo en POST
= content-type and Content-Type are the same header. | content-type y Content-Type son la misma cabecera.

# URL, Query and Path Parameters
The path says which thing: /orders/7. The query says how you want it: ?status=paid&page=2. | La ruta dice qué cosa: /orders/7. La consulta dice cómo la quieres: ?status=paid&page=2.
Values must be encoded, because spaces, & and accents have special meaning. | Los valores se codifican, porque espacios, & y tildes tienen significado especial.
>kt
import java.net.URLEncoder
println("/search?q=" + URLEncoder.encode("café & té", Charsets.UTF_8)) // /search?q=caf%C3%A9+%26+t%C3%A9
<
! Putting tokens or personal data in the URL. It stays in histories and server logs. | Poner tokens o datos personales en la URL. Queda en historiales y registros.
? Where does an optional filter go? | ¿Dónde va un filtro opcional?
+ In the query | En la consulta
- In the path | En la ruta
- In the domain | En el dominio
= Without it, the address still names the same collection. | Sin él, la dirección sigue nombrando la misma colección.

# Cookies
A small text the server asks the browser to keep and send back with every request to that site. | Un texto pequeño que el servidor pide al navegador guardar y devolver en cada petición a ese sitio.
It keeps sessions alive. Mark it HttpOnly, Secure and SameSite. | Mantiene vivas las sesiones. Márcala como HttpOnly, Secure y SameSite.
>txt
Set-Cookie: session=a81f…; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600
<
! Storing the role in it, such as admin=false. The user can edit it. | Guardar el rol en ella, como admin=false. El usuario puede editarla.
? What does HttpOnly prevent? | ¿Qué evita HttpOnly?
+ JavaScript reading the cookie | Que JavaScript lea la cookie
- Sending it to the server | Enviarla al servidor
- Using HTTPS | Usar HTTPS
= A stolen script then cannot take the session. | Así un script malicioso no se lleva la sesión.

# Content Negotiation
The client says what it understands (Accept, Accept-Language, Accept-Encoding) and the server picks the best version. | El cliente dice qué entiende (Accept, Accept-Language, Accept-Encoding) y el servidor elige la mejor versión.
One address can give JSON or CSV, Spanish or English. Add Vary so caches keep them apart. | Una dirección puede dar JSON o CSV, español o inglés. Añade Vary para que las cachés los separen.
>txt
GET /report/2026          Accept: text/csv     Accept-Language: es
200 OK                    Content-Type: text/csv     Content-Language: es
                          Vary: Accept, Accept-Language
<
! Forgetting Vary. The cache gives the Spanish page to everybody. | Olvidar Vary. La caché da la página en español a todos.
? The client only accepts XML and you do not have it. Which code fits? | El cliente solo acepta XML y no lo tienes. ¿Qué código encaja?
+ 406
- 404
- 500
= The thing exists, but not in an acceptable form. | La cosa existe, pero no en una forma aceptable.

# Different API Styles
REST works with resources, GraphQL lets the client choose fields, gRPC calls functions in binary, SOAP sends formal XML, events announce facts. | REST trabaja con recursos, GraphQL deja elegir campos, gRPC llama funciones en binario, SOAP envía XML formal y los eventos anuncian hechos.
Public API: REST. Many different screens: GraphQL. Between your own services: gRPC or events. | API pública: REST. Muchas pantallas distintas: GraphQL. Entre tus servicios: gRPC o eventos.
! Mixing three styles in a small product. Each needs its own tools and knowledge. | Mezclar tres estilos en un producto pequeño. Cada uno pide herramientas y conocimientos.
? Outside developers will use your API from any language. Where do you begin? | Desarrolladores externos usarán tu API desde cualquier lenguaje. ¿Por dónde empiezas?
+ REST with JSON | REST con JSON
- gRPC only | Solo gRPC
- Direct access to the database | Acceso directo a la base
= Everybody already has the tools. | Todos tienen ya las herramientas.

# REST Principles
Client and server apart, no memory between requests, cacheable answers, one uniform interface, layers in between. | Cliente y servidor separados, sin memoria entre peticiones, respuestas cacheables, interfaz uniforme y capas intermedias.
Because no request depends on the previous one, any server can answer it. | Como ninguna petición depende de la anterior, cualquier servidor puede responder.
! Saying “REST” for any JSON over HTTP. POST /doEverything is remote calls. | Llamar «REST» a cualquier JSON por HTTP. POST /doEverything son llamadas remotas.
? What does “stateless” mean? | ¿Qué significa «sin estado»?
+ Each request carries all that is needed | Cada petición lleva todo lo necesario
- The server has no database | El servidor no tiene base de datos
- Nothing changes | Nada cambia
= The state of the conversation is not kept in the server. | El estado de la conversación no se guarda en el servidor.

# Resource Modeling
Deciding which things your API names. They come from what clients do, not from your tables. | Decidir qué cosas nombra tu API. Salen de lo que hacen los clientes, no de tus tablas.
Actions can become things: “refund a payment” is creating a refund. | Las acciones pueden ser cosas: «devolver un pago» es crear una devolución.
>txt
instead of  POST /payments/7/doRefund
better      POST /payments/7/refunds   {"cents": 500}
            GET  /payments/7/refunds
<
! One endpoint per table. Clients need six calls to draw one screen. | Un endpoint por tabla. Los clientes necesitan seis llamadas para una pantalla.
? What do you gain by treating the refund as a resource? | ¿Qué ganas al tratar la devolución como recurso?
+ You can list it, read it and follow its state | Puedes listarla, leerla y seguir su estado
- It is faster | Es más rápido
- It needs no permissions | No necesita permisos
= A verb happens and disappears; a thing remains. | Un verbo ocurre y desaparece; una cosa queda.

# URI Design and Naming
Plural nouns, lower case, hyphens, and one style everywhere: /delivery-routes/7/stops. | Sustantivos en plural, minúsculas, guiones y un solo estilo: /delivery-routes/7/stops.
Same care for fields: createdAt always, never created_at in one place and dateCreated in another. | Igual cuidado con los campos: createdAt siempre, nunca created_at en un sitio y dateCreated en otro.
>txt
good   GET /customers/7/orders?status=paid
bad    GET /getAllCustomerOrders?id=7
bad    GET /customers/7/orders/9/lines/3/product/category
<
! Going more than two levels deep. Use /orders/9 directly. | Bajar más de dos niveles. Usa /orders/9 directamente.
? Why is there no verb in /orders/7? | ¿Por qué no hay verbo en /orders/7?
+ The HTTP method already is the verb | El método HTTP ya es el verbo
- Verbs are longer | Los verbos son más largos
- Servers do not accept them | Los servidores no los aceptan
= One noun works with GET, PUT and DELETE. | Un sustantivo sirve con GET, PUT y DELETE.

# CRUD Operations
Create, read, update and delete: the four basic actions on stored data. | Crear, leer, actualizar y borrar: las cuatro acciones básicas sobre datos guardados.
In REST they are POST, GET, PUT or PATCH, and DELETE. In SQL: INSERT, SELECT, UPDATE and DELETE. | En REST son POST, GET, PUT o PATCH y DELETE. En SQL: INSERT, SELECT, UPDATE y DELETE.
>txt
POST   /books      201 + Location: /books/9
GET    /books/9    200
PATCH  /books/9    200   {"stock": 4}
DELETE /books/9    204
<
! Exposing all four for everything. An invoice is cancelled, not deleted. | Exponer las cuatro para todo. Una factura se anula, no se borra.
? You want to change only the stock of a book. Which method? | Quieres cambiar solo las existencias de un libro. ¿Qué método?
+ PATCH
- PUT
- POST
= PUT replaces the whole and would erase what you did not send. | PUT reemplaza todo y borraría lo que no enviaste.

# Filtering, Sorting and Search
Parameters that narrow a collection: ?status=paid&sort=-createdAt&q=lamp. | Parámetros que reducen una colección: ?status=paid&sort=-createdAt&q=lamp.
Accept only a known list of fields, each with an index, and always set a maximum size. | Acepta solo una lista conocida de campos, cada uno con índice, y pon siempre un tamaño máximo.
>kt
val allowed = mapOf("createdAt" to "created_at", "total" to "total_cents")
fun order(sort: String): String { val field = allowed[sort.removePrefix("-")] ?: error("unknown sort"); return field + if (sort.startsWith("-")) " DESC" else " ASC" }
println(order("-createdAt")) // created_at DESC
<
! Pasting the sort parameter into SQL. That is an injection. | Pegar el parámetro de orden en el SQL. Eso es una inyección.
? The client asks for an unknown filter. What is most helpful? | El cliente pide un filtro desconocido. ¿Qué ayuda más?
+ 400 naming the filter | 400 que nombre el filtro
- Ignore it in silence | Ignorarlo en silencio
- 500
= If you ignore it, they will trust results that are not filtered. | Si lo ignoras, confiarán en resultados sin filtrar.

# API Error Handling
Every failure has the right code, a stable identifier, and a message that says how to fix it. | Cada fallo tiene el código correcto, un identificador estable y un mensaje que dice cómo arreglarlo.
Programs read the identifier, people read the message, and support reads the request id. | Los programas leen el identificador, las personas el mensaje y soporte el id de la petición.
>txt
HTTP/1.1 409 Conflict
{"code": "seat_taken", "message": "Seat A7 was sold. Choose another.", "requestId": "8f2c"}
<
! Returning the stack trace. It shows tables, versions and paths to an attacker. | Devolver la traza. Muestra tablas, versiones y rutas a un atacante.
? What should a client program check? | ¿Qué debería comprobar un programa cliente?
+ The code field | El campo code
- The text of the message | El texto del mensaje
- The size of the answer | El tamaño de la respuesta
= Texts are translated and improved; the identifier stays. | Los textos se traducen y mejoran; el identificador queda.

# Problem Details (RFC 7807)
A standard shape for errors: type, title, status, detail and instance, sent as application/problem+json. | Una forma estándar para errores: type, title, status, detail e instance, enviada como application/problem+json.
RFC 9457 replaced it and keeps the same format. Spring can produce it for you. | La RFC 9457 la reemplazó y mantiene el formato. Spring puede generarla por ti.
>txt
Content-Type: application/problem+json
{"type": "https://shop.example/errors/no-credit", "title": "Not enough credit",
 "status": 403, "detail": "The balance is 30 and the cost is 50.", "instance": "/orders/7"}
<
! Inventing a different error shape in each service. | Inventar una forma de error distinta en cada servicio.
? Which field tells apart two kinds of error with the same status? | ¿Qué campo distingue dos errores con el mismo status?
+ type
- instance
- status
= It is a stable address that names the kind of problem. | Es una dirección estable que nombra el tipo de problema.

# Versioning Strategies
Ways to change without breaking: in the path (/v2), in a header, or by adding fields and never removing. | Formas de cambiar sin romper: en la ruta (/v2), en una cabecera o añadiendo campos sin quitar ninguno.
Adding an optional field is safe. Renaming, removing or changing a type is a new version. | Añadir un campo opcional es seguro. Renombrar, quitar o cambiar un tipo es otra versión.
! Keeping five versions alive. Announce an end date and measure who still uses each one. | Mantener cinco versiones vivas. Anuncia una fecha final y mide quién usa cada una.
? Which change does not break clients? | ¿Qué cambio no rompe a los clientes?
+ A new optional field in the answer | Un campo opcional nuevo en la respuesta
- total becomes a text | total pasa a ser texto
- Removing a field nobody mentioned | Quitar un campo que nadie mencionó
= Clients should ignore what they do not know. | Los clientes deberían ignorar lo que no conocen.

# HATEOAS
The answer includes links to what can be done next, so clients follow links instead of building addresses. | La respuesta incluye enlaces a lo que se puede hacer después; el cliente los sigue en vez de construir direcciones.
Few APIs use all of it. Links for the next page or for “cancel” are the useful part. | Pocas API lo usan entero. Lo útil son los enlaces a la página siguiente o a «anular».
>txt
{"id": 7, "status": "open",
 "links": {"self": "/orders/7", "pay": "/orders/7/payments", "cancel": "/orders/7/cancellation"}}
<
! Adding links nobody reads while clients keep writing fixed addresses. | Añadir enlaces que nadie lee mientras los clientes escriben direcciones fijas.
? An order was already sent. What should happen to the cancel link? | El pedido ya se envió. ¿Qué debería pasar con el enlace de anular?
+ It disappears | Desaparece
- It stays the same | Sigue igual
- It returns 200 | Devuelve 200
= The links tell what is possible now. | Los enlaces dicen qué es posible ahora.

# Rate Limiting
A maximum number of requests per client and time. Beyond it the API answers 429 and says when to return. | Un máximo de peticiones por cliente y tiempo. Al pasarlo, la API responde 429 y dice cuándo volver.
It protects everybody from one abusive or broken client. The token bucket allows short bursts. | Protege a todos de un cliente abusivo o roto. El cubo de fichas permite ráfagas cortas.
>kt
class Bucket(val size: Int, val perSecond: Int) { var tokens = size; var last = 0
  fun allow(now: Int): Boolean { tokens = minOf(size, tokens + (now - last) * perSecond); last = now; return (tokens > 0).also { if (it) tokens-- } } }
val b = Bucket(2, 1)
println(List(3) { b.allow(0) }) // [true, true, false]
println(b.allow(1)) // true
<
! Counting in the memory of each server. With ten servers the limit is ten times higher. | Contar en la memoria de cada servidor. Con diez servidores el límite es diez veces mayor.
? Which header tells the client when to try again? | ¿Qué cabecera dice al cliente cuándo reintentar?
+ Retry-After
- Accept
- Location
= Good clients wait exactly that long. | Los buenos clientes esperan justo ese tiempo.

# Synchronous vs Asynchronous APIs
Synchronous: the client waits for the result. Asynchronous: it receives “accepted” and learns the result later. | Síncrona: el cliente espera el resultado. Asíncrona: recibe «aceptado» y conoce el resultado después.
Use the second when the work takes longer than a person or a proxy will wait. | Usa la segunda cuando el trabajo tarda más de lo que espera una persona o un proxy.
>txt
POST /reports          202 Accepted   Location: /reports/7
GET  /reports/7        200 {"status": "running"}
GET  /reports/7        200 {"status": "done", "file": "/files/7.pdf"}
<
! Answering 202 and offering no way to know how it ended. | Responder 202 sin ofrecer forma de saber cómo acabó.
? What does 202 promise? | ¿Qué promete 202?
+ The request was accepted, not finished | Se aceptó la petición, no se terminó
- The work is done | El trabajo está hecho
- It will never fail | Nunca fallará
= It may still fail, so the state must be readable. | Aún puede fallar, así que el estado debe poder leerse.

# Webhooks vs Polling
Polling: you ask again and again if there is news. Webhook: the other system calls you when there is. | Sondeo: preguntas una y otra vez si hay novedades. Webhook: el otro sistema te llama cuando las hay.
Webhooks are quick and light, but you must check the signature, answer fast and accept repeats. | Los webhooks son rápidos y ligeros, pero hay que verificar la firma, responder pronto y aceptar repetidos.
>txt
POST /webhooks/payments
X-Signature: sha256=…      check it before believing anything
{"id": "evt_91", …}        seen before? answer 200 and stop
<
! Trusting any call that reaches the webhook address. Anybody can send one. | Creer cualquier llamada que llegue a la dirección del webhook. Cualquiera puede enviarla.
? Your server was down for an hour. How do you recover the lost notices? | Tu servidor estuvo caído una hora. ¿Cómo recuperas los avisos perdidos?
+ Ask the API for what changed | Preguntar a la API qué cambió
- Nothing can be done | No se puede hacer nada
- Wait for the user to complain | Esperar a que el usuario se queje
= A slow poll beside the webhook closes the gap. | Un sondeo lento junto al webhook cierra el hueco.

# Batch Processing in APIs
Many operations in one request, or one job that works through a large list. | Muchas operaciones en una petición, o un trabajo que recorre una lista grande.
It saves trips. Decide what happens if one of a hundred fails, and report each result. | Ahorra viajes. Decide qué pasa si falla una de cien e informa de cada resultado.
>txt
POST /products/batch   207 Multi-Status
[{"id": 1, "status": 200}, {"id": 2, "status": 404}, {"id": 3, "status": 200}]
<
! No size limit. One client sends 500,000 items and blocks the rest. | Sin límite de tamaño. Un cliente envía 500.000 elementos y bloquea al resto.
? Item 37 of 100 fails. What does a good API say? | Falla el elemento 37 de 100. ¿Qué dice una buena API?
+ The result of each item | El resultado de cada elemento
- Only “error” | Solo «error»
- Nothing | Nada
= The client can then repeat just that one. | Así el cliente repite solo ese.

# Streaming Responses
Sending the answer in pieces as they are ready, instead of building it all first. | Enviar la respuesta en trozos según están listos, en vez de construirla entera antes.
Large exports use little memory, and the words of an AI model appear at once. | Las exportaciones grandes usan poca memoria y las palabras de un modelo de IA aparecen al momento.
! An error halfway. The 200 was already sent, so the stream must say it failed. | Un error a mitad. El 200 ya se envió, así que el flujo debe decir que falló.
? You export a million rows. What stays in memory? | Exportas un millón de filas. ¿Qué queda en memoria?
+ The current piece | El trozo actual
- All the rows | Todas las filas
- Two copies | Dos copias
= Each piece is sent and forgotten. | Cada trozo se envía y se olvida.

# API Integration Patterns
Ways to connect systems: direct call, queue, event, shared file, gateway or webhook. | Formas de conectar sistemas: llamada directa, cola, evento, archivo compartido, puerta de enlace o webhook.
Ask three things: does somebody wait, may the other be down, and how many need to know? | Pregunta tres cosas: ¿alguien espera?, ¿puede estar caído el otro?, ¿cuántos deben saberlo?
! A chain of five direct calls. Its availability is the product of all five. | Una cadena de cinco llamadas directas. Su disponibilidad es el producto de las cinco.
? Five systems need to know that an order was paid. What fits? | Cinco sistemas deben saber que se pagó un pedido. ¿Qué encaja?
+ Publish one event | Publicar un evento
- Five calls in a row | Cinco llamadas seguidas
- Sending an email to the teams | Enviar un correo a los equipos
= The one who pays does not need to know who listens. | Quien cobra no necesita saber quién escucha.

# API Gateways
One entrance in front of many services. It routes, checks tokens, limits traffic and records requests. | Una entrada delante de muchos servicios. Dirige, comprueba tokens, limita tráfico y registra peticiones.
Shared tasks are done once. Each service still checks its own permissions. | Las tareas comunes se hacen una vez. Cada servicio sigue comprobando sus permisos.
>txt
client -> gateway -> /orders  -> orders service
             |-----> /users   -> users service
          token, limits, logs
<
! Putting business rules in it. It becomes the monolith everybody waits for. | Poner reglas de negocio en ella. Se convierte en el monolito que todos esperan.
? What is its largest risk? | ¿Cuál es su mayor riesgo?
+ If it falls, everything falls | Si cae, cae todo
- It hides the colours | Oculta los colores
- It cannot use HTTPS | No puede usar HTTPS
= Run several copies. | Ejecuta varias copias.

# API Performance
Measure latency by percentiles, requests per second, error rate and saturation. | Mide la latencia por percentiles, las peticiones por segundo, la tasa de errores y la saturación.
The average hides pain. p95 = 2 s means one request in twenty takes two seconds or more. | La media esconde el dolor. p95 = 2 s significa que una de cada veinte tarda dos segundos o más.
>kt
val ms = List(95) { 50 } + List(5) { 3000 }
println(ms.average()) // 197.5
println(ms.sorted()[98]) // 3000
<
! Testing from the same machine as the server. The network is missing. | Probar desde la misma máquina que el servidor. Falta la red.
? The average is 200 ms and users complain. What do you look at? | La media es 200 ms y los usuarios se quejan. ¿Qué miras?
+ p95 and p99 | p95 y p99
- The minimum | El mínimo
- The number of files | El número de archivos
= The slow ones are hidden inside the average. | Los lentos se esconden en la media.

# API Documentation Tools
Programs that turn an OpenAPI file into pages people can read and try: Swagger UI, Redoc, Stoplight, ReadMe. | Programas que convierten un archivo OpenAPI en páginas para leer y probar: Swagger UI, Redoc, Stoplight, ReadMe.
Good pages show a first call in five minutes, real examples and every error. | Las buenas páginas muestran una primera llamada en cinco minutos, ejemplos reales y cada error.
! Writing it by hand far from the code. In a month it lies. | Escribirla a mano lejos del código. En un mes miente.
? How do you keep it true? | ¿Cómo la mantienes cierta?
+ Generate it from the contract and check it in CI | Generarla desde el contrato y comprobarla en CI
- Review it once a year | Revisarla una vez al año
- Make it longer | Hacerla más larga
= The build fails when the two disagree. | La construcción falla cuando no coinciden.

# Postman
An application to send requests, save them in collections, use variables and check answers. | Una aplicación para enviar peticiones, guardarlas en colecciones, usar variables y comprobar respuestas.
Good for exploring and sharing. The checks that protect a release belong in the repository. | Buena para explorar y compartir. Las comprobaciones que protegen una entrega van en el repositorio.
>js
pm.test("the order is created", () => {
  pm.response.to.have.status(201);
  pm.expect(pm.response.json().id).to.be.a("number");
});
<
! Saving real tokens in a shared collection. | Guardar tokens reales en una colección compartida.
? Where do you put the server address so one collection works in test and production? | ¿Dónde pones la dirección para que una colección sirva en pruebas y producción?
+ In an environment variable | En una variable de entorno
- In each request | En cada petición
- In the name | En el nombre
= Changing environment changes them all. | Al cambiar de entorno cambian todas.

# API Lifecycle Management
Design, build, publish, watch, change and retire. An API is a product with an end as well as a beginning. | Diseñar, construir, publicar, observar, cambiar y retirar. Una API es un producto con final, no solo comienzo.
Know who uses each endpoint. Without it you can never remove anything. | Conoce quién usa cada endpoint. Sin eso nunca podrás quitar nada.
>txt
Deprecation: @1798761600
Sunset: Thu, 01 Jul 2027 00:00:00 GMT
Link: <https://shop.example/docs/v2>; rel="successor-version"
<
! Turning off an old version by surprise. | Apagar una versión vieja por sorpresa.
? What comes before announcing the end of a version? | ¿Qué va antes de anunciar el fin de una versión?
+ Offer the replacement and measure use | Ofrecer el reemplazo y medir el uso
- Delete the code | Borrar el código
- Double the price | Duplicar el precio
= People need somewhere to go and time to do it. | La gente necesita a dónde ir y tiempo para hacerlo.

# API Testing
Checking an API from outside: codes, bodies, permissions, limits and errors. | Comprobar una API desde fuera: códigos, cuerpos, permisos, límites y errores.
Test what a client sees. The inside can then change without touching the tests. | Prueba lo que ve un cliente. Así el interior puede cambiar sin tocar las pruebas.
>txt
valid order            201 and Location
missing field          400 naming the field
another user's order   404 or 403, never the data
same key twice         one single order
<
! Testing only that a correct request works. Failures live in the other cases. | Probar solo que funciona una petición correcta. Los fallos viven en los otros casos.
? Which test finds the most dangerous mistake? | ¿Qué prueba halla el error más peligroso?
+ Asking for the data of another user | Pedir datos de otro usuario
- Checking the colour of the logo | Revisar el color del logo
- Counting the headers | Contar las cabeceras
= Missing ownership checks are the most common serious API flaw. | No comprobar el dueño es el fallo grave más común en las API.

# Mocking APIs
A fake server that gives prepared answers, for work and tests when the real one is absent, slow or costs money. | Un servidor falso con respuestas preparadas, para trabajar y probar cuando el real falta, tarda o cuesta dinero.
It lets you cause what is hard to cause: a timeout, a 500, a strange body. | Permite provocar lo difícil: un tiempo agotado, un 500, un cuerpo raro.
>kt
import com.sun.net.httpserver.HttpServer
import java.net.URI
val fake = HttpServer.create(java.net.InetSocketAddress("127.0.0.1", 0), 0)
fake.createContext("/rate") { it.sendResponseHeaders(503, -1); it.close() }; fake.start()
val c = URI("http://127.0.0.1:${fake.address.port}/rate").toURL().openConnection() as java.net.HttpURLConnection
println(c.responseCode) // 503
fake.stop(0)
<
! A fake that never changes while the real one does. Your tests pass and production fails. | Un falso que no cambia mientras el real sí. Las pruebas pasan y producción falla.
? What keeps the fake honest? | ¿Qué mantiene fiel al falso?
+ A contract test against the real one | Una prueba de contrato contra el real
- More fakes | Más falsos
- A comment | Un comentario
= It fails when the two stop agreeing. | Falla cuando dejan de coincidir.

# Contract Testing
The client writes down what it needs from the API. The provider checks in its own build that it still gives it. | El cliente escribe qué necesita de la API. El proveedor comprueba en su construcción que aún lo da.
Two teams can release apart without starting both systems. Pact is a well-known tool. | Dos equipos publican por separado sin arrancar ambos sistemas. Pact es una herramienta conocida.
>txt
web app needs:  GET /orders/7 -> 200 {id: number, status: text}
orders build:   runs that request against itself
                removes "status"?  the build fails before the release
<
! Writing in the contract fields the client does not use. The provider can no longer move. | Poner en el contrato campos que el cliente no usa. El proveedor ya no puede moverse.
? Who finds out first that a change breaks a client? | ¿Quién se entera primero de que un cambio rompe a un cliente?
+ The provider, before releasing | El proveedor, antes de publicar
- The user | El usuario
- Nobody | Nadie
= That is the whole purpose. | Ese es todo el propósito.

# API Security
Check who calls, whether this object is theirs, what they send, and how much they ask. Then log it. | Comprueba quién llama, si ese objeto es suyo, qué envía y cuánto pide. Y regístralo.
The most common flaw is simple: change the number in the address and see somebody else’s data. | El fallo más común es simple: cambiar el número de la dirección y ver datos ajenos.
>sql
SELECT * FROM invoice WHERE id = 71 AND owner_id = 5;   -- owner_id comes from the session
<
! Hiding a button and believing the action is protected. | Ocultar un botón y creer que la acción está protegida.
? /invoices/71 is not mine and the API shows it. What is missing? | /invoices/71 no es mía y la API la muestra. ¿Qué falta?
+ A check of the owner of the object | Comprobar el dueño del objeto
- A longer password | Una contraseña más larga
- HTTPS
= I was identified correctly; the permission was never checked. | Me identificaron bien; nadie revisó el permiso.

# RBAC
Role-based access: people have roles and roles have permissions. | Acceso por roles: las personas tienen roles y los roles tienen permisos.
Simple to explain and to audit. Ask in the code for the permission, not for the role. | Fácil de explicar y auditar. En el código pregunta por el permiso, no por el rol.
>kt
val grants = mapOf("support" to setOf("order:read"), "admin" to setOf("order:read", "order:refund"))
fun can(roles: List<String>, permission: String) = roles.any { permission in grants[it].orEmpty() }
println(can(listOf("support"), "order:refund")) // false
println(can(listOf("support", "admin"), "order:refund")) // true
<
! Creating a role for each exception until there are more roles than people. | Crear un rol por cada excepción hasta tener más roles que personas.
? Why check the permission and not the role in the code? | ¿Por qué comprobar el permiso y no el rol en el código?
+ Roles can change without touching the code | Los roles cambian sin tocar el código
- It is shorter | Es más corto
- Roles are secret | Los roles son secretos
= Giving refunds to support becomes a data change. | Dar devoluciones a soporte pasa a ser un cambio de datos.

# ABAC and PBAC
Attribute-based: a rule looks at facts about the person, the object and the moment. Policy-based: those rules live in one place, outside the code. | Por atributos: una regla mira datos de la persona, el objeto y el momento. Por políticas: esas reglas viven juntas, fuera del código.
They express “doctors see patients of their own hospital during their shift”. Roles alone cannot. | Expresan «los médicos ven pacientes de su hospital durante su turno». Los roles solos no pueden.
>kt
data class Doctor(val hospital: String, val onShift: Boolean)
fun canRead(d: Doctor, patientHospital: String) = d.onShift && d.hospital == patientHospital
println(canRead(Doctor("North", true), "South")) // false
<
! Rules so clever that nobody can say who has access. | Reglas tan ingeniosas que nadie sabe quién tiene acceso.
? “Managers approve expenses under 500 of their department.” Which model? | «Los jefes aprueban gastos menores de 500 de su departamento». ¿Qué modelo?
+ Attributes | Atributos
- Only roles | Solo roles
- None | Ninguno
= The amount and the department are facts of the moment. | El importe y el departamento son datos del momento.

# ReBAC
Relationship-based access: you can do it because of how you are connected to the object. | Acceso por relaciones: puedes hacerlo por cómo estás conectado con el objeto.
Shared folders work like this: you are in a team, the team can edit the folder, the folder holds the file. | Así funcionan las carpetas compartidas: estás en un equipo, el equipo edita la carpeta y la carpeta contiene el archivo.
>txt
ana   --member-->  design team
team  --editor-->  folder "Logos"
folder --parent--> file "fox.svg"       so Ana may edit fox.svg
<
! Following long chains on each request without a limit or a cache. | Seguir cadenas largas en cada petición sin límite ni caché.
? Ana leaves the team. What must change? | Ana deja el equipo. ¿Qué debe cambiar?
+ One relation | Una relación
- Every file | Cada archivo
- Her password | Su contraseña
= Access came through that link, so it ends with it. | El acceso venía por ese enlace, así que termina con él.

# MAC and DAC
Discretionary: the owner decides who enters, as with your files. Mandatory: a central rule decides and the owner cannot change it. | Discrecional: el dueño decide quién entra, como con tus archivos. Obligatorio: decide una regla central y el dueño no puede cambiarla.
Linux permissions are DAC; SELinux adds MAC, so a broken web server cannot read everything. | Los permisos de Linux son DAC; SELinux añade MAC, así un servidor web comprometido no puede leerlo todo.
! Turning SELinux off because something failed. Read its log and fix the rule. | Apagar SELinux porque algo falló. Lee su registro y corrige la regla.
? A “secret” document cannot be shared even by its author. Which one is it? | Un documento «secreto» no lo puede compartir ni su autor. ¿Cuál es?
+ Mandatory | Obligatorio
- Discretionary | Discrecional
- None | Ninguno
= The level decides, not the owner. | Decide el nivel, no el dueño.

# Scopes and Permissions
A scope limits what a token may do, even if the person can do more. | Un alcance limita lo que puede hacer un token, aunque la persona pueda más.
A calendar app asks for calendar:read and nothing else. If it is stolen, the damage is small. | Una app de calendario pide calendar:read y nada más. Si la roban, el daño es pequeño.
>kt
fun allowed(tokenScopes: Set<String>, userCan: Set<String>, action: String) = action in tokenScopes && action in userCan
println(allowed(setOf("mail:read"), setOf("mail:read", "mail:send"), "mail:send")) // false
<
! Asking for every permission “just in case”. People refuse, and thieves are grateful. | Pedir todos los permisos «por si acaso». La gente se niega y los ladrones lo agradecen.
? The token has the scope but the user lost the permission. What happens? | El token tiene el alcance, pero el usuario perdió el permiso. ¿Qué pasa?
+ It is denied | Se deniega
- It is allowed | Se permite
- It depends on the browser | Depende del navegador
= Both must say yes. | Ambos deben decir que sí.

# API Keys
A long random text that identifies a program. It does not identify a person. | Un texto largo y aleatorio que identifica un programa. No identifica a una persona.
Show it once, store only its hash, give it few permissions, and allow two at a time so it can be changed without a cut. | Muéstrala una vez, guarda solo su hash, dale pocos permisos y permite dos a la vez para cambiarla sin cortes.
>kt
val key = ByteArray(32).also { java.security.SecureRandom().nextBytes(it) }
val shown = "shop_live_" + java.util.Base64.getUrlEncoder().withoutPadding().encodeToString(key)
println(shown.length) // 53
<
! Committing it to Git. Deleting the line is not enough: replace the key. | Subirla a Git. Borrar la línea no basta: reemplaza la clave.
? How do you rotate a key with no interruption? | ¿Cómo rotas una clave sin interrupción?
+ Create the new one, move, then delete the old | Crear la nueva, cambiar y borrar la vieja
- Delete, then create | Borrar y luego crear
- Never rotate | No rotar nunca
= Both work for a short time. | Ambas funcionan durante un rato.

# Standards and Compliance
Laws and rules about data: what you may keep, for how long, where, and what you must prove. | Leyes y normas sobre datos: qué puedes guardar, cuánto tiempo, dónde y qué debes demostrar.
They change the design: deletion, access logs, encryption and regions. Ask a specialist early. This guide is not legal advice. | Cambian el diseño: borrado, registros de acceso, cifrado y regiones. Pregunta pronto a un especialista. Esta guía no es asesoría legal.
! Leaving it for the week before the launch. | Dejarlo para la semana antes del lanzamiento.
? What is the cheapest way to protect a piece of data? | ¿Cuál es la forma más barata de proteger un dato?
+ Not to collect it | No recogerlo
- Encrypt it twice | Cifrarlo dos veces
- Hide it in a comment | Esconderlo en un comentario
= What you do not have cannot leak. | Lo que no tienes no se puede filtrar.

# Personal Data: GDPR, CCPA and PII
PII is anything that points to a person: name, email, address, sometimes an IP. GDPR protects people in the EU; CCPA, people in California. | PII es todo lo que señala a una persona: nombre, correo, dirección, a veces una IP. El RGPD protege a personas en la UE; la CCPA, en California.
In practice people can ask for a copy or for deletion, and serious GDPR leaks are reported within 72 hours. | En la práctica se puede pedir una copia o el borrado, y las fugas graves se comunican en 72 horas según el RGPD.
>txt
where is Ana's data?   users, orders, logs, backups, analytics, email provider
<
! Forgetting logs and backups when somebody asks to be deleted. | Olvidar registros y copias cuando alguien pide ser borrado.
? What helps to answer a deletion request? | ¿Qué ayuda a responder una petición de borrado?
+ A map of where personal data lives | Un mapa de dónde viven los datos personales
- A larger server | Un servidor mayor
- A new logo | Un logo nuevo
= You cannot delete what you cannot find. | No puedes borrar lo que no encuentras.

# PCI DSS
Rules for whoever stores, processes or carries card data. | Reglas para quien guarda, procesa o transporta datos de tarjetas.
The usual way out is not to touch them: the payment provider shows the form and gives you a token. | La salida habitual es no tocarlos: el proveedor de pagos muestra el formulario y te da un token.
>txt
browser --card number--> provider
provider --token tok_7f…--> your server      you store the token, never the number
<
! Storing the CVV. It is forbidden after authorisation, even encrypted. | Guardar el CVV. Está prohibido tras la autorización, incluso cifrado.
? What reduces the effort of PCI the most? | ¿Qué reduce más el esfuerzo de PCI?
+ Card numbers never reach your servers | Que las tarjetas nunca lleguen a tus servidores
- A faster database | Una base más rápida
- Longer logs | Registros más largos
= Systems that never see a card are mostly out of scope. | Los sistemas que nunca ven una tarjeta quedan casi fuera del alcance.

# HIPAA
A United States law that protects health information handled by care providers, insurers and those who work for them. | Una ley de Estados Unidos que protege la información de salud que manejan proveedores, aseguradoras y quienes trabajan para ellos.
It asks for access only when needed, a record of who looked, and a signed agreement with each supplier. | Pide acceso solo cuando hace falta, un registro de quién miró y un acuerdo firmado con cada proveedor.
! Sending patient data to an outside tool, such as an error tracker, without an agreement. | Enviar datos de pacientes a una herramienta externa, como un rastreador de errores, sin acuerdo.
? A nurse opens the record of a famous person out of curiosity. What detects it? | Una enfermera abre la ficha de un famoso por curiosidad. ¿Qué lo detecta?
+ The access log | El registro de accesos
- The password | La contraseña
- The firewall | El cortafuegos
= She had a valid account; only the record shows the misuse. | Tenía una cuenta válida; solo el registro muestra el mal uso.
