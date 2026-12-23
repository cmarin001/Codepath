# Introduction
Backend is the part of a product people do not see: it applies the rules, keeps the data and answers other programs. | El backend es la parte de un producto que no se ve: aplica las reglas, guarda los datos y responde a otros programas.
A phone app, a web page and a partner can all use the same backend. | Una app móvil, una web y un socio pueden usar el mismo backend.
! Trusting checks made in the browser. The user controls it. | Confiar en comprobaciones hechas en el navegador. El usuario lo controla.
? Where must the final price of an order be calculated? | ¿Dónde debe calcularse el precio final de un pedido?
+ On the server | En el servidor
- In the browser | En el navegador
- In both, and the browser wins | En ambos, y gana el navegador
= Anything sent by the client can be changed. | Todo lo que envía el cliente puede alterarse.

# How does the internet work?
Networks joined together. Data is cut into packets, and routers pass each one closer to its destination. | Redes unidas entre sí. Los datos se cortan en paquetes y los routers acercan cada uno a su destino.
A request goes through DNS, TCP, TLS and HTTP. Each layer can fail on its own. | Una petición pasa por DNS, TCP, TLS y HTTP. Cada capa puede fallar por su cuenta.
! Saying “the internet is down” before finding the layer that failed. | Decir «se cayó internet» antes de hallar la capa que falló.
? The name resolves but the connection is refused. Which part works? | El nombre se resuelve pero la conexión se rechaza. ¿Qué parte funciona?
+ DNS
- The application | La aplicación
- TLS
= You have an address. Nothing accepts connections at that port. | Tienes una dirección. Nada acepta conexiones en ese puerto.

# What is Domain Name?
A readable name for a place on the internet. It is read from right to left: com, then example, then api. | Un nombre legible para un lugar de internet. Se lee de derecha a izquierda: com, luego example, luego api.
You rent it from a registrar for a period. If you forget to renew it, everything stops. | Lo alquilas a un registrador por un período. Si olvidas renovarlo, todo se detiene.
! Registering it in the personal account of a colleague. | Registrarlo en la cuenta personal de un colega.
? In api.shop.example.com, which part does the owner of example.com control? | En api.shop.example.com, ¿qué controla el dueño de example.com?
+ Everything to its left | Todo lo que está a su izquierda
- Only com | Solo com
- Nothing | Nada
= The owner creates subdomains freely. | El dueño crea subdominios con libertad.

# What is hosting?
Renting the place where a program runs: a shared server, a virtual machine, a container platform or functions. | Alquilar el lugar donde corre un programa: servidor compartido, máquina virtual, plataforma de contenedores o funciones.
More control means more work: updates, backups and security. | Más control significa más trabajo: actualizaciones, respaldos y seguridad.
! Choosing by price alone and forgetting backups and support. | Elegir solo por precio y olvidar respaldos y soporte.
? A team of two launches a small API. What usually fits? | Un equipo de dos lanza una API pequeña. ¿Qué suele convenir?
+ A managed platform | Una plataforma gestionada
- Its own data centre | Su propio centro de datos
- A Kubernetes cluster built by hand | Un clúster Kubernetes hecho a mano
= Their time is the scarcest resource. | Su tiempo es el recurso más escaso.

# DNS and how it works?
The system that turns a name into an address. A resolver asks the root, then the servers for com, then those of the domain. | El sistema que convierte un nombre en una dirección. Un resolver pregunta a la raíz, a los servidores de com y a los del dominio.
Answers are kept for the TTL. Lower it before moving a server. | Las respuestas se guardan durante el TTL. Bájalo antes de mudar un servidor.
>sh
dig +short example.com A
dig example.com NS
<
! Changing a record and expecting everyone to see it at once. | Cambiar un registro y esperar que todos lo vean al instante.
? The TTL was 24 hours when you changed the address. How long can some users see the old one? | El TTL era de 24 horas al cambiar la dirección. ¿Cuánto pueden ver algunos la vieja?
+ Up to 24 hours | Hasta 24 horas
- 1 second | 1 segundo
- For ever | Para siempre
= Their resolvers keep the answer they already had. | Sus resolvers conservan la respuesta que ya tenían.

# What is HTTP?
The language of the web: a request with method, path, headers and body, and a response with a status code. | El lenguaje de la web: una petición con método, ruta, cabeceras y cuerpo, y una respuesta con un código.
Each request stands alone. The server remembers you only through a cookie or token. | Cada petición es independiente. El servidor te recuerda solo por una cookie o un token.
>txt
GET /orders/7 HTTP/1.1
Host: shop.example

HTTP/1.1 200 OK
Content-Type: application/json
<
! Answering 200 with an error in the body. Monitors and clients believe it worked. | Responder 200 con un error en el cuerpo. Monitores y clientes creen que funcionó.
? The order does not exist. Which code? | El pedido no existe. ¿Qué código?
+ 404
- 200
- 500
= 4xx says the request cannot be served as sent. 5xx says the server failed. | 4xx dice que la petición no puede atenderse así. 5xx, que falló el servidor.

# Browsers and how they work?
A browser requests HTML, builds a tree, asks for styles, scripts and images, and then paints. | Un navegador pide HTML, construye un árbol, solicita estilos, scripts e imágenes y luego pinta.
Your headers decide what it stores, for how long and which sites may read it. | Tus cabeceras deciden qué guarda, cuánto tiempo y qué sitios pueden leerlo.
! Leaving a secret in JavaScript. Everyone can read it. | Dejar un secreto en JavaScript. Cualquiera puede leerlo.
? A page is slow, but your API answers in 20 ms. Where do you look? | Una página es lenta, pero tu API responde en 20 ms. ¿Dónde miras?
+ The network tab of the browser | La pestaña de red del navegador
- The database | La base de datos
- The router of the office | El router de la oficina
= It shows each request, its size and what waits for what. | Muestra cada petición, su tamaño y quién espera a quién.

# Frontend Basics
HTML gives structure, CSS gives appearance and JavaScript gives behaviour. | HTML da estructura, CSS da aspecto y JavaScript da comportamiento.
Knowing them lets you design answers that are easy to show. | Conocerlos te permite diseñar respuestas fáciles de mostrar.
! Designing an API without asking who will draw it. | Diseñar una API sin preguntar a quien la dibujará.
? A list needs the name of each customer, and the API gives only ids. What happens? | Una lista necesita el nombre de cada cliente y la API da solo ids. ¿Qué ocurre?
+ The page makes one extra request per row | La página hace una petición extra por fila
- CSS solves it | Lo resuelve el CSS
- Nothing | Nada
= Include the name in the answer. | Incluye el nombre en la respuesta.

