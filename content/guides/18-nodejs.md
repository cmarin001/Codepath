# Introduction to Node.js
A program that runs JavaScript outside the browser. One thread attends many connections because it does not stand waiting. | Un programa que ejecuta JavaScript fuera del navegador. Un hilo atiende muchas conexiones porque no se queda esperando.
Good for APIs and real-time services that mostly wait for databases and networks. Heavy calculation is not its strength. | Bueno para APIs y servicios en tiempo real que sobre todo esperan bases de datos y redes. El cálculo pesado no es lo suyo.
>js
console.log(typeof process.version)     // string
setTimeout(() => console.log("later"), 10)
console.log("now")                      // now
<
! A long loop inside a request. Every other user waits until it ends. | Un bucle largo dentro de una petición. Los demás usuarios esperan hasta que acabe.
? Which service suits Node.js best? | ¿Qué servicio va mejor con Node.js?
+ A chat with thousands connected | Un chat con miles de conectados
- Video encoding | Codificar video
- Weather simulation | Simular el clima
= A chat waits a lot and calculates little. | Un chat espera mucho y calcula poco.

# Node.js vs Browser
The same language with different surroundings: the browser has the page and window; Node.js has files, processes and the network. | El mismo lenguaje con distinto entorno: el navegador tiene la página y window; Node.js, archivos, procesos y red.
In the browser the visitor chooses the version. On the server you do. | En el navegador la versión la elige el visitante. En el servidor, tú.
>js
console.log(typeof window)          // undefined
console.log(typeof process)         // object
console.log(typeof fetch)           // function
<
! Putting a secret key in code that goes to the browser. Anyone can read it. | Poner una clave secreta en código que va al navegador. Cualquiera puede leerla.
? Where may you use document? | ¿Dónde puedes usar document?
+ In the browser | En el navegador
- In Node.js
- In both | En ambos
= Node.js has no page to touch. | Node.js no tiene una página que tocar.

# Running Node.js Code
node file.js runs a file, node opens a console to try things, node -e runs one line. | node archivo.js ejecuta un archivo, node abre una consola para probar, node -e ejecuta una línea.
Use an LTS version in production: it receives repairs for about three years. | Usa una versión LTS en producción: recibe arreglos durante unos tres años.
>txt
$ node app.js 8080
$ node -e "console.log(2 ** 10)"
1024
$ node
> [1, 2, 3].map(n => n * 2)
[ 2, 4, 6 ]
<
! Everyone with another version. Write it in .nvmrc and in "engines". | Cada uno con otra versión. Escríbela en .nvmrc y en "engines".
? Which version do you put in production? | ¿Qué versión pones en producción?
+ The active LTS | La LTS activa
- The newest one, always | La más nueva, siempre
- The first you find | La primera que halles
= LTS means it will be repaired for years. | LTS significa que la repararán por años.

# Watch Mode and nodemon
Restarts the program when you save a file. Node.js does it with --watch; nodemon came before and has more options. | Reinicia el programa al guardar un archivo. Node.js lo hace con --watch; nodemon es anterior y tiene más opciones.
It is only for development. In production you restart on purpose. | Es solo para desarrollo. En producción se reinicia a propósito.
>txt
node --watch src/server.js
npx nodemon --watch src --ext js,json src/server.js
<
! Watching the folder where the program writes. It restarts forever. | Vigilar la carpeta donde escribe el programa. Se reinicia sin fin.
? What happens to data kept in variables on restart? | ¿Qué pasa al reiniciar con los datos en variables?
+ It is lost | Se pierden
- It stays | Se quedan
- It goes to disk | Van al disco
= The process is a new one. | El proceso es otro.

# Node.js Modules
Each file is a module with its own space. CommonJS uses require and module.exports; ES modules use import and export. | Cada archivo es un módulo con su propio espacio. CommonJS usa require y module.exports; los módulos ES usan import y export.
"type": "module" in package.json chooses ES. A module runs once and is then reused. | "type": "module" en package.json elige ES. Un módulo se ejecuta una vez y luego se reutiliza.
>js
import { basename } from "node:path"
const os = await import("node:os")               // loaded while running
console.log(basename("/srv/app.js"))             // app.js
console.log(typeof globalThis === typeof os)     // true
<
! Saving things on globalThis. Any file may change them and no test is isolated. | Guardar cosas en globalThis. Cualquier archivo las cambia y ninguna prueba queda aislada.
? Two files import the same module. How many times does it run? | Dos archivos importan el mismo módulo. ¿Cuántas veces se ejecuta?
+ Once | Una vez
- Twice | Dos veces
- Never | Nunca
= The second receives what is already loaded. | El segundo recibe lo ya cargado.

# npm
The store and manager of packages. npm install adds one, package.json says what you need and package-lock.json the exact versions. | La tienda y el gestor de paquetes. npm install añade uno, package.json dice qué necesitas y package-lock.json las versiones exactas.
In CI use npm ci: it installs exactly what the lock file says. | En CI usa npm ci: instala justo lo que dice el archivo de bloqueo.
>txt
npm install fastify            for running
npm install -D vitest          only for development
npm outdated                   what is behind
npm update                     inside the allowed range
npm audit                      known holes
<
! Not committing package-lock.json. Tomorrow another version is installed. | No subir package-lock.json. Mañana se instala otra versión.
? A package with one download a week looks perfect. What do you do before using it? | Un paquete con una descarga por semana parece perfecto. ¿Qué haces antes de usarlo?
+ Read its code and who keeps it | Leer su código y quién lo mantiene
- Install it at once | Instalarlo ya
- Install it as administrator | Instalarlo como administrador
= Its code will run with your permissions. | Su código correrá con tus permisos.

# npm Scripts and npx
"scripts" in package.json gives names to your commands: npm test, npm run build. npx runs a tool without installing it globally. | "scripts" en package.json da nombre a tus comandos: npm test, npm run build. npx ejecuta una herramienta sin instalarla globalmente.
Whoever arrives at the project knows how to start it by reading that list. | Quien llega al proyecto sabe arrancarlo leyendo esa lista.
>txt
"scripts": {
  "dev":   "node --watch src/server.js",
  "test":  "node --test",
  "check": "npm run lint && npm test"
}
npm run dev -- --port 4000        after -- goes to your program
<
! npx with a misspelled name. It downloads and runs whatever has that name. | npx con un nombre mal escrito. Descarga y ejecuta lo que tenga ese nombre.
? Where do scripts look for tools first? | ¿Dónde buscan primero los scripts las herramientas?
+ In node_modules/.bin | En node_modules/.bin
- On the desktop | En el escritorio
- On the internet | En internet
= So everyone uses the project’s version. | Así todos usan la versión del proyecto.

# npm Workspaces
Several packages in one repository, with a single install. They can use each other without publishing. | Varios paquetes en un repositorio, con una sola instalación. Se usan entre sí sin publicarse.
Good for an API, a page and the types they share. | Va bien para una API, una página y los tipos que comparten.
>txt
package.json            "workspaces": ["packages/*"]
packages/api/
packages/web/
packages/types/         imported by both

