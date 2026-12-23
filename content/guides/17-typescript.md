# Introduction to TypeScript
JavaScript with types. A compiler checks them and then removes them: what runs is JavaScript. | JavaScript con tipos. Un compilador los comprueba y luego los quita: lo que corre es JavaScript.
It finds a wrong name or a missing value while you write, not when a customer clicks. | Encuentra un nombre mal escrito o un valor que falta mientras escribes, no cuando un cliente pulsa.
>ts
const total = (price: number, units: number) => price * units
console.log(total(10, 3))     // 30
total("10", 3)                // error: a text is not a number
<
! Believing the types protect you at run time. Data from the network still needs checking. | Creer que los tipos protegen al ejecutar. Los datos de la red aún deben comprobarse.
? What is left of the types when the program runs? | ¿Qué queda de los tipos cuando corre el programa?
+ Nothing | Nada
- All of them | Todos
- Only the numbers | Solo los números
= They exist to help the compiler and the editor. | Existen para ayudar al compilador y al editor.

# TypeScript and JavaScript Together
Every valid JavaScript program is a starting point for TypeScript. A project can hold .js and .ts files side by side. | Todo programa JavaScript válido es un punto de partida para TypeScript. Un proyecto puede tener .js y .ts juntos.
You migrate file by file: allowJs lets both live together and checkJs reviews the old ones. | Se migra archivo a archivo: allowJs deja convivir a ambos y checkJs revisa los antiguos.
>js
// @ts-check
/** @param {number} n */
function double(n) { return n * 2 }
console.log(double(4))     // 8
<
! Converting everything in one weekend and silencing the errors with any. | Convertir todo en un fin de semana y callar los errores con any.
? A library has no types. Where do you look first? | Una biblioteca no trae tipos. ¿Dónde miras primero?
+ In an @types package | En un paquete @types
- In the browser | En el navegador
- In the database | En la base de datos
= The community publishes types for thousands of libraries there. | La comunidad publica ahí tipos para miles de bibliotecas.

# tsconfig.json
The settings of the compiler: which files, which version of JavaScript comes out and how strict it is. | La configuración del compilador: qué archivos, qué versión de JavaScript sale y cuán estricto es.
Turn on strict from day one. Adding it later means hundreds of errors at once. | Activa strict desde el primer día. Añadirlo después trae cientos de errores de golpe.
>txt
{
  "compilerOptions": {
    "strict": true,                  every safety check
    "target": "ES2022",              the JavaScript that comes out
    "module": "NodeNext",            how imports work
    "outDir": "dist",
    "noUncheckedIndexedAccess": true    list[0] may be missing
  },
  "include": ["src"]
}
<
! Copying a tsconfig from another project without knowing what each line does. | Copiar un tsconfig de otro proyecto sin saber qué hace cada línea.
? Which option finds “may be undefined” errors? | ¿Qué opción encuentra errores de «puede ser undefined»?
+ strict
- outDir
- include
= It includes strictNullChecks, the most useful check of all. | Incluye strictNullChecks, la comprobación más útil.

# Running TypeScript
tsc checks and writes JavaScript. tsx and ts-node run a file directly. Recent Node.js removes the types by itself. | tsc comprueba y escribe JavaScript. tsx y ts-node ejecutan un archivo directamente. Node.js reciente quita los tipos solo.
Most fast tools only remove types without checking them, so run tsc --noEmit in CI. | Casi todas las herramientas rápidas solo quitan tipos sin comprobarlos; ejecuta tsc --noEmit en CI.
>txt
npx tsc --noEmit        only check
npx tsc                 check and write dist/
npx tsx src/main.ts     run now, without checking
The TypeScript Playground (typescriptlang.org/play) runs in the browser
<
! Thinking the code is correct because tsx ran it. | Pensar que el código es correcto porque tsx lo ejecutó.
? Which command tells you if the types are right? | ¿Qué comando te dice si los tipos están bien?
+ tsc --noEmit
- tsx main.ts
- node main.js
= The others skip the check to go fast. | Los otros se saltan la comprobación para ir rápido.

# TypeScript Types
The basic ones: string, number, boolean, bigint and symbol. Object types, lists and functions are built with them. | Los básicos: string, number, boolean, bigint y symbol. Con ellos se construyen objetos, listas y funciones.
There is one number for whole and decimal values, so keep money in cents. | Hay un solo number para enteros y decimales; guarda el dinero en centavos.
>ts
const name: string = "Ana"
const cents: number = 1999
const paid: boolean = true
console.log(typeof name, typeof cents, typeof paid)     // string number boolean
console.log(0.1 + 0.2 === 0.3)                          // false
<
! Writing String or Number with a capital. Those are wrapper objects, not the simple values. | Escribir String o Number con mayúscula. Son objetos envoltorio, no los valores simples.
? Which type do you write for a name? | ¿Qué tipo escribes para un nombre?
+ string
- String
- text
= The lowercase one is the value itself. | El de minúscula es el valor en sí.