# HTML
Tags that describe the meaning of content: headings, lists, forms, buttons. | Etiquetas que describen el significado del contenido: títulos, listas, formularios, botones.
Correct meaning gives keyboard use and screen readers almost for free. | El significado correcto da uso con teclado y lectores de pantalla casi gratis.
>txt
<form method="post" action="/orders">
  <label for="qty">Quantity</label>
  <input id="qty" name="qty" type="number" min="1" required>
  <button>Buy</button>
</form>
<
! Inserting user text as HTML. It may carry a script. Escape it. | Insertar texto del usuario como HTML. Puede traer un script. Escápalo.
? min="1" is in the form. Must the server check the quantity? | El formulario tiene min="1". ¿Debe el servidor revisar la cantidad?
+ Yes, a request can skip the form | Sí, una petición puede saltarse el formulario
- No
- Only in old browsers | Solo en navegadores viejos
= The form helps people. It does not protect the server. | El formulario ayuda a las personas. No protege al servidor.

# CSS
Rules that say how elements look: a selector, properties and values. The most specific rule wins. | Reglas que dicen cómo se ven los elementos: selector, propiedades y valores. Gana la regla más específica.
A backend person needs enough to repair an internal tool. | Alguien de backend necesita lo suficiente para reparar una herramienta interna.
! !important everywhere. The next change needs another one. | !important en todas partes. El siguiente cambio necesita otro.
? How should a page adapt to a phone? | ¿Cómo debe adaptarse una página al móvil?
+ With flexible layouts and media queries | Con diseños flexibles y media queries
- With a second backend | Con un segundo backend
- By reducing the text to 6 pixels | Reduciendo el texto a 6 píxeles
= One page can serve every width. | Una página puede servir a todos los anchos.

# Pick a Backend Language
Learn one deeply before you compare many. Ideas such as HTTP, SQL and tests travel with you. | Aprende uno a fondo antes de comparar muchos. Ideas como HTTP, SQL y pruebas viajan contigo.
Codepath starts with Kotlin and shows Java beside it. | Codepath empieza con Kotlin y muestra Java a su lado.
! Changing language each month. You repeat the first chapter again and again. | Cambiar de lenguaje cada mes. Repites el primer capítulo una y otra vez.
? What should weigh most when a team chooses? | ¿Qué debe pesar más cuando elige un equipo?
+ What the team can build and maintain | Lo que el equipo sabe construir y mantener
- A popularity list | Una lista de popularidad
- The shortest hello world | El hola mundo más corto
= A service lives for years after its first week. | Un servicio vive años después de su primera semana.

# Rust
A compiled language without a garbage collector. The compiler proves who owns each piece of memory. | Un lenguaje compilado sin recolector de basura. El compilador demuestra quién es dueño de cada memoria.
Used for proxies, databases and tools where memory and steady times matter. | Se usa en proxies, bases de datos y herramientas donde importan memoria y tiempos estables.
>txt
let a = String::from("hi");
let b = a;            // ownership moves
// println!("{a}");   // error: value used after move
println!("{b}");
<
! Fighting the compiler with clone everywhere. Learn borrowing first. | Pelear con el compilador poniendo clone en todas partes. Aprende antes los préstamos.
? What does Rust prevent at compile time? | ¿Qué evita Rust al compilar?
+ Data races between threads | Carreras de datos entre hilos
- Wrong business rules | Reglas de negocio erróneas
- Slow queries | Consultas lentas
= Ownership rules forbid sharing changing data without protection. | Las reglas de propiedad prohíben compartir datos cambiantes sin protección.

# Go
A small compiled language from Google with goroutines and a strong standard library. | Un lenguaje compilado pequeño de Google, con goroutines y una gran biblioteca estándar.
Common in cloud tools: Docker and Kubernetes are written in it. | Común en herramientas de nube: Docker y Kubernetes están escritos en él.
>txt
orders, err := repo.Find(ctx, id)
if err != nil {
    return fmt.Errorf("find order %d: %w", id, err)
}
<
! Ignoring err. The program goes on with an empty value. | Ignorar err. El programa sigue con un valor vacío.
? How does Go report an expected failure? | ¿Cómo informa Go de un fallo esperado?
+ As an extra returned value | Como un valor devuelto adicional
- With checked exceptions | Con excepciones comprobadas
- By stopping the machine | Parando la máquina
= The caller sees and handles err at each step. | Quien llama ve y trata err en cada paso.

# PHP
A server language made for the web. WordPress and Laravel use it. | Un lenguaje de servidor hecho para la web. Lo usan WordPress y Laravel.
In the classic model each request begins clean, with no memory of the previous one. | En el modelo clásico cada petición empieza limpia, sin memoria de la anterior.
! Judging it by code from 2005. Current versions have types and good tools. | Juzgarlo por código de 2005. Las versiones actuales tienen tipos y buenas herramientas.
? What benefit does a clean start for each request bring? | ¿Qué ventaja da empezar limpio en cada petición?
+ One request cannot leave damaged state for the next | Una petición no deja estado dañado a la siguiente
- It is always the fastest | Siempre es lo más rápido
- It needs no database | No necesita base de datos
= Shared state lives outside, for example in Redis. | El estado compartido vive fuera, por ejemplo en Redis.

# JavaScript
The language of browsers. With Node.js, Deno or Bun it also runs on servers. | El lenguaje de los navegadores. Con Node.js, Deno o Bun también corre en servidores.
One thread runs your code and an event loop handles the waiting. | Un hilo ejecuta tu código y un event loop gestiona las esperas.
>txt
const [user, orders] = await Promise.all([getUser(id), getOrders(id)])
<
! A long calculation in the main thread. Every user waits. | Un cálculo largo en el hilo principal. Todos los usuarios esperan.
? What does TypeScript add? | ¿Qué añade TypeScript?
+ Types that are checked before running | Tipos que se comprueban antes de ejecutar
- More threads | Más hilos
- A database | Una base de datos
= The types disappear when running, so external data still needs validation. | Los tipos desaparecen al ejecutar; los datos externos aún se validan.

# Python
A readable language, strong in data, automation and AI. Django and FastAPI serve web applications. | Un lenguaje legible, fuerte en datos, automatización e IA. Django y FastAPI sirven aplicaciones web.
Slow pieces usually run in C libraries such as NumPy. | Las partes lentas suelen correr en bibliotecas de C como NumPy.
>txt
def add(item, items=None):
    items = [] if items is None else items   # not items=[]
    items.append(item)
    return items
<
! def add(item, items=[]). That list is created once and shared by every call. | def add(item, items=[]). Esa lista se crea una vez y la comparten todas las llamadas.
? How do you keep the libraries of two projects apart? | ¿Cómo separas las bibliotecas de dos proyectos?
+ With a virtual environment | Con un entorno virtual
- With two computers | Con dos computadoras
- With a longer name | Con un nombre más largo
= Each environment has its own versions. | Cada entorno tiene sus propias versiones.

