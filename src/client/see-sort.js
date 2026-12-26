// Lesson: merge sort. The Kotlin on the page runs in the bounded interpreter. Each block keeps its identity, so equal numbers can be told apart.
import {plate,words} from './see-draw.js'
import {grade} from './see-memory.js'
const ways={
 good:'right == part.size || left < half && part[left] <= part[right]',
 down:'right == part.size || left < half && part[left] >= part[right]',
 strict:'right == part.size || left < half && part[left] < part[right]',
 crash:'left < half && part[left] <= part[right]'}
const program=(list,way)=>`fun main() {
    val a = intArrayOf(${list.join(', ')})
    sort(a, 0, a.size)
}

fun sort(a: IntArray, start: Int, end: Int) {
    if (end - start < 2) return
    val mid = (start + end) / 2
    sort(a, start, mid)
    sort(a, mid, end)
    merge(a, start, mid, end)
}

fun merge(a: IntArray, start: Int, mid: Int, end: Int) {
    val part = a.copyOfRange(start, end)
    val half = mid - start
    var left = 0
    var right = half
    for (at in start until end) {
        if (${ways[way]}) {
            a[at] = part[left]
            left++
        } else {
            a[at] = part[right]
            right++
        }
    }
}`
// Turns the raw run into the moments worth seeing: splits, copies, comparisons and writes.
function build({list,way}){
 const code=program(list,way),run=runKotlin(code,[],{memory:true,limit:4000})
 const ids=[list.map((_,i)=>i)],frames=[];let looks=0,puts=0,reads=[],a=list
 const val=(f,k)=>f.stack.at(-1).vars.findLast(([n])=>n===k)?.[1]
 const add=(f,kind,say,more={})=>{
  a=f.heap[0]
  const calls=f.stack.filter(s=>s.name==='sort'||s.name==='merge').map(s=>({name:s.name,start:s.vars.find(v=>v[0]==='start')[1],end:s.vars.find(v=>v[0]==='end')[1]})),top=calls.at(-1),part=f.stack.at(-1).name==='merge'?val(f,'part')?.ref:undefined
  frames.push({kind,line:f.line,say,calls,top,a:[...a],ids:[...ids[0]],part:part===undefined?null:{v:[...f.heap[part]],ids:[...ids[part]],left:val(f,'left')??0,right:val(f,'right')??val(f,'half')??0,half:val(f,'half')},
   facts:[['Comparisons|Comparaciones',looks],['Writes|Escrituras',puts],['Calls open|Llamadas abiertas',calls.length]],...more})
 }
 for(const f of run.frames){
  const top=f.stack.at(-1)
  if(top.name==='main'){if(f.why==='Defined')add(f,'start',`${list.length} numbers, in no order. The rule: a list of one number is already sorted.|${list.length} números sin orden. La regla: una lista de un número ya está ordenada.`);continue}
  if(f.why==='Call'){reads=[]
   if(f.value==='sort'){const s=val(f,'start'),e=val(f,'end');add(f,'call',e-s<2?`Positions ${s} to ${e-1}: only one number. It is already sorted, so this call returns.|Posición ${s}: un solo número. Ya está ordenado, así que esta llamada vuelve.`.replace(`Positions ${s} to ${e-1}`,`Position ${s}`):`Sort positions ${s} to ${e-1}. That is ${e-s} numbers, so split them in half.|Ordenar las posiciones ${s} a ${e-1}. Son ${e-s} números, así que se dividen por la mitad.`)}
   continue}
  if(top.name!=='merge')continue
  if(f.why==='Defined'&&f.value.startsWith('part')){const s=val(f,'start');ids[val(f,'part').ref]=ids[0].slice(s,val(f,'end'))}
  else if(f.why==='Defined'&&f.value.startsWith('right'))add(f,'copy','Both halves are sorted. Copy them down, and point at the first number of each.|Las dos mitades están ordenadas. Se copian abajo, y se señala el primer número de cada una.')
  else if(f.seen?.read>0)reads.push(f)
  else if(f.why==='Branch'){
   if(reads.length===2){looks++;const [l,r]=reads.map(x=>x.value),yes=f.value==='true';add(f,'look',`Compare ${l} and ${r}. ${yes?'The left one goes first.':'The right one goes first.'}|Se comparan ${l} y ${r}. ${yes?'Va primero el de la izquierda.':'Va primero el de la derecha.'}`,{pick:yes?'left':'right'})}
   reads=[]}
  else if(f.why==='Updated'&&f.seen?.write===0){puts++;const from=reads.at(-1).seen;ids[0][f.seen.i]=ids[from.read][from.i];add(f,'put',`${reads.at(-1).value} goes back to position ${f.seen.i}.|${reads.at(-1).value} vuelve a la posición ${f.seen.i}.`,{wrote:f.seen.i});reads=[]}
 }
 const last=run.frames.at(-1)
 if(run.error){const now=frames.at(-1);frames.push({...now,line:run.error.line,bad:true,kind:'crash',say:`The program stops at line ${run.error.line}: ${run.error.message}. One half was empty and the code still read from it.|El programa se detiene en la línea ${run.error.line}: ${run.error.message}. Una mitad estaba vacía y el código siguió leyendo de ella.`})}
 else{
  const out=last.heap[0],up=out.every((v,i)=>!i||out[i-1]<=v),stable=out.every((v,i)=>!i||out[i-1]!==v||ids[0][i-1]<ids[0][i])
  frames.push({...frames.at(-1),kind:'end',line:3,a:out,ids:[...ids[0]],part:null,calls:[],top:null,wrote:null,pick:null,good:up,bad:!up,facts:[['Comparisons|Comparaciones',looks],['Writes|Escrituras',puts],['Equal numbers keep order|Los iguales conservan orden',stable?'yes|sí':'no|no']],
   say:up?`Sorted with ${looks} comparisons. Comparing all pairs would need ${list.length*(list.length-1)/2}.${stable?'':' But two equal numbers changed places.'}|Ordenado con ${looks} comparaciones. Comparar todos los pares necesitaría ${list.length*(list.length-1)/2}.${stable?'':' Pero dos números iguales cambiaron de lugar.'}`:'The run ended, and the result is not in rising order.|La ejecución terminó, y el resultado no está en orden creciente.'})
 }
 const same=list.map((v,i)=>list.indexOf(v)!==i||list.lastIndexOf(v)!==i?'abcdefghij'[list.slice(0,i).filter(x=>x===v).length]:'')
 for(const f of frames)f.tag=same
 return {frames,code,lang:'Kotlin',run,result:frames.at(-1)}
}
const hands={say:'Drag a block to another place, or press it to make it bigger. Then the program sorts your list.|Arrastra un bloque a otro lugar, o púlsalo para hacerlo más grande. Luego el programa ordena tu lista.',then:'play',
 tap(id,i){const k=/^n(\d+)$/.exec(id)?.[1];return k?{...i,list:i.list.map((v,j)=>j===+k?(v>=20?1:v+1):v)}:null},
 drop(id,over,i){const a=/^n(\d+)$/.exec(id)?.[1],b=/^n(\d+)$/.exec(over||'')?.[1];if(!a||!b||a===b)return null;const list=[...i.list],[v]=list.splice(+a,1);list.splice(+b,0,v);return {...i,list}}}
