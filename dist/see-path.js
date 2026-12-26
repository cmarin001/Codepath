// Lesson: the cheapest route. Dijkstra's search and the search by fewest roads really run on the map of the learner.
import {plate,words} from './see-draw.js'
const towns=['A','B','C','D','E','F'],roads=['AB','AC','BC','BD','CD','CE','DE','DF','EF'],first=[4,2,1,5,8,10,2,6,3]
const code={cheap:`best[from] = 0
queue.add(from, 0)
while (queue.isNotEmpty()) {
    val (at, cost) = queue.poll()     // the cheapest one
    if (at == to) break
    if (cost > best[at]) continue     // an old note
    for (road in roads[at]) {
        val next = cost + road.price
        if (next < best[road.to]) {
            best[road.to] = next
            came[road.to] = at
            queue.add(road.to, next)
        }
    }
}`,few:`seen.add(from)
queue.addLast(from)
while (queue.isNotEmpty()) {
    val at = queue.removeFirst()      // the oldest one
    if (at == to) break
    for (road in roads[at]) {
        if (road.to in seen) continue
        seen.add(road.to)
        came[road.to] = at
        queue.addLast(road.to)
    }
}`}
const key=r=>'w'+r,price=(i,a,b)=>i[key([a,b].sort().join(''))]
function build(i){
 const {op,from,to}=i,cheap=op==='cheap',best={[from]:0},came={},done=[],frames=[];let queue=[[from,0]]
 const links=a=>roads.filter(r=>r.includes(a)).map(r=>r.replace(a,'')),pay=Object.fromEntries(roads.map(r=>[r,i[key(r)]]))
 const add=(say,more={})=>frames.push({say,op,from,to,pay,best:{...best},done:[...done],queue:queue.map(q=>[...q]),now:done.at(-1)||from,facts:[['Route|Ruta',`${from} → ${to}`],['Towns visited|Pueblos visitados',done.length],[cheap?'Best price so far|Mejor precio por ahora':'Roads so far|Caminos por ahora',best[to]??'∞']],...more})
 add(cheap?`We start in ${from}, and that costs 0. The rest is unknown: ∞.|Empezamos en ${from}, y eso cuesta 0. Lo demás es desconocido: ∞.`:`We start in ${from}. This search counts roads and does not read the prices.|Empezamos en ${from}. Esta búsqueda cuenta caminos y no lee los precios.`,{line:1})
 while(queue.length){
  if(cheap)queue.sort((a,b)=>a[1]-b[1]||(a[0]<b[0]?-1:1))
  const [at,cost]=queue.shift()
  if(cheap&&cost>best[at]){add(`An old note says ${at} for ${cost}. We already have ${at} for ${best[at]}, so it goes in the bin.|Una nota vieja dice ${at} por ${cost}. Ya tenemos ${at} por ${best[at]}, así que va a la papelera.`,{line:6,look:at});continue}
  done.push(at)
  add(cheap?`${at} is the cheapest in the queue, with ${cost}. No other way can be cheaper, so ${at} is final.|${at} es el más barato de la cola, con ${cost}. Ningún otro camino puede ser más barato, así que ${at} es definitivo.`:`${at} has waited longest. It is ${cost} ${cost===1?'road':'roads'} away.|${at} es el que más ha esperado. Está a ${cost} ${cost===1?'camino':'caminos'}.`,{line:4,took:at})
  if(at===to)break
  for(const b of links(at)){
   const next=cheap?cost+price(i,at,b):cost+1,old=best[b]
   if(cheap?done.includes(b):old!==undefined)continue
   const wins=old===undefined||next<old;if(wins){best[b]=next;came[b]=at;queue.push([b,next])}
   const way=[at,b].sort().join('')
   add(cheap?`Through ${at}, ${b} costs ${cost} + ${price(i,at,b)} = ${next}. ${old===undefined?'It is the first way we know.':wins?`Better than ${old}, so we change it.`:`We already have ${old}, so nothing changes.`}|Por ${at}, ${b} cuesta ${cost} + ${price(i,at,b)} = ${next}. ${old===undefined?'Es el primer camino que conocemos.':wins?`Mejor que ${old}, así que lo cambiamos.`:`Ya tenemos ${old}, así que nada cambia.`}`:`${b} is new. It goes to the end of the queue.|${b} es nuevo. Va al final de la cola.`,{way,look:b,wins,line:cheap?(wins?10:9):8,better:old!==undefined&&wins})
  }
 }
 const path=[to];while(path[0]!==from)path.unshift(came[path[0]])
 const cost=path.slice(1).reduce((n,b,k)=>n+price(i,path[k],b),0),n=path.length-1
 add(cheap?`The cheapest route is ${path.join(' → ')}. It costs ${cost} and uses ${n} ${n===1?'road':'roads'}.|La ruta más barata es ${path.join(' → ')}. Cuesta ${cost} y usa ${n} ${n===1?'camino':'caminos'}.`:`The route with fewest roads is ${path.join(' → ')}: ${n} ${n===1?'road':'roads'}. It costs ${cost}, and this search never looked at that.|La ruta con menos caminos es ${path.join(' → ')}: ${n} ${n===1?'camino':'caminos'}. Cuesta ${cost}, y esta búsqueda nunca lo miró.`,{path,good:true,now:to})
 return {frames,path,cost,visited:done.length,code:code[op],lang:'Kotlin'}
}
const hands={say:'Press a price to raise it, press a town to travel there, or drag the traveller to another start.|Pulsa un precio para subirlo, pulsa un pueblo para viajar allí, o arrastra al viajero a otro inicio.',then:'play',
 tap(id,i){const r=/^t([A-F]{2})$/.exec(id)?.[1],a=/^n([A-F])$/.exec(id)?.[1];return r?{...i,[key(r)]:i[key(r)]+3>20?1:i[key(r)]+3}:a&&a!==i.from?{...i,to:a}:null},
 drop(id,over,i){const a=/^n([A-F])$/.exec(over||'')?.[1];return id==='pawn'&&a?{...i,from:a,to:a===i.to?i.from:i.to}:null}}