# C#
Microsoft’s typed language on .NET, close to Java, with async and await and the ASP.NET Core framework. | El lenguaje con tipos de Microsoft sobre .NET, parecido a Java, con async y await y el framework ASP.NET Core.
Common in companies that use Azure and Windows. It also runs on Linux. | Común en empresas con Azure y Windows. También corre en Linux.
! Calling .Result on a task. It can block the thread for ever. | Llamar a .Result sobre una tarea. Puede bloquear el hilo para siempre.
? You know Java. What is new in the way C# waits? | Conoces Java. ¿Qué hay de nuevo en cómo espera C#?
+ await frees the thread while it waits | await libera el hilo mientras espera
- It has no objects | No tiene objetos
- It cannot use SQL | No puede usar SQL
= It is the idea you saw in Kotlin coroutines. | Es la idea que viste en las corrutinas de Kotlin.

# Ruby
A flexible language that favours pleasant code. Ruby on Rails popularised “convention over configuration”. | Un lenguaje flexible que favorece el código agradable. Ruby on Rails popularizó «convención sobre configuración».
A small team can launch a full product quickly. | Un equipo pequeño puede lanzar un producto completo con rapidez.
! Hiding rules in model callbacks. Saving a record then sends emails by surprise. | Ocultar reglas en callbacks del modelo. Guardar un registro envía correos por sorpresa.
? What does “convention over configuration” save? | ¿Qué ahorra «convención sobre configuración»?
+ Decisions that are the same in every project | Decisiones iguales en todos los proyectos
- The tests | Las pruebas
- The database | La base de datos
= A known structure tells you where each file belongs. | Una estructura conocida dice dónde va cada archivo.

# Version Control Systems
They keep the history of files: who changed what, when and why. | Guardan la historia de los archivos: quién cambió qué, cuándo y por qué.
Several people work at once, and any version can be recovered. | Varias personas trabajan a la vez y cualquier versión se recupera.
! Copies called final_v2_real. Nobody knows which is right. | Copias llamadas final_v2_real. Nadie sabe cuál es la buena.
? What makes a distributed system such as Git special? | ¿Qué tiene de especial un sistema distribuido como Git?
+ Each copy contains the full history | Cada copia contiene toda la historia
- It needs a constant connection | Necesita conexión constante
- Only one person can write | Solo una persona escribe
= You can work, compare and commit without a network. | Puedes trabajar, comparar y confirmar sin red.

# Git
Saves snapshots called commits. A branch is a movable name that points to one of them. | Guarda instantáneas llamadas commits. Una rama es un nombre móvil que apunta a una de ellas.
Small commits with a reason let you find and undo a change. | Los commits pequeños con un motivo permiten hallar y deshacer un cambio.
>sh
git switch -c fix-rounding
git add -p                     # choose what enters
git commit -m "Round tax per line, as the invoice does"
git push -u origin fix-rounding
<
! git push --force on a shared branch. You erase the work of others. | git push --force en una rama compartida. Borras el trabajo de otros.
? You already pushed a bad commit to main. How do you undo it safely? | Ya subiste un commit malo a main. ¿Cómo lo deshaces con seguridad?
+ git revert
- git reset --hard and force push | git reset --hard y push forzado
- Delete the repository | Borrar el repositorio
= revert adds a new commit that cancels it, and history stays intact. | revert añade un commit que lo anula y la historia queda intacta.

# Repo Hosting Services
GitHub, GitLab and Bitbucket keep a shared copy and add reviews, permissions, issues and pipelines. | GitHub, GitLab y Bitbucket guardan una copia compartida y añaden revisiones, permisos, incidencias y pipelines.
Protect the main branch: changes enter through a review with green tests. | Protege la rama principal: los cambios entran con revisión y pruebas en verde.
! A secret in a commit. Deleting it later is not enough. Replace it. | Un secreto en un commit. Borrarlo después no basta. Reemplázalo.
? You pushed an API key by mistake. What do you do first? | Subiste una clave de API por error. ¿Qué haces primero?
+ Revoke the key and create another | Revocar la clave y crear otra
- Delete the line in a new commit | Borrar la línea en otro commit
- Make the repository private | Hacer privado el repositorio
= The history and any copy still contain it. | La historia y cualquier copia aún la contienen.

# GitHub
The most used host. A pull request shows the changes, the discussion and the checks together. | El alojamiento más usado. Un pull request muestra juntos los cambios, la conversación y las comprobaciones.
Actions runs your tests on each change. | Actions ejecuta tus pruebas en cada cambio.
! A pull request with 2,000 lines. The review becomes “looks good”. | Un pull request de 2000 líneas. La revisión se vuelve «se ve bien».
? What should the description of a pull request say? | ¿Qué debe decir la descripción de un pull request?
+ Why, what to look at and how it was checked | Por qué, qué mirar y cómo se comprobó
- The number of lines | El número de líneas
- Nothing | Nada
= The reviewer sees the code. They cannot see your reasons. | Quien revisa ve el código. No puede ver tus razones.

# GitLab
A host that joins repository, pipelines, package registry and planning. You can install it on your own servers. | Un alojamiento que une repositorio, pipelines, registro de paquetes y planificación. Puedes instalarlo en tus servidores.
Chosen by organisations that must keep the code inside. | Lo eligen organizaciones que deben mantener el código dentro.
>txt
test:
  image: eclipse-temurin:21
  script: ./gradlew test
<
! Installing it yourself without planning updates and backups. | Instalarlo tú sin planear actualizaciones y respaldos.
? A merge request in GitLab is the same idea as… | Un merge request en GitLab es la misma idea que…
+ A pull request | Un pull request
- A commit | Un commit
- A backup | Un respaldo
= Both propose to join a branch after a review. | Ambos proponen unir una rama tras una revisión.

# Learn about APIs
An API is a contract through which one program uses another without knowing its inside. | Una API es un contrato con el que un programa usa otro sin conocer su interior.
Others build on it, so a change can break people you have never met. | Otros construyen sobre ella; un cambio puede romper a gente que no conoces.
! Changing the meaning of a field that already exists. Add a new one. | Cambiar el significado de un campo existente. Añade uno nuevo.
? Which change is normally safe for clients? | ¿Qué cambio suele ser seguro para los clientes?
+ Adding an optional field to a response | Añadir un campo opcional a una respuesta
- Renaming a field | Renombrar un campo
- Making an optional input required | Hacer obligatoria una entrada opcional
= Old clients ignore what they do not know. | Los clientes viejos ignoran lo que no conocen.

# REST
A style that names things with URLs and acts with HTTP methods: GET reads, POST creates, PUT replaces, DELETE removes. | Un estilo que nombra cosas con URL y actúa con métodos HTTP: GET lee, POST crea, PUT reemplaza, DELETE elimina.
Caches, proxies and people already understand those rules. | Cachés, proxies y personas ya entienden esas reglas.
>txt
POST   /orders            201 Created, Location: /orders/7
GET    /orders/7          200
DELETE /orders/7          204
<
! GET /orders/7/delete. A robot following links could delete everything. | GET /orders/7/delete. Un robot que siga enlaces podría borrarlo todo.
? Which method is idempotent by definition? | ¿Qué método es idempotente por definición?
+ PUT
- POST
- None | Ninguno
= Repeating PUT with the same body leaves the same state. | Repetir PUT con el mismo cuerpo deja el mismo estado.

