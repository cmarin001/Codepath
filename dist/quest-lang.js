// Kotlin, Java and Rust for the adventure: the part of each language that the levels teach.
// Learner code is parsed into a tree and walked. It never becomes JavaScript, so it can only reach the game.
export const languages={kotlin:'Kotlin',java:'Java',rust:'Rust'}
// name: [kind, English, Spanish]. Kinds: do acts, ask answers true or false, num answers a number. say is the only one that takes a value.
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
 isOnSign:['ask','there is a sign on this square','hay un letrero en esta casilla'],isAtGuard:['ask','the guard is here','el guardia está aquí'],
 isRaining:['ask','it is raining','está lloviendo'],isNight:['ask','it is night','es de noche'],isLanternLit:['ask','the lantern is lit','el farol está encendido']
}
const snake=s=>s.replace(/[A-Z]/g,c=>'_'+c.toLowerCase()),spell=(name,lang)=>lang==='rust'?snake(name):name
export const nameIn=spell
const fault=(line,text)=>Object.assign(Error(text),{line,text})
const words={kotlin:'val var if else while for in until repeat true false break continue fun return',java:'int boolean String final if else while for true false break continue void static public class return',rust:'let mut if else while for in loop true false break continue fn return'}

export function tokens(code,lang){
 const out=[],keys=new Set(words[lang].split(' '))
 const re=/(\n)|([ \t\r]+)|(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*")|(\d+)|([A-Za-z_]\w*!?)|(\.\.=|\.\.<|\.\.|&&|\|\||==|!=|<=|>=|\+\+|--|->|&|\+=|-=|\*=|[-+*\/%<>=!(){};:,.])|([\s\S])/g
 let line=1
 for(const m of code.matchAll(re)){
  let [t]=m,k=m[1]?'nl':m[2]?'space':m[3]?'note':m[4]?'str':m[5]?'num':m[6]?'id':m[7]?'op':'bad'
  if(t==='&'&&lang!=='rust')k='bad'
  // "!" belongs to println!, never to a name such as x!=y.
  if(k==='id'&&t.endsWith('!')&&t!=='println!'){out.push({k:keys.has(t.slice(0,-1))?'key':'id',t:t.slice(0,-1),line});k='op';t='!'}
  out.push({k:k==='id'&&keys.has(t)?'key':k,t,line});line+=t.split('\n').length-1
 }
 for(let i=0;i<out.length-1;i++)if(out[i].t==='!'&&out[i].k==='op'&&out[i+1].t==='='){out[i].t='!=';out.splice(i+1,1)}
 return out
}
const near=(word,list)=>{
 const far=(a,b)=>{let row=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next}return row[b.length]}
 return list.map(x=>[far(word.toLowerCase().replaceAll('_',''),x.toLowerCase().replaceAll('_','')),x]).sort((a,b)=>a[0]-b[0]).find(x=>x[0]<=4)?.[1]
}