npm test --workspace packages/api
npm run build --workspaces
<
! Using a package you did not declare because another workspace installed it. It fails when separated. | Usar un paquete que no declaraste porque otro lo instaló. Falla al separarlos.
? You change packages/types. When does api see it? | Cambias packages/types. ¿Cuándo lo ve api?
+ At once, it is linked | Al instante, está enlazado
- After publishing it | Tras publicarlo
- The next day | Al día siguiente
= node_modules has a link to the folder. | node_modules tiene un enlace a la carpeta.

# Creating Packages
A folder with package.json: a name, a version, what it exports and which files are published. | Una carpeta con package.json: nombre, versión, qué exporta y qué archivos se publican.
Look at npm pack --dry-run before publishing: it lists what will leave your computer. | Mira npm pack --dry-run antes de publicar: lista lo que saldrá de tu computadora.
>txt
{
  "name": "@acme/money",
  "version": "1.2.0",
  "type": "module",
  "exports": "./dist/index.js",
  "files": ["dist"]
}
npm pack --dry-run
npm publish --access public
<
! Publishing the .env file. A published version may already have been copied. | Publicar el archivo .env. Una versión publicada puede ya estar copiada.
? What does "files" do? | ¿Qué hace "files"?
+ Limits what is published | Limita lo que se publica
- Deletes files | Borra archivos
- Lists the dependencies | Lista las dependencias
= A list of what is allowed is safer than one of what is not. | Una lista de lo permitido es más segura que una de lo prohibido.

# Async Programming
Starting something slow, going on, and coming back when it is ready. | Empezar algo lento, seguir, y volver cuando esté listo.
In Node.js files, networks and databases work this way. First came callbacks, then promises, then async/await. | En Node.js así funcionan archivos, redes y bases de datos. Primero hubo callbacks, luego promesas, luego async/await.
>js
const wait = ms => new Promise(r => setTimeout(r, ms))
const start = Date.now()
await Promise.all([wait(50), wait(50), wait(50)])
console.log(Date.now() - start < 120)     // true
<
! Waiting one by one for things that do not depend on each other. | Esperar una por una cosas que no dependen entre sí.
? Three independent calls of 100 ms. How long together? | Tres llamadas independientes de 100 ms. ¿Cuánto tardan juntas?
+ About 100 ms | Unos 100 ms
- 300 ms
- 33 ms
= All wait at the same time. | Todas esperan a la vez.

# Callbacks
A function you hand over to be called later. In Node.js the first parameter is the error. | Una función que entregas para que la llamen después. En Node.js el primer parámetro es el error.
Old libraries still use them. promisify turns them into promises. | Las bibliotecas antiguas aún los usan. promisify los convierte en promesas.
>js
import { promisify } from "node:util"
const half = (n, done) => n % 2 ? done(new Error("odd")) : done(null, n / 2)
half(8, (err, r) => console.log(err ? err.message : r))     // 4
console.log(await promisify(half)(10))                      // 5
<
! Ignoring err. The program goes on with an undefined result. | Ignorar err. El programa sigue con un resultado undefined.
? What do you look at first inside a callback? | ¿Qué miras primero dentro de un callback?
+ The error | El error
- The result | El resultado
- The date | La fecha
= If it exists, the result is not valid. | Si existe, el resultado no vale.

# Promises
An object that will bring a value or an error. then receives one and catch the other. | Un objeto que traerá un valor o un error. then recibe uno y catch el otro.
all waits for every one and fails with the first failure; allSettled tells you how each ended; race keeps the first. | all espera a todas y falla con el primer fallo; allSettled dice cómo acabó cada una; race se queda con la primera.
>js
const ok = Promise.resolve(1), bad = Promise.reject(new Error("x"))
const r = await Promise.allSettled([ok, bad])
console.log(r.map(x => x.status).join())     // fulfilled,rejected
console.log(await Promise.race([ok, new Promise(() => {})]))     // 1
<
! Forgetting to return the promise inside then. The next step does not wait. | Olvidar devolver la promesa dentro de then. El paso siguiente no espera.
? You send 5 emails and want to know which failed. Which one? | Envías 5 correos y quieres saber cuáles fallaron. ¿Cuál?
+ allSettled
- all
- race
= all stops telling you at the first error. | all deja de informarte al primer error.

# async/await
Promises written as if they were normal steps. await waits without blocking the others. | Promesas escritas como pasos normales. await espera sin bloquear a los demás.
Errors are caught with try and catch, as always. | Los errores se capturan con try y catch, como siempre.
>js
const price = async id => { if (id > 9) throw new Error("no such product"); return id * 10 }
console.log(await price(3))                                   // 30
try { await price(10) } catch (e) { console.log(e.message) }  // no such product
<
! list.forEach(async …). forEach does not wait. Use for…of or Promise.all. | list.forEach(async …). forEach no espera. Usa for…of o Promise.all.
? What does an async function always return? | ¿Qué devuelve siempre una función async?
+ A promise | Una promesa
- The plain value | El valor suelto
- undefined
= Even if you write return 5. | Aunque escribas return 5.

# Event Loop
The turn system of Node.js: it takes a finished task, runs its code to the end and takes the next. | El sistema de turnos de Node.js: toma una tarea terminada, ejecuta su código hasta el final y toma la siguiente.
Normal code goes first, then promises, then timers and the network. If one task takes long, everybody waits. | Primero va el código normal, luego las promesas, después temporizadores y red. Si una tarea tarda, todos esperan.
>js
setTimeout(() => console.log("timer"), 0)
Promise.resolve().then(() => console.log("promise"))
console.log("code")     // code
<
! JSON.parse of 200 MB in a request. The whole server stops. | JSON.parse de 200 MB en una petición. Se detiene todo el servidor.
? In what order does the example print? | ¿En qué orden imprime el ejemplo?
+ code, promise, timer
- timer, promise, code
- code, timer, promise
= Promises go before timers. | Las promesas van antes que los temporizadores.

# Node.js Timers
setTimeout runs something later, setInterval repeats it, setImmediate leaves it for the next turn and process.nextTick puts it before all. | setTimeout ejecuta algo después, setInterval lo repite, setImmediate lo deja para el turno siguiente y process.nextTick lo pone antes de todo.
The time is a minimum. If the thread is busy, it arrives late. | El tiempo es un mínimo. Si el hilo está ocupado, llega tarde.
>js
import { setTimeout as sleep } from "node:timers/promises"
let n = 0
const t = setInterval(() => n++, 10)
await sleep(100)
clearInterval(t)
console.log(n > 0)     // true
<
! setInterval with a task longer than its interval. They pile up. Schedule the next one at the end. | setInterval con una tarea más larga que el intervalo. Se acumulan. Programa la siguiente al final.
? What does timer.unref() do? | ¿Qué hace timer.unref()?
+ It does not keep the process alive | No mantiene vivo el proceso
- It cancels the timer | Cancela el temporizador
- It speeds it up | Lo acelera
= The program may end although it is pending. | El programa puede acabar aunque esté pendiente.