# JSON APIs
APIs that send JSON: objects, lists, text, numbers, true, false and null. | API que envían JSON: objetos, listas, texto, números, true, false y null.
Agree on names, dates in ISO 8601 and one shape for errors. | Acuerda nombres, fechas en ISO 8601 y una sola forma para los errores.
>txt
{ "id": "7", "createdAt": "2026-12-23T10:00:00Z", "totalCents": 1999 }
<
! Large ids as numbers. JavaScript loses precision above 2^53. Send text. | Ids grandes como números. JavaScript pierde precisión sobre 2^53. Envía texto.
? How do you say “no discount” and “discount unknown” differently? | ¿Cómo distingues «sin descuento» de «descuento desconocido»?
+ 0 and null, and documented | 0 y null, y documentado
- Two empty strings | Dos textos vacíos
- It is impossible | Es imposible
= Zero is a value and null is its absence. | Cero es un valor y null, su ausencia.

# Open API Specs
A YAML or JSON file that describes an HTTP API: paths, inputs, answers and errors. | Un archivo YAML o JSON que describe una API HTTP: rutas, entradas, respuestas y errores.
From it come documentation, clients and contract tests. | De él salen documentación, clientes y pruebas de contrato.
>txt
paths:
  /orders/{id}:
    get:
      responses:
        '200': { description: The order }
        '404': { description: It does not exist }
<
! A specification that nobody checks against the service. It soon lies. | Una especificación que nadie compara con el servicio. Pronto miente.
? How do you keep it true? | ¿Cómo la mantienes fiel?
+ Test the service against it in the pipeline | Probar el servicio contra ella en el pipeline
- Read it once a year | Leerla una vez al año
- Hide it | Ocultarla
= The build fails when they differ. | La construcción falla cuando difieren.

# gRPC
Remote calls with contracts in Protocol Buffers over HTTP/2. Compact, typed and with streams. | Llamadas remotas con contratos en Protocol Buffers sobre HTTP/2. Compactas, con tipos y con flujos.
Popular between internal services in different languages. | Popular entre servicios internos en distintos lenguajes.
>txt
service Orders { rpc Get (OrderId) returns (Order); }
message OrderId { int64 id = 1; }
<
! Reusing the number of a deleted field. Old messages are read wrongly. Reserve it. | Reutilizar el número de un campo borrado. Los mensajes viejos se leen mal. Resérvalo.
? Why is it uncommon to call it directly from a browser? | ¿Por qué no es común llamarlo directamente desde un navegador?
+ Browsers need a proxy such as gRPC-Web | Los navegadores necesitan un proxy como gRPC-Web
- It has no types | No tiene tipos
- It is only for images | Es solo para imágenes
= Page code cannot control HTTP/2 frames as gRPC requires. | El código de la página no controla las tramas HTTP/2 como gRPC exige.

# GraphQL
The client writes which fields it wants and receives exactly that, from a typed schema. | El cliente escribe qué campos quiere y recibe exactamente eso, desde un esquema con tipos.
Helps when many screens need different shapes of the same data. | Ayuda cuando muchas pantallas necesitan formas distintas de los mismos datos.
>txt
query { order(id: 7) { total customer { name } } }
<
! Unlimited depth. One query can ask for friends of friends of friends. | Profundidad sin límite. Una consulta puede pedir amigos de amigos de amigos.
? Resolving the customer of 50 orders one by one creates which problem? | Resolver uno a uno el cliente de 50 pedidos crea ¿qué problema?
+ N+1 queries | Consultas N+1
- CORS
- A deadlock | Un interbloqueo
= A data loader groups them into one query. | Un data loader las agrupa en una consulta.

# SOAP
An older protocol with XML messages and a formal contract in WSDL. | Un protocolo antiguo con mensajes XML y un contrato formal en WSDL.
Banks, insurers and governments still use it. You will connect to it more than create it. | Bancos, aseguradoras y gobiernos aún lo usan. Te conectarás a él más que crearlo.
! Reading XML with external entities enabled. It can open files on your server. | Leer XML con entidades externas activas. Puede abrir archivos de tu servidor.
? How do you include a SOAP partner in a modern service? | ¿Cómo integras un socio SOAP en un servicio moderno?
+ Behind an adapter with your own types | Tras un adaptador con tus propios tipos
- Using its XML everywhere | Usando su XML en todas partes
- Rewriting the bank | Reescribiendo el banco
= Only the adapter knows about XML. | Solo el adaptador conoce el XML.

# Real-Time Data
Information that arrives without the user asking again: chats, positions, prices. | Información que llega sin que el usuario la pida de nuevo: chats, posiciones, precios.
Ask how late is acceptable. Five seconds may allow a simple solution. | Pregunta cuánto retraso es aceptable. Cinco segundos permiten una solución simple.
! WebSockets for a number that changes once a day. | WebSockets para un número que cambia una vez al día.
? The server only sends and the client never replies. Which is simplest? | El servidor solo envía y el cliente no responde. ¿Qué es lo más simple?
+ Server-Sent Events
- WebSockets
- Email | Correo
= SSE is ordinary HTTP and reconnects by itself. | SSE es HTTP normal y se reconecta solo.

# Long / Short Polling
Short: ask every few seconds. Long: the server holds the request until there is news. | Corto: preguntar cada pocos segundos. Largo: el servidor retiene la petición hasta tener novedades.
Works through any network and is easy to operate. | Funciona en cualquier red y es fácil de operar.
>kt
val users = 10_000; val everySeconds = 5
println("${users / everySeconds} requests per second") // 2000 requests per second
<
! Every client asking in the same second. Add some randomness. | Todos los clientes preguntando en el mismo segundo. Añade algo de azar.
? What does long polling improve over short polling? | ¿Qué mejora el sondeo largo frente al corto?
+ Fewer empty answers | Menos respuestas vacías
- It uses no connections | No usa conexiones
- It is encrypted | Va cifrado
= The answer comes when there is something to say. | La respuesta llega cuando hay algo que decir.

# Server Sent Events
One HTTP response that stays open while the server sends text events. The browser reads it with EventSource. | Una respuesta HTTP que queda abierta mientras el servidor envía eventos de texto. El navegador la lee con EventSource.
Ideal for progress, notifications and text from an AI model. | Ideal para progreso, notificaciones y texto de un modelo de IA.
>txt
Content-Type: text/event-stream