export function parse(code,lang){
 if(code.length>8000)throw fault(1,'This program is longer than 8,000 characters. Shorten it.|Este programa pasa de 8.000 caracteres. Acórtalo.')
 const list=tokens(code,lang).filter(t=>t.k!=='space'&&t.k!=='note'),bad=list.find(t=>t.k==='bad')
 if(bad)throw fault(bad.line,`I don’t know the character ${bad.t}|No conozco el carácter ${bad.t}`)
 let i=0,depth=0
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
 const test=()=>{if(lang==='rust')return expr();need('(','The condition goes inside ( )|La condición va entre ( )');const c=expr();need(')');return c}
 const ident=()=>{const t=next();if(t.k!=='id')throw fault(t.line,`I expected a name and found ${t.t||'the end'}|Esperaba un nombre y encontré ${t.t||'el final'}`);return t.t}
 const jvmType=()=>['int','boolean','String'].includes(peek().t)
 function simple(){ // an assignment or a call, without its ending
  const t=peek()
  if(t.t==='cat'||t.t==='println'||t.t==='println!'||t.t==='System')return call()
  if(t.k==='op'&&(t.t==='++'||t.t==='--')){next();return {k:'set',name:ident(),op:t.t[0],value:{k:'num',v:1},line:t.line}}
  const name=ident(),op=next()
  if(op.t==='++'||op.t==='--'){if(lang==='rust')throw fault(op.line,`Rust has no ${op.t}. Write ${name} ${op.t[0]}= 1|Rust no tiene ${op.t}. Escribe ${name} ${op.t[0]}= 1`);return {k:'set',name,op:op.t[0],value:{k:'num',v:1},line:t.line}}
  if(['=','+=','-=','*='].includes(op.t))return {k:'set',name,op:op.t==='='?'':op.t[0],value:expr(),line:t.line}
  if(op.t==='(')return use(name,t.line)
  throw fault(t.line,`I don’t understand ${name} here|No entiendo ${name} aquí`)
 }
 // The values between the brackets of a call. Rust also hands over the cat, first.
 function use(name,line){
  const args=[];let cat=false
  if(lang==='rust'&&at('cat')&&!/^\.$/.test(list.slice(i).filter(x=>x.k!=='nl')[1]?.t)){next();cat=true;if(!at(')'))need(',')}
  while(!at(')')){args.push(expr());if(!eat(','))break}
  need(')');return {k:'run',name,args,line,...(cat?{cat}:{})}
 }
 const spelled=n=>Object.keys(api).find(a=>spell(a,lang)===n)
 function call(){
  const t=next()
  if(t.t==='System'){for(const x of ['.','out','.','println'])need(x)}
  if(t.t!=='cat'){
   need('(');let value={k:'str',v:''}
   if(lang==='rust'){
    const f=next();if(f.k!=='str')throw fault(f.line,'println! starts with a text: println!("{}", x)|println! empieza con un texto: println!("{}", x)')
    const args=[];while(eat(','))args.push(expr());
    // {} takes the next value and {name} takes a variable. Both become the same mark.
    const all=[];let n=0;const text=unquote(f.t).replace(/\{(\w*)\}/g,(_,v)=>{all.push(v?{k:'var',name:v,line:t.line}:args[n++]);return '\0'})
    if(n!==args.length)throw fault(t.line,`The text has ${n} {} for ${args.length} values|El texto tiene ${n} {} para ${args.length} valores`)
    value={k:'format',text,args:all,line:t.line}
   }else if(!at(')'))value=expr()
   need(')');return {k:'print',value,line:t.line}
  }
  return {...member(t),k:'call'}
 }
 function member(t){
  need('.');const n=next(),name=spelled(n.t)
  if(!name){const idea=near(n.t,Object.keys(api).map(a=>spell(a,lang)));throw fault(n.line,`cat has no ${n.t}().${idea?` Did you mean ${idea}()?`:''}|cat no tiene ${n.t}().${idea?` ¿Querías decir ${idea}()?`:''}`)}
  need('(',`Add () to do it: cat.${n.t}()|Agrega () para hacerlo: cat.${n.t}()`);
  if(api[name][3]){if(at(')'))throw fault(n.line,`${n.t}() needs a value: cat.${n.t}(3)|${n.t}() necesita un valor: cat.${n.t}(3)`);const arg=expr();need(')');return {name,arg,line:t.line}}
  if(!at(')'))throw fault(n.line,`${n.t}() takes nothing inside the brackets. Repeat it with a loop.|${n.t}() no lleva nada entre paréntesis. Repítela con un ciclo.`);need(')')
  return {name,line:t.line}
 }
 const typeName=()=>{const t=next(),name=t.t==='&'?next().t:t.t,type=types[name];if(!type)throw fault(t.line,`I don’t know the type ${name}. Use ${{kotlin:'Int, Boolean or String|No conozco el tipo '+name+'. Usa Int, Boolean o String',java:'int, boolean or String|No conozco el tipo '+name+'. Usa int, boolean o String',rust:'i32 or bool|No conozco el tipo '+name+'. Usa i32 o bool'}[lang]}`);return type}
 function method(){
  const line=peek().line;let ret,cat=false;const params=[]
  if(lang==='java'){while(['public','static'].includes(peek().t))next();ret=eat('void')?'nothing':typeName()}else next()
  const name=ident();need('(')
  while(!at(')')){
   if(lang==='java'){const type=typeName();params.push({name:ident(),type})}
   else{const p=ident();need(':',`Write the type of ${p}|Escribe el tipo de ${p}`);if(lang==='rust'&&p==='cat'){need('&');need('mut');if(next().t!=='Cat')throw fault(line,'The cat travels as cat: &mut Cat|El gato viaja como cat: &mut Cat');cat=true}else params.push({name:p,type:typeName()})}
   if(!eat(','))break
  }
  need(')')
  if(new Set(params.map(p=>p.name)).size<params.length)throw fault(line,'Two parameters have the same name|Dos parámetros tienen el mismo nombre')
  if(lang==='kotlin'){
   if(eat(':'))ret=typeName()
   if(eat('=')){const value=expr();stop(line);return {k:'fn',name,params,ret,line,body:[{k:'return',value,line}]}}
  }
  if(lang==='rust'&&eat('->'))ret=typeName()
  ret??='nothing'
  return {k:'fn',name,params,ret,line,...(cat?{cat}:{}),body:block(lang==='rust'&&ret!=='nothing')}
 }
 const isMethod=()=>{if(lang!=='java')return at(lang==='rust'?'fn':'fun');const [a,b,c]=list.slice(i).filter(x=>x.k!=='nl');return ['public','static','void'].includes(a?.t)||jvmType()&&b?.k==='id'&&c?.t==='('}
 function statement(tail){
  const t=peek(),line=t.line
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
    need('(');const init=declare();need(';');const c=expr();need(';');const step=simple();need(')')
    return {k:'for',init,c,step,body:body(),line}
   }
   if(lang==='kotlin')need('(')
   const name=ident();need('in');const from=sum(),op=next()
   if(!(lang==='rust'?['..','..=']:['..','..<','until']).includes(op.t))throw fault(op.line,'A range looks like 1..3|Un rango se escribe 1..3')
   const to=sum();if(lang==='kotlin')need(')')
   return {k:'range',name,from,to,open:op.t==='until'||op.t==='..<'||lang==='rust'&&op.t==='..',body:body(),line}
  }
  if(t.t==='break'||t.t==='continue'){next();stop(line);return {k:t.t,line}}
  if(t.t==='return'){next();const none=at(';')||at('}')||lang==='kotlin'&&(!list[i]||list[i].k==='nl'),value=none?null:expr();stop(line);return {k:'return',value,line}}
  if(isMethod())throw fault(line,'Write each function outside, not inside another block.|Escribe cada función por fuera, no dentro de otro bloque.')
  if(lang==='kotlin'?t.t==='val'||t.t==='var':lang==='rust'?t.t==='let':jvmType()||t.t==='final'){const s=declare();stop(line);return s}
  if(t.t==='else')throw fault(line,'This else has no if before it|Este else no tiene un if antes')
  if(t.t==='}')throw fault(line,'There is one } too many|Sobra una }')
  if(t.k==='key')throw fault(line,`This level doesn’t use ${t.t}|Este nivel no usa ${t.t}`)
  const s=simple();stop(line);return s
 }
 function declare(){
  const t=next(),line=t.line;let mut=lang!=='rust'&&t.t!=='val'&&t.t!=='final',type
  if(lang==='java'){type=t.t==='final'?next().t:t.t;if(!['int','boolean','String'].includes(type))throw fault(line,'A variable starts with its type: int, boolean or String|Una variable empieza con su tipo: int, boolean o String')}
  if(lang==='rust')mut=eat('mut')
  const name=ident()
  if(lang!=='java'&&eat(':'))type=next().t
  need('=');return {k:'let',name,mut,type:types[type],value:expr(),line}
 }
 const chain=(sub,ops)=>()=>{let a=sub();while(ops.includes(peek().t)&&peek().k==='op'&&(lang!=='kotlin'||list[i].k!=='nl'||ops[0]==='&&'||ops[0]==='||')){const op=next();a={k:'bin',op:op.t,a,b:sub(),line:op.line}}return a}
 function unary(){
  const t=peek()
  if(eat('!'))return {k:'not',a:unary(),line:t.line}
  if(eat('-'))return {k:'bin',op:'-',a:{k:'num',v:0},b:unary(),line:t.line}
  if(eat('(')){const e=expr();need(')');return e}
  next()
  if(t.k==='num'){if(+t.t>2147483647)throw fault(t.line,'That number is too big|Ese número es demasiado grande');return {k:'num',v:+t.t}}
  if(t.t==='true'||t.t==='false')return {k:'bool',v:t.t==='true'}
  if(t.k==='str'){
   const v=unquote(t.t)
   if(lang!=='kotlin'||!v.includes('$'))return {k:'str',v}
   const args=[];return {k:'format',text:v.replace(/\$(?:\{(\w+)\}|([A-Za-z_]\w*))/g,(_,a,b)=>{args.push({k:'var',name:a||b,line:t.line});return '\0'}),args,line:t.line}
  }
  if(t.t==='cat')return {...member(t),k:'ask'}
  if(t.k==='id'){if(at('(')&&list[i].k!=='nl'){next();return use(t.t,t.line)}return {k:'var',name:t.t,line:t.line}}
  throw fault(t.line,t.t?`I don’t understand ${t.t} here|No entiendo ${t.t} aquí`:'The program ends in the middle of an instruction|El programa termina a mitad de una instrucción')
 }
 const product=chain(unary,['*','/','%']),sum=chain(product,['+','-']),order=chain(sum,['<','>','<=','>=']),same=chain(order,['==','!=']),both=chain(same,['&&']),expr=chain(both,['||'])
 let program=[]
 while(peek().k!=='end')program.push(isMethod()?method():statement())
 // A complete program may wrap everything in main.
 const main=program.find(s=>s.k==='fn'&&s.name==='main')
 if(main){const loose=program.find(s=>s.k!=='fn'&&s.k!=='none');if(loose)throw fault(loose.line,'Everything goes inside main|Todo va dentro de main');program=[...program.filter(s=>s!==main),...main.body]}
 const clean=b=>b.filter(s=>s.k!=='none').map(s=>{for(const k of ['then','else','body'])if(s[k])s[k]=clean(s[k]);return s})
 const tree=clean(program);check(tree,lang);return tree
}
const types={int:'int',Int:'int',i32:'int',boolean:'bool',Boolean:'bool',bool:'bool',String:'str',str:'str'}
const unquote=s=>s.slice(1,-1).replace(/\\(.)/g,(_,c)=>c==='n'?'\n':c)