# null, undefined and void
undefined: nobody gave a value. null: somebody said there is none. void: a function that gives nothing back. | undefined: nadie dio un valor. null: alguien dijo que no hay. void: una función que no devuelve nada.
With strict, TypeScript makes you ask before you use a value that may be missing. | Con strict, TypeScript te obliga a preguntar antes de usar un valor que puede faltar.
>ts
const phones = new Map([["ana", "300"]])
const p = phones.get("luis")          // string or undefined
p.length                              // error: p may be undefined
console.log(p?.length ?? 0)           // 0
<
! Using the “or” operator for a default. It also replaces 0 and an empty text. ?? replaces only null and undefined. | Usar el operador «o» para un valor por defecto. También reemplaza 0 y el texto vacío. ?? solo reemplaza null y undefined.
? What does 0 ?? 5 give? | ¿Qué da 0 ?? 5?
+ 0
- 5
- undefined
= Zero is a real value, so it stays. | El cero es un valor real y se queda.

# any, unknown and never
any turns the checks off. unknown accepts anything but makes you check before use. never means “this cannot happen”. | any apaga las comprobaciones. unknown acepta todo pero te obliga a comprobar antes de usar. never significa «esto no puede pasar».
Type outside data as unknown. any spreads to everything it touches. | Da tipo unknown a los datos de fuera. any contagia todo lo que toca.
>ts
const data: unknown = JSON.parse('{"id":7}')
data.id                                                   // error: check it first
if (typeof data === "object" && data && "id" in data) console.log(data.id)     // 7
<
! Using any to finish quickly. The error comes back at run time with no warning. | Usar any para acabar pronto. El error vuelve al ejecutar y sin aviso.
? What type suits the body of a request you have not checked? | ¿Qué tipo va bien al cuerpo de una petición sin comprobar?
+ unknown
- any
- never
= It keeps you from trusting it by mistake. | Te impide confiar en él por error.

# Type Inference in TypeScript
The compiler works out most types from the value. You do not have to write them all. | El compilador deduce la mayoría de los tipos por el valor. No tienes que escribirlos todos.
Write types on parameters and public functions, and let it guess the rest. | Escribe tipos en parámetros y funciones públicas, y deja que adivine el resto.
>ts
let units = 3                 // number
units = "four"                // error
const prices = [10, 20].map(p => p * 2)     // number[]
console.log(prices.join())    // 20,40
<
! const list = [] with nothing inside. Tell it what will come: const list: string[] = []. | const list = [] sin nada dentro. Dile qué vendrá: const list: string[] = [].
? Where is a written type most useful? | ¿Dónde es más útil un tipo escrito?
+ In the parameters of a function | En los parámetros de una función
- In let n = 3 | En let n = 3
- In a comment | En un comentario
= There is no value there to learn from. | Ahí no hay un valor del que aprender.

# Object Types
Describe which properties an object has. ? marks one that may be missing and readonly one that cannot be reassigned. | Describen qué propiedades tiene un objeto. ? marca una que puede faltar y readonly una que no se reasigna.
Give the shape a name when you use it twice. | Pon nombre a la forma cuando la uses dos veces.
>ts
type User = { readonly id: number; name: string; phone?: string }
const u: User = { id: 1, name: "Ana" }
u.name = "Eva"
u.id = 2                          // error: readonly
console.log(u.name, u.phone)     // Eva undefined
<
! Thinking readonly protects at run time or inside nested objects. It does neither. | Pensar que readonly protege al ejecutar o en objetos internos. No hace ninguna de las dos.
? What does phone?: string say? | ¿Qué dice phone?: string?
+ It may be missing | Puede faltar
- It is a question | Es una pregunta
- It is always empty | Siempre está vacío
= Reading it gives a text or undefined. | Leerlo da un texto o undefined.

# Arrays and Tuples in TypeScript
number[] is a list of any length. [string, number] is a tuple: exactly two places, each with its type. | number[] es una lista de cualquier largo. [string, number] es una tupla: dos lugares exactos, cada uno con su tipo.
Tuples suit small pairs. For three or more things, an object with names reads better. | Las tuplas van bien para pares pequeños. Con tres o más cosas se lee mejor un objeto con nombres.
>ts
const point: [string, number] = ["Cali", 30]
const [city, degrees] = point
console.log(city, degrees + 1)     // Cali 31
const bad: [string, number] = [30, "Cali"]     // error
<
! Trusting list[10]. The type says number even if the list has two. | Fiarse de list[10]. El tipo dice number aunque la lista tenga dos.
? Which option makes list[0] “number or undefined”? | ¿Qué opción hace que list[0] sea «number o undefined»?
+ noUncheckedIndexedAccess
- target
- outDir
= strict does not include it. | strict no la incluye.

# TypeScript Enums
A fixed set of names. Unlike other types, an enum stays in the program as an object. | Un conjunto fijo de nombres. A diferencia de otros tipos, un enum queda en el programa como objeto.
Many teams prefer literal types: they weigh nothing and look the same in JSON. | Muchos equipos prefieren tipos literales: no pesan nada y se ven igual en JSON.
>ts
enum Status { Paid = "PAID", Sent = "SENT" }
console.log(Status.Paid)                  // PAID
const s: Status = "PAID"                  // error: wants Status.Paid
<
! Enums without values. They number themselves 0, 1, 2 and change if somebody inserts one. | Enums sin valores. Se numeran 0, 1, 2 y cambian si alguien inserta uno.
? What is a light alternative? | ¿Cuál es una alternativa ligera?
+ A union of literal texts | Una unión de textos literales
- any
- One class per value | Una clase por valor
= It has the same safety and leaves no code behind. | Da la misma seguridad y no deja código.