id: 41
data: {"progress": 60}
<
! A proxy that stores the answer before passing it on. Disable buffering on that route. | Un proxy que acumula la respuesta antes de pasarla. Desactiva el búfer en esa ruta.
? The connection drops after event 41. How does it continue? | La conexión se corta tras el evento 41. ¿Cómo continúa?
+ The browser sends Last-Event-ID: 41 | El navegador envía Last-Event-ID: 41
- The user reloads | El usuario recarga
- It cannot | No puede
= Your server can resend what came after. | Tu servidor puede reenviar lo posterior.

# WebSockets
A connection that both sides use at any time. It begins as HTTP and then changes protocol. | Una conexión que ambos lados usan en cualquier momento. Empieza como HTTP y luego cambia de protocolo.
For chats, games and shared editing. | Para chats, juegos y edición compartida.
! Forgetting that connections break. Reconnect and recover missed messages. | Olvidar que las conexiones se cortan. Reconecta y recupera mensajes perdidos.
? You have three servers. Ana is on the first and Leo on the third. How does a message reach Leo? | Tienes tres servidores. Ana está en el primero y Leo en el tercero. ¿Cómo llega un mensaje a Leo?
+ Through a shared channel such as Redis or a broker | Por un canal compartido como Redis o un broker
- By itself | Solo
- It cannot | No puede
= Each server holds only its own connections. | Cada servidor solo guarda sus conexiones.

# Learn about Web Servers
A web server accepts connections, handles TLS, serves files and passes the rest to your application. | Un servidor web acepta conexiones, gestiona TLS, sirve archivos y pasa el resto a tu aplicación.
It protects the application from slow clients. | Protege a la aplicación de clientes lentos.
! Exposing the application port directly as well. People can go around the proxy. | Exponer además el puerto de la aplicación. Se puede rodear el proxy.
? The proxy returns 502. What does it mean? | El proxy devuelve 502. ¿Qué significa?
+ It could not get a valid answer from your application | No obtuvo una respuesta válida de tu aplicación
- The page does not exist | La página no existe
- The user has no permission | El usuario no tiene permiso
= Check whether the application is running and listening. | Revisa si la aplicación corre y escucha.

# Nginx
A fast web server and reverse proxy with few processes and an event loop. | Un servidor web y proxy inverso rápido, con pocos procesos y un bucle de eventos.
Typical in front of applications: TLS, compression, limits and static files. | Típico delante de aplicaciones: TLS, compresión, límites y archivos estáticos.
>txt
location /api/ {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
}
<
! Restarting with a broken file. Run nginx -t first. | Reiniciar con un archivo roto. Ejecuta antes nginx -t.
? Your application logs 127.0.0.1 for every visitor. Why? | Tu aplicación registra 127.0.0.1 para todo visitante. ¿Por qué?
+ It sees the proxy, not the visitor | Ve al proxy, no al visitante
- Everyone is local | Todos son locales
- DNS failed | Falló el DNS
= Read X-Forwarded-For, and only when it comes from your proxy. | Lee X-Forwarded-For, y solo si viene de tu proxy.

# Apache
A veteran web server with many modules and settings per folder in .htaccess files. | Un servidor web veterano con muchos módulos y configuración por carpeta en archivos .htaccess.
Very common in shared hosting and PHP sites. | Muy común en alojamiento compartido y sitios PHP.
! .htaccess when you control the server. It is read on each request. | .htaccess cuando controlas el servidor. Se lee en cada petición.
? You take over a working Apache site. What is reasonable? | Heredas un sitio Apache que funciona. ¿Qué es razonable?
+ Keep it updated and review its modules | Mantenerlo al día y revisar sus módulos
- Change it to Nginx today | Cambiarlo hoy a Nginx
- Never touch it | No tocarlo nunca
= Both servers do the job. Unneeded modules are risk. | Ambos cumplen. Los módulos innecesarios son riesgo.

# Caddy
A modern web server that obtains and renews HTTPS certificates by itself. | Un servidor web moderno que obtiene y renueva certificados HTTPS por sí solo.
Two lines are enough to publish an application safely. | Dos líneas bastan para publicar una aplicación con seguridad.
>txt
shop.example.com {
    reverse_proxy localhost:8080
}
<
! Losing its data folder at each deploy. It asks for new certificates until it is limited. | Perder su carpeta de datos en cada despliegue. Pide certificados nuevos hasta que lo limitan.
? What must be true for the automatic certificate to work? | ¿Qué debe cumplirse para el certificado automático?
+ The domain points to that server | El dominio apunta a ese servidor
- The site has a logo | El sitio tiene logotipo
- Java is installed | Java está instalado
= The authority checks that you control the name. | La autoridad comprueba que controlas el nombre.

# MS IIS
The web server of Windows Server, tied to .NET and Active Directory. | El servidor web de Windows Server, ligado a .NET y Active Directory.
You will find it in companies with Microsoft infrastructure. | Lo hallarás en empresas con infraestructura Microsoft.
! Sharing one application pool among unrelated sites. One failure restarts all. | Compartir un application pool entre sitios sin relación. Un fallo los reinicia a todos.
? What does an application pool separate? | ¿Qué separa un application pool?
+ The processes of each application | Los procesos de cada aplicación
- The colours | Los colores
- The domains | Los dominios
= One site can fall without taking the others. | Un sitio puede caer sin arrastrar a los demás.

# Authentication
Proving who somebody is, with something they know, have or are. Two different kinds are stronger. | Probar quién es alguien, con algo que sabe, tiene o es. Dos tipos distintos son más fuertes.
Use a proven library or provider. Do not invent it. | Usa una biblioteca o proveedor probado. No lo inventes.
! “This email does not exist” at login. It tells an attacker who is a customer. | «Este correo no existe» al entrar. Le dice al atacante quién es cliente.
? What do you do against thousands of guesses for a password? | ¿Qué haces contra miles de intentos de contraseña?
+ Limit attempts and offer a second factor | Limitar intentos y ofrecer un segundo factor
- Hide the login page | Ocultar la página de acceso
- Ask for the name twice | Pedir el nombre dos veces
= Guessing becomes slow, and a guessed password is not enough. | Adivinar se vuelve lento y una contraseña adivinada no basta.

# Basic Authentication
The client sends user and password in each request, encoded in Base64. | El cliente envía usuario y contraseña en cada petición, codificados en Base64.
Acceptable for an internal tool over HTTPS. | Aceptable en una herramienta interna sobre HTTPS.
>java
var h = Base64.getEncoder().encodeToString("ana:secret".getBytes());
System.out.println(h); // YW5hOnNlY3JldA==
System.out.println(new String(Base64.getDecoder().decode(h))); // ana:secret
<
! Thinking that Base64 encrypts. Anyone can decode it. | Pensar que Base64 cifra. Cualquiera puede decodificarlo.
? What protects the password on the way? | ¿Qué protege la contraseña en el camino?
+ HTTPS
- Base64
- A long URL | Una URL larga
= Without TLS it travels as readable text. | Sin TLS viaja como texto legible.

