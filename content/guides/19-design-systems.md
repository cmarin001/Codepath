# What is a Design System?
The shared rules, pieces and words with which a company builds its screens. | Las reglas, piezas y palabras compartidas con que una empresa construye sus pantallas.
Teams stop solving the same button again. It needs people who look after it, as any product does. | Los equipos dejan de resolver otra vez el mismo botón. Necesita quien lo cuide, como cualquier producto.
>txt
decisions   colours, spaces, letters      tokens
pieces      button, field, dialog         components
rules       when to use each one          guidelines
people      who decides and who helps     governance
<
! Building a large one before there are two products to share it. | Construir uno grande antes de tener dos productos que lo compartan.
? Which problem does it solve first? | ¿Qué problema resuelve primero?
+ The same thing done in ten ways | Lo mismo hecho de diez formas
- A slow database | Una base de datos lenta
- The lack of ideas | La falta de ideas
= Consistency and saved time are its reasons. | Coherencia y tiempo ahorrado son sus razones.

# Design System vs Component Library
The library is the code of the pieces. The system also has the rules, the reasons and the people. | La biblioteca es el código de las piezas. El sistema tiene además las reglas, los motivos y las personas.
With only a library, each team uses the same pieces in different ways. | Con solo la biblioteca, cada equipo usa las mismas piezas de forma distinta.
! Publishing 60 components and calling it a system. | Publicar 60 componentes y llamarlo sistema.
? Which one belongs only to the system? | ¿Cuál es solo del sistema?
+ When to use a dialog and when not | Cuándo usar un diálogo y cuándo no
- The code of the dialog | El código del diálogo
- The package on npm | El paquete en npm
= Code does not say when it is a good idea. | El código no dice cuándo conviene.

# Design System Vocabulary
Token: a named decision. Component: a reusable piece. Pattern: several pieces that solve a task. Guideline: advice on use. | Token: una decisión con nombre. Componente: una pieza reutilizable. Patrón: varias piezas que resuelven una tarea. Guía: consejo de uso.
Design and code must call things by the same name. | Diseño y código deben llamar igual a las cosas.
>txt
token        color.danger = #B3261E
component    Button
variant      Button, danger
state        hover, focus, disabled
pattern      "confirm before deleting" = dialog + text + two buttons
<
! “Pill” in the design and “Badge” in the code. Every conversation needs a translator. | «Pill» en el diseño y «Badge» en el código. Cada conversación necesita traductor.
? A form with its messages and its button is… | Un formulario con sus mensajes y su botón es…
+ A pattern | Un patrón
- A token | Un token
- A state | Un estado
= It joins components for one task. | Une componentes para una tarea.

# Atomic Design
A way of ordering from small to large: atoms, molecules, organisms, templates and pages. | Una forma de ordenar de pequeño a grande: átomos, moléculas, organismos, plantillas y páginas.
The useful idea is to build large pieces from small ones. The names are optional. | La idea útil es construir piezas grandes con pequeñas. Los nombres son opcionales.
>txt
atom       label, field, button
molecule   label + field + button = search box
organism   logo + menu + search box = header
template   where everything goes
page       with real content
<
! Arguing for an hour whether something is a molecule or an organism. | Discutir una hora si algo es molécula u organismo.
? A search box made of a label, a field and a button is… | Un buscador hecho de etiqueta, campo y botón es…
+ A molecule | Una molécula
- An atom | Un átomo
- A page | Una página
= It joins a few atoms for one job. | Une pocos átomos para un trabajo.

# Design System Examples
Material (Google), Carbon (IBM), Polaris (Shopify), Fluent (Microsoft), and those of public services such as GOV.UK. | Material (Google), Carbon (IBM), Polaris (Shopify), Fluent (Microsoft) y los de servicios públicos como GOV.UK.
Read how they explain, not only how they look. GOV.UK publishes what it learned with real users. | Lee cómo explican, no solo cómo se ven. GOV.UK publica lo que aprendió con usuarios reales.
! Copying Material and changing the colour. Its rules answer Google’s needs. | Copiar Material y cambiar el color. Sus reglas responden a las necesidades de Google.
? What is best to learn from them? | ¿Qué conviene aprender de ellos?
+ How they explain their decisions | Cómo explican sus decisiones
- Their logo | Su logotipo
- The number of components | El número de componentes
= Your decisions will be others, but they also need reasons. | Tus decisiones serán otras, pero también necesitan motivos.