// What a compiler would refuse: unknown names, changed constants and values of the wrong type.
function check(tree,lang){
 const kinds={int:'a number|un número',bool:'true or false|verdadero o falso',str:'a text|un texto',nothing:'nothing|nada'}
 const want=(type,e,scope,line)=>{const got=typeOf(e,scope,line);if(got!==type){const [a,b]=kinds[type].split('|'),[c,d]=kinds[got].split('|');throw fault(e.line||line,`This needs ${a}, but it gets ${c}|Aquí se necesita ${b}, pero llega ${d}`)}}
 const fns=Object.create(null),deep=[];let outside=Object.create(null),inside=null
 for(const f of tree)if(f.k==='fn'){if(fns[f.name])throw fault(f.line,`There are two functions called ${f.name}|Hay dos funciones llamadas ${f.name}`);if(Object.keys(api).some(a=>spell(a,lang)===f.name))throw fault(f.line,`cat already has ${f.name}. Choose another name.|cat ya tiene ${f.name}. Elige otro nombre.`);fns[f.name]=f}
 const find=(name,scope,line)=>{const v=scope[name];if(!v)throw fault(line,inside&&outside[name]?`${name} lives outside this function. Receive it as a parameter.|${name} vive fuera de esta función. Recíbela como parámetro.`:`${name} does not exist yet|${name} todavía no existe`);return v}
 const room=f=>Object.assign(Object.create(null),Object.fromEntries(f.params.map(p=>[p.name,{type:p.type,mut:lang==='java'}])))
 // A short Kotlin function takes its type from its expression.
 const gives=f=>{if(!f.ret){if(deep.includes(f))throw fault(f.line,`Write what ${f.name} returns: fun ${f.name}(…): Int|Escribe qué devuelve ${f.name}: fun ${f.name}(…): Int`);deep.push(f);const was=inside;inside=f;f.ret=typeOf(f.body[0].value,room(f),f.line);inside=was;deep.pop()}return f.ret}
 function runs(e,scope,line){
  const f=fns[e.name]
  if(!f){const own=Object.keys(api).find(a=>spell(a,lang)===e.name),idea=near(e.name,Object.keys(fns));throw fault(line,own?`Say who does it: cat.${e.name}()|Di quién lo hace: cat.${e.name}()`:`There is no function called ${e.name}.${idea?` Did you mean ${idea}?`:''}|No hay una función llamada ${e.name}.${idea?` ¿Querías decir ${idea}?`:''}`)}
  if(lang==='rust'&&!!f.cat!==!!e.cat)throw fault(line,f.cat?`${e.name} uses the cat, so hand it over first: ${e.name}(cat${f.params.length?', …':''})|${e.name} usa el gato, así que pásalo primero: ${e.name}(cat${f.params.length?', …':''})`:`${e.name} does not receive the cat|${e.name} no recibe el gato`)
  if(e.args.length!==f.params.length)throw fault(line,`${e.name} needs ${f.params.length} ${f.params.length===1?'value':'values'} and gets ${e.args.length}|${e.name} necesita ${f.params.length} ${f.params.length===1?'valor':'valores'} y recibe ${e.args.length}`)
  if(lang==='rust'&&e.cat&&e.args.some(a=>/"k":"ask"|"cat":true/.test(JSON.stringify(a))))throw fault(line,'Save the answer in a variable first. Rust does not lend the cat twice at once.|Guarda primero la respuesta en una variable. Rust no presta el gato dos veces a la vez.')
  e.args.forEach((a,i)=>want(f.params[i].type,a,scope,line));return gives(f)
 }
 // Every road through a function with an answer must reach a return.
 const ends=body=>{const s=body.at(-1);return !!s&&(s.k==='return'||s.k==='if'&&!!s.else&&ends(s.then)&&ends(s.else)||s.k==='while'&&s.c.k==='bool'&&s.c.v&&!/"k":"break"/.test(JSON.stringify(s.body)))}
 function typeOf(e,scope,line=e.line){
  if(e.k==='num')return 'int';if(e.k==='bool')return 'bool';if(e.k==='str')return 'str'
  if(e.k==='var')return find(e.name,scope,e.line).type
  if(e.k==='ask')return {ask:'bool',num:'int',do:'nothing'}[api[e.name][0]]
  if(e.k==='run')return runs(e,scope,line)
  if(e.k==='not'){want('bool',e.a,scope,line);return 'bool'}
  if(e.k==='format'){for(const a of e.args)if(typeOf(a,scope,line)==='nothing')want('int',a,scope,line);return 'str'}
  if(e.op==='&&'||e.op==='||'){want('bool',e.a,scope,line);want('bool',e.b,scope,line);return 'bool'}
  if(e.op==='=='||e.op==='!='){want(typeOf(e.a,scope,line),e.b,scope,line);return 'bool'}
  if(e.op==='+'&&lang!=='rust'&&typeOf(e.a,scope,line)==='str'){typeOf(e.b,scope,line);return 'str'}
  if(e.op==='+'&&lang==='java'&&typeOf(e.b,scope,line)==='str')return 'str'
  want('int',e.a,scope,line);want('int',e.b,scope,line);return ['<','>','<=','>='].includes(e.op)?'bool':'int'
 }
 const walk=(body,outer,loop)=>{
  const scope=Object.create(outer)
  for(const s of body){
   if(s.k==='call'&&s.arg)want('int',s.arg,scope,s.line)
   if(s.k==='run')runs(s,scope,s.line)
   if(s.k==='return'){
    if(!inside)throw fault(s.line,'return only works inside a function|return solo funciona dentro de una función')
    const give=gives(inside)
    if(s.value&&give==='nothing')throw fault(s.line,`${inside.name} returns a value but does not say its type|${inside.name} devuelve un valor pero no dice su tipo`)
    if(!s.value&&give!=='nothing')throw fault(s.line,'This return needs a value|Este return necesita un valor')
    if(s.value)want(give,s.value,scope,s.line)
   }
   if(s.k==='call'&&api[s.name][0]!=='do')throw fault(s.line,api[s.name][0]==='num'?`${spell(s.name,lang)}() gives a number. Save it in a variable or use it in a calculation.|${spell(s.name,lang)}() da un número. Guárdalo en una variable o úsalo en un cálculo.`:`${spell(s.name,lang)}() is a question. Use its answer in an if or a while.|${spell(s.name,lang)}() es una pregunta. Usa su respuesta en un if o un while.`)
   if(s.k==='let'){const type=typeOf(s.value,scope,s.line);if(type==='nothing')want('int',s.value,scope,s.line);if(s.type&&s.type!==type)want(s.type,s.value,scope,s.line);if(Object.hasOwn(scope,s.name)&&lang!=='rust'||lang==='java'&&scope[s.name])throw fault(s.line,`${s.name} already exists|${s.name} ya existe`);s.type=type;scope[s.name]={type,mut:s.mut};if(!inside)outside[s.name]=true}
   if(s.k==='set'){const v=find(s.name,scope,s.line);if(!v.mut)throw fault(s.line,{kotlin:`${s.name} is a val, so it cannot change. Declare it with var.|${s.name} es un val y no puede cambiar. Decláralo con var.`,java:`${s.name} is final, so it cannot change.|${s.name} es final y no puede cambiar.`,rust:`${s.name} cannot change. Declare it with let mut.|${s.name} no puede cambiar. Decláralo con let mut.`}[lang]);want(v.type,s.value,scope,s.line);if(s.op&&v.type!=='int')want('int',{k:'var',name:s.name,line:s.line},scope,s.line)}
   if(s.k==='print'&&typeOf(s.value,scope,s.line)==='nothing')want('int',s.value,scope,s.line)
   if(s.k==='if'){want('bool',s.c,scope,s.line);walk(s.then,scope,loop);if(s.else)walk(s.else,scope,loop)}
   if(s.k==='while'){want('bool',s.c,scope,s.line);walk(s.body,scope,true)}
   if(s.k==='repeat'){want('int',s.n,scope,s.line);walk(s.body,scope,true)}
   if(s.k==='range'){want('int',s.from,scope,s.line);want('int',s.to,scope,s.line);const inner=Object.create(scope);inner[s.name]={type:'int',mut:false};walk(s.body,inner,true)}
   if(s.k==='for'){const inner=Object.create(scope);if(scope[s.init.name])throw fault(s.line,`${s.init.name} already exists|${s.init.name} ya existe`);walk([s.init],scope,true);inner[s.init.name]={type:typeOf(s.init.value,scope,s.line),mut:s.init.mut};want('bool',s.c,inner,s.line);walk([s.step],inner,true);walk(s.body,inner,true)}
   if((s.k==='break'||s.k==='continue')&&!loop)throw fault(s.line,`${s.k} only works inside a loop|${s.k} solo funciona dentro de un ciclo`)
  }
 }
 walk(tree,Object.create(null),false)
 for(const f of Object.values(fns)){
  inside=f
  if(lang==='rust'&&!f.cat&&/"k":"(call|ask)"|"cat":true/.test(JSON.stringify(f.body)))throw fault(f.line,`${f.name} uses the cat, so it must receive it: fn ${f.name}(cat: &mut Cat)|${f.name} usa el gato, así que debe recibirlo: fn ${f.name}(cat: &mut Cat)`)
  walk(f.body,room(f),false)
  if(gives(f)!=='nothing'&&!ends(f.body))throw fault(f.line,`${f.name} can finish without returning a value|${f.name} puede terminar sin devolver un valor`)
 }
}

