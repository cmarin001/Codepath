// Lesson: SQL joins. The drawing is a model that pairs rows. The same query can also run in the real PostgreSQL that Codepath carries.
import {plate,words,box,wire} from './see-draw.js'
const people=[[1,'Ana'],[2,'Ben'],[3,'Caro'],[4,'Dan']],things=[[101,'lamp|lámpara'],[102,'desk|mesa'],[103,'chair|silla'],[104,'mug|taza'],[105,'rug|tapete']]
const kinds={INNER:[0,0],LEFT:[1,0],RIGHT:[0,1],FULL:[1,1]}
const orders=i=>things.map(([id,item],k)=>({id,item,who:i['o'+k]===''?null:+i['o'+k]}))
const query=type=>`SELECT c.name, o.id, o.customer_id\nFROM customers c\n${type} JOIN orders o\n  ON o.customer_id = c.id`
// The pairing itself, without a drawing. Tests compare it with PostgreSQL.
export function joined(inputs){
 const [left,right]=kinds[inputs.type],os=orders(inputs),out=[]
 for(const [id,name] of people){const m=os.filter(o=>o.who===id);for(const o of m)out.push([name,o.id,o.who]);if(!m.length&&left)out.push([name,null,null])}
 if(right)for(const o of os)if(!people.some(([id])=>id===o.who))out.push([null,o.id,o.who])
 return out
}
function build(inputs){
 const os=orders(inputs),[keepL,keepR]=kinds[inputs.type],frames=[],rows=[],done=new Set
 const add=(say,more={})=>frames.push({say,os,rows:rows.map(r=>({...r})),done:[...done],type:inputs.type,line:4,facts:[['Join|Unión',inputs.type+' JOIN'],['Rows in the result|Filas del resultado',rows.length],['With NULL|Con NULL',rows.filter(r=>r.c===null||r.o===null).length]],...more})
 add('Two tables. The orders do not repeat the name of the customer: they keep only its id, in `customer_id`.|Dos tablas. Los pedidos no repiten el nombre del cliente: guardan solo su id, en `customer_id`.',{line:2})
 people.forEach(([id,name],i)=>{
  const m=os.map((o,k)=>o.who===id?k:-1).filter(k=>k>=0)
  if(m.length){
   add(`${name} has id ${id}. Which orders say ${id}? ${m.length===1?'One does':m.length+' do'}.|${name} tiene el id ${id}. ¿Qué pedidos dicen ${id}? ${m.length===1?'Uno':m.length}.`,{c:i,match:m})
   for(const k of m)rows.push({c:i,o:k});done.add('c'+i);for(const k of m)done.add('o'+k)
   add(m.length===1?'The pair becomes one row of the result.|La pareja se convierte en una fila del resultado.':`Each pair becomes a row, so ${name} appears ${m.length} times.|Cada pareja se convierte en una fila, así que ${name} aparece ${m.length} veces.`,{c:i,match:m,fresh:m.length})
  }else{
   if(keepL)rows.push({c:i,o:null});done.add('c'+i)
   add(keepL?`No order says ${id}. ${inputs.type} keeps ${name} anyway, and fills the order with NULL.|Ningún pedido dice ${id}. ${inputs.type} conserva a ${name} de todos modos y rellena el pedido con NULL.`:`No order says ${id}. ${inputs.type} drops ${name}.|Ningún pedido dice ${id}. ${inputs.type} descarta a ${name}.`,{c:i,match:[],line:3,fresh:keepL,lost:!keepL})
  }
 })
 os.forEach((o,k)=>{if(done.has('o'+k))return
  if(keepR)rows.push({c:null,o:k});done.add('o'+k)
  const why=o.who===null?[`Order ${o.id} has NULL in customer_id. NULL is never equal to anything, so it finds no partner.`,`El pedido ${o.id} tiene NULL en customer_id. NULL nunca es igual a nada, así que no encuentra pareja.`]:[`Order ${o.id} says ${o.who}, and no customer has that id.`,`El pedido ${o.id} dice ${o.who}, y ningún cliente tiene ese id.`]
  add(`${why[0]} ${inputs.type} ${keepR?'keeps the order, with NULL as the name.':'drops it.'}|${why[1]} ${inputs.type} ${keepR?'conserva el pedido, con NULL en el nombre.':'lo descarta.'}`,{ord:k,line:3,fresh:keepR,lost:!keepR})})
 add(`The result has ${rows.length} rows. Without ORDER BY, a database may return them in any order.|El resultado tiene ${rows.length} filas. Sin ORDER BY, una base de datos puede devolverlas en cualquier orden.`,{line:1,good:true})
 for(const f of frames)f.room=Math.max(4,rows.length)
 return {frames,code:query(inputs.type),lang:'SQL',rows:joined(inputs)}
}
const hands={say:'Drag an order onto a customer to give it to them. Press an order to take its customer away.|Arrastra un pedido hasta un cliente para dárselo. Pulsa un pedido para quitarle su cliente.',then:'end',
 tap(id,i){const k=/^o(\d)$/.exec(id)?.[1];return k?{...i,['o'+k]:''}:null},
 drop(id,over,i){const k=/^o(\d)$/.exec(id)?.[1],c=/^c(\d)$/.exec(over||'')?.[1];return k&&c?{...i,['o'+k]:String(people[+c][0])}:null}}