# Cookie Based Auth
After login the server saves a session and gives the browser a cookie with a random id. | Tras entrar, el servidor guarda una sesión y da al navegador una cookie con un id aleatorio.
Simple, and you can close a session at once. | Simple, y puedes cerrar una sesión de inmediato.
>txt
Set-Cookie: session=9f2c...; HttpOnly; Secure; SameSite=Lax; Path=/
<
! Keeping the same id after login. An attacker who set it earlier enters too. Create a new one. | Mantener el mismo id tras entrar. Quien lo fijó antes también entra. Crea uno nuevo.
? What does HttpOnly do? | ¿Qué hace HttpOnly?
+ Page scripts cannot read the cookie | Los scripts de la página no leen la cookie
- It disables HTTPS | Desactiva HTTPS
- It lasts one hour | Dura una hora
= An injected script can no longer steal the session id. | Un script inyectado ya no roba el id de sesión.

# Token Authentication
The client sends a token in each request: Authorization: Bearer … | El cliente envía un token en cada petición: Authorization: Bearer …
Suited to mobile apps and service-to-service calls. | Adecuado para apps móviles y llamadas entre servicios.
! Tokens that never expire. A leak lasts for ever. | Tokens que nunca caducan. Una fuga dura para siempre.
? What is a refresh token for? | ¿Para qué sirve un refresh token?
+ To get a new short-lived access token | Para obtener un nuevo token de acceso breve
- To encrypt the page | Para cifrar la página
- To change the password | Para cambiar la contraseña
= The one used all the time expires soon, and the long one travels little. | El que se usa siempre caduca pronto y el largo viaja poco.

# JWT
A signed token with three parts: header, data and signature. The server checks it without a database. | Un token firmado con tres partes: cabecera, datos y firma. El servidor lo comprueba sin base de datos.
The data is only encoded. Anyone who has the token can read it. | Los datos solo están codificados. Quien tenga el token puede leerlos.
>java
var payload = "eyJzdWIiOiI3Iiwicm9sZSI6InVzZXIifQ";
System.out.println(new String(Base64.getUrlDecoder().decode(payload))); // {"sub":"7","role":"user"}
<
! Accepting the algorithm that the token itself names. Fix it in the server. | Aceptar el algoritmo que nombra el propio token. Fíjalo en el servidor.
? You block a user. Their JWT is valid for 10 more minutes. What happens? | Bloqueas a un usuario. Su JWT vale 10 minutos más. ¿Qué ocurre?
+ They keep access until it expires, unless you check a list | Conserva el acceso hasta que caduque, salvo que revises una lista
- It stops working at once | Deja de funcionar al instante
- It becomes encrypted | Se cifra
= Nobody asks the database, and that is its cost. | Nadie pregunta a la base; ese es su coste.

# OAuth
A protocol that lets an application act for you in another one, without your password. | Un protocolo que permite a una aplicación actuar por ti en otra, sin tu contraseña.
You approve limited permissions, called scopes, and can withdraw them. | Apruebas permisos limitados, llamados scopes, y puedes retirarlos.
! Using it as proof of identity. That is the job of OpenID Connect. | Usarlo como prueba de identidad. Eso le toca a OpenID Connect.
? Why does the mobile flow use PKCE? | ¿Por qué el flujo móvil usa PKCE?
+ So a stolen code is useless to others | Para que un código robado no sirva a otros
- To load faster | Para cargar más rápido
- To avoid HTTPS | Para evitar HTTPS
= Only the app that began the flow knows the secret that completes it. | Solo la app que inició el flujo conoce el secreto que lo completa.

# OpenID
OpenID Connect adds identity to OAuth 2.0: an ID token that says who signed in. | OpenID Connect añade identidad a OAuth 2.0: un ID token que dice quién entró.
It is behind most “Sign in with…” buttons. | Está detrás de casi todos los botones «Entrar con…».
! Not checking aud. A token made for another application would open yours. | No comprobar aud. Un token hecho para otra aplicación abriría la tuya.
? What do you verify in an ID token? | ¿Qué verificas en un ID token?
+ Signature, issuer, audience and expiry | Firma, emisor, audiencia y caducidad
- Only the email | Solo el correo
- Its length | Su longitud
= Each check closes a different door. | Cada comprobación cierra una puerta distinta.

# SAML
An XML standard for single sign-on in companies. The identity provider sends a signed assertion. | Un estándar XML para el acceso único en empresas. El proveedor de identidad envía una aserción firmada.
Large customers will ask for it so that employees use their corporate account. | Los clientes grandes lo pedirán para usar su cuenta corporativa.
! Writing your own signature check. XML signatures have many traps. | Escribir tu propia comprobación de firma. Las firmas XML tienen muchas trampas.
? An employee leaves the customer company. What does single sign-on give? | Un empleado deja la empresa cliente. ¿Qué aporta el acceso único?
+ Closing one account closes them all | Cerrar una cuenta las cierra todas
- A new password | Una contraseña nueva
- Nothing | Nada
= Access depends on one central account. | El acceso depende de una cuenta central.

# Federated Identity
Trusting the accounts of another organisation instead of creating your own. | Confiar en las cuentas de otra organización en vez de crear las propias.
You store no passwords and people remember one less. | No guardas contraseñas y la gente recuerda una menos.
! Joining accounts by email without knowing that it was verified. | Unir cuentas por correo sin saber si fue verificado.
? The identity provider is down. What happens to your users? | El proveedor de identidad está caído. ¿Qué pasa con tus usuarios?
+ New sign-ins fail; open sessions can continue | Fallan los accesos nuevos; las sesiones abiertas pueden seguir
- Nothing changes | Nada cambia
- They lose their data | Pierden sus datos
= You gained simplicity and one more dependency. | Ganaste sencillez y una dependencia más.

# Web Security
Protecting data and actions from people who send what you did not expect. | Proteger datos y acciones de quien envía lo que no esperabas.
Start with: validate input, check permissions, update, encrypt and log. | Empieza por: validar entradas, comprobar permisos, actualizar, cifrar y registrar.
! Security as a last step before launch. | La seguridad como último paso antes de publicar.
? Which question begins a threat model? | ¿Qué pregunta inicia un modelo de amenazas?
+ What could go wrong here, and who would want it? | ¿Qué podría salir mal y quién lo querría?
- What colour is the button? | ¿De qué color es el botón?
- How many lines are there? | ¿Cuántas líneas hay?
= You protect better what you have imagined being attacked. | Proteges mejor lo que has imaginado bajo ataque.

