// Kotlin, Java and Rust for the adventure: the part of each language that the levels teach.
// Learner code is parsed into a tree and walked. It never becomes JavaScript, so it can only reach the game.
import {changes,check,every,movers,root,shifts,some} from './quest-types.js'
export const languages={kotlin:'Kotlin',java:'Java',rust:'Rust'}
// name: [kind, English, Spanish]. Kinds: do acts, ask answers true or false, num answers a number, list answers a list of numbers. say is the only one that takes a value.
// Rust writes the same names with underscores.
export const api={
 moveForward:['do','walk one square ahead','caminar una casilla'],turnLeft:['do','turn left on the spot','girar a la izquierda'],turnRight:['do','turn right on the spot','girar a la derecha'],
 jump:['do','jump over a puddle','saltar un charco'],eat:['do','eat the food on this square','comer lo que hay en esta casilla'],drink:['do','drink at the fountain','beber en la fuente'],
 pickUp:['do','pick up the key or parcel here','recoger la llave o el paquete'],drop:['do','leave the parcel at the house','dejar el paquete en la casa'],openDoor:['do','open the door ahead with the key','abrir con la llave la puerta de enfrente'],
 pull:['do','pull the lever on this square','mover la palanca de esta casilla'],rest:['do','rest for one moment','descansar un momento'],
 isPathClear:['ask','the square ahead is free','la casilla de enfrente está libre'],isPathClearLeft:['ask','the square to the left is free','la casilla de la izquierda está libre'],isPathClearRight:['ask','the square to the right is free','la casilla de la derecha está libre'],
 isPuddleAhead:['ask','there is a puddle ahead','hay un charco enfrente'],isDoorAhead:['ask','there is a closed door ahead','hay una puerta cerrada enfrente'],isOnFood:['ask','there is food on this square','hay comida en esta casilla'],
 isOnKey:['ask','there is a key on this square','hay una llave en esta casilla'],hasKey:['ask','the key is in the bag','la llave está en la bolsa'],hasReachedWater:['ask','the fountain is here','la fuente está aquí'],
 readSign:['num','the number on this sign','el número de este letrero'],say:['do','tell the guard a number','decirle un número al guardia','int'],
 readList:['list','the numbers on this board','los números de este tablero'],
 isOnSign:['ask','there is a sign on this square','hay un letrero en esta casilla'],isAtGuard:['ask','the guard is here','el guardia está aquí'],
 isRaining:['ask','it is raining','está lloviendo'],isNight:['ask','it is night','es de noche'],isLanternLit:['ask','the lantern is lit','el farol está encendido']
}
const snake=s=>s.replace(/[A-Z]/g,c=>'_'+c.toLowerCase()),spell=(name,lang)=>lang==='rust'?snake(name):name
export const nameIn=spell
export const fault=(line,text)=>Object.assign(Error(text),{line,text})
// The tools that several tasks can share: what each language calls them.
const gears={__proto__:null,AtomicInteger:'count',AtomicI32:'count',Mutex:'lock',Object:'lock',Channel:'mail',LinkedBlockingQueue:'mail'}
const inbox=s=>s.out||(s.name==='mail'?'inbox':s.name+'_in')
const words={kotlin:'val var if else while for in until repeat true false break continue fun return downTo class interface override private this',java:'int boolean String final if else while for true false break continue void static public class return interface implements private new this try synchronized',rust:'let mut if else while for in loop true false break continue fn return struct impl trait dyn self Self as move use'}

export function tokens(code,lang){
 const out=[],keys=new Set(words[lang].split(' '))
 const re=/(\n)|([ \t\r]+)|(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*")|(\d+)|([A-Za-z_]\w*!?)|(\.\.=|\.\.<|\.\.|&&|\|\||==|!=|<=|>=|\+\+|--|->|::|\?:|&|\||\+=|-=|\*=|[-+*\/%<>=!(){}[\];:,.])|([\s\S])/g
 let line=1
 for(const m of code.matchAll(re)){
  let [t]=m,k=m[1]?'nl':m[2]?'space':m[3]?'note':m[4]?'str':m[5]?'num':m[6]?'id':m[7]?'op':'bad'
  if('&|'.includes(t)&&lang!=='rust'||t==='?:'&&lang!=='kotlin')k='bad'
  // "!" belongs to println!, never to a name such as x!=y.
  if(k==='id'&&t.endsWith('!')&&t!=='println!'&&!(t==='vec!'&&lang==='rust')){out.push({k:keys.has(t.slice(0,-1))?'key':'id',t:t.slice(0,-1),line});k='op';t='!'}
  out.push({k:k==='id'&&keys.has(t)?'key':k,t,line});line+=t.split('\n').length-1
 }
 for(let i=0;i<out.length-1;i++)if(out[i].t==='!'&&out[i].k==='op'&&out[i+1].t==='='){out[i].t='!=';out.splice(i+1,1)}
 return out
}
export const near=(word,list)=>{
 const far=(a,b)=>{let row=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next}return row[b.length]}
 return list.map(x=>[far(word.toLowerCase().replaceAll('_',''),x.toLowerCase().replaceAll('_','')),x]).sort((a,b)=>a[0]-b[0]).find(x=>x[0]<=4)?.[1]
}