const cell=(x,y,w,v,opt={})=>v===null?`<g transform="translate(${x-2} ${y-14})"><rect class="svNull" width="42" height="19" rx="3"/>${words(21,14,'NULL',{at:'middle',size:13,kind:'Soft'})}</g>`:words(x,y,v,{mono:true,...opt})
function draw(f,{narrow,t,hands:live}){
 const w=narrow?350:720,rh=36,th=26,A=narrow?{x:2,w:104}:{x:8,w:140},B=narrow?{x:146,w:190}:{x:200,w:212},C=narrow?{x:2,w:334,y:292}:{x:462,w:246,y:16},y=16,items=[]
 const tray=(id,p,name,cols,rows)=>box(id,p.x,p.y||y,p.w,52+rows*rh,words(10,20,name,{size:15,mono:true,kind:'Head'})+cols.map(([x,c])=>words(x,41,c,{size:13,kind:'Soft'})).join(''),{z:0,deep:5,tone:id==='re'?'safety':id==='ca'?'data':'message'})
 const Y=i=>y+51+i*rh,state=(k,on,lost)=>on?(lost?'bad':'hot'):f.done.includes(k)?'ghost':'plain'
 items.push(tray('ca',A,'customers',[[14,'id'],[narrow?36:52,'name']],4),tray('or',B,'orders',narrow?[[10,'id'],[50,'customer_id'],[130,'item']]:[[14,'id'],[58,'customer_id'],[150,'item']],5),tray('re',C,'result',narrow?[[14,'name'],[120,'id'],[210,'customer_id']]:[[14,'name'],[84,'id'],[142,'customer_id']],f.room))
 people.forEach(([id,name],i)=>{const on=f.c===i,all=f.os.filter(o=>o.who===id).length,tone=on&&!f.lost?'hot':state('c'+i,on,f.lost)
  items.push({id:'c'+i,x:A.x+7+(on&&!f.lost?4:0),y:Y(i)+(on?3:0),z:1,live:on,svg:plate(A.w-18,th,{tone,deep:tone==='ghost'?0:3,cut:2})+words(8,18,id,{mono:true,kind:'Head'})+words(narrow?28:42,18,name),label:`Customer ${name}|Cliente ${name}`,info:`${name} has id ${id}. Orders with this id: ${all}.|${name} tiene el id ${id}. Pedidos con este id: ${all}.`})})
 f.os.forEach((o,k)=>{const on=f.match?.includes(k)||f.ord===k,tone=on&&!f.lost?'hot':state('o'+k,on,f.lost)
  items.push({id:'o'+k,x:B.x+7,y:Y(k)-(on?1:0),z:1,live:on||!!live,...(live?{grip:true,tap:'Take its customer away|Quitarle su cliente'}:{}),svg:plate(B.w-18,th,{tone:live&&tone==='ghost'?'plain':tone,deep:tone==='ghost'&&!live?0:3,cut:2})+words(6,18,o.id,{mono:true,kind:'Head'})+cell(narrow?56:64,18,0,o.who)+words(narrow?120:138,18,t(o.item),{size:narrow?13:14}),label:`Order ${o.id}|Pedido ${o.id}`,info:o.who===null?`Order ${o.id} has no customer. Even \`NULL = NULL\` is not true in SQL.|El pedido ${o.id} no tiene cliente. En SQL ni siquiera \`NULL = NULL\` es verdadero.`:`Order ${o.id} belongs to the customer with id ${o.who}.|El pedido ${o.id} pertenece al cliente con id ${o.who}.`})})
 for(const k of f.match||[])items.push({...wire('w'+k,[A.x+A.w-2,Y(f.c)+8],[B.x+3,Y(k)+8],{tone:'hot'}),z:1})
 const cy=C.y+51
 f.rows.forEach((r,i)=>{const name=r.c===null?null:people[r.c][1],o=r.o===null?null:f.os[r.o],from=r.o===null?[A.x+7,Y(r.c)]:[B.x+7,Y(r.o)],now=f.fresh&&i>=f.rows.length-(+f.fresh)
  items.push({id:'r'+(r.c??'x')+'-'+(r.o??'x'),x:C.x+7,y:cy+i*rh,z:2,from,live:now,svg:plate(C.w-18,th,{tone:now?'good':r.c===null||r.o===null?'edge':'plain',deep:3,cut:2})+cell(8,18,0,name,{mono:false})+cell(narrow?112:78,18,0,o?.id??null)+cell(narrow?204:138,18,0,o?.who??null),label:`Row ${i+1} of the result|Fila ${i+1} del resultado`,info:r.c===null?'This row exists only because the join keeps orders without a customer.|Esta fila existe solo porque la unión conserva los pedidos sin cliente.':r.o===null?'This row exists only because the join keeps customers without orders. NULL means that there is no order.|Esta fila existe solo porque la unión conserva los clientes sin pedidos. NULL significa que no hay pedido.':`One pair: ${name} and order ${o.id}.|Una pareja: ${name} y el pedido ${o.id}.`})})
 if(!f.rows.length)items.push({id:'none',x:C.x+14,y:cy+18,svg:words(0,0,t('No rows yet|Aún sin filas'),{size:13,kind:'Soft'})})
 return {w,h:Math.max(y+58+5*rh,C.y+58+f.room*rh)+6,items,alt:`Tables customers and orders, and a result with ${f.rows.length} rows.|Las tablas customers y orders, y un resultado con ${f.rows.length} filas.`}
}

