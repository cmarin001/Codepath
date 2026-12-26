// Lesson: a binary search tree. The same three small functions of the code panel run here on the numbers of the learner.
import {plate,words} from './see-draw.js'
import {grade} from './see-memory.js'
const code={
build:`fun insert(root: Node, x: Int) {
    var at = root
    while (true) {
        val next = if (x < at.value) at.left else at.right
        if (next == null) break
        at = next
    }
    if (x < at.value) at.left = Node(x) else at.right = Node(x)
}`,
find:`fun find(root: Node?, x: Int): Boolean {
    var at = root
    while (at != null) {
        if (x == at.value) return true
        at = if (x < at.value) at.left else at.right
    }
    return false
}`,
walk:`fun walk(at: Node?) {
    if (at == null) return
    walk(at.left)
    println(at.value)
    walk(at.right)
}`}
// Nodes are {v,up,left,right,deep}, found by their number.
export function grow(list){const tree={};for(const v of list){let at=tree[list[0]];if(!at){tree[v]={v,deep:1};continue}while(true){const side=v<at.v?'left':'right';if(at[side]===undefined){at[side]=v;tree[v]={v,up:at.v,deep:at.deep+1};break}at=tree[at[side]]}}return tree}
export const tall=tree=>Math.max(...Object.values(tree).map(n=>n.deep))
const below=(tree,v)=>v===undefined?[]:[v,...below(tree,tree[v].left),...below(tree,tree[v].right)]
function build({list,op,x}){
 if(new Set(list).size<list.length)return {error:'Use each number once. This tree keeps no repeated numbers.|Usa cada número una vez. Este árbol no guarda números repetidos.'}
 const whole=grow(list),height=tall(whole),frames=[];let looks=0,found=false
 const add=(say,more={})=>frames.push({say,op,list,full:whole,tree:whole,off:[],out:[],facts:[['Numbers|Números',more.tree?Object.keys(more.tree).length:list.length],['Height|Altura',more.tree?tall(more.tree):height],['Looks|Miradas',looks]],...more})
 if(op==='build')list.forEach((v,i)=>{
  if(!i)return add(`${v} arrives first, so it becomes the root.|${v} llega primero, así que es la raíz.`,{tree:grow([v]),line:2,fresh:v})
  const tree=grow(list.slice(0,i));let at=list[0]
  while(true){looks++;const small=v<at,next=tree[at][small?'left':'right'];add(`${v} is ${small?'smaller':'bigger'} than ${at}, so it goes ${small?'left':'right'}.${next===undefined?' The place is free.':''}|${v} es ${small?'menor':'mayor'} que ${at}, así que va a la ${small?'izquierda':'derecha'}.${next===undefined?' El lugar está libre.':''}`,{tree,at,guest:v,line:4});if(next===undefined)break;at=next}
  add(`${v} stays there, below ${at}.|${v} se queda ahí, debajo de ${at}.`,{tree:grow(list.slice(0,i+1)),fresh:v,line:8})
 })
 if(op==='find'){
  add(`We look for ${x}. It begins at the root.|Buscamos el ${x}. Se empieza en la raíz.`,{guest:x,at:list[0],line:2})
  const off=[];let at=list[0]
  while(at!==undefined){
   looks++;if(at===x){found=true;add(`Found ${x} after ${looks} ${looks===1?'look':'looks'}.|El ${x} aparece tras ${looks} ${looks===1?'mirada':'miradas'}.`,{guest:x,at,off:[...off],line:4,good:true});break}
   const n=whole[at],small=x<at,gone=below(whole,small?n.right:n.left);off.push(at,...gone)
   add(`${x} is ${small?'smaller':'bigger'} than ${at}. ${gone.length?`${gone.length===1?'The only number':'The '+gone.length+' numbers'} on the ${small?'right':'left'} cannot be it, so nobody looks there.`:'Nothing hangs on the other side.'}|${x} es ${small?'menor':'mayor'} que ${at}. ${gone.length?`${gone.length===1?'El único número':'Los '+gone.length+' números'} a la ${small?'derecha':'izquierda'} no ${gone.length===1?'puede':'pueden'} ser, así que nadie mira ahí.`:'Al otro lado no cuelga nada.'}`,{guest:x,at,off:[...off],line:5,cut:gone.length})
   at=n[small?'left':'right']
  }
  if(!found)add(`There is no place left to look. ${x} is not in the tree, and that took ${looks} ${looks===1?'look':'looks'}.|No queda dónde mirar. El ${x} no está en el árbol, y saberlo costó ${looks} ${looks===1?'mirada':'miradas'}.`,{off:[...off],line:7,bad:true})
 }
 if(op==='walk'){
  const out=[];add('To print in order: first everything on the left, then the number itself, then everything on the right.|Para imprimir en orden: primero todo lo de la izquierda, luego el número, luego todo lo de la derecha.',{at:list[0],line:1})
  const go=v=>{if(v===undefined)return;const n=whole[v];go(n.left);out.push(v);looks++;add(`${n.left===undefined?'Nothing smaller is left below':'Everything smaller came out already'}, so ${v} comes out.|${n.left===undefined?'Debajo no queda nada menor':'Todo lo menor ya salió'}, así que sale el ${v}.`,{at:v,out:[...out],line:4});go(n.right)}
  go(list[0]);add('The numbers came out sorted, and nobody sorted them. The shape of the tree did it.|Los números salieron ordenados, y nadie los ordenó. Lo hizo la forma del árbol.',{out:[...out],good:true})
 }
 return {frames,height,looks,found,code:code[op],lang:'Kotlin'}
}
const hands={say:'Press a number to make it the root. Drag one onto another to insert it just before. The tree takes a new shape.|Pulsa un número para hacerlo raíz. Arrastra uno sobre otro para insertarlo justo antes. El árbol cambia de forma.',then:'end',
 tap(id,i){const v=+/^n(\d+)$/.exec(id)?.[1];return v?{...i,list:[v,...i.list.filter(a=>a!==v)]}:null},
 drop(id,over,i){const v=+/^n(\d+)$/.exec(id)?.[1],b=+/^n(\d+)$/.exec(over||'')?.[1];if(!v||!b||v===b)return null;const list=i.list.filter(a=>a!==v);list.splice(list.indexOf(b),0,v);return {...i,list}}}
