// Deliberately small, bounded interpreter. Source text is never evaluated as JavaScript.
// options.memory also records the call stack and every array, for the visual lessons. options.limit is the number of steps kept.
function runKotlin(source, input = [], {memory = false, limit = 500} = {}) {
  const frames = [], output = [], scopes = [new Map()], functions = new Map()
  // Arrays that may change, each with the copy that the last step kept. A kept step never changes afterwards.
  const arrays = new Map(), objects = []
  const work = 16000
  let line = 1, cursor = 0, budget = work, size = 0, consumed = 0
  const fail = (message, at = line) => { throw Object.assign(new Error(message), {line:at}) }
  const format = x => Array.isArray(x) ? '[' + x.map(format).join(', ') + ']' : String(x)
  const check = n => {
    if (typeof n==='number' && !Number.isSafeInteger(n)) fail('Integer outside the supported range')
    if (typeof n==='string' && n.length>512) fail('String too long')
    return n
  }
  const own = items => { arrays.set(items,null);objects.push(items);return items }
  const kept = v => {
    if(!arrays.has(v))return v
    if(!arrays.get(v))arrays.set(v,v.slice())
    return arrays.get(v)
  }
  const place = v => objects.includes(v)?{ref:objects.indexOf(v)}:Array.isArray(v)?format(v):v
  function record(node, why, value, seen) {
    if (frames.length>=limit) fail('Step limit reached. Check your loop condition.', node.line)
    const vars = new Map()
    for (const scope of scopes) for (const [k,v] of scope) vars.set(k,kept(v.value))
    const cost = Array.from(vars.values()).reduce((a,v)=>a+format(v).length,0)
    if ((size+=cost)>250000) fail('Trace too large. Use a smaller example.')
    frames.push({line:node.line,why,value:format(value),vars:Object.fromEntries(vars),printed:output.length})
    if(memory){
      const stack=[]
      for(const scope of scopes){
        if(scope.functionScope||!stack.length)stack.push({name:scope.functionScope||'main',vars:[]})
        for(const [k,v] of scope)stack.at(-1).vars.push([k,place(v.value)])
      }
      Object.assign(frames.at(-1),{stack:stack.filter((x,i)=>i||x.vars.length||stack.length<2),heap:objects.map(kept),seen})
    }
  }
  const tokens = []
  function tokenize() {
    if (source.length>8000) fail('Maximum 8000 characters')
    const re = /[ \r\t]+|\n|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|\d+L?|[A-Za-z_]\w*|==|!=|<=|>=|&&|\|\||\+\+|--|\+=|-=|\*=|\/=|\?:|->|\.\.|[+*/%(){}<>=!,:;?.\[\]-]/y
    for(let i=0;i<source.length;) {
      re.lastIndex=i
      const text=re.exec(source)?.[0]
      if(!text) fail('Unexpected character '+source[i])
      if(text==='\n') line++
      else if(!/^\s|^\/\//.test(text)) tokens.push({text,line})
      i+=text.length
    }
    tokens.push({text:'<end>',line})
  }
  const current=()=>tokens[cursor], peek=()=>current().text
  function take(want) {
    const t=current()
    if(!t||t.text==='<end>'|| (want && t.text!==want)) fail('Expected '+(want||'an expression')+', found '+(t?.text||'end'),t?.line)
    cursor++
    return t
  }
  const eat=s=>peek()===s && take(s)
  function name() {
    if(!/^[A-Za-z_]\w*$/.test(peek())) fail('Expected a name', current().line)
    return take().text
  }
  function type() {
    if (!eat(':')) return
    const t=name()
    if(!['Int','Long','Boolean','String','Unit','List','IntArray'].includes(t)) fail('Unsupported type '+t,current().line)
    if(t==='List'){ take('<');name();take('>') }
    eat('?')
  }
  function sequence(close, read) {
    const list=[]
    if(!eat(close)){
      do { list.push(read()) } while(eat(',') && peek()!==close)
      take(close)
    }
    return list
  }
  const priority = {'?:':1,'||':2,'&&':3,'==':4,'!=':4,'<':5,'>':5,'<=':5,'>=':5,'..':6,until:6,'+':7,'-':7,'*':8,'/':8,'%':8}
  function expr(min=1) {
    const token=take(), v=token.text, at=token.line
    let n={line:at,kind:'literal'}
    if(/^\d/.test(v)) n.value=check(Number(v.replace(/L$/,'')))
    else if(v.startsWith('"')) n.value=check(JSON.parse(v))
    else if(['true','false','null'].includes(v)) n.value=JSON.parse(v)
    else if(v==='('){ n=expr();take(')') }
    else if(v==='-'||v==='!') n={kind:'unary',line:at,op:v,x:expr(9)}
    else if(v==='if'){
      take('(');const condition=expr();take(')')
      const yes=body(),no=eat('else')?body():null
      n={kind:'if',line:at,condition,yes,no}
    }else if(v==='when'){
      take('{')
      const cases=[]
      while(!eat('}')){
        const condition=eat('else')?null:expr()
        take('->');cases.push({condition,action:body()});eat(';')
      }
      n={kind:'when',line:at,cases}
    }else if(/^[A-Za-z_]\w*$/.test(v)){
      n=eat('(')?{line:at,kind:'call',id:v,args:sequence(')',()=>expr())}:{line:at,kind:'read',id:v}
    }else fail('Expected an expression, found '+v,at)
    for(;;){
      const t=current(),op=t.text
      if(eat('[')){n={line:t.line,kind:'index',base:n,key:expr()};take(']')}
      else if(eat('.')){
        const id=name()
        n={line:t.line,kind:'property',base:n,id,method:!!eat('(')}
        if(n.method)n.args=sequence(')',()=>expr())
      }else if(Object.hasOwn(priority,op)&&priority[op]>=min){
        take();n={line:t.line,kind:'op',op,a:n,b:expr(priority[op]+(op==='?:'?0:1))}
      }else return n
    }
  }
  function block() {
    const list=[],at=take('{').line
    while(!eat('}')){list.push(statement());eat(';')}
    return {kind:'block',line:at,list}
  }
  const body=()=>peek()==='{'?block():statement()
  function statement(){
    const {text:v,line:at}=current()
    if(eat('val')||eat('var')){
      const id=name();type();take('=')
      return {line:at,kind:'let',id,mutable:v==='var',x:expr()}
    }
    if(eat('return'))return {line:at,kind:'return',x:peek()==='}'||peek()===';'||current().line>at?{kind:'literal',line:at,value:'Unit'}:expr()}
    if(eat('while')||eat('for')){
      take('(')
      let id
      if(v==='for'){id=name();take('in')}
      const condition=expr();take(')')
      return {line:at,kind:v,condition,id,action:body()}
    }
    if(/^[A-Za-z_]\w*$/.test(v)&&['=','+=','-=','*=','/=','++','--'].includes(tokens[cursor+1]?.text)){
      const id=name(),op=take().text
      return {kind:'set',line:at,id,op,x:['++','--'].includes(op)?{kind:'literal',value:1,line:at}:expr()}
    }
    const target=expr()
    if(target.kind==='index'&&['=','+=','-=','*=','/=','++','--'].includes(peek())){
      const op=take().text
      return {kind:'put',line:at,base:target.base,key:target.key,op,x:['++','--'].includes(op)?{kind:'literal',value:1,line:at}:expr()}
    }
    return target
  }
  function parse(){
    const top=[]
    while(peek()!=='<end>'){
      if(eat('fun')){
        const id=name()
        if(functions.has(id)) fail('Duplicate function '+id,current().line)
        take('(')
        const params=sequence(')',()=>{const k=name();type();return k})
        type()
        const expression=!!eat('=')
        functions.set(id,{params,expression,action:expression?expr():block()})
      }else top.push(statement())
      eat(';')
    }
    return top
  }
  const number=x=>typeof x==='number'?x:fail('Expected an integer')
  const bool=x=>typeof x==='boolean'?x:fail('Expected true or false')
  function binding(id) {
    for(let i=scopes.length-1;i>=0;i--){
      if(scopes[i].has(id))return scopes[i].get(id)
      if(scopes[i].functionScope)break
    }
    fail('Unknown variable '+id)
  }
  function define(id,value,mutable=false){
    const scope=scopes.at(-1)
    if(scope.has(id))fail('Duplicate variable '+id)
    scope.set(id,{value,mutable})
  }
  function scoped(fn,isFunction=false) {
    if(scopes.length>48)fail('Too many nested calls')
    const scope=new Map()
    scope.functionScope=isFunction
    scopes.push(scope)
    try{return fn()}finally{scopes.pop()}
  }
  function binary(op,a,b){
    if(op==='==')return a===b
    if(op==='!=')return a!==b
    if(op==='?:')return b
    if(op==='&&'||op==='||')return bool(b)
    if(op==='+'&&typeof a==='string')return check(a+format(b))
    number(a);number(b)
    switch(op){
      case '+':return check(a+b)
      case '-':return check(a-b)
      case '*':return check(a*b)
      case '/':case '%':
        if(b===0)fail('Division by zero')
        return op==='/'?Math.trunc(a/b):a%b
      case '>':return a>b
      case '<':return a<b
      case '>=':return a>=b
      case '<=':return a<=b
      case '..':case 'until':{
        const length=Math.max(0,b-a+(op==='..'?1:0))
        if(length>100)fail('Use at most 100 items')
        return Array.from({length},(_,i)=>a+i)
      }
    }
  }
  const returned=Symbol('return')
  function call(n,args){
    const id=n.id
    const count=k=>{if(args.length!==k)fail(id+' expects '+k+' arguments')}
    if(id==='println'){
      if(args.length>1)fail('println takes at most one value')
      const text=args.length?format(args[0]):''
      output.push(text);record(n,'Printed',text);return
    }
    if(id==='require'){
      count(1);record(n,'Validation',args[0])
      if(!bool(args[0]))fail('IllegalArgumentException',n.line)
      return
    }
    if(id==='readln'){
      count(0)
      if(consumed>=input.length)fail('Missing input line')
      const x=check(String(input[consumed++]));record(n,'Input',x);return x
    }
    if(['listOf','intArrayOf'].includes(id)){
      if(args.length>100||args.some(x=>Array.isArray(x)))fail('Use at most 100 scalar items')
      if(id==='intArrayOf')args.forEach(number)
      if(id==='intArrayOf')return own(args)
      objects.push(args);return args
    }
    if(id==='IntArray'){
      count(1)
      if(number(args[0])<0||args[0]>100)fail('Use at most 100 scalar items')
      return own(Array(args[0]).fill(0))
    }
    const f=functions.get(id)
    if(!f)fail('Unsupported function '+id,n.line)
    count(f.params.length)
    return scoped(()=>{
      f.params.forEach((p,i)=>define(p,args[i]))
      record(n,'Call',id)
      try{
        const x=run(f.action)
        if(f.expression){record(f.action,'Returned',x);return x}
      }catch(e){if(e.key===returned)return e.value;throw e}
    },id)
  }
  function run(n){
    line=n.line
    if(--budget<0)fail('Execution limit reached')
    switch(n.kind){
      case 'literal':
        return typeof n.value==='string'?check(n.value.replace(/\$(?:\{(\w+)\}|(\w+))/g,(_,a,b)=>format(binding(a||b).value))):n.value
      case 'read':return binding(n.id).value
      case 'unary':return n.op==='!'?!bool(run(n.x)):-number(run(n.x))
      case 'op':{
        const a=run(n.a)
        if(n.op==='&&'&&!bool(a)||n.op==='||'&&bool(a)||n.op==='?:'&&a!=null)return a
        const b=run(n.b);line=n.line
        return binary(n.op,a,b)
      }
      case 'index':{
        const a=run(n.base),i=number(run(n.key))
        if(!Array.isArray(a)||i<0||i>=a.length)fail('Index out of bounds: '+i,n.line)
        record(n,'Read index '+i,a[i],{read:objects.indexOf(a),i});return a[i]
      }
      case 'property':{
        const a=run(n.base)
        if(n.method&&['copyOf','copyOfRange'].includes(n.id)&&arrays.has(a)){
          const args=n.args.map(run),[from,to]=n.id==='copyOf'?[0,a.length]:args
          if(args.length!==(n.id==='copyOf'?0:2))fail(n.id+' expects '+(n.id==='copyOf'?0:2)+' arguments')
          if(number(from)<0||number(to)>a.length||from>to)fail('Range out of bounds: '+from+', '+to,n.line)
          return own(a.slice(from,to))
        }
        if(n.args?.length)fail('Unsupported member '+n.id,n.line)
        if(n.method&&['toInt','toLong'].includes(n.id)){
          if(!/^-?\d+$/.test(String(a)))fail('Expected an integer')
          return check(Number(a))
        }
        if(!n.method&&Array.isArray(a)&&n.id==='size')return a.length
        if(!n.method&&Array.isArray(a)&&n.id==='lastIndex')return a.length-1
        if(!n.method&&typeof a==='string'&&n.id==='length')return a.length
        fail('Unsupported member '+n.id,n.line)
        break
      }
      case 'call':return call(n,n.args.map(run))
      case 'block':return scoped(()=>{let v;for(const k of n.list)v=run(k);return v})
      case 'let':case 'set':{
        let v=run(n.x);line=n.line
        if(v===undefined)fail('Expected a value')
        if(n.kind==='let')define(n.id,v,n.mutable)
        else {
          const slot=binding(n.id)
          if(!slot.mutable)fail('Cannot reassign val '+n.id)
          if(n.op!=='=')v=binary(n.op[0],slot.value,v)
          if(typeof slot.value!==typeof v&&slot.value!==null)fail('Type mismatch')
          slot.value=v
        }
        record(n,n.kind==='let'?'Defined':'Updated',n.id+' = '+format(v));return
      }
      case 'put':{
        const a=run(n.base),i=number(run(n.key))
        if(!arrays.has(a)||!Array.isArray(a))fail('This list cannot change',n.line)
        if(i<0||i>=a.length)fail('Index out of bounds: '+i,n.line)
        let v=run(n.x);line=n.line
        if(n.op!=='=')v=binary(n.op[0],a[i],v)
        a[i]=number(v);arrays.set(a,null)
        record(n,'Updated',(n.base.id||'')+'['+i+'] = '+v,{write:objects.indexOf(a),i});return
      }
      case 'return':{
        const value=run(n.x);record(n,'Returned',value);throw {key:returned,value}
      }
      case 'when':{
        for(const c of n.cases){
          const ok=!c.condition||bool(run(c.condition))
          record(c.condition||c.action,'Branch',ok)
          if(ok)return run(c.action)
        }
        fail('No matching branch',n.line);break
      }
      case 'if':{
        const ok=bool(run(n.condition));record(n,'Branch',ok)
        return ok?run(n.yes):n.no?run(n.no):undefined
      }
      case 'while':
        for(;;){
          const ok=bool(run(n.condition));record(n,'Loop condition',ok)
          if(!ok)return
          run(n.action)
        }
      case 'for':{
        const values=run(n.condition)
        if(!Array.isArray(values))fail('Expected a list or range')
        for(const v of values) scoped(()=>{define(n.id,v);record(n,'Iteration',v);run(n.action)})
      }
    }
  }
  let error=null
  try{
    tokenize()
    const program=parse()
    if(!program.length&&!functions.has('main'))fail('Add fun main() or a statement',1)
    for(const n of program)run(n)
    if(functions.has('main'))call({id:'main',line:functions.get('main').action.line},[])
  }catch(e){
    error={line:e.line||line,message:e.key===returned?'Return outside a function':e.message||'Invalid program'}
  }
  return {output,frames,error,work:work-Math.max(0,budget)}
}
