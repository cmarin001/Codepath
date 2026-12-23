// Compares the adventure's runner with the real Kotlin and Java compilers: same program, same answers from the world, same calls.
// Needs kotlinc and javac. Run: node hosted/tests/quest-real.mjs
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {spawn} from 'node:child_process'
import {levelsOf,playable} from '../public/quest-levels.js'
import {print,api,parse} from '../public/quest-lang.js'
import {record} from '../public/quest-check.js'
const out=fs.mkdtempSync(path.join(os.tmpdir(),'quest-')),all=Array.from({length:playable},(_,i)=>levelsOf(i+1)).flat()
// Extra programs use variables, arithmetic, break and text, which these levels do not need yet.
const more={kotlin:['var a = 7\nwhile (a > 0) {\n  a -= 3\n  if (a == 1) break\n  println("a $a")\n}\nprintln(a * -7 / 2 % 5)','for (i in 0 until 4) {\n  if (i == 2) continue\n  println(i * i - 1 >= 0 && i != 3)\n}\nval big = 2147483647\nprintln(big + 1)','val t = true || false && false\nprintln("x ${t}")\nfor (k in 3..1) println(k)\nprintln((1 + 2) * 3 - 10 / 4)'],
java:['int a = 7;\nwhile (a > 0) {\n  a -= 3;\n  if (a == 1) break;\n  System.out.println("a " + a);\n}\nSystem.out.println(a * -7 / 2 % 5);','for (int i = 0; i < 4; i++) {\n  if (i == 2) continue;\n  System.out.println(i * i - 1 >= 0 && i != 3);\n}\nfinal int big = 2147483647;\nSystem.out.println(big + 1);','boolean t = true || false && false;\nSystem.out.println("x " + t);\nSystem.out.println((1 + 2) * 3 - 10 / 4);']}
const run=(cmd,args)=>new Promise((ok,no)=>{let text='',err='';const p=spawn(cmd,args,{cwd:out,shell:true});p.stdout.on('data',d=>text+=d);p.stderr.on('data',d=>err+=d);p.on('close',c=>c?no(Error(cmd+' '+c+'\n'+err.slice(0,1500))):ok(text))})
async function compare(g){
 const cases=[];for(const l of all)l.places.forEach((p,i)=>cases.push([l.id+'/'+i,print(l.ref,g).text,p]));more[g].forEach((m,i)=>cases.push(['more/'+i,m,all[0].places[0]]))
 const names=Object.keys(api),seen=new Map();for(const [,text] of cases)if(!seen.has(text))seen.set(text,'p'+seen.size)
 const input=[],want=[]
 for(const [id,text,p] of cases){const r=record(p,parse(text,g),g);input.push(id+';'+seen.get(text)+';'+r.events.filter(e=>e.k==='ask').map(e=>+e.value).join(''));want.push(id+';'+r.events.filter(e=>['act','ask','print'].includes(e.k)).map(e=>e.k==='print'?e.text:e.name).join(','))}
 fs.writeFileSync(path.join(out,g+'.in'),input.join('\n'))
 const kotlin=g==='kotlin',cat=names.map(n=>kotlin?api[n][0]==='do'?`fun ${n}() { log.add("${n}") }`:`fun ${n}(): Boolean { log.add("${n}"); return a[n++] == '1' }`:api[n][0]==='do'?`void ${n}() { log.add("${n}"); }`:`boolean ${n}() { log.add("${n}"); return a.charAt(n++) == '1'; }`).join('\n')
 const code=[...seen].map(([text,f])=>kotlin?`fun ${f}(cat: Cat) {\n${text}\n}`:`static void ${f}(Cat cat) {\n${text}\n}`).join('\n'),pick=[...seen.values()].map(f=>kotlin?`"${f}" -> ${f}(now)`:`case "${f}": ${f}(now); break;`).join('\n')
 if(kotlin)fs.writeFileSync(out+'/K.kt',`class Cat(val a: String) { val log = ArrayList<String>(); var n = 0\n${cat}\n}\nvar now = Cat("")\nfun println(x: Any) { now.log.add(x.toString()) }\n${code}\nfun main() { for (l in java.io.File("kotlin.in").readLines()) { val (id, f, a) = l.split(";"); now = Cat(a); when (f) {\n${pick}\n}; kotlin.io.println(id + ";" + now.log.joinToString(",")) } }`)
 else fs.writeFileSync(out+'/J.java',`import java.util.*;\nclass Cat { String a; int n; List<String> log = new ArrayList<>(); Cat(String a) { this.a = a; }\n${cat}\n}\npublic class J { static Cat now;\n${code.replace(/System\.out\.println\((.*)\);$/gm,'now.log.add("" + ($1));')}\npublic static void main(String[] x) throws Exception { for (String l : java.nio.file.Files.readAllLines(java.nio.file.Path.of("java.in"))) { String[] p = l.split(";", -1); now = new Cat(p[2]); switch (p[1]) {\n${pick}\n} System.out.println(p[0] + ";" + String.join(",", now.log)); } } }`)
 if(kotlin)await run('kotlinc',['-nowarn','K.kt','-include-runtime','-d','k.jar']);else await run('javac',['J.java'])
 const got=(await run('java',kotlin?['-jar','k.jar']:['J'])).trim().split(/\r?\n/),off=want.findIndex((w,i)=>w!==got[i])
 if(off>=0||got.length!==want.length)throw Error(g+' differs\nours '+want[off]+'\nreal '+got[off])
 console.log(`${g}: ${seen.size} programs, ${cases.length} runs, identical to the real compiler.`)
}
const done=await Promise.allSettled(['java','kotlin'].map(compare));fs.rmSync(out,{recursive:true,force:true})
for(const d of done)if(d.status==='rejected'){console.error(d.reason.message);process.exitCode=1}