# Design System Stakeholders
Those who use it or decide on it: designers, developers, product, accessibility, brand and management. | Quienes lo usan o deciden sobre él: diseño, desarrollo, producto, accesibilidad, marca y dirección.
Talk to them before building. Each one measures success in another way. | Habla con ellos antes de construir. Cada uno mide el éxito de otra forma.
>txt
developer     "Can I use it today without fighting with it?"
designer      "Does the file match what is published?"
product       "Do we deliver sooner?"
management    "What does it cost and what does it save?"
<
! Showing it finished to those who should have taken part from the start. | Mostrarlo terminado a quienes debían participar desde el inicio.
? What convinces management? | ¿Qué convence a la dirección?
+ Time saved, with real numbers | Tiempo ahorrado, con números reales
- Nice colours | Colores bonitos
- More meetings | Más reuniones
= Measure how long a screen took before and after. | Mide cuánto tomaba una pantalla antes y después.

# Governance
Who decides what enters, how a change is asked for and what happens with exceptions. | Quién decide qué entra, cómo se pide un cambio y qué pasa con las excepciones.
A central team, representatives from each team, or a mix. Write it down and keep it short. | Un equipo central, representantes de cada equipo o una mezcla. Escríbelo y que sea corto.
>txt
1. A team opens a request with its case
2. Does it already exist?        use that
3. Do two teams need it?         it enters the system
4. Only one needs it?            it stays in their product
<
! A committee that takes a month. Teams will build their own copy. | Un comité que tarda un mes. Los equipos harán su propia copia.
? Only one product needs a strange calendar. Where does it live? | Solo un producto necesita un calendario raro. ¿Dónde vive?
+ In that product | En ese producto
- In the system | En el sistema
- In every product | En todos los productos
= The system keeps what is shared. | El sistema guarda lo compartido.

# Making a Design System
Look at what exists, choose the few pieces used most, name the decisions, build them well and publish. Then repeat. | Mira lo que existe, elige las pocas piezas más usadas, nombra las decisiones, constrúyelas bien y publica. Luego repite.
Try it in a real product from the first week. | Pruébalo en un producto real desde la primera semana.
>txt
week 1    list what exists, choose one pilot product
week 2    colours, spaces and letters as tokens
week 3-5  button, field, message, dialog
week 6    the pilot is published with them
<
! Working a year in secret and appearing with everything. | Trabajar un año en secreto y aparecer con todo.
? What do you build first? | ¿Qué construyes primero?
+ What is used most and differs most | Lo más usado y más desigual
- The prettiest | Lo más bonito
- Everything at once | Todo a la vez
= That is where the saving is largest. | Ahí el ahorro es mayor.

# Visual Audit
Collecting captures of every button, colour and form that exists today. | Reunir capturas de cada botón, color y formulario que existe hoy.
Seeing 37 greys on one sheet convinces more than any speech. | Ver 37 grises en una hoja convence más que cualquier discurso.
>txt
found            count   keep
greys              37       8
button styles      14       3
letter sizes       22       7
<
! Counting without looking at why. Two different buttons may have different jobs. | Contar sin mirar el porqué. Dos botones distintos pueden tener trabajos distintos.
? What do you do with the captures? | ¿Qué haces con las capturas?
+ Group them by purpose | Agruparlas por propósito
- Delete the ugly ones | Borrar las feas
- Order them by date | Ordenarlas por fecha
= That way repeated ones and missing ones show up. | Así aparecen las repetidas y las que faltan.

# Design Language
The character of the product: its principles, shape, tone and movement. | El carácter del producto: sus principios, forma, tono y movimiento.
A good principle helps to choose between two options. “Clear before clever” does; “be innovative” does not. | Un buen principio ayuda a elegir entre dos opciones. «Claro antes que ingenioso» lo hace; «ser innovador», no.
! Principles that nobody could disagree with. They decide nothing. | Principios con los que nadie discreparía. No deciden nada.
? Which principle is useful? | ¿Qué principio es útil?
+ One task per screen | Una tarea por pantalla
- Be excellent | Ser excelentes
- Be modern | Ser modernos
= It tells you what to take away. | Te dice qué quitar.