# Event Emitter
An object that announces things by name. Others subscribe with on or once. | Un objeto que anuncia cosas por nombre. Otros se suscriben con on u once.
Streams, servers and processes all work with it. Listeners run at once, in order. | Los streams, servidores y procesos funcionan con él. Quienes escuchan corren al momento y en orden.
>js
import { EventEmitter } from "node:events"
const shop = new EventEmitter()
shop.on("sale", n => console.log("sold " + n))
console.log(shop.emit("sale", 3))        // true
console.log(shop.emit("nothing"))        // false
<
! Emitting "error" when nobody listens. The process falls. | Emitir "error" sin que nadie escuche. El proceso cae.
? You add a listener on each request and never remove it. What happens? | Añades un oyente en cada petición y nunca lo quitas. ¿Qué pasa?
+ Memory grows | Crece la memoria
- Nothing | Nada
- It is faster | Va más rápido
= Node.js even warns you after ten. | Node.js incluso avisa al pasar de diez.

# Node.js Errors
Expected ones, such as “file not found”, are handled. Bugs, such as reading a property of undefined, are fixed. | Los esperados, como «archivo no encontrado», se atienden. Los fallos de programa, como leer una propiedad de undefined, se corrigen.
System errors carry a code: ENOENT, ECONNREFUSED, EADDRINUSE. Compare that and not the message. | Los del sistema traen un código: ENOENT, ECONNREFUSED, EADDRINUSE. Compara eso y no el mensaje.
>js
import { readFile } from "node:fs/promises"
try { await readFile("missing.txt") } catch (e) { console.log(e.code) }     // ENOENT
const e = new Error("order not saved", { cause: new Error("timeout") })
console.log(e.cause.message)     // timeout
<
! throw "failed" with a text. There is no stack trace. Throw an Error. | throw "failed" con un texto. No hay rastro. Lanza un Error.
? What does EADDRINUSE mean? | ¿Qué significa EADDRINUSE?
+ The port is already taken | El puerto ya está ocupado
- There is no internet | No hay internet
- The file is missing | Falta el archivo
= Another program, perhaps an old copy of yours, is listening. | Otro programa, quizá una copia vieja del tuyo, está escuchando.

# Handling Async Errors
try and catch only see an error if you wait for the promise there. | try y catch solo ven un error si esperas ahí la promesa.
Catch where you can do something about it. Otherwise let it rise to one common place. | Captura donde puedas hacer algo. Si no, déjalo subir a un lugar común.
>js
const fail = async () => { throw new Error("no network") }
const wrong = () => { try { return fail() } catch { return "saved" } }
const right = async () => { try { return await fail() } catch { return "saved" } }
console.log(await right())                                // saved
console.log(await wrong().catch(e => e.message))          // no network
<
! catch {} empty. The fault disappears and nobody knows. | catch {} vacío. El fallo desaparece y nadie se entera.
? Why did wrong not catch it? | ¿Por qué wrong no lo capturó?
+ It returned without await | Devolvió sin await
- The error was small | El error era pequeño
- catch needs a name | catch necesita un nombre
= It had already left the try when the promise failed. | Ya había salido del try cuando falló la promesa.

# Uncaught Exceptions
An error nobody caught ends the process. Since Node.js 15, so does a rejected promise without catch. | Un error que nadie capturó termina el proceso. Desde Node.js 15, también una promesa rechazada sin catch.
Write it down, leave and let something restart it: the state may be damaged. | Anótalo, sal y deja que algo lo reinicie: el estado puede estar dañado.
>txt
process.on("uncaughtException", err => {
  logger.fatal(err)
  process.exit(1)        // do not go on as if nothing had happened
})
<
! Using it to keep going. The server is alive but may give wrong answers. | Usarlo para seguir adelante. El servidor vive, pero puede dar respuestas erróneas.
? Who brings the process back? | ¿Quién levanta el proceso de nuevo?
+ A supervisor: systemd, Docker, Kubernetes | Un supervisor: systemd, Docker, Kubernetes
- The browser | El navegador
- npm install
= They watch it from outside. | Lo vigilan desde fuera.

# Stack Traces
The list of calls that led to the error, with file and line. Read it from the top. | La lista de llamadas que llevó al error, con archivo y línea. Léela desde arriba.
The first line of your own code is usually the place. With --enable-source-maps you see the TypeScript lines. | La primera línea de tu propio código suele ser el lugar. Con --enable-source-maps ves las líneas de TypeScript.
>js
function charge() { throw new Error("no card") }
function order() { charge() }
try { order() } catch (e) {
  const lines = e.stack.split("\n")
  console.log(lines[0])                        // Error: no card
  console.log(lines[1].includes("charge"))     // true
}
<
! Showing the trace to the user. It reveals paths and libraries. | Mostrar el rastro al usuario. Revela rutas y bibliotecas.
? The first lines are from node_modules. Where do you look? | Las primeras líneas son de node_modules. ¿Dónde miras?
+ At the first line that is mine | En la primera línea que sea mía
- At the last | En la última
- Inside Node.js | Dentro de Node.js
= Usually we called the library wrongly. | Normalmente llamamos mal a la biblioteca.

# Debugging Node.js
node --inspect opens a door for Chrome or VS Code: you stop at a line, look at values and go step by step. | node --inspect abre una puerta para Chrome o VS Code: te detienes en una línea, miras valores y avanzas paso a paso.
--inspect-brk stops at the first line. The word debugger stops where you write it. | --inspect-brk se detiene en la primera línea. La palabra debugger detiene donde la escribas.
>txt
node --inspect-brk src/server.js
Debugger listening on ws://127.0.0.1:9229/…
open chrome://inspect, or press F5 in VS Code
<
! --inspect=0.0.0.0 on a server. Whoever connects can run any code. | --inspect=0.0.0.0 en un servidor. Quien se conecte puede ejecutar cualquier código.
? What does a conditional breakpoint do? | ¿Qué hace un punto de parada condicional?
+ Stops only when something is true | Se detiene solo si algo se cumple
- Always stops | Se detiene siempre
- Prints everything | Lo imprime todo
= Perfect for order 7 among a thousand. | Perfecto para el pedido 7 entre mil.

# fs Module
Reads and writes files. Use node:fs/promises, which does not block. | Lee y escribe archivos. Usa node:fs/promises, que no bloquea.
The Sync versions stop everything: fine when starting, bad inside a request. | Las versiones Sync lo detienen todo: bien al arrancar, mal dentro de una petición.
>js
import { writeFile, readFile, rm } from "node:fs/promises"
await writeFile("note.txt", "hello\n")
await writeFile("note.txt", "bye\n", { flag: "a" })
console.log((await readFile("note.txt", "utf8")).split("\n").length)     // 3
await rm("note.txt")
<
! Asking if it exists and then opening it. It may vanish in between. Open it and handle the error. | Preguntar si existe y luego abrirlo. Puede desaparecer entre medias. Ábrelo y atiende el error.
? You do not give an encoding to readFile. What do you get? | No das codificación a readFile. ¿Qué recibes?
+ Bytes, a Buffer | Bytes, un Buffer
- A text | Un texto
- An error | Un error
= It cannot know whether it is a text or a photo. | No puede saber si es un texto o una foto.

