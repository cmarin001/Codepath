// What a compiler would refuse: unknown names, changed constants and values of the wrong type.
// It also gives every list, object and lambda one shared form, so the runner and the three printers read the same tree.
import {api,fault,near,nameIn as spell} from './quest-lang.js'

// Every node of a tree, with its children after it.
export function every(x,see){if(!x||typeof x!=='object')return;if(Array.isArray(x)){for(const v of x)every(v,see);return}see(x);for(const k in x)if(typeof x[k]==='object')every(x[k],see)}
export const some=(x,test)=>{let yes=false;every(x,n=>{yes||=!!test(n)});return yes}
// The functions that move the cat, directly or through another function.
export function movers(tree){
 // A method is kept as .name: every type that keeps the same promise must receive the cat in the same way.
 const cats=new Set(),fns=[...tree.filter(s=>s.k==='fn').map(f=>[f.name,f]),...tree.filter(s=>s.k==='class').flatMap(c=>c.body.map(m=>['.'+m.name,m]))]
 for(let more=true;more;){more=false;for(const [name,f] of fns)if(!cats.has(name)&&some(f.body,n=>n.k==='call'||n.k==='ask'||n.k==='run'&&cats.has(n.mine?'.'+n.name:n.name)||n.k==='send'&&cats.has('.'+n.name))){cats.add(name);more=true}}
 return cats
}
export const changes=['add','put','removeAt','drop']
// Does this method change its own object? own is the class it lives in.
// all: every class of the program, to follow a change into the objects it keeps.
export const root=e=>{while(e?.k==='do'&&e.op==='at')e=e.of;return e||{}}
// Classes that keep the same interface share how each function takes the object, so one that changes counts for all.
export const shifts=(name,on,all,seen=[])=>{const face=all.find(c=>c.name===on)?.of;return all.some(c=>(c.name===on||c.of===on||face&&c.of===face)&&c.body.some(m=>m.name===name&&mutates(m,c,seen,all)))}
export function mutates(m,own,seen=[],all=[]){
 if(seen.includes(m))return false
 const inner=[...seen,m]
 if(all.length&&some(m.body,n=>n.k==='send'&&root(n.of).own&&shifts(n.name,n.on,all,inner)||n.k==='each'&&n.of.own&&some(n.body,q=>q.k==='send'&&root(q.of).name===n.name&&shifts(q.name,q.on,all,inner))))return true
 return some(m.body,n=>n.k==='set'&&n.own||n.k==='setf'||n.k==='do'&&changes.includes(n.op)&&n.of.own||(n.k==='run'&&n.mine||n.k==='send'&&n.of.k==='me')&&(q=>q&&mutates(q,own,inner,all))(own.body.find(q=>q.name===n.name)))
}

// name in each language -> what it does and what it needs. n number, i position, & lent number, p condition, m calculation, r reducer
const all='all:p',tools={
 kotlin:{
  list:{contains:'has:n',add:'add:n',removeAt:'removeAt:i',removeLast:'pop',removeFirst:'shift',first:'first',last:'last',get:'at:i',isEmpty:'empty',isNotEmpty:'full',set:'put:in',toMutableList:'copy mlist',toList:'copy list',toSet:'copy set',toMutableSet:'copy set',filter:'filter:p',map:'map:m',sum:'sum',sumOf:'sumOf:m',count:'count:?',maxOrNull:'max',minOrNull:'min',max:'max!',min:'min!',any:'any:p',all,none:'none:p',fold:'fold:nr',reduce:'reduce:r'},
  set:{contains:'has:n',add:'add:n',remove:'drop:n',isEmpty:'empty',isNotEmpty:'full'},
  map:{containsKey:'has:n',contains:'has:n',getOrDefault:'look:nn',getValue:'at:n',put:'put:nn',remove:'drop:n',isEmpty:'empty',isNotEmpty:'full'}},
 java:{
  list:{contains:'has:n',add:'add:n',remove:'removeAt:i',removeLast:'pop',removeFirst:'shift',getFirst:'first',getLast:'last',get:'at:i',isEmpty:'empty',set:'put:in',size:'size',stream:'flow'},
  set:{contains:'has:n',add:'add:n',remove:'drop:n',isEmpty:'empty',size:'size'},
  map:{containsKey:'has:n',getOrDefault:'look:nn',get:'at:n',put:'put:nn',remove:'drop:n',isEmpty:'empty',size:'size'},
  flow:{filter:'filter:p',map:'map:m',mapToInt:'ints:m',toList:'list',count:'count',anyMatch:'any:p',allMatch:'all:p',noneMatch:'none:p',reduce:'fold:nr'},
  ints:{filter:'filter:p',map:'map:m',boxed:'boxed',sum:'sum',max:'max',min:'min',count:'count',anyMatch:'any:p',allMatch:'all:p',noneMatch:'none:p',reduce:'fold:nr'},
  opt:{orElse:'else:n',getAsInt:'sure'}},
 rust:{
  list:{contains:'has:&',push:'add:n',remove:'removeAt:i',pop:'pop?',is_empty:'empty',len:'size',clone:'copy list',to_vec:'copy list',iter:'lent',into_iter:'flow'},
  set:{contains:'has:&',insert:'add:n',remove:'drop:&',is_empty:'empty',len:'size'},
  map:{contains_key:'has:&',get:'get:&',insert:'put:nn',remove:'drop:&',is_empty:'empty',len:'size'},
  flow:{filter:'filter:p',map:'map:m',sum:'sum',max:'max',min:'min',count:'count',any:'any:p',all,fold:'fold:nr',collect:'list'},
  lent:{copied:'flow',cloned:'flow',filter:'filter:p',map:'map:m',sum:'sum',count:'count',any:'any:p',all},
  opt:{unwrap_or:'else:n',unwrap:'sure'},maybe:{unwrap_or:'else:&',unwrap:'sure',copied:'copied'}}
}
// A name such as constructor must find nothing here, not something of JavaScript.
for(const l of Object.values(tools)){for(const t of Object.values(l))Object.setPrototypeOf(t,null);Object.setPrototypeOf(l,null)}
const become=(e,node)=>{for(const k in e)delete e[k];return Object.assign(e,node)}
const num=v=>({k:'num',v})

