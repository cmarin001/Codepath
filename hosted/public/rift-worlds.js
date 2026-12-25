// The twenty worlds, the five paths and the loader of the levels. A world has levels only when its file exists and passes tests/rift.cjs.
export const worlds=[
['Watchtower One|La Torre Uno','Principles, ethics, authorized work and threat modeling|Principios, ética, trabajo autorizado y modelado de amenazas','rift-watch.webp',[]],
['The Machine Quarter|El barrio de las máquinas','Linux, Windows and the shell|Linux, Windows y la terminal','world-12-place.webp',[1]],
['The Harbour of Packets|El puerto de los paquetes','Networks, protocols and packet analysis|Redes, protocolos y análisis de paquetes','world-7-place.webp',[2]],
['The House of Seals|La casa de los sellos','Cryptography, keys and certificates|Criptografía, llaves y certificados','rift-vault.webp',[2]],
['The Hall of Faces|El salón de los rostros','Identity and access|Identidad y acceso','world-5-place.webp',[4]],
['The Glass Market|El mercado de cristal','Web and API security|Seguridad web y de API','world-4-place.webp',[3]],
['The Careful Workshop|El taller cuidadoso','Secure development and code review|Desarrollo seguro y revisión de código','world-3-place.webp',[6]],
['The Permitted Door|La puerta permitida','Authorized assessment in laboratories|Evaluación autorizada en laboratorios','world-13-place.webp',[5,6]],
['The Hospital of Machines|El hospital de las máquinas','Vulnerability management|Gestión de vulnerabilidades','world-1-place.webp',[8]],
['The Night Watch|La guardia nocturna','Blue Team, logs and SIEM|Blue Team, registros y SIEM','rift-command.webp',[3]],
['The Hunters’ Forest|El bosque de los rastreadores','Detection engineering and threat hunting|Ingeniería de detección y búsqueda de amenazas','world-2-place.webp',[10]],
['The Quiet Archive|El archivo silencioso','Forensics and incident response|Análisis forense y respuesta a incidentes','world-6-place.webp',[11]],
['The Floating Docks|Los muelles flotantes','Cloud, Docker and Kubernetes|Nube, Docker y Kubernetes','tale-nova-2.webp',[5,7]],
['The Chain of Trust|La cadena de confianza','DevSecOps and supply chain|DevSecOps y cadena de suministro','world-10-place.webp',[13]],
['The Violet Table|La mesa violeta','Purple Team: attack and defense improve together|Purple Team: ataque y defensa mejoran juntos','world-9-place.webp',[9,11]],
['The Thinking Engine|El motor que piensa','AI fundamentals and AI threat modeling|Fundamentos de IA y sus amenazas','rift-mind.webp',[1]],
['The Hall of Echoes|El salón de los ecos','LLM security and prompt injection|Seguridad de LLM e inyección de prompts','world-8-place.webp',[16]],
['The Agents’ Bridge|El puente de los agentes','Agents, RAG and MCP|Agentes, RAG y MCP','world-11-place.webp',[17]],
['The Court of Measures|La corte de las medidas','AI evaluation, privacy and governance|Evaluación, privacidad y gobierno de la IA','tale-vesper-2.webp',[18]],
['The Digital Citadel|La ciudadela digital','Campaigns that join everything|Campañas que lo unen todo','rift-city.webp',[12,14,15,19]]
].map(([name,learn,art,after],i)=>({n:i+1,name,learn,art,after}))
export const paths=[
['base','wall','Foundations|Fundamentos','What every defender needs first.|Lo primero que necesita quien defiende.',[1,2,3,4,5]],
['blue','shield','Blue Team','Watch, detect, investigate and recover.|Vigilar, detectar, investigar y recuperar.',[1,2,3,10,11,12]],
['red','target','Red Team','Find weak points with permission, and report them.|Encontrar puntos débiles con permiso, e informarlos.',[1,2,3,4,5,6,8,9]],
['purple','ring','Purple Team','Use each authorized attack to improve a defense.|Usar cada ataque autorizado para mejorar una defensa.',[1,2,3,4,5,6,7,8,9,10,11,13,14,15]],
['ai','mind','AI Security|Seguridad de IA','Test and protect systems that use AI.|Probar y proteger sistemas que usan IA.',[1,16,17,18,19]]
].map(([id,icon,name,about,worlds])=>({id,icon,name,about,worlds}))
export const modes={Learn:'Learn|Aprender',Puzzle:'Puzzle|Acertijo',Investigate:'Investigate|Investigar',Rebuild:'Rebuild|Reconstruir',Audit:'Audit|Auditar',Flag:'Flag|Bandera',Defend:'Defend|Defender',Contain:'Contain|Contener',Boss:'Boss|Jefe'}
// World 3 is open with its first chapters. Every chapter has ten levels: its name, where it happens and the sources behind it (see rift-method.js).
export const chapters={1:[
['The dark outpost|El puesto a oscuras','rift-watch.webp',['csf','man']],
['Secrets|Los secretos','rift-vault.webp',['cia','acl','openssl']],
['The truth of the data|La verdad de los datos','rift-vault.webp',['cia','sha','openssl']],
['Keep the lights on|Mantener las luces encendidas','rift-watch.webp',['cia','resil','ransom']],
['Permission to test|Permiso para probar','rift-city.webp',['test115','rfc9116','cvd']],
['Who attacks and how|Quién ataca y cómo','rift-command.webp',['attack','phish','identity']],
['Think with a map|Pensar con un mapa','rift-command.webp',['tm','stride','zero']],
['Choose with little|Elegir con poco','rift-command.webp',['risk','cvss','kev']],
['Layers|Las capas','rift-watch.webp',['csf','zero','nft']],
['The fall of the first watchtower|La caída de la primera torre','rift-city.webp',['ir','attack','genai']]
],2:[
['People, folders and services|Personas, carpetas y servicios','world-12-place.webp',['man','fhs','systemd']],
['Work that does itself|Trabajo que se hace solo','world-1-place.webp',['shell','man','apk','sshd']],
['Before the first light|Antes de la primera luz','rift-watch.webp',['mount','fhs','proc']],
['The life of a program|La vida de un programa','world-3-place.webp',['signal','proc','systemd']],
['Scripts that do not break|Scripts que no se rompen','world-6-place.webp',['shell','cwe22','man']],
['The diaries of the machine|Los diarios de la máquina','world-5-place.webp',['rfc5424','log92','man']],
['Borrowed power|El poder prestado','rift-vault.webp',['caps','sudoers','fhs']],
['The house next door: Windows|La casa de al lado: Windows','world-4-place.webp',['winlog','gpo','icacls','posh','runkeys']],
['Desks and clouds|Escritorios y nubes','tale-vesper-2.webp',['apple','macros','csvinj','identity']],
['The quarter stays awake|El barrio sigue despierto','world-12-place.webp',['sysctl','order3227','apk']]
],3:[
['The seven floors|Los siete pisos','world-7-place.webp',['osi','rfc9293','rfc4632']],
['Names, roads and doors|Nombres, caminos y puertas','world-4-place.webp',['rfc1034','rfc9110','rfc2131','nft']]
]}
export const files={1:async()=>{const [a,b]=await Promise.all([import('./rift-w1.js'),import('./rift-w1b.js')]);return [...a.first,...b.second]},2:async()=>{const [a,b,c]=await Promise.all([import('./rift-w2.js'),import('./rift-w2b.js'),import('./rift-w2c.js')]);return [...a.levels,...b.middle,...c.last]},3:async()=>(await import('./rift-w3.js')).levels}
export const built=Object.keys(files).map(Number),total=2000
export const size=w=>chapters[w].length*10
export const id=(w,n)=>'w'+w+'-'+String(n).padStart(3,'0')
const ready={}
export const load=async w=>ready[w]??=(await files[w]()).map((r,i)=>({id:id(w,i+1),world:w,n:i+1,band:Math.floor(i/10),mode:r[0],kind:r[1],title:r[2],story:r[3],learn:r[4],data:r[5],hard:1+Math.floor(i/34),min:r[5].min||(r[1]==='lab'?10:5)}))
