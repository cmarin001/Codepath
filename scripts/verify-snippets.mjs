// Compiles and runs every kt and java example of the topic guides and compares "println(x) // expected" with the real output.
// Run by hand: KOTLINC=/path/to/kotlinc JAVA_HOME=/path/to/jdk node scripts/verify-snippets.mjs [part of a file name]
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {parse} from './guides.mjs'
const home=process.env.JAVA_HOME,kotlin=process.env.KOTLINC
if(!home||!kotlin)throw Error('Set JAVA_HOME (21 or newer) and KOTLINC (the folder with lib/kotlin-compiler.jar)')
const dir=mkdtempSync(join(tmpdir(),'guides-')),java=join(home,'bin','java'),lib=join(kotlin,'lib'),cp=[join(dir,'out'),join(lib,'kotlin-stdlib.jar'),join(lib,'kotlinx-coroutines-core-jvm.jar')].join(process.platform==='win32'?';':':')
const run=(cmd,args)=>new Promise(ok=>{const p=spawn(cmd,args);let out='';p.stdout.on('data',d=>out+=d);p.stderr.on('data',d=>out+=d);const t=setTimeout(()=>p.kill(),110000);p.on('close',code=>{clearTimeout(t);ok({code,out})})})
const list=parse().filter(g=>['kt','java'].includes(g.lang)&&g.at.includes(process.argv[2]||''))
mkdirSync(join(dir,'src'));mkdirSync(join(dir,'out'))
const imports='java.util java.util.function java.util.stream java.util.concurrent java.util.concurrent.atomic java.io java.nio.file java.time java.time.format java.util.regex java.math java.nio.charset'.split(' ').map(p=>'import '+p+'.*;').join('\n')
for(const [i,g] of list.entries()){
  const pkg='g'+i,own=g.code.filter(l=>/^import /.test(l)),rest=g.code.filter(l=>!/^(import|package) /.test(l)).join('\n')
  // One small file per guide: a broken example is reported with its own name.
  if(g.lang==='kt')writeFileSync(join(dir,'src',pkg+'.kt'),'@file:JvmName("Main")\npackage '+pkg+'\n'+own.join('\n')+'\n'+(/^(suspend )?fun main/m.test(rest)?rest:'fun main() {\n'+rest+'\n}')+'\n')
  else{mkdirSync(join(dir,'src',pkg));writeFileSync(join(dir,'src',pkg,'Main.java'),'package '+pkg+';\n'+imports+'\n'+own.join('\n')+'\npublic class Main {\n public static void main(String[] args) throws Exception {\n'+rest+'\n }\n}\n')}
}
// One JVM runs them all and separates their output.
writeFileSync(join(dir,'src','Run.java'),`import java.io.*;import java.nio.charset.StandardCharsets;public class Run{public static void main(String[] a)throws Exception{PrintStream real=new PrintStream(new FileOutputStream(FileDescriptor.out),true,"UTF-8");
for(int i=0;i<${list.length};i++){var b=new ByteArrayOutputStream();System.setOut(new PrintStream(b,true,"UTF-8"));String err="";try{var m=Class.forName("g"+i+".Main").getMethod("main",String[].class);m.invoke(null,(Object)new String[0]);}catch(Throwable t){err=String.valueOf(t.getCause()==null?t:t.getCause());}
real.println("@@"+i);real.print(b.toString(StandardCharsets.UTF_8));if(!err.isEmpty())real.println("\\n!!"+err);real.println("@@end");}System.exit(0);}}`)
const has=l=>list.some(g=>g.lang===l),src=join(dir,'src'),opts=['-encoding','UTF-8','-proc:none','-nowarn','-d',join(dir,'out')]
const [k,j]=await Promise.all([
  has('kt')?run(java,['-Xmx1500m','-cp',join(lib,'kotlin-compiler.jar'),'org.jetbrains.kotlin.cli.jvm.K2JVMCompiler','-nowarn','-no-stdlib','-cp',cp,'-d',join(dir,'out'),...list.flatMap((g,i)=>g.lang==='kt'?[join(src,'g'+i+'.kt')]:[])]):{code:0,out:''},
  run(join(home,'bin','javac'),[...opts,'-Xmaxerrs','500',join(src,'Run.java'),...list.flatMap((g,i)=>g.lang==='java'?[join(src,'g'+i,'Main.java')]:[])])])
const named=s=>s.replaceAll(/\S*[\\/]g(\d+)(\.kt|[\\/]Main\.java)/g,(_,n)=>list[n].at+' ['+list[n].name+']')
let bad=0
if(k.code||j.code){console.log(named(k.out).split('\n').filter(l=>/error|\[/.test(l)).join('\n'));console.log(named(j.out));bad=1}
else{
  const r=await run(java,['-Dfile.encoding=UTF-8','-cp',cp,'Run'])
  for(const [i,g] of list.entries()){
    const real=(r.out.replaceAll('\r\n','\n').split('@@'+i+'\n')[1]||'!!no output').split('@@end')[0],lines=real.split('\n').map(s=>s.trimEnd())
    const want=g.code.map(l=>l.match(/print(?:ln)?\(.*\/\/ (.*)$/)?.[1]).filter(x=>x!=null)
    let from=0;const missing=want.find(w=>{const n=lines.indexOf(w.trimEnd(),from);from=n+1;return n<0})
    if(missing!=null||real.includes('!!')){bad++;console.log(g.at+' ['+g.name+'] expected '+JSON.stringify(missing)+' but printed:\n'+real)}
  }
}
rmSync(dir,{recursive:true,force:true})
console.log(bad?'FAILED':list.length+' examples compiled and printed what they promise')
process.exitCode=bad?1:0