# Design Guidelines
Advice on when and how to use each piece, with examples of what to do and what to avoid. | Consejos de cuándo y cómo usar cada pieza, con ejemplos de qué hacer y qué evitar.
Give the reason: whoever understands it decides well in a new case. | Da el motivo: quien lo entiende decide bien en un caso nuevo.
>txt
Do      "Delete account"     says what will happen
Avoid   "Yes"                yes to what?
Why     many people read only the button
<
! Ten pages about a button. Nobody reads them. | Diez páginas sobre un botón. Nadie las lee.
? What is missing in “Do not use red here”? | ¿Qué falta en «No uses rojo aquí»?
+ The reason | El motivo
- A photo | Una foto
- The author | El autor
= Without it, nobody knows if the rule fits another case. | Sin él, nadie sabe si vale para otro caso.

# Voice and Microcopy
The small texts: buttons, errors, empty screens. The voice is always the same; the tone changes with the moment. | Los textos pequeños: botones, errores, pantallas vacías. La voz es siempre la misma; el tono cambia con el momento.
A good error says what happened and what to do now. | Un buen error dice qué pasó y qué hacer ahora.
>txt
Before   Error 402: invalid operation
After    Your card was declined. Try another card or call your bank.
<
! Joking when somebody has lost money or work. | Bromear cuando alguien ha perdido dinero o trabajo.
? Which button is clearer after “Leave without saving?” | ¿Qué botón es más claro tras «¿Salir sin guardar?»?
+ Leave without saving | Salir sin guardar
- OK
- Continue | Continuar
= It is understood without reading the rest. | Se entiende sin leer lo demás.

# Logo Guidance
Which version goes in each place, its smallest size, the free space around it and what may not be done. | Qué versión va en cada lugar, su tamaño mínimo, el espacio libre alrededor y lo que no se puede hacer.
Offer files ready to download, or everyone will cut out a capture. | Ofrece archivos listos para descargar, o todos recortarán una captura.
>txt
full        from 120 px wide
symbol      from 24 px, for icons
one colour  on photos and in print
free space  the height of one letter on each side
<
! A dark logo on a dark background. Provide a light version. | Un logo oscuro sobre fondo oscuro. Ofrece una versión clara.
? Which format do you give for the web? | ¿Qué formato das para la web?
+ SVG
- JPG
- PDF
= It is sharp at any size. | Se ve nítido a cualquier tamaño.

# Design Tokens
Decisions with a name instead of loose values: color.action, space.2, radius.small. | Decisiones con nombre en vez de valores sueltos: color.action, space.2, radius.small.
Two layers: base (blue-600) and meaning (action). Components use the second, so a theme changes only that one. | Dos capas: base (blue-600) y significado (action). Los componentes usan la segunda, y un tema cambia solo esa.
>js
const base = { blue600: "#1A56DB", blue300: "#A4CAFE" }
const light = { action: base.blue600 }, dark = { action: base.blue300 }
const css = t => Object.entries(t).map(([k, v]) => `--color-${k}:${v}`).join(";")
console.log(css(light))     // --color-action:#1A56DB
console.log(css(dark))      // --color-action:#A4CAFE
<
! A token called red-button. When it becomes orange, the name lies. | Un token llamado red-button. Cuando sea naranja, el nombre miente.
? Which name survives a change of brand? | ¿Qué nombre sobrevive a un cambio de marca?
+ color.action
- color.blue
- color.1A56DB
= It says what it is for and not what it looks like. | Dice para qué sirve y no cómo se ve.

# Color and Dark Mode
A few families with steps of light, plus roles: background, text, action, success, warning, danger. | Pocas familias con pasos de luz, más papeles: fondo, texto, acción, éxito, aviso, peligro.
Normal text needs a contrast of 4.5 to 1. Dark mode is not inverting: use dark greys and softer colours. | El texto normal necesita contraste de 4,5 a 1. El modo oscuro no es invertir: usa grises oscuros y colores más suaves.
>js
const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
  .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