# OWASP Risks
A public list of the most important web risks: broken access control, injection, bad configuration and others. | Una lista pública de los riesgos web más importantes: control de acceso roto, inyección, mala configuración y otros.
A shared vocabulary for reviews. | Un vocabulario común para las revisiones.
>java?
// injection: the text becomes part of the command
"SELECT * FROM users WHERE name = '" + name + "'"
// safe: the value travels apart
"SELECT * FROM users WHERE name = ?"
<
! Treating it as a complete checklist. It is a beginning. | Tratarla como una lista completa. Es un comienzo.
? name is x' OR '1'='1. What does the first query return? | name es x' OR '1'='1. ¿Qué devuelve la primera consulta?
+ Every user | Todos los usuarios
- Nobody | Nadie
- One user | Un usuario
= The quote closes the text, and the rest is read as SQL. | La comilla cierra el texto y el resto se lee como SQL.

# HTTPS
HTTP inside TLS. Nobody on the way can read or change it, and the certificate proves the name. | HTTP dentro de TLS. Nadie en el camino puede leerlo ni cambiarlo, y el certificado prueba el nombre.
Use it everywhere, also between internal services. | Úsalo en todas partes, también entre servicios internos.
! Turning off certificate checks “for a moment” in the client. | Desactivar la comprobación del certificado «un momento» en el cliente.
? Does HTTPS prove that a site is honest? | ¿Prueba HTTPS que un sitio es honesto?
+ No, only that you speak to that domain | No, solo que hablas con ese dominio
- Yes | Sí
- Only with a green lock | Solo con candado verde
= A fraudulent site can have a certificate for its own name. | Un sitio fraudulento puede tener certificado para su propio nombre.

# SSL/TLS
TLS encrypts a connection. The two sides agree on keys, and the server shows a certificate. SSL is its obsolete ancestor. | TLS cifra una conexión. Los dos lados acuerdan claves y el servidor muestra un certificado. SSL es su antecesor obsoleto.
Use TLS 1.2 or 1.3 and renew certificates automatically. | Usa TLS 1.2 o 1.3 y renueva los certificados automáticamente.
>sh
openssl s_client -connect example.com:443 -servername example.com </dev/null | openssl x509 -noout -dates
<
! A certificate that expires on a Sunday. Set an alert weeks earlier. | Un certificado que caduca un domingo. Pon una alerta semanas antes.
? Who signs the certificate of a public site? | ¿Quién firma el certificado de un sitio público?
+ A certificate authority that browsers trust | Una autoridad en la que confían los navegadores
- The visitor | El visitante
- The DNS | El DNS
= That signature links the name with the key. | Esa firma une el nombre con la clave.

# CORS
A browser rule: a page from one origin may read answers from another only if that server allows it with headers. | Una regla del navegador: una página de un origen solo lee respuestas de otro si ese servidor lo permite con cabeceras.
List the exact origins you accept. | Enumera los orígenes exactos que aceptas.
>txt
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Credentials: true
Vary: Origin
<
! Copying back any origin and also allowing credentials. Every site could read private data. | Devolver cualquier origen y además permitir credenciales. Todo sitio leería datos privados.
? The call works with curl and fails in the browser with a CORS error. Why? | La llamada funciona con curl y falla en el navegador por CORS. ¿Por qué?
+ Only browsers apply this rule | Solo los navegadores aplican esta regla
- curl is broken | curl está roto
- The server is down | El servidor está caído
= CORS protects users of browsers. It is not access control for your API. | CORS protege a quien usa navegadores. No es control de acceso de tu API.

# CSP
A header that tells the browser which sources of scripts, styles and images are allowed. | Una cabecera que dice al navegador qué fuentes de scripts, estilos e imágenes se permiten.
If someone injects a script, the browser refuses to run it. | Si alguien inyecta un script, el navegador se niega a ejecutarlo.
>txt
Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-r4nd0m'; frame-ancestors 'none'
<
! 'unsafe-inline' for scripts. It removes most of the protection. | 'unsafe-inline' para scripts. Elimina casi toda la protección.
? How do you introduce it without breaking the site? | ¿Cómo la introduces sin romper el sitio?
+ First in report-only mode | Primero en modo solo informe
- On a Friday night | Un viernes por la noche
- Only on the home page for ever | Solo en la portada para siempre
= You collect the violations and adjust before blocking. | Recoges las infracciones y ajustas antes de bloquear.

# Server Security
Reducing what can be attacked: few open ports, updates, key access, separate accounts and least privilege. | Reducir lo atacable: pocos puertos abiertos, actualizaciones, acceso con clave, cuentas separadas y mínimo privilegio.
The application should not run as root. | La aplicación no debe correr como root.
>sh
ss -tlnp                 # which ports listen, and who
<
! A database open to the whole internet with the default password. | Una base de datos abierta a todo internet con la contraseña por defecto.
? Your service only reads files. Which account should run it? | Tu servicio solo lee archivos. ¿Con qué cuenta debe correr?
+ One of its own that can only read them | Una propia que solo pueda leerlos
- root
- The personal account of an administrator | La personal de un administrador
= If it is attacked, the damage stays inside those permissions. | Si lo atacan, el daño queda dentro de esos permisos.

# MD5
An old hash function of 128 bits. Different inputs with the same result can be made in seconds. | Una función hash antigua de 128 bits. Se crean entradas distintas con el mismo resultado en segundos.
You will still see it for detecting accidental copies. Never for security. | Aún la verás para detectar copias accidentales. Nunca para seguridad.
>java
var d = java.security.MessageDigest.getInstance("MD5").digest("hello".getBytes());
System.out.println(HexFormat.of().formatHex(d)); // 5d41402abc4b2a76b9719d911017c592
<
! Passwords in MD5. Whole tables are already computed. | Contraseñas en MD5. Ya existen tablas enteras calculadas.
? You must check that a download was not altered by an attacker. MD5? | Debes comprobar que un atacante no alteró una descarga. ¿MD5?
+ No, use SHA-256 or a signature | No, usa SHA-256 o una firma
- Yes | Sí
- Yes, twice | Sí, dos veces
= Attackers can create collisions in MD5. | En MD5 se pueden fabricar colisiones.

# SHA
A family of hash functions. SHA-256 and SHA-3 are safe today, and SHA-1 is not. | Una familia de funciones hash. SHA-256 y SHA-3 son seguras hoy; SHA-1 no.
Used for integrity, signatures and identifiers of content. | Se usa para integridad, firmas e identificadores de contenido.
>java
var md = java.security.MessageDigest.getInstance("SHA-256");
var a = HexFormat.of().formatHex(md.digest("cat".getBytes()));
var b = HexFormat.of().formatHex(md.digest("cat!".getBytes()));
System.out.println(a.length() + " " + a.equals(b)); // 64 false
<
! hash(secret + message) as a signature. Use HMAC. | hash(secreto + mensaje) como firma. Usa HMAC.
? Can you get the input back from a SHA-256 hash? | ¿Puedes recuperar la entrada a partir de un hash SHA-256?
+ No, you can only guess and compare | No, solo adivinar y comparar
- Yes, with the key | Sí, con la clave
- Yes, in one second | Sí, en un segundo
= A hash has no key and does not go backwards. | Un hash no tiene clave ni vuelve atrás.

