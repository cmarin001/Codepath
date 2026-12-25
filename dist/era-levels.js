// The sixteen worlds and the loader of their levels. A world has levels only when its file exists and passes tests/era.cjs.
export const total=100,size=w=>plan[w].length,bands=[[1,20],[21,40],[41,60],[61,80],[81,95],[96,100]]
export const bandNames=['First steps|Primeros pasos','On your own|Por tu cuenta','Under limits|Con límites','Find and repair|Encontrar y reparar','Survive and evolve|Sobrevivir y evolucionar','The bosses|Los jefes']
export const worlds=[
['The Valley of First Questions|El valle de las primeras preguntas','Engineering thinking, requirements and decomposition|Pensamiento de ingeniería, requisitos y descomposición','world-3-place.webp'],
['The Workshop of Pieces|El taller de las piezas','Components, modularity, SOLID, UML and contracts|Componentes, modularidad, SOLID, UML y contratos','world-12-place.webp'],
['The Castle of Layers|El castillo de las capas','Monoliths, layered, hexagonal and clean architecture|Monolitos, arquitectura en capas, hexagonal y limpia','world-5-place.webp'],
['The Harbour of Messages|El puerto de los mensajes','Networks, DNS, HTTP, APIs and gateways|Redes, DNS, HTTP, API y puertas de entrada','world-7-place.webp'],
['The Library of Memory|La biblioteca de la memoria','Data modelling, SQL, NoSQL and storage|Modelado de datos, SQL, NoSQL y almacenamiento','world-6-place.webp'],
['The Crystal Shortcut|El atajo de cristal','Caches, indexes, CDN and performance|Cachés, índices, CDN y rendimiento','world-4-place.webp'],
['The Night Post|El correo nocturno','Queues, events and messaging|Colas, eventos y mensajería','world-2-place.webp'],
['The Mirror of Two Hands|El espejo de las dos manos','Concurrency, transactions and consistency|Concurrencia, transacciones y consistencia','world-9-place.webp'],
['The Free Towns|Los pueblos libres','Microservices, domains, sagas and integration|Microservicios, dominios, sagas e integración','world-1-place.webp'],
['The Hundred Gates|Las cien puertas','Load balancing, scaling and partitioning|Balanceo, escalado y particiones','world-10-place.webp'],
['The Fortress That Falls Up|La fortaleza que se levanta','Resilience, replication and recovery|Resiliencia, replicación y recuperación','world-8-place.webp'],
['The Red Seal|El sello rojo','Security, identity and permissions|Seguridad, identidad y permisos','world-13-place.webp'],
['The Floating Yards|Los astilleros flotantes','Containers, Kubernetes, cloud and observability|Contenedores, Kubernetes, nube y observabilidad','tale-nova-2.webp'],
['The Evening City|La ciudad del anochecer','Distributed systems at production scale|Sistemas distribuidos a escala de producción','world-11-place.webp'],
['The World Without Edges|El mundo sin bordes','Global architecture and legendary projects|Arquitectura global y proyectos legendarios','tale-vesper-2.webp'],
['The Street of Open Counters|La calle de las ventanillas','APIs and microservices, one idea at a time|API y microservicios, una idea a la vez','world-14-place.webp']
].map(([name,learn,art],i)=>({n:i+1,name,learn,art}))
const files={1:()=>import('./era-w1.js'),2:()=>import('./era-w2.js'),3:()=>import('./era-w3.js'),4:()=>import('./era-w4.js'),5:()=>import('./era-w5.js'),6:()=>import('./era-w6.js'),7:()=>import('./era-w7.js'),8:()=>import('./era-w8.js'),9:()=>import('./era-w9.js'),10:()=>import('./era-w10.js'),11:()=>import('./era-w11.js'),12:()=>import('./era-w12.js'),13:()=>import('./era-w13.js'),14:()=>import('./era-w14.js'),15:()=>import('./era-w15.js'),16:()=>import('./era-w16.js')},ready={}
export const built=Object.keys(files).map(Number)
// The mode of each level, one letter per level, so that the map does not load every world. The calibrator writes these lines and tests/era.cjs compares them.
const plan={
1:'00aa90b0a091ba14a9b01741b11aa194b01490b0b010a119b0a240b4952077747a12b197411b14a72222522366932b288888',
2:'9ac9ab0a9ac9a19abc919ac9ab9a6c9a49ca9b099a0c9ab94a9c9a29b09a79ac919ab979ca91c9a969a59cb969a9c2a88888',
3:'a9c0a9b9aa9c1a9b9ca19a96c9ba9a49ac9b19a29a94ac9b90a9c959ab9679ac919ba979ac93a9b469c92a9b59ac92a88888',
4:'abca0cba0caa0b9c1ab0ca1ba49c5ab1ca92ba6cb4acb09c7ba1ac5ba09c7ac7ab7a93c7ba4ac1b72c2a692b5a6c2a288888',
5:'a9b0ca1a90ac0b91acb0a91ac0b91ac4b96aa1bc90ac1b94aa4bc1a96bac7aa7b97ac3ab7a91b4c1a2c2b692a5c6a2c88888',
6:'abc0ab0c1ba1cab1ac90ba4cb2aa1bc1ab47b2a096cb7a4c1ba0a92c7ab3a4bc6b492a2ba7cb96baa4c2a7b0ca93ba088888',
7:'abc0ab0c1ba1cab1ac90ab4ca2ba1cb79a4cb2a0a6cb7a1c2b90ab2a7ca3a4bc691c2a2ba7cb96caa4c2a7b0ca93ba088888',
8:'dadb0dcada1db9da4dcd9dbda0dadc2dbda1d9dc4dbadadc2dbda0d9db3aad7dcbdad7adbd1cdbda6da2dbad5cbda6b88898',
9:'a9c0ba09acadb91a0c90aa9dbc19d243a9bcda9a4d09abdc690aa5d9bc12ad719bdcaa97cd1b9ad36a92ca5db9cd9a688898',
10:'ae0bec4ea2eb3ae0ceb0e4a2eb0dec1ea5be29e0b4ea3ce0a1ebd6ea09e27e4cb5ea3de6b97ea0c2e6a5bed4c2ea69e88888',
11:'af0bfc1fa3fa5df2fcb0f49f1abf2dcf63fa2bf0a9f15fcb4dfa21fb0fcb7f4af5a3bfdc1f97fab2f62af5dfcbaf69288888',
12:'ag0gbgcg0aga5gdgb1g0g91gbcg6ag5gd7gabgc0ga4gb2gc92ga6gb2gdg0g1ag4cgb3g96ga1gabd3g6cg5bg2ag2c9b288888',
13:'ah2hbhch0aha0hdhb2h0h91hbch6ah6hd7habhc2ha6hb4hc92ha2hb6hdh0h1ah4chb3h96ha1habd3h6ch5bh2ah2c9b288888',
14:'ai6ibici0aia0idib2i0i91ibci6ai6id7iabic2ia6ib4ic92ia2ib6idi0i1ai4cib3i96ia1iabd3i6ci5bi2ai2c9b288888',
15:'aj6jbjcj0aja0jdjb2j0j91jbcj6aj6jd7jabjc2ja4jb0jc93ja2jb6jdj0j1aj4cjb3j96ja1jabd3j6cj5bj2aj2c9b288888',
16:'aaaacaca0cabbaaacca9a0bccaa5580340611028',
}
export const code=mode=>Object.keys(modes).indexOf(mode).toString(36)
export const outline=()=>built.flatMap(w=>[...plan[w]].map((c,i)=>({n:i+1,id:id(w,i+1),world:w,band:bands.findIndex(b=>i<b[1]),mode:Object.keys(modes)[parseInt(c,36)]})))
export const id=(w,n)=>'w'+w+'-'+String(n).padStart(3,'0')
export async function load(w){if(!files[w])return [];return ready[w]??=(await files[w]()).levels.map(l=>({...l,id:id(w,l.n),world:w,band:bands.findIndex(b=>l.n<=b[1])}))}
export const picture={village:'world-3-place.webp',garden:'world-1-place.webp',market:'world-7-place.webp',harbour:'world-7-place.webp',library:'world-6-place.webp',castle:'world-5-place.webp',factory:'world-12-place.webp',forest:'world-2-place.webp',city:'world-11-place.webp',night:'world-2-place.webp',festival:'world-13-place.webp'}
export const modes={Build:'Build|Construir',Repair:'Repair|Reparar',Survive:'Survive|Sobrevivir',Rescue:'Rescue|Rescatar',Optimize:'Optimize|Optimizar',Defend:'Defend|Defender',Evolve:'Evolve|Evolucionar',Investigate:'Investigate|Investigar',Boss:'Boss battle|Batalla final',Divide:'Divide|Dividir',Clarify:'Clarify|Aclarar',Estimate:'Estimate|Calcular',Order:'Put in order|Ordenar',Cross:'Cross the steps|Cruzar los pasos',Deal:'Deal|Repartir',Drill:'Drill|Simulacro',Seal:'Seal|Sellar',Yard:'Set sail|Zarpar',City:'Light the city|Encender la ciudad',Globe:'Join the world|Unir el mundo'}