# Literal Types
A type with one exact value, such as "GET" or 200. Joined with a bar, they form a closed list. | Un tipo con un valor exacto, como "GET" o 200. Unidos con una barra forman una lista cerrada.
The editor offers you the options and a typing mistake becomes an error. | El editor te ofrece las opciones y un error de escritura pasa a ser un error de compilación.
>ts
type Method = "GET" | "POST"
const call = (m: Method) => m.toLowerCase()
console.log(call("GET"))     // get
call("GTE")                  // error
<
! let m = "GET" and then call(m). let widens it to string. Use const. | let m = "GET" y luego call(m). let lo amplía a string. Usa const.
? What type does const m = "GET" have? | ¿Qué tipo tiene const m = "GET"?
+ "GET"
- string
- any
= It cannot change, so the exact value is known. | No puede cambiar, así que se sabe el valor exacto.

# Typing Functions
Write the type of each parameter and, on public functions, of the result. | Escribe el tipo de cada parámetro y, en funciones públicas, del resultado.
The sign ? marks an optional parameter, = gives a default and ... collects the rest. | El signo ? marca un parámetro opcional, = da un valor por defecto y ... recoge el resto.
>ts
function greet(name: string, hello = "Hi"): string { return `${hello}, ${name}` }
const sum = (...n: number[]) => n.reduce((a, b) => a + b, 0)
console.log(greet("Ana"))       // Hi, Ana
console.log(sum(1, 2, 3))       // 6
<
! Four parameters of the same type. The compiler does not notice if you swap two. Pass an object. | Cuatro parámetros del mismo tipo. El compilador no nota si cambias dos. Pasa un objeto.
? Why write the result type of a public function? | ¿Por qué escribir el tipo de resultado de una función pública?
+ A change inside cannot alter it unnoticed | Un cambio interno no lo altera sin avisar
- It runs faster | Corre más rápido
- It is compulsory | Es obligatorio
= The error appears in the function and not in fifty callers. | El error aparece en la función y no en cincuenta que la llaman.

# Function Overloading
Several signatures for one function: with this input you get this, with that one you get that. | Varias firmas para una función: con esta entrada obtienes esto, con aquella, aquello.
Only one body is written, and it must handle every case. | Se escribe un solo cuerpo, que debe tratar todos los casos.
>ts
function size(x: string): number
function size(x: string[]): number[]
function size(x: string | string[]) { return typeof x === "string" ? x.length : x.map(t => t.length) }
console.log(size("four"))                // 4
console.log(size(["a", "bb"]).join())    // 1,2
<
! Overloads when a union would do. If the result has the same type, you do not need them. | Sobrecargas cuando bastaba una unión. Si el resultado es del mismo tipo, no las necesitas.
? When are they worth it? | ¿Cuándo valen la pena?
+ The result type depends on the input | El tipo del resultado depende de la entrada
- The function is long | La función es larga
- There are two parameters | Hay dos parámetros
= Then the caller receives the precise type. | Así quien llama recibe el tipo exacto.

# TypeScript Interfaces
A named shape of an object: a contract. extends adds to another one. | Una forma de objeto con nombre: un contrato. extends amplía otra.
Anything with those properties fits, even without saying so. | Todo lo que tenga esas propiedades encaja, aunque no lo diga.
>ts
interface Animal { name: string }
interface Dog extends Animal { bark(): string }
const rex: Dog = { name: "Rex", bark: () => "Woof" }
const greet = (a: Animal) => "Hi " + a.name
console.log(greet(rex), rex.bark())     // Hi Rex Woof
<
! An I in front of every name and one interface per class just out of habit. | Una I delante de cada nombre y una interfaz por clase solo por costumbre.
? You declare the same interface twice. What happens? | Declaras dos veces la misma interfaz. ¿Qué pasa?
+ They are merged | Se fusionan
- An error | Un error
- The last one wins | Gana la última
= Libraries use this so you can add properties. | Las bibliotecas lo usan para que añadas propiedades.

# Types vs Interfaces
Both describe objects. type can also name unions, tuples and functions. interface can be merged and extended. | Ambos describen objetos. type además nombra uniones, tuplas y funciones. interface se fusiona y se amplía.
Choose one habit for the team: for example, interface for objects and type for the rest. | Elijan una costumbre en el equipo: por ejemplo, interface para objetos y type para el resto.
>ts
interface Point { x: number; y: number }
type Id = string | number
type Point3 = Point & { z: number }
const p: Point3 = { x: 1, y: 2, z: 3 }
const id: Id = "a7"
console.log(p.x + p.y + p.z, id)     // 6 a7
<
! Long debates about it. The difference is small. | Largos debates sobre ello. La diferencia es pequeña.
? Which one can name “text or number”? | ¿Cuál puede nombrar «texto o número»?
+ type
- interface
- Both | Ambos
= An interface always describes an object. | Una interfaz siempre describe un objeto.