export function parse(code,lang){
 if(code.length>8000)throw fault(1,'This program is longer than 8,000 characters. Shorten it.|Este programa pasa de 8.000 caracteres. Acórtalo.')
 let list=tokens(code,lang).filter(t=>t.k!=='space'&&t.k!=='note');const bad=list.find(t=>t.k==='bad')
 if(bad)throw fault(bad.line,`I don’t know the character ${bad.t}|No conozco el carácter ${bad.t}`)
 let i=0,depth=0
 // friend is the second animal, unless the learner uses that name for something else.
 const pal=!/\b(?:val|var|let|mut|int|boolean|String|for|in|[A-Z]\w*>?)\s+\(?&?friend\b|\bfriend\s*:/.test(code),hero=(t,n=1)=>t==='cat'||pal&&t==='friend'&&ahead(n)==='.',boxes=Object.create(null)
 const last=()=>list.filter(t=>t.k!=='nl').at(-1)?.line||1
 const skip=()=>{while(list[i]?.k==='nl')i++}
 // Looking ahead never moves past a line break: in Kotlin that break ends the instruction.
 const peek=()=>{let j=i;while(list[j]?.k==='nl')j++;return list[j]||{k:'end',t:'',line:last()}}
 const at=t=>peek().t===t&&peek().k!=='str'
 const next=()=>{skip();const t=peek();i++;return t}
 const eat=t=>at(t)&&(next(),true)
 const need=(t,why)=>{const x=peek();if(at(t))return next();const prev=list.slice(0,i).filter(q=>q.k!=='nl').at(-1);throw fault(t===';'||t==='}'||t===')'?prev?.line??x.line:x.line,why||`I expected ${t} ${x.t?'before '+x.t:'at the end'}|Esperaba ${t} ${x.t?'antes de '+x.t:'al final'}`)}
 // Kotlin ends a statement at the line break. Java and Rust need the semicolon.
 const stop=line=>{
  if(lang==='kotlin'){const t=list[i];if(!t||t.k==='nl'||t.t==='}')return;if(t.t===';')return void i++;throw fault(t.line,`Write one instruction per line. ${t.t} should start on a new line.|Escribe una instrucción por línea. ${t.t} debe empezar en otra línea.`)}
  if(at(';'))return void next()
  if(lang==='rust'&&at('}'))return
  throw fault(line,`A semicolon is missing at the end of this line.|Falta un punto y coma al final de esta línea.`)
 }
 // In Rust the last expression of a function, without a semicolon, is its answer.
 const answer=()=>{const save=i,line=peek().line;try{const value=expr();if(at('}'))return {k:'return',value,line,tail:true}}catch(e){if(!e.text)throw e}i=save;return null}
 const block=tail=>{
  if(++depth>30)throw fault(peek().line,'Too many blocks inside each other.|Demasiados bloques unos dentro de otros.')
  const open=need('{',`A block starts with {|Un bloque empieza con {`),body=[]
  while(!at('}')){if(peek().k==='end')throw fault(open.line,'This { was never closed with }|Este { nunca se cerró con }');const s=tail&&answer()||statement(tail);if(tail&&!at('}')&&/"tail":true/.test(JSON.stringify(s)))throw fault(s.line,'Only the last line of a function can be its answer without return.|Solo la última línea de una función puede ser su respuesta sin return.');body.push(s)}
  next();depth--;return body
 }
 const body=tail=>lang==='rust'||at('{')?block(tail):[statement()]
 const test=()=>{if(lang==='rust'){head++;const c=expr();head--;return c}need('(','The condition goes inside ( )|La condición va entre ( )');const c=expr();need(')');return c}
 const ident=()=>{const t=next();if(t.k!=='id')throw fault(t.line,`I expected a name and found ${t.t||'the end'}|Esperaba un nombre y encontré ${t.t||'el final'}`);return t.t}
 const jvmType=()=>['int','boolean','String'].includes(peek().t)
 // The token n places further on, without moving.
 const ahead=n=>{for(let j=i;list[j];j++)if(list[j].k!=='nl'&&!n--)return list[j].t;return ''}
 const tries=f=>{const save=i;try{return f()}catch(e){if(!e.text)throw e;return null}finally{i=save}}
 const typeAhead=then=>lang==='java'&&(jvmType()||/^[A-Z]/.test(peek().t)&&peek().k==='id')&&tries(()=>{typeName();ident();return at(then)})
 const values=before=>{const out=[];need('(');before?.();while(!at(')')){out.push(expr());if(!eat(','))break}need(')');return out}
 function simple(){ // an assignment or a call, without its ending
  const t=peek()
  if(hero(t.t)||t.t==='println'||t.t==='println!'||t.t==='System')return call()
  if(t.k==='op'&&(t.t==='++'||t.t==='--')){next();return {k:'set',name:ident(),op:t.t[0],value:{k:'num',v:1},line:t.line}}
  if(['this','self','*'].includes(t.t)||t.k==='id'&&!['=','+=','-=','*=','++','--','('].includes(ahead(1)))return reach(t)
  if(/^[A-Z]/.test(t.t))throw fault(t.line,`Keep the new ${t.t} in a variable, or it is lost.|Guarda el nuevo ${t.t} en una variable, o se pierde.`)
  const name=ident(),op=next()
  if(op.t==='++'||op.t==='--'){if(lang==='rust')throw fault(op.line,`Rust has no ${op.t}. Write ${name} ${op.t[0]}= 1|Rust no tiene ${op.t}. Escribe ${name} ${op.t[0]}= 1`);return {k:'set',name,op:op.t[0],value:{k:'num',v:1},line:t.line}}
  if(['=','+=','-=','*='].includes(op.t))return {k:'set',name,op:op.t==='='?'':op.t[0],value:expr(),line:t.line}
  if(op.t==='(')return use(name,t.line)
  throw fault(t.line,`I don’t understand ${name} here|No entiendo ${name} aquí`)
 }
 // Something inside a collection or an object: list.add(3), list[0] = 3, purse.coins += 1.
 function reach(t){
  const e=unary(),op=peek().t,line=t.line
  if(['=','+=','-=','*=','++','--'].includes(op)&&['var','field','do'].includes(e.k)||e.k==='open'&&['=','+=','-=','*='].includes(op)){
   next();const step=op==='++'||op==='--';if(step&&lang==='rust')throw fault(line,`Rust has no ${op}. Write ${op[0]}= 1|Rust no tiene ${op}. Escribe ${op[0]}= 1`)
   const o=op==='='?'':op[0],value=step?{k:'num',v:1}:expr()
   if(e.k==='var')return {k:'set',name:e.name,op:o,value,line,self:true}
   if(e.k==='field')return {k:'setf',of:e.of,name:e.name,op:o,value,line}
   return {k:'put',at:e.k==='open'?e.a:e,op:o,value,line}
  }
  if(e.k==='send'||e.k==='run')return {...e,line}
  throw fault(line,e.k==='var'?`I don’t understand ${e.name} here|No entiendo ${e.name} aquí`:'This line calculates something and does not use it.|Esta línea calcula algo y no lo usa.')
 }
 // Rust writes the cat first in the brackets of whatever moves it.
 const lead=()=>{if(lang!=='rust'||!at('cat')||ahead(1)==='.')return false;next();if(!at(')'))need(',');return true}
 // The values between the brackets of a call. Rust also hands over the cat, first.
 function use(name,line){
  const args=[],cat=lead()
  while(!at(')')){args.push(expr());if(!eat(','))break}
  need(')');if(lang==='kotlin'&&at('{')&&list[i].k!=='nl')args.push(lambda())
  return {k:'run',name,args,line,...(cat?{cat}:{})}
 }
 const spelled=n=>Object.keys(api).find(a=>spell(a,lang)===n)
 function call(){
  const t=next()
  if(t.t==='System'){for(const x of ['.','out','.','println'])need(x)}
  if(t.t!=='cat'&&t.t!=='friend'){
   need('(');let value={k:'str',v:''}
   if(lang==='rust'){
    const f=next();if(f.k!=='str')throw fault(f.line,'println! starts with a text: println!("{}", x)|println! empieza con un texto: println!("{}", x)')
    const args=[];while(eat(','))args.push(expr());
    // {} takes the next value and {name} takes a variable. Both become the same mark.
    const all=[];let n=0;const text=unquote(f.t).replace(/\{(\w*)(:\?)?\}/g,(_,v,whole)=>{const a=v?{k:'var',name:v,line:t.line}:args[n++];if(whole&&a)a.whole=true;all.push(a);return '\0'})
    if(n!==args.length)throw fault(t.line,`The text has ${n} {} for ${args.length} values|El texto tiene ${n} {} para ${args.length} valores`)
    value=text==='\0'?all[0]:{k:'format',text,args:all,line:t.line}
   }else if(!at(')'))value=expr()
   need(')');return {k:'print',value,line:t.line}
  }
  return {...member(t),k:'call'}
 }
 function member(t){
  need('.');const n=next(),name=spelled(n.t),who=t.t==='friend'?{who:'friend'}:{}
  if(!name){const idea=near(n.t,Object.keys(api).map(a=>spell(a,lang)));throw fault(n.line,`cat has no ${n.t}().${idea?` Did you mean ${idea}()?`:''}|cat no tiene ${n.t}().${idea?` ¿Querías decir ${idea}()?`:''}`)}
  need('(',`Add () to do it: cat.${n.t}()|Agrega () para hacerlo: cat.${n.t}()`);
  if(api[name][3]){if(at(')'))throw fault(n.line,`${n.t}() needs a value: cat.${n.t}(3)|${n.t}() necesita un valor: cat.${n.t}(3)`);const arg=expr();need(')');return {name,arg,line:t.line,...who}}
  if(!at(')'))throw fault(n.line,`${n.t}() takes nothing inside the brackets. Repeat it with a loop.|${n.t}() no lleva nada entre paréntesis. Repítela con un ciclo.`);need(')')
  return {name,line:t.line,...who}
 }
 const of_=(...names)=>{need('<');names.forEach((n,k)=>{if(k)need(',');const t=next();if(![n].flat().includes(t.t))throw fault(t.line,`In this game collections keep whole numbers: ${[n].flat()[0]}|En este juego las colecciones guardan números enteros: ${[n].flat()[0]}`)});need('>')}
 // Every type of the game, written as each language writes it. lent remembers the & of Rust.
 let lent=false
 function typeName(){
  lent=false
  const t=peek(),one={kotlin:'Int',java:'Integer',rust:['i32','_']}[lang]
  if(lang==='rust'){
   if(ahead(0)==='&'&&ahead(1)==='mut')throw fault(t.line,'This game lends values to read them. To change something, use &mut self inside its own type.|Este juego presta los valores para leerlos. Para cambiar algo, usa &mut self dentro de su propio tipo.')
   if(at('&')&&ahead(1)!=='str'){next();let type;if(eat('[')){if(eat('Box')){need('<');need('dyn');type='list:'+ident();need('>')}else if(/^[A-Z]/.test(peek().t))type='list:'+ident();else{if(next().t!=='i32')throw fault(t.line,'Write &[i32]|Escribe &[i32]');type='list'}need(']')}else type=typeName();lent=true;return type}
   if(eat('dyn'))return ident()
   if(at('impl')||at('fn')){if(next().t==='impl'&&next().t!=='Fn')throw fault(t.line,'Write impl Fn(i32) -> i32|Escribe impl Fn(i32) -> i32');need('(');const from=simpleType();need(')');need('->');return 'fn:'+from+':'+simpleType()}
   if(eat('Vec')){need('<');if(['i32','_'].includes(peek().t)){next();need('>');return 'list'}let type;if(eat('Box')){need('<');need('dyn');type=ident();need('>')}else type=ident();need('>');return 'list:'+type}
   if(eat('Box')){need('<');need('dyn');const type=ident();need('>');return type}
   if(eat('HashSet')){of_(one);return 'set'}
   if(eat('HashMap')){of_(one,one);return 'map'}
   if(eat('usize'))return 'size'
  }else{
   if(lang==='kotlin'&&eat('(')){const from=simpleType();need(')');need('->');return 'fn:'+from+':'+simpleType()}
   for(const [n,type] of Object.entries(lang==='kotlin'?{List:'list',MutableList:'mlist',Set:'set',MutableSet:'set',Map:'map',MutableMap:'map'}:{List:'mlist',Set:'set',Map:'map',Predicate:'p',Function:'f',UnaryOperator:'u'}))if(at(n)){
    next();if(type==='map'){of_(one,one);return type}
    if(type==='p'||type==='u'){of_(one);return type==='p'?'fn:int:bool':'fn:int:int'}
    if(type==='f'){need('<');const from=simpleType();need(',');const to=simpleType();need('>');return 'fn:'+from+':'+to}
    if(type.endsWith('list')&&ahead(1)!==one&&/^[A-Z]/.test(ahead(1))&&!types[ahead(1)]){need('<');const el=ident();need('>');return type+':'+el}
    of_(one);return type
   }
   if(lang==='java'&&eat('Integer'))return 'int'
  }
  if(t.k==='id'&&/^[A-Z]/.test(t.t)&&!types[t.t]){next();return t.t}
  return simpleType()
 }
 const simpleType=()=>{const t=next(),name=t.t==='&'?next().t:t.t,type=lang==='java'&&name==='Integer'?'int':lang==='java'&&name==='Boolean'?'bool':types[name];if(!type)throw fault(t.line,`I don’t know the type ${name}. Use ${{kotlin:'Int, Boolean or String|No conozco el tipo '+name+'. Usa Int, Boolean o String',java:'int, boolean or String|No conozco el tipo '+name+'. Usa int, boolean o String',rust:'i32 or bool|No conozco el tipo '+name+'. Usa i32 o bool'}[lang]}`);return type}
 // home: the function lives in a class. bare: an interface only names it.
 function method(home,bare){
  const line=peek().line,mods=[];let ret,cat=false,me='';const params=[]
  while(['public','static','private','override'].includes(peek().t))mods.push(next().t)
  if(lang==='java')ret=eat('void')?'nothing':typeName();else next()
  const name=ident();need('(')
  while(!at(')')){
   if(lang==='rust'&&(at('self')||at('&')&&(ahead(1)==='self'||ahead(1)==='mut'))){
    if(!home||params.length||me)throw fault(line,'self goes first, and only inside impl|self va primero, y solo dentro de impl')
    me=eat('&')?eat('mut')?'mut':'ref':'';if(!me)throw fault(line,'Write &self, or &mut self to change something|Escribe &self, o &mut self para cambiar algo');need('self')
   }
   else if(lang==='java'){const type=typeName();params.push({name:ident(),type})}
   else{const p=ident();need(':',`Write the type of ${p}|Escribe el tipo de ${p}`);if(lang==='rust'&&p==='cat'){need('&');need('mut');if(next().t!=='Cat')throw fault(line,'The cat travels as cat: &mut Cat|El gato viaja como cat: &mut Cat');cat=true}else{const type=typeName();params.push({name:p,type,...(lent?{lent}:{})})}}
   if(!eat(','))break
  }
  need(')')
  if(new Set(params.map(p=>p.name)).size<params.length)throw fault(line,'Two parameters have the same name|Dos parámetros tienen el mismo nombre')
  const extra={...(me?{me}:{}),...(home&&mods.includes('private')?{hidden:true}:{}),...(home&&mods.some(m=>m==='override'||m==='public')?{over:true}:{})}
  if(lang==='kotlin'){
   if(eat(':'))ret=typeName()
   if(!bare&&eat('=')){const value=expr();stop(line);return {k:'fn',name,params,ret,line,...extra,body:[{k:'return',value,line}]}}
  }
  if(lang==='rust'&&eat('->'))ret=typeName()
  ret??='nothing'
  if(home&&lang==='rust'&&!me)throw fault(line,`${name} works on its own object, so it starts with &self|${name} trabaja con su propio objeto, así que empieza con &self`)
  if(bare){stop(line);return {name,params,ret,...(me?{me}:{}),...(cat?{cat}:{})}}
  return {k:'fn',name,params,ret,line,...extra,...(cat?{cat}:{}),body:block(lang==='rust'&&ret!=='nothing')}
 }
 const isMethod=()=>lang!=='java'?at(lang==='rust'?'fn':'fun'):['public','static','void'].includes(peek().t)||typeAhead('(')
 // ---- classes, structs and interfaces. All of them become {name, of, fields, body}: the fields without a value come from outside, in order.
 const isClass=()=>{let n=0;while(['public','static','private','final'].includes(ahead(n)))n++;return (lang==='rust'?['struct','impl','trait']:['class','interface']).includes(ahead(n))}
 const upper=()=>{const t=peek(),n=ident();if(!/^[A-Z]/.test(n))throw fault(t.line,`The name of a type starts with a capital letter: ${n[0].toUpperCase()+n.slice(1)}|El nombre de un tipo empieza con mayúscula: ${n[0].toUpperCase()+n.slice(1)}`);return n}
 const members=each=>{const open=need('{');while(!at('}')){if(peek().k==='end')throw fault(open.line,'This { was never closed with }|Este { nunca se cerró con }');each()}next()}
 function klass(){
  while(['public','static','private','final'].includes(peek().t))next()
  const t=next(),line=t.line
  if(t.t==='interface'||t.t==='trait'){const name=upper(),sigs=[];members(()=>sigs.push(method(true,true)));return {k:'face',name,sigs,line}}
  if(lang==='rust')return t.t==='struct'?struct(line):impl(line)
  const name=upper(),fields=[],body=[];let of=null
  if(lang==='kotlin'){
   if(eat('('))while(!eat(')')){const hidden=eat('private'),v=next();if(v.t!=='val'&&v.t!=='var')throw fault(v.line,'Write val or var, so the object keeps the value|Escribe val o var, para que el objeto guarde el valor');const n=ident();need(':');fields.push({name:n,type:typeName(),mut:v.t==='var',hidden});if(!eat(',')&&!at(')'))need(')')}
   if(eat(':')){of=upper();if(eat('('))throw fault(line,'An interface has no brackets here|Una interfaz no lleva paréntesis aquí')}
   if(at('{')&&list[i].k!=='nl')members(()=>{
    if(['val','var'].includes(ahead(at('private')?1:0))){const hidden=eat('private'),s=declare();stop(s.line);fields.push({name:s.name,type:s.type,mut:s.mut,hidden,value:s.value})}
    else if(ahead(0)==='fun'||ahead(1)==='fun')body.push(method(true));else throw fault(peek().line,'Inside a class there are only values and functions|Dentro de una clase solo hay valores y funciones')
   })
   return {k:'class',name,of,fields,body,line}
  }
  if(eat('implements'))of=upper()
  let made=null
  members(()=>{
   const at_=peek().line
   if(ahead(0)===name&&ahead(1)==='('||ahead(0)==='public'&&ahead(1)===name){eat('public');next();const params=[];need('(');while(!at(')')){const type=typeName();params.push({name:ident(),type});if(!eat(','))break}need(')');if(made)throw fault(at_,'One constructor is enough here|Aquí basta con un constructor');made={params,body:block(),line:at_};return}
   let n=0;while(['private','public','static','final'].includes(ahead(n)))n++
   const save=i;let field=false;try{for(let q=0;q<n;q++)next();if(at('void'))field=false;else{typeName();ident();field=at('=')||at(';')}}catch(e){if(!e.text)throw e}i=save
   if(!field)return void body.push(method(true))
   const hidden=eat('private'),mut=!eat('final'),type=typeName(),f={name:ident(),type,mut,hidden};if(eat('='))f.value=expr();stop(at_);fields.push(f)
  })
  return {k:'class',name,of,fields:built(name,fields,made,line),body,line}
 }
 // The constructor only hands values over: each field takes one parameter or a fixed value.
 function built(name,fields,made,line){
  const order=[],zero={int:{k:'num',v:0},bool:{k:'bool',v:false}}
  for(const s of made?.body||[]){
   const f=s.k==='set'&&!s.op&&fields.find(f=>f.name===s.name);if(!f||f.value||order.some(o=>o.f===f))throw fault(s.line,'In this game a constructor only fills each field once: this.coins = coins;|En este juego un constructor solo llena cada campo una vez: this.coins = coins;')
   const p=s.value.k==='var'&&!s.value.self?made.params.findIndex(p=>p.name===s.value.name):-1;if(p<0)f.value=s.value;else{if(made.params[p].type!==f.type)throw fault(s.line,`${f.name} and ${made.params[p].name} have different types|${f.name} y ${made.params[p].name} tienen tipos distintos`);order.push({f,p})}
  }
  if(made&&new Set(order.map(o=>o.p)).size<made.params.length)throw fault(made.line,'Each parameter of the constructor fills one field|Cada parámetro del constructor llena un campo')
  const rest=fields.filter(f=>!order.some(o=>o.f===f));for(const f of rest)if(!f.value){if(!f.mut||!zero[f.type])throw fault(line,`${f.name} never gets a value|${f.name} nunca recibe un valor`);f.value=zero[f.type]}
  return [...order.sort((a,b)=>a.p-b.p).map(o=>o.f),...rest]
 }
 function struct(line){const name=upper(),fields=[];if(!eat(';'))members(()=>{const n=ident();need(':');fields.push({name:n,type:typeName(),mut:true,hidden:false});if(!at('}'))need(',')});return {k:'class',name,of:null,fields,body:[],line}}
 function impl(line){
  let name=upper(),of=null;if(eat('for')){of=name;name=upper()}
  const body=[];let made=null
  members(()=>{
   if(of||ahead(1)!=='new')return void body.push({...method(true),...(of?{over:true}:{})})
   const at_=next().line;next();need('(');const params=[];while(!at(')')){const n=ident();need(':');params.push({name:n,type:typeName()});if(!eat(','))break}need(')');need('->');const back=next().t;if(back!=='Self'&&back!==name)throw fault(at_,'new returns Self|new devuelve Self')
   need('{');const lit=next().t;if(lit!=='Self'&&lit!==name)throw fault(at_,`new only builds the object: ${name} { … }|new solo construye el objeto: ${name} { … }`);made={params,line:at_,body:literal()};need('}')
  })
  return {k:'impl',name,of,body,made,line}
 }
 const literal=()=>{const out=[];members(()=>{const line=peek().line,name=ident();out.push({k:'set',name,op:'',value:eat(':')?expr():{k:'var',name},line});if(!at('}'))need(',')});return out}
 // Rust writes the data and each group of functions apart. Here they meet again.
 function joined(all){
  const out=all.filter(s=>s.k!=='impl')
  for(const s of all)if(s.k==='impl'){
   const c=out.find(c=>c.k==='class'&&c.name===s.name);if(!c)throw fault(s.line,`There is no struct called ${s.name}|No hay un struct llamado ${s.name}`)
   if(s.of){if(c.of)throw fault(s.line,'One trait for each struct is enough here|Aquí basta con un trait por struct');c.of=s.of}
   if(s.made){c.fields=built(c.name,c.fields,s.made,s.line);c.made=true}
   c.body.push(...s.body)
  }
  return out
 }
 // ---- a function without a name
 function lambda(){
  const line=peek().line,params=[],kinds=[],amps=[];let give
  if(lang==='rust'){
   eat('move');need('|');while(!at('|')){let n=0;while(at('&')||at('&&'))n+=next().t.length;params.push(ident());amps.push(n);kinds.push(eat(':')?typeName():'');if(!eat(','))break}need('|')
   if(eat('{')){give=expr();need('}')}else give=expr()
  }else if(lang==='kotlin'){
   need('{');if(peek().k==='id'&&[',','->',':'].includes(ahead(1))){while(!at('->')){params.push(ident());kinds.push(eat(':')?typeName():'');if(!eat(','))break}need('->')}else params.push('it')
   give=expr();need('}','A lambda of this game is one expression.|Una lambda de este juego es una sola expresión.')
  }else{
   if(eat('(')){while(!at(')')){params.push(ident());if(!eat(','))break}need(')')}else params.push(ident())
   need('->');if(at('{'))throw fault(line,'A lambda of this game is one expression, without { }.|Una lambda de este juego es una sola expresión, sin { }.');give=expr()
  }
  if(new Set(params).size<params.length)throw fault(line,'Two parameters have the same name|Dos parámetros tienen el mismo nombre')
  return {k:'lam',params,give,line,...(kinds.some(Boolean)?{kinds}:{}),...(amps.length?{amps}:{})}
 }
 const makers={__proto__:null,mutableListOf:['list'],listOf:['list',true],mutableSetOf:['set'],setOf:['set',true],mutableMapOf:['map']},fresh={__proto__:null,ArrayList:'list',HashSet:'set',HashMap:'map'}
 // What follows a value: .name, .name(…) and [position].
 function tail(e){
  for(;;){
   const line=peek().line
   if(at('[')&&list[i].k!=='nl'&&lang!=='java'){next();const a=expr();need(']');e={k:'do',op:'at',of:e,args:[a],line}}
   else if(lang==='kotlin'&&list[i]?.t==='!'&&list[i+1]?.t==='!'){i+=2;e={k:'sure',a:e,line}}
   else if(at('.')){
    next();const n=next();if(n.k!=='id'&&n.k!=='key')throw fault(line,'A name goes after the dot|Después del punto va un nombre')
    let turbo;if(lang==='rust'&&eat('::')){need('<');turbo=typeName();need('>')}
    if(at('(')||lang==='kotlin'&&at('{')&&list[i].k!=='nl'){let cat=false;const args=at('(')?values(()=>cat=lead()):[];if(lang==='kotlin'&&at('{')&&list[i].k!=='nl')args.push(lambda());if(n.t==='recv'&&boxes[e.name])e={...e,name:boxes[e.name],box:true};e={k:'send',of:e,name:n.t,args,line:n.line,...(turbo?{turbo}:{}),...(cat?{cat}:{})}}
    else e={k:'field',of:e,name:n.t,line:n.line}
   }
   else return e
  }
 }
 // ---- tasks that run at the same time
 // A task is a block, or one expression whose value is asked for later.
 function job(line){
  if(at('{')){const body=block(lang==='rust');if(lang==='rust'&&body.length===1&&body[0].tail){const v=body[0].value;return v.k==='ask'&&api[v.name][0]==='do'?{body:[{...v,k:'call'}]}:{give:v,body:[]}}if(body.some(s=>s.k==='return'))throw fault(line,'A task that answers is one expression. Put the work in a function and call it here.|Una tarea que responde es una sola expresión. Pon el trabajo en una función y llámala aquí.');return {body}}
  if(hero(peek().t)&&api[spelled(ahead(2))]?.[0]==='do')return {body:[simple()]}
  return {give:expr(),body:[]}
 }
 function crew(line){
  const [a,b,c]=[ahead(0),ahead(1),ahead(2)]
  if(lang==='kotlin'){
   if(a==='runBlocking'&&(b==='{'||b==='(')){next();if(eat('(')){if(!at(')')){need('Dispatchers');need('.');need('Default')}need(')')}return {k:'team',body:block(),line}}
   if(a==='launch'&&b==='{'){next();return {k:'task',body:block(),line}}
   if((a==='val'||a==='var')&&c==='='&&['launch','async'].includes(ahead(3))&&ahead(4)==='{'){next();const name=ident();next();if(next().t==='launch')return {k:'task',name,body:block(),line};need('{');const give=expr();need('}','In this game async holds one expression. Put the rest in a function.|En este juego async lleva una sola expresión. Pon lo demás en una función.');stop(line);return {k:'task',name,give,body:[],line}}
   if(b==='.'&&c==='withLock'){const name=ident();next();next();return {k:'guard',name,body:block(),line}}
  }
  if(lang==='java'){
   if(eat('try')){need('(');if(!eat('var'))ident();const name=ident();need('=');need('Executors');need('.');const n=next();if(!/^new(VirtualThreadPerTaskExecutor|CachedThreadPool)$/.test(n.t))throw fault(line,'Write Executors.newVirtualThreadPerTaskExecutor()|Escribe Executors.newVirtualThreadPerTaskExecutor()');need('(');need(')');eat(';');need(')');return {k:'team',name,body:block(),line}}
   if(eat('synchronized')){need('(');const name=ident();need(')');return {k:'guard',name,body:block(),line}}
   const submit=n=>ahead(n+1)==='.'&&ahead(n+2)==='submit'&&ahead(n+3)==='('&&ahead(n+4)==='('&&ahead(n+5)===')'
   const n=a==='final'?1:0,after=ahead(n)==='var'?n+1:ahead(n)==='Future'&&ahead(n+1)==='<'&&ahead(n+3)==='>'?n+4:-1
   if(after>0&&ahead(after+1)==='='&&submit(after+2)||b==='.'&&submit(0)){let name;if(b!=='.'||a==='final'){for(let q=0;q<after;q++)next();name=ident();next()}const by=ident();next();next();need('(');need('(');need(')');need('->');const w=job(line);need(')');stop(line);return {k:'task',...(name?{name}:{}),...w,by,line}}
  }
  if(lang==='rust'){
   const n=a==='std'?2:0
   if(ahead(n)==='thread'&&ahead(n+2)==='scope'){for(let q=0;q<n+3;q++)next();need('(');need('|');const name=ident();need('|');const body=block();need(')');stop(line);return {k:'team',name,body,line}}
   const named=a==='let'&&c==='=';if(named&&ahead(4)==='.'&&ahead(5)==='spawn'||b==='.'&&c==='spawn'){let name;if(named){next();name=ident();next()}const by=ident();next();next();need('(');const move=eat('move');if(!eat('||')){need('|');need('|')}const w=job(line);need(')');stop(line);return {k:'task',...(name?{name}:{}),...w,by,...(move?{move}:{}),line}}
   // let _guard = door.lock().unwrap(); keeps the lock until its block ends.
   if(named&&ahead(4)==='.'&&ahead(5)==='lock'){next();ident();next();const name=ident();for(const x of ['.','lock','(',')','.','unwrap','(',')'])need(x);stop(line);const body=[];while(!at('}')&&peek().k!=='end')body.push(statement());return {k:'guard',name,body,line}}
   if(a==='{'){const body=block();if(body.length===1&&body[0].k==='guard')return body[0];throw fault(line,'A block on its own is only used here to hold a lock: { let _guard = door.lock().unwrap(); … }|Un bloque suelto solo se usa aquí para guardar un candado: { let _guard = door.lock().unwrap(); … }')}
  }
  return null
 }
 // A counter, a lock or a queue that tasks share.
 function gear(t){
  if(lang==='rust'){
   if(t.t==='Ordering'){need('::');ident();return {k:'seq'}}
   if(!['AtomicI32','Mutex','mpsc'].includes(t.t)||!at('::'))return null
   next();if(t.t==='mpsc'){need('channel');if(eat('::')){need('<');need('i32');need('>')}need('(');need(')');return {k:'gear',t:'mail',line:t.line}}
   need('new');need('(');if(t.t==='Mutex'){need('(','In this game a Mutex keeps nothing inside: Mutex::new(())|En este juego un Mutex no guarda nada adentro: Mutex::new(())');need(')');need(')');return {k:'gear',t:'lock',line:t.line}}
   const value=expr();need(')');return {k:'gear',t:'count',value,line:t.line}
  }
  const fresh=lang==='java'&&t.t==='new',n=fresh?peek().t:t.t,kind=lang==='java'&&!fresh?null:gears[n];if(!kind||!['(','<'].includes(ahead(fresh?1:0))||lang==='kotlin'&&n==='Object')return null
  if(fresh)next();if(eat('<')){eat(lang==='java'?'Integer':'Int');need('>')}need('(')
  const value=kind==='count'?at(')')?{k:'num',v:0}:expr():null
  if(n==='Channel'){const why='Write Channel<Int>(Channel.UNLIMITED), so whoever sends never waits.|Escribe Channel<Int>(Channel.UNLIMITED), para que quien envía nunca espere.';need('Channel',why);need('.',why);need('UNLIMITED',why)}
  need(')');return {k:'gear',t:kind,...(value?{value}:{}),line:t.line}
 }
 function statement(tail){
  const t=peek(),line=t.line,group=crew(line);if(group)return group
  if(t.t===';'){next();return {k:'none',line}}
  if(eat('if')){
   const c=test(),then=body(tail);let other=null
   if(eat('else'))other=at('if')?[statement(tail)]:body(tail)
   return {k:'if',c,then,else:other,line}
  }
  if(eat('while'))return {k:'while',c:test(),body:body(),line}
  if(lang==='rust'&&eat('loop'))return {k:'while',c:{k:'bool',v:true,line},body:block(),line}
  if(lang==='kotlin'&&eat('repeat')){need('(');const n=expr();need(')');return {k:'repeat',n,body:block(),line}}
  if(eat('for')){
   if(lang==='java'){
    need('(')
   if(tries(()=>{eat('var')||typeName();ident();return at(':')})){eat('var')||typeName();const name=ident();need(':');const of=expr();need(')');return {k:'each',name,of,body:body(),line}}
   const init=declare();need(';');const c=expr();need(';');const step=simple();need(')')
    return {k:'for',init,c,step,body:body(),line}
   }
   if(lang==='kotlin')need('(')
   const amps=lang==='rust'&&eat('&')?1:0,name=ident();need('in')
   // (a..b).rev() walks backwards in Rust, and downTo does it in Kotlin.
   const back=lang==='rust'&&tries(()=>{need('(');sum();return at('..')||at('..=')})
   if(back){next();const a=sum(),op=next().t,b=sum();need(')');need('.');if(next().t!=='rev')throw fault(line,'Write (0..5).rev()|Escribe (0..5).rev()');need('(');need(')');return {k:'range',name,from:op==='..='?b:{k:'bin',op:'-',a:b,b:{k:'num',v:1},line},to:a,open:false,down:true,body:body(),line}}
   head++;const from=sum();head--
   if(from.k==='field'&&from.name==='indices'){need(')');return {k:'range',name,from:{k:'num',v:0},to:{k:'field',of:from.of,name:'size',line},open:true,body:body(),line}}
   if(!['..','..=','..<','until','downTo'].includes(peek().t)){if(lang==='kotlin')need(')');return {k:'each',name,of:from,...(lang==='rust'?{amps}:{}),body:body(),line}}
   if(amps)throw fault(line,'A range gives numbers, not loans. Remove the &.|Un rango da números, no préstamos. Quita el &.')
   const op=next()
   if(op.t==='downTo'){const to=sum();need(')');return {k:'range',name,from,to,open:false,down:true,body:body(),line}}
   if(!(lang==='rust'?['..','..=']:['..','..<','until']).includes(op.t))throw fault(op.line,'A range looks like 1..3|Un rango se escribe 1..3')
   head++;const to=sum();head--;if(lang==='kotlin')need(')')
   return {k:'range',name,from,to,open:op.t==='until'||op.t==='..<'||lang==='rust'&&op.t==='..',body:body(),line}
  }
  if(t.t==='break'||t.t==='continue'){next();stop(line);return {k:t.t,line}}
  if(t.t==='return'){next();const none=at(';')||at('}')||lang==='kotlin'&&(!list[i]||list[i].k==='nl'),value=none?null:expr();stop(line);return {k:'return',value,line}}
  if(isClass())throw fault(line,'Write each class outside, not inside another block.|Escribe cada clase por fuera, no dentro de otro bloque.')
  if(isMethod())throw fault(line,'Write each function outside, not inside another block.|Escribe cada función por fuera, no dentro de otro bloque.')
  if(lang==='kotlin'?t.t==='val'||t.t==='var':lang==='rust'?t.t==='let':jvmType()||t.t==='final'||t.t==='var'||typeAhead('=')){const s=declare();stop(line);return s}
  if(t.t==='else')throw fault(line,'This else has no if before it|Este else no tiene un if antes')
  if(t.t==='}')throw fault(line,'There is one } too many|Sobra una }')
  if(t.k==='key'&&!['this','self'].includes(t.t))throw fault(line,`This level doesn’t use ${t.t}|Este nivel no usa ${t.t}`)
  const s=simple();stop(line);return s
 }
 function declare(){
  const t=next(),line=t.line;let mut=lang!=='rust'&&t.t!=='val'&&t.t!=='final',type
  if(lang==='java'&&(t.t==='var'||t.t==='final'&&eat('var')))type=undefined
  else if(lang==='java'){if(t.t!=='final')i--;const kind=gears[peek().t]||(at('BlockingQueue')?'mail':'');if(kind&&ahead(1)!=='='){next();if(eat('<')){need('Integer');need('>')}const name=ident();need('=');return {k:'let',name,mut:false,value:expr(),line}}if(!jvmType()&&!/^[A-Z]/.test(peek().t))throw fault(line,'A variable starts with its type: int, boolean or String|Una variable empieza con su tipo: int, boolean o String');type=typeName()}
  if(lang==='rust')mut=eat('mut')
  if(lang==='rust'&&eat('(')){const name=ident();need(',');const out=ident();need(')');need('=');boxes[out]=name;return {k:'let',name,out,mut:false,value:expr(),line}}
  const name=ident()
  if(lang!=='java'&&eat(':'))type=typeName()
  need('=');return {k:'let',name,mut,type,value:expr(),line}
 }
 const chain=(sub,ops)=>()=>{let a=sub();while(ops.includes(peek().t)&&peek().k==='op'&&(lang!=='kotlin'||list[i].k!=='nl'||ops[0]==='&&'||ops[0]==='||')){const op=next();a={k:'bin',op:op.t,a,b:sub(),line:op.line}}return a}
 function unary(){
  const t=peek()
  if(eat('!'))return {k:'not',a:unary(),line:t.line}
  if(eat('-'))return {k:'bin',op:'-',a:{k:'num',v:0},b:unary(),line:t.line}
  if(lang==='rust'&&eat('*'))return {k:'open',a:unary(),line:t.line}
  if(lang==='rust'&&eat('&')){const mut=eat('mut');return {k:'ref',a:unary(),line:t.line,...(mut?{mut}:{})}}
  if(lang==='java'&&at('(')&&ahead(1)==='int'&&ahead(2)===')'){next();next();next();return {k:'as',to:'int',a:unary(),line:t.line}}
  let e=tail(first())
  while(lang==='rust'&&eat('as')){const to=next().t;if(to!=='i32'&&to!=='usize')throw fault(t.line,'Convert with as i32 or as usize|Convierte con as i32 o as usize');if(at('<'))throw fault(t.line,'Rust reads < after as i32 as the start of a type. Put the conversion in brackets.|Rust lee < después de as i32 como el inicio de un tipo. Pon la conversión entre paréntesis.');e={k:'as',to:to==='i32'?'int':'size',a:e,line:t.line}}
  return e
 }
 let head=0 // inside the header of a loop or an if, where Rust reads { as the start of the block
 function first(){
  const t=peek()
  if(at('(')){if(lang==='java'&&tries(()=>{next();ident();while(eat(','))ident();need(')');return at('->')}))return lambda();const keep=head;head=0;next();const e=expr();need(')');head=keep;return e}
  if(lang==='rust'&&(at('|')||at('move'))||lang==='kotlin'&&at('{')||lang==='java'&&t.k==='id'&&ahead(1)==='->')return lambda()
  next()
  if(t.k==='num'){if(+t.t>2147483647)throw fault(t.line,'That number is too big|Ese número es demasiado grande');return {k:'num',v:+t.t}}
  if(t.t==='true'||t.t==='false')return {k:'bool',v:t.t==='true'}
  if(t.k==='str'){
   const v=unquote(t.t)
   if(lang!=='kotlin'||!v.includes('$'))return {k:'str',v}
   const args=[]
   // ${…} may hold any calculation, read with the same rules as the rest.
   const part=code=>{const was=[list,i];list=tokens(code,lang).filter(q=>q.k!=='space').map(q=>({...q,line:t.line}));i=0;try{if(list.some(q=>q.k==='bad'))throw fault(t.line,'I can’t read what is inside ${ }|No puedo leer lo que hay dentro de ${ }');const e=expr();if(peek().k!=='end')throw fault(t.line,'Only one value goes inside ${ }|Dentro de ${ } va un solo valor');return e}finally{[list,i]=was}}
   return {k:'format',text:v.replace(/\$(?:\{([^{}]+)\}|([A-Za-z_]\w*))/g,(_,a,b)=>{args.push(b?{k:'var',name:b,line:t.line}:part(a));return '\0'}),args,line:t.line}
  }
  if(hero(t.t,0))return {...member(t),k:'ask'}
  const tool=gear(t);if(tool)return tool
  if(t.t==='this'||t.t==='self'){need('.');const name=ident();if(at('(')){let cat=false;const args=values(()=>cat=lead());return {k:'send',of:{k:'me'},name,args,line:t.line,...(cat?{cat}:{})}}return {k:'var',name,self:true,line:t.line}}
  if(lang==='kotlin'&&makers[t.t]&&(at('(')||at('<'))){const [kind,fixed]=makers[t.t];let el;if(eat('<')){el=typeName();if(kind==='map'){need(',');typeName()}need('>')}const items=values();if(kind==='map'&&items.length)throw fault(t.line,'Start with an empty map and fill it.|Empieza con un mapa vacío y llénalo.');return {k:'make',t:kind,el,items,fixed:!!fixed,line:t.line}}
  if(lang==='java'&&t.t==='new'){
   const n=next(),kind=fresh[n.t];if(!kind)return {k:'new',name:n.t,args:values(),line:t.line}
   need('<',`Write new ${n.t}<>()|Escribe new ${n.t}<>()`);while(at('Integer')||at(','))next();need('>');const args=values()
   return args.length?{k:'copy',t:kind,of:args[0],line:t.line}:{k:'make',t:kind,items:[],fixed:false,line:t.line}
  }
  if(lang==='java'&&(t.t==='List'||t.t==='Set')&&at('.')){next();if(next().t!=='of')throw fault(t.line,`Write ${t.t}.of(1, 2)|Escribe ${t.t}.of(1, 2)`);return {k:'make',t:t.t.toLowerCase(),items:values(),fixed:true,line:t.line}}
  if(lang==='java'&&t.t==='Integer'&&eat('::')){const n=next().t,v=name=>({k:'var',name});if(n==='sum')return {k:'lam',params:['a','b'],give:{k:'bin',op:'+',a:v('a'),b:v('b')},line:t.line};if(n==='intValue')return {k:'lam',params:['n'],give:v('n'),line:t.line};throw fault(t.line,`I don’t know Integer::${n}|No conozco Integer::${n}`)}
  if(lang==='rust'&&t.t==='vec!'){need('[');const items=[];while(!at(']')){items.push(expr());if(!eat(','))break}need(']');return {k:'make',t:'list',items,fixed:false,line:t.line}}
  if(lang==='rust'&&/^[A-Z]/.test(t.t)){
   if(eat('::')){if(next().t!=='new')throw fault(t.line,`Write ${t.t}::new()|Escribe ${t.t}::new()`);const args=values(),kind={Vec:'list',HashSet:'set',HashMap:'map'}[t.t];return kind?{k:'make',t:kind,items:[],fixed:false,line:t.line}:t.t==='Box'?{k:'box',a:args[0],line:t.line}:{k:'new',name:t.t,args,line:t.line}}
   if(at('{')&&!head)return {k:'new',name:t.t,given:literal(),args:[],line:t.line}
   return {k:'new',name:t.t,args:[],bare:true,line:t.line}
  }
  if(lang==='kotlin'&&/^[A-Z]/.test(t.t)&&at('('))return {k:'new',name:t.t,args:values(),line:t.line}
  if(t.k==='id'){if(at('(')&&list[i].k!=='nl'){next();return use(t.t,t.line)}return {k:'var',name:t.t,line:t.line}}
  throw fault(t.line,t.t?`I don’t understand ${t.t} here|No entiendo ${t.t} aquí`:'The program ends in the middle of an instruction|El programa termina a mitad de una instrucción')
 }
 const product=chain(unary,['*','/','%']),sum=chain(product,['+','-']),elvis=()=>{const a=sum();if(lang==='kotlin'&&eat('?:'))return {k:'or',a,b:elvis(),line:a.line};return a},
  within=()=>{const a=elvis();if(lang!=='kotlin'||!(at('in')||at('!')&&ahead(1)==='in'))return a;const no=eat('!'),line=next().line,has={k:'in',a,of:elvis(),line};return no?{k:'not',a:has,line}:has},
  order=chain(within,['<','>','<=','>=']),same=chain(order,['==','!=']),both=chain(same,['&&']),expr=chain(both,['||'])
 let program=[]
 while(peek().k!=='end'){
  // The collections are already at hand, so an import changes nothing.
  if(at('use')||at('import')&&list[i+1]?.k==='id'){next();while(list[i]&&list[i].k!=='nl'&&list[i].t!==';')i++;eat(';');continue}
  program.push(isClass()?klass():isMethod()?method():statement())
 }
 program=joined(program)
 // A complete program may wrap everything in main.
 const main=program.find(s=>s.k==='fn'&&s.name==='main')
 if(main){const loose=program.find(s=>!['fn','class','face','none'].includes(s.k));if(loose)throw fault(loose.line,'Everything goes inside main|Todo va dentro de main');program=[...program.filter(s=>s!==main),...main.body]}
 const clean=b=>b.filter(s=>s.k!=='none').map(s=>{for(const k of ['then','else','body'])if(s[k])s[k]=clean(s[k]);return s})
 const tree=clean(program);check(tree,lang);return tree
}
const types={__proto__:null,int:'int',Int:'int',i32:'int',boolean:'bool',Boolean:'bool',bool:'bool',String:'str',str:'str'}
const unquote=s=>s.slice(1,-1).replace(/\\(.)/g,(_,c)=>c==='n'?'\n':c)

// Walks the tree. Each yield is one thing the learner can see: a question, an action, a change or a printed line.
export const limit=3000
const floors=60
// Values that hold other values: {t:'list'|'set'|'map'|'obj'|'fn', …}. The page and the console read them as text.
export const show=v=>{
 if(!(v instanceof Object))return String(v)
 const cut=(a,l,r)=>l+a.slice(0,24).join(', ')+(a.length>24?', …':'')+r
 if(v.t==='list')return cut(v.v.map(show),'[',']')
 if(v.t==='set')return cut([...v.v],'{','}')
 if(v.t==='map')return cut([...v.v].map(([k,x])=>k+': '+x),'{','}')
 if(v.t==='count')return String(v.n)
 if(v.t==='lock')return v.held?'🔒':'🔓'
 if(v.t==='mail')return cut(v.q.map(m=>m.v),'[',']')
 if(v.t==='job')return v.done?'✓':'…'
 return v.t==='obj'?v.of.name+cut(Object.entries(v.f).map(([k,x])=>k+' = '+show(x)),'(',')'):'ƒ'
}
export function* execute(tree,world,lang){
 let left=limit
 const tick=line=>{if(--left<0)throw fault(line,'loop')}
 // Every value read from a list is one look. Some levels allow only a few.
 const look=(n=1)=>{world.looks=(world.looks||0)+n;spend(n)}
 // Each task has a clock. An action or a look at a list costs one moment, and whoever waits catches up with the other.
 let now={clock:0};world.time=0;world.work=0
 const spend=n=>{now.clock+=n;world.work+=n;if(now.clock>world.time)world.time=now.clock},meet=t=>{now.clock=Math.max(now.clock,t)}
 const fns=Object.create(null);for(const f of tree)if(f.k==='fn')fns[f.name]=f
 const classes=Object.create(null);for(const c of tree)if(c.k==='class')classes[c.name]=c
 let scopes=[Object.create(null)],floor=0,me=null
 const plain=v=>v instanceof Object?show(v):v
 const vars=()=>{const all={};if(me)for(const k in me.f)all[(lang==='rust'?'self.':'this.')+k]=plain(me.f[k]);for(const s of scopes)for(const k in s)all[k]=plain(s[k]);return all}
 const list=(v,fixed=false)=>({t:'list',v,fixed}),odd=(line,why,text)=>Object.assign(fault(line,text),{why})
 const home=name=>scopes.findLast(s=>name in s)
 const whole=(n,line)=>{if(lang==='rust'&&(n>2147483647||n<-2147483648))throw fault(line,'The number grew past the limit of i32. Rust stops here.|El número pasó el límite de i32. Rust se detiene aquí.');return n|0}
 // A function sees only what it receives. The variables of the caller wait outside.
 function* enter(e,line){
  tick(line);const args=[];for(const a of e.args)args.push(yield* value(a,line))
  if(e.via)return yield* apply(home(e.name)[e.name],args,line)
  return yield* call(e.mine?me.of.body.find(m=>m.name===e.name):fns[e.name],args,e.mine?me:null,e.name,line)
 }
 function* call(f,args,self,name,line){
  if(++floor>floors)throw fault(line,'deep')
  const own=Object.create(null),saved=[scopes,me];f.params.forEach((p,i)=>own[p.name]=args[i]);scopes=[own];me=self
  yield {k:'fn',name,args:args.map(plain),line,vars:vars()}
  const v=(yield* run(f.body))?.give;[scopes,me]=saved;floor--
  yield {k:'back',name,value:plain(v),line,vars:vars()};return v
 }
 // A lambda remembers the variables around the place where it was written.
 function* apply(f,args,line){
  tick(line);const own=Object.create(null),saved=[scopes,me];f.lam.params.forEach((p,i)=>own[p]=args[i]);scopes=[...f.scopes,own];me=f.me
  const v=yield* value(f.lam.give,line);[scopes,me]=saved
  yield {k:'lam',args:args.map(plain),value:plain(v),line,vars:vars()};return v
 }
 function* send(e,line){
  const o=e.of.k==='me'?me:yield* value(e.of,line),args=[];tick(line);for(const a of e.args)args.push(yield* value(a,line))
  return yield* call(o.of.body.find(m=>m.name===e.name),args,o,(e.of.k==='var'?e.of.name:o.of.name)+'.'+e.name,line)
 }
 // One operation on a list, a set or a map.
 function* touch(e,line){
  const o=yield* value(e.of,line),a=[];tick(line);for(const x of e.args)a.push(yield* value(x,line))
  const v=o.v,spot=()=>{if(!(a[0]>=0&&a[0]<v.length))throw odd(line,'index',`The list has ${v.length} ${v.length===1?'value':'values'}. There is no position ${a[0]}.|La lista tiene ${v.length} ${v.length===1?'valor':'valores'}. No existe la posición ${a[0]}.`);return a[0]}
  let r
  if(changes.includes(e.op)&&o.fixed)throw odd(line,'fixed','This list cannot change. Copy it first.|Esta lista no puede cambiar. Cópiala primero.')
  switch(e.op){
   case 'size':return o.t==='list'?v.length:v.size
   case 'empty':return !(o.t==='list'?v.length:v.size)
   case 'has':if(o.t==='list'){look(v.length);return v.includes(a[0])}return v.has(a[0])
   case 'at':if(o.t==='map'){if(!v.has(a[0]))throw odd(line,'index',`The map does not have ${a[0]}.|El mapa no tiene ${a[0]}.`);return v.get(a[0])}look();return v[spot()]
   case 'look':return v.has(a[0])?v.get(a[0]):a[1]
   case 'add':if(o.t==='list'){v.push(a[0]);r=true}else{r=!v.has(a[0]);v.add(a[0])}break
   case 'put':if(o.t==='map')v.set(a[0],a[1]);else v[spot()]=a[1];break
   case 'removeAt':[r]=v.splice(spot(),1);break
   case 'drop':r=v.delete(a[0])
  }
  yield {k:'set',name:e.of.name||'…',value:show(o),line,vars:vars()};return r
 }
 // filter, map and what closes the chain.
 function* chain(e,line){
  const o=yield* value(e.of,line),f=e.f?yield* value(e.f,line):null,init=e.init?yield* value(e.init,line):undefined;tick(line);// toList() and collect() after a filter only hand over what was already looked at.
  if(e.op!=='count'&&!(e.op==='list'&&e.of.k==='step'))look(o.v.length??0)
  if(e.k==='step'){const out=[];for(const n of o.v){const v=yield* apply(f,[n],line);if(e.op==='map')out.push(v);else if(v)out.push(n)}return list(out,true)}
  if(e.op==='list')return list([...o.v],lang!=='rust')
  if(e.op==='count')return o.v.length
  if(e.op==='sum')return o.v.reduce((a,b)=>whole(a+b,line),0)
  if(e.op==='any'||e.op==='all'){for(const n of o.v)if((yield* apply(f,[n],line))===(e.op==='any'))return e.op==='any';return e.op==='all'}
  const none=()=>{if(init!==undefined)return init;throw odd(line,'index','The list is empty, so there is nothing to choose.|La lista está vacía, así que no hay nada que elegir.')}
  if(e.op!=='fold')return o.v.length?o.v.reduce((a,b)=>e.op==='max'?Math.max(a,b):Math.min(a,b)):none()
  if(init===undefined&&!o.v.length)none()
  let sum=init??o.v[0];for(const n of init===undefined?o.v.slice(1):o.v)sum=yield* apply(f,[sum,n],line);return sum
 }
 function* value(e,line){
  if(e.k==='run')return yield* enter(e,line)
  if(e.k==='num'||e.k==='bool'||e.k==='str')return e.v
  if(e.k==='var')return e.own?me.f[e.name]:home(e.name)[e.name]
  if(e.k==='as')return yield* value(e.a,line)
  if(e.k==='do')return yield* touch(e,line)
  if(e.k==='send')return yield* send(e,line)
  if(e.k==='field')return (yield* value(e.of,line)).f[e.name]
  if(e.k==='step'||e.k==='end')return yield* chain(e,line)
  if(e.k==='flow')return yield* value(e.of,line)
  if(e.k==='share'||e.k==='await')return yield* shared(e,line)
  if(e.k==='gear')return e.t==='count'?{t:'count',n:yield* value(e.value,line)}:e.t==='lock'?{t:'lock',held:null,free:0}:{t:'mail',q:[]}
  if(e.k==='lam')return {t:'fn',lam:e,scopes:[...scopes],me}
  if(e.k==='make'){const v=[];for(const x of e.items)v.push(yield* value(x,line));return e.t==='list'?list(v,!!e.fixed):e.t==='set'?{t:'set',v:new Set(v),fixed:!!e.fixed}:{t:'map',v:new Map}}
  if(e.k==='copy'){const o=yield* value(e.of,line);look(o.v.length??0);return e.t==='set'?{t:'set',v:new Set(o.v)}:list([...o.v],!!e.fixed)}
  if(e.k==='new'){
   tick(line);const c=classes[e.name],args=[],o={t:'obj',of:c,f:Object.create(null)};for(const a of e.args)args.push(yield* value(a,line))
   for(const f of c.fields)o.f[f.name]=f.value&&!e.whole?yield* value(f.value,line):args.shift();return o
  }
  if(e.k==='ask'){tick(line);let v=world.ask(e.name,e.who);const who=e.who?{who:e.who}:{};if(Array.isArray(v)){v=list([...v],lang!=='rust');yield {k:'ask',name:e.name,value:show(v),line,vars:vars(),...who};return v}if(typeof v==='string'){yield {k:'ask',name:e.name,bad:v,line,vars:vars(),...who};throw fault(line,'world')}yield {k:'ask',name:e.name,value:v,line,vars:vars(),...who};return v}
  if(e.k==='not')return !(yield* value(e.a,line))
  if(e.k==='format'){const all=[];for(const a of e.args)all.push(show(yield* value(a,line)));tick(line);let n=0;return e.text.replace(/\0/g,()=>all[n++]).slice(0,300)}
  const a=yield* value(e.a,line)
  if(e.op==='&&')return a&&(yield* value(e.b,line))
  if(e.op==='||')return a||(yield* value(e.b,line))
  const b=yield* value(e.b,line)
  switch(e.op){
   case '==':return a===b;case '!=':return a!==b;case '<':return a<b;case '>':return a>b;case '<=':return a<=b;case '>=':return a>=b
   case '+':return typeof a==='string'||typeof b==='string'?(show(a)+show(b)).slice(0,300):whole(a+b,line);case '-':return whole(a-b,line);case '*':return lang==='rust'?whole(a*b,line):Math.imul(a,b)
  }
  if(b===0)throw fault(line,'Nothing can be divided by zero.|Nada se puede dividir entre cero.')
  return whole(e.op==='/'?Math.trunc(a/b):a%b,line)
 }
 // ---- tasks. They take turns: only one moves at a time, and world.turns says who goes next.
 let gang=null
 function* crew(s){
  const jobs=[],start=now,keep=[scopes,me,floor,gang],kind=world.turns||0;let turn=0,dice=kind*2654435769|0
  const open=(it,line,name)=>{const j={t:'job',id:jobs.length,name,it:null,scopes:[...scopes,Object.create(null)],me,floor,clock:now.clock,until:null,last:0,done:false,line};j.it=it(j);jobs.push(j);return j}
  const pick=able=>{
   let l=able.filter(j=>!j.nap);if(!l.length){for(const j of able)j.nap=false;l=able}
   if(!kind)return l.reduce((a,b)=>b.clock<a.clock||b.clock===a.clock&&b.last<a.last?b:a)
   if(kind<3)return l.at(kind===1?-1:0)
   // Everyone is opened first, and then each one does a little. Two readers of the same number meet here.
   if(kind===3)return l[0].id?l.reduce((a,b)=>b.last<a.last?b:a):l[0]
   dice=Math.imul(dice^dice>>>15,1|dice)+0x6D2B79F5|0;return l[(dice>>>8)%l.length]
  }
  gang={open};open(()=>run(s.body),s.line)
  for(;;){
   const left=jobs.filter(j=>!j.done);if(!left.length)break
   const able=left.filter(j=>!j.until||j.until());if(!able.length)throw Object.assign(fault(left[0].at||left[0].line,'stuck'),{why:'stuck'})
   const j=pick(able);j.last=++turn;j.until=null;[scopes,me,floor,now]=[j.scopes,j.me,j.floor,j]
   const r=j.it.next();[j.scopes,j.me,j.floor]=[scopes,me,floor]
   if(r.done){j.done=true;continue}
   if(r.value.k==='wait'){j.until=r.value.until;j.at=r.value.line;continue}
   j.nap=r.value.name==='rest';yield {...r.value,task:j.id}
  }
  [scopes,me,floor,gang]=keep;now=start;meet(Math.max(...jobs.map(j=>j.clock)))
 }
 function* shared(e,line){
  const o=home(e.name)[e.name],say=(k,value)=>({k,name:e.name,value,line,vars:vars()});let v=e.arg?yield* value(e.arg,line):undefined;tick(line)
  if(e.k==='await'){if(!o.done)yield {k:'wait',until:()=>o.done,line};meet(o.clock);yield say('join',plain(o.value));return o.value}
  if(e.op==='get'){v=o.n;yield say('get',v);return v}
  if(e.op==='set'||e.op==='add'){o.n=e.op==='set'?v:o.n+v|0;yield say('set',o.n);return}
  if(e.op==='send'){o.q.push({v,clock:now.clock});yield say('mail',v);return}
  if(!o.q.length)yield {k:'wait',until:()=>o.q.length>0,line}
  const m=o.q.shift();meet(m.clock);yield say('take',m.v);return m.v
 }
 function* loop(body,scope){scopes.push(scope||Object.create(null));const signal=yield* run(body);scopes.pop();return signal}
 function* run(body){
  for(const s of body){
   if(s.k==='fn'||s.k==='class'||s.k==='face')continue
   tick(s.line)
   if(s.k==='call'){const arg=s.arg?yield* value(s.arg,s.line):undefined,bad=world.act(s.name,arg,s.who);spend(1);yield {k:'act',name:s.name,...(s.arg?{arg}:{}),...(s.who?{who:s.who}:{}),bad,line:s.line,vars:vars()};if(bad)throw fault(s.line,'world')}
   else if(s.k==='run')yield* enter(s,s.line)
   else if(s.k==='do'||s.k==='send')yield* value(s,s.line)
   else if(s.k==='share'||s.k==='await')yield* shared(s,s.line)
   else if(s.k==='team')yield* crew(s)
   else if(s.k==='task'){const j=gang.open(j=>s.give?function*(){j.value=yield* value(s.give,s.line)}():run(s.body),s.line,s.name);if(s.name)scopes.at(-1)[s.name]=j;yield {k:'task',name:s.name||'',value:j.id,line:s.line,vars:vars()}}
   else if(s.k==='guard'){
    const o=home(s.name)[s.name];if(o.held)yield {k:'wait',until:()=>!o.held,line:s.line}
    o.held=now;meet(o.free);yield {k:'lock',name:s.name,value:true,line:s.line,vars:vars()}
    yield* loop(s.body);o.held=null;o.free=now.clock;yield {k:'lock',name:s.name,value:false,line:s.line,vars:vars()}
   }
   else if(s.k==='setf'){const o=yield* value(s.of,s.line),v=yield* value(s.value,s.line),was=o.f[s.name];o.f[s.name]=s.op?s.op==='*'?Math.imul(was,v):whole(s.op==='+'?was+v:was-v,s.line):v;yield {k:'set',name:(s.of.name||'…')+'.'+s.name,value:plain(o.f[s.name]),line:s.line,vars:vars()}}
   else if(s.k==='each'){
    const o=yield* value(s.of,s.line),n=o.v.length;let i=0
    while(true){tick(s.line);if(o.v.length!==n)throw odd(s.line,'fixed','The list changed while the for was walking through it.|La lista cambió mientras el for la recorría.');const more=i<n;yield {k:'loop',value:more,count:more?i+1:null,of:n,line:s.line,vars:vars()};if(!more)break;if(o.t==='list')look();const signal=yield* loop(s.body,Object.assign(Object.create(null),{[s.name]:o.v[i++]}));if(signal==='break')break;if(signal instanceof Object)return signal}
   }   else if(s.k==='return')return {give:s.value?yield* value(s.value,s.line):undefined}
   else if(s.k==='print'){const text=show(yield* value(s.value,s.line));yield {k:'print',text,line:s.line,vars:vars()}}
   else if(s.k==='let'){const v=yield* value(s.value,s.line);scopes.at(-1)[s.name]=v;yield {k:'set',name:s.name,value:plain(v),line:s.line,vars:vars()}}
   else if(s.k==='set'){const v=yield* value(s.op?{k:'bin',op:s.op,a:{k:'var',name:s.name,own:s.own},b:s.value}:s.value,s.line);(s.own?me.f:home(s.name))[s.name]=v;yield {k:'set',name:s.name,value:plain(v),line:s.line,vars:vars()}}
   else if(s.k==='if'){
    const c=yield* value(s.c,s.line);yield {k:'if',value:c,line:s.line,vars:vars()}
    const signal=c?yield* loop(s.then):s.else?yield* loop(s.else):null
    if(signal)return signal
   }
   else if(s.k==='while'){
    while(true){tick(s.line);const c=yield* value(s.c,s.line);yield {k:'loop',value:c,line:s.line,vars:vars()};if(!c)break;const signal=yield* loop(s.body);if(signal==='break')break;if(signal instanceof Object)return signal}
   }
   else if(s.down){
    const from=yield* value(s.from,s.line),to=yield* value(s.to,s.line)
    for(let n=from;;n--){tick(s.line);const more=n>=to;yield {k:'loop',value:more,count:more?from-n+1:null,of:Math.max(0,from-to+1),line:s.line,vars:vars()};if(!more)break;const signal=yield* loop(s.body,Object.assign(Object.create(null),{[s.name]:n}));if(signal==='break')break;if(signal instanceof Object)return signal}
   }
   else if(s.k==='repeat'||s.k==='range'){
    const from=s.k==='repeat'?0:yield* value(s.from,s.line),end=s.k==='repeat'?yield* value(s.n,s.line):(yield* value(s.to,s.line))+(s.open?0:1)
    for(let n=from;;n++){tick(s.line);const more=n<end;yield {k:'loop',value:more,count:more?n-from+1:null,of:Math.max(0,end-from),line:s.line,vars:vars()};if(!more)break;const signal=yield* loop(s.body,s.k==='range'?Object.assign(Object.create(null),{[s.name]:n}):null);if(signal==='break')break;if(signal instanceof Object)return signal}
   }
   else if(s.k==='for'){
    scopes.push(Object.create(null));yield* run([s.init])
    while(true){tick(s.line);const c=yield* value(s.c,s.line);yield {k:'loop',value:c,line:s.line,vars:vars()};if(!c)break;const signal=yield* loop(s.body);if(signal==='break')break;if(signal instanceof Object)return signal;yield* run([s.step])}
    scopes.pop()
   }
   else return s.k
  }
  return null
 }
 yield* run(tree)
}

// ---- from tree to text, for the blocks and for the worked solutions
export const write=(e,lang,inside=0,cats)=>word(e,lang,inside,cats).replaceAll('\u0001','')
// A mark before each link of a chain shows print where a long line may break.
function word(e,lang,inside=0,cats){
 const write=word,rust=lang==='rust',java=lang==='java',kotlin=lang==='kotlin',of=()=>word(e.of,lang,9,cats),arg=(x,r)=>{const t=word(x,lang,0,cats);return !rust||!r?rust&&x.box?'Box::new('+t+')':t:r==='as'?t+'.as_ref()':'&'+t}
 // Positions in Rust stay in usize as long as no step on the way can fall below zero.
 const safe=x=>x.k==='as'?safe(x.a):x.k==='num'||x.k==='do'&&x.op==='size'||(x.k==='bin'?x.op==='-'?safe(x.a)&&safe(x.b):x.op==='+'&&safe(x.a)&&safe(x.b)&&!some(x,n=>n.op==='-'):x.k==='var'),place=(x,r=0)=>x.k==='as'?place(x.a,r):x.k==='num'?String(x.v):x.k==='do'?word(x.of,lang,9,cats)+'.len()':x.k==='bin'?(t=>r?'('+t+')':t)(place(x.a)+' '+x.op+' '+place(x.b,1)):word(x,lang,9,cats)+' as usize'
 const at=x=>rust&&safe(x)?place(x):!rust?word(x,lang,0,cats):word(x.k==='as'?x.a:x,lang,8,cats).replace(/^\((.*) as i32\)$/,'$1')+' as usize',args=()=>'('+[...(rust&&e.k==='send'&&(e.cat||cats?.has('.'+e.name))?['cat']:[]),...e.args.map((a,i)=>arg(a,e.refs?.[i]))].join(', ')+')'
 const count=t=>rust?inside>7?'('+t+' as i32)':t+' as i32':java&&e.k==='end'?inside>8?'((int) '+t+')':'(int) '+t:t
 if(e.k==='as')return write(e.a,lang,inside,cats)
 if(e.k==='me')return rust?'self':'this'
 if(e.k==='field')return of()+'.'+named(e.name,lang)
 if(e.k==='send')return of()+'.'+named(e.name,lang)+args()
 if(e.k==='new')return java?'new '+e.name+args():rust&&e.unit?e.name:rust?e.name+'::new'+args():e.name+args()
 if(e.k==='make'){
  const items='('+e.items.map(x=>arg(x)).join(', ')+')',ints=e.t==='map'?'<Int, Int>':'<Int>'
  const things=e.el&&e.el!=='int',grows=things&&!e.items.length&&!e.fixed
  if(kotlin)return (e.t==='map'?'mutableMapOf':e.t==='set'?e.fixed?'setOf':'mutableSetOf':e.fixed||things&&!grows?'listOf':'mutableListOf')+(e.items.length?'':things?'<'+e.el+'>':ints)+items
  if(java)return e.fixed||things&&!grows?(e.t==='set'?'Set':'List')+'.of'+items:'new '+{list:'ArrayList',set:'HashSet',map:'HashMap'}[e.t]+'<>('+(e.items.length?'List.of'+items:'')+')'
  if(e.t==='set'&&e.items.length)throw Error('no direct translation')
  return e.items.length?'vec!['+items.slice(1,-1)+']':{list:'Vec',set:'HashSet',map:'HashMap'}[e.t]+'::new()'
 }
 if(e.k==='copy'){
  const steps=e.of.k==='step'||e.of.k==='flow'
  if(kotlin)return of()+(e.t==='set'?'.toMutableSet()':e.fixed?'.toList()':'.toMutableList()')
  if(java)return e.fixed?'List.copyOf('+write(e.of,lang,0,cats)+')':'new '+(e.t==='set'?'HashSet':'ArrayList')+'<>('+write(e.of,lang,0,cats)+')'
  return e.t==='set'?link(e.of,lang,cats)+'\u0001.collect::<HashSet<i32>>()':steps?of():of()+'.to_vec()'
 }
 if(e.k==='lam'){
  const body=write(e.give,lang,0,cats),names=e.params.map(p=>named(p,lang)),free=e.amp||0
  if(kotlin)return e.params[0]==='it'&&!e.typed?'{ '+body+' }':'{ '+names.map(n=>n+(e.typed?': Int':'')).join(', ')+' -> '+body+' }'
  return java?(names.length>1?'('+names.join(', ')+')':names[0])+' -> '+body:'|'+names.map(n=>n+(e.typed?': i32':'')).join(', ')+'| '+body
 }
 if(e.k==='flow')return kotlin?of():link(e,lang,cats)
 if(e.k==='step')return link(e,lang,cats)+(kotlin?'':java?'\u0001.toList()':'\u0001.collect::<Vec<i32>>()')
 if(e.k==='end'){
  if(e.op==='list')return kotlin?of():link(e.of,lang,cats)+(java?'\u0001.toList()':'\u0001.collect::<Vec<i32>>()')
  const l=link(e.of,lang,cats,java&&['sum','max','min'].includes(e.op))+'\u0001.',init=e.init?write(e.init,lang,0,cats):null
  if(e.op==='count')return count(l+'count()')
  if(e.op==='sum')return l+(rust?'sum::<i32>()':'sum()')
  if(e.op==='max'||e.op==='min'){if(kotlin){const t=l+e.op+(init===null?'()':'OrNull() ?: '+write(e.init,lang,5,cats));return init!==null&&inside>4?'('+t+')':t}return l+e.op+'()'+(rust?init===null?'.unwrap()':'.unwrap_or('+init+')':init===null?'.getAsInt()':'.orElse('+init+')')}
  if(e.op==='any'||e.op==='all')return l+(java?e.op+'Match':e.op)+given(e.f,lang,cats)
  if(init===null&&!kotlin)throw Error('no direct translation')
  const f=given(e.f,lang,cats);return l+(kotlin?init===null?'reduce'+f:'fold('+init+')'+f:(java?'reduce(':'fold(')+init+', '+f.slice(1))
 }
 if(e.k==='do'){
  const o=of(),a=e.args.map(x=>write(x,lang,0,cats)),map=e.on==='map'
  switch(e.op){
   case 'size':return rust?count(o+'.len()'):o+(java?'.size()':'.size')
   case 'empty':return o+(rust?'.is_empty()':'.isEmpty()')
   case 'has':return o+(map?rust?'.contains_key(&':'.containsKey(':rust?'.contains(&':'.contains(')+(rust?write(e.args[0],lang,9,cats):a[0])+')'
   case 'at':return map?rust?o+'[&'+write(e.args[0],lang,9,cats)+']':o+(java?'.get(':'.getValue(')+a[0]+')':java?o+'.get('+a[0]+')':o+'['+at(e.args[0])+']'
   case 'look':return rust?'*'+o+'.get(&'+write(e.args[0],lang,9,cats)+').unwrap_or(&'+write(e.args[1],lang,9,cats)+')':o+'.getOrDefault('+a.join(', ')+')'
   case 'add':return o+(rust?e.on==='set'?'.insert(':'.push(':'.add(')+arg(e.args[0])+')'
   case 'put':return map?rust?o+'.insert('+a.join(', ')+')':java?o+'.put('+a.join(', ')+')':o+'['+a[0]+'] = '+a[1]:java?o+'.set('+a.join(', ')+')':o+'['+at(e.args[0])+'] = '+a[1]
   case 'removeAt':return o+(kotlin?'.removeAt(':'.remove(')+at(e.args[0])+')'
   case 'drop':return o+'.remove('+(rust?'&'+write(e.args[0],lang,9,cats):a[0])+')'
  }
 }
 if(e.k==='run'){
  const list=e.args.map((a,i)=>arg(a,e.refs?.[i]));if(lang==='rust'&&(e.cat||cats?.has(e.mine?'.'+e.name:e.name)))list.unshift('cat')
  if(kotlin&&!e.via&&e.args.at(-1)?.k==='lam'){const f=list.pop();return e.name+(list.length?'('+list.join(', ')+')':'')+' '+f}
  return (rust&&e.mine?'self.':'')+named(e.name,lang)+(java&&e.via?'.'+e.via:'')+'('+list.join(', ')+')'
 }
 if(e.k==='format'){
  if(lang==='rust')throw Error('text')
  if(lang==='kotlin'){const inner=e.args.map(a=>write(a,lang,0,cats));if(inner.some(a=>/["{}]/.test(a)))throw Error('text');let n=0;return JSON.stringify(e.text).replace(/\\u0000/g,()=>'${'+inner[n++]+'}')}
  const bits=e.text.split('\0');return '('+bits.flatMap((b,i)=>[...(b||!i?[JSON.stringify(b)]:[]),...(i<e.args.length?[write(e.args[i],lang,9,cats)]:[])]).join(' + ')+')'
 }
 if(e.k==='ask')return (e.who||'cat')+'.'+spell(e.name,lang)+'()'
 if(e.k==='await')return named(e.name,lang)+(kotlin?e.type==='nothing'?'.join()':'.await()':java?'.get()':'.join().unwrap()')
 if(e.k==='share'){
  const n=named(e.name,lang),a=e.arg?word(e.arg,lang,0,cats):'',seq='Ordering::SeqCst'
  return e.op==='take'?rust?named(inbox({name:e.name,out:cats?.boxes?.[e.name]}),lang)+'.recv().unwrap()':n+(java?'.take()':'.receive()'):e.op==='send'?n+(java?'.add(':'.send(')+a+')'+(rust?'.unwrap()':''):rust?n+{get:'.load('+seq,set:'.store('+a+', '+seq,add:'.fetch_add('+a+', '+seq}[e.op]+')':n+{get:'.get(',set:'.set(',add:'.addAndGet('}[e.op]+a+')'
 }
 if(e.k==='gear')return rust?'&'+(e.t==='count'?'AtomicI32::new('+word(e.value,lang,0,cats)+')':e.t==='lock'?'Mutex::new(())':'mpsc::channel::<i32>()'):java?'new '+(e.t==='count'?'AtomicInteger('+word(e.value,lang,0,cats)+')':e.t==='lock'?'Object()':'LinkedBlockingQueue<Integer>()'):e.t==='count'?'AtomicInteger('+word(e.value,lang,0,cats)+')':e.t==='lock'?'Mutex()':'Channel<Int>(Channel.UNLIMITED)'
 if(e.k==='not'){const a=write(e.a,lang,9,cats);return '!'+a}
 if(e.k==='bin'){const rank={'||':1,'&&':2,'==':3,'!=':3,'<':4,'>':4,'<=':4,'>=':4,'+':5,'-':5}[e.op]||6,left=write(e.a,lang,rank,cats),text=(rust&&e.op==='<'&&/ as (i32|usize)$/.test(left)?'('+left+')':left)+' '+e.op+' '+write(e.b,lang,rank+1,cats);return rank<inside?'('+text+')':text}
 if(e.k==='var')return (e.own&&(rust||e.shade)?rust?'self.':'this.':'')+named(e.name,lang)
 if(e.k==='str')return JSON.stringify(e.v)
 if(e.k==='num'||e.k==='bool')return String(e.v)
 throw Error('no direct translation')
}
// A chain without its end, opened the way each language opens it.
function link(e,lang,cats,ints){
 const rust=lang==='rust',java=lang==='java'
 if(e.k!=='step'){const base=word(e.k==='flow'?e.of:e,lang,9,cats);return base+(rust?'\u0001.iter().copied()':java?'\u0001.stream()'+(ints?'\u0001.mapToInt(n -> n)':''):'')}
 const one=ints&&e.op==='map'&&e.f.k==='lam',before=link(e.of,lang,cats)
 return before+'\u0001.'+(one?'mapToInt':e.op)+given(e.f,lang,cats,e.op==='filter')+(ints&&!one?'\u0001.mapToInt(n -> n)':'')
}
// The function that a step receives. Rust calls a named one inside a closure, because filter lends each number.
function given(f,lang,cats,loan){
 if(lang==='kotlin')return f.k==='lam'?' '+word(f,lang,0,cats):'('+word(f,lang,0,cats)+')'
 if(lang==='java')return '('+word(f,lang,0,cats)+')'
 const t=f.k==='lam'?word(f,lang,0,cats):'|n| '+word(f,lang,9,cats)+'(n)';return '('+(loan?t.replace('|','|&'):t)+')'
}
const named=(name,lang)=>lang==='rust'?snake(name):name
const typed={__proto__:null,kotlin:{int:'Int',bool:'Boolean',str:'String'},java:{int:'int',bool:'boolean',str:'String',nothing:'void'},rust:{int:'i32',bool:'bool',str:'&str'}}
// A loop written another way keeps its meaning only when nothing inside changes its limit.
const steady=(e,body,cats)=>{if(some(e,n=>n.k==='send'||n.k==='do'&&changes.includes(n.op)||n.k==='do'&&some(body,m=>m.k==='do'&&changes.includes(m.op)&&!(n.op==='size'&&n.on==='list'&&m.op==='put')&&m.of.name===n.of.name)))return false;const text=JSON.stringify(e);if(/"k":"(ask|share|await)"/.test(text)||[...text.matchAll(/"k":"run","name":"(\w+)"/g)].some(m=>cats.has(m[1])))return false;const inner=JSON.stringify(body);return ![...text.matchAll(/"k":"var","name":"(\w+)"/g)].some(m=>inner.includes('"k":"set","name":"'+m[1]+'"'))}
// The name of a type. lent: a parameter, which Rust receives as a loan.
function typeText(t,lang,lent,faces=[]){
 const rust=lang==='rust',one=typed[lang][t];if(one)return one
 if(t.startsWith('fn:')){const [,a,b]=t.split(':');return lang==='kotlin'?'('+typed.kotlin[a]+') -> '+typed.kotlin[b]:rust?'impl Fn('+typed.rust[a]+') -> '+typed.rust[b]:b==='bool'?'Predicate<Integer>':'Function<Integer, Integer>'}
 if(/^m?list:/.test(t)){const el=t.replace(/^m?list:/,'');if(lang==='kotlin'&&t[0]==='m')return 'MutableList<'+el+'>';return rust?(lent?'&[':'Vec<')+(faces.includes(el)?'Box<dyn '+el+'>':el)+(lent?']':'>'):'List<'+el+'>'}
 if(t==='list'||t==='mlist')return rust?lent?'&[i32]':'Vec<i32>':lang==='java'?'List<Integer>':t==='mlist'?'MutableList<Int>':'List<Int>'
 if(t==='set')return rust?(lent?'&':'')+'HashSet<i32>':lang==='java'?'Set<Integer>':'MutableSet<Int>'
 if(t==='map')return rust?(lent?'&':'')+'HashMap<i32, i32>':lang==='java'?'Map<Integer, Integer>':'MutableMap<Int, Int>'
 return !rust?t:faces.includes(t)?lent?'&dyn '+t:'Box<dyn '+t+'>':(lent?'&':'')+t
}
export function print(tree,lang){
 const lines=[],at=[],end=lang==='kotlin'?'':';',rust=lang==='rust',cats=movers(tree),faces=tree.filter(s=>s.k==='face').map(s=>s.name),classes=tree.filter(s=>s.k==='class')
 const type=new Proxy({},{get:(_,t)=>typeText(t,lang,false,faces)}),lent=t=>typeText(t,lang,true,faces),simple=t=>['int','bool','str'].includes(t)||t.startsWith('fn:')
 // What changes inside a collection or an object. Rust says it with mut, the others leave the variable as val.
 cats.boxes={};every(tree,n=>{if(n.k==='let'&&n.out)cats.boxes[n.name]=n.out})
 const moved=new Set(),reset=new Set(),grown=new Set(),deep=(name,on)=>shifts(name,on,classes)
 const sways=s=>s.k==='each'&&some(s.body,n=>n.k==='send'&&root(n.of).name===s.name&&deep(n.name,n.on))
 every(tree,n=>{if(n.k==='do'&&changes.includes(n.op))grown.add(n.of.name);if(n.k==='do'&&changes.includes(n.op)||n.k==='setf'||n.k==='send'&&deep(n.name,n.on))moved.add(root(n.of).name||n.of.name);if(sways(n)&&n.of.k==='var')moved.add(n.of.name);if(n.k==='set')reset.add(n.name)})
 const say=e=>word(e,lang,0,cats),need=ok=>{if(!ok)throw Error('no direct translation')}
 const put=(depth,text,node)=>{
  const pad='    '.repeat(depth),flat=text.replaceAll('\u0001','')
  // A long chain goes on in lines of its own.
  for(const [i,t] of (pad+flat).length>72&&text.split('\u0001').length>2?text.split('\u0001').entries():[[0,flat]]){lines.push(pad+(i?'    ':'')+t);at.push(node)}
 }
 const slot=x=>rust&&x.box?'Box::new('+say(x)+')':say(x)
 // for (int i = 9; i >= 0; i--) counts down. The other languages have a word for it.
 const fall=s=>s.k==='for'&&s.c.k==='bin'&&['>','>='].includes(s.c.op)&&s.c.a.name===s.init.name&&s.step.name===s.init.name&&s.step.op==='-'&&s.step.value.v===1&&steady(s.c.b,s.body,cats)&&{name:s.init.name,from:s.init.value,to:s.c.op==='>='?s.c.b:{k:'bin',op:'+',a:s.c.b,b:{k:'num',v:1}},body:s.body,at:s}
 // The counter of a repeat in Java must not hide a variable of the learner.
 const taken=new Set();every(tree,n=>{if(['let','each','range'].includes(n.k))taken.add(n.name);if(n.k==='fn')for(const p of n.params)taken.add(p.name)})
 const fnBody=new Set();every(tree,n=>{if(n.k==='fn')fnBody.add(n.body)})
 const cond=c=>lang==='rust'?say(c):'('+say(c)+')'
 // The name of the team, and the variables born inside it: a task of Rust takes those with move.
 let gang='',near_=new Set()
 const born=(x,out=new Set())=>{if(Array.isArray(x))for(const v of x)born(v,out);else if(x&&typeof x==='object'&&x.k!=='task'){if(['let','each','range'].includes(x.k))out.add(x.name);for(const v of Object.values(x))if(typeof v==='object')born(v,out)}return out}
 const walk=(body,d,loops,ret)=>{for(let s of body){
  if(s.k==='team'){
   gang=['team','crew','group'].find(n=>!taken.has(n));if(rust)gang=['s','t','scope'].find(n=>!taken.has(n));near_=born(s.body)
   put(d,lang==='kotlin'?'runBlocking(Dispatchers.Default) {':rust?`thread::scope(|${gang}| {`:`try (var ${gang} = Executors.newVirtualThreadPerTaskExecutor()) {`,s);walk(s.body,d+1,0,false);put(d,rust?'});':'}',null)
  }
  else if(s.k==='task'){
   const own=born([s.body]),far=rust&&some([s.body,s.give],n=>['var','share','guard'].includes(n.k)&&near_.has(n.name)&&!own.has(n.name)),name=s.name&&named(s.name,lang)
   const head=lang==='kotlin'?(name?'val '+name+' = ':'')+(s.give?'async {':'launch {'):rust?(name?'let '+name+' = ':'')+gang+'.spawn('+(far?'move ':'')+'||'+(s.give?'':' {'):(name?'var '+name+' = ':'')+gang+'.submit(() ->'+(s.give?'':' {')
   if(s.give)put(d,head+' '+say(s.give)+(lang==='kotlin'?' }':');'),s);else{put(d,head,s);walk(s.body,d+1,0,false);put(d,lang==='kotlin'?'}':'});',null)}
  }
  else if(s.k==='guard'){
   put(d,lang==='kotlin'?s.name+'.withLock {':rust?'{':'synchronized ('+s.name+') {',s);if(rust)put(d+1,'let _guard = '+named(s.name,lang)+'.lock().unwrap();',s);walk(s.body,d+1,loops,false);put(d,'}',null)
  }
  else if(s.k==='share'||s.k==='await')put(d,say(s)+end,s)
  else if(s.k==='let'&&s.value.k==='gear')put(d,(lang==='kotlin'?'val '+s.name:rust?'let '+(s.value.t==='mail'?'('+named(s.name,lang)+', '+named(inbox(s),lang)+')':named(s.name,lang)):'final '+{count:'AtomicInteger',lock:'Object',mail:'LinkedBlockingQueue<Integer>'}[s.value.t]+' '+s.name)+' = '+say(s.value)+end,s)
  else if(s.k==='call')put(d,(s.who||'cat')+'.'+spell(s.name,lang)+'('+(s.arg?say(s.arg):'')+')'+end,s)
  else if(s.k==='run'||s.k==='do'||s.k==='send')put(d,say(s)+end,s)
  else if(s.k==='let'){
   need(s.type);const big=!simple(s.type),mut=big&&s.type!=='size'&&s.type!=='long'?rust?moved.has(s.name)||reset.has(s.name):reset.has(s.name):s.mut,kind=type[{size:'int',long:'int'}[s.type]||s.type]
   const said=big&&(faces.includes(s.type)||/^m?list:/.test(s.type)&&(rust||lang==='java'||s.value.k!=='make'||s.value.items.length)||rust&&s.value.k==='make'&&!s.value.items.length)?': '+kind:''
   put(d,{kotlin:(mut?'var ':'val ')+s.name+said,java:(mut?'':'final ')+kind+' '+s.name,rust:'let '+(mut?'mut ':'')+named(s.name,lang)+said}[lang]+' = '+slot(s.value)+end,s)
  }
  else if(s.k==='set')put(d,say({k:'var',name:s.name,own:s.own,shade:s.shade})+' '+s.op+'= '+slot(s.value)+end,s)
  else if(s.k==='setf')put(d,say(s.of)+'.'+named(s.name,lang)+' '+s.op+'= '+slot(s.value)+end,s)
  else if(s.k==='class')klass(s)
  else if(s.k==='face'){
   put(0,(rust?'trait ':'interface ')+s.name+' {',s)
   for(const m of s.sigs)put(1,head({...m,me:deep(m.name,s.name)?'mut':'ref'},true)+end,s)
   put(0,'}',null);put(0,'',null)
  }
  else if(s.k==='each'){
   const n=named(s.name,lang),chain=['step','flow'].includes(s.of.k),el=/^m?list:/.test(s.of.type)
   const sway=rust&&sways(s),of=rust&&chain?link(s.of,lang,cats):say(s.of),loan=rust&&!chain&&s.of.k==='var'
   put(d,lang==='kotlin'?`for (${n} in ${of}) {`:rust?`for ${loan&&!object(s)?'&':''}${n} in ${loan&&!s.lent?sway?'&mut ':'&':''}${of} {`:`for (${object(s)||'int'} ${n} : ${of}) {`,s);walk(s.body,d+1,loops,ret);put(d,'}',null)
  }
  else if(s.k==='print'){
   const f=s.value.k==='format'?s.value:null,mark=a=>a.list?'{:?}':'{}';let n=0
   put(d,lang==='kotlin'?'println('+say(s.value)+')':lang==='java'?'System.out.println('+say(s.value).replace(/^\((.*)\)$/,f?'$1':'$&')+');':f?'println!('+[JSON.stringify(f.text).replace(/\\u0000/g,()=>mark(f.args[n++])),...f.args.map(say)].join(', ')+');':'println!("'+mark(s.value)+'", '+say(s.value)+');',s)
  }
  else if(s.k==='return')put(d,lang==='rust'&&ret&&s===body.at(-1)&&loops===0&&s.value&&fnBody.has(body)?slot(s.value):'return'+(s.value?' '+slot(s.value):'')+end,s)
  else if(s.k==='break'||s.k==='continue')put(d,s.k+end,s)
  else if(s.k==='fn'){
   put(d,head(s)+' {',s);walk(s.body,d+1,0,s.ret!=='nothing');put(d,'}',null);put(0,'',null)
  }
  else if(s.down||lang!=='java'&&fall(s)){
   s=s.down?s:fall(s);const v=named(s.name,lang),a=say(s.from),b=word(s.to,lang,5,cats)
   put(d,lang==='kotlin'?`for (${v} in ${a} downTo ${b}) {`:rust?`for ${v} in (${b}..=${a}).rev() {`:`for (int ${v} = ${a}; ${v} >= ${b}; ${v}--) {`,s);walk(s.body,d+1,loops,ret);put(d,'}',null)
  }
  else if(s.k==='range'||s.k==='for'){
   let q=s
   if(s.k==='for'&&lang!=='java'){need(s.c.k==='bin'&&['<','<='].includes(s.c.op)&&s.c.a.name===s.init.name&&s.step.name===s.init.name&&s.step.op==='+'&&s.step.value.v===1&&steady(s.c.b,s.body,cats)&&steady(s.c.a,s.body,cats));q={name:s.init.name,from:s.init.value,to:s.c.b,open:s.c.op==='<',body:s.body}}
   if(s.k==='for'&&lang==='java')put(d,`for (${type[s.init.type]} ${s.init.name} = ${say(s.init.value)}; ${say(s.c)}; ${s.step.name}${s.step.op&&s.step.value.v===1?s.step.op.repeat(2):` ${s.step.op}= ${say(s.step.value)}`}) {`,s)
   else{const v=named(q.name,lang),a=say(q.from),b=word(q.to,lang,5,cats);if(lang==='java')need(steady(q.to,q.body,cats));put(d,lang==='kotlin'?`for (${v} in ${a}${q.open?' until ':'..'}${b}) {`:lang==='java'?`for (int ${v} = ${a}; ${v} ${q.open?'<':'<='} ${b}; ${v}++) {`:`for ${v} in ${a}${q.open?'..':'..='}${b} {`,s)}
   walk(s.body,d+1,loops,ret);put(d,'}',null)
  }
  else if(s.k==='while'){put(d,'while '+cond(s.c)+' {',s);walk(s.body,d+1,loops,ret);put(d,'}',null)}
  else if(s.k==='repeat'){const n=say(s.n),i=[...'ijkmn'].filter(c=>!taken.has(c))[loops]||'i'+loops;if(lang==='java')need(steady(s.n,s.body,cats));put(d,lang==='kotlin'?`repeat(${n}) {`:lang==='java'?`for (int ${i} = 0; ${i} < ${n}; ${i}++) {`:`for _ in 0..${n} {`,s);walk(s.body,d+1,loops+1,ret);put(d,'}',null)}
  else if(s.k==='if'){
   put(d,'if '+cond(s.c)+' {',s);walk(s.then,d+1,loops,ret);let o=s.else
   while(o?.length===1&&o[0].k==='if'){put(d,'} else if '+cond(o[0].c)+' {',o[0]);walk(o[0].then,d+1,loops,ret);o=o[0].else}
   if(o?.length){put(d,'} else {',null);walk(o,d+1,loops,ret)}
   put(d,'}',null)
  }
  else need(false)
 }}
 walk(tree,0,0);return {text:lines.join('\n'),at}
 // The class of what a for visits, when it is not a number.
 function object(s){const of=s.of.k==='var'&&!s.of.own?[...lets(s.of.name)][0]:s.of.own?classes.flatMap(c=>c.fields).find(f=>f.name===s.of.name)?.type:s.of.type;return /^m?list:/.test(of)?of.replace(/^m?list:/,''):''}
 function* lets(name){const found=[];every(tree,n=>{if(n.k==='let'&&n.name===name)found.push(n.type);if(n.k==='fn')for(const p of n.params)if(p.name===name)found.push(p.type)});yield* found}
 // The first line of a function. m.me: it belongs to an object.
 function head(m,bare,open){
  const ps=m.params.map(p=>lang==='java'?type[p.type]+' '+p.name:named(p.name,lang)+': '+(p.kept?type[p.type]:lent(p.type))),gives=m.ret!=='nothing'
  if(rust&&m.me){if(cats.has('.'+m.name))ps.unshift('cat: &mut Cat');ps.unshift(m.me==='mut'?'&mut self':'&self')}else if(rust&&cats.has(m.name))ps.unshift('cat: &mut Cat')
  const h=named(m.name,lang)+'('+ps.join(', ')+')'
  return lang==='java'?(m.me?open||'':'static ')+type[m.ret]+' '+h:lang==='kotlin'?(open||'')+'fun '+h+(gives?': '+type[m.ret]:''):'fn '+h+(gives?' -> '+type[m.ret]:'')
 }
 function klass(c){
  const sigs=tree.find(s=>s.k==='face'&&s.name===c.of)?.sigs.map(m=>m.name)||[],gets=c.fields.filter(f=>!f.value),sets=c.fields.filter(f=>f.value)
  const inside=(m,d)=>{put(d,head({...m,me:deep(m.name,c.name)?'mut':'ref'},false,sigs.includes(m.name)?lang==='java'?'public ':'override ':m.hidden&&!rust?'private ':'')+' {',m);walk(m.body,d+1,0,m.ret!=='nothing');put(d,'}',null)}
  const spaced=(list,first)=>list.forEach((m,i)=>{if(i||first)put(0,'',null);inside(m,1)})
  if(lang==='kotlin'){
   const open='class '+c.name+(gets.length?'('+gets.map(f=>(f.hidden?'private ':'')+(f.mut&&(simple(f.type)||reset.has(f.name))?'var ':'val ')+f.name+': '+type[/^mlist:/.test(f.type)&&!grown.has(f.name)?f.type.slice(1):f.type]).join(', ')+')':'')+(c.of?' : '+c.of:'')
   if(!sets.length&&!c.body.length){put(0,open,c);return put(0,'',null)}
   put(0,open+' {',c);for(const f of sets)put(1,(f.hidden?'private ':'')+(f.mut&&(simple(f.type)||reset.has(f.name))?'var ':'val ')+f.name+' = '+say(f.value),c);spaced(c.body,sets.length);put(0,'}',null);return put(0,'',null)
  }
  if(lang==='java'){
   put(0,'static class '+c.name+(c.of?' implements '+c.of:'')+' {',c)
   for(const f of c.fields)put(1,(f.hidden?'private ':'')+(f.mut&&(simple(f.type)||reset.has(f.name))?'':'final ')+type[f.type]+' '+f.name+(f.value?' = '+say(f.value):'')+';',c)
   if(gets.length){put(0,'',null);put(1,c.name+'('+gets.map(f=>type[f.type]+' '+f.name).join(', ')+') {',c);for(const f of gets)put(2,'this.'+f.name+' = '+f.name+';',c);put(1,'}',null)}
   spaced(c.body,c.fields.length);put(0,'}',null);return put(0,'',null)
  }
  if(!c.fields.length)put(0,'struct '+c.name+';',c);else{put(0,'struct '+c.name+' {',c);for(const f of c.fields)put(1,named(f.name,lang)+': '+type[f.type]+',',c);put(0,'}',null)}
  put(0,'',null)
  const own=c.body.filter(m=>!sigs.includes(m.name)),kept=c.body.filter(m=>sigs.includes(m.name))
  if(own.length||c.fields.length){
   put(0,'impl '+c.name+' {',c)
   if(c.fields.length){put(1,'fn new('+gets.map(f=>named(f.name,lang)+': '+type[f.type]).join(', ')+') -> '+c.name+' {',c);put(2,c.name+' { '+c.fields.map(f=>named(f.name,lang)+(f.value?': '+say(f.value):'')).join(', ')+' }',c);put(1,'}',null)}
   spaced(own,c.fields.length);put(0,'}',null);put(0,'',null)
  }
  if(c.of){put(0,'impl '+c.of+' for '+c.name+' {',c);spaced(kept);put(0,'}',null);put(0,'',null)}
 }
}
// The blocks understand calls, if, while and counted repeats. Anything else stays as code.
export function toBlocks(tree){
 const uses=(x,name)=>new RegExp('"k":"(var|set)","name":"'+name+'"').test(JSON.stringify(x))
 const one=s=>{
  if(s.k==='call'&&!s.arg)return {k:'call',name:s.name}
  if(s.k==='if'&&terms(s.c))return {k:'if',c:condition(terms(s.c)),then:s.then.map(one),else:s.else?.map(one)||null}
  if(s.k==='while'&&terms(s.c))return {k:'while',c:condition(terms(s.c)),body:s.body.map(one)}
  if(s.k==='repeat'&&s.n.k==='num')return {k:'repeat',n:s.n,body:s.body.map(one)}
  if(s.k==='range'&&s.from.k==='num'&&s.to.k==='num'&&!uses(s.body,s.name))return {k:'repeat',n:{k:'num',v:Math.max(0,s.to.v-s.from.v+(s.open?0:1))},body:s.body.map(one)}
  if(s.k==='for'&&s.init.value.k==='num'&&s.c.k==='bin'&&['<','<='].includes(s.c.op)&&s.c.a.name===s.init.name&&s.c.b.k==='num'&&s.step.name===s.init.name&&s.step.op==='+'&&s.step.value.v===1&&!uses(s.body,s.init.name))return {k:'repeat',n:{k:'num',v:Math.max(0,s.c.b.v-s.init.value.v+(s.c.op==='<='?1:0))},body:s.body.map(one)}
  throw Error('blocks')
 }
 try{return tree.map(one)}catch{return null}
}
// A condition as a row of simple questions: [{q,not,join}]. "and" binds before "or", as in the languages.
export function terms(c){
 const out=[],lit=(e,join)=>{if(e.k==='ask'&&api[e.name][0]==='ask')out.push({q:e.name,not:false,join});else if(e.k==='not'&&e.a.k==='ask')out.push({q:e.a.name,not:true,join});else throw 0}
 const and=(e,join)=>{if(e.k==='bin'&&e.op==='&&'){and(e.a,join);and(e.b,'&&')}else lit(e,join)},or=(e,join)=>{if(e.k==='bin'&&e.op==='||'){or(e.a,join);or(e.b,'||')}else and(e,join)}
 try{or(c,'');return out}catch{return null}
}
export function condition(list){
 const lit=t=>t.not?{k:'not',a:{k:'ask',name:t.q}}:{k:'ask',name:t.q},groups=[]
 for(const t of list)t.join==='&&'&&groups.length?groups.at(-1).push(lit(t)):groups.push([lit(t)])
 const fold=(a,op)=>a.reduce((x,y)=>({k:'bin',op,a:x,b:y}))
 return fold(groups.map(g=>fold(g,'&&')),'||')
}
export const size=tree=>tree.reduce((n,s)=>n+1+size(s.then||[])+size(s.else||[])+size(s.body||[]),0)