console.log(ratio("#000000", "#FFFFFF").toFixed(1))     // 21.0
console.log(ratio("#999999", "#FFFFFF") >= 4.5)         // false
<
! Saying “error” only with red. Add an icon or a word. | Decir «error» solo con rojo. Añade un icono o una palabra.
? Grey #999 on white for the main text. Is it enough? | Gris #999 sobre blanco para el texto principal. ¿Alcanza?
+ No, too little contrast | No, poco contraste
- Yes, it is elegant | Sí, es elegante
- Only in dark mode | Solo en modo oscuro
= It is below 4.5 to 1. | Está por debajo de 4,5 a 1.

# Typography
One or two families and a short scale of sizes, with their weight and line height. | Una o dos familias y una escala corta de tamaños, con su grosor e interlineado.
For reading: 16 px or more, lines of 45 to 75 letters and a line height near 1.5. | Para leer: 16 px o más, líneas de 45 a 75 letras e interlineado cerca de 1,5.
>js
const scale = [0, 1, 2, 3].map(n => Math.round(16 * 1.25 ** n))
console.log(scale.join(" "))     // 16 20 25 31
<
! Sizes in px that ignore the reader’s settings. Use rem. | Tamaños en px que ignoran los ajustes del lector. Usa rem.
? Why few sizes? | ¿Por qué pocos tamaños?
+ The order of importance is clear | Queda claro el orden de importancia
- To save ink | Para ahorrar tinta
- Browsers have a limit | Los navegadores tienen un límite
= If all are different, none stands out. | Si todos son distintos, ninguno destaca.

# Grid and Breakpoints
The grid lines things up in columns. A breakpoint is the width at which the layout changes. | La rejilla alinea las cosas en columnas. Un punto de cambio es el ancho en que cambia la disposición.
Start from the phone and add. Often CSS grid adapts with no breakpoints at all. | Empieza por el teléfono y añade. Muchas veces CSS grid se adapta sin puntos de cambio.
>txt
.cards {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
}
<
! A breakpoint for each model of phone. New ones appear every month. | Un punto de cambio por modelo de teléfono. Cada mes salen nuevos.
? Where do you put a breakpoint? | ¿Dónde pones un punto de cambio?
+ Where the content stops fitting well | Donde el contenido deja de caber bien
- At the width of an iPhone | En el ancho de un iPhone
- Every 100 px | Cada 100 px
= The content rules, not the device. | Manda el contenido, no el aparato.

# Spacing and Sizing
A short scale, usually multiples of 4 or 8. What goes together sits close; what does not, apart. | Una escala corta, casi siempre múltiplos de 4 u 8. Lo que va junto está cerca; lo que no, separado.
Anything pressed with a finger needs a good size: 44 px is a common goal and 24 the minimum of WCAG 2.2. | Lo que se pulsa con el dedo necesita buen tamaño: 44 px es una meta común y 24 el mínimo de WCAG 2.2.
>txt
space.1  4 px    icon and its text
space.2  8 px    inside a button
space.4  16 px   between fields
space.8  32 px   between sections
<
! 13 px here and 17 there. The eye notices it although it does not know why. | 13 px aquí y 17 allá. El ojo lo nota aunque no sepa por qué.
? A label sits halfway between two fields. What is wrong? | Una etiqueta está a medio camino entre dos campos. ¿Qué falla?
+ It is not clear which one it belongs to | No se sabe de cuál es
- It is too large | Es muy grande
- It lacks colour | Le falta color
= Closeness is what joins them. | La cercanía es lo que las une.

# Icons
Small drawings of one family: same line, same size, same style. | Dibujos pequeños de una misma familia: igual trazo, tamaño y estilo.
Few are understood alone. Add text, or a hidden name for screen readers. | Pocos se entienden solos. Añade texto, o un nombre oculto para lectores de pantalla.
>txt
<button aria-label="Delete order">
  <svg aria-hidden="true" width="24" height="24">…</svg>
</button>
<
! An icon with no name. The screen reader only says “button”. | Un icono sin nombre. El lector de pantalla solo dice «botón».
? An icon beside its text, both saying “Delete”. What does the icon carry? | Un icono junto a su texto, ambos dicen «Borrar». ¿Qué lleva el icono?
+ aria-hidden="true"
- The same label again | La misma etiqueta otra vez
- A link | Un enlace
= Otherwise it is read twice. | Si no, se lee dos veces.