# Union Types
A value that is one of several types, written with a vertical bar. | Un valor que es de uno de varios tipos; se escribe con una barra vertical.
With a common field that names each case, the compiler knows which one you have. | Con un campo común que nombra cada caso, el compilador sabe cuál tienes.
>ts
type Payment = { kind: "card"; last4: string } | { kind: "cash"; paid: number }
function show(p: Payment) {
  if (p.kind === "card") return "**** " + p.last4
  return "cash " + p.paid
}
console.log(show({ kind: "card", last4: "4242" }))     // **** 4242
<
! One object with everything optional. Nobody knows which combinations are valid. | Un objeto con todo opcional. Nadie sabe qué combinaciones son válidas.
? What do you call the kind field? | ¿Cómo se llama el campo kind?
+ The discriminant | El discriminante
- The key | La clave
- The index | El índice
= It tells the cases apart. | Distingue los casos.

# Intersection Types
Joins types with &: the value must have everything from all of them. | Une tipos con &: el valor debe tener todo lo de cada uno.
Handy for adding common fields, such as dates, to different objects. | Útil para añadir campos comunes, como fechas, a objetos distintos.
>ts
type Dated = { createdAt: string }
type Note = { text: string }
const n: Note & Dated = { text: "hi", createdAt: "2026-01-02" }
console.log(n.text, n.createdAt)     // hi 2026-01-02
const m: Note & Dated = { text: "hi" }     // error: no date
<
! Joining types with the same field and different types. The field becomes never. | Unir tipos con el mismo campo y tipos distintos. El campo pasa a ser never.
? What is string & number? | ¿Qué es string & number?
+ never
- A text with digits | Un texto con dígitos
- any
= No value is both things. | Ningún valor es ambas cosas.

# Type Narrowing
After a check, the compiler knows more. typeof, instanceof, in, === and truthiness make the type smaller. | Tras una comprobación, el compilador sabe más. typeof, instanceof, in, === y la veracidad reducen el tipo.
Return early in the odd cases and the rest of the function is simple. | Sal pronto en los casos raros y el resto de la función queda simple.
>ts
function text(v: string | Date | null) {
  if (!v) return "nothing"
  if (v instanceof Date) return String(v.getUTCFullYear())
  return v.toUpperCase()
}
console.log(text(null), text(new Date(0)), text("ok"))     // nothing 1970 OK
<
! typeof x === "object" to rule out null. typeof null is also "object". | typeof x === "object" para descartar null. typeof null también es "object".
? if (count) when count may be number or undefined: which valid value is lost? | if (count) con count que puede ser number o undefined: ¿qué valor válido se pierde?
+ 0
- 1
- undefined
= Zero counts as false. Compare with undefined. | El cero cuenta como falso. Compara con undefined.

# Type Predicates
A function that answers yes or no and teaches the compiler something: x is User. | Una función que responde sí o no y le enseña algo al compilador: x is User.
You write the check once and use it in filters and at the entrance of data. | Escribes la comprobación una vez y la usas en filtros y a la entrada de los datos.
>ts
type User = { name: string }
const isUser = (x: unknown): x is User =>
  typeof x === "object" && x !== null && "name" in x && typeof x.name === "string"
const found = [{ name: "Ana" }, 7, null].filter(isUser)
console.log(found.map(u => u.name).join())     // Ana
<
! A predicate that checks too little. The compiler believes you without looking. | Un predicado que comprueba poco. El compilador te cree sin mirar.
? Who guarantees the predicate is right? | ¿Quién garantiza que el predicado es correcto?
+ You, with a test | Tú, con una prueba
- The compiler | El compilador
- The browser | El navegador
= It is a promise, so check it. | Es una promesa, así que compruébala.

# Type Assertions
value as Type tells the compiler “trust me”. value! says “it is not null”. Neither checks anything. | valor as Tipo le dice al compilador «confía en mí». valor! dice «no es null». Ninguno comprueba nada.
Each one is a place where an error can hide. Prefer a check. | Cada uno es un lugar donde puede esconderse un error. Prefiere una comprobación.
>ts
type User = { name: string }
const u = JSON.parse("{}") as User
console.log(u.name)                  // undefined
const n = "5" as number              // error: too different
<
! as unknown as X to make the error go away. | as unknown as X para que desaparezca el error.
? u has type User and u.name is undefined. Why? | u es de tipo User y u.name es undefined. ¿Por qué?
+ as did not check the data | as no comprobó los datos
- JSON is broken | JSON está roto
- strict failed | Falló strict
= Use a validator such as Zod at the entrance. | Usa un validador como Zod en la entrada.

# as const and satisfies
as const freezes the type to its exact values. satisfies checks against a type without losing the detail. | as const congela el tipo en sus valores exactos. satisfies comprueba contra un tipo sin perder el detalle.
Good for configuration: you get the check and the exact names. | Ideal para configuración: tienes la comprobación y los nombres exactos.
>ts
const roles = ["admin", "guest"] as const
type Role = (typeof roles)[number]
const r: Role = "boss"                       // error
const ports = { web: 80, db: 5432 } satisfies Record<string, number>
console.log(roles.length, ports.db)          // 2 5432
<
! Writing const ports: Record<string, number>. Then ports.wbe is accepted. | Escribir const ports: Record<string, number>. Entonces se acepta ports.wbe.
? Does as const stop changes at run time? | ¿Impide as const cambios al ejecutar?
+ No, only while compiling | No, solo al compilar
- Yes, always | Sí, siempre
- Only in lists | Solo en listas
= For that there is Object.freeze. | Para eso está Object.freeze.