// The height of a block is its number. The blocks stand on two shelves: the array, and the copy that a merge works from.
function draw(f,{narrow,t,hands:live}){
 const w=narrow?350:720,n=f.a.length,gap=narrow?9:16,s=Math.min(narrow?40:64,Math.floor((w-30)/n)-gap),x0=(w-n*(s+gap)+gap)/2-4,X=i=>x0+i*(s+gap),items=[],size=s<34?14:s<50?17:22
 const low=Math.min(...f.a,...(f.part?.v||[])),high=Math.max(...f.a,...(f.part?.v||[])),small=narrow?30:36,span=narrow?52:66,tall=v=>small+(high===low?span/2:span*(v-low)/(high-low)),y1=small+span+34,y2=y1+small+span+58
 const block=(id,v,tag,tone)=>{const h=tall(v);return plate(s,h,{tone,deep:narrow?3.5:5})+words(s/2,24,v,{at:'middle',size,mono:true,kind:'Head'})+(tag?words(s-5,h-5,tag,{at:'end',size:13,kind:'Soft'}):'')}
 items.push({id:'shelf1',x:x0-12,y:y1,z:0,svg:plate(n*(s+gap)-gap+24,8,{tone:'plain',deep:6})},{id:'ta',x:x0-12,y:16,z:0,svg:words(0,0,t('The array|El arreglo'),{size:14,kind:'Soft'})})
 if(f.top&&f.top.end>f.top.start)items.push({id:'range',x:X(f.top.start)-6,y:y1+3,z:1,svg:`<rect class="svReach" width="${(f.top.end-f.top.start)*(s+gap)-gap+12}" height="5" rx="2"/>`})
 for(let i=0;i<n;i++)items.push({id:'i'+i,x:X(i)+s/2,y:y1+24,z:0,svg:words(0,0,i,{at:'middle',size:13,kind:'Soft'})})
 const inside=i=>f.top&&i>=f.top.start&&i<f.top.end,off=f.part?f.top.start:0,used=new Set,grip=live?{grip:true,tap:'Make it bigger|Hacerlo más grande'}:{}
 if(f.part){
  const back=f.part.left+f.part.right-f.part.half,half=f.part.half
  items.push({id:'shelfL',x:X(off)-9,y:y2,z:0,svg:plate(half*(s+gap)-gap+12,8,{tone:'data',deep:5})},{id:'shelfR',x:X(off+half)-3,y:y2,z:0,svg:plate((f.part.v.length-half)*(s+gap)-gap+12,8,{tone:'message',deep:5})})
  f.part.v.forEach((v,i)=>{
   const isLeft=i<half,gone=isLeft?i<f.part.left:i<f.part.right,front=isLeft?i===f.part.left:i===f.part.right,id=f.part.ids[i],pick=front&&f.pick===(isLeft?'left':'right');if(gone)return
   used.add(id);items.push({...grip,id:'n'+id,x:X(off+i)+(isLeft?-3:3),y:y2-tall(v)-(pick?14:front&&f.kind==='look'?7:0),z:2,live:front,svg:block(id,v,f.tag[id],front?(pick?'good':'hot'):isLeft?'data':'message'),label:`${v}, waiting|${v}, en espera`,info:isLeft?`${v} waits in the left half. Only the first number of each half can be the next one, because each half is sorted.|${v} espera en la mitad izquierda. Solo el primero de cada mitad puede ser el siguiente, porque cada mitad está ordenada.`:`${v} waits in the right half. It is read only when it reaches the front.|${v} espera en la mitad derecha. Se lee solo cuando llega al frente.`})
  })
  items.push({id:'tl',x:X(off)-9,y:y2+26,z:0,svg:words(0,0,t(narrow?'Left|Izquierda':'Left half|Mitad izquierda'),{size:13,kind:'Soft'})})
  if(half*(s+gap)>(narrow?66:110))items.push({id:'tr',x:X(off+half)-3,y:y2+26,z:0,svg:words(0,0,t(narrow?'Right|Derecha':'Right half|Mitad derecha'),{size:13,kind:'Soft'})})
  // Places that still wait for their number.
  for(let i=f.top.start+back;i<f.top.end;i++)items.push({id:'g'+i,x:X(i),y:y1-small,z:0,svg:plate(s,small,{tone:'ghost',deep:0})})
 }
 f.a.forEach((v,i)=>{const id=f.ids[i];if(used.has(id)||f.part&&inside(i)&&i>=f.top.start+f.part.left+f.part.right-f.part.half)return
  items.push({...grip,id:'n'+id,x:X(i),y:y1-tall(v),z:2,live:!!live&&f.kind==='start',svg:block(id,v,f.tag[id],f.wrote===i?'good':f.kind==='end'?(f.good?'good':'bad'):inside(i)||!f.top?'data':'plain'),label:`${v} at position ${i}|${v} en la posición ${i}`,info:`${v} is at position ${i}${f.tag[id]?`. The letter ${f.tag[id]} tells it apart from its equal`:''}.|${v} está en la posición ${i}${f.tag[id]?`. La letra ${f.tag[id]} lo distingue de su igual`:''}.`})})
 // The calls that are open lie in a row, from the first to the newest.
 const cy=y2+48,cw=narrow?78:128,per=Math.floor((w-16)/(cw+14))
 f.calls.forEach((c,d)=>items.push({id:'c'+d,x:8+d%per*(cw+14),y:cy+Math.floor(d/per)*42,svg:plate(cw,28,{tone:d===f.calls.length-1?'hot':'plain',deep:4})+words(cw/2,19,c.name+(narrow?' ':'(')+c.start+(narrow?'–':', ')+c.end+(narrow?'':')'),{at:'middle',size:13,mono:true}),label:`Call ${c.name}|Llamada ${c.name}`,info:`\`${c.name}\` works on positions ${c.start} to ${c.end-1}. It waits until the calls after it finish.|\`${c.name}\` trabaja en las posiciones ${c.start} a ${c.end-1}. Espera a que terminen las llamadas posteriores.`}))
 return {w,h:cy+(narrow?80:38),items,alt:`The array is ${f.a.join(', ')}.${f.part?` The halves are ${f.part.v.slice(0,f.part.half).join(', ')} and ${f.part.v.slice(f.part.half).join(', ')}.`:''}|El arreglo es ${f.a.join(', ')}.${f.part?` Las mitades son ${f.part.v.slice(0,f.part.half).join(', ')} y ${f.part.v.slice(f.part.half).join(', ')}.`:''}`}
}
const cases=[['1\n4\n2\n9','1\n2\n4\n9'],['2\n5\n1\n3','1\n2\n3\n5']]
export default {
 v:1,id:'sort',truth:'real',
 note:'This is the program that runs, in the Kotlin interpreter of your browser. Comparisons and writes are counted from that run.|Este es el programa que se ejecuta, en el intérprete de Kotlin de tu navegador. Las comparaciones y escrituras se cuentan de esa ejecución.',
 goals:['Merge two sorted lists by looking only at their fronts|Mezclar dos listas ordenadas mirando solo sus primeros números','Explain why merge sort is O(n log n)|Explicar por qué merge sort es O(n log n)','Say what a stable sort keeps|Decir qué conserva un orden estable'],
 needs:['l:4','l:1'],
 sources:[['NIST: merge sort','https://xlinux.nist.gov/dads/HTML/mergesort.html'],['Java: Arrays.sort','https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html']],
 controls:[{id:'list',type:'list',least:1,most:8,min:-99,max:999,label:'Numbers, up to eight|Números, hasta ocho'},{id:'way',type:'select',label:'The comparison|La comparación',options:[['good','<= · as written|<= · como está'],['down','>= · the other way|>= · al revés'],['strict','< · without equal|< · sin el igual'],['crash','forget that a half can be empty|olvidar que una mitad puede acabarse']]}],
 start:{list:[7,3,8,1,5,2],way:'good'},build,draw,hands,
 steps:{
  context:{text:['Sorted data is easy to search, to group and to join. So databases, reports and libraries sort all day.|Los datos ordenados son fáciles de buscar, agrupar y unir. Por eso las bases de datos, los informes y las bibliotecas ordenan todo el día.','Comparing every number with every other one works, and it becomes too slow when the list grows. Merge sort needs far fewer comparisons.|Comparar cada número con todos los demás funciona, y se vuelve muy lento cuando crece la lista. Merge sort necesita muchas menos comparaciones.']},
  picture:{at:f=>f.findLastIndex(x=>x.kind==='copy'),text:['Two people have a pile of cards each. Each pile is already in order, with the smallest on top.|Dos personas tienen un montón de cartas cada una. Cada montón ya está ordenado, con la menor arriba.','To join them, compare only the two cards on top and take the smaller one. Do it again. You never look inside a pile.|Para unirlos, compara solo las dos cartas de arriba y toma la menor. Repite. Nunca miras dentro de un montón.','In the drawing, the two halves wait below. The highlighted blocks are the cards on top.|En el dibujo, las dos mitades esperan abajo. Los bloques resaltados son las cartas de arriba.']},
  predict:{at:f=>f.findLastIndex(x=>x.kind==='copy'),text:['This is the last merge. The left half and the right half are each in order.|Esta es la última mezcla. La mitad izquierda y la mitad derecha están cada una en orden.'],
   ask:m=>{const i=m.frames.findLastIndex(x=>x.kind==='copy'),p=m.frames[i].part,L=p.v[0],R=p.v[p.half],min=Math.min(L,R),max=Math.max(L,R);return {q:'Which number goes back first, and after how many comparisons?|¿Qué número vuelve primero y después de cuántas comparaciones?',opts:[[`${min}, after one comparison|${min}, después de una comparación`,'Yes. The smallest of all must be on top of one of the halves.|Sí. El menor de todos tiene que estar al frente de una de las mitades.'],[`${min}, after comparing all of them|${min}, después de compararlos todos`,'The number is right. But each half is sorted, so the others cannot be smaller than their front.|El número es correcto. Pero cada mitad está ordenada, así que los demás no pueden ser menores que su primero.'],[`${max}, after one comparison|${max}, después de una comparación`,'We build a rising order. Look at the code: `<=` takes the smaller one.|Construimos un orden creciente. Mira el código: `<=` toma el menor.']],why:'Each comparison puts one number in its place, so a merge of n numbers needs at most n − 1.|Cada comparación pone un número en su lugar, así que mezclar n números necesita como máximo n − 1.'}}},
  watch:{text:['First the calls split the list until each part has one number. Nothing is compared there. The work happens on the way back.|Primero las llamadas dividen la lista hasta que cada parte tiene un número. Ahí no se compara nada. El trabajo ocurre al volver.','Follow one number with your eyes, from the first merge to the last.|Sigue un número con la mirada, desde la primera mezcla hasta la última.']},
  explain:{text:['Halving 8 numbers until one is left takes 3 rounds, because 2 × 2 × 2 = 8. That is log₂ n rounds.|Dividir 8 números por la mitad hasta que queda uno toma 3 rondas, porque 2 × 2 × 2 = 8. Son log₂ n rondas.','In each round every number is written once: n writes. So the work is n × log n, also in the worst case.|En cada ronda cada número se escribe una vez: n escrituras. El trabajo es n × log n, también en el peor caso.','The price is memory: `part` is a copy.|El precio es la memoria: `part` es una copia.'],
   moments:[['A call that returns at once|Una llamada que vuelve enseguida',f=>f.findIndex(x=>x.top&&x.top.end-x.top.start<2)],['The first comparison|La primera comparación',f=>f.findIndex(x=>x.kind==='look')],['One half is empty: no comparison is needed|Una mitad vacía: no hace falta comparar',f=>f.findLastIndex(x=>x.kind==='put')]]},
  explore:{text:['Write your own numbers. Then change the comparison and see what breaks. These are real errors from the real run.|Escribe tus números. Luego cambia la comparación y mira qué se rompe. Son errores reales de la ejecución real.'],
   missions:[{say:'Break the program so that it stops with an error.|Rompe el programa para que se detenga con un error.',done:m=>!!m.run.error},{say:'Make two equal numbers change places. The letters a and b tell them apart.|Haz que dos números iguales cambien de lugar. Las letras a y b los distinguen.',done:m=>m.result.kind==='end'&&m.result.a.some((v,i)=>i&&m.result.a[i-1]===v&&m.result.ids[i-1]>m.result.ids[i])},{say:'Sort eight numbers with exactly 12 comparisons. That is the fewest it can need.|Ordena ocho números con exactamente 12 comparaciones. Es lo mínimo que puede necesitar.',done:(m,i)=>i.list.length===8&&i.way==='good'&&m.result.facts[0][1]===12}]},
  challenge:{kind:'code',say:'Two sorted lists of two numbers arrive. Finish `merge` so that it prints the four in order.|Llegan dos listas ordenadas de dos números. Completa `merge` para que imprima los cuatro en orden.',
   starter:'fun main() {\n    val a = intArrayOf(readln().toInt(), readln().toInt())\n    val b = intArrayOf(readln().toInt(), readln().toInt())\n    merge(a, b)\n}\n\nfun merge(a: IntArray, b: IntArray) {\n    var left = 0\n    var right = 0\n    while (left < a.size && right < b.size) {\n        if (a[left] <= b[right]) {\n            println(a[left])\n            left++\n        } else {\n            println(b[right])\n            right++\n        }\n    }\n    // One list may still have numbers.\n}',
   solution:'while (left < a.size) {\n    println(a[left])\n    left++\n}\nwhile (right < b.size) {\n    println(b[right])\n    right++\n}',cases,
   hints:['The loop ends when one list is finished. What about the other one?|El bucle termina cuando una lista se acaba. ¿Y la otra?','Add two loops after it, one for each list. At most one of them will do something.|Añade dos bucles después, uno por lista. Como máximo uno de ellos hará algo.'],
   verify:src=>grade(src,[...cases,['1\n2\n3\n4','1\n2\n3\n4'],['5\n5\n5\n5','5\n5\n5\n5'],['7\n8\n-3\n0','-3\n0\n7\n8']])},
  reflect:{costs:['It needs a second array as large as the first. Quicksort works in place, but its worst case is O(n²).|Necesita un segundo arreglo tan grande como el primero. Quicksort trabaja en el mismo lugar, pero su peor caso es O(n²).','With very few numbers, a simple insertion sort is faster. Real libraries mix both.|Con muy pocos números, una inserción simple es más rápida. Las bibliotecas reales mezclan ambas.'],
   mistakes:['Forgetting the numbers that remain when one half ends.|Olvidar los números que quedan cuando una mitad se acaba.','Writing `<` instead of `<=`. The order looks right, but equal records change places.|Escribir `<` en vez de `<=`. El orden parece correcto, pero los registros iguales cambian de lugar.'],
   real:['Java sorts arrays of objects with a stable relative of merge sort.|Java ordena los arreglos de objetos con un pariente estable de merge sort.','A database sorts more rows than fit in memory by merging sorted pieces from the disk.|Una base de datos ordena más filas de las que caben en memoria mezclando trozos ordenados del disco.']}},
 recall:[()=>({q:'Why does a merge look only at the front of each half?|¿Por qué la mezcla mira solo el primero de cada mitad?',opts:[['Each half is already sorted|Cada mitad ya está ordenada','Right. Nothing behind the front can be smaller.|Correcto. Nada detrás del primero puede ser menor.'],['The other numbers are not loaded|Los demás números no están cargados','They are there. We just do not need them yet.|Están ahí. Solo que aún no hacen falta.'],['Each half has one number|Cada mitad tiene un número','Only in the first merges.|Solo en las primeras mezclas.']],why:'Sorted halves hide their larger numbers behind the front.|Las mitades ordenadas guardan los mayores detrás del primero.'}),
  ()=>({q:'The list goes from 1,000 to 2,000 numbers. What happens with the rounds of halving?|La lista pasa de 1000 a 2000 números. ¿Qué pasa con las rondas de división?',opts:[['One more round|Una ronda más','Right. That is what log₂ n means.|Correcto. Eso significa log₂ n.'],['Twice as many|El doble','The numbers in each round double. The rounds do not.|Se duplican los números de cada ronda, no las rondas.'],['The same|Las mismas','One more split is needed to reach parts of one.|Hace falta una división más para llegar a partes de uno.']],why:'Doubling n adds one level.|Duplicar n añade un nivel.'})]
}