export function check(tree,lang){
 const kinds={__proto__:null,int:'a number|un número',bool:'true or false|verdadero o falso',str:'a text|un texto',nothing:'nothing|nada',list:'a list|una lista',mlist:'a list that can change|una lista que puede cambiar',set:'a set|un conjunto',map:'a map|un mapa',size:'a size (usize)|un tamaño (usize)',long:'a long number|un número long',flow:'an unfinished chain|una cadena sin terminar',ints:'an unfinished chain|una cadena sin terminar',lent:'an unfinished chain|una cadena sin terminar',opt:'a number that may be missing|un número que puede faltar',maybe:'a number that may be missing|un número que puede faltar','&int':'a loan. Put * before it|un préstamo. Pon * antes',count:'a shared counter|un contador compartido',lock:'a lock|un candado',mail:'a queue|una cola'}
 const kind=t=>kinds[t]||(t.startsWith('job:')?'a running task|una tarea en marcha':t.startsWith('fn:')?'a function|una función':/^m?list:/.test(t)?`a list of ${item(t)}|una lista de ${item(t)}`:t[0]==='&'?'a loan (&)|un préstamo (&)':t+'|'+t)
 const fns=Object.create(null),classes=Object.create(null),faces=Object.create(null),home=new Map(),deep=[],cats=movers(tree),changed=new Set()
 every(tree,n=>{if(n.k==='set'&&!n.self)changed.add(n.name)})
 let crew=null,task=null,held=[] // the team, the task and the locks around the line being read
 let outside=Object.create(null),inside=null,me=null,free=null // free: the variables around the lambda being read
 const rust=lang==='rust',java=lang==='java',agg=t=>/^(m?list|set|map)/.test(t)||!!classes[t]||!!faces[t]
 const item=t=>/^m?list:/.test(t)?t.replace(/^m?list:/,''):'int',family=t=>/^m?list/.test(t)?'list':t
 const known=(t,line)=>{const n=t.replace(/^m?list:/,'');if(/^[A-Z]/.test(n)&&!classes[n]&&!faces[n])throw fault(line,`I don’t know the type ${n}|No conozco el tipo ${n}`)}
 const fits=(got,type)=>got===type||got==='m'+type&&type.startsWith('list:')||java&&type==='m'+got&&got.startsWith('list:')||type==='list'&&got==='mlist'||type==='mlist'&&got==='list'&&java||!!faces[type]&&classes[got]?.of===type
 // In Rust a position is a usize. A plain number and a variable that starts as one take the type they are used with.
 const fit=(e,got,scope)=>!rust?got==='int':got==='size'||e.k==='num'||e.k==='var'&&scope[e.name]?.loose&&!!(scope[e.name].type='size')||e.k==='bin'&&'+-*/%'.includes(e.op)&&got==='int'&&[e.a,e.b].every(x=>fit(x,typeOf(x,scope),scope))
 const hint=(e,type)=>{if(e.k==='make'&&!e.type)e.el??=item(type);if(e.k==='send'&&rust)e.known=type}
 function want(type,e,scope,line){
  hint(e,type);const got=e.k==='lam'&&type.startsWith('fn:')?(lambda(e,[type.split(':')[1]],type.split(':')[2],scope,0),type):typeOf(e,scope,line)
  if(type==='size'?fit(e,got,scope):fits(got,type))return got
  if(type==='int'&&got==='size')throw fault(e.line||line,'len() and count() give a usize here. Add as i32.|len() y count() dan aquí un usize. Agrega as i32.')
  if(type==='int'&&got==='long')throw fault(e.line||line,'count() gives a long number. Write (int) before it.|count() da un número long. Escribe (int) antes.')
  if(type==='size')throw fault(e.line||line,'Rust counts positions with usize. Add as usize.|Rust cuenta las posiciones con usize. Agrega as usize.')
  if(type==='mlist')throw fault(e.line||line,'This list is read-only|Esta lista es de solo lectura')
  const [a,b]=kind(type).split('|'),[c,d]=kind(got).split('|');throw fault(e.line||line,`This needs ${a}, but it gets ${c}|Aquí se necesita ${b}, pero llega ${d}`)
 }
 // A place that keeps a value: a variable, a field, an item. Rust boxes what may be of several types.
 function slot(type,e,scope,line){
  if(rust&&faces[type]){const got=e.k==='box'?'':typeOf(e,scope,line);if(e.k==='box')become(e,e.a);else if(got!==type)throw fault(e.line||line,`Several types can be a ${type}, so keep it in a box: Box::new(…)|Varios tipos pueden ser ${type}, así que guárdalo en una caja: Box::new(…)`)}
  const got=want(type,e,scope,line);if(faces[type]&&classes[got])e.box=true
  return moved(e,got,scope,line,true)
 }
 const moved=(e,got,scope,line,keep)=>{if(rust&&e.k==='var'&&agg(got)){if(keep&&!e.own&&scope[e.name].lent)throw fault(line,`${e.name} is only a loan, so it cannot be kept. Receive the value itself, without &.|${e.name} es solo un préstamo, así que no se puede guardar. Recibe el valor mismo, sin &.`);if(e.own)throw fault(line,`${e.name} cannot leave its object. Use a clone().|${e.name} no puede salir de su objeto. Usa un clone().`);scope[e.name].moved=true}return got}
 const methods=c=>c.body||c.sigs

 for(const f of tree){
  if(f.k==='fn'){if(fns[f.name])throw fault(f.line,`There are two functions called ${f.name}|Hay dos funciones llamadas ${f.name}`);if(Object.keys(api).some(a=>spell(a,lang)===f.name))throw fault(f.line,`cat already has ${f.name}. Choose another name.|cat ya tiene ${f.name}. Elige otro nombre.`);fns[f.name]=f}
  if(f.k==='class'||f.k==='face'){if(classes[f.name]||faces[f.name])throw fault(f.line,`There are two types called ${f.name}|Hay dos tipos llamados ${f.name}`);(f.k==='class'?classes:faces)[f.name]=f;const names=[...methods(f),...(f.fields||[])].map(m=>m.name);if(new Set(names).size<names.length)throw fault(f.line,`Two parts of ${f.name} have the same name|Dos partes de ${f.name} tienen el mismo nombre`)}
 }
 const find=(e,scope,line)=>{
  const {name}=e,v=scope[name],own=me?.fields.find(f=>f.name===name)
  if(e.self&&!own)throw fault(line,me?`${me.name} has no ${name}|${me.name} no tiene ${name}`:'this and self only exist inside a class|this y self solo existen dentro de una clase')
  if(e.self||!v&&own){
   if(rust&&!e.self)throw fault(line,`Its own data is reached with self: self.${name}|Sus propios datos se alcanzan con self: self.${name}`)
   e.own=true;if(v)e.shade=true
   return {type:own.type,mut:rust?inside?.me==='mut':own.mut,own}
  }
  if(!v)throw fault(line,inside&&outside[name]?`${name} lives outside this function. Receive it as a parameter.|${name} vive fuera de esta función. Recíbela como parámetro.`:`${name} does not exist yet|${name} todavía no existe`)
  if(v.moved)throw fault(line,`${name} was handed over before, so it is empty now. Lend it with & instead.|${name} ya se entregó antes, así que ahora está vacía. Préstala con &.`)
  if(task&&task.outer[name]===v){ // it lives outside the task that uses it
   if(changed.has(name)&&v.mut)throw fault(line,`${name} changes, and several tasks could touch it at once. Share a counter, or copy it into a value that does not change.|${name} cambia, y varias tareas podrían tocarla a la vez. Comparte un contador, o cópiala en un valor que no cambie.`)
   if(classes[v.type]||faces[v.type])throw fault(line,'In this game tasks share numbers, lists, counters, locks and queues, not objects.|En este juego las tareas comparten números, listas, contadores, candados y colas, no objetos.')
   if(rust&&!task.move&&crew.base[name]!==v)throw fault(line,`${name} was born inside the team, so the task must take it: move |||${name} nació dentro del equipo, así que la tarea debe llevársela: move ||`)
   if(rust&&task.move&&(agg(v.type)||v.solid))task.takes.add(v);v.shared=true
  }
  if(java&&free&&free[name]===v&&changed.has(name))throw fault(line,`${name} changes, so a lambda of Java cannot use it. Copy it into a final variable.|${name} cambia, así que una lambda de Java no puede usarla. Cópiala en una variable final.`)
  return v
 }
 // A parameter that the function keeps, inside an object or as its answer. Rust hands that value over; the others are lent.
 const stays=(f,p)=>agg(p.type)&&some(f.body,n=>{const v=x=>x?.k==='var'&&x.name===p.name&&!x.self;return (n.k==='set'||n.k==='setf'||n.k==='return')&&v(n.value)||n.k==='new'&&n.args.some(v)||n.k==='send'&&['add','push'].includes(n.name)&&n.args.some(v)})
 if(!rust)for(const f of [...Object.values(fns),...Object.values(classes).flatMap(c=>c.body)])for(const p of f.params)if(stays(f,p))p.kept=true
 if(rust)for(const f of [...Object.values(fns),...Object.values(classes).flatMap(c=>c.body)])for(const p of f.params)if(agg(p.type)&&!p.lent)p.kept=true
 const room=f=>Object.assign(Object.create(null),Object.fromEntries(f.params.map(p=>[p.name,{type:p.type,mut:java,lent:agg(p.type)&&!p.kept}])))
 const at_=(f,work)=>{const was=[inside,me,free];inside=f;me=home.get(f)||null;free=null;const v=work();[inside,me,free]=was;return v}
 // A short Kotlin function takes its type from its expression.
 const gives=f=>{if(!f.ret){if(deep.includes(f))throw fault(f.line,`Write what ${f.name} returns: fun ${f.name}(…): Int|Escribe qué devuelve ${f.name}: fun ${f.name}(…): Int`);deep.push(f);f.ret=at_(f,()=>typeOf(f.body[0].value,room(f),f.line));deep.pop()}return f.ret}
 // The values handed to a function or a method.
 function hand(f,args,scope,line){
  if(args.length!==f.params.length)throw fault(line,`${f.name} needs ${f.params.length} ${f.params.length===1?'value':'values'} and gets ${args.length}|${f.name} necesita ${f.params.length} ${f.params.length===1?'valor':'valores'} y recibe ${args.length}`)
  return args.map((a,i)=>{
   const p=f.params[i];let lent=false
   if(rust&&(a.k==='ref'||a.k==='send'&&a.name==='as_ref')){if(!p.lent)throw fault(line,`${f.name} does not ask for a loan here. Remove the &.|${f.name} no pide un préstamo aquí. Quita el &.`);lent=true;a=args[i]=a.k==='ref'?a.a:a.of}
   if(p.kept&&!(rust&&lent)){slot(p.type,a,scope,line);return ''}
   const got=want(p.type,a,scope,line),far=a.k==='var'&&!a.own&&scope[a.name]?.lent
   if(!agg(p.type))return ''
   if(rust&&p.lent&&!lent&&!far)throw fault(line,`${f.name} only borrows it. Lend it with &.|${f.name} solo lo toma prestado. Préstalo con &.`)
   if(rust&&!p.lent)moved(a,got,scope,line)
   return far?scope[a.name].dyn?'as':'':faces[p.type]&&faces[got]?'as':'&'
  })
 }
 function runs(e,scope,line){
  const v=scope[e.name]
  if(v?.type.startsWith('fn:')){
   if(java)throw fault(line,`Call it with ${v.type.endsWith('bool')?'test':'apply'}: ${e.name}.${v.type.endsWith('bool')?'test':'apply'}(…)|Llámala con ${v.type.endsWith('bool')?'test':'apply'}: ${e.name}.${v.type.endsWith('bool')?'test':'apply'}(…)`)
   return hold(e,v.type,scope,line)
  }
  const own=!rust&&me?.body.find(m=>m.name===e.name)
  if(own){e.mine=true;e.refs=hand(own,e.args,scope,line);return gives(own)}
  const f=fns[e.name]
  if(!f){const own=Object.keys(api).find(a=>spell(a,lang)===e.name),idea=near(e.name,Object.keys(fns));throw fault(line,own?`Say who does it: cat.${e.name}()|Di quién lo hace: cat.${e.name}()`:`There is no function called ${e.name}.${idea?` Did you mean ${idea}?`:''}|No hay una función llamada ${e.name}.${idea?` ¿Querías decir ${idea}?`:''}`)}
  if(rust&&!!f.cat!==!!e.cat)throw fault(line,f.cat?`${e.name} uses the cat, so hand it over first: ${e.name}(cat${f.params.length?', …':''})|${e.name} usa el gato, así que pásalo primero: ${e.name}(cat${f.params.length?', …':''})`:`${e.name} does not receive the cat|${e.name} no recibe el gato`)
  if(e.args.length!==f.params.length)hand(f,e.args,scope,line)
  if(rust&&e.cat&&some(e.args,n=>n.k==='ask'||n.cat))throw fault(line,'Save the answer in a variable first. Rust does not lend the cat twice at once.|Guarda primero la respuesta en una variable. Rust no presta el gato dos veces a la vez.')
  const refs=hand(f,e.args,scope,line);if(refs.some(Boolean))e.refs=refs
  return gives(f)
 }
 // A call through a variable that keeps a function.
 function hold(e,type,scope,line){
  if(e.args.length!==1)throw fault(line,`${e.name} takes one value|${e.name} recibe un valor`)
  want(type.split(':')[1],e.args[0],scope,line);e.via=type.endsWith('bool')?'test':'apply';return type.split(':')[2]
 }
 // Reads a function without a name. given are the types it receives, ret the type it must give, or nothing when any will do.
 function lambda(f,given,ret,scope,amp=0,line=f.line){
  if(f.k!=='lam'){
   const t=typeOf(f,scope,line);if(!t.startsWith('fn:'))throw fault(line,`A function goes here|Aquí va una función`)
   if(rust&&amp)throw fault(line,`filter lends each number. Open a closure here and call ${f.name} inside.|filter presta cada número. Abre un closure aquí y llama a ${f.name} adentro.`)
   if(given.length>1||t!==`fn:${given[0]}:${ret}`)throw fault(line,`This function has another shape: it should give ${kind(ret).split('|')[0]}|Esta función tiene otra forma: debería dar ${kind(ret).split('|')[1]}`)
   return ret
  }
  if(f.params.length!==given.length)throw fault(f.line,f.params[0]==='it'&&given.length>1?`Name the ${given.length} values: a, b ->|Nombra los ${given.length} valores: a, b ->`:`This function receives ${given.length} ${given.length===1?'value':'values'}|Esta función recibe ${given.length} ${given.length===1?'valor':'valores'}`)
  if(rust&&f.amps.some((n,i)=>n!==(i===f.params.length-1?amp:0)))throw fault(f.line,amp?`Here each number arrives as a loan. Write ${'&'.repeat(amp)}${f.params.at(-1)} between the bars.|Aquí cada número llega prestado. Escribe ${'&'.repeat(amp)}${f.params.at(-1)} entre las barras.`:`Here ${f.params[0]} is already a number. Remove the &.|Aquí ${f.params[0]} ya es un número. Quita el &.`)
  f.kinds?.forEach((t,i)=>{if(t&&t!==given[i])want(given[i],{k:'type',type:t,line:f.line},scope,f.line)})
  if(some(f.give,n=>n.k==='call'||n.k==='ask'||n.k==='run'&&cats.has(n.name)||n.k==='send'&&cats.has('.'+n.name)))throw fault(f.line,'A lambda of this game only calculates. The cat moves outside it.|Una lambda de este juego solo calcula. El gato se mueve fuera de ella.')
  const inner=Object.create(scope),was=free
  f.params.forEach((p,i)=>{if(java&&scope[p])throw fault(f.line,`${p} already exists outside. In Java a lambda needs another name.|${p} ya existe afuera. En Java una lambda necesita otro nombre.`);inner[p]={type:given[i],mut:false}})
  free=scope;const got=ret?want(ret,f.give,inner,f.line):typeOf(f.give,inner,f.line);free=was
  if(some(f.give,n=>n.k==='await'||n.k==='share'))throw fault(f.line,'A lambda of this game only calculates. Read what is shared before it.|Una lambda de este juego solo calcula. Lee lo compartido antes.')
  return got
 }
 // Methods of the game’s own collections, by the type that receives them.
 function tool(e,type,scope,line){
  const of=e.of,fam=family(type),spec=tools[lang][fam]?.[e.name]
  if(!spec){
   const flow=fam==='list'&&!!(tools[lang].flow||{})[e.name],idea=near(e.name,Object.keys(tools[lang][fam]||{}))
   throw fault(line,flow?`A list first opens a stream: .${rust?'iter()':'stream()'}.${e.name}(…)|Una lista primero abre un flujo: .${rust?'iter()':'stream()'}.${e.name}(…)`:`${e.name}() does not exist here for ${kind(type).split('|')[0]}.${idea?` Did you mean ${idea}()?`:''}|${e.name}() no existe aquí para ${kind(type).split('|')[1]}.${idea?` ¿Querías decir ${idea}()?`:''}`)
  }
  let [op,need='']=spec.split(':');const args=e.args,el=item(type)
  if(need==='?')need=args.length?'p':''
  if(args.length!==need.length)throw fault(line,`${e.name}() takes ${need.length} ${need.length===1?'value':'values'}|${e.name}() recibe ${need.length} ${need.length===1?'valor':'valores'}`)
  // Items of a stream that Rust still lends.
  const amp=type==='lent'?1:0
  if(el!=='int'&&!['at','size','empty','full','first','last','add','removeAt','pop','shift','pop?'].includes(op))throw fault(line,`Use a for to visit each ${el}|Usa un for para visitar cada ${el}`)
  ;[...need].forEach((c,i)=>{
   if(c==='&'){if(args[i].k!=='ref')throw fault(line,`${e.name} only looks at the value. Lend it with &.|${e.name} solo mira el valor. Préstalo con &.`);args[i]=args[i].a}
   if(c==='n'&&op==='add'&&el!=='int')slot(el,args[i],scope,line)
   else if(c==='n'||c==='&')want('int',args[i],scope,line)
   if(c==='i')want(rust?'size':'int',args[i],scope,line)
   if(c==='p')lambda(args[i],['int'],'bool',scope,rust?amp+(op==='filter'?1:0):0,line)
   if(c==='m')lambda(args[i],['int'],'int',scope,amp,line)
   if(c==='r')lambda(args[i],['int','int'],'int',scope,0,line)
  })
  const made=node=>(become(e,{line,...node}),e.type),doing=(op,args,type)=>made({k:'do',op,of,args,on:fam,type}),step=(op,f,of_=of)=>({k:'step',op,of:of_,f,type:type==='list'||type==='mlist'?'list':op==='map'&&type==='lent'?'flow':type,line})
  const end=(op,type,extra)=>made({k:'end',op,of,type,...extra}),last=()=>({k:'bin',op:'-',a:{k:'do',op:'size',of:structuredClone(of),args:[],on:fam,type:'int'},b:num(1)})
  const whole=rust?'size':java?'long':'int'
  if(['add','put','removeAt','drop','pop','shift','pop?'].includes(op))alter(of,type,scope,line)
  switch(op){
   case 'has':case 'empty':return doing(op,args,'bool')
   case 'full':return made({k:'not',a:{k:'do',op:'empty',of,args,on:fam,type:'bool'},type:'bool'})
   case 'size':return doing(op,args,rust?'size':'int')
   case 'add':return doing(op,args,rust&&fam==='list'?'nothing':'bool')
   case 'put':return doing(op,args,'nothing')
   case 'drop':return doing(op,args,fam==='map'?'nothing':'bool')
   case 'removeAt':return doing(op,args,el)
   case 'pop':return doing('removeAt',[last()],el)
   case 'shift':return doing('removeAt',[num(0)],el)
   case 'pop?':if(el!=='int')throw fault(line,'Take it with remove(len() - 1)|Sácalo con remove(len() - 1)');return doing('removeAt',[last()],'opt')
   case 'first':return doing('at',[num(0)],el)
   case 'last':return doing('at',[last()],el)
   case 'at':return doing(op,args,el)
   case 'look':return doing(op,args,'int')
   case 'get':return doing(op,args,'maybe')
   case 'copy mlist':case 'copy list':case 'copy set':return made({k:'copy',t:op.slice(5)==='set'?'set':'list',fixed:op==='copy list'&&!rust,of,type:op.slice(5)})
   case 'flow':return made({k:'flow',of:of.k==='flow'?of.of:of,type:'flow'})
   case 'lent':return made({k:'flow',of,type:'lent'})
   case 'filter':case 'map':return made(step(op,args[0]))
   case 'ints':return args[0].k==='lam'&&args[0].give.k==='var'&&args[0].give.name===args[0].params[0]?made({...of,type:'ints'}):made({...step('map',args[0]),type:'ints'})
   case 'boxed':return made({...of,type:'flow'})
   case 'list':{const t=rust&&(e.turbo||e.known);if(rust&&!t)throw fault(line,'Rust needs to know what to build: .collect::<Vec<i32>>()|Rust necesita saber qué construir: .collect::<Vec<i32>>()');return t==='set'?made({k:'copy',t:'set',of,type:'set'}):end('list','list')}
   case 'sum':if(rust&&!e.turbo&&e.known!=='int')throw fault(line,'Rust needs to know the type of the sum: .sum::<i32>()|Rust necesita saber el tipo de la suma: .sum::<i32>()');return end('sum','int')
   case 'sumOf':return made({k:'end',op:'sum',of:step('map',args[0]),type:'int'})
   case 'count':return need?made({k:'end',op:'count',of:step('filter',args[0]),type:whole}):end('count',whole)
   case 'max':case 'min':return end(op,'opt')
   case 'max!':case 'min!':return end(op.slice(0,3),'int')
   case 'any':case 'all':return end(op,'bool',{f:args[0]})
   case 'none':return made({k:'not',a:{k:'end',op:'any',of,f:args[0],type:'bool'},type:'bool'})
   case 'fold':return end('fold','int',{init:args[0],f:args[1]})
   case 'reduce':return end('fold','int',{f:args[0]})
   case 'copied':return made({...of,type:'opt'})
   case 'sure':return made({...of,...(of.op==='get'?{op:'at'}:{}),type:type==='maybe'?'&int':'int'})
   case 'else':if(of.op==='removeAt')throw fault(line,'Check that the list is not empty, and then use unwrap()|Revisa que la lista no esté vacía y luego usa unwrap()');return made(of.op==='get'?{...of,op:'look',args:[...of.args,args[0]],type:type==='maybe'?'&int':'int'}:{...of,init:args[0],type:'int'})
  }
 }
 // Changing what is inside a collection. Each language guards it in its own way.
 function alter(of,type,scope,line){
  if(crew){const o=root(of),v=o.k==='var'&&!o.own&&scope[o.name];if(v&&(v.shared||task&&task.outer[o.name]===v))throw fault(line,`Several tasks can see ${o.name}, so nobody may change it now. Each task can answer its own part.|Varias tareas pueden ver ${o.name}, así que nadie puede cambiarla ahora. Cada tarea puede responder su propia parte.`)}
  if(!rust&&(type==='list'||type.startsWith('list:')))throw fault(line,java?'This list cannot change. Copy it first: new ArrayList<>(…)|Esta lista no puede cambiar. Cópiala primero: new ArrayList<>(…)':'This list is read-only. Create it with mutableListOf, or copy it with toMutableList().|Esta lista es de solo lectura. Créala con mutableListOf o cópiala con toMutableList().')
  if(rust&&of.k==='var'){const v=find(of,scope,line);if(!v.mut)throw fault(line,v.own?`This function changes ${of.name}, so it needs &mut self|Esta función cambia ${of.name}, así que necesita &mut self`:`${of.name} cannot change. Declare it with let mut.|${of.name} no puede cambiar. Decláralo con let mut.`)}
 }
 // In Rust a method that moves the cat receives it, like any function.
 const lends=(m,e,line)=>{if(!rust)return;if(!!m.cat!==!!e.cat)throw fault(line,m.cat?`${e.name} uses the cat, so hand it over first: ${e.name}(cat${m.params.length?', …':''})|${e.name} usa el gato, así que pásalo primero: ${e.name}(cat${m.params.length?', …':''})`:`${e.name} does not receive the cat|${e.name} no recibe el gato`);if(e.cat&&some(e.args,n=>n.k==='ask'||n.cat))throw fault(line,'Save the answer in a variable first. Rust does not lend the cat twice at once.|Guarda primero la respuesta en una variable. Rust no presta el gato dos veces a la vez.')}
 // What a shared tool can do. need: in Rust it answers a Result, which unwrap opens.
 const gears={kotlin:{count:{get:'get',set:'set',addAndGet:'add'},mail:{send:'send',receive:'take'}},java:{count:{get:'get',set:'set',addAndGet:'add'},mail:{add:'send',put:'send',take:'take'}},rust:{count:{load:'get',store:'set',fetch_add:'add'},mail:{send:'send',recv:'take'}}}[lang]
 function share(e,type,scope,line,open){
  const {name}=e.of,job=type.startsWith('job:'),alone=()=>{if(e.args.length)throw fault(line,`${e.name} takes nothing between its brackets|${e.name} no lleva nada entre paréntesis`)}
  if(e.of.k!=='var')throw fault(line,'Use the name of the shared value|Usa el nombre del valor compartido')
  if(job){
   const right=rust?'join':java?'get':type==='job:nothing'?'join':'await'
   if(e.name!==right)throw fault(line,`Wait for this task with ${name}.${right}()${rust?'.unwrap()':''}|Espera esta tarea con ${name}.${right}()${rust?'.unwrap()':''}`)
   if(!crew||task)throw fault(line,'In this game only the main program waits for a task, inside the same team.|En este juego solo el programa principal espera a una tarea, dentro del mismo equipo.')
   if(rust&&!open)throw fault(line,'join gives a Result. Open it with .unwrap()|join da un Result. Ábrelo con .unwrap()')
   alone();const v=scope[name];if(v.asked)throw fault(line,`You already waited for ${name}. Keep its answer in a variable.|Ya esperaste a ${name}. Guarda su respuesta en una variable.`);v.asked=true
   become(e,{k:'await',name,type:type.slice(4),line});return e.type
  }
  const op=gears[type]?.[e.name]
  if(!op){const idea=near(e.name,Object.keys(gears[type]||{})),[a,b]=kind(type).split('|');if(rust&&type==='lock'&&e.name==='lock')throw fault(line,'Keep the lock in a guard: let _guard = door.lock().unwrap();|Guarda el candado en un guardián: let _guard = door.lock().unwrap();');throw fault(line,`${e.name}() does not exist here for ${a}.${idea?` Did you mean ${idea}()?`:''}|${e.name}() no existe aquí para ${b}.${idea?` ¿Querías decir ${idea}()?`:''}`)}
  if(rust&&type==='count'){if(e.args.at(-1)?.k!=='seq')throw fault(line,`${e.name} also says the order: Ordering::SeqCst|${e.name} también dice el orden: Ordering::SeqCst`);e.args.pop()}
  if(rust&&type==='mail'){
   if(!open)throw fault(line,`${e.name} gives a Result. Open it with .unwrap()|${e.name} da un Result. Ábrelo con .unwrap()`)
   if((op==='take')!==!!e.of.box)throw fault(line,'The first name of the pair sends and the second receives|El primer nombre de la pareja envía y el segundo recibe')
  }
  if(op==='take'&&task)throw fault(line,'In this game only the main program receives.|En este juego solo el programa principal recibe.')
  if(type==='mail'&&!crew)throw fault(line,'The queue is used inside the team, while the tasks run.|La cola se usa dentro del equipo, mientras las tareas corren.')
  if(['get','take'].includes(op))alone();else if(e.args.length!==1)throw fault(line,`${e.name} needs one value|${e.name} necesita un valor`)
  const arg=e.args[0];if(arg)want('int',arg,scope,line)
  become(e,{k:'share',op,name,...(arg?{arg}:{}),type:['get','take'].includes(op)?'int':'nothing',line});return e.type
 }
 // Who moves each animal: the main program of a team or one of its tasks, never two of them.
 const movesIn=(x,skip)=>{const out=new Map(),go=n=>{if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(go);if(skip&&n.k==='task')return;if(n.k==='call'||n.k==='ask'){if(!out.has(n.who||'cat'))out.set(n.who||'cat',n.line)}else if(n.k==='run'&&cats.has(n.name)&&!out.has('cat'))out.set('cat',n.line);Object.values(n).forEach(go)};go(x);return out}
 const claim=(moves,by,line)=>{for(const [who,at] of moves){if(crew.heroes.has(who)&&crew.heroes.get(who)!==by)throw fault(at||line,`Two tasks would move ${who} at the same time. Give each animal to only one.|Dos tareas moverían a ${who} al mismo tiempo. Dale cada animal a una sola.`);crew.heroes.set(who,by)}}
 function send(e,scope,line,open){
  if(rust&&e.name==='unwrap'&&e.of.k==='send'&&['join','recv','send'].includes(e.of.name)){const inner=e.of,t=send(inner,scope,line,true);if(inner.k==='send')throw fault(line,'There is no Result to open here|Aquí no hay un Result que abrir');become(e,inner);return t}
  if(e.of.k==='me'){if(!me)throw fault(line,'this and self only exist inside a class|this y self solo existen dentro de una clase');const m=me.body.find(m=>m.name===e.name);if(!m)throw fault(line,`${me.name} has no ${e.name}()|${me.name} no tiene ${e.name}()`);lends(m,e,line);if(rust&&m.me==='mut'&&inside.me!=='mut')throw fault(line,`${e.name} changes the object, so this function needs &mut self too|${e.name} cambia el objeto, así que esta función también necesita &mut self`);e.refs=hand(m,e.args,scope,line);return gives(m)}
  const type=typeOf(e.of,scope,line)
  if(['count','lock','mail'].includes(type)||type.startsWith('job:'))return share(e,type,scope,line,open)
  if(type.startsWith('fn:')){
   const name=type.endsWith('bool')?'test':'apply';if(!java||e.name!==name||e.of.k!=='var')throw fault(line,java?`Call it with ${name}(…)|Llámala con ${name}(…)`:`Call it directly: ${e.of.name}(…)|Llámala directamente: ${e.of.name}(…)`)
   become(e,{k:'run',name:e.of.name,args:e.args,line});return hold(e,type,scope,line)
  }
  const c=classes[type]||faces[type];if(!c)return tool(e,type,scope,line)
  const m=methods(c).find(m=>m.name===e.name)
  if(!m){const idea=near(e.name,methods(c).map(m=>m.name));throw fault(line,`${type} has no ${e.name}().${idea?` Did you mean ${idea}()?`:''}|${type} no tiene ${e.name}().${idea?` ¿Querías decir ${idea}()?`:''}`)}
  if(m.hidden&&me!==c)throw fault(line,`${e.name} is private: only ${type} can use it|${e.name} es private: solo ${type} puede usarla`)
  if(rust&&m.me==='mut'&&root(e.of).k==='var'){const o=root(e.of),v=find(o,scope,line);if(!v.mut)throw fault(line,v.own?`This function changes ${o.name}, so it needs &mut self|Esta función cambia ${o.name}, así que necesita &mut self`:v.item?`${e.name} changes ${o.name}. Walk the list with for ${o.name} in &mut …|${e.name} cambia ${o.name}. Recorre la lista con for ${o.name} in &mut …`:`${e.name} changes ${o.name}. Declare it with let mut.|${e.name} cambia ${o.name}. Decláralo con let mut.`)}
  lends(m,e,line)
  e.on=type;e.refs=hand(m,e.args,scope,line);return m.ret===undefined?gives(m):m.ret
 }
 function field(e,scope,line){
  const type=typeOf(e.of,scope,line),c=classes[type]
  if(!c){if(lang==='kotlin'&&e.name==='size'&&['list','set','map'].includes(family(type))){become(e,{k:'do',op:'size',of:e.of,args:[],on:family(type),type:'int',line});return null}throw fault(line,`${kind(type).split('|')[0]} has no ${e.name}|${kind(type).split('|')[1]} no tiene ${e.name}`)}
  const f=c.fields.find(f=>f.name===e.name);if(!f)throw fault(line,`${type} has no ${e.name}|${type} no tiene ${e.name}`)
  if(f.hidden&&me!==c)throw fault(line,`${e.name} is private: ask ${type} through a function|${e.name} es private: pídeselo a ${type} con una función`)
  return f
 }
 // Every road through a function with an answer must reach a return.
 const ends=body=>{const s=body.at(-1);return !!s&&(s.k==='return'||s.k==='if'&&!!s.else&&ends(s.then)&&ends(s.else)||s.k==='while'&&s.c.k==='bool'&&s.c.v&&!some(s.body,n=>n.k==='break'))}
 const mixed=(e,scope,line)=>{ // two numbers, which in Rust and Java may be of different sizes
  const a=typeOf(e.a,scope,line),b=typeOf(e.b,scope,line)
  if(rust&&(a==='size'||b==='size')&&[a,b].every(t=>t==='size'||t==='int')){want('size',e.a,scope,line);want('size',e.b,scope,line);return 'size'}
  if(java&&(a==='long'||b==='long')&&[a,b].every(t=>t==='long'||t==='int'))return 'long'
  want('int',e.a,scope,line);want('int',e.b,scope,line);return 'int'
 }
 function typeOf(e,scope,line=e.line){
  if(e.type)return e.type
  if(e.k==='num')return 'int';if(e.k==='bool')return 'bool';if(e.k==='str')return 'str'
  if(e.k==='var')return find(e,scope,e.line).type
  if(e.k==='ask')return {ask:'bool',num:'int',do:'nothing',list:'list'}[api[e.name][0]]
  if(e.k==='run')return e.type=runs(e,scope,line)
  if(e.k==='not'){want('bool',e.a,scope,line);return 'bool'}
  if(e.k==='format'){for(const a of e.args)print(a,scope,line,true);return 'str'}
  if(e.k==='send'){const t=send(e,scope,line);return e.type=t}
  if(e.k==='field')return field(e,scope,line)?.type||e.type
  if(e.k==='gear'||e.k==='seq')throw fault(line,'Keep it in a variable of its own first|Guárdalo primero en una variable propia')
  if(e.k==='ref')return '&'+typeOf(e.a,scope,line)
  if(e.k==='open'){const t=typeOf(e.a,scope,line);if(t!=='&int')throw fault(line,'There is no loan to open here. Remove the *.|Aquí no hay un préstamo que abrir. Quita el *.');become(e,{...e.a,type:'int'});return 'int'}
  if(e.k==='as'){const t=typeOf(e.a,scope,line);if(!['int','size','long'].includes(t))want('int',e.a,scope,line);return e.to}
  if(e.k==='lam'){
   if(java||!rust&&!e.kinds?.every(Boolean))throw fault(line,java?'Write its type first: Function<Integer, Integer> or Predicate<Integer>|Escribe primero su tipo: Function<Integer, Integer> o Predicate<Integer>':'Write the type of what it receives: { n: Int -> … }|Escribe el tipo de lo que recibe: { n: Int -> … }')
   e.typed=true;return 'fn:int:'+lambda(e,e.params.map(()=>'int'),null,scope)
  }
  if(e.k==='make'){
   if(lang==='kotlin'&&!e.el&&!e.items.length)throw fault(line,'Write what it will keep: mutableListOf<Int>()|Escribe qué va a guardar: mutableListOf<Int>()')
   if(e.el&&e.el!=='int')known(e.el,line)
   if(!e.el){const got=e.items.map(x=>typeOf(x,scope,line)),one=got[0]||'int';e.el=got.every(t=>t===one)?one:classes[one]?.of&&got.every(t=>classes[t]?.of===classes[one].of)?classes[one].of:'int'}
   for(const x of e.items)slot(e.el,x,scope,line)
   if(e.t!=='list'&&e.el!=='int')want('int',e.items[0]||{k:'bool'},scope,line)
   return e.type=e.t!=='list'?e.t:e.el!=='int'?(e.fixed||rust||e.items.length?'list:':'mlist:')+e.el:e.fixed||rust?'list':'mlist'
  }
  if(e.k==='copy'){want('list',e.of,scope,line);return e.type=e.t==='set'?'set':'mlist'}
  if(e.k==='new'){
   const c=classes[e.name];if(!c)throw fault(line,faces[e.name]?`${e.name} is only a promise. Create one of the types that keep it.|${e.name} es solo una promesa. Crea uno de los tipos que la cumplen.`:`There is no type called ${e.name}|No hay un tipo llamado ${e.name}`)
   if(!c.fields.length)e.unit=true
   const gets=c.fields.filter(f=>!f.value||e.given)
   if(e.given){if(e.given.length!==gets.length||gets.some(f=>!e.given.some(g=>g.name===f.name)))throw fault(line,`${e.name} needs all its fields: ${gets.map(f=>f.name).join(', ')}|${e.name} necesita todos sus campos: ${gets.map(f=>f.name).join(', ')}`);e.args=gets.map(f=>e.given.find(g=>g.name===f.name).value);e.whole=true;delete e.given}
   else if(rust&&(e.bare?gets.length:!c.made))throw fault(line,e.bare?`${e.name} needs its data|${e.name} necesita sus datos`:`${e.name} has no function called new|${e.name} no tiene una función llamada new`)
   if(e.args.length!==gets.length)throw fault(line,`${e.name} needs ${gets.length} ${gets.length===1?'value':'values'} and gets ${e.args.length}|${e.name} necesita ${gets.length} ${gets.length===1?'valor':'valores'} y recibe ${e.args.length}`)
   gets.forEach((f,i)=>slot(f.type,e.args[i],scope,line));return e.type=e.name
  }
  if(e.k==='box')throw fault(line,'A box is only needed when several types fit|Una caja solo hace falta cuando caben varios tipos')
  if(e.k==='sure'){const t=e.a.k==='do'?typeOf(e.a.of,scope,line):'';if(t==='map'){want('int',e.a.args[0],scope,line);become(e,{...e.a,on:'map',type:'int'});return 'int'}if(typeOf(e.a,scope,line)!=='opt')throw fault(line,'!! is only for something that may be missing|!! es solo para algo que puede faltar');become(e,{...e.a,type:'int'});return 'int'}
  if(e.k==='or'){
   const a=e.a;if(a.k==='do'&&a.op==='at'&&typeOf(a.of,scope,line)==='map'){want('int',a.args[0],scope,line);want('int',e.b,scope,line);become(e,{k:'do',op:'look',of:a.of,args:[a.args[0],e.b],on:'map',type:'int',line});return 'int'}
   if(typeOf(a,scope,line)!=='opt')throw fault(line,'?: is only for something that may be missing|?: es solo para algo que puede faltar');want('int',e.b,scope,line);become(e,{...a,init:e.b,type:'int'});return 'int'
  }
  if(e.k==='in'){const t=family(typeOf(e.of,scope,line));if(!['list','set','map'].includes(t))want('list',e.of,scope,line);want('int',e.a,scope,line);become(e,{k:'do',op:'has',of:e.of,args:[e.a],on:t,type:'bool',line});return 'bool'}
  if(e.k==='do'){ // written with [ ]
   const t=typeOf(e.of,scope,line);if(!['list','map'].includes(family(t)))want('list',e.of,scope,line)
   e.on=family(t)
   if(e.on==='map'){if(!rust)throw fault(line,'The map may not have it. Say what to use then: ?: 0|El mapa puede no tenerlo. Di qué usar entonces: ?: 0');if(e.args[0].k!=='ref')throw fault(line,'Lend the key with &|Presta la clave con &');e.args=[e.args[0].a];want('int',e.args[0],scope,line)}
   else want(rust?'size':'int',e.args[0],scope,line)
   return e.type=e.on==='map'?'int':item(t)
  }
  if(e.op==='&&'||e.op==='||'){want('bool',e.a,scope,line);want('bool',e.b,scope,line);return 'bool'}
  if(java&&(e.op==='=='||e.op==='!=')){typeOf(e.a,scope,line);typeOf(e.b,scope,line);if([e.a,e.b].every(x=>x.k==='await'||x.op==='take'))throw fault(line,'get() and take() give objects, and == would compare the objects. Keep each one in an int first.|get() y take() dan objetos, y == compararía los objetos. Guarda cada uno en un int primero.')}
  if(e.op==='=='||e.op==='!='){const a=typeOf(e.a,scope,line),b=typeOf(e.b,scope,line);if(['size','long'].includes(a)||['size','long'].includes(b))mixed(e,scope,line);else{if(!['int','bool','str'].includes(a))want('int',e.a,scope,line);want(a,e.b,scope,line)}return 'bool'}
  if(e.op==='+'&&!rust&&typeOf(e.a,scope,line)==='str'){print(e.b,scope,line,true);return 'str'}
  if(e.op==='+'&&java&&typeOf(e.b,scope,line)==='str')return 'str'
  const t=mixed(e,scope,line);return ['<','>','<=','>='].includes(e.op)?'bool':t
 }
 // Only plain values and lists have a fixed way to be printed.
 function print(e,scope,line,old){
  const t=typeOf(e,scope,line)
  if(t==='nothing')want('int',e,scope,line)
  if(/^m?list$/.test(t)){e.list=true;if(rust&&!e.whole)throw fault(line,'A list is printed with {:?}|Una lista se imprime con {:?}')}
  else if(!['int','bool','str','size','long','&int'].includes(t))throw fault(line,'Print one number at a time|Imprime un número a la vez')
 }
 const add=(scope,s,v)=>{if(Object.hasOwn(scope,s.name)&&!rust||java&&scope[s.name])throw fault(s.line,`${s.name} already exists|${s.name} ya existe`);scope[s.name]=v}
 function walk(body,outer,loop){
  const scope=Object.create(outer)
  for(const s of body){
   if((s.k==='call'||s.k==='ask')&&s.who&&inside)throw fault(s.line,'In this game a function only moves cat. Move friend in the main program or in a task.|En este juego una función solo mueve a cat. Mueve a friend en el programa principal o en una tarea.')
   if(s.k==='team'){
    if(inside||crew)throw fault(s.line,crew?'One team at a time: close this one before opening another.|Un equipo a la vez: cierra este antes de abrir otro.':'Open the team in the main program, not inside a function.|Abre el equipo en el programa principal, no dentro de una función.')
    crew={base:scope,name:s.name,heroes:new Map()};delete s.name;claim(movesIn(s.body,true),0,s.line);walk(s.body,scope,false);crew=null
   }
   if(s.k==='task'){
    if(!crew||task)throw fault(s.line,task?'In this game a task does not open more tasks.|En este juego una tarea no abre más tareas.':'A task needs a team around it, which waits until everyone finishes.|Una tarea necesita un equipo alrededor, que espera a que todos terminen.')
    if(s.by&&s.by!==crew.name)throw fault(s.line,`The team is called ${crew.name}|El equipo se llama ${crew.name}`)
    const moves=movesIn([s.body,s.give]);if(loop&&moves.size)throw fault(s.line,'Each lap opens another task, and all of them would move the same animal.|Cada vuelta abre otra tarea, y todas moverían al mismo animal.')
    claim(moves,s,s.line);task={outer:scope,move:s.move,takes:new Set()};let gives_='nothing'
    if(s.give){gives_=typeOf(s.give,scope,s.line);if(!['int','bool','list','mlist'].includes(gives_))want('int',s.give,scope,s.line)}else walk(s.body,scope,false)
    for(const v of task.takes)v.moved=true;task=null;delete s.move;delete s.by
    if(s.name)add(scope,s,{type:'job:'+gives_});else if(s.give)throw fault(s.line,'Nobody will ask for this answer. Give the task a name.|Nadie va a pedir esta respuesta. Ponle un nombre a la tarea.')
    if(s.give)s.type=gives_
   }
   if(s.k==='guard'){
    const v=find({name:s.name},scope,s.line);if(!crew)throw fault(s.line,'A lock is used inside the team, while the tasks run.|Un candado se usa dentro del equipo, mientras las tareas corren.')
    if(v.type!=='lock')throw fault(s.line,`${s.name} is not a lock|${s.name} no es un candado`);if(held.includes(s.name))throw fault(s.line,`This task already holds ${s.name}, so it would wait for itself forever.|Esta tarea ya tiene ${s.name}, así que se esperaría a sí misma para siempre.`)
    held.push(s.name);walk(s.body,scope,false);held.pop()
   }
   if(s.k==='let'&&(s.value.k==='gear'||rust&&s.value.k==='ref'&&s.value.a.k==='gear')){
    const lent=s.value.k==='ref';if(lent)s.value=s.value.a;const {t,value}=s.value;if(!lent&&t==='mail'&&rust)throw fault(s.line,'Share both ends of the queue: = &mpsc::channel::<i32>();|Comparte los dos extremos de la cola: = &mpsc::channel::<i32>();')
    if((t==='mail'&&rust)!==!!s.out)throw fault(s.line,'A queue of Rust has two ends: let (mail, inbox) = …|Una cola de Rust tiene dos extremos: let (mail, inbox) = …')
    if(value)want('int',value,scope,s.line);s.mut=false;s.type=t;add(scope,s,{type:t,mut:false,...(rust&&!lent?{solid:true}:{})});if(!inside)outside[s.name]=true;continue
   }
   if(s.k==='let'&&s.out)throw fault(s.line,'Only a queue is opened as a pair|Solo una cola se abre como pareja')
   if(s.k==='call'&&s.arg)want('int',s.arg,scope,s.line)
   if(s.k==='run')runs(s,scope,s.line)
   if(s.k==='send'){typeOf(s,scope,s.line);if(s.k==='await'){if(s.type!=='nothing'&&lang==='kotlin')throw fault(s.line,'await gives an answer. Keep it in a variable or use it.|await da una respuesta. Guárdala en una variable o úsala.')}else if(s.k==='share'){if(s.op==='get')throw fault(s.line,'This line reads the counter and does not use it.|Esta línea lee el contador y no lo usa.')}else if(!['send','run'].includes(s.k)&&!(s.k==='do'&&changes.includes(s.op)))throw fault(s.line,'This line calculates something and does not use it.|Esta línea calcula algo y no lo usa.')}
   if(s.k==='return'){
    if(!inside)throw fault(s.line,'return only works inside a function|return solo funciona dentro de una función')
    const give=gives(inside)
    if(s.value&&give==='nothing')throw fault(s.line,`${inside.name} returns a value but does not say its type|${inside.name} devuelve un valor pero no dice su tipo`)
    if(!s.value&&give!=='nothing')throw fault(s.line,'This return needs a value|Este return necesita un valor')
    if(s.value&&agg(give)){slot(give,s.value,scope,s.line);if(s.value.k==='var'&&scope[s.value.name])scope[s.value.name].moved=false}else if(s.value)want(give,s.value,scope,s.line)
   }
   if(s.k==='call'&&api[s.name][0]!=='do')throw fault(s.line,api[s.name][0]!=='ask'?`${spell(s.name,lang)}() gives ${api[s.name][0]==='num'?'a number':'a list'}. Save it in a variable or use it in a calculation.|${spell(s.name,lang)}() da ${api[s.name][0]==='num'?'un número':'una lista'}. Guárdalo en una variable o úsalo en un cálculo.`:`${spell(s.name,lang)}() is a question. Use its answer in an if or a while.|${spell(s.name,lang)}() es una pregunta. Usa su respuesta en un if o un while.`)
   if(s.k==='let'){
    const said=s.type;let type
    if(said){known(said,s.line);hint(s.value,said);if(s.value.k==='lam')s.value.typed=true;const got=agg(said)?slot(said,s.value,scope,s.line):want(said,s.value,scope,s.line);type=java&&/^m?list/.test(said)?got:said}
    else type=moved(s.value,typeOf(s.value,scope,s.line),scope,s.line)
    if(type==='nothing')want('int',s.value,scope,s.line)
    if(['flow','ints','lent','opt','maybe'].includes(type)||type[0]==='&')throw fault(s.line,type==='opt'||type==='maybe'?'It may be missing. Say what to use then before saving it.|Puede faltar. Di qué usar entonces antes de guardarlo.':'Finish the chain before saving it: with a list, a sum, a count…|Termina la cadena antes de guardarla: con una lista, una suma, un conteo…')
    s.type=type;add(scope,s,{type,mut:s.mut,...(rust&&s.value.k==='num'&&!said?{loose:true}:{})});if(!inside)outside[s.name]=true
   }
   // In Kotlin, += on a collection adds a value to it.
   if(s.k==='set'&&s.op==='+'&&lang==='kotlin'&&/^(mlist|set)$/.test((scope[s.name]||me?.fields.find(f=>f.name===s.name))?.type)){become(s,{k:'send',of:{k:'var',name:s.name,line:s.line,...(s.self?{self:true}:{})},name:'add',args:[s.value],line:s.line});typeOf(s,scope,s.line);continue}
   if(s.k==='set'){const v=find(s,scope,s.line);if(!v.mut)throw fault(s.line,rust&&v.own?`This function changes ${s.name}, so it needs &mut self|Esta función cambia ${s.name}, así que necesita &mut self`:{kotlin:`${s.name} is a val, so it cannot change. Declare it with var.|${s.name} es un val y no puede cambiar. Decláralo con var.`,java:`${s.name} is final, so it cannot change.|${s.name} es final y no puede cambiar.`,rust:`${s.name} cannot change. Declare it with let mut.|${s.name} no puede cambiar. Decláralo con let mut.`}[lang]);if(agg(v.type)&&!s.op)slot(v.type,s.value,scope,s.line);else want(v.type,s.value,scope,s.line);if(s.op&&!['int','size'].includes(v.type))want('int',{k:'var',name:s.name,line:s.line},scope,s.line)}
   if(s.k==='setf'){const f=field(s,scope,s.line);if(!f)throw fault(s.line,'The size changes by itself|El tamaño cambia solo');if(!rust&&!f.mut)throw fault(s.line,`${s.name} cannot change|${s.name} no puede cambiar`);if(rust&&s.of.k==='var'&&!find(s.of,scope,s.line).mut)throw fault(s.line,`${s.of.name} cannot change. Declare it with let mut.|${s.of.name} no puede cambiar. Decláralo con let mut.`);want(f.type,s.value,scope,s.line);if(s.op&&f.type!=='int')want('int',{k:'bool',line:s.line},scope,s.line)}
   if(s.k==='put'){
    const e=s.at,line=s.line
    if(e.k==='send'){ // *map.entry(key).or_insert(0) += 1
     const n=e.of;if(e.name!=='or_insert'||n.k!=='send'||n.name!=='entry'||typeOf(n.of,scope,line)!=='map')throw fault(line,'I don’t understand what changes here|No entiendo qué cambia aquí')
     want('int',n.args[0],scope,line);want('int',e.args[0],scope,line);want('int',s.value,scope,line);alter(n.of,'map',scope,line)
     const now={k:'do',op:'look',of:structuredClone(n.of),args:[structuredClone(n.args[0]),e.args[0]],on:'map',type:'int',line}
     become(s,{k:'do',op:'put',of:n.of,args:[n.args[0],s.op?{k:'bin',op:s.op,a:now,b:s.value}:s.value],on:'map',type:'nothing',line})
    }else{
     const t=typeOf(e.of,scope,line);if(!['list','map'].includes(family(t))||item(t)!=='int')want('mlist',e.of,scope,line)
     if(rust&&t==='map')throw fault(line,'A map of Rust changes with insert(key, value)|Un mapa de Rust cambia con insert(clave, valor)')
     if(t!=='map'||s.op)typeOf(e,scope,line);else want('int',e.args[0],scope,line)
     want('int',s.value,scope,line);alter(e.of,t,scope,line)
     become(s,{k:'do',op:'put',of:e.of,args:[e.args[0],s.op?{k:'bin',op:s.op,a:structuredClone(e),b:s.value}:s.value],on:family(t),type:'nothing',line})
    }
   }
   if(s.k==='print')print(s.value,scope,s.line)
   if(s.k==='if'){want('bool',s.c,scope,s.line);walk(s.then,scope,loop);if(s.else)walk(s.else,scope,loop)}
   if(s.k==='while'){want('bool',s.c,scope,s.line);walk(s.body,scope,true)}
   if(s.k==='repeat'){want('int',s.n,scope,s.line);walk(s.body,scope,true)}
   if(s.k==='each'){
    let far=false,sway=false;if(s.of.k==='ref'){sway=!!s.of.mut;s.of=s.of.a;far=true}
    const t=typeOf(s.of,scope,s.line),lent=!s.of.own&&s.of.k==='var'&&scope[s.of.name]?.lent,el=item(t)
    if(['set','map'].includes(t))throw fault(s.line,'A set or a map has no fixed order, so this game does not walk through it.|Un conjunto o un mapa no tiene un orden fijo, así que este juego no lo recorre.')
    if(!(/^m?list/.test(t)||rust&&['flow','lent'].includes(t)))want('list',s.of,scope,s.line)
    if(rust){
     const loan=far||lent||t==='lent';if(far&&lent)throw fault(s.line,`${s.of.name} is already a loan. Remove the & before it.|${s.of.name} ya es un préstamo. Quita el & que tiene antes.`)
     if(el==='int'&&s.amps!==(loan?1:0))throw fault(s.line,loan?`Each number arrives as a loan. Write for &${s.name} in …|Cada número llega prestado. Escribe for &${s.name} in …`:`This hands the list over. Write for &${s.name} in &…|Esto entrega la lista. Escribe for &${s.name} in &…`)
     if(el!=='int'&&s.amps)throw fault(s.line,`Remove the & before ${s.name}|Quita el & antes de ${s.name}`)
     if(!loan&&t==='list')moved(s.of,t,scope,s.line)
    }
    if(sway&&(s.of.k!=='var'||!find(s.of,scope,s.line).mut||el==='int'))throw fault(s.line,el==='int'?'To change numbers of a list, use their positions.|Para cambiar números de una lista, usa sus posiciones.':s.of.own?`This function changes ${s.of.name}, so it needs &mut self|Esta función cambia ${s.of.name}, así que necesita &mut self`:`${s.of.name||'It'} cannot change. Declare it with let mut.|${s.of.name||'Eso'} no puede cambiar. Decláralo con let mut.`)
    if(s.of.k==='flow')s.of=s.of.of
    delete s.amps;if(lent)s.lent=true
    if(java&&scope[s.name])throw fault(s.line,`${s.name} already exists|${s.name} ya existe`)
    const inner=Object.create(scope);inner[s.name]={type:el,mut:java||sway,...(el!=='int'?{lent:true,item:true,dyn:!!faces[el]}:{})};walk(s.body,inner,true)
   }
   if(s.k==='range'){
    const a=typeOf(s.from,scope,s.line),b=typeOf(s.to,scope,s.line),t=rust&&(a==='size'||b==='size')?'size':'int'
    want(t,s.from,scope,s.line);want(t,s.to,scope,s.line);const inner=Object.create(scope);inner[s.name]={type:t,mut:false};walk(s.body,inner,true)
   }
   if(s.k==='for'){const inner=Object.create(scope);if(scope[s.init.name])throw fault(s.line,`${s.init.name} already exists|${s.init.name} ya existe`);walk([s.init],scope,true);inner[s.init.name]={type:typeOf(s.init.value,scope,s.line),mut:s.init.mut};want('bool',s.c,inner,s.line);walk([s.step],inner,true);walk(s.body,inner,true)}
   if((s.k==='break'||s.k==='continue')&&!loop)throw fault(s.line,`${s.k} only works inside a loop|${s.k} solo funciona dentro de un ciclo`)
  }
 }
 // Java writes the same type for a list that changes and for one that is only read. Reading is enough unless the function changes it.
 if(java)for(const f of [...Object.values(fns),...Object.values(classes).flatMap(c=>c.body)]){if(/^mlist/.test(f.ret))f.ret=f.ret.slice(1);for(const p of f.params)if(/^mlist/.test(p.type)&&!some(f.body,n=>['send','put'].includes(n.k)&&(n.of||n.at.of)?.name===p.name&&!tools.java.flow[n.name]&&!['stream','get','size','isEmpty','contains','getFirst','getLast'].includes(n.name)))p.type=p.type.slice(1)}
 // ---- classes first: the rest of the program needs their shape
 for(const c of [...Object.values(classes),...Object.values(faces)])for(const m of methods(c)){if(m.k==='fn')home.set(m,c);for(const p of m.params)known(p.type,c.line);if(m.ret)known(m.ret,c.line)}
 for(const c of Object.values(classes)){
  for(const f of c.fields){known(f.type||'int',c.line);if(f.value){if(f.type){const got=slot(f.type,f.value,Object.create(null),c.line);if(java&&/^mlist:/.test(f.type))f.type=got}else f.type=typeOf(f.value,Object.create(null),c.line)}}
  if(c.of&&!faces[c.of])throw fault(c.line,`There is no ${rust?'trait':'interface'} called ${c.of}|No hay ${rust?'un trait llamado':'una interfaz llamada'} ${c.of}`)
  const face=faces[c.of]
  for(const g of face?.sigs||[]){
   const m=c.body.find(m=>m.name===g.name);if(!m)throw fault(c.line,`${c.name} promises ${c.of}, but ${g.name}() is missing|${c.name} promete ${c.of}, pero falta ${g.name}()`)
   if(gives(m)!==g.ret||m.params.map(p=>p.type).join()!==g.params.map(p=>p.type).join())throw fault(m.line,`${g.name}() must be the same as in ${c.of}|${g.name}() debe ser igual que en ${c.of}`)
   if(rust&&!!m.cat!==!!g.cat)throw fault(m.line,`${g.name}() must receive the cat as in ${c.of}|${g.name}() debe recibir el gato como en ${c.of}`)
   if(!m.over)throw fault(m.line,{kotlin:`${g.name} fulfils ${c.of}. Write override before fun.|${g.name} cumple ${c.of}. Escribe override antes de fun.`,java:`${g.name} fulfils ${c.of}. It must be public.|${g.name} cumple ${c.of}. Debe ser public.`,rust:`${g.name} goes inside impl ${c.of} for ${c.name}|${g.name} va dentro de impl ${c.of} for ${c.name}`}[lang])
   if(rust&&m.me!==g.me)throw fault(m.line,`${g.name}() must take self as in ${c.of}|${g.name}() debe recibir self como en ${c.of}`)
  }
  if(!java)for(const m of c.body)if(m.over&&!face?.sigs.some(g=>g.name===m.name))throw fault(m.line,`${m.name} is not part of ${c.of||'any interface'}|${m.name} no es parte de ${c.of||'ninguna interfaz'}`)
 }
 for(const f of Object.values(fns)){for(const p of f.params)known(p.type,f.line);if(f.ret)known(f.ret,f.line)}
 walk(tree,Object.create(null),false)
 for(const f of [...Object.values(fns),...home.keys()]){
  if(rust&&!f.cat&&some(f.body,n=>n.k==='call'||n.k==='ask'||n.cat))throw fault(f.line,`${f.name} uses the cat, so it must receive it: fn ${f.name}(${home.has(f)?'&self, ':''}cat: &mut Cat)|${f.name} usa el gato, así que debe recibirlo: fn ${f.name}(${home.has(f)?'&self, ':''}cat: &mut Cat)`)
  at_(f,()=>walk(f.body,room(f),false))
  if(gives(f)!=='nothing'&&!ends(f.body))throw fault(f.line,`${f.name} can finish without returning a value|${f.name} puede terminar sin devolver un valor`)
 }
}