# Type Compatibility
TypeScript compares shapes, not names. If it has what is needed, it fits. | TypeScript compara formas, no nombres. Si tiene lo necesario, encaja.
Two types that look alike can be swapped by mistake, such as two ids. A brand tells them apart. | Dos tipos parecidos se pueden intercambiar por error, como dos ids. Una marca los distingue.
>ts
type UserId = string & { readonly brand: "user" }
type OrderId = string & { readonly brand: "order" }
const load = (id: UserId) => "user " + id
console.log(load("u1" as UserId))     // user u1
load("o1" as OrderId)                 // error
<
! Being surprised that an object with extra properties is accepted. Only direct literals are checked for that. | Sorprenderse de que se acepte un objeto con propiedades de más. Eso solo se revisa en literales directos.
? class A { x = 1 } and class B { x = 1 }. Does a B fit where an A is asked for? | class A { x = 1 } y class B { x = 1 }. ¿Encaja un B donde piden un A?
+ Yes, same shape | Sí, misma forma
- No, another name | No, otro nombre
- Only with extends | Solo con extends
= This is called structural typing. | Se llama tipado estructural.

# keyof and typeof
typeof takes the type of a value. keyof gives the names of its properties as a union. | typeof toma el tipo de un valor. keyof da los nombres de sus propiedades como unión.
You write the list once and the type follows it. | Escribes la lista una vez y el tipo la sigue.
>ts
const prices = { tea: 3, coffee: 5 }
type Drink = keyof typeof prices          // "tea" | "coffee"
const price = (d: Drink) => prices[d]
console.log(price("tea"))                 // 3
price("milk")                             // error
<
! Copying the names by hand into another type. One day they stop matching. | Copiar los nombres a mano en otro tipo. Un día dejan de coincidir.
? You add juice to prices. What must you change in Drink? | Añades juice a prices. ¿Qué debes cambiar en Drink?
+ Nothing | Nada
- Add "juice" | Añadir "juice"
- Delete it | Borrarlo
= It is calculated from the object. | Se calcula a partir del objeto.

# Hybrid Types
Something that is a function and also has properties. | Algo que es una función y además tiene propiedades.
You meet them in old libraries, such as jQuery: $() and $.ajax. In new code, an object is clearer. | Aparecen en bibliotecas antiguas, como jQuery: $() y $.ajax. En código nuevo es más claro un objeto.
>ts
interface Counter { (): number; reset(): void }
let n = 0
const next: Counter = Object.assign(() => ++n, { reset: () => { n = 0 } })
next(); next()
console.log(next())     // 3
next.reset()
console.log(next())     // 1
<
! Designing your own API like this to save a few letters. | Diseñar así tu propia API para ahorrar unas letras.
? In the interface, what does (): number mean? | En la interfaz, ¿qué significa (): number?
+ It can be called | Se puede llamar
- It has no name | No tiene nombre
- It is empty | Está vacía
= It is a call signature. | Es una firma de llamada.