# Accessibility
That everyone can use it: with a keyboard, with a screen reader, with low vision, with a broken arm. | Que todos puedan usarlo: con teclado, con lector de pantalla, con baja visión, con un brazo roto.
If the piece is right in the system, it is right in a hundred screens. Start with the correct HTML. | Si la pieza está bien en el sistema, está bien en cien pantallas. Empieza por el HTML correcto.
>txt
keyboard    can everything be reached and used?
focus       can you see where you are?
name        what does the reader say?
contrast    4.5 to 1 in text
movement    is prefers-reduced-motion respected?
<
! div with onclick instead of button. No keyboard, no focus, no name. | div con onclick en vez de button. Sin teclado, sin foco, sin nombre.
? Before writing ARIA, what do you look for? | Antes de escribir ARIA, ¿qué buscas?
+ An HTML element that already does it | Un elemento HTML que ya lo haga
- A plugin | Un complemento
- Another colour | Otro color
= The first rule of ARIA is not to use it if HTML is enough. | La primera regla de ARIA es no usarla si basta HTML.

# User Onboarding
Helping someone who arrives to reach their first result. | Ayudar a quien llega a conseguir su primer resultado.
The best guide is an empty screen that says what to do. Ask for little and explain at the right moment. | La mejor guía es una pantalla vacía que dice qué hacer. Pide poco y explica en el momento justo.
>txt
You have no orders yet
Create the first one to see how it moves.
[ Create order ]    [ Try with example data ]
<
! A tour of ten windows. People close it without reading. | Un recorrido de diez ventanas. La gente lo cierra sin leer.
? What do you measure? | ¿Qué mides?
+ How many reach the first useful result | Cuántos llegan al primer resultado útil
- How many saw the tour | Cuántos vieron el recorrido
- How many windows it has | Cuántas ventanas tiene
= Seeing is not achieving. | Ver no es lograr.

# Experiments and Regional Needs
Teams will try variants, and each country has its language, formats and laws. The system must leave room for both. | Los equipos probarán variantes, y cada país tiene su idioma, formatos y leyes. El sistema debe dejar espacio a ambos.
Texts grow: German may take a third more. Arabic goes from right to left. | Los textos crecen: el alemán puede ocupar un tercio más. El árabe va de derecha a izquierda.
>js
console.log(new Intl.NumberFormat("en-US").format(1234.5))     // 1,234.5
console.log(new Intl.NumberFormat("de-DE").format(1234.5))     // 1.234,5
<
! Leaving an experiment forever. End it: it enters the system or is removed. | Dejar un experimento para siempre. Ciérralo: entra al sistema o se quita.
? How do you write a margin that also works in Arabic? | ¿Cómo escribes un margen que sirva también en árabe?
+ margin-inline-start
- margin-left
- left
= It follows the direction of the text. | Sigue la dirección del texto.

# Core Components
The few that appear everywhere: button, link, field, text, image, avatar, badge, card, list. | Los pocos que aparecen en todas partes: botón, enlace, campo, texto, imagen, avatar, insignia, tarjeta, lista.
Each one needs its states: normal, hover, focus, pressed, disabled, loading, error. | Cada uno necesita sus estados: normal, encima, foco, pulsado, desactivado, cargando, error.
>txt
avatar   photo → if it fails, initials → if there is no name, an icon
badge    a short state: "Paid"
card     groups what belongs together, with a single main action
<
! Drawing only the perfect case. The long name and the broken photo always arrive. | Dibujar solo el caso perfecto. El nombre largo y la foto rota siempre llegan.
? What is forgotten most often? | ¿Qué se olvida más?
+ The focus state | El estado de foco
- The normal state | El estado normal
- The name | El nombre
= Whoever uses the keyboard gets lost without it. | Quien usa teclado se pierde sin él.

# Buttons
They do something. A link takes you somewhere. That difference decides which one to use. | Hacen algo. Un enlace te lleva a un lugar. Esa diferencia decide cuál usar.
One main button per screen, and a text with a verb. While it works, avoid a second press. | Un botón principal por pantalla, y un texto con verbo. Mientras trabaja, evita una segunda pulsación.
>txt
primary     Save order        one per screen
secondary   Cancel
danger      Delete account    asks for confirmation
link        See terms         <a href>, not a button
<
! Disabling it without saying why. Let it be pressed and show what is missing. | Desactivarlo sin decir por qué. Deja pulsarlo y muestra qué falta.
? “See my orders” opens another page. What is it? | «Ver mis pedidos» abre otra página. ¿Qué es?
+ A link | Un enlace
- A button | Un botón
- A switch | Un interruptor
= It can be opened in another tab and copied. | Se puede abrir en otra pestaña y copiar.