function draw(f,{narrow,t,hands:live}){
 const w=narrow?350:720,s=narrow?34:48,h=narrow?30:38,row=narrow?50:58,order=[...f.list].sort((a,b)=>a-b),slot=(w-16)/f.list.length,items=[],top=narrow?62:58
 // The column of a number is its place in the sorted list, so left always means smaller.
 const X=v=>8+slot*order.indexOf(v)+(slot-s)/2-3,Y=v=>top+(f.tree[v].deep-1)*row
 items.push({id:'order',x:8,y:18,z:0,svg:words(0,0,t(narrow?'Order:|Orden:':'They arrived in this order:|Llegaron en este orden:'),{size:14,kind:'Soft'})+words(narrow?52:182,0,f.list.join('  '),{size:14,mono:true})})
 for(const n of Object.values(f.tree)){
  const {v}=n,off=f.off.includes(v)&&f.at!==v,out=f.out.includes(v),here=f.at===v
  if(n.up!==undefined){const x1=X(n.up)+s/2,y1=Y(n.up)+h,x2=X(v)+s/2+4,y2=Y(v)-6,d=`M${x1} ${y1}C${x1} ${y1+14} ${x2} ${y2-14} ${x2} ${y2}`,on=f.fresh===v||f.op==='find'&&!off&&(here||f.good&&f.off.includes(n.up)&&!f.off.includes(v)&&v===f.at)
   items.push({id:'w'+v,x:0,y:0,z:0,svg:`<g class="svWire sv-${on?'hot':'line'}${off?' svDash':''}"><path d="${d}"/>${on?`<circle class="svRide" r="4" data-ride="${d}"/>`:''}</g>`})}
  items.push({id:'n'+v,x:X(v),y:Y(v)-(here?4:0),z:1,live:here||f.fresh===v||!!live,...(live?{grip:true,tap:'Make it the root|Hacerlo raíz'}:{}),
   svg:plate(s,h,{tone:off?'ghost':here?(f.good?'good':'hot'):f.fresh===v?'good':out?'safety':'data',deep:off?0:narrow?4:6})+words(s/2,h/2+6,v,{at:'middle',size:narrow?16:20,mono:true,kind:off?'Soft':'Head'}),
   label:`Number ${v}|Número ${v}`,info:`${v} is at level ${n.deep}, so finding it takes ${n.deep} ${n.deep===1?'look':'looks'}. Everything on its left is smaller and everything on its right is bigger.|${v} está en el nivel ${n.deep}, así que encontrarlo cuesta ${n.deep} ${n.deep===1?'mirada':'miradas'}. Todo a su izquierda es menor y todo a su derecha es mayor.`})
 }
 // The number that travels stands on the node that it is compared with.
 if(f.guest!==undefined&&f.at!==undefined&&!f.good)items.push({id:f.op==='build'?'n'+f.guest:'guest',x:X(f.at)+(narrow?6:10),y:Y(f.at)-h-(narrow?1:0),z:2,live:true,from:[w/2-s/2,0],svg:plate(s,h,{tone:'message',deep:narrow?4:6})+words(s/2,h/2+6,f.guest,{at:'middle',size:narrow?16:20,mono:true,kind:'Head'})})
 const base=top+tall(f.full)*row+8
 if(f.op==='walk'){
  items.push({id:'shelf',x:6,y:base+h+4,z:0,svg:plate(w-24,8,{tone:'plain',deep:5})})
  f.out.forEach((v,i)=>items.push({id:'o'+v,x:8+slot*i+(slot-s)/2-3,y:base+4,z:2,from:[X(v),Y(v)],svg:plate(s,h,{tone:'good',deep:narrow?4:6})+words(s/2,h/2+6,v,{at:'middle',size:narrow?16:20,mono:true,kind:'Head'})}))
 }
 return {w,h:base+(f.op==='walk'?h+24:0),items,alt:`A search tree with ${Object.keys(f.tree).length} numbers and height ${tall(f.tree)}. The root is ${f.list[0]}.|Un árbol de búsqueda con ${Object.keys(f.tree).length} números y altura ${tall(f.tree)}. La raíz es ${f.list[0]}.`}
}
const line=[1,2,3,4,5,6,7],cases=[['4','4'],['14','3']]
export default {
 v:1,id:'tree',truth:'real',
 note:'Your browser runs these three functions in JavaScript on your numbers. The looks are counted, not estimated.|Tu navegador ejecuta estas tres funciones en JavaScript con tus números. Las miradas se cuentan, no se estiman.',
 goals:['Follow a search from the root|Seguir una búsqueda desde la raíz','Explain why the order of arrival changes the speed|Explicar por qué el orden de llegada cambia la velocidad','Say what "balanced" buys you|Decir qué se gana con "equilibrado"'],
 needs:['v:growth'],
 sources:[['OpenDSA: Binary Search Trees','https://opendsa-server.cs.vt.edu/ODSA/Books/Everything/html/BST.html'],['Princeton: Binary Search Trees','https://algs4.cs.princeton.edu/32bst/'],['PostgreSQL: B-Tree indexes','https://www.postgresql.org/docs/current/btree.html']],
 controls:[{id:'list',type:'list',least:2,most:8,min:1,max:99,label:'Numbers, in order of arrival|Números, en orden de llegada'},{id:'op',type:'select',label:'What to do|Qué hacer',options:[['build','insert them one by one|insertarlos uno a uno'],['find','look for a number|buscar un número'],['walk','print them in order|imprimirlos en orden']]},{id:'x',type:'number',min:1,max:99,label:'Number to look for|Número que se busca'}],
 start:{list:[8,3,10,1,6,14,4],op:'build',x:4},build,draw,hands,
 steps:{
  context:{at:'end',text:['You have a million users sorted by name, and new ones arrive every second. How do you find one quickly, and still add the new ones?|Tienes un millón de usuarios ordenados por nombre, y llegan nuevos cada segundo. ¿Cómo encuentras uno rápido y a la vez añades los nuevos?','A sorted array is quick to search, but each new name pushes the others along. A tree gives you both.|En un arreglo ordenado se busca rápido, pero cada nombre nuevo empuja a los demás. Un árbol te da las dos cosas.']},
  picture:{at:'end',text:['Think of the game "higher or lower". Each answer throws away many numbers at once.|Piensa en el juego "más alto o más bajo". Cada respuesta descarta muchos números a la vez.','In this tree each number asks that question. Smaller ones hang on its left, bigger ones on its right.|En este árbol cada número hace esa pregunta. Los menores cuelgan a su izquierda, los mayores a su derecha.','A new number walks down the questions until it finds a free place.|Un número nuevo baja por las preguntas hasta que encuentra un lugar libre.']},
  predict:{set:{list:line,op:'find',x:7},text:['These seven numbers arrived already sorted: first 1, then 2, up to 7. Now we look for 7.|Estos siete números llegaron ya ordenados: primero 1, luego 2, hasta 7. Ahora buscamos el 7.'],
   ask:m=>({q:'How many numbers will the search look at?|¿Cuántos números mirará la búsqueda?',opts:[[`${m.looks}|${m.looks}`,'Yes. Each new number was the biggest, so it always went right. The tree became a line.|Sí. Cada número nuevo era el mayor, así que siempre fue a la derecha. El árbol quedó como una línea.'],['3, because seven numbers fit in three levels|3, porque siete números caben en tres niveles','They would fit. Look at the drawing: do they?|Cabrían. Mira el dibujo: ¿es así?'],['1, because 7 arrived last|1, porque el 7 llegó el último','The search always begins at the root, and that is the first one.|La búsqueda siempre empieza en la raíz, y esa es la primera.']],why:'The order of arrival decides the shape, and the shape decides the speed.|El orden de llegada decide la forma, y la forma decide la velocidad.'})},
  watch:{set:{list:line,op:'find',x:7},text:['The search asks each number in turn, and no question throws anything away. This tree is as slow as a list.|La búsqueda pregunta a cada número, y ninguna pregunta descarta nada. Este árbol es tan lento como una lista.']},
  explain:{set:{list:[4,2,6,1,3,5,7],op:'find',x:7},text:['The same seven numbers, but 4 arrived first. Now each question throws away half of what is left.|Los mismos siete números, pero el 4 llegó primero. Ahora cada pregunta descarta la mitad de lo que queda.','Three looks for seven numbers, and twenty for a million: O(log n). In the line it was O(n).|Tres miradas para siete números, y veinte para un millón: O(log n). En la línea era O(n).','Real trees do not trust the order of arrival. AVL and red-black trees turn small groups of nodes to stay low.|Los árboles reales no confían en el orden de llegada. Los AVL y los rojo-negros giran pequeños grupos de nodos para no crecer en altura.'],
   moments:[['Half is thrown away|Se descarta la mitad',f=>f.findIndex(x=>x.cut===3)],['Found in three looks|Encontrado en tres miradas',f=>f.length-1]]},
  explore:{at:'end',text:['Change the shape with your hand. The height is the worst number of looks.|Cambia la forma con la mano. La altura es el peor número de miradas.'],
   missions:[{say:'Put these seven numbers in a tree of height 3.|Pon estos siete números en un árbol de altura 3.',done:(m,i)=>i.list.length===7&&m.height===3},{say:'Make a tree that is one long path, with a list that is not sorted. Five numbers or more.|Haz un árbol que sea un solo camino largo, con una lista que no esté ordenada. Cinco números o más.',done:(m,i)=>i.list.length>4&&m.height===i.list.length&&!i.list.every((v,k,a)=>!k||a[k-1]<v)&&!i.list.every((v,k,a)=>!k||a[k-1]>v)},{say:'With six numbers or more, prove in two looks that a number is not there.|Con seis números o más, demuestra en dos miradas que un número no está.',done:(m,i)=>i.op==='find'&&i.list.length>5&&!m.found&&m.looks<=2}]},
  challenge:{kind:'code',say:'A tree can live in three arrays. `left[i]` and `right[i]` say where the children of number `i` are, and -1 means nobody. Print how many looks it takes to find x, or -1 if it is not there. Now the program always goes left.|Un árbol puede vivir en tres arreglos. `left[i]` y `right[i]` dicen dónde están los hijos del número `i`, y -1 significa que no hay. Imprime cuántas miradas cuesta encontrar x, o -1 si no está. Ahora el programa siempre va a la izquierda.',
   starter:'fun main() {\n    val value = intArrayOf(8, 3, 10, 1, 6, 14, 4)\n    val left = intArrayOf(1, 3, -1, -1, 6, -1, -1)\n    val right = intArrayOf(2, 4, 5, -1, -1, -1, -1)\n    val x = readln().toInt()\n    var at = 0\n    var looks = 0\n    var answer = -1\n    while (at != -1) {\n        looks++\n        if (value[at] == x) {\n            answer = looks\n            at = -1\n        } else {\n            at = left[at]\n        }\n    }\n    println(answer)\n}',
   solution:'if (x < value[at]) {\n                at = left[at]\n            } else {\n                at = right[at]\n            }',cases,
   hints:['One comparison between x and `value[at]` tells you the side.|Una comparación entre x y `value[at]` te dice el lado.','Smaller goes to `left[at]`, and the rest goes to `right[at]`.|El menor va a `left[at]`, y el resto a `right[at]`.'],
   verify:src=>grade(src,[...cases,['8','1'],['1','3'],['6','3'],['7','-1'],['99','-1']])},
  reflect:{costs:['Each number needs two more places for its children, and they are spread in memory. An array is more compact.|Cada número necesita dos lugares más para sus hijos, y están repartidos por la memoria. Un arreglo es más compacto.','Keeping the tree low costs some work in each insert.|Mantener el árbol bajo cuesta algo de trabajo en cada inserción.'],
   mistakes:['Saying "a search tree is O(log n)". Only a balanced one is.|Decir "un árbol de búsqueda es O(log n)". Solo lo es uno equilibrado.','Inserting data that is already sorted into a simple tree.|Insertar datos ya ordenados en un árbol simple.'],
   real:['`TreeMap` in Java and Kotlin is a red-black tree. It keeps its keys sorted.|`TreeMap` en Java y Kotlin es un árbol rojo-negro. Mantiene sus claves ordenadas.','Database indexes use B-trees: the same idea, with hundreds of children for each node, because reading a page from disk is slow.|Los índices de bases de datos usan B-trees: la misma idea, con cientos de hijos por nodo, porque leer una página del disco es lento.']}},
 recall:[()=>({q:'Which order of arrival gives the lowest tree?|¿Qué orden de llegada da el árbol más bajo?',opts:[['4, 2, 6, 1, 3, 5, 7|4, 2, 6, 1, 3, 5, 7','Right. The middle one arrives first, so both sides are equal.|Correcto. El del medio llega primero, así que ambos lados son iguales.'],['1, 2, 3, 4, 5, 6, 7|1, 2, 3, 4, 5, 6, 7','Each one is bigger than all the others, so it is a line.|Cada uno es mayor que los anteriores, así que es una línea.'],['7, 6, 5, 4, 3, 2, 1|7, 6, 5, 4, 3, 2, 1','A line too, to the other side.|También es una línea, hacia el otro lado.']],why:'The root should have half of the numbers on each side.|La raíz debería tener la mitad de los números a cada lado.'}),
  ()=>({q:'How do you print a search tree in order?|¿Cómo se imprime un árbol de búsqueda en orden?',opts:[['Left side, itself, right side|Lado izquierdo, él mismo, lado derecho','Right. Smaller ones first, bigger ones later.|Correcto. Primero los menores, después los mayores.'],['Itself, left side, right side|Él mismo, lado izquierdo, lado derecho','Then the root comes out first, and it is not the smallest.|Así la raíz sale primero, y no es la menor.'],['Level by level|Nivel por nivel','That is useful to see its shape, but it is not sorted.|Eso sirve para ver su forma, pero no está ordenado.']],why:'Everything on the left is smaller, so it must come out before.|Todo lo de la izquierda es menor, así que debe salir antes.'})]
}