// ---------- the real database, in the worker that already exists. It starts only when somebody asks for it.
let db
function open(){
 return db??=new Promise((ok,no)=>{
  const worker=new Worker(new URL('./detective-db.js',import.meta.url),{type:'module'}),waiting=new Map();let n=0
  const lost=e=>{db=null;worker.terminate();no(e);for(const w of waiting.values())w.no(e);waiting.clear()}
  const call=(name,...args)=>new Promise((ok,no)=>{const id=++n,timer=setTimeout(()=>lost(Error('The query took too long')),12000);waiting.set(id,{ok:v=>{clearTimeout(timer);ok(v)},no:e=>{clearTimeout(timer);no(e)}});worker.postMessage({id,call:name,args})})
  worker.onerror=()=>lost(Error('The database did not start'))
  worker.onmessage=({data:d})=>{if(d.ready)ok(call);else if(d.broken)lost(Error(d.broken));else{const w=waiting.get(d.id);waiting.delete(d.id);d.error?w?.no(Error(d.error)):w?.ok(d.value)}}
 })
}
export const seed=os=>`create table customers(id int primary key,name text not null);create table orders(id int primary key,customer_id int,item text);insert into customers values ${people.map(([i,n])=>`(${i},'${n}')`).join(',')};insert into orders values ${os.map(o=>`(${o.id},${o.who??'null'},'${o.item.split('|')[0]}')`).join(',')}`
export const same=(a,b)=>{const k=r=>JSON.stringify(r.map(v=>v===null?null:String(v)));return JSON.stringify(a.map(k).sort())===JSON.stringify(b.map(k).sort())}
async function real(inputs,model){
 const call=await open();await call('open',{seed:seed(orders(inputs))})
 const {tables:[a],error}=await call('run',model.code);if(error)throw Error(error)
 const plan=(await call('run','explain (costs off) '+model.code)).tables[0].rows.map(r=>r[0]).join('\n'),ok=same(a.rows,model.rows)
 return {ok,say:ok?'PostgreSQL returned the same rows as the drawing.|PostgreSQL devolvió las mismas filas que el dibujo.':'PostgreSQL returned other rows. Please report this lesson.|PostgreSQL devolvió otras filas. Avísanos de esta lección.',fields:a.fields,rows:a.rows,extra:['How PostgreSQL did it (its plan)|Cómo lo hizo PostgreSQL (su plan)',plan]}
}
export const step={answer:'select c.name, count(o.id) from customers c left join orders o on o.customer_id = c.id group by c.id, c.name',twist:"insert into customers values (5,'Ana'),(6,'Eva');insert into orders values (106,null,'box')"}
const base={o0:'1',o1:'3',o2:'1',o3:'',o4:'2'}
const said={more:'There are too many rows.|Sobran filas.',fewer:'Some rows are missing. Who has no orders?|Faltan filas. ¿Quién no tiene pedidos?',values:'The rows are not right yet. Look at the customer without orders: is the number 0?|Las filas aún no son correctas. Mira a quien no tiene pedidos: ¿su número es 0?',luck:'It works with this data, but not when two customers share a name, or a new one arrives.|Funciona con estos datos, pero no cuando dos clientes tienen el mismo nombre o llega uno nuevo.',select:'Write one SELECT.|Escribe un solo SELECT.'}
export default {
 v:1,id:'join',truth:'model',
 note:'The drawing pairs the rows in the order that is easiest to follow. PostgreSQL gives the same rows, but it may work in another way. Press the button to run it there.|El dibujo empareja las filas en el orden más fácil de seguir. PostgreSQL da las mismas filas, pero puede trabajar de otra manera. Pulsa el botón para ejecutarlo ahí.',
 goals:['Say how many rows a join returns|Decir cuántas filas devuelve una unión','Choose between INNER, LEFT, RIGHT and FULL|Elegir entre INNER, LEFT, RIGHT y FULL','Explain where a NULL in the result comes from|Explicar de dónde viene un NULL del resultado'],
 needs:['l:22'],
 sources:[['PostgreSQL: Joins between tables','https://www.postgresql.org/docs/current/tutorial-join.html'],['PostgreSQL: Joined tables','https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN']],
 controls:[{id:'type',type:'select',label:'Join|Unión',options:[['INNER','INNER JOIN|INNER JOIN'],['LEFT','LEFT JOIN|LEFT JOIN'],['RIGHT','RIGHT JOIN|RIGHT JOIN'],['FULL','FULL JOIN|FULL JOIN']]},...things.map(([id,item],k)=>({id:'o'+k,type:'select',label:`Customer of ${id}, ${item.split('|')[0]}|Cliente de ${id}, ${item.split('|')[1]}`,options:[...people.map(([i,n])=>[String(i),`${i} · ${n}|${i} · ${n}`]),['9','9 · nobody has it|9 · nadie lo tiene'],['','NULL|NULL']]}))],
 start:{type:'INNER',...base},build,draw,hands,
 live:{label:'Run it in PostgreSQL|Ejecutarlo en PostgreSQL',run:real},
 steps:{
  context:{text:['A shop saves its customers in one table and its orders in another. That way a name is written once, and correcting it is easy.|Una tienda guarda sus clientes en una tabla y sus pedidos en otra. Así cada nombre se escribe una vez, y corregirlo es fácil.','But a screen needs both: who bought what. A JOIN puts the two halves together again.|Pero una pantalla necesita ambos: quién compró qué. Un JOIN vuelve a juntar las dos mitades.','Choosing the wrong join gives no error. It gives a report with people missing, and that is worse.|Elegir mal la unión no da error. Da un informe al que le faltan personas, y eso es peor.']},
  picture:{at:1,text:['Think of a dance with two rows of people. Each order looks for the customer whose number it carries.|Piensa en un baile con dos filas de personas. Cada pedido busca al cliente cuyo número lleva.','Some customers dance several times. Some have no partner. The name of the join says what we do with those who are alone.|Algunos clientes bailan varias veces. Otros no tienen pareja. El nombre de la unión dice qué hacemos con quienes están solos.']},
  predict:{text:['Dan has no orders. Order 104 has no customer. The query uses INNER JOIN.|Dan no tiene pedidos. El pedido 104 no tiene cliente. La consulta usa INNER JOIN.'],
   ask:m=>({q:'How many rows will the result have?|¿Cuántas filas tendrá el resultado?',opts:[[m.rows.length+'|'+m.rows.length,'Yes. One row for each pair that matches.|Sí. Una fila por cada pareja que coincide.'],['5, one for each order|5, una por cada pedido','Order 104 has NULL, and INNER keeps only pairs.|El pedido 104 tiene NULL, e INNER solo conserva parejas.'],['3, one for each customer who bought|3, una por cada cliente que compró','Ana has two orders. A join returns pairs, not customers.|Ana tiene dos pedidos. Una unión devuelve parejas, no clientes.']],why:'An inner join returns one row for each matching pair.|Una unión interna devuelve una fila por cada pareja que coincide.'})},
  watch:{text:['Each customer looks for its number in `customer_id`. Every match flies to the result.|Cada cliente busca su número en `customer_id`. Cada coincidencia vuela al resultado.','Watch Ana, who appears twice, and Dan, who disappears.|Mira a Ana, que aparece dos veces, y a Dan, que desaparece.']},
  explain:{set:{type:'FULL'},text:['LEFT keeps every row of the first table. RIGHT keeps every row of the second. FULL keeps both. The empty side is filled with NULL.|LEFT conserva todas las filas de la primera tabla. RIGHT, todas las de la segunda. FULL conserva ambas. El lado vacío se rellena con NULL.','So a NULL in the result has two possible origins: it was saved like that, or the join had nothing to put there.|Por eso un NULL del resultado tiene dos orígenes posibles: estaba guardado así, o la unión no tenía nada que poner.','A condition on the second table in WHERE removes those NULL rows, and turns a LEFT JOIN into an INNER JOIN without telling you. Put it in ON.|Una condición sobre la segunda tabla en WHERE elimina esas filas con NULL y convierte un LEFT JOIN en INNER JOIN sin avisar. Ponla en ON.'],
   moments:[['One customer, two rows|Un cliente, dos filas',f=>f.findIndex(x=>x.fresh>1)],['A customer without orders|Un cliente sin pedidos',f=>f.findIndex(x=>x.match&&!x.match.length)],['An order with NULL|Un pedido con NULL',f=>f.findIndex(x=>x.ord!==undefined)]]},
  explore:{text:['Change the join, and give each order to another customer. Then ask PostgreSQL if the drawing is right.|Cambia la unión y da cada pedido a otro cliente. Luego pregunta a PostgreSQL si el dibujo es correcto.'],
   missions:[{say:'Get nine rows, the most that these tables can give.|Consigue nueve filas, el máximo que estas tablas pueden dar.',done:m=>m.rows.length===9},{say:'Get an INNER JOIN and no rows at all.|Consigue un INNER JOIN sin ninguna fila.',done:(m,i)=>i.type==='INNER'&&!m.rows.length},{say:'Find data where one customer has all five orders.|Encuentra datos donde un solo cliente tenga los cinco pedidos.',done:m=>people.some(([,n])=>m.rows.filter(r=>r[0]===n&&r[1]!==null).length===5)}]},
  challenge:{kind:'sql',say:'Write a query for the monthly report: the name of each customer and how many orders they have. Customers without orders must appear with 0. Your query runs in the real PostgreSQL.|Escribe una consulta para el informe mensual: el nombre de cada cliente y cuántos pedidos tiene. Quien no tenga pedidos debe aparecer con 0. Tu consulta se ejecuta en el PostgreSQL real.',
   starter:'SELECT c.name, COUNT(*)\nFROM customers c\nINNER JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name',
   solution:'SELECT c.name, COUNT(o.id)\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name',
   hints:['Which join keeps a customer who has no partner?|¿Qué unión conserva a un cliente que no tiene pareja?','`COUNT(*)` counts rows, also the one full of NULL. `COUNT(o.id)` counts only orders that exist.|`COUNT(*)` cuenta filas, también la que está llena de NULL. `COUNT(o.id)` cuenta solo pedidos que existen.'],
   async verify(sql){
    const call=await open();await call('open',{seed:seed(orders(base)),level:1})
    const r=await call('run',sql);if(r.error)return {ok:false,say:r.error==='queryOnly'?said.select:'PostgreSQL says: '+r.error.replaceAll('|','/')+'|PostgreSQL dice: '+r.error.replaceAll('|','/')}
    const bad=await call('check',step,sql),a=r.tables[0]
    return {ok:!bad,say:bad?said[bad]||said.values:'Right, and it still works after we changed the data.|Correcto, y sigue funcionando después de cambiar los datos.',fields:a.fields,rows:a.rows}
   }},
  reflect:{costs:['For each join, the database compares keys. An index on `orders.customer_id` lets it find the matches without reading the whole table.|En cada unión, la base compara claves. Un índice en `orders.customer_id` le permite encontrar las parejas sin leer toda la tabla.','The planner chooses how: nested loop, hash join or merge join. The rows are the same.|El planificador elige cómo: bucle anidado, hash join o merge join. Las filas son las mismas.'],
   mistakes:['Adding up money after a join that repeated some rows.|Sumar dinero después de una unión que repitió filas.','`NOT IN` with a list that contains NULL: it returns nothing.|`NOT IN` con una lista que contiene NULL: no devuelve nada.'],
   real:['A list of users without purchases, for a welcome message.|Una lista de usuarios sin compras, para un mensaje de bienvenida.','Finding payments whose order does not exist.|Encontrar pagos cuyo pedido no existe.']}},
 recall:[()=>({q:'You need all products, also those that nobody bought. Which one?|Necesitas todos los productos, también los que nadie compró. ¿Cuál?',opts:[['products LEFT JOIN sales|products LEFT JOIN sales','Right. The first table is kept complete.|Correcto. La primera tabla se conserva completa.'],['products INNER JOIN sales|products INNER JOIN sales','That one drops the products without a sale.|Esa descarta los productos sin venta.'],['products RIGHT JOIN sales|products RIGHT JOIN sales','That keeps every sale, not every product.|Esa conserva cada venta, no cada producto.']],why:'LEFT keeps every row of the table written first.|LEFT conserva cada fila de la tabla escrita primero.'}),
  ()=>({q:'A customer has 3 orders. How many rows does this customer give in an INNER JOIN?|Un cliente tiene 3 pedidos. ¿Cuántas filas da en un INNER JOIN?',opts:[['3|3','Right. One for each pair.|Correcto. Una por cada pareja.'],['1|1','That needs a GROUP BY.|Para eso hace falta un GROUP BY.'],['4|4','The customer alone is not a row.|El cliente solo no es una fila.']],why:'A join returns pairs.|Una unión devuelve parejas.'})]
}