# path Module
Builds and takes apart file paths, with the right bar for each system. | Construye y separa rutas, con la barra correcta de cada sistema.
A relative path starts where the program was launched, not where the file is. For that use import.meta.dirname. | Una ruta relativa parte de donde se lanzó el programa, no de donde está el archivo. Para eso usa import.meta.dirname.
>js
import { posix as path } from "node:path"
console.log(path.join("/srv", "app", "../logs"))     // /srv/logs
console.log(path.extname("photo.final.png"))         // .png
console.log(path.basename("/srv/a.txt", ".txt"))     // a
<
! Joining with + a name sent by the user. With ../../ they leave the folder. | Unir con + un nombre enviado por el usuario. Con ../../ sale de la carpeta.
? How do you make sure a path stays inside /uploads? | ¿Cómo aseguras que una ruta quede dentro de /uploads?
+ resolve it, then check how it begins | Resolverla y comprobar cómo empieza
- Trust the name | Fiarte del nombre
- Remove the dots by hand | Quitar los puntos a mano
= After resolving there are no tricks left. | Tras resolverla no quedan trucos.

# glob, globby and chokidar
glob finds files by pattern. globby adds conveniences such as several patterns. chokidar tells you when something changes. | glob encuentra archivos por patrón. globby añade comodidades como varios patrones. chokidar avisa cuando algo cambia.
Node.js 22 already has fs.glob, so you may not need a package. | Node.js 22 ya tiene fs.glob, así que quizá no necesites un paquete.
>txt
import { globby } from "globby"
const files = await globby(["src/**/*.js", "!**/*.test.js"])

import chokidar from "chokidar"
chokidar.watch("src").on("change", path => rebuild(path))
<
! Walking through node_modules. Exclude it or it takes minutes. | Recorrer node_modules. Exclúyela o tarda minutos.
? What does ** mean? | ¿Qué significa **?
+ Any number of folders | Cualquier número de carpetas
- Two letters | Dos letras
- Hidden files | Archivos ocultos
= One star does not go into folders. | Un solo asterisco no entra en carpetas.

# Node.js Streams
Data in pieces instead of all at once: reading, transforming and writing as it arrives. | Datos por trozos en vez de todo de golpe: leer, transformar y escribir según llega.
A file of 10 GB passes with little memory. pipeline joins the parts, handles errors and slows the source if needed. | Un archivo de 10 GB pasa con poca memoria. pipeline une las partes, atiende errores y frena el origen si hace falta.
>js
import { pipeline } from "node:stream/promises"
import { Readable } from "node:stream"
let out = ""
await pipeline(
  Readable.from(["a", "b", "c"]),
  async function* (src) { for await (const x of src) yield x.toUpperCase() },
  async src => { for await (const x of src) out += x })
console.log(out)     // ABC
<
! a.pipe(b) without handling errors. If a fails, b stays open. | a.pipe(b) sin atender errores. Si a falla, b queda abierto.
? The disk is slower than the network. What does pipeline do? | El disco es más lento que la red. ¿Qué hace pipeline?
+ Pauses the reading | Pausa la lectura
- Fills the memory | Llena la memoria
- Loses pieces | Pierde trozos
= It is called backpressure. | Se llama contrapresión.

# Common Built-in Modules
They come with Node.js: fs, path, http, crypto, os, url, util, events, stream, child_process. | Vienen con Node.js: fs, path, http, crypto, os, url, util, events, stream, child_process.
Look here before installing something. The prefix node: makes clear it is built in. | Mira aquí antes de instalar algo. El prefijo node: deja claro que viene incluido.
>js
import { createHash, randomUUID } from "node:crypto"
console.log(createHash("sha256").update("hi").digest("hex").slice(0, 8))     // 8f434346
console.log(randomUUID().length)                                             // 36
console.log(new URL("https://a.co/x?page=2").searchParams.get("page"))       // 2
<
! Math.random() for passwords or tokens. It can be guessed. Use crypto. | Math.random() para contraseñas o tokens. Se puede adivinar. Usa crypto.
? You need a unique identifier. What do you install? | Necesitas un identificador único. ¿Qué instalas?
+ Nothing, crypto has it | Nada, lo tiene crypto
- uuid, always | uuid, siempre
- A database | Una base de datos
= randomUUID is included. | randomUUID viene incluido.

# Command Line Apps
Programs used from the terminal. They receive arguments, write results to stdout and end with a code. | Programas que se usan desde la terminal. Reciben argumentos, escriben resultados en stdout y acaban con un código.
"bin" in package.json gives them a name so npx or an install can start them. | "bin" en package.json les da nombre para arrancarlos con npx o tras instalarlos.
>txt
#!/usr/bin/env node
// package.json:  "bin": { "resize": "./cli.js" }
$ resize photo.png --width 800
$ resize --help
<
! Deleting or overwriting without warning. Offer --dry-run. | Borrar o sobrescribir sin avisar. Ofrece --dry-run.
? What should --help do? | ¿Qué debe hacer --help?
+ Explain the use and end with 0 | Explicar el uso y acabar con 0
- Open the browser | Abrir el navegador
- End with an error | Acabar con error
= Asking for help is not a failure. | Pedir ayuda no es un fallo.

# Command Arguments in Node.js
process.argv has everything typed: node, the file and then your arguments. parseArgs understands options. | process.argv tiene todo lo escrito: node, el archivo y luego tus argumentos. parseArgs entiende opciones.
Commander adds subcommands and automatic help for larger programs. | Commander añade subcomandos y ayuda automática en programas mayores.
>js
import { parseArgs } from "node:util"
const { values, positionals } = parseArgs({
  args: ["photo.png", "--width", "800", "-v"],
  options: { width: { type: "string" }, verbose: { type: "boolean", short: "v" } },
  allowPositionals: true })
console.log(positionals[0], values.width, values.verbose)     // photo.png 800 true
<
! Using the width as a number. Everything arrives as text: convert and check it. | Usar width como número. Todo llega como texto: conviértelo y compruébalo.
? In process.argv, where does your first argument sit? | En process.argv, ¿dónde está tu primer argumento?
+ In place 2 | En el lugar 2
- In place 0 | En el lugar 0
- In place 1 | En el lugar 1
= 0 is node and 1 is the file. | El 0 es node y el 1 es el archivo.

