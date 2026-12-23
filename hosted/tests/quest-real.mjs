// Compares the adventure's runner with the real Kotlin and Java compilers: same program, same answers from the world, same calls.
// Needs kotlinc and javac. Run: node hosted/tests/quest-real.mjs
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {spawn} from 'node:child_process'
import {levelsOf,playable} from '../public/quest-levels.js'
import {print,api,parse} from '../public/quest-lang.js'
import {record} from '../public/quest-check.js'
import {samples} from './quest-samples.mjs'
const out=fs.mkdtempSync(path.join(os.tmpdir(),'quest-')),all=Array.from({length:playable},(_,i)=>levelsOf(i+1)).flat()
// Extra programs use variables, arithmetic, break and text, which these levels do not need yet.
const more={kotlin:['var a = 7\nwhile (a > 0) {\n  a -= 3\n  if (a == 1) break\n  println("a $a")\n}\nprintln(a * -7 / 2 % 5)','for (i in 0 until 4) {\n  if (i == 2) continue\n  println(i * i - 1 >= 0 && i != 3)\n}\nval big = 2147483647\nprintln(big + 1)','val t = true || false && false\nprintln("x ${t}")\nfor (k in 3..1) println(k)\nprintln((1 + 2) * 3 - 10 / 4)','fun up(n: Int) = n * 3 - 1\nfun find(n: Int): Int {\n  for (i in 1..9) {\n    while (true) {\n      if (i * i > n) return i\n      break\n    }\n  }\n  return 0\n}\nfun odd(n: Int): Boolean = if_(n % 2 == 1)\nfun if_(b: Boolean) = b\n---\nvar n = 5\nprintln(up(find(up(n))))\nif (odd(n)) { n = up(n) }\nprintln("n $n")'],
java:['int a = 7;\nwhile (a > 0) {\n  a -= 3;\n  if (a == 1) break;\n  System.out.println("a " + a);\n}\nSystem.out.println(a * -7 / 2 % 5);','for (int i = 0; i < 4; i++) {\n  if (i == 2) continue;\n  System.out.println(i * i - 1 >= 0 && i != 3);\n}\nfinal int big = 2147483647;\nSystem.out.println(big + 1);','boolean t = true || false && false;\nSystem.out.println("x " + t);\nSystem.out.println((1 + 2) * 3 - 10 / 4);','static int down(int n) {\n  if (n < 3) return n;\n  return down(n - 3) + 1;\n}\nstatic boolean odd(int n) { return n % 2 == 1; }\n---\nint n = 11;\nSystem.out.println(down(n) + " of " + n);\nSystem.out.println(odd(down(n)) || n > 20);\nSystem.out.println(1 + 2 + "x" + 1 + 2);']}
const run=(cmd,args)=>new Promise((ok,no)=>{let text='',err='';const p=spawn(cmd,args,{cwd:out,shell:true});p.stdout.on('data',d=>text+=d);p.stderr.on('data',d=>err+=d);p.on('close',c=>c?no(Error(cmd+' '+c+'\n'+err.slice(0,1500))):ok(text))})
async function compare(g){
 const cases=[];const apart=tree=>{const full=print(tree,g).text,own=print(tree.filter(s=>['fn','class','face'].includes(s.k)),g).text;return own+'\n---\n'+full.slice(own.length).trim()}
 for(const l of all){const text=apart([...l.ref.filter(s=>['fn','class','face'].includes(s.k)),...l.ref.filter(s=>!['fn','class','face'].includes(s.k))]);l.places.forEach((p,i)=>cases.push([l.id+'/'+i,text,p]))}for(const [i,c] of samples.entries())cases.push(['sample/'+i,apart(parse(c,'kotlin')),all[0].places[0]])
 more[g].forEach((m,i)=>cases.push(['more/'+i,m.includes('---')?m:'\n---\n'+m,all[0].places[0]]))
 const names=Object.keys(api),seen=new Map();for(const [,text] of cases)if(!seen.has(text))seen.set(text,'p'+seen.size)
 const input=[],want=[]
 for(const [id,text,p] of cases){const r=record(p,parse(text.replace('\n---\n','\n'),g),g);input.push(id+';'+seen.get(text)+';'+r.events.filter(e=>e.k==='ask').map(e=>e.name==='readList'?e.value.slice(1,-1).replaceAll(' ','')||'-':+e.value).join(' '));want.push(id+';'+r.events.filter(e=>['act','ask','print'].includes(e.k)).map(e=>e.k==='print'?e.text:e.name+(e.arg??'')).join(','))}
 fs.writeFileSync(path.join(out,g+'.in'),input.join('\n'))
 const kotlin=g==='kotlin',cat=names.map(n=>kotlin?api[n][0]==='do'?api[n][3]?`fun ${n}(v: Int) { log.add("${n}" + v) }`:`fun ${n}() { log.add("${n}") }`:api[n][0]==='list'?`fun ${n}(): List<Int> { log.add("${n}"); return a[n++].split(",").filter { it != "-" }.map { it.toInt() } }`:api[n][0]==='num'?`fun ${n}(): Int { log.add("${n}"); return a[n++].toInt() }`:`fun ${n}(): Boolean { log.add("${n}"); return a[n++] == "1" }`:api[n][0]==='do'?api[n][3]?`void ${n}(int v) { log.add("${n}" + v); }`:`void ${n}() { log.add("${n}"); }`:api[n][0]==='list'?`List<Integer> ${n}() { log.add("${n}"); return Arrays.stream(a[n++].split(",")).filter(s -> !s.equals("-")).map(Integer::parseInt).toList(); }`:api[n][0]==='num'?`int ${n}() { log.add("${n}"); return Integer.parseInt(a[n++]); }`:`boolean ${n}() { log.add("${n}"); return a[n++].equals("1"); }`).join('\n')
 const code=[...seen].map(([text,f])=>{const [own,main]=text.split('\n---\n');return kotlin?`object ${f} {\n${own}\nfun go() {\n${main}\n}\n}`:`class ${f} extends Base {\n${own}\nstatic void go() {\n${main}\n}\n}`}).join('\n'),pick=[...seen.values()].map(f=>kotlin?`"${f}" -> ${f}.go()`:`case "${f}": ${f}.go(); break;`).join('\n')
 if(kotlin)fs.writeFileSync(out+'/K.kt',`class Cat(s: String) { val a = s.split(" "); val log = ArrayList<String>(); var n = 0\n${cat}\n}\nvar cat = Cat("")\nfun println(x: Any) { cat.log.add(x.toString()) }\n${code}\nfun main() { for (l in java.io.File("kotlin.in").readLines()) { val (id, f, a) = l.split(";"); cat = Cat(a); when (f) {\n${pick}\n}; kotlin.io.println(id + ";" + cat.log.joinToString(",")) } }`)
 else fs.writeFileSync(out+'/J.java',`import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\nclass Cat { String[] a; int n; List<String> log = new ArrayList<>(); Cat(String s) { a = s.split(" "); }\n${cat}\n}\nclass Base { static Cat cat; static void say(Object x) { cat.log.add(String.valueOf(x)); } }\n${code.replaceAll('System.out.println(','say(')}\npublic class J {\npublic static void main(String[] x) throws Exception { for (String l : java.nio.file.Files.readAllLines(java.nio.file.Path.of("java.in"))) { String[] p = l.split(";", -1); Base.cat = new Cat(p[2]); switch (p[1]) {\n${pick}\n} System.out.println(p[0] + ";" + String.join(",", Base.cat.log)); } } }`)
 if(kotlin)await run('kotlinc',['-nowarn','K.kt','-include-runtime','-d','k.jar']);else await run('javac',['J.java'])
 const got=(await run('java',kotlin?['-jar','k.jar']:['J'])).trim().split(/\r?\n/),off=want.findIndex((w,i)=>w!==got[i])
 if(off>=0||got.length!==want.length)throw Error(g+' differs\nours '+want[off]+'\nreal '+got[off])
 console.log(`${g}: ${seen.size} programs, ${cases.length} runs, identical to the real compiler.`)
}
const done=await Promise.allSettled(['java','kotlin'].map(compare));fs.rmSync(out,{recursive:true,force:true})
for(const d of done)if(d.status==='rejected'){console.error(d.reason.message);process.exitCode=1}