# TypeScript Classes
Classes with typed fields. private and protected limit access, and the constructor can declare fields. | Clases con campos tipados. private y protected limitan el acceso, y el constructor puede declarar campos.
TypeScript’s private disappears when it runs. JavaScript’s #field is truly private. | El private de TypeScript desaparece al ejecutar. El #campo de JavaScript sí es privado.
>ts
class Account {
  #balance = 0
  constructor(readonly owner: string) {}
  deposit(n: number) { this.#balance += n; return this }
  get balance() { return this.#balance }
}
console.log(new Account("Ana").deposit(50).balance)     // 50
<
! A class with only data and no behaviour. A type is enough. | Una clase con solo datos y sin comportamiento. Basta un tipo.
? Which one is hidden also at run time? | ¿Cuál queda oculto también al ejecutar?
+ #balance
- private balance
- readonly balance
= The engine itself forbids it. | Lo prohíbe el propio motor.

# Abstract Classes and Overriding in TypeScript
An abstract class leaves gaps for its children to fill. override says you replace a parent method on purpose. | Una clase abstracta deja huecos que llenan sus hijas. override dice que reemplazas un método a propósito.
With noImplicitOverride, renaming a method in the parent shows you every child. | Con noImplicitOverride, renombrar un método en el padre te muestra todas las hijas.
>ts
abstract class Report {
  abstract body(): string
  print() { return "== " + this.body() }
}
class Sales extends Report { override body() { return "sales" } }
console.log(new Sales().print())     // == sales
new Report()                         // error: abstract
<
! Many levels of inheritance. Pass a function or an object instead. | Muchos niveles de herencia. Pasa una función o un objeto.
? What happens if the child does not write body()? | ¿Qué pasa si la hija no escribe body()?
+ It does not compile | No compila
- It prints nothing | No imprime nada
- It uses the parent’s | Usa el del padre
= The parent has none to give. | El padre no tiene ninguno que dar.

# Decorators
A function that wraps a class or method when it is declared, written with @. | Una función que envuelve una clase o método al declararse; se escribe con @.
NestJS, Angular and TypeORM use them for routes, injection and columns. | NestJS, Angular y TypeORM los usan para rutas, inyección y columnas.
>ts
function loud(fn: (this: Greeter, n: string) => string, _: ClassMethodDecoratorContext) {
  return function (this: Greeter, n: string) { return fn.call(this, n).toUpperCase() }
}
class Greeter { @loud hi(n: string) { return "hi " + n } }
console.log(new Greeter().hi("ana"))     // HI ANA
<
! Mixing the old kind (experimentalDecorators) with the standard one. They receive different parameters. | Mezclar los antiguos (experimentalDecorators) con los estándar. Reciben parámetros distintos.
? When does a decorator run? | ¿Cuándo se ejecuta un decorador?
+ When the class is defined | Al definir la clase
- On each call | En cada llamada
- When compiling | Al compilar
= What runs on each call is the function it returns. | En cada llamada corre la función que devuelve.

# TypeScript Generics
A type with a gap to be filled: Box<T>. The compiler fills it with what you pass. | Un tipo con un hueco por llenar: Box<T>. El compilador lo llena con lo que pasas.
One function works for many types without losing which one it is. | Una función sirve para muchos tipos sin perder cuál es.
>ts
const first = <T>(list: T[]): T | undefined => list[0]
console.log(first(["a", "b"])?.toUpperCase())     // A
console.log(first([7, 8])?.toFixed(1))            // 7.0
<
! A T that appears only once. It joins nothing and is not needed. | Una T que aparece una sola vez. No une nada y sobra.
? Why not first(list: any[]): any? | ¿Por qué no first(list: any[]): any?
+ The type of the element is lost | Se pierde el tipo del elemento
- It is slower | Es más lento
- It does not compile | No compila
= After any, no error is found. | Después de any ya no se encuentra ningún error.

# Generic Constraints
T extends Something limits which types may fill the gap, so you can use what they have in common. | T extends Algo limita qué tipos llenan el hueco, y así puedes usar lo que tienen en común.
K extends keyof T is the classic one: only existing names are accepted. | K extends keyof T es la clásica: solo se aceptan nombres que existen.
>ts
const get = <T, K extends keyof T>(o: T, k: K) => o[k]
const user = { name: "Ana", age: 30 }
console.log(get(user, "age") + 1)     // 31
get(user, "agee")                     // error
<
! Constraining more than you use. If you only need id, ask only for { id: string }. | Limitar más de lo que usas. Si solo necesitas id, pide solo { id: string }.
? Inside the function you want list.length. What do you write? | Dentro de la función quieres x.length. ¿Qué escribes?
+ T extends { length: number }
- T extends any
- T = length
= Texts and lists both satisfy it. | Lo cumplen textos y listas.

# Utility Types
Ready-made types that transform others: Partial, Pick, Omit, Record, ReturnType and more. | Tipos ya hechos que transforman otros: Partial, Pick, Omit, Record, ReturnType y más.
You write one type and derive the rest: the one for creating, for editing, for showing. | Escribes un tipo y derivas los demás: el de crear, el de editar, el de mostrar.
>ts
type User = { id: number; name: string; email: string }
type NewUser = Omit<User, "id">
type EditUser = Partial<NewUser>
const change: EditUser = { name: "Eva" }
console.log(Object.keys(change).join())     // name
<
! Chains of five utilities that nobody can read. Write the type by hand. | Cadenas de cinco utilidades que nadie lee. Escribe el tipo a mano.
? User gains a phone field. What happens to NewUser? | User gana un campo phone. ¿Qué pasa con NewUser?
+ It gains it too | También lo gana
- Nothing | Nada
- It breaks | Se rompe
= It is calculated from User. | Se calcula a partir de User.

# Partial, Readonly and Record
Partial makes everything optional, Readonly forbids reassigning, Record<K, V> describes a dictionary. | Partial hace todo opcional, Readonly prohíbe reasignar, Record<K, V> describe un diccionario.
Record with a closed list of keys forces you to fill them all. | Record con una lista cerrada de claves te obliga a llenarlas todas.
>ts
type Status = "paid" | "sent"
const label: Record<Status, string> = { paid: "Paid", sent: "On its way" }
console.log(label.sent)                                   // On its way
const missing: Record<Status, string> = { paid: "Paid" }  // error: sent
<
! Partial to create something. You accept incomplete objects without noticing. | Partial para crear algo. Aceptas objetos incompletos sin darte cuenta.
? Which one suits a PATCH request? | ¿Cuál va bien a una petición PATCH?
+ Partial
- Readonly
- Record
= The client sends only what changes. | El cliente envía solo lo que cambia.

# Pick and Omit
Pick keeps the properties you name. Omit removes them. | Pick conserva las propiedades que nombras. Omit las quita.
For public data prefer Pick: a new secret field will not slip out. | Para datos públicos prefiere Pick: un campo secreto nuevo no se escapará.
>ts
type User = { id: number; name: string; passwordHash: string }
type PublicUser = Pick<User, "id" | "name">
const show = (u: PublicUser) => u.id + " " + u.name
console.log(show({ id: 1, name: "Ana" }))     // 1 Ana
<
! Believing that Omit deletes data. The object still carries passwordHash when it is sent. | Creer que Omit borra datos. El objeto sigue llevando passwordHash al enviarse.
? How do you really remove the field? | ¿Cómo quitas el campo de verdad?
+ Build a new object without it | Crear un objeto nuevo sin él
- With Omit | Con Omit
- With as PublicUser | Con as PublicUser
= Types never touch the values. | Los tipos nunca tocan los valores.

# Exclude, Extract and NonNullable
They work on unions: Exclude removes options, Extract keeps them and NonNullable removes null and undefined. | Trabajan con uniones: Exclude quita opciones, Extract las conserva y NonNullable quita null y undefined.
Do not mix them up with Omit and Pick, which work on properties. | No los confundas con Omit y Pick, que trabajan con propiedades.
>ts
type Event = "click" | "key" | "scroll" | null
type Real = NonNullable<Event>
type NoScroll = Exclude<Real, "scroll">
const e: NoScroll = "click"
const f: NoScroll = "scroll"     // error
console.log(e)                   // click
<
! Exclude<User, "id"> to remove a property. Nothing happens: that is Omit. | Exclude<User, "id"> para quitar una propiedad. No pasa nada: eso es Omit.
? You want to remove an option from a union. Which one? | Quieres quitar una opción de una unión. ¿Cuál?
+ Exclude
- Omit
- Pick
= A union has options, an object has properties. | Una unión tiene opciones; un objeto, propiedades.

# Parameters, ReturnType and Awaited
They read a function: its parameters, its result, and what a promise will bring. | Leen una función: sus parámetros, su resultado y lo que traerá una promesa.
Useful with libraries that do not export the type you need. | Útiles con bibliotecas que no exportan el tipo que necesitas.
>ts
async function load(id: number) { return { id, name: "Ana" } }
type User = Awaited<ReturnType<typeof load>>
const args: Parameters<typeof load> = [7]
const u: User = await load(...args)
console.log(u.id, u.name)     // 7 Ana
<
! Deriving your central types from a function. Name them and let the function use them. | Derivar tus tipos centrales de una función. Ponles nombre y que la función los use.
? What does ReturnType give for an async function? | ¿Qué da ReturnType con una función async?
+ A promise | Una promesa
- The value inside | El valor de dentro
- void
= Awaited opens the promise. | Awaited abre la promesa.

# Advanced Types
Types that calculate other types: mapped, conditional, template and recursive. | Tipos que calculan otros tipos: mapeados, condicionales, de plantilla y recursivos.
Libraries need them. In an application, a plain type is almost always better. | Las bibliotecas los necesitan. En una aplicación casi siempre es mejor un tipo simple.
>ts
type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] }
const g: Getters<{ name: string }> = { getName: () => "Ana" }
console.log(g.getName())     // Ana
<
! A puzzle of types that only its author understands. | Un rompecabezas de tipos que solo entiende su autor.
? Your colleague cannot read the type. What do you do? | Tu colega no puede leer el tipo. ¿Qué haces?
+ Write a simpler one | Escribir uno más simple
- Add another level | Añadir otro nivel
- Use any | Usar any
= Repeating two lines costs less than a puzzle. | Repetir dos líneas cuesta menos que un rompecabezas.

