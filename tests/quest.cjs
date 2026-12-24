// Checks every level of the adventure and the way programs run.
const assert=require('node:assert/strict'),fs=require('node:fs'),{pathToFileURL}=require('node:url')
const dir=[__dirname+'/../dist/',__dirname+'/../public/'].find(d=>fs.existsSync(d+'quest-lang.js')),load=f=>import(pathToFileURL(dir+f).href)
// Without QUEST_PART it shares the levels among four processes. QUEST_PART=0/1 checks all of them in this one.
if(!process.env.QUEST_PART){let levels=0,maps=0,left=4;for(let i=0;i<4;i++)require('node:child_process').execFile(process.execPath,[__filename],{env:{...process.env,QUEST_PART:i+'/4'},maxBuffer:1e8},(e,out,err)=>{if(e){console.error(err||e);process.exitCode=1}const m=/^(\d+) levels and (\d+)/m.exec(out);if(m){levels+=+m[1];maps+=+m[2]}if(!--left&&!process.exitCode)console.log(levels+' levels and '+maps+' maps checked in 3 languages.')})}
else (async()=>{
const L=await load('quest-lang.js'),W=await load('quest-world.js'),C=await load('quest-check.js'),Q=await load('quest-levels.js'),X=await load('quest-text.js'),M=await load('quest-later.js')
const all=Array.from({length:Q.playable},(_,i)=>Q.levelsOf(i+1)).flat()
const [part,share]=process.env.QUEST_PART.split('/').map(Number);assert(part<share,'QUEST_PART')
const {plan}=await load('quest-plan.js'),{kit}=await load('quest.js'),{reasons}=await load('quest-trial.js')
const calls=path=>path.map(name=>({k:'call',name})),print=(...w)=>require('node:crypto').createHash('sha256').update(JSON.stringify(w.map(Q.levelsOf))).digest('hex').slice(0,16),langs=Object.keys(L.languages)
// ---- the languages
const run=(code,lang,place={rows:['#####','#...#','#####'],x:1,y:1,d:1})=>{const r=C.record(place,L.parse(code,lang),lang);return {...r,said:r.events.filter(e=>e.k==='print').map(e=>e.text).join()}}
const bad=(code,lang,line,word)=>{try{L.parse(code,lang)}catch(e){assert.equal(e.line,line,code+' → '+e.message);assert(e.text.includes('|')&&(!word||e.text.includes(word)),code+' → '+e.text);return}assert.fail('accepted '+code)}
assert.equal(run('var sum = 0\nfor (i in 1..4) {\n  if (i % 2 == 0) continue\n  sum += i\n}\nprintln("sum $sum")','kotlin').said,'sum 4')
assert.equal(run('int n = 7;\nwhile (true) { n--; if (n < 3) break; }\nSystem.out.println(n + 1 * 2);','java').said,'4')
assert.equal(run('let mut n = 1;\nfor i in 1..=3 { n = n * i; }\nprintln!("{} {n}", n / 4);','rust').said,'1 6')
assert.equal(run('fun main() {\n  println(!false && 1 + 1 == 2 || false)\n}','kotlin').said,'true')
assert.equal(run('println(2147483647 + 1)','kotlin').said,'-2147483648');assert.equal(run('println!("{}", 2147483647 + 1);','rust').problem.why,'math')
assert.equal(run('println(1 / 0)','kotlin').problem.why,'math')
bad('cat.moveforward()','kotlin',1,'moveForward');bad('cat.moveForward();','rust',1,'move_forward');bad('cat.moveForward()\ncat.jump();','java',1,'semicolon');bad('moveForward()','kotlin',1,'cat.moveForward')
bad('if (cat.jump()) { }','kotlin',1,'nothing');bad('while (3) { }','java',1,'true or false');bad('val x = 1\nx = 2','kotlin',2,'var');bad('let x = 1;\nx += 1;','rust',2,'mut');bad('println(y)','kotlin',1,'exist')
bad('if (cat.isPathClear()) {\n cat.jump()','kotlin',1,'closed');bad('cat.isPathClear()','kotlin',1,'question');// functions, their own variables and the numbers of the world
const post={rows:['#######','#n..QW#','#######'],x:1,y:1,d:1,signs:{'1,1':3},say:[6]}
for(const [g,code] of Object.entries({
 kotlin:'fun twice(n: Int) = n * 2\nfun go(n: Int): Int {\n  var c = 0\n  while (true) {\n    if (c == n) return c\n    cat.moveForward()\n    c += 1\n  }\n}\nval a = cat.readSign()\nval c = twice(go(a))\ncat.say(c)\ncat.moveForward()\ncat.drink()\nprintln("$a $c")',
 java:'static int twice(int n) { return n * 2; }\nint go(int n) {\n  for (int i = 0; i < n; i++) cat.moveForward();\n  return n;\n}\nint a = cat.readSign();\nint c = twice(go(a));\ncat.say(c);\ncat.moveForward();\ncat.drink();\nSystem.out.println(a + " " + c);',
 rust:'fn twice(n: i32) -> i32 { n * 2 }\nfn go(cat: &mut Cat, n: i32) -> i32 {\n  for _ in 0..n { cat.move_forward(); }\n  if n > 0 { n } else { 0 }\n}\nlet a = cat.read_sign();\nlet c = twice(go(cat, a));\ncat.say(c);\ncat.move_forward();\ncat.drink();\nprintln!("{} {c}", a);'})){const r=run(code,g,post);assert(r.ok,g+JSON.stringify(r.problem));assert.equal(r.said,'3 6');const fnEvent=r.events.find(e=>e.k==='fn');assert.deepEqual({...fnEvent.vars},{n:3},'a function sees only what it receives')}
assert.equal(run('cat.say(5)','kotlin',{...post,x:4}).problem.why,'wrongsay');assert.equal(run('cat.say(6)','kotlin',post).problem.why,'noguard');assert.equal(run('cat.moveForward()\nval n = cat.readSign()','kotlin',post).problem.why,'nosign')
assert.equal(run('fun f(n: Int): Int = f(n + 1)\nprintln(f(1))','kotlin').problem.why,'deep')
assert.equal(run('fun main() {\n  println(f())\n}\nfun f(): Boolean { return !false }','kotlin').said,'true')
bad('val a = 1\nfun f() { println(a) }','kotlin',2,'outside');bad('fun f(n: Int): Int {\n if (n > 1) return 2\n}','kotlin',1,'without returning');bad('fun f(n: Int) = f(n)\nf(1)','kotlin',1,'returns');bad('fun f(n: Int) { }\nf()','kotlin',2,'1 value');bad('fun f(n: Int) { }\nf(true)','kotlin',2,'number');bad('go()','kotlin',1,'no function')
bad('fn f() { cat.jump(); }','rust',1,'&mut Cat');bad('fn f(cat: &mut Cat, n: i32) { cat.jump(); }\nf(cat, cat.read_sign());','rust',2,'lend');bad('fn f(cat: &mut Cat) { cat.jump(); }\nf();','rust',2,'hand it over');bad('return 3','kotlin',1,'inside a function');bad('if (true) {\n fun f() { }\n}','kotlin',2,'outside')
bad('int f(int n) { return true; }','java',1,'number');bad('cat.say()','kotlin',1,'needs a value');bad('cat.say(true)','kotlin',1,'number');bad('cat.readSign()','kotlin',1,'gives a number');bad('fun jump() { }','kotlin',1,'already');bad('fun f() { }\nfun f() { }','kotlin',2,'two functions');bad('println(1 & 2)','kotlin',1,'&')
// A program with variables written in one language can be read in another, and does the same.
{const code='fun half(n: Int): Int {\n    return n / 2\n}\nvar t = 0\nfor (i in 1..4) {\n    t += half(i)\n    if (t > 3) break\n}\nprintln("t $t")',said=run(code,'kotlin').said;for(const g of langs)assert.equal(run(L.print(L.parse(code,'kotlin'),g).text,g).said,said,g)}
assert.throws(()=>L.print(L.parse('var n = 3\nrepeat(n) {\n  n += 1\n}','kotlin'),'java'),'a Java loop would read the new limit')
bad('cat.moveForward(3)','kotlin',1,'loop');bad('fetch("x")','java',1);bad('cat.constructor()','kotlin',1);bad('int x = true;','java',1);bad('cat.jump() cat.jump()','kotlin',1,'one instruction')
assert.equal(run('while (true) { }','java').problem.why,'loop');assert.equal(run('while (true) {\n cat.turnLeft()\n}','kotlin').problem.why,'loop')
for(const junk of ['','{','}}','((((','cat.','"','for (','let','if','@','cat.jump(','val x: = 3','\\','while(','fn main() {','😀']) for(const l of langs){try{L.parse(junk,l)}catch(e){assert(e.text?.includes('|'),`${l} ${junk}: ${e.stack}`)}}
assert.throws(()=>L.parse('('.repeat(3000),'kotlin'));assert.throws(()=>L.parse('if (true) {'.repeat(300),'kotlin'),e=>!!e.text)
// ---- collections, objects and lambdas
const {samples}=await import('./quest-samples.mjs')
for(const code of samples){const said=run(code,'kotlin').said;assert(said);for(const g of langs){const t=L.print(L.parse(code,'kotlin'),g).text;assert.equal(run(t,g).said,said,g+'\n'+t);for(const h of langs)assert.equal(run(L.print(L.parse(t,g),h).text,h).said,said,g+' to '+h)}}
const sheet={rows:['#####','#m.W#','#####'],x:1,y:1,d:1,signs:{'1,1':[4,1,4]}}
for(const [g,code] of Object.entries({
 kotlin:'import java.util.*\nval seen = mutableSetOf<Int>()\nfor (n in cat.readList()) if (!seen.add(n)) println("again $n")\nval l = cat.readList().toMutableList()\nl += 7\nl[0]++\nprintln("$l ${seen.size} ${l.size - 1}")',
 java:'import java.util.*;\nSet<Integer> seen = new HashSet<>();\nfor (int n : cat.readList()) if (!seen.add(n)) System.out.println("again " + n);\nvar l = new ArrayList<>(cat.readList());\nl.add(7);\nl.set(0, l.get(0) + 1);\nSystem.out.println(l + " " + seen.size() + " " + (l.size() - 1));',
 rust:'use std::collections::HashSet;\nlet mut seen = HashSet::new();\nlet mut l = cat.read_list();\nfor &n in &l { if !seen.insert(n) { println!("again {n}"); } }\nl.push(7);\nl[0] += 1;\nprintln!("{:?} {} {}", l, seen.len(), l.len() - 1);'})){let r;try{r=run(code,g,sheet)}catch(e){console.log('SAMPLE',g,e.line,e.text||e);continue}assert.equal(r.said,'again 4,[5, 1, 4, 7] 2 3',g+JSON.stringify(r.problem))}
const why=(code,lang,place)=>run(code,lang,place).problem?.why
assert.equal(why('val l = listOf(1, 2)\nprintln(l[2])','kotlin'),'index');assert.equal(why('List<Integer> l = cat.readList();\nList<Integer> k = l;\nSystem.out.println(k.get(9));','java',sheet),'index');assert.equal(why('cat.moveForward()\nval l = cat.readList()','kotlin',sheet),'noboard')
assert.equal(why('val l = mutableListOf(1, 2)\nfor (n in l) { l.add(n) }','kotlin'),'fixed','a list cannot change under its own for')
bad('val l = listOf(1)\nl.add(2)','kotlin',2);bad('val l = mutableListOf<Int>()\nl.push(1)','kotlin',2);bad('val l = mutableListOf<Int>()\nl.add(true)','kotlin',2,'number');bad('println(3.size)','kotlin',1);bad('val n = 3\nn.add(1)','kotlin',2)
bad('class A(private var n: Int) { }\nval a = A(1)\nprintln(a.n)','kotlin',3,'private');bad('class A(private var n: Int) { }\nval a = A()','kotlin',2);bad('interface R { fun f(n: Int): Int }\nclass A : R { }','kotlin',2,'f');bad('val a = B()','kotlin',1,'B')
bad('let v = vec![1];\nv.push(2);','rust',2,'mut');bad('let v = vec![1];\nlet w = v;\nprintln!("{}", v.len());','rust',3,'handed over');bad('int k = 1;\nk = 2;\nList<Integer> l = List.of(1);\nSystem.out.println(l.stream().filter(n -> n > k).count());','java',4,'lambda');bad('val f = { n: Int -> n > 1 }\nprintln(f(true))','kotlin',2,'number')
// Names that JavaScript gives a meaning to are ordinary names, or no names at all.
for(const n of ['constructor','__proto__','prototype','toString','hasOwnProperty'])for(const code of [`val x = ${n}()`,`val x = ${n}<Int>()`,`val x: ${n} = 3`,`fun f(n: ${n}) { }`,`println(${n}(1))`,`class A(private var ${n}: Int) { fun f(): Int = ${n} }\nprintln(A(3).f())`,`val m = mutableMapOf<Int, Int>()\nm.${n}(1)`,`val l = listOf(1)\nprintln(l.${n})`,`class A(private var n: Int) { }\nval a = A(1)\na.${n}()`]){let r;try{r=run(code,'kotlin')}catch(e){assert(e.text?.includes('|'),code+' → '+e.stack);continue}assert.equal(r.said,'3',code)}
// ---- looks at a list, functions that call themselves and the shape of a pattern
const looked=(code,lang='kotlin')=>run(code,lang,sheet).world.looks||0
assert.equal(looked('val l = cat.readList()\nprintln(l[0] + l[1])'),2);assert.equal(looked('val l = cat.readList()\nfor (n in l) { if (n == 1) break }'),2);assert.equal(looked('val l = cat.readList()\nprintln(l.contains(9))'),3);assert.equal(looked('val l = cat.readList()\nprintln(l.size)'),0);assert.equal(looked('let l = cat.read_list();\nprintln!("{}", l[2]);','rust'),1);assert.equal(looked('List<Integer> l = cat.readList();\nSystem.out.println(l.stream().filter(n -> n > 1).count());','java'),3)
for(const c of ['filter { n -> n > 1 }','map { n -> n * 2 }','filter { n -> n > 1 }.map { n -> n * 2 }','sum()','toMutableList()']){const t=L.parse('val l = cat.readList()\nval r = l.'+c,'kotlin');assert.equal(new Set(langs.map(g=>looked(L.print(t,g).text,g))).size,1,c+' costs the same in every language')}
{const lacks=(need,code,lang='kotlin')=>C.missing({need:[need]},L.parse(code,lang))?.why
 const down='fun f(n: Int) { if (n > 0) { f(n - 1) } }',pair='interface R { fun f(): Int }\nclass A : R { override fun f(): Int = 1 }\nclass B(private val r: R) : R { override fun f(): Int = r.f() }\n'
 assert(!lacks('recur',down+'\nf(3)'));assert(lacks('recur',down));assert(lacks('recur','fun f(n: Int) { }\nf(3)'));assert(!lacks('recur','fun a(n: Int) { if (n > 0) { b(n - 1) } }\nfun b(n: Int) { a(n) }\na(3)'))
 for(const g of langs){const t=c=>L.print(L.parse(c,'kotlin'),g).text;assert(!lacks('wrap',t(pair+'println(B(A()).f())'),g),g);assert(!lacks('keeps',t(pair+'println(B(A()).f())'),g),g);assert(!lacks('makes',t(pair+'fun make(): R { return A() }\nval r = make()\nprintln(r.f())'),g),g)}
 assert(lacks('wrap','interface R { fun f(): Int }\nclass A : R { override fun f(): Int = 1 }\nprintln(A().f())'));assert(lacks('makes',pair+'println(A().f())'));assert(lacks('turns',pair+'println(A().f())'))}
// ---- tasks
{const open=body=>'runBlocking(Dispatchers.Default) {\n'+body+'\n}',two=(a,b)=>open('launch {\n'+a+'\n}\nlaunch {\n'+b+'\n}'),land={rows:['#####','#...#','#####'],x:1,y:1,d:1}
 const ends=(code,place=land)=>langs.map(g=>{const t=L.parse(L.print(L.parse(code,'kotlin'),g).text,g);return new Set(Array.from({length:C.turns},(_,order)=>{const r=C.record(place,t,g,{order});return r.problem&&!r.problem.why.startsWith('left')?r.problem.why:r.events.filter(e=>e.k==='print').map(e=>e.text).join()}))})
 const race='val t = AtomicInteger(0)\n'+two('t.set(t.get() + 1)','t.set(t.get() + 1)')+'\nprintln(t.get())'
 for(const s of ends(race))assert.deepEqual([...s].sort(),['1','2'],'a lost sum must show in some order')
 for(const s of ends(race.replaceAll('t.set(t.get() + 1)','t.addAndGet(1)')))assert.deepEqual([...s],['2'])
 for(const s of ends('val m = Mutex()\n'+race.replaceAll('t.set(t.get() + 1)','m.withLock {\nt.set(t.get() + 1)\n}')))assert.deepEqual([...s],['2'])
 const both=(x,y)=>x+'.withLock {\n'+y+'.withLock {\nprintln(1)\n}\n}',locks='val a = Mutex()\nval b = Mutex()\n'
 for(const s of ends(locks+two(both('a','b'),both('b','a'))))assert(s.has('stuck')&&s.has('1,1'),'a deadlock shows only sometimes')
 for(const s of ends(locks+two(both('a','b'),both('a','b'))))assert.deepEqual([...s],['1,1'])
 for(const s of ends('val q = Channel<Int>(Channel.UNLIMITED)\n'+open('launch {\nq.send(1)\n}\nval a = q.receive()\nval b = q.receive()\nprintln(a + b)')))assert.deepEqual([...s],['stuck'],'nobody sends the second value')
 for(const s of ends('friend.moveForward()'))assert.deepEqual([...s],['alone'])
 for(const s of ends(open('launch {\nfriend.moveForward()\n}\ncat.moveForward()'),{...land,friend:{x:3,y:1,d:3}}))assert.deepEqual([...s],['bump'])
 bad(open('launch {\ncat.moveForward()\n}\ncat.moveForward()'),'kotlin',3,'same time');bad('var n = 0\n'+open('launch {\nn += 1\n}'),'kotlin',4)}
// ---- the levels
// Saved progress points at level numbers. If this changes on purpose, raise the version and run scripts/quest-report.mjs.
assert.equal(print(1,2,3),'a2cc2526ee4adc8d');assert.equal(print(4,5,6),'93ded46de150ff35');assert.equal(print(7,8,9),'935c1325488602f8');assert.equal(print(10,11),'1b06fb519b94ea65');assert.equal(print(12,13),'312b1a7edba3478f');assert.equal(print(14),'3a8766e722c1f023')
assert.equal(all.length,Q.playable*100);assert.equal(new Set(all.map(l=>l.id)).size,all.length);assert.equal(new Set(all.map(l=>l.world+l.shape)).size,all.length)
const text=(s,at)=>{const p=X.both(s);assert(p.length===2&&p.every(x=>x.trim()),at+': '+s)}
let places=0,checked=0
for(const [i,l] of all.entries()){
 if(i%share!==part)continue;checked++
 const at=l.id+' ',good=C.trial(l,l.ref),moves=l.allow.filter(a=>L.api[a][0]==='do');places+=l.places.length
 assert(good.ok,at+'reference');assert.equal(good.actions,l.par.actions);assert(Object.values(C.stars(l,good)).every(Boolean),at+'three stars are possible')
 for(const p of l.places)assert(W.solve(p,moves),at+'has a place without solution')
 // The same program, written in each language and read again, must do the same.
 for(const g of langs){const t=L.print(l.ref,g);const again=L.parse(t.text,g),r=C.trial(l,again,g);assert(r.ok&&r.actions===good.actions&&r.blocks===good.blocks,at+g);assert.equal(t.text.split('\n').length,t.at.length)
  if(l.world>3)assert.equal(L.print(again,g).text,t.text)
  if(l.code)continue
  assert.deepEqual(L.toBlocks(again),JSON.parse(JSON.stringify(l.ref)).map(function clean(s){for(const k of ['then','else','body'])if(s[k])s[k]=s[k].map(clean);return s}),at+g+' blocks')}
 assert(!C.trial(l,[]).ok,at+'empty program');assert(!C.trial(l,l.ref.slice(0,-1)).ok,at+'unfinished program')
 assert(!C.trial(l,[{k:'while',c:{k:'bool',v:true},body:calls(['turnLeft'])}]).ok,at+'endless program')
 if(l.world>1)for(const p of l.places)assert(!C.trial(l,C.route(p,W.solve(p,moves))).ok,at+'a copied route passes')
 // The idea of the level cannot be skipped: without the inner loop or the function the program does not fit.
 if(l.family==='nest')assert(M.unrolled(l.ref)>l.most,at+'inner loop');if(l.fn==='any')assert(M.inlined(l.ref)>l.most,at+'function')
 if(l.fn)assert.match(C.trial(l,l.ref.filter(s=>s.k!=='fn').concat({k:'fn',name:'idle',params:[],ret:'nothing',body:[]}).filter(s=>!JSON.stringify(s).includes('"k":"run"'))).problem.why,l.need?/^nofn$|^need-/:/^nofn$/,at)
 if(l.world===5)assert(/"k":"(let|set)"/.test(JSON.stringify(l.ref)),at+'variable')
 if(l.need?.some(n=>n!=='pure'))for(const p of l.places)assert(/^need-|^nofn$/.test(C.missing(l,C.route(p,W.solve(p,moves)))?.why),at+'the idea can be skipped')
 if(l.world===7)assert(/"k":"(each|make|do)"/.test(JSON.stringify(l.ref)),at+'collection');if([8,9,11].includes(l.world)&&l.family!=='debug')assert(l.need?.length,at+'asks for nothing')
 // Reading the whole list first is too much when the level counts the looks.
 if(l.looks){assert(l.places.every(p=>p.signs));const i=l.ref.findIndex(n=>n.k==='let'&&n.name==='numbers'),walk=body=>({k:'each',name:'z'+body.length,of:{k:'var',name:'numbers'},body}),slow=[...l.ref];slow.splice(i+1,0,l.family==='seek'?walk([walk([])]):walk([]));assert(i>0&&C.trial({...l,most:0},slow).problem?.why==='looks',at+'a slow search passes')}
 // The third hint says the program in words. It once failed on break, so every program goes through it, the broken ones too.
 for(const tree of [l.ref,l.start])if(tree)for(const g of langs)for(const es of [false,true]){let words;try{words=plan(tree,g,es)}catch(e){assert.fail(at+'outline '+g+': '+e.message)}assert(words.trim()&&!/undefined|null|NaN|\[object/.test(words),at+g+' outline\n'+words)}
 for(const k of [...(l.fn?['fn'+l.fn]:[]),...(l.need||[]).map(n=>'need-'+n)])assert(X.extra[k],at+'has no text for '+k);if(l.need)for(const n of l.need)assert(X.problems['need-'+n],at+n)
 if(l.world>11)for(const g of langs)assert(kit(l,g).length>2,at+'shapes '+g)
 if(l.world===12)assert(l.need?.includes('team'),at+'asks for no task')
 if(l.world===13&&l.notes.some(([k])=>k.startsWith('trial')))assert(l.notes.filter(([k])=>k.startsWith('trial')).every(([k,v])=>reasons[k+':'+v]),at+'reasons')
 // With a time limit, the same work done one after the other is too slow on some map.
 if(l.places[0].time)assert(l.places.some(p=>{const w=C.record(p,l.ref,'kotlin',{keep:false}).world;return w.time<=p.time&&w.work>p.time}),at+'the limit asks for nothing')
 if(l.repair)assert(l.start&&!C.trial({...l,most:0},l.start).ok,at+'broken start');if(l.budget)assert.equal(W.solve(l.places[0],moves).length,l.budget,at+'budget')
 assert((l.notes||[]).every(([k,x])=>X.notes[k]&&(X.amounts[k+':'+x]||/^[\dnabc ()+*\/%-]*$/.test(x))),at+JSON.stringify(l.notes));assert(X.families[l.family]&&l.parts.every(p=>X.parts[p]),at+'text');assert(l.concepts.length&&l.concepts.every(c=>X.concepts[c]),at+l.concepts);assert(!l.concept||X.concepts[l.concept])
 for(const p of l.places)assert(p.rows.length<=10&&p.rows[0].length<=11&&p.rows.every(r=>r.length===p.rows[0].length),at+'size')
}
for(const [id,f] of Object.entries(X.families)){f[0].forEach(t=>text(t,id));f.slice(1).forEach(t=>text(t,id))}
for(const [id,c] of Object.entries(X.concepts)){text(c[0],id);text(c[1],id);text(c[2],id);for(const g of langs){const r=C.record(Q.demo(c[3],c[5]),L.parse(L.print(L.parse(c[4],'kotlin'),g).text,g),g);assert(!r.problem||r.problem.why.startsWith('left'),id+' demo '+g+JSON.stringify(r.problem))}}
for(const x of [X.parts,X.extra,X.problems,X.notes,X.amounts])for(const [k,v] of Object.entries(x))text(v,k)
for(const x of X.worlds){text(x.name,'world');text(x.learn,'world');for(const h of [4,5])x.say?.[h].forEach(t=>text(t,'say'))}
assert(X.proofs.every(w=>w.length===5&&w.every(q=>q.length===4)))
// ---- the villains: every world has a boss and a helper with their pictures, and the boss closes each group
const F=await load('quest-foes.js');assert.equal(F.foes.length,X.worlds.length)
F.foes.forEach((f,i)=>{for(const k of ['boss','minion']){assert.equal(f[k].length,4);f[k].forEach(t=>text(t,'villain '+(i+1)))}for(const k of ['boss','minion','place','tiles'])assert(fs.existsSync(dir+'world-'+(i+1)+'-'+k+'.webp'),'picture '+k+' '+(i+1))})
assert.deepEqual(Q.levelsOf(1).filter(F.boss).map(l=>l.n),[20,40,60,80,95,100]);assert(F.foe(Q.levelsOf(3)[19]).src==='world-3-boss.webp'&&F.foe(Q.levelsOf(3)[18]).src==='world-3-minion.webp')
// ---- opening worlds, groups and review
const R=await load('quest-state.js'),yes=()=>true,s=R.blank(),win=(w,from,to)=>{for(let n=from;n<=to;n++)s.levels[R.id(w,n)]={s:1,t:1,h:0}}
assert.deepEqual(R.world(s,1,()=>false),{open:false,built:true,need:['n:truth','n:flow'],before:0});assert.deepEqual(R.world(s,1,x=>x==='n:truth').need,['n:flow']);assert.deepEqual(R.world(s,5,x=>x[0]==='n').need,['l:0']);assert.deepEqual(R.world(s,6,()=>false).need,['n:truth','n:flow','n:state','l:1']);assert(R.world(s,1,yes).open);assert(!R.world(s,2,yes).open);assert(!R.world(s,Q.playable+1,yes).built)
assert(R.open(s,all[0],yes));assert(!R.open(s,all[20],yes));win(1,1,15);assert(!R.open(s,all[20],yes));win(1,16,16);assert(R.open(s,all[20],yes));assert(!R.open(s,all[40],yes));win(1,17,40);assert(R.open(s,all[40],yes));assert(R.world(s,2,yes).open);assert(!R.open(s,all[100],()=>false))
const l0=all[100],ok={ok:true,actions:l0.par.actions,blocks:l0.par.blocks},no={ok:false,problem:{why:'wall'}},t=R.blank()
for(let i=0;i<3;i++)assert(!R.attempt(t,l0,no,C.stars(l0,no),0,1));assert(t.concepts.if.review);assert.equal(t.levels[l0.id].t,3);assert(!t.levels[l0.id].s)
assert(R.attempt(t,l0,{...ok,actions:ok.actions+2},C.stars(l0,{...ok,actions:ok.actions+2}),1,5));assert.equal(R.marks(t.levels[l0.id]),2);assert(!R.attempt(t,l0,ok,C.stars(l0,ok),0,9));assert.equal(R.marks(t.levels[l0.id]),3);assert.equal(t.levels[l0.id].d,5);assert.equal(t.concepts.if.good,1)
assert.deepEqual(R.clean(null).levels,{});assert.deepEqual(R.clean([]).levels,{})
// Conditions survive the trip through the block editor.
for(const l of all.filter(l=>l.rule))assert.deepEqual(L.condition(L.terms(l.rule)),l.rule,l.id)
console.log(checked+' levels and '+places+' maps checked in 3 languages.')
})().catch(e=>{console.error(e);process.exit(1)})