# Environment Variables in Node.js
Settings that come from outside: process.env.PORT. They are always text. | Ajustes que vienen de fuera: process.env.PORT. Siempre son texto.
node --env-file=.env loads a file; dotenv did it before. Check them all when starting. | node --env-file=.env carga un archivo; antes lo hacía dotenv. Compruébalas todas al arrancar.
>js
process.env.DEBUG = false
console.log(process.env.DEBUG ? "on" : "off")     // on
const port = Number(process.env.PORT_X ?? 3000)
console.log(port)                                 // 3000
<
! Committing .env. Commit .env.example with no secrets. | Subir .env al repositorio. Sube .env.example sin secretos.
? Why did the example print “on”? | ¿Por qué el ejemplo imprimió «on»?
+ "false" is a text and counts as true | "false" es un texto y cuenta como verdadero
- DEBUG was not saved | DEBUG no se guardó
- Node.js failed | Falló Node.js
= Compare with === "true". | Compara con === "true".

# Standard Input and Output in Node.js
process.stdin is what enters, process.stdout the result and process.stderr the messages. | process.stdin es lo que entra, process.stdout el resultado y process.stderr los mensajes.
console.log writes to stdout and console.error to stderr. This way your program works in pipes. | console.log escribe en stdout y console.error en stderr. Así tu programa funciona en tuberías.
>txt
// upper.js
for await (const chunk of process.stdin) process.stdout.write(String(chunk).toUpperCase())

$ echo hello | node upper.js
HELLO
<
! Printing progress on stdout. It dirties the data of whoever uses the pipe. | Imprimir el progreso en stdout. Ensucia los datos de quien usa la tubería.
? How does process.stdout.write differ from console.log? | ¿En qué se diferencia process.stdout.write de console.log?
+ It does not add a new line | No añade salto de línea
- It writes to a file | Escribe en un archivo
- It is only for errors | Es solo para errores
= Useful for a dot that moves forward. | Útil para un punto que avanza.

# Exit Codes in Node.js
0 is success and another number is a failure. Set process.exitCode = 1 and let it end by itself. | 0 es éxito y otro número es fallo. Pon process.exitCode = 1 y deja que acabe solo.
process.exit() cuts at once, and what was still being written may be lost. | process.exit() corta al momento y puede perderse lo que aún se escribía.
>js
import { spawnSync } from "node:child_process"
const run = code => spawnSync(process.execPath, ["-e", code]).status
console.log(run("process.exitCode = 3"))           // 3
console.log(run("throw new Error('x')"))           // 1
<
! Printing an error and ending with 0. CI believes everything went well. | Imprimir un error y acabar con 0. CI cree que todo fue bien.
? A server receives SIGTERM. What should it do? | Un servidor recibe SIGTERM. ¿Qué debe hacer?
+ Stop accepting, finish and leave | Dejar de aceptar, terminar y salir
- Ignore it | Ignorarlo
- process.exit() at once | process.exit() al instante
= That way no request is cut in half. | Así ninguna petición queda a medias.

# Prompts and Inquirer
Ask the person at the terminal. readline brings the basics; Inquirer and @clack/prompts add lists and confirmations. | Preguntan a quien está en la terminal. readline trae lo básico; Inquirer y @clack/prompts añaden listas y confirmaciones.
Every question also needs an option, or the program cannot be used in CI. | Cada pregunta necesita también una opción, o el programa no se podrá usar en CI.
>txt
import { createInterface } from "node:readline/promises"
const rl = createInterface({ input: process.stdin, output: process.stdout })
const name = await rl.question("Project name? ")
rl.close()
<
! Asking without checking that there is a person. In CI it waits forever. | Preguntar sin comprobar que haya una persona. En CI espera para siempre.
? What says whether there is a real terminal? | ¿Qué indica si hay una terminal real?
+ process.stdin.isTTY
- process.argv
- process.pid
= In a pipe or in CI it is not true. | En una tubería o en CI no es verdadero.

# chalk, figlet and cli-progress
chalk gives colour, figlet makes large letters and cli-progress shows a bar. | chalk da color, figlet hace letras grandes y cli-progress muestra una barra.
They help people read. Node.js already has util.styleText for simple colours. | Ayudan a leer. Node.js ya trae util.styleText para colores simples.
>js
import { styleText } from "node:util"
const red = styleText("red", "Error", { validateStream: false })
console.log(red.length > 5)     // true
<
! Saying something only with colour. Not everyone sees it, and it is lost in a file. | Decir algo solo con color. No todos lo ven y se pierde en un archivo.
? What does the NO_COLOR variable ask for? | ¿Qué pide la variable NO_COLOR?
+ Text without colours | Texto sin colores
- A white screen | Pantalla blanca
- No output | Ninguna salida
= Good tools respect it. | Las buenas herramientas la respetan.

# Building and Consuming APIs in Node.js
You attend requests with a framework and call others with fetch. | Atiendes peticiones con un framework y llamas a otras con fetch.
Both directions need a check of the data, a time limit and a clear answer when something fails. | Ambos sentidos necesitan comprobar datos, un límite de tiempo y una respuesta clara cuando algo falla.
>js
import { createServer } from "node:http"
const server = createServer((req, res) => res.end(JSON.stringify({ path: req.url })))
await new Promise(r => server.listen(0, r))
const r = await fetch(`http://localhost:${server.address().port}/orders`, { signal: AbortSignal.timeout(2000) })
console.log((await r.json()).path)     // /orders
server.close()
<
! Returning the other API’s raw error to your user. | Devolver a tu usuario el error crudo de la otra API.
? The other API does not answer. What saves you? | La otra API no responde. ¿Qué te salva?
+ A time limit | Un límite de tiempo
- More memory | Más memoria
- Waiting | Esperar
= Without it, waiting requests pile up. | Sin él se acumulan peticiones esperando.

# http Module
The web server included in Node.js. Frameworks are built on top of it. | El servidor web incluido en Node.js. Los frameworks se construyen sobre él.
Good for learning and for something tiny. Routes, bodies and errors are all yours to write. | Bueno para aprender y para algo mínimo. Rutas, cuerpos y errores los escribes tú.
>js
import { createServer } from "node:http"
const s = createServer((req, res) => {
  if (req.url !== "/health") { res.writeHead(404); return res.end() }
  res.writeHead(200, { "Content-Type": "text/plain" }); res.end("ok")
})
await new Promise(r => s.listen(0, r))
const base = "http://localhost:" + s.address().port
console.log(await (await fetch(base + "/health")).text())     // ok
console.log((await fetch(base + "/x")).status)                // 404
s.close()
<
! Reading a body with no limit. Someone sends 5 GB and fills the memory. | Leer un cuerpo sin límite. Alguien envía 5 GB y llena la memoria.
? You forget res.end(). What does the client see? | Olvidas res.end(). ¿Qué ve el cliente?
+ It keeps waiting | Sigue esperando
- A 404 | Un 404
- An empty page at once | Una página vacía al instante
= The answer was never closed. | La respuesta nunca se cerró.