# Form Controls
Field, list, checkbox, radio, switch. Each has a visible label joined to it. | Campo, lista, casilla, opción, interruptor. Cada uno con su etiqueta visible y unida a él.
Radio for one of a few, list for one of many, checkbox for several, switch for something immediate. | Opción para una de pocas, lista para una de muchas, casilla para varias, interruptor para algo inmediato.
>txt
<label for="mail">Email</label>
<input id="mail" type="email" autocomplete="email"
       aria-invalid="true" aria-describedby="mail-error">
<p id="mail-error">Write it like name@example.com</p>
<
! The hint inside the field as the only label. It disappears when typing. | La pista dentro del campo como única etiqueta. Desaparece al escribir.
? Choose one of three shipping methods. What do you use? | Elegir uno de tres envíos. ¿Qué usas?
+ Radio buttons | Botones de opción
- Checkboxes | Casillas
- A switch | Un interruptor
= All three are seen and only one can be chosen. | Se ven los tres y solo se elige uno.

# Feedback Components
They tell what is happening: message, notice, progress, skeleton, empty state. | Cuentan qué está pasando: mensaje, aviso, progreso, esqueleto, estado vacío.
Beside the problem if it is about one field; above if it concerns the page. Errors do not vanish by themselves. | Junto al problema si es de un campo; arriba si es de la página. Los errores no desaparecen solos.
>txt
up to 1 s       nothing special
1 to 10 s       a skeleton or a spinner
more            a bar with progress and a way to cancel
announce        role="status" (calm)   role="alert" (urgent)
<
! An error in a notice that lasts three seconds. Whoever was looking elsewhere misses it. | Un error en un aviso de tres segundos. Quien miraba a otro lado lo pierde.
? “Saved” after pressing save. Which role? | «Guardado» tras pulsar guardar. ¿Qué rol?
+ status
- alert
- dialog
= It informs without interrupting. | Informa sin interrumpir.

# Modals and Tooltips
A modal stops everything for one decision. A tooltip adds a short hint. | Un modal lo detiene todo por una decisión. Un tooltip añade una pista corta.
<dialog> with showModal() already keeps the focus inside and closes with Esc. | <dialog> con showModal() ya mantiene el foco dentro y cierra con Esc.
>txt
<dialog id="confirm" aria-labelledby="t">
  <h2 id="t">Delete order 7?</h2>
  <form method="dialog">
    <button value="no">Keep it</button> <button value="yes">Delete order</button>
  </form>
</dialog>
confirm.showModal()
<
! Something essential only in a tooltip. On a phone nobody hovers. | Algo esencial solo en un tooltip. En un teléfono no se pasa por encima.
? When a modal closes, where does the focus go? | Al cerrar un modal, ¿adónde va el foco?
+ To the button that opened it | Al botón que lo abrió
- To the top of the page | Al inicio de la página
- Nowhere | A ninguna parte
= The person continues where they were. | La persona sigue donde estaba.

# Tabs and Carousels
Tabs separate views of the same thing. A carousel shows several items in one space. | Las pestañas separan vistas de lo mismo. Un carrusel muestra varios elementos en un espacio.
Tabs move with the arrow keys. In a carousel few people go past the first. | Las pestañas se mueven con las flechas. En un carrusel pocos pasan del primero.
>txt
<div role="tablist">
  <button role="tab" aria-selected="true"  aria-controls="p1">Details</button>
  <button role="tab" aria-selected="false" aria-controls="p2" tabindex="-1">Reviews</button>
</div>
<div role="tabpanel" id="p1">…</div>
<
! A carousel that moves alone with no pause button. | Un carrusel que se mueve solo y sin botón de pausa.
? The user must compare two plans. Are tabs good? | El usuario debe comparar dos planes. ¿Sirven pestañas?
+ No, show them side by side | No, muéstralos lado a lado
- Yes | Sí
- Better a carousel | Mejor un carrusel
= With tabs they must remember one while seeing the other. | Con pestañas debe recordar uno mientras ve el otro.