function draw(f,{narrow,t,hands:live}){
 const w=narrow?350:720,at=narrow?{A:[36,160],B:[118,68],C:[118,252],D:[226,68],E:[226,252],F:[306,160]}:{A:[70,162],B:[230,66],C:[230,258],D:[460,66],E:[460,258],F:[630,162]},s=narrow?52:76,h=narrow?38:50,items=[],end=f.path||[]
 const used=r=>end.some((a,k)=>k&&[a,end[k-1]].sort().join('')===r)
 for(const r of roads){
  const [a,b]=[...r],on=f.way===r,good=used(r),flip=good?end.indexOf(a)>end.indexOf(b):on&&f.now===b,[p,q]=flip?[at[b],at[a]]:[at[a],at[b]],d=`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`,mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,tw=narrow?30:36,th=26
  items.push({id:'w'+r,x:0,y:0,z:0,svg:`<g class="svWire sv-${good?'good':on?'hot':'line'}"><path d="${d}"/>${good||on?`<circle class="svRide" r="5" data-ride="${d}"/><circle class="svRide svLater" r="5" data-ride="${d}"/>`:''}</g>`})
  items.push({id:'t'+r,x:mx-tw/2,y:my-th/2-(on?4:0),z:1,live:on||!!live,...(live?{tap:'Raise the price|Subir el precio'}:{}),svg:plate(tw,th,{tone:good?'good':on?'hot':'plain',deep:3})+words(tw/2,19,f.pay[r],{at:'middle',size:15,mono:true,kind:f.op==='few'?'Soft':'Head'}),label:`Road ${a} to ${b}, price ${f.pay[r]}|Camino de ${a} a ${b}, precio ${f.pay[r]}`,info:`The road between ${a} and ${b} costs ${f.pay[r]}, in both directions.|El camino entre ${a} y ${b} cuesta ${f.pay[r]}, en ambos sentidos.`})
 }
 for(const a of towns){
  const [x,y]=at[a],known=f.best[a]!==undefined,final=f.done.includes(a),here=f.now===a||f.look===a
  items.push({id:'n'+a,x:x-s/2,y:y-h/2-(here?4:0),z:1,live:here||!!live,...(live?{tap:'Travel here|Viajar aquí'}:{}),svg:plate(s,h,{tone:end.includes(a)?'good':f.look===a?'hot':final?'safety':known?'data':'plain',deep:narrow?5:8})+words(narrow?8:12,h/2+7,a,{size:narrow?18:22,kind:'Head'})+words(s-(narrow?6:10),h/2+6,known?f.best[a]:'∞',{at:'end',size:narrow?15:18,mono:true})+(a===f.to?`<path class="svPawn" d="M${s-8} ${-h*.1}v-22l14 6-14 6"/>`:''),
   label:`Town ${a}${a===f.to?', the end':''}|Pueblo ${a}${a===f.to?', el final':''}`,info:final?`${a} is final: we know the best way to it.|${a} es definitivo: conocemos el mejor camino hasta él.`:known?`We know a way to ${a}, but a better one may still appear.|Conocemos un camino hasta ${a}, pero aún puede aparecer uno mejor.`:`Nobody has reached ${a} yet.|Nadie ha llegado aún a ${a}.`})
 }
 const [px,py]=at[f.now];items.push({id:'pawn',x:px-s/2+(narrow?8:12),y:py-h/2-(narrow?26:32),z:2,live:true,grip:!!live,svg:'<path class="svShade" d="M-4 27a11 4 0 1 0 24 0a11 4 0 1 0-24 0"/><path class="svPawn" d="M8 0a7 7 0 0 1 4 12.700l5 14.300H-1l5-14.300A7 7 0 0 1 8 0Z"/>',label:'The traveller|El viajero',info:'It stands in the town that the search is looking at.|Está en el pueblo que la búsqueda está mirando.'})
 // The queue: what the search knows and has not looked at yet.
 const qy=narrow?330:326,qw=narrow?52:66,sorted=f.op==='cheap'?[...f.queue].sort((a,b)=>a[1]-b[1]||(a[0]<b[0]?-1:1)):f.queue
 items.push({id:'qt',x:8,y:qy-12,z:0,svg:words(0,0,t(f.op==='cheap'?'Queue, the cheapest first|Cola, primero el más barato':'Queue, the oldest first|Cola, primero el más antiguo'),{size:14,kind:'Soft'})})
 sorted.slice(0,narrow?5:8).forEach(([a,c],k)=>items.push({id:'q'+a+c,x:8+k*(qw+14),y:qy,z:1,from:[at[a][0]-s/2,at[a][1]],svg:plate(qw,30,{tone:k?'plain':'hot',deep:4})+words(qw/2,21,a+' '+c,{at:'middle',size:15,mono:true}),label:`Waiting: ${a}, ${c}|En espera: ${a}, ${c}`,info:k?`${a} waits its turn.|${a} espera su turno.`:`${a} is next.|${a} es el siguiente.`}))
 if(!sorted.length)items.push({id:'q0',x:8,y:qy+20,z:0,svg:words(0,0,t('empty|vacía'),{size:14,kind:'Soft'})})
 return {w,h:qy+40,items,alt:`A map of six towns. The search goes from ${f.from} to ${f.to} and has visited ${f.done.join(', ')||'none'}.|Un mapa de seis pueblos. La búsqueda va de ${f.from} a ${f.to} y ha visitado ${f.done.join(', ')||'ninguno'}.`}
}
const uses=(m,a,b)=>m.path.some((x,k)=>k&&[x,m.path[k-1]].sort().join('')===a+b),trip=i=>i.op==='cheap'&&i.from==='A'&&i.to==='F'
export default {
 v:1,id:'path',truth:'real',
 note:'Your browser runs both searches in JavaScript on this map. Every price in the queue is worked out in front of you.|Tu navegador ejecuta las dos búsquedas en JavaScript sobre este mapa. Cada precio de la cola se calcula delante de ti.',
 goals:['Follow the queue of Dijkstra’s search|Seguir la cola de la búsqueda de Dijkstra','Tell "fewest roads" from "cheapest"|Distinguir "menos caminos" de "más barato"','Say when a town is final|Decir cuándo un pueblo es definitivo'],
 needs:['v:growth'],
 sources:[['Princeton: Shortest Paths','https://algs4.cs.princeton.edu/44sp/'],['OpenDSA: Shortest-Paths Problems','https://opendsa-server.cs.vt.edu/ODSA/Books/Everything/html/GraphShortest.html'],['RFC 2328: OSPF Version 2','https://www.rfc-editor.org/rfc/rfc2328.html']],
 controls:[{id:'op',type:'select',label:'Search for|Buscar',options:[['cheap','the cheapest route (Dijkstra)|la ruta más barata (Dijkstra)'],['few','the fewest roads (breadth first)|menos caminos (en anchura)']]},{id:'from',type:'select',label:'Start|Inicio',options:towns.map(a=>[a,a+'|'+a])},{id:'to',type:'select',label:'End|Final',options:towns.map(a=>[a,a+'|'+a])},...roads.map(r=>({id:key(r),type:'number',min:1,max:20,label:`Price ${r[0]}–${r[1]}|Precio ${r[0]}–${r[1]}`}))],
 start:{op:'cheap',from:'A',to:'F',...Object.fromEntries(roads.map((r,k)=>[key(r),first[k]]))},build,draw,hands,
 steps:{
  context:{text:['A map app finds your way in less than a second. It cannot try every route: with a few hundred streets there are more routes than atoms in your body.|Una app de mapas encuentra tu camino en menos de un segundo. No puede probar todas las rutas: con unos cientos de calles hay más rutas que átomos en tu cuerpo.','It needs a rule that says which town to look at next, and when it can stop.|Necesita una regla que diga qué pueblo mirar ahora y cuándo puede parar.']},
  picture:{at:'end',text:['Pour water into town A. It runs along all the roads at the same speed, and a cheap road is a short pipe.|Vierte agua en el pueblo A. Corre por todos los caminos a la misma velocidad, y un camino barato es un tubo corto.','The water reaches each town by its cheapest way. The first time a town gets wet, you know its price.|El agua llega a cada pueblo por su camino más barato. La primera vez que un pueblo se moja, sabes su precio.']},
  predict:{text:['The numbers are prices. A → B → D → F uses only three roads, and it costs 4 + 5 + 6 = 15.|Los números son precios. A → B → D → F usa solo tres caminos y cuesta 4 + 5 + 6 = 15.'],
   ask:m=>({q:'What does the cheapest route from A to F cost?|¿Cuánto cuesta la ruta más barata de A a F?',opts:[[`${m.cost}|${m.cost}`,'Yes. It goes through all the towns, with five cheap roads.|Sí. Pasa por todos los pueblos, con cinco caminos baratos.'],['15, because it has the fewest roads|15, porque tiene menos caminos','Few roads are not always cheap roads. Try going to B through C.|Pocos caminos no siempre son caminos baratos. Prueba a ir a B por C.'],['14|14','Close. You found the cheap way to D. Is the last road the best one?|Casi. Encontraste el camino barato hasta D. ¿Es el último camino el mejor?']],why:'A → C → B → D → E → F costs 2 + 1 + 5 + 2 + 3.|A → C → B → D → E → F cuesta 2 + 1 + 5 + 2 + 3.'})},
  watch:{text:['The search always takes the cheapest town of the queue. Look at B: its price changes once.|La búsqueda siempre toma el pueblo más barato de la cola. Mira B: su precio cambia una vez.']},
  explain:{text:['When a town leaves the queue, its price is final. Every other way has to pass through a town that already costs the same or more.|Cuando un pueblo sale de la cola, su precio es definitivo. Cualquier otro camino tiene que pasar por un pueblo que ya cuesta lo mismo o más.','That only works if no road has a negative price. A road that pays you would break the promise.|Eso solo funciona si ningún camino tiene precio negativo. Un camino que te paga rompería la promesa.','When we find a better way we add a new note to the queue. The old one stays there and is ignored later.|Cuando hallamos un camino mejor, añadimos una nota nueva a la cola. La vieja se queda ahí y luego se ignora.'],
   moments:[['B gets a better price|B consigue un precio mejor',f=>f.findIndex(x=>x.better)],['An old note is ignored|Se ignora una nota vieja',f=>f.findIndex(x=>x.line===6)],['The route is ready|La ruta está lista',f=>f.length-1]]},
  explore:{text:['Change prices, the start and the end. Then compare the two searches on the same map.|Cambia los precios, el inicio y el final. Luego compara las dos búsquedas en el mismo mapa.'],
   missions:[{say:'Find a trip where the search visits only two towns.|Encuentra un viaje en el que la búsqueda visite solo dos pueblos.',done:m=>m.visited===2},{say:'With the fewest roads, get a route that costs more than 20.|Con menos caminos, consigue una ruta que cueste más de 20.',done:(m,i)=>i.op==='few'&&m.cost>20},{say:'Make the cheapest route from A to F use only three roads.|Haz que la ruta más barata de A a F use solo tres caminos.',done:(m,i)=>trip(i)&&m.path.length===4}]},
  challenge:{kind:'goals',say:'You set the tolls. Always from A to F, with the cheapest route.|Tú pones los peajes. Siempre de A a F, con la ruta más barata.',
   goals:[{say:'There is a festival in C. Make the drivers avoid it.|Hay una fiesta en C. Haz que los conductores la eviten.',done:(m,i)=>trip(i)&&!m.path.includes('C')},{say:'The road C–E is new. Make the drivers use it.|El camino C–E es nuevo. Haz que los conductores lo usen.',done:(m,i)=>trip(i)&&uses(m,'C','E')},{say:'Make the trip cost 20 or more, even for a driver who finds the best route.|Haz que el viaje cueste 20 o más, incluso para quien encuentra la mejor ruta.',done:(m,i)=>trip(i)&&m.cost>=20}],
   hints:['One expensive road does not stop anybody if there is another way around.|Un camino caro no detiene a nadie si hay otra forma de rodearlo.','To raise the best price, raise all the roads that leave A, or all that reach F.|Para subir el mejor precio, sube todos los caminos que salen de A, o todos los que llegan a F.']},
  reflect:{costs:['With a heap as the queue, the work is about O((V + E) log V): towns plus roads, times a small factor.|Con un montículo como cola, el trabajo es cerca de O((V + E) log V): pueblos más caminos, por un factor pequeño.','If all the roads cost the same, use breadth first. It is simpler and gives the same route length.|Si todos los caminos cuestan lo mismo, usa la búsqueda en anchura. Es más simple y da una ruta igual de corta.'],
   mistakes:['Marking a town as final when you first see it, and not when it leaves the queue.|Marcar un pueblo como definitivo al verlo por primera vez, y no cuando sale de la cola.','Using it with negative prices. Bellman–Ford is made for that.|Usarla con precios negativos. Para eso está Bellman–Ford.'],
   real:['Routers inside a network share their link costs and each one runs Dijkstra. The protocol is called OSPF.|Los routers de una red comparten el coste de sus enlaces y cada uno ejecuta Dijkstra. El protocolo se llama OSPF.','Map apps start from this idea and add shortcuts that were worked out before.|Las apps de mapas parten de esta idea y añaden atajos calculados antes.']}},
 recall:[()=>({q:'When is the price of a town final in Dijkstra’s search?|¿Cuándo es definitivo el precio de un pueblo en la búsqueda de Dijkstra?',opts:[['When it leaves the queue|Cuando sale de la cola','Right. It was the cheapest of all that were waiting.|Correcto. Era el más barato de todos los que esperaban.'],['When it enters the queue|Cuando entra en la cola','A cheaper way may still appear, as it did with B.|Aún puede aparecer un camino más barato, como pasó con B.'],['Only when all the towns were visited|Solo cuando se visitaron todos los pueblos','The search can stop as soon as the end leaves the queue.|La búsqueda puede parar en cuanto el final sale de la cola.']],why:'The queue always gives the cheapest one, and prices never go down along a road.|La cola siempre da el más barato, y los precios nunca bajan a lo largo de un camino.'}),
  ()=>({q:'You want the fewest changes on the metro. Each change counts the same. Which search is enough?|Quieres los menos transbordos en el metro. Cada uno cuenta igual. ¿Qué búsqueda basta?',opts:[['Breadth first|En anchura','Right. It goes outwards one step at a time.|Correcto. Avanza hacia fuera un paso cada vez.'],['Depth first|En profundidad','It finds a way, but it may be a very long one.|Encuentra un camino, pero puede ser muy largo.'],['Trying all the routes|Probar todas las rutas','It works with a very small map only.|Solo funciona con un mapa muy pequeño.']],why:'With equal prices, the oldest in the queue is also the nearest.|Con precios iguales, el más antiguo de la cola es también el más cercano.'})]
}
