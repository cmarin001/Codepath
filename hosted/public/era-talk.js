// What the companions say. Their character changes the words around a fact, never the fact.
import {cities,parts,clean,nouns} from './era-parts.js'
import {every} from './era-cross.js'
import {hows,keyed,nameOf} from './era-deal.js'
import {picks,words as pickWords} from './era-drill.js'
import {clue as yardClue} from './era-yard.js'
import {clue as cityClue} from './era-city.js'
import {clue as globeClue} from './era-globe.js'
import {clue as sealClue} from './era-seal.js'
import {gaps,need} from './era-sim.js'
import {draw} from './era-design.js'
export const who=['ember','moss','vesper','nova','mango','limon'],names=['Ember','Moss','Vesper','Nova','Mango','Limón']
const lines=[
{mission:'New order on the counter! Let’s read it before we heat the oven.|¡Pedido nuevo en el mostrador! Leámoslo antes de prender el horno.',guess:'Before we bake: what do you think will come out?|Antes de hornear: ¿qué crees que va a salir?',right:'You smelled it before it was done!|¡Lo oliste antes de que estuviera listo!',wrong:'Not what we expected. That is the tasty part of learning.|No salió lo que esperábamos. Esa es la parte rica de aprender.',win:'Golden crust! It holds.|¡Corteza dorada! Aguanta.',fail:'It sank in the middle. Look at the red goal and change one thing.|Se hundió en el centro. Mira la meta roja y cambia una sola cosa.',hint:'Try a small pinch of this.|Prueba con una pizca de esto.',boss:'Big oven tonight. Deep breath, then the first tray.|Horno grande esta noche. Respira hondo y va la primera bandeja.'},
{mission:'Let’s sit with this one for a moment. What do these people need?|Sentémonos un momento con esta. ¿Qué necesita esta gente?',guess:'Close your eyes and picture it running. What do you see?|Cierra los ojos e imagínalo funcionando. ¿Qué ves?',right:'You saw it. The picture in your head is getting clear.|Lo viste. La imagen en tu cabeza se está aclarando.',wrong:'The forest answered something else. Let’s listen to it.|El bosque respondió otra cosa. Escuchémoslo.',win:'It stands, quiet and steady.|Se mantiene, tranquilo y firme.',fail:'No hurry. One red goal, one small change.|Sin prisa. Una meta roja, un cambio pequeño.',hint:'Here is a leaf to follow.|Aquí tienes una hoja que seguir.',boss:'It is a large storm, made of small drops. We know each drop.|Es una tormenta grande, hecha de gotas pequeñas. Conocemos cada gota.'},
{mission:'A new page. Read the story first: the design is hidden in it.|Una página nueva. Lee primero la historia: el diseño se esconde en ella.',guess:'Every tale has an ending. Which one do you foresee?|Todo cuento tiene un final. ¿Cuál prevés?',right:'You read the ending before I turned the page.|Leíste el final antes de que pasara la página.',wrong:'A twist! Good stories, and good tests, have them.|¡Un giro! Las buenas historias, y las buenas pruebas, los tienen.',win:'And so the system lived. Write down why.|Y así vivió el sistema. Escribe por qué.',fail:'This chapter ends badly. Which line would you rewrite?|Este capítulo termina mal. ¿Qué línea reescribirías?',hint:'I found a note in the margin.|Encontré una nota en el margen.',boss:'This is the chapter they will tell later.|Este es el capítulo que contarán después.'},
{mission:'Mission received. Requirements, workload, limits. In that order.|Misión recibida. Requisitos, carga, límites. En ese orden.',guess:'State your hypothesis. Then we measure.|Di tu hipótesis. Luego medimos.',right:'Hypothesis confirmed.|Hipótesis confirmada.',wrong:'Hypothesis rejected. That is useful data.|Hipótesis rechazada. Es un dato útil.',win:'All goals verified.|Todas las metas verificadas.',fail:'One reading is out of range. Isolate it.|Una lectura está fuera de rango. Aíslala.',hint:'New data.|Dato nuevo.',boss:'Many systems, one crew. Check each one before launch.|Muchos sistemas, una tripulación. Revisa cada uno antes del despegue.'},
{mission:'My people need us! Tell me, architect, what do they ask for?|¡Mi pueblo nos necesita! Dime, ¿qué piden?',guess:'A king must decide before he knows. What will happen?|Un rey debe decidir antes de saber. ¿Qué pasará?',right:'Wise as a throne with legs!|¡Tanta sabiduría como un trono con patas!',wrong:'Even kings miss. We look again.|Hasta los reyes fallan. Miramos otra vez.',win:'By my whiskers, it holds! Sound the trumpets.|¡Por mis bigotes, aguanta! Que suenen las trompetas.',fail:'A wall fell. No shame. Which stone was weak?|Cayó un muro. No hay vergüenza. ¿Qué piedra estaba débil?',hint:'A royal whisper for you.|Un susurro real para ti.',boss:'The whole kingdom is watching. I will stand beside you.|Todo el reino mira. Yo estaré a tu lado.'},
{mission:'A new board. See all the pieces before you touch one.|Un tablero nuevo. Mira todas las piezas antes de tocar una.',guess:'Think one move ahead. What does the board answer?|Piensa una jugada adelante. ¿Qué responde el tablero?',right:'You calculated it. Good eye.|Lo calculaste. Buen ojo.',wrong:'The board had another idea. Remember this position.|El tablero tenía otra idea. Recuerda esta posición.',win:'Checkmate, and with no wasted move.|Jaque mate, y sin una jugada de sobra.',fail:'We lost a piece, not the game. Look at the red goal.|Perdimos una pieza, no la partida. Mira la meta roja.',hint:'Look at this square.|Mira esta casilla.',boss:'The final game. Every piece you learned is on the board.|La partida final. Cada pieza que aprendiste está en el tablero.'}]
export const say=(hero,event)=>(lines[hero]||lines[5])[event]
export const events=Object.keys(lines[0])

