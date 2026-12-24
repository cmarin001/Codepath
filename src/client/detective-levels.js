// Night shift. IDs and the seeded shuffle are part of the saved-game format.
// Each volume has 100 distinct ordered combinations of three witness questions.
import {cases} from './detective-cases.js'
import {repairs,repair,extras} from './detective-repairs.js'

export const size=100
export const volumes=[
 ['kitchen','The flour trail|El rastro de harina','Filters|Filtros',
  'A delivery slip was taken out of the flour tin. Without it a family loses its bread ration.|Alguien sacó un recibo de la lata de harina. Sin él una familia pierde su ración de pan.',
  'Sol matches the missing slip to a bag. The family can collect its loaf.|Sol vincula el recibo perdido con una bolsa. La familia ya puede recoger su pan.',
  'Meal slips|Vales de comida','eq range units like null either'],
 ['tower','The silent hour|La hora muda','Sorting and text|Orden y texto',
  'Someone cut a name from the bell roll. The hills are waiting for a signal that never came.|Alguien recortó un nombre de la lista de campanadas. Las colinas esperan una señal que nunca llegó.',
  'A name goes back on the roll. A lamp answers the bell from the far hill.|Un nombre vuelve a la lista. Una lámpara responde a la campana desde la colina.',
  'Bell rolls|Listas del campanario','last first prefix suffix slice math'],
 ['garage','The detour|El desvío','Groups and totals|Grupos y totales',
  'A driver found medicine in a van marked empty. Someone pulled a stop from the route.|Un conductor encontró medicinas en una furgoneta marcada como vacía. Alguien quitó una parada de la ruta.',
  'The driver unfolds a new route. A nurse is waiting at the restored stop.|El conductor despliega la nueva ruta. Una enfermera espera en la parada recuperada.',
  'Route cards|Hojas de ruta','count total avg span biggest spread'],
 ['theatre','The second balcony|El segundo balcón','Joins|Cruces de tablas',
  'There is a person in a seat that no longer exists on paper. Someone hid the ticket stub.|Hay alguien en una butaca que ya no existe en el papel. Alguien escondió el talón de la entrada.',
  'The usher puts the stub back on its hook. A light comes on in the balcony.|El acomodador devuelve el talón a su gancho. Se enciende una luz en el balcón.',
  'Ticket stubs|Talones de entrada','identity missing signed joined receipt pairs'],
 ['vault','Borrowed minutes|Minutos prestados','HAVING and conditions|HAVING y condiciones',
  'A lock opened during a minute scratched out of the vault log. A deposit is missing its owner.|Una cerradura se abrió en un minuto borrado del registro. Un depósito se quedó sin dueño.',
  'The log and the vault clock agree again. Sol releases the deposit.|El registro y el reloj vuelven a coincidir. Sol entrega el depósito.',
  'Deposit slips|Recibos de depósito','having high mean distinct conditional subtotal'],
 ['office','The carbon copy|La copia al carbón','Subqueries|Subconsultas',
  'A visitor brought a carbon copy of an entry torn from the official register.|Una visita trajo una copia al carbón de una inscripción arrancada del registro oficial.',
  'The clerk presses both pages together. Every letter lines up.|La secretaria junta las dos páginas. Coincide cada letra.',
  'Register pages|Páginas del registro','maximum minimum above allof absent correlated'],
 ['table','The empty places|Los puestos vacíos','Sets and existence|Conjuntos y existencia',
  'A place card vanished between supper and the roll call. There is still a warm plate.|Una tarjeta desapareció entre la cena y el pase de lista. Todavía hay un plato caliente.',
  'A guest reads their own name on the card and pulls the chair closer.|Una persona lee su nombre en la tarjeta y acerca la silla.',
  'Place cards|Tarjetas de mesa','except intersect union exists absent both'],
 ['garage','The blue manifest|El manifiesto azul','Common table expressions|Expresiones de tabla comunes',
  'A blue manifest is missing from a sealed crate. The depot refuses to send it on.|Falta el manifiesto azul de una caja sellada. El depósito se niega a despacharla.',
  'A fresh manifest goes under the seal. This time the crate leaves on the right van.|El nuevo manifiesto queda bajo el sello. Esta vez la caja sale en la furgoneta correcta.',
  'Manifests|Manifiestos','rollup joinedcte timedcte gapcte ctemean ctediff'],
 ['tower','Echoes in the wire|Ecos en el cable','Window functions|Funciones de ventana',
  'A witness heard a call for help. Someone stripped the caller’s address from the wire log.|Un testigo oyó una llamada de auxilio. Alguien quitó la dirección del registro de la línea.',
  'A bell answers from the address on the strip. The rescue crew sets out.|Una campana responde desde la dirección de la cinta. Sale el equipo de rescate.',
  'Call strips|Cintas de llamadas','rank lag running rownum partition lead'],
 ['theatre','The understudy|El suplente','Auditing records|Auditoría de registros',
  'Under the stage lights a performer holds a blank contract. The ink has been lifted from the signature line.|Bajo los focos, un artista sostiene un contrato en blanco. Alguien quitó la tinta de la firma.',
  'The signature is visible under the stage lamp. The company pays the performer.|La firma aparece bajo la luz del escenario. La compañía paga al artista.',
  'Contracts|Contratos','missing conditional correlated pairs gapcte exists'],
 ['office','The duplicate seal|El sello duplicado','Oracle SQL|SQL de Oracle',
  'A duplicate seal has invalidated a birth certificate. One of the four clerks moved the original.|Un sello duplicado invalidó un certificado de nacimiento. Uno de los cuatro empleados movió el original.',
  'The registry accepts the original. The child keeps the date on the family copy.|El registro acepta el original. La fecha del niño coincide con la copia familiar.',
  'Certificates|Certificados','nvl minus substr decode maximum oraRank'],
 ['vault','The index of names|El índice de nombres','Final review|Repaso final',
  'Elias has found the index behind the vault clock. Someone removed a line that connects a name to its story.|Elias encontró el índice detrás del reloj. Alguien quitó una línea que vincula un nombre con su historia.',
  'Elias stitches the line back into the index. The page turns freely again.|Elias cose la línea al índice. La página vuelve a girar libremente.',
  'Index leaves|Hojas del índice','running ctediff both lead joinedcte partition'],
 ...repairs
].map(([scene,title,skill,problem,ending,ledger,keys])=>({room:cases.find(c=>c.scene===scene),title,skill,problem,ending,ledger,keys:keys.split(' ')}))
export const total=size*volumes.length
export const levelId=n=>'level-'+n
export const volumeOf=n=>volumes[Math.floor((n-1)/size)]
const people='Ada Amaya Abel Ana Bella Boris Ciro Cora Dante Dora Elio Emma Flor Felix Gala Gael Hugo Iris Ivo Joel June Kai Lara Leo Luis Mara Mateo Maya Nico Nora Omar Paco Paz Raul Ren Rita Rosa Sam Sara Sofia Teo Vera Yara Zoe'.split(' ')
const colors='amber blue coral jade lilac mint rose silver teal violet'.split(' ')
const surnames='Arias Bell Cruz Dale Eden Flores Grau Hall Ibarra Jones Kline Leon Mora Nash Ortiz Park Quinn Rios Soto Torres Ueda Vidal West Xu York Zuluaga Reyes Marquez Liu Silva Diaz Valle Gil Lopez'.split(' ')
const testimonies=[
 'I tucked it under a drawer when I saw the eraser coming. I meant to put it back.|La escondí debajo de un cajón cuando vi venir al borrador. Pensaba devolverla.',
 'The number was right but the name was wrong. I took it aside to check the spelling.|El número estaba bien, pero el nombre no. La aparté para revisar la ortografía.',
 'They told me to destroy every loose page. I kept this one inside my coat.|Me ordenaron destruir todas las hojas sueltas. Guardé esta en el abrigo.',
 'I thought it was a duplicate until I held the two pages up to the light.|Creí que era una copia hasta que miré las dos hojas a contraluz.',
 'Water was coming through the ceiling. I hung it up to dry behind the door.|Entraba agua por el techo. La colgué detrás de la puerta para que se secara.',
 'I lent it to the night clerk. We both forgot to sign it out.|Se la presté al encargado de noche. A los dos se nos olvidó registrar la salida.',
 'The old stamp still said R-0. I took the page out before the machine could read it.|El sello viejo aún decía R-0. Saqué la página antes de que la máquina la leyera.',
 'I slipped it between two ledgers to flatten a crease. It was still there this morning.|La dejé entre dos libros para alisar un doblez. Seguía allí esta mañana.',
 'The binding broke in my hands. I took the page to the workshop for new stitches.|La encuadernación se rompió en mis manos. Llevé la página al taller para que la cosieran.',
 'That is my handwriting. I carried it to the day shift to prove I had seen the original.|Esa es mi letra. La llevé al turno de día para demostrar que había visto el original.'
]
const methods=[
 'Start with the duty roster. Someone here remembers that name.|Empieza por la lista del turno. Alguien de aquí recuerda ese nombre.',
 'Find the three witness slips before the room gets busy.|Encuentra las tres declaraciones antes de que se llene la sala.',
 'Four people signed in. Check the times before you trust a signature.|Cuatro personas firmaron al entrar. Revisa las horas antes de confiar en una firma.',
 'Each gate kept a separate log. We can piece the night back together.|Cada puesto guardó su propio registro. Podemos reconstruir la noche.',
 'One missing page is enough to lose a person. Let’s get it back.|Basta que falte una página para perder a una persona. Vamos a recuperarla.'
]
function randomFor(n){
 let value=(n*2654435761)>>>0
 return limit=>{
  value=(Math.imul(value,1664525)+1013904223)>>>0
  return Math.floor(value/4294967296*limit)
 }
}
function shuffle(items,rng){
 const a=[...items]
 for(let i=a.length-1;i>0;i--){const j=rng(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const plans=[]
for(let i=0;i<6;i++)for(let j=0;j<6;j++)for(let k=0;k<6;k++)if(new Set([i,j,k]).size===3)plans.push([i,j,k])
const dual=(en,es)=>en+'|'+es
const part=(s,i)=>s.split('|')[i]

// Each checkpoint gives one person an alibi. The seed builder below puts
// the witness's target on that badge before shuffling the records.
function witness(key,{gate:g,base:b,start:m,mark:z}){
 const f='gate = '+g,L='from logs where '+f,G=L+' group by badge'
 const J='from logs l join roster r on r.badge=l.badge where l.'+f
 const R='from logs l left join receipts p on l.ticket=p.ticket where l.'+f
 const U=b+34,M=m+20,S=5*b+160
 const pick=(a,es,answer,hint,extra)=>({ask:dual('Gate '+g+'. '+a,'Puesto '+g+'. '+es),answer,hints:[hint,extra]})
 const one=(a,es,predicate,hint)=>pick(a,es,'select badge '+L+' and '+predicate,'SELECT badge FROM logs WHERE '+f+' AND …',hint)
 const group=(a,es,expression,condition,hint)=>pick(a,es,'select badge, '+expression+' '+G+' having '+condition,'GROUP BY badge','HAVING '+hint)
 const cte=(a,es,definition,sql)=>pick(a,es,'with trace as ('+definition+') '+sql,'WITH trace AS (…) SELECT … FROM trace',definition)
 const windowQ=(a,es,expr,test,extra='')=>pick(a,es,'select badge'+extra+' from (select badge, units, '+expr+' as v '+L+') t where '+test,'SELECT … FROM (…) t WHERE …',expr)
 const max='select max(units) '+L,min='select min(minute_no) '+L
 switch(key){
 case 'eq':return one('Which badge logged '+U+' units? Return badge.','¿Qué placa registró '+U+' unidades? Devuelve badge.','units = '+U,'units = '+U)
 case 'units':return one('Return the badge with more than '+(U-1)+' units in a single reading.','Devuelve la placa con más de '+(U-1)+' unidades en una lectura.','units > '+(U-1),'units > …')
 case 'range':return one('Find the badge seen from minute '+(M-1)+' through '+(M+1)+' inclusive.','Busca la placa vista entre los minutos '+(M-1)+' y '+(M+1)+', ambos incluidos.','minute_no between '+(M-1)+' and '+(M+1),'minute_no BETWEEN … AND …')
 case 'like':return one('Find the badge whose tag begins with '+z+'.','Busca la placa cuya etiqueta tag empieza por '+z+'.',"tag like '"+z+"%'","tag LIKE '…%'")
 case 'null':return one('Find the badge with a missing note (NULL).','Busca la placa sin nota (NULL).','note is null','note IS NULL')
 case 'either':return pick('Return each badge once if seen at minute '+m+' or '+M+'.','Devuelve una vez cada placa vista en el minuto '+m+' o '+M+'.','select distinct badge '+L+' and minute_no in ('+m+','+M+')','SELECT DISTINCT badge','minute_no IN (…, …)')
 case 'last':case 'first':{
  const last=key==='last'
  return pick('Return badge and minute_no for the '+(last?'latest':'earliest')+' reading.','Devuelve badge y minute_no de la '+(last?'última':'primera')+' lectura.','select badge,minute_no '+L+' order by minute_no '+(last?'desc':'asc')+' limit 1','ORDER BY minute_no '+(last?'DESC':'ASC'),'LIMIT 1')
 }
 case 'prefix':return one('Find the badge whose first three tag characters read '+z.toLowerCase()+' regardless of case.','Busca la placa cuyos tres primeros caracteres de tag son '+z.toLowerCase()+' sin distinguir mayúsculas.',"lower(left(tag,3))='"+z.toLowerCase()+"'",'LOWER(LEFT(tag,3))')
 case 'suffix':return one('Return the badge with a tag ending in -'+z+'.','Devuelve la placa con una etiqueta tag terminada en -'+z+'.',"right(tag,4)='-"+z+"'","RIGHT(tag,4)")
 case 'slice':return pick('Return badge and lowercase tag for the unsigned reading (note is NULL).','Devuelve badge y tag en minúsculas para la lectura sin firma (note es NULL).','select badge,lower(tag) '+L+' and note is null','LOWER(tag)','note IS NULL')
 case 'math':return one('Find the badge whose units would equal '+(U*3)+' after tripling.','Busca la placa cuyas unidades triplicadas darían '+(U*3)+'.','units*3='+U*3,'units * 3 = …')
 case 'count':return group('Return badge and reading count for badges with five readings.','Devuelve badge y número de lecturas para placas con cinco lecturas.','count(*)','count(*)=5','COUNT(*) = …')
 case 'total':return group('Return badge and total units for the badge totaling '+S+'.','Devuelve badge y suma de unidades para la placa que suma '+S+'.','sum(units)','sum(units)='+S,'SUM(units) = …')
 case 'avg':return group('Find the badge averaging over '+(b+25)+' units. Return badge and average.','Busca la placa con promedio superior a '+(b+25)+' unidades. Devuelve badge y el promedio.','avg(units)','avg(units)>'+ (b+25),'AVG(units) > …')
 case 'span':return group('Return badge and elapsed minutes for visits spanning 20 minutes.','Devuelve badge y duración en minutos para las visitas que abarcan 20 minutos.','max(minute_no)-min(minute_no)','max(minute_no)-min(minute_no)=20','MAX(minute_no) - MIN(minute_no) = …')
 case 'biggest':return pick('Return the badge and highest total units across all readings per badge.','Devuelve la placa y la mayor suma de unidades por placa.','select badge,sum(units) '+G+' order by sum(units) desc limit 1','GROUP BY badge','ORDER BY SUM(units) DESC LIMIT 1')
 case 'spread':return group('Return badge and range of units where the maximum exceeds the minimum by four.','Devuelve badge y rango de unidades cuando el máximo supera al mínimo en cuatro.','max(units)-min(units)','max(units)-min(units)=4','MAX(units) - MIN(units) = …')
 case 'identity':return pick('Return the badge and roster name at minute '+M+'.','Devuelve la placa y el nombre de roster en el minuto '+M+'.','select l.badge,r.name '+J+' and minute_no='+M,'JOIN roster r ON r.badge=l.badge','minute_no = …')
 case 'missing':return pick('Which log has no matching receipt? Return badge and ticket.','¿Qué registro no tiene recibo? Devuelve badge y ticket.','select l.badge,l.ticket '+R+' and p.ticket is null','LEFT JOIN receipts p ON l.ticket=p.ticket','p.ticket IS NULL')
 case 'signed':return pick('Return badge and receipt token for the first minute ('+m+').','Devuelve badge y token del recibo del primer minuto ('+m+').','select l.badge,p.token '+R+' and minute_no='+m,'JOIN receipts p ON l.ticket=p.ticket','p.token')
 case 'joined':return pick('Find the roster name and badge on the unsigned log.','Busca el nombre de roster y la placa del registro sin firma.','select r.name,l.badge '+J+' and note is null','JOIN roster r ON r.badge=l.badge','note IS NULL')
 case 'receipt':return pick('Return badge and number of receipts for the badge with four matching receipts.','Devuelve badge y número de recibos para la placa con cuatro recibos coincidentes.','select l.badge,count(p.ticket) '+R+' group by l.badge having count(p.ticket)=4','COUNT(p.ticket) ignores NULL.|COUNT(p.ticket) ignora NULL.','GROUP BY l.badge HAVING COUNT(p.ticket) = 4')
 case 'pairs':return pick('Find the badge with two readings exactly 20 minutes apart. Return badge and both ticket IDs.','Busca la placa con dos lecturas separadas por 20 minutos. Devuelve badge y los dos números de ticket.','select a.badge,a.ticket,b.ticket from logs a join logs b on a.gate=b.gate and a.badge=b.badge where a.'+f+' and b.minute_no-a.minute_no=20','FROM logs a JOIN logs b ON a.gate=b.gate AND a.badge=b.badge','b.minute_no - a.minute_no = 20')
 case 'having':return group('Return badge and total units for groups with at least five readings.','Devuelve badge y suma de unidades de grupos con al menos cinco lecturas.','sum(units)','count(*)>=5','COUNT(*) >= …')
 case 'high':return group('Return badge and minimum units for groups where all readings exceed '+(b+24)+'.','Devuelve badge y mínimo de unidades de los grupos cuyas lecturas superan todas '+(b+24)+'.','min(units)','min(units)>'+ (b+24),'MIN(units) > …')
 case 'mean':return group('Return badge and mean units for groups with a sum of at least '+(S-2)+'.','Devuelve badge y promedio de unidades de grupos cuya suma sea al menos '+(S-2)+'.','avg(units)','sum(units)>='+(S-2),'SUM(units) >= …')
 case 'distinct':return group('Which badge has five different tags? Return badge and distinct tag count.','¿Qué placa tiene cinco etiquetas distintas? Devuelve badge y cantidad de etiquetas distintas.','count(distinct tag)','count(distinct tag)=5','COUNT(DISTINCT tag) = …')
 case 'conditional':return group('Return badge and signed reading count for any badge missing a note.','Devuelve badge y cantidad de lecturas firmadas de cada placa a la que le falte una nota.','count(note)','count(note)<count(*)','COUNT(note) < COUNT(*)')
 case 'subtotal':return group('For a badge with five readings return badge and sum of units only where note is present.','Para una placa con cinco lecturas devuelve badge y la suma de unidades solo donde haya una nota.','sum(case when note is not null then units else 0 end)','count(*)=5','COUNT(*) = 5 · SUM(CASE WHEN … THEN units ELSE 0 END)')
 case 'maximum':return one('Return the badge on the largest single load of units here.','Devuelve la placa de la mayor carga individual de unidades aquí.','units=('+max+')','units = (SELECT MAX(units) …)')
 case 'minimum':return one('Return the badge seen at the minimum minute here.','Devuelve la placa del minuto mínimo aquí.','minute_no=('+min+')','minute_no = (SELECT MIN(minute_no) …)')
 case 'above':return pick('Return the badge and units of the smallest reading above the average of the largest five loads.','Devuelve badge y units de la menor lectura superior al promedio de las cinco mayores cargas.','select badge,units '+L+' and units>(select avg(units) from (select units '+L+' order by units desc limit 5) top5) order by units limit 1','Average the five highest units here.|Promedia las cinco mayores cargas de este puesto.','ORDER BY units LIMIT 1')
 case 'allof':return one('Which badge has a reading at least as large as every other reading here? Compare units.','¿Qué placa tiene una lectura tan grande como todas las demás aquí? Compara units.','units>=all(select units '+L+')','units >= ALL (SELECT units …)')
 case 'absent':return one('Return the badge for which a ticket is absent from receipts.','Devuelve la placa con un ticket ausente de receipts.','not exists (select 1 from receipts p where p.ticket=logs.ticket)','NOT EXISTS (SELECT 1 FROM receipts p WHERE p.ticket=logs.ticket)')
 case 'correlated':return one('Return the badge on the reading whose units exceed its own badge average here by exactly two.','Devuelve la placa de la lectura cuyas unidades superan en dos el promedio de esa placa en este puesto.','units=2+(select avg(t.units) from logs t where t.gate=logs.gate and t.badge=logs.badge)','Correlate on gate and badge.|Relaciona por gate y badge.')
 case 'except':case 'minus':return pick('Return ticket IDs in the gate log but absent from receipts.','Devuelve los números de ticket del puesto ausentes de receipts.','select ticket '+L+(key==='minus'?' minus ':' except ')+'select ticket from receipts','SELECT ticket FROM logs WHERE '+f,(key==='minus'?'MINUS':'EXCEPT')+' SELECT ticket FROM receipts')
 case 'intersect':return pick('Return badges seen both by minute '+(m+2)+' and after minute '+(M-2)+'.','Devuelve las placas vistas hasta el minuto '+(m+2)+' y también después del minuto '+(M-2)+'.','select badge '+L+' and minute_no<='+(m+2)+' intersect select badge '+L+' and minute_no>'+(M-2),'Use two time filters.|Usa dos filtros de tiempo.','INTERSECT')
 case 'union':return pick('List each badge once from the earliest and latest minutes here.','Lista una vez cada placa de los minutos inicial y final de este puesto.','select badge '+L+' and minute_no=('+min+') union select badge '+L+' and minute_no=(select max(minute_no) '+L+')','MIN(minute_no) · MAX(minute_no)','UNION')
 case 'exists':return pick('Return roster name and badge if there is a reading here with tag '+z+'-'+z+'.','Devuelve nombre de roster y placa si hay una lectura aquí con tag '+z+'-'+z+'.',"select name,badge from roster r where exists (select 1 "+L+" and badge=r.badge and tag='"+z+"-"+z+"')",'WHERE EXISTS (…)','logs.badge = r.badge')
 case 'both':return pick('Find the badge with a missing receipt and at least one valid receipt here.','Busca la placa con un recibo faltante y al menos uno válido aquí.','select l.badge '+R+' group by l.badge having count(p.ticket)>0 and count(p.ticket)<count(*)','LEFT JOIN receipts p ON l.ticket=p.ticket','Compare COUNT(*) and COUNT(p.ticket).|Compara COUNT(*) y COUNT(p.ticket).')
 case 'rollup':return cte('Return badge and total units of the busiest badge by reading count.','Devuelve badge y suma de unidades de la placa con más lecturas.','select badge,sum(units) load,count(*) n '+G,'select badge,load from trace order by n desc limit 1')
 case 'joinedcte':return cte('Return the roster name and unit total of the heaviest shipment by badge.','Devuelve el nombre de roster y la suma de unidades de la mayor carga por placa.','select badge,sum(units) load '+G,'select r.name,t.load from trace t join roster r using(badge) order by load desc limit 1')
 case 'timedcte':return cte('Return the badge, first minute and last minute of the longest visit.','Devuelve la placa y los minutos de inicio y fin de la visita más larga.','select badge,min(minute_no) a,max(minute_no) b '+G,'select badge,a,b from trace order by b-a desc limit 1')
 case 'gapcte':return cte('Return the roster name and ticket that lack a matching receipt.','Devuelve el nombre de roster y el ticket sin recibo correspondiente.','select l.badge,l.ticket '+R+' and p.ticket is null','select name,ticket from trace join roster using(badge)')
 case 'ctemean':return cte('Return badge and mean units for the badge with the highest average.','Devuelve la placa y el promedio de unidades de la placa con la media más alta.','select badge,avg(units) mean_load '+G,'select badge,mean_load from trace order by mean_load desc limit 1')
 case 'ctediff':return cte('Return the badge with the largest total units and its lead over second place in units.','Devuelve la placa con mayor suma de unidades y su ventaja en unidades sobre el segundo puesto.','select badge,sum(units) load '+G,'select badge,load-lead(load) over(order by load desc) from trace order by load desc limit 1')
 case 'rank':case 'oraRank':return windowQ('Return badge and units at rank 2 by units, largest first.','Devuelve badge y units del segundo puesto por unidades en orden descendente.','dense_rank() over(order by units desc)','v=2',',units')
 case 'rownum':return windowQ('Return badge and units for the fifth reading per badge in chronological order.','Devuelve badge y units de la quinta lectura por placa en orden cronológico.','row_number() over(partition by badge order by minute_no)','v=5',',units')
 case 'running':return windowQ('Return badge and cumulative units when the running sum per badge first reaches '+S+' in minute order.','Devuelve badge y suma acumulada cuando el total por placa alcanza '+S+' en orden de minutos.','sum(units) over(partition by badge order by minute_no)','v='+S,',v')
 case 'partition':return windowQ('Return badge and units for any reading two units above its own badge average here.','Devuelve badge y units de las lecturas dos unidades por encima del promedio de su placa aquí.','avg(units) over(partition by badge)','units-v=2',',units')
 case 'lag':return windowQ('Return badge and previous units for the record with '+U+' units, ordered by minute per badge.','Devuelve badge y unidades anteriores al registro de '+U+' unidades, por placa en orden de minutos.','lag(units) over(partition by badge order by minute_no)','units='+U,',v')
 case 'lead':return windowQ('For the reading with '+(U-1)+' units, return badge and the next minute_no for that badge.','Para la lectura de '+(U-1)+' unidades devuelve badge y el siguiente minute_no de la misma placa.','lead(minute_no) over(partition by badge order by minute_no)','units='+(U-1),',v')
 case 'nvl':return pick('Return badge and note for the unsigned reading, replacing NULL with the word missing.','Devuelve badge y note de la lectura sin firma, reemplazando NULL por la palabra missing.',"select badge,nvl(note,'missing') "+L+' and note is null','NVL(note, …)',"note IS NULL")
 case 'substr':return one('Find the badge with tag positions 5 through 7 equal to '+z+'.','Busca la placa con '+z+' en las posiciones 5 a 7 de tag.',"substr(tag,5,3)='"+z+"'",'SUBSTR(tag,5,3)')
 case 'decode':return pick('Return badge and the label review for the largest reading, clear for all others. Include all readings.','Devuelve badge y la etiqueta review para la lectura mayor, clear para las demás. Incluye todas las lecturas.',"select badge,case when units=("+max+") then 'review' else 'clear' end "+L,'CASE WHEN … THEN … ELSE … END','Compare units to the maximum here.|Compara units con el máximo de este puesto.')
 default:throw Error('Unknown challenge '+key)
 }
}

function rollCall(n,watch,sector,crew){
 const [where,en,es]=[
  ["watch = '"+watch+"'",'on watch '+watch,'del turno '+watch],
  ['sector = '+sector,'assigned to sector '+sector,'del sector '+sector],
  ["upper(watch) = '"+watch.toUpperCase()+"'",'on watch '+watch.toUpperCase()+' ignoring case','del turno '+watch.toUpperCase()+' sin distinguir mayúsculas'],
  ['sector between '+(sector-1)+' and '+(sector+1),'in sectors '+(sector-1)+' to '+(sector+1),'de los sectores '+(sector-1)+' a '+(sector+1)],
  ["watch like '"+watch.slice(0,3)+"%'",'whose watch starts with '+watch.slice(0,3),'cuyo turno empieza por '+watch.slice(0,3)]
 ][(n-1)%5]
 const order=n%4===1?'':n%4===2?'name':n%4===3?'badge desc':'name desc'
 return {
  ask:dual('From roster, return badge and name for everyone '+en+'.'+(order?' Sort by '+order+'.':''),
   'De roster, devuelve badge y name de las personas '+es+'.'+(order?' Ordena por '+order+'.':'')),
  answer:'select badge,name from roster where '+where+(order?' order by '+order:''),
  ordered:!!order,starter:'select badge, name\nfrom roster\nwhere ',
  hints:['Use WHERE to filter the roster.|Usa WHERE para filtrar el registro.',where+(order?' ORDER BY '+order:'')],
  twist:"update roster set name=upper(name) where sector="+sector,
  found:dual('On duty: '+crew+'.','De turno: '+crew+'.')
 }
}

// All generated SQL uses integers and tokens from closed lists, never route text.
export function level(n){
 if(!Number.isInteger(n)||n<1||n>total)return
 const v=volumeOf(n),index=(n-1)%size,chapter=Math.floor((n-1)/size)
 const rng=randomFor(n),keys=plans[index*37%plans.length].map(i=>v.keys[i])
 const [watch,other]=shuffle(colors,rng),sector=10+rng(80)
 const makeBadge=i=>100+100*i+rng(98)
 const roster=shuffle(people,rng).slice(0,8).map((name,i)=>({name,badge:makeBadge(i)}))
 const suspects=shuffle(roster.slice(0,4),rng),[lead,...cleared]=shuffle(suspects,rng)
 const crew=suspects.map(p=>p.name+' #'+p.badge).join(', ')
 const steps=[rollCall(n,watch,sector,crew)],clues=[],logs=[],receipts=[],reasons=new Map()
 const dialect=chapter===10?'oracle':'sql',write=chapter>11
 const record=String(n).padStart(4,'0')
 // One distinct owner per file. This permutation does not affect the evidence shuffle.
 const ownerId=(n-1)*613%(people.length*surnames.length)
 const owner=people[ownerId%people.length]+' '+surnames[Math.floor(ownerId/people.length)]+(n>people.length*surnames.length?' '+surnames[n%surnames.length]:'')
 const insert=(table,rows)=>{
  const values=shuffle(rows,rng).map(r=>'('+r.join(', ')+')')
  const prefix='insert into '+table+' values '
  return prefix+values.join(dialect==='oracle'?';\n'+prefix:',\n')+';'
 }
 const q=s=>"'"+s+"'"
 const rows=roster.map(({badge,name},i)=>[badge,q(name),q(i<4?watch:other),i<4?sector:sector+5])
 const locations=shuffle(v.room.clues,rng)
 for(const [j,key] of keys.entries()){
  const [spot,label]=locations[j],person=cleared[j],gate=n*10+j+1
  const base=10+rng(80),start=1+rng(35),mark='Z'+(10+rng(89))
  const place={gate,base,start,mark},task=write?repair(key,place):witness(key,place)
  const others=shuffle(suspects.filter(p=>p!==person),rng)
  const group=[...others,person]
  // Each measure has its own ranking. Only the measure used in this
  // witness's question is guaranteed to point to the alibi.
  const byTime=['first','last','range','either','signed','identity','minimum','pairs','span','timedcte','intersect','union'].includes(key)
  const byTag=['like','prefix','suffix','slice','null','missing','joined','conditional','absent','except','minus','exists','both','gapcte','nvl','substr','put','fix','orphan'].includes(key)
  const byCount=['count','distinct','having','receipt','rollup','subtotal','rownum','partition','correlated','spread'].includes(key)
  const untied=byTime||byTag
  const amountOrder=untied||byCount?shuffle(group,rng):group
  const countOrder=untied?shuffle(group,rng):group
  const timeOrder=byTime?group:shuffle(group,rng)
  const unsigned=byTag||key==='subtotal'?person:group[rng(4)]
  let ticket=gate*100+rng(60)
  for(const p of group){
   const count=countOrder.indexOf(p)+2,rank=amountOrder.indexOf(p),time=timeOrder.indexOf(p)
   // receipt count is four for the winning badge and <=3 for every other.
   const missing=key==='receipt'?p===person||count===4:p===unsigned
   for(let k=0;k<count;k++){
    ticket++
    const flag=missing&&k===count-1
    const minute=start+3-time+Math.floor(k*(5+time*5)/(count-1))
    logs.push([ticket,gate,p.badge,minute,base+10*rank+k,q(flag?mark+'-'+mark:'R'+(ticket%100)+'-A'),flag?'NULL':q('signed')])
    if(!flag)receipts.push([ticket,q('P'+(ticket*7+13))])
   }
  }
  const ref=person.name+' #'+person.badge
  const evidence=dual(ref+' was at gate '+gate+'.',ref+' estaba en el puesto '+gate+'.')
  reasons.set(person,dual('Proof '+(j+2)+' places '+ref+' at gate '+gate+' when the page moved.','La prueba '+(j+2)+' sitúa a '+ref+' en el puesto '+gate+' cuando se movió la página.'))
  const desc=dual('Witness slip · '+part(task.ask,0),'Declaración · '+part(task.ask,1))
  clues.push([spot,label,desc])
  const twist=key==='except'||key==='minus'
   ?'update logs set ticket=ticket+2000000 where gate='+gate+' and note is null'
   :'update logs set badge=case badge when '+person.badge+' then '+lead.badge+' when '+lead.badge+' then '+person.badge+' else badge end where gate='+gate
  // Tickets move too, so an order that names a ticket instead of asking for it fails.
  // The readings at gates 7 and 8 catch the order that forgets its gate.
  const moved=write?';'+['logs','receipts'].map(t=>'update '+t+' set ticket=ticket+5000000 where ticket between '+gate*100+' and '+(gate*100+99)).join(';')+";insert into logs values (4999999, 7, 5, 1400, 999, 'Z', null), (4999998, 8, 5, 0, 3, 'Z', 'signed')":''
  steps.push({...task,found:evidence,twist:twist+moved})
 }
 const seed=[
  'create table roster(badge integer primary key, name varchar(32), watch varchar(16), sector integer);',
  'create table logs(ticket integer primary key, gate integer, badge integer, minute_no integer, units integer, tag varchar(16), note varchar(16));',
  'create table receipts(ticket integer primary key, token varchar(20));',
  insert('roster',rows),insert('logs',logs),insert('receipts',receipts),extras[chapter-12]||''
 ].join('\n')
 return {
  id:levelId(n),level:n,dialect,write,scene:v.room.scene,where:v.room.where,learn:v.skill,seed,steps,clues,
  title:dual(part(v.title,0)+' · '+owner,part(v.title,1)+' · '+owner),
  gain:owner,
  intro:[['SOL',v.problem],['',dual('File '+record+' · '+owner+' · Sector '+sector+' · '+watch,'Ficha '+record+' · '+owner+' · Sector '+sector+' · '+watch)],['pet',methods[(n-1)%methods.length]],
   ['pet','Four people had access. Three witnesses each remember a different badge. Find those three alibis and the remaining person can tell us where the page went.|Cuatro personas tenían acceso. Tres testigos recuerdan una placa distinta cada uno. Encuentra esas tres coartadas y la persona restante podrá decirnos adónde fue la página.']],
  accuse:{ask:'Who moved the page? Choose the one person without an alibi.|¿Quién movió la página? Elige a la única persona sin coartada.',
   options:suspects.map(p=>[p.name+' #'+p.badge,reasons.get(p)||''])},
  finale:[[lead.name,testimonies[(n+chapter)%testimonies.length]],['',dual(lead.name+' hands Sol file '+record+'. It belongs to '+owner+'.',lead.name+' le entrega a Sol la ficha '+record+'. Pertenece a '+owner+'.')],['',v.ending],
   ['pet',dual(owner+' is back in the register.','El nombre de '+owner+' vuelve a estar en el registro.')]]
 }
}