# Design Editors and Plugins
Programs for drawing screens, such as Figma, Penpot or Sketch, with shared components and variables. | Programas para dibujar pantallas, como Figma, Penpot o Sketch, con componentes y variables compartidos.
Plugins check contrast, fill in data or export tokens to the code. | Los complementos revisan contraste, rellenan datos o exportan tokens al código.
>txt
variables in Figma → tokens.json → Style Dictionary → variables.css, Colors.kt, Colors.swift
<
! Copying colours by hand from the design to the code. They separate within a week. | Copiar colores a mano del diseño al código. En una semana ya difieren.
? The design and the web differ. Which one is right? | El diseño y la web difieren. ¿Cuál tiene razón?
+ The one agreed on as the source | La acordada como fuente
- The newest | La más nueva
- The prettiest | La más bonita
= Decide it once and generate the other from it. | Decídelo una vez y genera la otra desde ahí.

# Component Catalog
A page where each component is seen alone, in all its states. Storybook is the best known. | Una página donde cada componente se ve solo, en todos sus estados. Storybook es la más conocida.
You develop there without opening the app, and compare captures to notice changes. | Desarrollas ahí sin abrir la app, y comparas capturas para notar cambios.
>txt
export default { component: Button }
export const Primary  = { args: { children: "Save" } }
export const Loading  = { args: { children: "Save", loading: true } }
export const LongText = { args: { children: "Save and send to all customers" } }
<
! A catalog made by hand that falls behind the code. | Un catálogo hecho a mano que se queda atrás del código.
? Which case do you add besides the normal ones? | ¿Qué caso añades además de los normales?
+ Very long text | Texto muy largo
- None | Ninguno
- The logo | El logotipo
= That is where layouts break. | Ahí se rompen los diseños.

# Component Documentation
What it is for, when not to use it, an example to copy, its properties and its accessibility. | Para qué sirve, cuándo no usarlo, un ejemplo para copiar, sus propiedades y su accesibilidad.
Start with the example: it is what almost everyone looks for. Generate the table of properties from the code. | Empieza por el ejemplo: es lo que casi todos buscan. Genera la tabla de propiedades desde el código.
>txt
Dialog
  Example          code to copy
  Use it for       a decision that cannot wait
  Do not use it    for long forms
  Properties       generated from the types
  Keyboard         Esc closes, Tab stays inside
<
! Documenting only the properties. Nobody learns when to use it. | Documentar solo las propiedades. Nadie aprende cuándo usarlo.
? What goes first? | ¿Qué va primero?
+ An example that works | Un ejemplo que funcione
- The history | La historia
- The licence | La licencia
= People arrive to solve something. | La gente llega a resolver algo.

# Accessibility Testing
Automatic tools such as axe find part of the problems. The rest needs a keyboard, a screen reader and people. | Herramientas automáticas como axe hallan una parte. El resto pide teclado, lector de pantalla y personas.
Put the automatic part in CI and check by hand every new component. | Pon la parte automática en CI y revisa a mano cada componente nuevo.
>txt
1. axe with no errors
2. unplug the mouse: can you do everything?
3. NVDA or VoiceOver: does it make sense?
4. zoom to 200 %: is anything lost?
5. try it with someone who uses assistive technology
<
! Declaring it accessible because axe says 0. It does not know if a text makes sense. | Declararlo accesible porque axe dice 0. No sabe si un texto tiene sentido.
? What can axe not judge? | ¿Qué no puede juzgar axe?
+ Whether a description is useful | Si una descripción es útil
- Whether a description is missing | Si falta una descripción
- The contrast | El contraste
= alt="image" passes the test and helps nobody. | alt="image" pasa la prueba y no ayuda a nadie.

# Component Releases
Each version has a number that says what it breaks, a list of changes and help to move on. | Cada versión tiene un número que dice qué rompe, una lista de cambios y ayuda para pasar.
Before removing something, mark it as deprecated and give time. | Antes de quitar algo, márcalo como obsoleto y da tiempo.
>txt
3.0.0
  Removed   Button "type" → use "variant"
  Migrate   npx @acme/codemod button-variant
