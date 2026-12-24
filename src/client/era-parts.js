// The component registry of Designing the New Era. One entry per component: what it does, what it may call, what you can set and what it costs.
// Costs are coins per month and capacities are teaching values. They keep real proportions, they are not prices of any provider.
// A new component needs an entry here and, when it behaves in a new way, a rule in era-sim.js.
export const version=1
const n=(label,min,max,by,def,unit='')=>({label,min,max,by,def,unit}),pick=(label,list,def)=>({label,list,def}),flag=(label,def=false)=>({label,flag:true,def})
export const sizes={S:'Small|Pequeño',M:'Medium|Mediano',L:'Large|Grande',XL:'Extra large|Muy grande'}
const size=(list,def='S')=>pick('Size|Tamaño',list,def),copies=(max=20)=>n('Copies|Copias',1,max,1,1)
const doors=['dns','cdn','balancer','gateway','limiter','service','storage'],stores=['sql','nosql','cache','storage','search'],calls=[...stores,'service','balancer','gateway','limiter','breaker','queue','stream','auth','vendor']
export const groups={edge:'Entrance|Entrada',compute:'Work|Trabajo',data:'Data|Datos',message:'Messages|Mensajes',safety:'Protection|Protección'}
export const parts={
client:{name:'Users|Usuarios',group:'edge',icon:'user',fixed:true,to:doors,props:{},duty:'People and devices that send requests. You do not control them.|Personas y dispositivos que envían peticiones. No los controlas.'},
dns:{name:'DNS',group:'edge',icon:'pin',to:doors,props:{},duty:'Turns a name into an address. With several addresses it shares users between them.|Convierte un nombre en una dirección. Con varias direcciones, reparte a los usuarios entre ellas.'},
cdn:{name:'CDN',group:'edge',icon:'globe',to:doors,props:{ttl:n('Keeps a copy for|Guarda la copia',1,3600,1,300,'s')},duty:'Keeps copies of public files near the users. A copy may be old until its time ends.|Guarda copias de archivos públicos cerca de los usuarios. Una copia puede estar vieja hasta que vence su tiempo.'},
balancer:{name:'Load balancer|Balanceador',group:'edge',icon:'split',to:doors.slice(2),props:{},duty:'Shares requests among healthy copies and stops sending to one that fell.|Reparte las peticiones entre copias sanas y deja de enviar a la que se cayó.'},
gateway:{name:'API gateway|Puerta de API',group:'edge',icon:'gate',to:['balancer','limiter','service','storage','auth'],props:{copies:copies(8),login:flag('Checks who is asking|Comprueba quién pide')},duty:'One door for many services. It routes, balances and can check identity.|Una sola puerta para muchos servicios. Dirige, balancea y puede comprobar la identidad.'},
service:{name:'Service|Servicio',group:'compute',icon:'server',to:calls,props:{size:size(['S','M','L']),copies:copies(40),max:n('Grows up to|Crece hasta',0,60,1,0,''),timeout:n('Waits at most|Espera como máximo',100,10000,100,3000,'ms'),retries:n('Tries again|Reintenta',0,5,1,0)},duty:'Runs your rules. Its cores decide how much work it can do each second.|Ejecuta tus reglas. Sus núcleos deciden cuánto trabajo hace por segundo.'},
worker:{name:'Worker|Trabajador',group:'compute',icon:'gear',to:calls,props:{size:size(['S','M','L']),copies:copies(60)},duty:'Takes jobs from a queue and does them at its own pace. Nobody waits for it on a screen.|Toma tareas de una cola y las hace a su ritmo. Nadie lo espera frente a una pantalla.'},
sql:{name:'SQL database|Base de datos SQL',group:'data',icon:'db',to:[],props:{size:size(['S','M','L','XL']),disk:n('Disk|Disco',10,20000,10,100,'GB'),index:flag('Has the right indexes|Tiene los índices correctos',true),replicas:n('Read copies|Copias de lectura',0,8,1,0),failover:flag('A copy takes over if it falls|Una copia toma el mando si cae'),sync:flag('Waits for the copy to save|Espera a que la copia guarde'),shards:n('Partitions|Particiones',1,32,1,1)},duty:'Keeps rows with relations and transactions. One main copy accepts every write.|Guarda filas con relaciones y transacciones. Una copia principal acepta todas las escrituras.'},
nosql:{name:'Key-value store|Almacén clave-valor',group:'data',icon:'keys',to:[],props:{size:size(['S','M','L']),disk:n('Disk|Disco',10,50000,10,100,'GB'),replicas:n('Copies of each piece|Copias de cada parte',0,4,1,0),shards:n('Partitions|Particiones',1,64,1,1)},duty:'Finds a record by its key very fast and splits easily. It cannot join tables.|Encuentra un registro por su clave muy rápido y se divide con facilidad. No puede unir tablas.'},
cache:{name:'Cache|Caché',group:'data',icon:'bolt',to:['sql','nosql','storage','search'],props:{gb:n('Memory|Memoria',1,512,1,1,'GB'),ttl:n('Keeps a copy for|Guarda la copia',1,3600,1,60,'s'),copies:copies(6)},duty:'Remembers recent answers in memory. It forgets everything when it restarts.|Recuerda respuestas recientes en memoria. Olvida todo cuando se reinicia.'},
storage:{name:'File storage|Almacén de archivos',group:'data',icon:'box',to:[],props:{},duty:'Keeps photos, videos and documents. Cheap, and it does not fill up.|Guarda fotos, videos y documentos. Es barato y no se llena.'},
search:{name:'Search index|Índice de búsqueda',group:'data',icon:'lens',to:[],props:{size:size(['S','M','L']),copies:copies(8)},duty:'Finds words inside texts. It is a copy, so it learns about changes a little later.|Encuentra palabras dentro de textos. Es una copia, así que se entera de los cambios un poco después.'},
queue:{name:'Queue|Cola',group:'message',icon:'queue',to:['worker'],props:{limit:n('Holds at most|Guarda como máximo',100,1000000,100,100000,'')},duty:'Keeps jobs safe until a worker takes them. The user gets an answer at once.|Guarda tareas hasta que un trabajador las toma. El usuario recibe respuesta de inmediato.'},
stream:{name:'Event log|Registro de eventos',group:'message',icon:'stream',to:['worker'],props:{shards:n('Partitions|Particiones',1,64,1,4),limit:n('Holds at most|Guarda como máximo',1000,10000000,1000,1000000,'')},duty:'Keeps events in order inside each partition, and several readers can follow it. One partition feeds one worker copy.|Guarda eventos en orden dentro de cada partición, y varios lectores pueden seguirlo. Una partición alimenta a una sola copia del trabajador.'},
limiter:{name:'Rate limiter|Limitador',group:'safety',icon:'hand',to:['balancer','gateway','service'],props:{limit:n('Lets through|Deja pasar',10,100000,10,1000,'/s')},duty:'Refuses extra requests early, so the rest still work.|Rechaza pronto las peticiones de más, para que las demás sigan funcionando.'},
breaker:{name:'Circuit breaker|Cortacircuitos',group:'safety',icon:'cut',to:['vendor','service'],props:{},duty:'Stops calling something that keeps failing, and tries again later.|Deja de llamar a algo que falla sin parar, y lo prueba otra vez más tarde.'},
auth:{name:'Login service|Servicio de identidad',group:'safety',icon:'key',to:['sql','nosql'],props:{copies:copies(8)},duty:'Knows who is asking and what they may do.|Sabe quién pide y qué puede hacer.'},
monitor:{name:'Monitoring|Monitoreo',group:'safety',icon:'eye',alone:true,to:[],props:{},duty:'Watches every component and calls for help. Repairs start sooner.|Vigila cada componente y pide ayuda. Las reparaciones empiezan antes.'},
vendor:{name:'Outside service|Servicio externo',group:'edge',icon:'cloud',fixed:true,to:[],props:{},duty:'Belongs to somebody else: a bank, a map, a mail company. You cannot repair it.|Es de otra organización: un banco, un mapa, un correo. No puedes repararlo.'}
}
export const icons={user:'M5 20v-2a7 5 0 0 1 14 0v2M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',pin:'M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6',globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18',split:'M3 12h6M9 12l6-7h6M9 12h12M9 12l6 7h6',gate:'M4 21V9a8 8 0 0 1 16 0v12M4 21h16M9 21v-9a3 3 0 0 1 6 0v9',server:'M3 3h18v7H3zM3 14h18v7H3zM7 6v1m0 10v1',gear:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2',db:'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0M3 6v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',keys:'M4 5h6v5H4zM14 5h6v5h-6zM4 14h6v5H4zM14 14h6v5h-6zM10 7h4M10 17h4',bolt:'M14 2 4 14h7l-1 8 10-12h-7z',box:'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',lens:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14M15 15l6 6',queue:'M2 5h5v14H2zM10 5h5v14h-5zM18 5h4v14h-4z',stream:'M2 6h20M2 12h20M2 18h20M7 4v4m6 2v4m-3 2v4',hand:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M7 12h10',cut:'M2 12h6l5-6M16 12h6',key:'M14 9a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 13l9 9m-4-4 3-3',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',cloud:'M6 19a4 4 0 0 1 0-8 6 6 0 0 1 11-2 5 5 0 0 1 1 10z'}
export const defaults=type=>Object.fromEntries(Object.entries(parts[type].props).map(([k,p])=>[k,p.def]))
export const cores={S:1,M:2,L:4}
const compute={S:20,M:38,L:74},sqlCost={S:45,M:105,L:230,XL:500},kv={S:40,M:95,L:210}
// gb: traffic that left the component during a month, in GB. copies: the mean number of running copies.
export function cost(node,gb=0,copies=node.props.copies||1){
 const p=node.props
 switch(node.type){
  case 'service':case 'worker':return compute[p.size]*copies
  case 'sql':return (sqlCost[p.size]+p.disk*.1)*(1+p.replicas)*p.shards+gb*.06
  case 'nosql':return (kv[p.size]+p.disk*.12)*(1+p.replicas)*p.shards
  case 'cache':return (10+12*p.gb)*p.copies
  case 'search':return {S:60,M:120,L:240}[p.size]*p.copies
  case 'storage':return 2+gb*.06
  case 'cdn':return 8+gb*.02
  case 'gateway':return 24*p.copies
  case 'auth':return 15*p.copies
  case 'stream':return 40+6*p.shards
  default:return {dns:1,balancer:18,queue:14,limiter:6,breaker:3,monitor:15}[node.type]||0
 }
}
// A design is {v,nodes:[{id,type,x,y,props,lock?,name?}],links:[[from,to]]}. This makes any saved or imported one safe to use.
export function clean(design){
 const nodes=[],ids=new Set()
 for(const a of Array.isArray(design?.nodes)?design.nodes.slice(0,120):[]){
  const id=String(a?.id||'');if(!/^[a-z][a-z0-9]{0,15}$/i.test(id)||ids.has(id)||!Object.hasOwn(parts,a.type))continue
  const props={}
  for(const [k,p] of Object.entries(parts[a.type].props)){
   const v=a.props?.[k]
   props[k]=p.flag?(typeof v==='boolean'?v:p.def):p.list?(p.list.includes(v)?v:p.def):Number.isFinite(+v)&&v!=null&&v!==''?Math.min(p.max,Math.max(p.min,+v)):p.def
  }
  if(props.max&&props.max<props.copies)props.max=props.copies
  ids.add(id);nodes.push({id,type:a.type,x:Math.min(2000,Math.max(0,Math.round(+a.x)||0)),y:Math.min(1400,Math.max(0,Math.round(+a.y)||0)),props,...(a.lock?{lock:1}:{}),...(typeof a.name==='string'&&a.name?{name:a.name.slice(0,60)}:{}),...(typeof a.vendor==='string'?{vendor:a.vendor.slice(0,30)}:{}),...(Array.isArray(a.runs)&&a.runs.length?{runs:a.runs.map(String).slice(0,20)}:{})})
 }
 const by=Object.fromEntries(nodes.map(a=>[a.id,a])),links=[],seen=new Set()
 for(const l of Array.isArray(design?.links)?design.links.slice(0,400):[]){const [a,b]=Array.isArray(l)?l:[];if(by[a]&&by[b]&&!why(by[a],by[b])&&!seen.has(a+'>'+b)){seen.add(a+'>'+b);links.push([a,b])}}
 return {v:version,nodes,links}
}
// Why two components cannot be joined, or an empty text when they can.
export function why(a,b){
 if(a===b||a.id===b.id)return 'A component cannot call itself.|Un componente no puede llamarse a sí mismo.'
 if(parts[a.type].to.includes(b.type))return ''
 if(b.type==='client')return 'Users call you. You do not call them.|Los usuarios te llaman a ti. Tú no los llamas.'
 if(a.type==='client')return 'Users must not touch your data directly. Put a service in between: it checks the rules.|Los usuarios no deben tocar tus datos directamente. Pon un servicio en medio: él revisa las reglas.'
 if(b.type==='worker')return 'A worker takes jobs from a queue. Put a queue before it.|Un trabajador toma tareas de una cola. Pon una cola antes.'
 if(parts[a.type].alone||parts[b.type].alone)return 'Monitoring watches everything. It needs no connection.|El monitoreo vigila todo. No necesita conexión.'
 if(!parts[a.type].to.length)return 'This one only answers. It never starts a call.|Este solo responde. Nunca inicia una llamada.'
 return 'These two do not talk to each other. Something must stand between them.|Estos dos no hablan entre sí. Algo debe estar en medio.'
}
export const vendorNames={bank:'The bank|El banco',phone:'Phone company|La telefónica',stamp:'Stamp office|Oficina de sellos',bells:'Bell company|Empresa de campanas',sky:'Weather company|Empresa del clima',map:'Map company|Empresa de mapas',flags:'Switch company|Empresa de interruptores'}
// The words for the data and the tasks of the workloads.
export const nouns={baskets:'baskets|cestas',reviews:'reviews|reseñas',albums:'albums|álbumes',animals:'animals|animales',art:'pictures|imágenes',audio:'audio|audios',bill:'make the bill|factura',books:'books|libros',box:'move a box|mover una caja',boxes:'boxes|cajas',cakes:'cakes|pasteles',clips:'clips|fragmentos',coins:'coins|monedas',covers:'covers|portadas',data:'data|datos',days:'days|días',exam:'correct the exam|corregir el examen',files:'files|archivos',flowers:'flowers|flores',front:'front page|portada',gold:'gold|tesoro',grades:'grades|notas escolares',guides:'guides|guías',heat:'temperatures|temperaturas',letter:'write the letter|escribir la carta',letters:'letters|cartas',loans:'loans|préstamos',loves:'dedications|dedicatorias',menu:'menu|menú',names:'names|nombres',news:'news|noticias',notes:'notes|notas',offers:'offers|ofertas',orders:'orders|pedidos',pages:'pages|páginas',paint:'paint|pintar',parcels:'parcels|paquetes',people:'people|personas',photos:'photos|fotos',poster:'make the poster|hacer el cartel',products:'products|productos',raw:'original videos|videos originales',recipes:'recipes|recetas',remind:'send the reminder|enviar el recordatorio',sales:'sales|ventas',seats:'seats|asientos',ships:'ships|barcos',shows:'shows|programas',sizes:'prepare the sizes|preparar los tamaños',slow:'slow work|trabajo lento',songs:'songs|canciones',spots:'positions|posiciones',stalls:'stalls|puestos',stamp:'put the stamp|poner el sello',stars:'stars|estrellas',stock:'stock|inventario',text:'send the message|enviar el mensaje',times:'times|horarios',tools:'tools|herramientas',toys:'toys|juguetes',videos:'videos|videos',visits:'visits|citas',votes:'votes|votos',weather:'weather|clima',week:'week|semana',wish:'save the wish|guardar el deseo',wishes:'wishes|deseos',roles:'permissions|permisos',seals:'seals|sellos',trail:'write in the audit book|anotar en el libro de auditoría',scan:'examine the file|examinar el archivo',logs:'diary lines|líneas del diario',measures:'measures|medidas',images:'images of the boxes|imágenes de las cajas',versions:'versions|versiones',jot:'write in the diary|anotar en el diario',forge:'build the image|construir la imagen',lamps:'lamps|farolas',links:'links|enlaces',feeds:'home pages|páginas de inicio',counts:'accounts|cuentas',cabs:'taxis|taxis',spread:'take it to each home page|llevarlo a cada página de inicio',count:'add it up|sumarlo',encode:'prepare the video|preparar el video',ring:'warn the telephone|avisar al teléfono'}