# Express.js
The best-known web framework for Node.js: routes and a chain of functions, the middleware. | El framework web más conocido de Node.js: rutas y una cadena de funciones, el middleware.
Simple and with thousands of additions. Order matters: each request goes through them one by one. | Simple y con miles de añadidos. El orden importa: cada petición los recorre uno a uno.
>txt
import express from "express"
const app = express()
app.use(express.json({ limit: "100kb" }))
app.get("/orders/:id", async (req, res) => {
  const order = await find(req.params.id)
  order ? res.json(order) : res.status(404).json({ error: "not found" })
})
app.use((err, req, res, next) => res.status(500).json({ error: "internal" }))
app.listen(3000)
<
! In Express 4, an async error does not reach the handler. Express 5 does send it there. | En Express 4, un error async no llega al manejador. Express 5 sí lo envía.
? Where does the error handler go? | ¿Dónde va el manejador de errores?
+ At the end, with four parameters | Al final, con cuatro parámetros
- At the start | Al principio
- In another project | En otro proyecto
= The four parameters are how Express recognises it. | Por los cuatro parámetros lo reconoce Express.

# Fastify
A quick framework that describes the data of each route with a schema. | Un framework rápido que describe los datos de cada ruta con un esquema.
With the schema it checks what enters and writes JSON faster. Its plugins keep their things apart. | Con el esquema comprueba lo que entra y escribe JSON más rápido. Sus plugins mantienen lo suyo aparte.
>txt
import Fastify from "fastify"
const app = Fastify({ logger: true })
app.post("/orders", {
  schema: { body: { type: "object", required: ["units"],
                    properties: { units: { type: "integer", minimum: 1 } } } }
}, async req => ({ saved: req.body.units }))
await app.listen({ port: 3000 })
<
! Choosing it for speed when the database is what takes 200 ms. | Elegirlo por velocidad cuando lo que tarda 200 ms es la base de datos.
? units: 0 arrives. What does it answer? | Llega units: 0. ¿Qué responde?
+ 400, without running your code | 400, sin ejecutar tu código
- 200
- 500
= The schema rejects it first. | El esquema lo rechaza antes.

# NestJS
A complete framework in TypeScript, with modules, controllers and injected services. It resembles Spring and Angular. | Un framework completo en TypeScript, con módulos, controladores y servicios inyectados. Se parece a Spring y Angular.
It gives a large team one way of doing things. For a small service it is a lot of structure. | Da a un equipo grande una sola forma de hacer las cosas. Para un servicio pequeño es mucha estructura.
>txt
@Controller("orders")
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Get(":id")
  find(@Param("id") id: string) { return this.orders.find(id) }
}
<
! Putting the business rules in the controller. They belong in the service. | Poner las reglas del negocio en el controlador. Van en el servicio.
? Who creates OrdersService? | ¿Quién crea OrdersService?
+ Nest, and hands it over | Nest, y lo entrega
- You, with new | Tú, con new
- The database | La base de datos
= That is dependency injection, and a test can pass another. | Eso es inyección de dependencias, y una prueba puede pasar otro.

# Hono
A small framework based on the standard Request and Response. | Un framework pequeño basado en los estándares Request y Response.
The same code runs in Node.js, Bun, Deno and Cloudflare Workers. | El mismo código corre en Node.js, Bun, Deno y Cloudflare Workers.
>txt
import { Hono } from "hono"
const app = new Hono()
app.get("/hello/:name", c => c.json({ hi: c.req.param("name") }))
export default app
<
! Using Node.js modules in code meant for other places. They may not exist there. | Usar módulos de Node.js en código pensado para otros sitios. Quizá no existan allí.
? Why does it move easily between platforms? | ¿Por qué se mueve fácil entre plataformas?
+ It uses web standards | Usa estándares web
- It is written in C | Está escrito en C
- It has no routes | No tiene rutas
= Every one of them understands Request and Response. | Todas entienden Request y Response.

# HTTP Clients: fetch, axios, ky and got
fetch comes included. axios, ky and got add retries, limits and automatic JSON. | fetch viene incluido. axios, ky y got añaden reintentos, límites y JSON automático.
fetch does not fail with a 404 or a 500: you have to look at ok. axios does throw. | fetch no falla con un 404 o un 500: debes mirar ok. axios sí lanza un error.
>js
import { createServer } from "node:http"
const s = createServer((_, res) => { res.statusCode = 500; res.end() })
await new Promise(r => s.listen(0, r))
const r = await fetch("http://localhost:" + s.address().port)
console.log(r.ok, r.status)     // false 500
s.close()
<
! Retrying a payment without an idempotency key. You may charge twice. | Reintentar un pago sin clave de idempotencia. Puedes cobrar dos veces.
? When does fetch throw an error? | ¿Cuándo lanza fetch un error?
+ When no answer arrives | Cuando no llega respuesta
- With a 404 | Con un 404
- With a 500 | Con un 500
= A 500 is still an answer. | Un 500 sigue siendo una respuesta.

# jsonwebtoken and Passport.js
jsonwebtoken signs and checks tokens. Passport joins login methods: password, Google, GitHub. | jsonwebtoken firma y comprueba tokens. Passport une formas de entrar: contraseña, Google, GitHub.
A token is signed, not hidden: anyone can read it. Give it a short life. | Un token está firmado, no oculto: cualquiera puede leerlo. Dale vida corta.
>js
const part = o => Buffer.from(JSON.stringify(o)).toString("base64url")
const token = part({ alg: "HS256" }) + "." + part({ sub: "ana" }) + ".signature"
console.log(JSON.parse(Buffer.from(token.split(".")[1], "base64url")).sub)     // ana
<
! Using decode instead of verify. decode does not look at the signature. | Usar decode en vez de verify. decode no mira la firma.
? May you put a password inside the token? | ¿Puedes poner una contraseña en el token?
+ No, it can be read | No, se puede leer
- Yes, it is encrypted | Sí, está cifrada
- Only at night | Solo de noche
= The example read it without any key. | El ejemplo lo leyó sin ninguna clave.

# Template Engines: ejs, pug and marko
They mix data with HTML on the server. ejs looks like HTML, pug uses indentation, marko sends the page in parts. | Mezclan datos con HTML en el servidor. ejs parece HTML, pug usa sangría, marko envía la página por partes.
Good for emails and simple pages that need no framework in the browser. | Buenos para correos y páginas simples que no necesitan framework en el navegador.
>txt
ejs      <h1>Hello <%= user.name %></h1>
pug      h1 Hello #{user.name}
marko    <h1>Hello ${input.user.name}</h1>
<
! <%- in ejs with a user’s text. It does not escape, and a script can enter. | <%- en ejs con texto de un usuario. No escapa, y puede entrar un script.
? What does “escape” do? | ¿Qué hace «escapar»?
+ Shows < as text and not as a tag | Muestra < como texto y no como etiqueta
- Closes the page | Cierra la página
- Removes the accents | Quita las tildes
= So a name with a script inside is only text. | Así un nombre con un script dentro es solo texto.