// Walks the tree. Each yield is one thing the learner can see: a question, an action, a change or a printed line.
export const limit=3000
const floors=60
export function* execute(tree,world,lang){
 let left=limit
 const tick=line=>{if(--left<0)throw fault(line,'loop')}
 const fns=Object.create(null);for(const f of tree)if(f.k==='fn')fns[f.name]=f
 let scopes=[Object.create(null)],floor=0
 const vars=()=>{const all={};for(const s of scopes)for(const k in s)all[k]=s[k];return all}
 const home=name=>scopes.findLast(s=>name in s)
 const whole=(n,line)=>{if(lang==='rust'&&(n>2147483647||n<-2147483648))throw fault(line,'The number grew past the limit of i32. Rust stops here.|El número pasó el límite de i32. Rust se detiene aquí.');return n|0}
 const show=v=>String(v)
 // A function sees only what it receives. The variables of the caller wait outside.
 function* enter(e,line){
  tick(line);const f=fns[e.name],own=Object.create(null),args=[]
  for(const a of e.args)args.push(yield* value(a,line))
  if(++floor>floors)throw fault(line,'deep')
  f.params.forEach((p,i)=>own[p.name]=args[i]);const saved=scopes;scopes=[own]
  yield {k:'fn',name:e.name,args,line,vars:vars()}
  const v=(yield* run(f.body))?.give;scopes=saved;floor--
  yield {k:'back',name:e.name,value:v,line,vars:vars()};return v
 }
 function* value(e,line){
  if(e.k==='run')return yield* enter(e,line)
  if(e.k==='num'||e.k==='bool'||e.k==='str')return e.v
  if(e.k==='var')return home(e.name)[e.name]
  if(e.k==='ask'){tick(line);const v=world.ask(e.name);if(typeof v==='string'){yield {k:'ask',name:e.name,bad:v,line,vars:vars()};throw fault(line,'world')}yield {k:'ask',name:e.name,value:v,line,vars:vars()};return v}
  if(e.k==='not')return !(yield* value(e.a,line))
  if(e.k==='format'){const all=[];for(const a of e.args)all.push(show(yield* value(a,line)));let n=0;return e.text.replace(/\0/g,()=>all[n++]).slice(0,300)}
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
 function* loop(body,scope){scopes.push(scope||Object.create(null));const signal=yield* run(body);scopes.pop();return signal}
 function* run(body){
  for(const s of body){
   if(s.k==='fn')continue
   tick(s.line)
   if(s.k==='call'){const arg=s.arg?yield* value(s.arg,s.line):undefined,bad=world.act(s.name,arg);yield {k:'act',name:s.name,...(s.arg?{arg}:{}),bad,line:s.line,vars:vars()};if(bad)throw fault(s.line,'world')}
   else if(s.k==='run')yield* enter(s,s.line)
   else if(s.k==='return')return {give:s.value?yield* value(s.value,s.line):undefined}
   else if(s.k==='print'){const text=show(yield* value(s.value,s.line));yield {k:'print',text,line:s.line,vars:vars()}}
   else if(s.k==='let'){const v=yield* value(s.value,s.line);scopes.at(-1)[s.name]=v;yield {k:'set',name:s.name,value:v,line:s.line,vars:vars()}}
   else if(s.k==='set'){const v=yield* value(s.op?{k:'bin',op:s.op,a:{k:'var',name:s.name},b:s.value}:s.value,s.line);home(s.name)[s.name]=v;yield {k:'set',name:s.name,value:v,line:s.line,vars:vars()}}
   else if(s.k==='if'){
    const c=yield* value(s.c,s.line);yield {k:'if',value:c,line:s.line,vars:vars()}
    const signal=c?yield* loop(s.then):s.else?yield* loop(s.else):null
    if(signal)return signal
   }
   else if(s.k==='while'){
    while(true){tick(s.line);const c=yield* value(s.c,s.line);yield {k:'loop',value:c,line:s.line,vars:vars()};if(!c)break;const signal=yield* loop(s.body);if(signal==='break')break;if(signal instanceof Object)return signal}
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
export function write(e,lang,inside=0,cats){
 if(e.k==='run'){const args=e.args.map(a=>write(a,lang,0,cats));if(lang==='rust'&&(e.cat||cats?.has(e.name)))args.unshift('cat');return named(e.name,lang)+'('+args.join(', ')+')'}
 if(e.k==='format'){
  if(lang==='rust')throw Error('text')
  if(lang==='kotlin'){if(e.args.some(a=>a.k!=='var'))throw Error('text');let n=0;return JSON.stringify(e.text).replace(/\\u0000/g,()=>'${'+e.args[n++].name+'}')}
  const bits=e.text.split('\0');return '('+bits.flatMap((b,i)=>[...(b||!i?[JSON.stringify(b)]:[]),...(i<e.args.length?[write(e.args[i],lang,9,cats)]:[])]).join(' + ')+')'
 }
 if(e.k==='ask')return 'cat.'+spell(e.name,lang)+'()'
 if(e.k==='not'){const a=write(e.a,lang,9,cats);return '!'+a}
 if(e.k==='bin'){const rank={'||':1,'&&':2,'==':3,'!=':3,'<':4,'>':4,'<=':4,'>=':4,'+':5,'-':5}[e.op]||6,text=write(e.a,lang,rank,cats)+' '+e.op+' '+write(e.b,lang,rank+1,cats);return rank<inside?'('+text+')':text}
 return e.k==='var'?e.name:e.k==='str'?JSON.stringify(e.v):String(e.v)
}
const named=(name,lang)=>lang==='rust'?snake(name):name
const typed={kotlin:{int:'Int',bool:'Boolean',str:'String'},java:{int:'int',bool:'boolean',str:'String',nothing:'void'},rust:{int:'i32',bool:'bool',str:'&str'}}
// A loop written another way keeps its meaning only when nothing inside changes its limit.
const steady=(e,body,cats)=>{const text=JSON.stringify(e);if(text.includes('"k":"ask"')||[...text.matchAll(/"k":"run","name":"(\w+)"/g)].some(m=>cats.has(m[1])))return false;const inner=JSON.stringify(body);return ![...text.matchAll(/"k":"var","name":"(\w+)"/g)].some(m=>inner.includes('"k":"set","name":"'+m[1]+'"'))}
export function print(tree,lang){
 const lines=[],at=[],end=lang==='kotlin'?'':';',type=typed[lang],cats=new Set(),fns=tree.filter(s=>s.k==='fn')
 // In Rust a function that moves the cat has to receive it, and so does whoever calls that function.
 for(let more=true;more;){more=false;for(const f of fns)if(!cats.has(f.name)&&(/"k":"(call|ask)"/.test(JSON.stringify(f.body))||[...cats].some(c=>JSON.stringify(f.body).includes('"k":"run","name":"'+c+'"')))){cats.add(f.name);more=true}}
 const say=e=>write(e,lang,0,cats),need=ok=>{if(!ok)throw Error('no direct translation')}
 const put=(depth,text,node)=>{lines.push('    '.repeat(depth)+text);at.push(node)}
 const cond=c=>lang==='rust'?say(c):'('+say(c)+')'
 const walk=(body,d,loops,ret)=>{for(const s of body){
  if(s.k==='call')put(d,'cat.'+spell(s.name,lang)+'('+(s.arg?say(s.arg):'')+')'+end,s)
  else if(s.k==='run')put(d,say(s)+end,s)
  else if(s.k==='let'){need(s.type);put(d,{kotlin:(s.mut?'var ':'val ')+s.name,java:(s.mut?'':'final ')+type[s.type]+' '+s.name,rust:'let '+(s.mut?'mut ':'')+named(s.name,lang)}[lang]+' = '+say(s.value)+end,s)}
  else if(s.k==='set')put(d,named(s.name,lang)+' '+s.op+'= '+say(s.value)+end,s)
  else if(s.k==='print'){
   const f=s.value.k==='format'?s.value:null
   put(d,lang==='kotlin'?'println('+say(s.value)+')':lang==='java'?'System.out.println('+say(s.value).replace(/^\((.*)\)$/,f?'$1':'$&')+');':f?'println!('+[JSON.stringify(f.text).replace(/\\u0000/g,'{}'),...f.args.map(say)].join(', ')+');':'println!("{}", '+say(s.value)+');',s)
  }
  else if(s.k==='return')put(d,lang==='rust'&&ret&&s===body.at(-1)&&d===1&&s.value?say(s.value):'return'+(s.value?' '+say(s.value):'')+end,s)
  else if(s.k==='break'||s.k==='continue')put(d,s.k+end,s)
  else if(s.k==='fn'){
   const ps=s.params.map(p=>lang==='java'?type[p.type]+' '+p.name:named(p.name,lang)+': '+type[p.type]);if(lang==='rust'&&cats.has(s.name))ps.unshift('cat: &mut Cat')
   const head=named(s.name,lang)+'('+ps.join(', ')+')',gives=s.ret!=='nothing'
   put(d,(lang==='java'?'static '+type[s.ret]+' '+head:lang==='kotlin'?'fun '+head+(gives?': '+type[s.ret]:''):'fn '+head+(gives?' -> '+type[s.ret]:''))+' {',s);walk(s.body,d+1,0,gives);put(d,'}',null);put(0,'',null)
  }
  else if(s.k==='range'||s.k==='for'){
   let q=s
   if(s.k==='for'&&lang!=='java'){need(s.c.k==='bin'&&['<','<='].includes(s.c.op)&&s.c.a.name===s.init.name&&s.step.name===s.init.name&&s.step.op==='+'&&s.step.value.v===1&&steady(s.c.b,s.body,cats)&&steady(s.c.a,s.body,cats));q={name:s.init.name,from:s.init.value,to:s.c.b,open:s.c.op==='<',body:s.body}}
   if(s.k==='for'&&lang==='java')put(d,`for (${type[s.init.type]} ${s.init.name} = ${say(s.init.value)}; ${say(s.c)}; ${s.step.name}${s.step.op&&s.step.value.v===1?s.step.op.repeat(2):` ${s.step.op}= ${say(s.step.value)}`}) {`,s)
   else{const v=named(q.name,lang),a=say(q.from),b=say(q.to);if(lang==='java')need(steady(q.to,q.body,cats));put(d,lang==='kotlin'?`for (${v} in ${a}${q.open?' until ':'..'}${b}) {`:lang==='java'?`for (int ${v} = ${a}; ${v} ${q.open?'<':'<='} ${b}; ${v}++) {`:`for ${v} in ${a}${q.open?'..':'..='}${b} {`,s)}
   walk(s.body,d+1,loops,ret);put(d,'}',null)
  }
  else if(s.k==='while'){put(d,'while '+cond(s.c)+' {',s);walk(s.body,d+1,loops,ret);put(d,'}',null)}
  else if(s.k==='repeat'){const n=say(s.n),i='ijkmn'[loops]||'i'+loops;if(lang==='java')need(steady(s.n,s.body,cats));put(d,lang==='kotlin'?`repeat(${n}) {`:lang==='java'?`for (int ${i} = 0; ${i} < ${n}; ${i}++) {`:`for _ in 0..${n} {`,s);walk(s.body,d+1,loops+1,ret);put(d,'}',null)}
  else if(s.k==='if'){
   put(d,'if '+cond(s.c)+' {',s);walk(s.then,d+1,loops,ret);let o=s.else
   while(o?.length===1&&o[0].k==='if'){put(d,'} else if '+cond(o[0].c)+' {',o[0]);walk(o[0].then,d+1,loops,ret);o=o[0].else}
   if(o?.length){put(d,'} else {',null);walk(o,d+1,loops,ret)}
   put(d,'}',null)
  }
  else need(false)
 }}
 walk(tree,0,0);return {text:lines.join('\n'),at}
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