export const causes={index:'It reads every row for each answer|Lee todas las filas para cada respuesta',small:'It is too small for the work|Es demasiado pequeña para el trabajo',one:'It has only one copy, and it stops|Tiene una sola copia, y se detiene',slow:'It answers slowly and others wait for it|Responde lento y los demás la esperan',retries:'It repeats failed calls many times|Repite muchas veces las llamadas que fallan',mix:'It mixes long tasks with short ones|Mezcla tareas largas con cortas',short:'It forgets its copies too soon|Olvida sus copias demasiado pronto'}
const label=a=>a.name?a.name+'|'+a.name:parts[a.type].name.includes('|')?parts[a.type].name:parts[a.type].name+'|'+parts[a.type].name
const join=(...x)=>{const f=i=>x.map(s=>{const p=String(s).split('|');return p[i]??p[0]}).join('');return f(0)+'|'+f(1)}
const words={r:'read|leer',w:'write|escribir',f:'read files|leer archivos',u:'save files|guardar archivos',find:'search words|buscar palabras',join:'join tables|unir tablas',job:'do later work|hacer trabajo que puede esperar',call:'call the outside company|llamar a la empresa externa',login:'know who is asking|saber quién pide',say:'give the news|dar la noticia'}
export const wants=s=>{const n=need(s);return words[n.verb]}
// Why the design cannot run yet, in words.
export function gapText(level,g){
 if(g.timed)return join('Nobody starts these tasks: |Nadie inicia estas tareas: ',nouns[g.timed],'. Connect a scheduler to a queue or a worker.|. Conecta un programador con una cola o un trabajador.')
 if(g.unplaced)return 'Every piece lives in some region. Choose one for the piece that has none.|Cada pieza vive en alguna región. Elige una para la pieza que no tiene.'
 const f=level.load.flows.find(f=>f.id===g.flow)
 if(g.homeless)return 'The containers have no machine. Put Kubernetes nodes in the same region.|Los contenedores no tienen máquina. Pon nodos de Kubernetes en la misma región.'
 return g.missing.length?join('“|«',f.name,'” cannot |» no puede ',g.missing.map(wants).reduce((a,b)=>join(a,', ',b)),'. Connect a service to a piece that can.|. Conecta un servicio con una pieza que pueda.'):join('“|«',f.name,'” has no road from |» no tiene camino desde ',g.kind?join('“|«',parts[g.kind].name,'” (|» (',g.who,')|)'):'the users|los usuarios',' to a service that attends it.| hasta un servicio que la atienda.')
}
// Four clues, each one says more: a question, a measurement, the difference with a working design, and that design.
export function clue(level,step,design,result){
 if(step===0)return level.hint
 if(level.kind!=='build'){
  if(step===1){
   if(level.kind==='math')return join('First step. |Primer paso. ',level.ask[0][4])
   if(level.kind==='ask'){const c=level.cards.find(c=>c[2]);return join('This one matters: |Esta importa: ',c[0])}
   if(level.kind==='brief'){const i=result?.wrong?.[0]??0;return join('Look again at: “|Mira otra vez: «',level.cards[i][0],'”. It belongs to: |». Pertenece a: ',level.bins[level.cards[i][1]])}
   if(level.kind==='order'){const r=level.rules[result?.wrong?.[0]??0];return r[2]}
   if(level.kind==='deal')return keyed(level.ref.how)&&(level.scene.by||[]).length>1?join('This key works: |Esta clave sirve: ',nameOf(level.scene,level.ref.by,t=>t.split('|')[0])+'|'+nameOf(level.scene,level.ref.by,t=>t.split('|')[1])):join('This rule works: |Esta regla sirve: ',hows[level.ref.how][0])
   if(level.kind==='drill'){const s=level.scene,k=Object.keys(s.picks).find(k=>String((design||s.start||{})[k]??s.picks[k][0])!==String(level.ref[k]))||Object.keys(s.picks)[0];return join('This part of the plan works: |Esta parte del plan sirve: ',picks[k][0].split('|').map(t=>t.replace(/…$/,'')).join('|'),' → ',pickWords(k,level.ref[k]))}
   if(level.kind==='globe')return globeClue(level.scene,level.ref,design)
   if(level.kind==='city')return cityClue(level.scene,level.ref,design)
   if(level.kind==='yard')return yardClue(level.scene,level.ref,design)
   if(level.kind==='seal')return sealClue(level.scene,level.ref,design)
   if(level.kind==='race'){const s=level.scene,name=m=>m==='x'?'⚡|⚡':s.who[m];if(s.task==='break')return join('Begin with these steps: |Empieza con estos pasos: ',every(s,s.on).way.slice(0,3).map(name).reduce((a,b)=>join(a,' → ',b)));return join('This protection is part of the answer: |Esta protección es parte de la respuesta: ',s.guards[level.ref[0]][0])}
   if(level.goals.ports&&result?.items?.find(i=>!i.ok&&['free','down','near'].includes(i.kind)))return 'The cards can stay. Find a call that goes the wrong way, and put a contract on it.|Las tarjetas pueden quedarse. Busca una llamada que va en la dirección equivocada y ponle un contrato.'
   const c=level.changes[0];return join('These belong together, because of the first change: |Van juntos, por el primer cambio: ',c[1].map(i=>level.cards[i]).reduce((a,b)=>join(a,' · ',b)))
  }
  return level.why
 }
 const d=clean(design),open=gaps(d,level.load)
 if(step===1){
  if(open.length)return gapText(level,open[0])
  const sim=result?.sim;if(!sim)return 'Run it once. Then I can measure something for you.|Pruébalo una vez. Entonces puedo medir algo para ti.'
  const [id,top]=Object.entries(sim.nodes).sort((a,b)=>b[1].top-a[1].top)[0],a=d.nodes.find(a=>a.id===id)
  if(sim.full.length)return join('The disk of |El disco de ',label(d.nodes.find(a=>a.id===sim.full[0])),' has no room for the data.| no tiene espacio para los datos.')
  const bad=result.items.find(i=>!i.ok)
  if(top.top>.9)return join('The busiest piece is |La pieza más ocupada es ',label(a),', at |, con ',Math.round(top.top*100)+'% ','of what it can do.|de lo que puede hacer.')
  if(bad?.kind==='cost'){const [k,c]=Object.entries(sim.nodes).sort((a,b)=>b[1].cost-a[1].cost)[0];return join('The most expensive piece is |La pieza más cara es ',label(d.nodes.find(a=>a.id===k)),': '+Math.round(c.cost)+' ','coins.|monedas.')}
  if(bad?.kind==='stale')return 'Somebody keeps an old copy for too long. Look at “Keeps a copy for”.|Alguien guarda una copia vieja demasiado tiempo. Mira «Guarda la copia».'
  if(bad?.kind==='loss')return 'The main database fell with writes that its copy did not have yet.|La base principal cayó con escrituras que su copia aún no tenía.'
  if(bad?.kind==='spof')return join('If this one stops, a request has no road: |Si esta se detiene, una petición se queda sin camino: ',label(d.nodes.find(a=>a.id===bad.on.split(',')[0])||{type:'service'}))
  return 'No piece is full, so the time or the errors come from waiting: a slow outside call, a long task, a long distance or a piece that fell. Read the event list.|Ninguna pieza está llena, así que el tiempo o los errores vienen de esperar: una llamada externa lenta, una tarea larga, una distancia larga o una pieza que cayó. Lee la lista de sucesos.'
 }
 const ref=draw(level.ref),n=(x,t)=>x.nodes.filter(a=>a.type===t).length,types=[...new Set([...ref.nodes,...d.nodes].map(a=>a.type))]
 const add=types.find(t=>n(ref,t)>n(d,t)),drop=types.find(t=>n(ref,t)<n(d,t))
 if(add)return join('A design that works also has: |Un diseño que funciona también tiene: ',label({type:add}),'. ',parts[add].duty)
 if(drop)return join('A design that works does not need so many of: |Un diseño que funciona no necesita tantas de: ',label({type:drop}))
 for(const a of ref.nodes){const b=d.nodes.find(b=>b.type===a.type);for(const [k,p] of Object.entries(parts[a.type].props))if(a.props[k]!==b.props[k])return join('Compare one setting of |Compara un ajuste de ',label(a),': ',p.label,'. A design that works has |. Un diseño que funciona tiene ',typeof a.props[k]==='boolean'?(a.props[k]?'it on|eso activado':'it off|eso desactivado'):(p.names?p.names[a.props[k]]:a.props[k])+(p.unit?' '+p.unit:''),'.')}
 for(const a of ref.nodes)if(a.at&&!d.nodes.some(b=>b.type===a.type&&b.at===a.at))return join('A design that works has this piece: |Un diseño que funciona tiene esta pieza: ',label(a),' → ',cities[a.at][0].includes('|')?cities[a.at][0]:cities[a.at][0]+'|'+cities[a.at][0])
 return 'The pieces and settings are right. Compare the arrows.|Las piezas y los ajustes están bien. Compara las flechas.'
}
