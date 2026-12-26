// Lesson: values, references and memory. The learner's own Kotlin runs in the bounded interpreter, and every frame comes from that run.
import {plate,words,box,wire} from './see-draw.js'
const share='val a = intArrayOf(3, 5)\nval b = a\nb[0] = 9\nprintln(a[0])'
const samples=[
 ['Two numbers|Dos números','var price = 40\nvar copy = price\ncopy = 55\nprintln(price)'],
 ['Two names, one array|Dos nombres, un arreglo',share],
 ['An independent copy|Una copia independiente','val a = intArrayOf(3, 5)\nval b = a.copyOf()\nb[0] = 9\nprintln(a[0])\nprintln(b[0])'],
 ['An array inside a function|Un arreglo dentro de una función','fun main() {\n    val prices = intArrayOf(40, 60)\n    discount(prices, 5)\n    println(prices[0])\n}\n\nfun discount(list: IntArray, less: Int) {\n    for (i in 0 until list.size) {\n        list[i] = list[i] - less\n    }\n}']
]
const name=r=>'#'+(r+1)
const refs=f=>new Set(f.stack.flatMap(s=>s.vars.map(([,v])=>v?.ref)).filter(r=>r!==undefined))
function tell(f,before){
 const now=f.stack.at(-1).vars,quote=s=>'`'+s+'`'
 if(f.why==='Defined'){
  const [k,v]=now.at(-1),ref=v?.ref
  if(ref===undefined)return `${quote(k)} gets its own place on the stack, and the value ${v} is written there.|${quote(k)} recibe su propio lugar en la pila, y ahí se escribe el valor ${v}.`
  const twin=f.stack.flatMap(s=>s.vars).find(([o,w])=>o!==k&&w?.ref===ref)
  return twin?`${quote(k)} receives a copy of the reference in ${quote(twin[0])}. No array is copied: both arrows end at ${name(ref)}.|${quote(k)} recibe una copia de la referencia de ${quote(twin[0])}. No se copia ningún arreglo: las dos flechas llegan a ${name(ref)}.`
   :`An array is created on the heap, ${name(ref)}. ${quote(k)} keeps only the reference to it.|Se crea un arreglo en el heap, ${name(ref)}. ${quote(k)} guarda solo la referencia.`
 }
 if(f.why==='Updated'&&f.seen){
  const all=f.stack.flatMap(s=>s.vars.filter(([,v])=>v?.ref===f.seen.write).map(([k])=>quote(k)))
  return `Position ${f.seen.i} of ${name(f.seen.write)} changes to ${f.heap[f.seen.write][f.seen.i]}.${all.length>1?' Everyone who points there sees it: '+all.join(', ')+'.':''}|La posición ${f.seen.i} de ${name(f.seen.write)} cambia a ${f.heap[f.seen.write][f.seen.i]}.${all.length>1?' Lo ven todos los que apuntan ahí: '+all.join(', ')+'.':''}`
 }
 if(f.why==='Updated')return `The value in one place of the stack is replaced: ${quote(f.value)}. No other variable changes.|Se reemplaza el valor en un lugar de la pila: ${quote(f.value)}. Ninguna otra variable cambia.`
 if(f.seen?.read>=0)return `Follow the reference to ${name(f.seen.read)} and read position ${f.seen.i}: ${f.value}.|Sigue la referencia hasta ${name(f.seen.read)} y lee la posición ${f.seen.i}: ${f.value}.`
 if(f.why==='Printed')return `The program prints ${quote(f.value)}.|El programa imprime ${quote(f.value)}.`
 if(f.why==='Call')return `${quote(f.value)} is called. It gets a new frame on top of the stack, and its parameters receive copies of the values: a number, or a reference.|Se llama a ${quote(f.value)}. Recibe un marco nuevo encima de la pila, y sus parámetros reciben copias de los valores: un número o una referencia.`
 if(f.why==='Returned')return `The function returns ${f.value}. Its frame leaves the stack next.|La función devuelve ${f.value}. Después, su marco sale de la pila.`
 if(f.why==='Iteration')return `The loop takes the next value: ${f.value}.|El bucle toma el siguiente valor: ${f.value}.`
 return `The condition is ${f.value}.|La condición es ${f.value==='true'?'verdadera':'falsa'}.`
}
function build({code}){
 const run=runKotlin(code,[],{memory:true,limit:200})
 if(!run.frames.length)return {error:run.error?`Line ${run.error.line}: ${run.error.message}|Línea ${run.error.line}: ${run.error.message}`:'Write at least one line.|Escribe al menos una línea.'}
 const facts=f=>[['Frames on the stack|Marcos en la pila',f.stack.length],['Arrays on the heap|Arreglos en el heap',f.heap.length],['Printed|Impreso',run.output.slice(0,f.printed).join(' ')||'∅']]
 const frames=run.frames.map((f,i)=>({...f,code,say:tell(f,run.frames[i-1]),facts:facts(f)}))
 if(run.error)frames.push({...frames.at(-1),line:run.error.line,seen:null,bad:true,say:`The program stops at line ${run.error.line}: ${run.error.message}.|El programa se detiene en la línea ${run.error.line}: ${run.error.message}.`})
 return {frames,code,lang:'Kotlin',run}
}
// A name that was made from another array can share it or own a copy: one press changes the program.
const own=(code,k)=>new RegExp('^(\\s*va[lr] '+k+' = [A-Za-z_]\\w*)(\\.copyOf\\(\\))?(\\s*)$','m').exec(code)
const hands={say:'Press a name that points to an array: it changes between sharing the array and owning a copy.|Pulsa un nombre que apunta a un arreglo: cambia entre compartirlo y tener una copia propia.',then:'play',
 tap(id,i){const k=/^s\d+-(\w+)$/.exec(id)?.[1],m=k&&own(i.code,k);return m?{...i,code:i.code.slice(0,m.index)+m[1]+(m[2]?'':'.copyOf()')+m[3]+i.code.slice(m.index+m[0].length)}:null}}