# Databases from Node.js
A driver speaks to the database, such as pg for PostgreSQL. Above it there may be a query builder or an ORM. | Un driver habla con la base, como pg para PostgreSQL. Encima puede haber un constructor de consultas o un ORM.
Create one pool when starting and share it. Send values apart from the SQL. | Crea un pool al arrancar y compártelo. Envía los valores aparte del SQL.
>txt
import pg from "pg"
const pool = new pg.Pool({ max: 10 })
const { rows } = await pool.query("select * from orders where id = $1", [id])
<
! Building the SQL with `${id}`. That opens the door to SQL injection. | Armar el SQL con `${id}`. Eso abre la puerta a la inyección SQL.
? Why a pool and not a connection per request? | ¿Por qué un pool y no una conexión por petición?
+ Opening one is slow and there is a limit | Abrir una es lento y hay un límite
- It is prettier | Es más bonito
- It encrypts data | Cifra los datos
= Connections are reused. | Las conexiones se reutilizan.

# Mongoose
Gives MongoDB documents a schema: types, checks and relations. | Da un esquema a los documentos de MongoDB: tipos, comprobaciones y relaciones.
The database accepts anything; Mongoose puts the order in your program. | La base acepta cualquier cosa; Mongoose pone el orden en tu programa.
>txt
const Order = mongoose.model("Order", new mongoose.Schema({
  customer: { type: String, required: true },
  cents:    { type: Number, min: 0 }
}, { timestamps: true }))

await Order.create({ customer: "ana", cents: 1999 })
const list = await Order.find({ customer: "ana" }).lean()
<
! populate inside a loop. It is one query for each document. | populate dentro de un bucle. Es una consulta por documento.
? What does lean() give? | ¿Qué da lean()?
+ Plain, lighter objects | Objetos simples y más ligeros
- Fewer documents | Menos documentos
- Documents in order | Documentos ordenados
= Use it when you only read. | Úsalo cuando solo lees.

# Prisma
You describe your tables in a file and it generates a client with types. | Describes tus tablas en un archivo y genera un cliente con tipos.
If you change a column, the code that used it stops compiling. It also creates migrations. | Si cambias una columna, el código que la usaba deja de compilar. También crea migraciones.
>txt
model Order {
  id     Int    @id @default(autoincrement())
  cents  Int
  user   User   @relation(fields: [userId], references: [id])
  userId Int
}

const orders = await prisma.order.findMany({ where: { cents: { gt: 1000 } }, include: { user: true } })
<
! Not reading the migration before applying it. Renaming may be written as delete and create. | No leer la migración antes de aplicarla. Renombrar puede escribirse como borrar y crear.
? What prevents one query per order when asking for its user? | ¿Qué evita una consulta por pedido al pedir su usuario?
+ include
- where
- id
= It brings the users together. | Trae los usuarios juntos.

# Drizzle and Knex
Knex builds SQL with functions. Drizzle does too, and derives the types from the tables you write in TypeScript. | Knex construye SQL con funciones. Drizzle también, y saca los tipos de las tablas que escribes en TypeScript.
They stay close to SQL: what you write is what is executed. | Se quedan cerca del SQL: lo que escribes es lo que se ejecuta.
>txt
// Knex
await knex("orders").where("cents", ">", 1000).orderBy("id").limit(10)
// Drizzle
await db.select().from(orders).where(gt(orders.cents, 1000)).orderBy(orders.id).limit(10)
<
! knex.raw with text from a user. Pass the values as parameters. | knex.raw con texto de un usuario. Pasa los valores como parámetros.
? You know SQL and want types without hiding it. Which one? | Sabes SQL y quieres tipos sin ocultarlo. ¿Cuál?
+ Drizzle
- Mongoose
- Express
= Its functions have the same names as SQL. | Sus funciones se llaman como en SQL.

# TypeORM and Sequelize
Classic ORMs: a class or model for each table, with methods to find and save. | ORM clásicos: una clase o modelo por tabla, con métodos para buscar y guardar.
You find them in many existing projects, TypeORM often beside NestJS. | Están en muchos proyectos existentes; TypeORM, a menudo junto a NestJS.
>txt
@Entity()
class Order {
  @PrimaryGeneratedColumn() id: number
  @Column() cents: number
  @ManyToOne(() => User) user: User
}
const list = await repo.find({ where: { cents: MoreThan(1000) }, relations: { user: true } })
<
! synchronize: true in production. It changes tables by itself and can delete columns. | synchronize: true en producción. Cambia tablas solo y puede borrar columnas.
? How should tables change in production? | ¿Cómo deben cambiar las tablas en producción?
+ With reviewed migrations | Con migraciones revisadas
- With synchronize | Con synchronize
- By hand, when it is urgent | A mano, si es urgente
= They leave a record and can be tested first. | Dejan registro y se pueden probar antes.

# Testing Node.js: node:test, Vitest and Jest
All three run tests. node:test comes included, Vitest is quick and understands TypeScript, Jest is the most widespread. | Los tres ejecutan pruebas. node:test viene incluido, Vitest es rápido y entiende TypeScript, Jest es el más extendido.
What matters is testing behaviour, whichever tool you use. | Lo que importa es probar el comportamiento, uses lo que uses.
>js
import assert from "node:assert/strict"
const total = items => items.reduce((n, i) => n + i.price * i.units, 0)
assert.equal(total([{ price: 5, units: 2 }]), 10)
assert.equal(total([]), 0)
console.log("both passed")     // both passed
<
! Replacing everything with mocks. The test only checks your imitation. | Reemplazar todo con simulaciones. La prueba solo comprueba tu imitación.
? You want tests without installing anything. Which one? | Quieres pruebas sin instalar nada. ¿Cuál?
+ node:test
- Jest
- Vitest
= Run it with node --test. | Se ejecuta con node --test.

# Playwright and Cypress
They drive a real browser: open the page, click, type and check what is seen. | Manejan un navegador real: abren la página, pulsan, escriben y comprueban lo que se ve.
Keep them for the few paths that must never break, such as paying. They are slower than the rest. | Resérvalos para los pocos caminos que nunca deben romperse, como pagar. Son más lentos que el resto.
>txt
test("a customer can pay", async ({ page }) => {
  await page.goto("/cart")
  await page.getByRole("button", { name: "Pay" }).click()
  await expect(page.getByText("Thank you")).toBeVisible()
})
<
! Fixed waits of 5 seconds. Wait for something to appear. | Esperas fijas de 5 segundos. Espera a que aparezca algo.
? How do you find a button in a lasting way? | ¿Cómo encuentras un botón de forma duradera?
+ By its role and name | Por su función y nombre
- By its CSS class | Por su clase CSS
- By its position | Por su posición
= It is what the user sees, and it survives a redesign. | Es lo que ve el usuario y sobrevive a un rediseño.

# Logging in Node.js: Winston and Morgan
Winston and pino write logs with levels and fields. Morgan writes a line per request in Express. | Winston y pino escriben registros con niveles y campos. Morgan escribe una línea por petición en Express.
Write JSON to stdout and let the platform collect it. Add an identifier for each request. | Escribe JSON en stdout y deja que la plataforma lo recoja. Añade un identificador por petición.
>txt
logger.info("order saved", { orderId: 7, requestId: "a1b2", ms: 34 })
{"level":"info","message":"order saved","orderId":7,"requestId":"a1b2","ms":34}
<
! Writing passwords, tokens or cards in the logs. | Escribir contraseñas, tokens o tarjetas en los registros.
? Why fields and not only a sentence? | ¿Por qué campos y no solo una frase?
+ You can search orderId = 7 | Puedes buscar orderId = 7
- It takes less space | Ocupa menos
- It is prettier | Es más bonito
= A machine can filter them. | Una máquina puede filtrarlos.