# Mapped Types
Go through the properties of a type and create another: [K in keyof T]. | Recorren las propiedades de un tipo y crean otro: [K in keyof T].
Partial and Readonly are written this way. You can add or remove ? and readonly. | Partial y Readonly se escriben así. Puedes añadir o quitar ? y readonly.
>ts
type Flags<T> = { [K in keyof T]: boolean }
type Form = { name: string; age: number }
const touched: Flags<Form> = { name: true, age: false }
console.log(touched.name)                        // true
const bad: Flags<Form> = { name: true }          // error: age
<
! Writing your own Partial. Look first at the utilities that exist. | Escribir tu propio Partial. Mira antes las utilidades que existen.
? What does -? do in a mapped type? | ¿Qué hace -? en un tipo mapeado?
+ Makes the property compulsory | Hace obligatoria la propiedad
- Subtracts one | Resta uno
- Deletes the property | Borra la propiedad
= Required is made exactly like that. | Required está hecho justo así.

# Conditional Types
A question in the types: T extends U ? X : Y. With infer you take out a part. | Una pregunta en los tipos: T extends U ? X : Y. Con infer extraes una parte.
On a union it is applied to each option separately. | Sobre una unión se aplica a cada opción por separado.
>ts
type Item<T> = T extends (infer E)[] ? E : T
const a: Item<string[]> = "one"
const b: Item<number> = 2
console.log(a, b)                    // one 2
const c: Item<string[]> = ["one"]    // error: wants a text
<
! Using it when overloading or a union would be clear. | Usarlo cuando una sobrecarga o una unión sería clara.
? What does infer E do? | ¿Qué hace infer E?
+ Names a type found inside | Da nombre a un tipo hallado dentro
- Runs the code | Ejecuta el código
- Checks the data | Comprueba los datos
= ReturnType uses it to find the result. | ReturnType lo usa para hallar el resultado.

