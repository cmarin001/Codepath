// Lesson: how work grows. Five small algorithms really run on n numbers, and each one counts its own steps.
import {plate,words} from './see-draw.js'
// The same numbers in the same order on every visit.
const mixed=n=>{const a=Array.from({length:n},(_,i)=>i+1);let s=7;for(let i=n-1;i>0;i--){s=(s*1103515245+12345)%2147483648;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
export const algorithms={
 first(){return 1},
 half(n,x){let lo=1,hi=n,steps=0;while(lo<=hi){const mid=(lo+hi)>>1;steps++;if(mid===x)break;if(mid<x)lo=mid+1;else hi=mid-1}return steps},
 scan(n,x){let steps=0;for(let v=1;v<=n;v++){steps++;if(v===x)break}return steps},
 merge(n){let steps=0;const sort=a=>{if(a.length<2)return a;const m=a.length>>1,l=sort(a.slice(0,m)),r=sort(a.slice(m)),out=[];while(l.length&&r.length){steps++;out.push(l[0]<=r[0]?l.shift():r.shift())}return [...out,...l,...r]};sort(mixed(n));return steps},
 pairs(n){let steps=0;const a=mixed(n);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){steps++;if(a[i]===a[j])return steps}return steps}
}
const rows=[['first','O(1)','read the first|leer el primero'],['half','O(log n)','binary search|búsqueda binaria'],['scan','O(n)','look at each one|mirar uno por uno'],['merge','O(n log n)','merge sort|merge sort'],['pairs','O(n²)','compare all pairs|comparar pares']]
const count=n=>n.toLocaleString('en-US')
function build({max,place,show}){
 const list=rows.filter(([k])=>show==='all'||k!=='pairs'&&(show==='calm'||k!=='merge')),frames=[],seen=[]
 for(let n=1;n<=max;n*=2){
  const x={first:1,middle:Math.ceil(n/2),none:n+1}[place],c=Object.fromEntries(list.map(([k])=>[k,algorithms[k](n,x)]));seen.push({n,c})
  const top=list.at(-1),was=seen.at(-2)?.c[top[0]]
  frames.push({n,c,seen:[...seen],list,max,place,facts:[['Items, n|Datos, n',n],['Slowest here|El más lento',top[1]],['Its steps|Sus pasos',count(c[top[0]])]],
   say:n===1?'With one item, every algorithm does almost nothing. Now we double n again and again.|Con un dato, ningún algoritmo hace casi nada. Ahora duplicamos n una y otra vez.':
    top[0]==='pairs'?`n doubles to ${n}. Comparing all pairs goes from ${count(was)} to ${count(c.pairs)} steps, and binary search from ${seen.at(-2).c.half} to ${c.half}.|n se duplica a ${n}. Comparar todos los pares pasa de ${count(was)} a ${count(c.pairs)} pasos, y la búsqueda binaria de ${seen.at(-2).c.half} a ${c.half}.`:
    `n doubles to ${n}. The slowest one here goes from ${count(was)} to ${count(c[top[0]])} steps, and binary search from ${seen.at(-2).c.half} to ${c.half}.|n se duplica a ${n}. El más lento pasa de ${count(was)} a ${count(c[top[0]])} pasos, y la búsqueda binaria de ${seen.at(-2).c.half} a ${c.half}.`})
 }
 return {frames,code,lang:'Kotlin'}
}
const code=`fun first(a: IntArray) = a[0]              // O(1)

fun binarySearch(a: IntArray, x: Int): Int { // O(log n), a is sorted
    var low = 0
    var high = a.size - 1
    while (low <= high) {
        val mid = (low + high) / 2
        if (a[mid] == x) return mid
        if (a[mid] < x) low = mid + 1 else high = mid - 1
    }
    return -1
}

fun scan(a: IntArray, x: Int): Int {        // O(n)
    for (i in 0 until a.size) if (a[i] == x) return i
    return -1
}

fun hasPair(a: IntArray): Boolean {         // O(n²)
    for (i in 0 until a.size)
        for (j in i + 1 until a.size)
            if (a[i] == a[j]) return true
    return false
}`
const hands={say:'Press the pile of data to double it. Press a tower to see its count.|Pulsa el montón de datos para duplicarlo. Pulsa una torre para ver su cuenta.',then:'end',tap:(id,i)=>id==='pile'?{...i,max:i.max>=512?4:Math.min(512,i.max*2)}:null}
// One tower for each algorithm. Its height is the number of steps that were counted.
function draw(f,{narrow,t,hands:live}){
 const w=narrow?350:720,H=narrow?170:210,base=H+44,slot=w/5,bw=narrow?38:74,items=[],peak=Math.max(...f.list.map(([k])=>f.c[k]),4)
 items.push({id:'floor',x:0,y:0,z:0,svg:[0,.5,1].map(v=>`<path class="svGrid" d="M0 ${base-H*v}H${w}"/>`).join('')})
 f.list.forEach(([k,o,name],i)=>{
  const v=f.c[k],was=f.seen.at(-2)?.c[k],h=Math.max(5,H*v/peak),x=i*slot+(slot-bw)/2-(narrow?4:8),grew=was&&v!==was?'×'+(v/was).toFixed(1).replace('.0',''):was?'=':'',top=i===f.list.length-1
  items.push({id:'r'+k,x,y:base-h,z:1,glide:true,label:`${o}: ${v} steps|${o}: ${v} pasos`,info:`\`${o}\`, ${name.split('|')[0]}: ${count(v)} steps for ${f.n} items${was?`, against ${count(was)} for half as many`:''}. Counted while it ran.|\`${o}\`, ${name.split('|')[1]}: ${count(v)} pasos con ${f.n} datos${was?`, contra ${count(was)} con la mitad`:''}. Contados mientras se ejecutaba.`,
   svg:plate(bw,h,{deep:narrow?4:7,series:'svS'+(i+1),tone:'series'})})
  items.push({id:'v'+k,x:x+bw/2+4,y:base-h-(narrow?12:18),z:2,glide:true,svg:words(0,0,count(v),{at:'middle',size:narrow?14:18,mono:true,kind:'Head'})})
  items.push({id:'n'+k,x:x+bw/2,y:base+26,z:0,svg:words(0,0,o,{at:'middle',size:narrow?13:16,mono:!narrow,kind:'Head'})+(narrow?'':words(0,20,t(name),{at:'middle',size:13,kind:'Soft'}))+words(0,narrow?18:40,grew,{at:'middle',size:13})})
 })
 // The data itself: one small block for each item, while they fit.
 const y0=base+(narrow?58:84),s=narrow?8:13,per=narrow?26:32,shown=Math.min(f.n,64),wide=Math.min(shown,per)*(s+3)
 items.push({id:'pile',x:narrow?8:40,y:y0,z:1,live:!!live,tap:live?'Double the data|Duplicar los datos':undefined,label:'The data|Los datos',info:`${f.n} items. Each step of the timeline doubles them.|${f.n} datos. Cada paso de la línea de tiempo los duplica.`,
  svg:plate(narrow?330:636,narrow?54:46,{tone:live?'good':'plain',deep:5})+words(12,narrow?32:29,'n = '+f.n,{mono:true,kind:'Head',size:narrow?14:16})})
 for(let i=0;i<shown;i++)items.push({id:'d'+i,x:(narrow?92:140)+i%(narrow?22:per)*(s+(narrow?3:2)),y:y0+(narrow?8:7)+Math.floor(i/(narrow?22:per))*(s+(narrow?5:5)),z:2,svg:plate(s,s,{tone:'data',deep:1.5})})
 return {w,h:y0+(narrow?66:60),items,alt:`Steps of ${f.list.length} algorithms with ${f.n} items. ${f.list.map(([k,o])=>o+': '+f.c[k]).join(', ')}.|Pasos de ${f.list.length} algoritmos con ${f.n} datos. ${f.list.map(([k,o])=>o+': '+f.c[k]).join(', ')}.`}
}
const starter='fun total(n: Int): Int {\n    var sum = 0\n    for (i in 1..n) {\n        sum += i\n    }\n    return sum\n}\n\nfun main() {\n    println(total(readln().toInt()))\n}'
const cases=[['4','10'],['10','55']]
export default {
 v:1,id:'growth',truth:'real',
 note:'Your browser runs these ideas in JavaScript and counts each look or comparison. It measures steps, not seconds.|Tu navegador ejecuta estas ideas en JavaScript y cuenta cada mirada o comparación. Mide pasos, no segundos.',
 goals:['Say how the work changes when the data doubles|Decir cómo cambia el trabajo cuando los datos se duplican','Tell the best case from the worst case|Distinguir el mejor caso del peor','Choose an algorithm for the size that you expect|Elegir un algoritmo para el tamaño que esperas'],
 needs:['l:4','l:7'],
 sources:[['NIST: big-O notation','https://xlinux.nist.gov/dads/HTML/bigOnotation.html'],['cp-algorithms: Binary search','https://cp-algorithms.com/num_methods/binary_search.html']],
 controls:[{id:'max',type:'number',min:4,max:512,label:'Largest n|n más grande'},{id:'place',type:'select',label:'What we look for|Lo que buscamos',options:[['none','is not there (worst case)|no está (peor caso)'],['middle','is in the middle|está en el medio'],['first','is the first one|es el primero']]},{id:'show',type:'select',label:'Towers to draw|Torres que se dibujan',options:[['all','all five|las cinco'],['calm','without O(n²)|sin O(n²)'],['small','only up to O(n)|solo hasta O(n)']]}],
 start:{max:64,place:'none',show:'all'},build,draw,hands,
 steps:{
  context:{set:{max:4},at:'end',text:['A search takes 5 milliseconds with your ten test users. Will it still work with a million?|Una búsqueda tarda 5 milisegundos con tus diez usuarios de prueba. ¿Seguirá funcionando con un millón?','Seconds depend on the machine. So we count steps, and we ask how that number changes when the data grows. Big O is the name of that change.|Los segundos dependen de la máquina. Por eso contamos pasos y preguntamos cómo cambia ese número cuando crecen los datos. Big O es el nombre de ese cambio.','With four items, as in the drawing, all the algorithms look equal. That is why tests on a small table hide the problem.|Con cuatro datos, como en el dibujo, todos los algoritmos parecen iguales. Por eso las pruebas con una tabla pequeña esconden el problema.']},
  picture:{set:{max:16},at:'end',text:['Imagine a room with n people.|Imagina una sala con n personas.','Greeting only the host is O(1). Asking each person their name is O(n). If everybody shakes hands with everybody, that is O(n²).|Saludar solo a quien organiza es O(1). Preguntar el nombre a cada persona es O(n). Si todos dan la mano a todos, eso es O(n²).','Looking for a name in a sorted list, by opening it in the middle each time, is O(log n). Double the list, and you need one more look.|Buscar un nombre en una lista ordenada, abriéndola cada vez por la mitad, es O(log n). Duplica la lista y necesitas una mirada más.']},
  predict:{set:{max:16},at:f=>f.length-2,text:['The drawing shows n = 8. Next, n doubles to 16.|El dibujo muestra n = 8. Después, n se duplica a 16.'],
   ask:m=>{const a=m.frames.at(-2).c.pairs,b=m.frames.at(-1).c.pairs;return {q:`Comparing all pairs took ${a} steps with 8 items. How many with 16?|Comparar todos los pares tomó ${a} pasos con 8 datos. ¿Cuántos con 16?`,opts:[[`${b}, about four times more|${b}, unas cuatro veces más`,'Yes. Twice the people, and each one has twice as many hands to shake.|Sí. El doble de personas, y cada una da la mano al doble.'],[`${a*2}, twice as many|${a*2}, el doble`,'That is how a simple scan grows. Here each item is compared with all the others.|Así crece un recorrido simple. Aquí cada dato se compara con todos los demás.'],[`${a+1}, one more|${a+1}, uno más`,'That is how binary search grows. Here nothing is thrown away.|Así crece la búsqueda binaria. Aquí no se descarta nada.']],why:'n(n − 1) / 2 pairs. When n doubles, the work is multiplied by about four.|n(n − 1) / 2 pares. Cuando n se duplica, el trabajo se multiplica por unas cuatro.'}}},
  watch:{text:['Each step of the timeline doubles n. Look at the small × under each tower: it says how much that algorithm grew.|Cada paso de la línea de tiempo duplica n. Mira la × pequeña bajo cada torre: dice cuánto creció ese algoritmo.','The scale changes too, so the tallest tower always fills the board. The small ones are not shrinking: the tall one is running away.|La escala también cambia, así que la torre más alta siempre llena el tablero. Las pequeñas no encogen: la alta se escapa.']},
  explain:{text:['Big O keeps the part that grows fastest and forgets the constants. 3n + 20 steps is O(n).|Big O conserva la parte que más crece y olvida las constantes. 3n + 20 pasos es O(n).','It is an upper bound of the growth. People usually speak about the worst case, but best, average and worst are different questions about the same algorithm.|Es un límite superior del crecimiento. Se suele hablar del peor caso, pero mejor, medio y peor son preguntas distintas sobre el mismo algoritmo.','Constants still matter with little data. For ten items, the simple algorithm is often the fastest.|Las constantes aún importan con pocos datos. Con diez elementos, el algoritmo simple suele ser el más rápido.'],
   moments:[['At n = 4 they are close|Con n = 4 están cerca',f=>2],['At n = 32 one tower leaves|Con n = 32 una torre se va',f=>5],['At n = 64, 7 looks against 2,016|Con n = 64, 7 miradas contra 2016',f=>6]]},
  explore:{set:{max:16},text:['Change the size and the thing we look for. Every number is counted again.|Cambia el tamaño y lo que buscamos. Cada número se vuelve a contar.'],
   missions:[{say:'Make the pairs pass 10,000 steps.|Haz que los pares pasen de 10 000 pasos.',done:m=>m.frames.at(-1).c.pairs>10000},{say:'Make the scan, O(n), as cheap as reading the first one.|Haz que el recorrido, O(n), cueste lo mismo que leer el primero.',done:m=>m.frames.at(-1).n>1&&m.frames.at(-1).c.scan===1},{say:'Make O(n log n) the tallest tower.|Haz que O(n log n) sea la torre más alta.',done:m=>!('pairs' in m.frames.at(-1).c)&&'merge' in m.frames.at(-1).c}]},
  challenge:{kind:'code',say:'`total(n)` adds 1 + 2 + … + n with a loop, so it is O(n). Rewrite it so that the work is the same for any n. We measure the steps of your program, not only its answer.|`total(n)` suma 1 + 2 + … + n con un bucle, así que es O(n). Reescríbela para que el trabajo sea igual con cualquier n. Medimos los pasos de tu programa, no solo su respuesta.',
   starter,solution:'fun total(n: Int): Int = n * (n + 1) / 2',cases,
   hints:['Write 1 to 10 in a row, and below it 10 to 1. What does each column add up to?|Escribe del 1 al 10 en una fila y debajo del 10 al 1. ¿Cuánto suma cada columna?','n columns of n + 1 count everything twice.|n columnas de n + 1 cuentan todo dos veces.'],
   verify(src){
    const run=n=>runKotlin(src,[String(n)]),rows=[1,10,40,90].map(n=>{const r=run(n);return [n,n*(n+1)/2,r.error?.message??r.output.join(' '),r.work]}),right=rows.every(([,want,got])=>String(want)===got),flat=rows.every(r=>r[3]===rows[0][3])
    return {ok:right&&flat,say:!right?'Some answers are wrong. Look at the table.|Algunas respuestas no son correctas. Mira la tabla.':flat?'Right answers, and the same work for every n. That is O(1).|Respuestas correctas, y el mismo trabajo para cada n. Eso es O(1).':'The answers are right, but the work still grows with n.|Las respuestas son correctas, pero el trabajo aún crece con n.',fields:['n|n','Expected|Esperado','Yours|Tuyo','Steps measured|Pasos medidos'],rows}
   }},
  reflect:{costs:['A faster algorithm often asks for something first. Binary search needs sorted data, and keeping it sorted also costs work.|Un algoritmo más rápido suele pedir algo antes. La búsqueda binaria necesita datos ordenados, y mantenerlos así también cuesta.','Some save time by spending memory, such as a hash table.|Algunos ahorran tiempo gastando memoria, como una tabla hash.'],
   mistakes:['A loop that calls a search inside looks like O(n), and it is O(n²).|Un bucle que llama a una búsqueda parece O(n), y es O(n²).','Reading Big O as seconds. An O(n) program can be slower than an O(n²) one with little data.|Leer Big O como segundos. Un programa O(n) puede ser más lento que uno O(n²) con pocos datos.'],
   real:['A query without an index reads the whole table, O(n). With a B-tree index it needs about O(log n).|Una consulta sin índice lee toda la tabla, O(n). Con un índice B-tree necesita cerca de O(log n).','One query for each row of a list: 1 page, then 101 queries.|Una consulta por cada fila de una lista: 1 página y luego 101 consultas.']}},
 recall:[()=>({q:'Your table grows from 1,000 to 1,000,000 sorted rows. How many more looks does a binary search need?|Tu tabla crece de 1000 a 1 000 000 de filas ordenadas. ¿Cuántas miradas más necesita una búsqueda binaria?',opts:[['About 10 more|Unas 10 más','Right. A thousand times more is about ten doublings.|Correcto. Mil veces más son unas diez duplicaciones.'],['About 1,000 times more|Unas 1000 veces más','That is a scan, O(n).|Eso es un recorrido, O(n).'],['None|Ninguna','That would be O(1).|Eso sería O(1).']],why:'Each doubling adds one look, and 2¹⁰ is 1,024.|Cada duplicación añade una mirada, y 2¹⁰ es 1024.'}),
  ()=>({q:'A program with two loops, one inside the other, takes 1 second with n = 1,000. How long with n = 10,000?|Un programa con dos bucles, uno dentro de otro, tarda 1 segundo con n = 1000. ¿Cuánto con n = 10 000?',opts:[['About 100 seconds|Unos 100 segundos','Right. Ten times the data, a hundred times the pairs.|Correcto. Diez veces los datos, cien veces los pares.'],['About 10 seconds|Unos 10 segundos','That is one loop. Here there are two.|Eso es un bucle. Aquí hay dos.'],['About 2 seconds|Unos 2 segundos','The work does not grow by adding.|El trabajo no crece sumando.']],why:'O(n²): 10² = 100.|O(n²): 10² = 100.'})]
}