function draw(f,{narrow,t,prev,hands:live}){
 const w=narrow?350:720,left=narrow?6:30,sw=narrow?146:250,hx=narrow?206:420,hw=w-hx-(narrow?10:40),row=narrow?36:40,cell=narrow?34:44,items=[],at={}
 items.push({id:'ts',x:left,y:18,z:0,svg:words(0,0,t('Stack|Pila'),{size:16,kind:'Head'})},{id:'th',x:hx,y:18,z:0,svg:words(0,0,t('Heap|Heap'),{size:16,kind:'Head'})})
 // The newest frame is on top, as in a pile of plates.
 let y=40
 for(let d=f.stack.length-1;d>=0;d--){
  const s=f.stack[d],h=38+Math.max(1,s.vars.length)*row,old=prev?.stack[d]?.name===s.name?Object.fromEntries(prev.stack[d].vars):{},top=d===f.stack.length-1
  items.push(box('f'+d,left,y,sw,h,words(12,24,s.name+'()',{size:15,mono:true,kind:'Head'})+(s.vars.length?'':words(12,60,t('empty|vacío'),{size:13,kind:'Soft'})),{tone:top?'data':'plain',deep:6,label:'Frame|Marco',info:`The frame of \`${s.name}\` holds its parameters and local variables. It disappears when the function ends.|El marco de \`${s.name}\` guarda sus parámetros y variables locales. Desaparece cuando la función termina.`}))
  s.vars.forEach(([k,v],i)=>{
   const Y=y+34+i*row,hot=prev&&(!(k in old)||(old[k]?.ref??old[k])!==(v?.ref??v)),ref=v?.ref,press=live&&ref!==undefined&&own(f.code,k)
   items.push({id:'s'+d+'-'+k,x:left+9,y:Y,z:2,live:!!press||hot&&top,tap:press?'Share or copy|Compartir o copiar':undefined,label:'Variable|Variable',
    info:ref===undefined?`\`${k}\` holds the value itself. Copying it makes an independent value.|\`${k}\` guarda el valor mismo. Copiarlo crea un valor independiente.`:`\`${k}\` holds a reference to ${name(ref)}, not the numbers.|\`${k}\` guarda una referencia a ${name(ref)}, no los números.`,
    svg:plate(sw-18,row-8,{tone:hot?'hot':press?'good':'plain',deep:2})+words(10,21,k,{mono:true,kind:'Head'})+(ref===undefined?words(sw-28,21,v===null?'null':typeof v==='string'&&!v.startsWith('[')?'"'+v.slice(0,10)+'"':v,{at:'end',mono:true,kind:'Head'}):`<circle class="svDot" cx="${sw-30}" cy="${(row-8)/2}" r="6"/>`)})
   if(ref!==undefined)at[d+k]={from:[left+sw-20,Y+(row-8)/2],ref,hot}
  })
  y+=h+22
 }
 const alive=refs(f),per=Math.max(2,Math.floor((hw-18)/(cell+7)));let hy=40
 f.heap.forEach((list,r)=>{
  const rows=Math.max(1,Math.ceil(list.length/per)),h=42+rows*(cell+12),gone=!alive.has(r),bytes=Math.ceil((16+4*list.length)/8)*8
  items.push(box('h'+r,hx,hy,hw,h,words(12,24,narrow?'IntArray '+name(r):'IntArray '+name(r)+(gone?' · '+t('nobody points here|nadie apunta aquí'):''),{size:14,mono:!gone}),{tone:gone?'ghost':'message',deep:gone?0:6,label:'Array|Arreglo',info:gone?`No variable reaches array ${name(r)} now. The garbage collector may take its memory back, at a moment that you do not choose.|Ninguna variable llega ahora al arreglo ${name(r)}. El recolector de basura puede recuperar su memoria, en un momento que tú no eliges.`:`Array ${name(r)} has ${list.length} numbers. On a usual 64-bit JVM it takes about ${bytes} bytes: 16 of header and 4 for each Int. The number ${name(r)} is only our label, because the JVM never shows you an address.|El arreglo ${name(r)} tiene ${list.length} números. En una JVM normal de 64 bits ocupa unos ${bytes} bytes: 16 de cabecera y 4 por cada Int. El número ${name(r)} es solo nuestra etiqueta, porque la JVM nunca te muestra una dirección.`}))
  list.forEach((v,i)=>{const hot=f.seen&&(f.seen.read===r||f.seen.write===r)&&f.seen.i===i
   items.push({id:'h'+r+'c'+i,x:hx+12+i%per*(cell+7),y:hy+38+Math.floor(i/per)*(cell+12)-(hot?10:0),z:2,live:hot,svg:plate(cell,cell,{tone:gone?'ghost':hot?(f.seen.write===r?'hot':'good'):'plain',deep:gone?0:4})+words(cell/2,cell/2+6,v,{at:'middle',mono:true,size:String(v).length>3?13:17,kind:'Head'})})})
  at['r'+r]=[hx-3,hy+20];hy+=h+24
 })
 if(!f.heap.length)items.push({id:'none',x:hx,y:62,svg:words(0,0,t('Nothing here yet|Aún no hay nada'),{size:13,kind:'Soft'}),z:0})
 for(const [k,a] of Object.entries(at))if(a.ref!==undefined)items.push({...wire('w'+k,a.from,at['r'+a.ref],{tone:a.hot?'hot':'line',flow:true}),z:1})
 return {w,h:Math.max(y,hy,220),items,alt:'The stack with its frames on the left and the heap with its arrays on the right.|La pila con sus marcos a la izquierda y el heap con sus arreglos a la derecha.'}
}
const cases=[['8\n6','8\n4\n6\n3'],['10\n2','10\n5\n2\n1']]
export default {
 v:1,id:'memory',truth:'real',
 note:'This is the program that runs, in a small Kotlin interpreter inside your browser. The drawing is a model of memory: the JVM hides addresses and may keep a value in a register.|Este es el programa que se ejecuta, en un pequeño intérprete de Kotlin dentro de tu navegador. El dibujo es un modelo de la memoria: la JVM oculta las direcciones y puede guardar un valor en un registro.',
 goals:['Say what `val b = a` copies|Decir qué copia `val b = a`','Predict who sees a change in an array|Predecir quién ve un cambio en un arreglo','Decide when you need a copy|Decidir cuándo necesitas una copia'],
 needs:['n:state','l:0'],
 sources:[['Kotlin: Arrays','https://kotlinlang.org/docs/arrays.html'],['JVM specification: Run-time data areas','https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.5']],
 controls:[{id:'code',type:'code',label:'Your program (println, Int, IntArray, if, for, while, fun)|Tu programa (println, Int, IntArray, if, for, while, fun)',samples}],
 start:{code:share},build,draw,hands,
 steps:{
  context:{set:{code:samples[0][1]},at:'end',text:['A program keeps its data in memory. A variable is a name for one place in it.|Un programa guarda sus datos en la memoria. Una variable es el nombre de un lugar en ella.','A small value, such as an `Int`, is written in that place. An array is too big for that. It lives in another area, and the variable keeps a reference: where to find it.|Un valor pequeño, como un `Int`, se escribe en ese lugar. Un arreglo es demasiado grande. Vive en otra zona, y la variable guarda una referencia: dónde encontrarlo.','Many real bugs come from this difference. One part of a service changes a list, and another part, which nobody touched, starts to give wrong answers.|Muchos errores reales nacen de esta diferencia. Una parte de un servicio cambia una lista, y otra parte, que nadie tocó, empieza a dar respuestas incorrectas.']},
  picture:{at:f=>f.findIndex(x=>x.stack.at(-1).vars.length===2),text:['Think of a house and two cards with its address. Copying a card does not build a second house.|Piensa en una casa y dos tarjetas con su dirección. Copiar una tarjeta no construye otra casa.','If somebody paints the door, both cards lead to the same painted door.|Si alguien pinta la puerta, las dos tarjetas llevan a la misma puerta pintada.','In the drawing, the stack holds the cards and the heap holds the houses. Follow each arrow with your finger.|En el dibujo, la pila guarda las tarjetas y el heap guarda las casas. Sigue cada flecha con el dedo.']},
  predict:{at:f=>f.findIndex(x=>x.stack.at(-1).vars.length===2),text:['`b` already points to the array. The next line is `b[0] = 9`, and the last one prints `a[0]`.|`b` ya apunta al arreglo. La línea siguiente es `b[0] = 9`, y la última imprime `a[0]`.'],
   ask:m=>({q:'What will the program print?|¿Qué imprimirá el programa?',opts:[[m.run.output[0]+'|'+m.run.output[0],'Yes. There is one array, and both names lead to it.|Sí. Hay un solo arreglo, y los dos nombres llevan a él.'],['3|3','That would be right if `b` had its own array. How many arrays do you see in the heap?|Sería correcto si `b` tuviera su propio arreglo. ¿Cuántos arreglos ves en el heap?'],['An error, because `a` is a val|Un error, porque `a` es un val','A `val` cannot receive another reference. The numbers inside the array can still change.|Un `val` no puede recibir otra referencia. Los números dentro del arreglo sí pueden cambiar.']],why:'`val b = a` copies the reference, not the array.|`val b = a` copia la referencia, no el arreglo.'})},
  watch:{text:['Play it, or go one step at a time. Look at the number of arrays at the top: it never becomes two.|Reprodúcelo, o avanza paso a paso. Mira arriba el número de arreglos: nunca llega a dos.']},
  explain:{set:{code:samples[3][1]},text:['Each call gets a frame on the stack with its parameters and local variables. When the function ends, the frame goes away.|Cada llamada recibe un marco en la pila con sus parámetros y variables locales. Cuando la función termina, el marco desaparece.','Kotlin and Java always pass a copy of the value. For an array, the value is the reference. So the function reaches the same array as the caller.|Kotlin y Java siempre pasan una copia del valor. En un arreglo, el valor es la referencia. Por eso la función llega al mismo arreglo que quien la llamó.','To protect the caller, work on `copyOf()` and return the copy.|Para proteger a quien llama, trabaja sobre `copyOf()` y devuelve la copia.'],
   moments:[['Two frames share one array|Dos marcos comparten un arreglo',f=>f.findIndex(x=>x.stack.length===2)],['The function changes the caller’s data|La función cambia los datos de quien llama',f=>f.findIndex(x=>x.seen?.write>=0)],['The frame is gone, the change stays|El marco se fue, el cambio se queda',f=>f.length-1]]},
  explore:{set:{code:samples[2][1]},text:['Write your own program, or start from one of these. The drawing follows what really ran.|Escribe tu propio programa, o empieza con uno de estos. El dibujo sigue lo que se ejecutó de verdad.'],
   missions:[{say:'Make two names point to the same array.|Haz que dos nombres apunten al mismo arreglo.',done:m=>m.frames.some(f=>f.stack.some(s=>{const r=s.vars.map(([,v])=>v?.ref).filter(v=>v!==undefined);return new Set(r).size<r.length}))},
    {say:'Leave an array that nobody can reach. A `var` helps.|Deja un arreglo al que nadie pueda llegar. Un `var` ayuda.',done:m=>{const f=m.frames.at(-1);return f.stack.length===1&&f.heap.length>refs(f).size}},
    {say:'Have three frames on the stack at once.|Ten tres marcos en la pila a la vez.',done:m=>m.frames.some(f=>f.stack.length>=3)}]},
  challenge:{kind:'code',say:'`halves` must return new prices at half their value. Now it also ruins the original prices. Repair it, and keep the rest of the program.|`halves` debe devolver precios nuevos a la mitad. Ahora también estropea los precios originales. Repárala y conserva el resto del programa.',
   starter:'fun main() {\n    val prices = intArrayOf(readln().toInt(), readln().toInt())\n    val cheap = halves(prices)\n    println(prices[0])\n    println(cheap[0])\n    println(prices[1])\n    println(cheap[1])\n}\n\nfun halves(prices: IntArray): IntArray {\n    val result = prices\n    for (i in 0 until result.size) {\n        result[i] = result[i] / 2\n    }\n    return result\n}',
   solution:'val result = prices.copyOf()',cases,
   hints:['Look at the first line of `halves`. How many arrays exist after it?|Mira la primera línea de `halves`. ¿Cuántos arreglos existen después de ella?','`copyOf()` creates another array with the same numbers.|`copyOf()` crea otro arreglo con los mismos números.'],
   verify:src=>grade(src,[...cases,['0\n7','0\n0\n7\n3']])},
  reflect:{costs:['A copy takes memory and time in proportion to its size. Sharing costs nothing, but every owner must know that it is shared.|Una copia gasta memoria y tiempo según su tamaño. Compartir no cuesta nada, pero todos deben saber que comparten.'],
   mistakes:['Believing that `val` protects the content. It only protects the name.|Creer que `val` protege el contenido. Solo protege el nombre.','Copying the outer array and forgetting that arrays inside it are still shared.|Copiar el arreglo exterior y olvidar que los arreglos de dentro siguen compartidos.'],
   real:['A cache that hands out its own list, and a caller that sorts it.|Una caché que entrega su propia lista, y alguien que la ordena.','Two threads that change the same object at the same time.|Dos hilos que cambian el mismo objeto a la vez.']}},
 recall:[()=>({q:'A function receives an array and changes position 0. Who sees the change?|Una función recibe un arreglo y cambia la posición 0. ¿Quién ve el cambio?',opts:[['The function and its caller|La función y quien la llamó','Right. Both references lead to one array.|Correcto. Las dos referencias llevan a un solo arreglo.'],['Only the function|Solo la función','The function received a copy of the reference, not of the array.|La función recibió una copia de la referencia, no del arreglo.'],['Nobody, until it returns the array|Nadie, hasta que devuelva el arreglo','The change happens in the heap at once.|El cambio ocurre en el heap de inmediato.']],why:'The parameter holds a copy of the reference.|El parámetro guarda una copia de la referencia.'}),
  ()=>({q:'`var x = 5`, `var y = x`, `y = 8`. What is `x` now?|`var x = 5`, `var y = x`, `y = 8`. ¿Cuánto vale `x` ahora?',opts:[['5|5','Right. Each `Int` has its own place.|Correcto. Cada `Int` tiene su propio lugar.'],['8|8','That happens with a shared array, not with two numbers.|Eso pasa con un arreglo compartido, no con dos números.'],['Neither, it fails|Ninguno, falla','Both are `var`, so the assignment is allowed.|Los dos son `var`, así que la asignación se permite.']],why:'Assigning an `Int` copies the number.|Asignar un `Int` copia el número.'})]
}
// Runs a program against its cases, the visible ones and the extra ones, and shows the first that fails.
export function grade(src,all){
 const a=liveIDE.check(src,all),bad=a.find(c=>!c.pass),show=s=>String(s).replaceAll('\n',' ↵ ')
 return bad?{ok:false,say:'One case gives another result.|Un caso da otro resultado.',fields:['Input|Entrada','Expected|Esperado','Yours|Tuyo'],rows:[[show(bad.input),show(bad.expected),show(bad.actual||'∅')]]}:{ok:true,say:`All ${all.length} cases pass, also the ones you could not see.|Pasan los ${all.length} casos, también los que no podías ver.`}
}