# Template Literal Types
Texts built inside the types: `on${Name}`. | Textos construidos dentro de los tipos: `on${Nombre}`.
They describe routes, events or units, and combine every option by themselves. | Describen rutas, eventos o unidades, y combinan solas todas las opciones.
>ts
type Size = `${number}${"px" | "rem"}`
const width: Size = "12px"
const wrong: Size = "12 pixels"     // error
console.log(width)                  // 12px
<
! Combining long unions. Three of 50 make 125,000 options and the editor slows down. | Combinar uniones largas. Tres de 50 dan 125 000 opciones y el editor se vuelve lento.
? "a" or "b" combined with 1, 2 or 3. How many texts? | "a" o "b" combinados con 1, 2 o 3. ¿Cuántos textos?
+ 6
- 5
- 3
= Each option of one with each of the other. | Cada opción de uno con cada una del otro.

# Recursive Types
A type that mentions itself, for trees, menus, comments and JSON. | Un tipo que se menciona a sí mismo, para árboles, menús, comentarios y JSON.
It describes any depth in one line. | Describe cualquier profundidad en una línea.
>ts
type Tree = { name: string; children: Tree[] }
const count = (t: Tree): number => 1 + t.children.reduce((n, c) => n + count(c), 0)
const menu: Tree = { name: "home", children: [{ name: "shop", children: [] }, { name: "help", children: [] }] }
console.log(count(menu))     // 3
<
! Forgetting an ending. Here an empty list ends it. | Olvidar un final. Aquí lo termina una lista vacía.
? Which one is naturally recursive? | ¿Cuál es recursivo por naturaleza?
+ Folders inside folders | Carpetas dentro de carpetas
- A price | Un precio
- A date | Una fecha
= Each folder may contain more of the same. | Cada carpeta puede contener más de lo mismo.

# TypeScript Modules
Each file with import or export is a module. import type brings only types and leaves nothing in the program. | Cada archivo con import o export es un módulo. import type trae solo tipos y no deja nada en el programa.
In Node.js with NodeNext, imports carry the extension .js even if the file is .ts. | En Node.js con NodeNext, los import llevan la extensión .js aunque el archivo sea .ts.
>txt
// price.ts
export type Price = { cents: number }
export const format = (p: Price) => (p.cents / 100).toFixed(2)

// main.ts
import { format } from "./price.js"
import type { Price } from "./price.js"
<
! Two files that import each other. One finds the other half loaded. | Dos archivos que se importan entre sí. Uno encuentra al otro a medio cargar.
? What does import type prevent? | ¿Qué evita import type?
+ Loading a module only for its types | Cargar un módulo solo por sus tipos
- Type errors | Errores de tipo
- Duplicate names | Nombres repetidos
= The line disappears when compiling. | La línea desaparece al compilar.

# Namespaces
An old way of grouping names inside a file, from before modules existed. | Una forma antigua de agrupar nombres en un archivo, de antes de que existieran los módulos.
Today you see them in types of libraries. In new code use modules. | Hoy los ves en tipos de bibliotecas. En código nuevo usa módulos.
>ts
namespace Tax {
  export const rate = 0.19
  export const add = (n: number) => n * (1 + rate)
}
console.log(Tax.add(100))     // 119
<
! Starting a new project with namespaces. Many tools cannot remove them. | Empezar un proyecto nuevo con namespaces. Muchas herramientas no saben quitarlos.
? What replaces them today? | ¿Qué los reemplaza hoy?
+ Modules with import and export | Módulos con import y export
- Classes with static methods | Clases con métodos estáticos
- Global variables | Variables globales
= A file is already a separate space. | Un archivo ya es un espacio separado.

# Ambient Modules and Global Augmentation
declare describes something that already exists elsewhere: a library without types, a global variable. | declare describe algo que ya existe en otra parte: una biblioteca sin tipos, una variable global.
You can also add a field to someone else’s type, such as user to Express’s Request. | También puedes añadir un campo a un tipo ajeno, como user al Request de Express.
>ts
declare global { interface Array<T> { last(): T | undefined } }
Array.prototype.last = function () { return this[this.length - 1] }
console.log([1, 2, 3].last())     // 3
export {}
<
! Declaring something that is not there. It compiles and fails when it runs. | Declarar algo que no existe. Compila y falla al ejecutar.
? What does declare add to the program? | ¿Qué añade declare al programa?
+ Nothing, it only describes | Nada, solo describe
- A variable | Una variable
- A library | Una biblioteca
= Someone else must supply the real thing. | Lo real lo debe poner otro.

# TypeScript Tooling
ESLint with typescript-eslint finds risky code, Prettier formats, and Vite, esbuild or swc turn it into JavaScript quickly. | ESLint con typescript-eslint halla código riesgoso, Prettier da formato, y Vite, esbuild o swc lo convierten en JavaScript rápido.
Its best rule warns about a promise nobody waits for. | Su mejor regla avisa de una promesa que nadie espera.
>txt
"scripts": {
  "check":  "tsc --noEmit",
  "lint":   "eslint .",
  "format": "prettier --write .",
  "test":   "vitest run"
}
<
! Arguing about style in reviews. Let the formatter decide. | Discutir de estilo en las revisiones. Que decida el formateador.
? Which one finds a missing await? | ¿Cuál encuentra un await que falta?
+ ESLint, with type information | ESLint, con información de tipos
- Prettier
- esbuild
= The code is valid, only suspicious. | El código es válido, solo sospechoso.