# Keep Node.js Running: pm2
pm2 keeps the process alive, starts one per core and gathers the logs. forever and nohup are simpler and older. | pm2 mantiene vivo el proceso, arranca uno por núcleo y reúne los registros. forever y nohup son más simples y antiguos.
In containers, Docker or Kubernetes already do that job. On a plain server, so does systemd. | En contenedores ya lo hacen Docker o Kubernetes. En un servidor simple, también systemd.
>txt
pm2 start src/server.js -i max --name shop
pm2 reload shop        one by one, without a cut
pm2 logs shop
pm2 startup && pm2 save
<
! Hiding a process that falls every five minutes. Restarting is not repairing. | Esconder un proceso que cae cada cinco minutos. Reiniciar no es reparar.
? Your app runs in Kubernetes. Do you need pm2? | Tu app corre en Kubernetes. ¿Necesitas pm2?
+ Normally not | Normalmente no
- Always | Siempre
- Only on Mondays | Solo los lunes
= Kubernetes restarts and multiplies it already. | Kubernetes ya la reinicia y la multiplica.

# Worker Threads
Other threads of JavaScript for heavy calculation, so the main one keeps attending. | Otros hilos de JavaScript para cálculos pesados, para que el principal siga atendiendo.
They talk by messages. For waiting on networks they are not needed. | Se hablan con mensajes. Para esperar redes no hacen falta.
>js
import { Worker } from "node:worker_threads"
const code = `const { parentPort, workerData } = require("node:worker_threads")
let s = 0; for (let i = 1; i <= workerData; i++) s += i; parentPort.postMessage(s)`
const w = new Worker(code, { eval: true, workerData: 1000 })
console.log(await new Promise(r => w.once("message", r)))     // 500500
<
! A new worker for each request. Creating one is expensive: use a pool such as piscina. | Un worker nuevo por petición. Crearlo es caro: usa un grupo como piscina.
? Which task deserves one? | ¿Qué tarea merece uno?
+ Resizing images | Cambiar el tamaño de imágenes
- Waiting for the database | Esperar la base de datos
- Reading a small file | Leer un archivo pequeño
= It uses the processor for a long time. | Ocupa el procesador mucho rato.

# Child Process and Cluster
child_process starts other programs. cluster starts several copies of your server that share a port. | child_process arranca otros programas. cluster arranca varias copias de tu servidor que comparten un puerto.
Each process has its own memory: what is kept in a variable is not shared. | Cada proceso tiene su memoria: lo guardado en una variable no se comparte.
>js
import { execFile } from "node:child_process"
import { promisify } from "node:util"
const { stdout } = await promisify(execFile)(process.execPath, ["-p", "6 * 7"])
console.log(stdout.trim())     // 42
<
! exec with text from a user. It goes through the shell and they can add ; rm. Use execFile. | exec con texto de un usuario. Pasa por la shell y puede añadir ; rm. Usa execFile.
? Sessions are in a variable and you use cluster. What happens? | Las sesiones están en una variable y usas cluster. ¿Qué pasa?
+ Users seem to log out at random | Los usuarios parecen salir al azar
- Nothing | Nada
- It is safer | Es más seguro
= Another copy attends them and does not know them. | Los atiende otra copia que no los conoce.

# Garbage Collection
V8, the engine, frees objects nobody can reach any more. Young ones are cleaned often, old ones less. | V8, el motor, libera los objetos que ya nadie alcanza. Los jóvenes se limpian a menudo; los viejos, menos.
Each cleaning can cause a short pause. Creating fewer temporary objects reduces them. | Cada limpieza puede causar una pausa corta. Crear menos objetos temporales las reduce.
>txt
node --trace-gc server.js
[1:0x…]  120 ms: Scavenge 18.2 (20.1) -> 16.9 (21.1) MB, 0.9 ms
[1:0x…]  980 ms: Mark-Compact 92.0 (96.4) -> 41.3 (60.0) MB, 6.1 ms
<
! Raising --max-old-space-size to cover a leak. It only falls later. | Subir --max-old-space-size para tapar una fuga. Solo cae más tarde.
? When may an object be freed? | ¿Cuándo se puede liberar un objeto?
+ When nothing refers to it | Cuando nada lo referencia
- After a minute | Tras un minuto
- When the function is long | Si la función es larga
= A single forgotten reference keeps it alive. | Una sola referencia olvidada lo mantiene vivo.

# Memory Leaks
Memory that keeps growing because something still holds old objects: caches without limit, listeners, timers. | Memoria que no deja de crecer porque algo retiene objetos viejos: cachés sin límite, oyentes, temporizadores.
Take two pictures of memory, minutes apart, and look at what grew. | Toma dos fotos de la memoria, con minutos de diferencia, y mira qué creció.
>js
const cache = new Map()
const put = (k, v) => { cache.set(k, v); if (cache.size > 100) cache.delete(cache.keys().next().value) }
for (let i = 0; i < 1000; i++) put(i, "x")
console.log(cache.size)     // 100
<
! A Map as a cache with no limit. After a week the process dies. | Un Map como caché sin límite. En una semana muere el proceso.
? Memory goes up and down like a saw but returns to the same floor. Is it a leak? | La memoria sube y baja como sierra y vuelve al mismo suelo. ¿Es una fuga?
+ No, that is normal cleaning | No, es la limpieza normal
- Yes | Sí
- The disk is failing | Falla el disco
= In a leak the floor goes up. | En una fuga sube el suelo.

# Application Performance Monitoring
APM follows each request in production: how long it took, in which query, with which error. | APM sigue cada petición en producción: cuánto tardó, en qué consulta, con qué error.
OpenTelemetry collects it in a standard way. In Node.js also watch the delay of the event loop. | OpenTelemetry lo recoge de forma estándar. En Node.js vigila también el retraso del event loop.
>js
import { monitorEventLoopDelay } from "node:perf_hooks"
const h = monitorEventLoopDelay({ resolution: 5 }); h.enable()
await new Promise(r => setTimeout(r, 30))
const end = Date.now() + 80; while (Date.now() < end);        // blocks on purpose
await new Promise(r => setTimeout(r, 30))
console.log(h.max / 1e6 > 40)     // true
<
! Looking only at the average. One in a hundred may wait ten seconds. | Mirar solo el promedio. Una de cada cien puede esperar diez segundos.
? Processor at 100 % and every route slow. What do you suspect? | Procesador al 100 % y todas las rutas lentas. ¿Qué sospechas?
+ Something blocks the event loop | Algo bloquea el event loop
- The visitor’s network | La red del visitante
- The colour of the page | El color de la página
= One thread attends them all. | Un hilo las atiende todas.