# bcrypt
A password function made to be slow. It includes a salt, and a cost that you raise with the years. | Una función para contraseñas hecha para ser lenta. Incluye una sal y un coste que subes con los años.
Each guess costs the attacker the same time. | Cada intento le cuesta ese tiempo al atacante.
>txt
$2b$12$R9h/cIPz0gi.URNNX3kh2OPST9/PgBkqquzi.Ss7KIUgO2t0jWMUW
 |  |  salt (22 characters) and hash
 |  cost: 2^12 rounds
<
! Passwords longer than 72 bytes. bcrypt ignores the rest. | Contraseñas de más de 72 bytes. bcrypt ignora el resto.
? Why does each password have a different salt? | ¿Por qué cada contraseña tiene una sal distinta?
+ Equal passwords give different hashes | Contraseñas iguales dan hashes distintos
- To shorten the hash | Para acortar el hash
- To recover it later | Para recuperarla después
= One precomputed table no longer serves for everyone. | Una tabla precalculada ya no sirve para todos.

# scrypt
A password function that also needs a lot of memory, which makes attacks with special hardware expensive. | Una función para contraseñas que además exige mucha memoria y encarece ataques con hardware especial.
Current guides prefer Argon2id first and scrypt when it is not available. | Las guías actuales prefieren Argon2id y scrypt si no está disponible.
! Raising the memory without testing. Ten sign-ins at once can fill the server. | Subir la memoria sin probar. Diez accesos a la vez pueden llenar el servidor.
? What does scrypt make expensive besides time? | ¿Qué encarece scrypt además del tiempo?
+ Memory | La memoria
- The network | La red
- The disk | El disco
= Graphics cards have many cores and little memory for each one. | Las tarjetas gráficas tienen muchos núcleos y poca memoria para cada uno.

# Gatekeeper
A separate component that checks and cleans requests before they reach the service with access to data. | Un componente aparte que comprueba y limpia peticiones antes de llegar al servicio con acceso a los datos.
If it is attacked, it holds no keys to the database. | Si lo atacan, no tiene claves de la base de datos.
! Giving it the same permissions as the service behind. | Darle los mismos permisos que al servicio de detrás.
? What should the gatekeeper know? | ¿Qué debe saber el gatekeeper?
+ Only how to validate and forward | Solo cómo validar y reenviar
- All passwords | Todas las contraseñas
- The full database | Toda la base de datos
= Its value is in having little to steal. | Su valor está en tener poco que robar.

# Testing
Checking automatically that the program does what it promises. Many small tests, fewer that join parts, and few complete ones. | Comprobar automáticamente que el programa hace lo que promete. Muchas pruebas pequeñas, menos que unen partes y pocas completas.
Tests let you change code without fear. | Las pruebas permiten cambiar código sin miedo.
! Chasing 100% coverage with tests that assert nothing. | Perseguir el 100% de cobertura con pruebas que no afirman nada.
? You found a bug. What do you write first? | Hallaste un error. ¿Qué escribes primero?
+ A test that fails because of it | Una prueba que falle por él
- The correction | La corrección
- An apology | Una disculpa
= You prove the cause, and it cannot return unnoticed. | Demuestras la causa y no puede volver sin que se note.

# Unit Testing
Checks a small piece alone, in milliseconds: given this, when that, then this result. | Comprueba una pieza pequeña y aislada, en milisegundos: dado esto, cuando aquello, entonces este resultado.
Test the edges: zero, one, many, empty, the limit. | Prueba los bordes: cero, uno, muchos, vacío, el límite.
>kt
fun discount(total: Int) = if (total >= 100) total / 10 else 0
check(discount(99) == 0)
check(discount(100) == 10)
println("both edges hold") // both edges hold
<
! Testing private details. Each cleanup breaks tests without breaking behaviour. | Probar detalles privados. Cada limpieza rompe pruebas sin romper el comportamiento.
? The rule is “from 100”. Which two values test it best? | La regla es «desde 100». ¿Qué dos valores la prueban mejor?
+ 99 and 100 | 99 y 100
- 5 and 5000 | 5 y 5000
- 100 and 200 | 100 y 200
= Mistakes hide exactly at the boundary. | Los errores se esconden justo en el límite.

# Integration Testing
Checks that parts work together: your code with a real database, queue or HTTP. | Comprueba que las partes funcionan juntas: tu código con una base, cola o HTTP reales.
Testcontainers starts a real PostgreSQL just for the test. | Testcontainers arranca un PostgreSQL real solo para la prueba.
! Using a different database in tests. Its SQL behaves in another way. | Usar otra base de datos en las pruebas. Su SQL se comporta distinto.
? Which error does only an integration test find? | ¿Qué error halla solo una prueba de integración?
+ A wrong column name in the SQL | Un nombre de columna erróneo en el SQL
- A wrong sum in a function | Una suma errónea en una función
- A spelling mistake in a comment | Una falta en un comentario
= Only a real database reads that SQL. | Solo una base real lee ese SQL.

# Functional Testing
Checks a complete behaviour from outside: “a customer can pay and receives a confirmation”. | Comprueba un comportamiento completo desde fuera: «un cliente puede pagar y recibe confirmación».
Few tests for the journeys that bring money. | Pocas pruebas para los recorridos que traen dinero.
! Waiting with sleep. The test is slow and still fails sometimes. Wait for a condition. | Esperar con sleep. La prueba es lenta y aún falla a veces. Espera una condición.
? A test fails one time in ten without changes. What do you do? | Una prueba falla una de cada diez veces sin cambios. ¿Qué haces?
+ Find the cause or remove it until fixed | Buscar la causa o retirarla hasta arreglarla
- Run it until it passes | Repetirla hasta que pase
- Ignore all tests | Ignorar todas las pruebas
= A test nobody believes protects nothing. | Una prueba en la que nadie cree no protege nada.

# CI / CD
Continuous integration builds and tests each change. Continuous delivery keeps it ready to publish, and deployment publishes it. | La integración continua construye y prueba cada cambio. La entrega continua lo deja listo y el despliegue lo publica.
Small, frequent releases are easier to understand and undo. | Las versiones pequeñas y frecuentes se entienden y deshacen mejor.
>txt
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: ./gradlew check
<
! Building again for each environment. Publish the same artefact you tested. | Construir otra vez para cada entorno. Publica el mismo artefacto que probaste.
? A release fails in production. What should you already have? | Una versión falla en producción. ¿Qué debes tener ya?
+ A quick way back to the previous one | Un regreso rápido a la anterior
- A meeting | Una reunión
- A new framework | Un framework nuevo
= Recover first, then investigate. | Primero recupera, luego investiga.