2.9.0
  Warning   Button "type" disappears in 3.0
<
! Changing a colour much in a patch. For those who use it, that is also a break. | Cambiar mucho un color en un parche. Para quien lo usa, también rompe.
? You rename a property. Which version? | Renombras una propiedad. ¿Qué versión?
+ Major | Mayor
- Minor | Menor
- Patch | Parche
= Whoever used it must change their code. | Quien la usaba debe cambiar su código.

# Contribution Guidelines
How someone outside the team proposes, builds and delivers an improvement. | Cómo alguien ajeno al equipo propone, construye y entrega una mejora.
Talk before writing code. A list of what is needed avoids three rounds of review. | Hablen antes de escribir código. Una lista de lo necesario evita tres vueltas de revisión.
>txt
Before asking for review
  [ ] agreed in an issue
  [ ] all states, light and dark
  [ ] keyboard and screen reader
  [ ] tests, example and documentation
<
! Letting a contribution wait three weeks. That person will not return. | Dejar una contribución esperando tres semanas. Esa persona no vuelve.
? What is the first step for a new component? | ¿Cuál es el primer paso para un componente nuevo?
+ An issue with the need | Una propuesta con la necesidad
- 2,000 lines of code | 2000 líneas de código
- An email to management | Un correo a la dirección
= Perhaps it already exists or somebody is making it. | Quizá ya existe o alguien lo está haciendo.

# Design System Project Management
A visible plan with what is coming, what is being done and what will not be done. | Un plan visible con lo que viene, lo que se hace y lo que no se hará.
Keep time for support: repairs and questions take a good part of the week. | Reserva tiempo para el soporte: arreglos y dudas ocupan buena parte de la semana.
>txt
now      date field (payments and travel are waiting for it)
next     dark mode
later    charts
no       a text editor: a library already does it
<
! Filling the plan with new pieces while the old ones have faults. | Llenar el plan de piezas nuevas mientras las viejas tienen fallos.
? Two requests: one from five teams, one from a manager. Which goes first? | Dos peticiones: una de cinco equipos, otra de un jefe. ¿Cuál va primero?
+ That of the five teams | La de los cinco equipos
- The manager’s, always | La del jefe, siempre
- Neither | Ninguna
= It helps more people. Explain it with the visible plan. | Ayuda a más gente. Explícalo con el plan a la vista.

# Design System Analytics
Which components are used, where, in which version and where somebody made a copy. | Qué componentes se usan, dónde, en qué versión y dónde alguien hizo una copia.
It tells you what to look after and what can be retired. Ask also why it is not used. | Te dice qué cuidar y qué se puede retirar. Pregunta también por qué no se usa.
>js
const code = `<Button/><Button/><button class="btn"/><Dialog/>`
const count = re => (code.match(re) ?? []).length
console.log(count(/<Button/g), count(/<button/g))     // 2 1
<
! Turning use into an obligation with points. People will cheat the number. | Convertir el uso en obligación con puntos. La gente engañará al número.
? Many teams copy your table instead of using it. What does it mean? | Muchos equipos copian tu tabla en vez de usarla. ¿Qué indica?
+ It lacks something they need | Le falta algo que necesitan
- They are lazy | Son perezosos
- Tables are bad | Las tablas son malas
= Ask them: it is the best request you can get. | Pregúntales: es la mejor petición que puedes recibir.

# Community and Support
A channel for questions, hours to ask in person and news of what changes. | Un canal de preguntas, horas para consultar en persona y noticias de lo que cambia.
A repeated question is a gap in the documentation. | Una pregunta repetida es un hueco en la documentación.
>txt
channel          #design-system, answer within a day
open hour        Thursdays at 10
news             once a month, short
each question    answered there and added to the guide
<
! Answering in private messages. The next person will ask the same thing. | Responder en mensajes privados. La siguiente persona preguntará lo mismo.
? The same question arrives five times. What do you do? | La misma pregunta llega cinco veces. ¿Qué haces?
+ Improve the guide | Mejorar la guía
- Answer it a sixth time | Responderla una sexta vez
- Close the channel | Cerrar el canal
= The problem is in the guide and not in those who ask. | El problema está en la guía y no en quien pregunta.
