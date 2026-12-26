const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const source = ['kotlin','ide'].map(f => fs.readFileSync(__dirname+'/../public/'+f+'.js','utf8')).join('\n;')
const {runKotlin:run,liveIDE:ide} = vm.runInNewContext(source + '\n;({runKotlin,liveIDE})')
let tests=0
for (const [i,src,cases] of ide.programs) {
  const results = ide.check(src,cases)
  for (const r of results) {
    assert(r.pass,JSON.stringify({i,r}))
    tests++
  }
  assert(ide.check('println("wrong")',cases).every(r=>!r.pass))
}
const search=ide.programs.find(([i])=>i===7)[1]
for(let k=-20;k<=20;k++){
  const r=run(search,[String(k)])
  assert.equal(+r.output[0],[1,3,3,6,9].filter(x=>x<k).length)
  assert(r.frames.every(f=>f.line>0&&f.line<=search.split('\n').length))
}
const r=run('var x = 1\nprintln(x)\nx += 3\nprintln(x)')
assert.equal(r.output.join(','),'1,4')
assert.equal(r.frames[0].vars.x,1)
assert.equal(r.frames[2].vars.x,4)
assert.equal(r.frames[2].printed,1)
assert.equal(run('val x = 1\nx++').error.line,2)
assert.equal(run('println(5 / 2)').output[0],'2')
assert.equal(run('println(1/0)').error.message,'Division by zero')
assert.equal(run('println(readln())').error.message,'Missing input line')
assert.equal(run('val a = listOf(1)\nprintln(a[3])').error.line,2)
assert.match(run('while (true) {}').error.message,/limit/)
assert.match(run('fun f() = f()\nf()').error.message,/nested/)
assert.equal(run('println(false && 1/0 == 1)').output[0],'false')
assert.equal(run('fun sum(n: Int): Int = if (n == 0) 0 else n + sum(n-1)\nprintln(sum(5))').output[0],'15')
assert.equal(run('val n = 42\nprintln("value $n")').output[0],'value 42')
for (const text of ['val x =','1 + )','window.alert("x")','fetch("bad")','eval("1")','constructor()','while (true) {','import java.io.File']) assert(run(text).error,text)
assert.equal(run('println("<img>")').output[0],'<img>')
// One key on a text with the cursor at | (or a selection between two of them).
const key=(text,k,opts)=>{const from=text.indexOf('|'),end=text.lastIndexOf('|'),v=text.replaceAll('|',''),to=end>from?end-1:from,e=ide.edit(v,from,to,k,opts);if(!e)return null;const n=v.slice(0,e.from)+e.put+v.slice(e.to);return e.at===e.end?n.slice(0,e.at)+'|'+n.slice(e.at):n.slice(0,e.at)+'|'+n.slice(e.at,e.end)+'|'+n.slice(e.end)}
for(const [text,k,want,opts] of [
 ['a|b','Tab','a    |b'],['a|b','Tab','a  |b',{tab:2}],['|a\nb|','Tab','|    a\n    b|'],['|a\n|b','Tab','|    a|\nb'],['\n|','Tab','\n    |'],
 ['    a|','Untab','a|'],['  |a','Untab','|a'],['|a','Untab',null],['|    a\n  b|','Untab','|a\nb|'],
 ['  a|','Comment','  // a|'],['  // a|','Comment','  a|'],['|a\n\n  b|','Comment','|// a\n\n  // b|'],['|// a\nb|','Comment','|// // a\n// b|'],
 ['  a|','Enter','  a\n  |'],['a {|','Enter','a {\n    |'],['  a {|}','Enter','  a {\n      |\n  }'],
 ['f|','(','f(|)'],['f|x','(',null],['f(|)',')','f()|'],['|a|','"','"|a|"'],['a|','"',null],['(|)','Backspace','|'],['a|','Backspace',null],['f|','(',null,{pairs:false}],
 ['{\n    |','}','{\n}|']]) assert.equal(key(text,k,opts),want,JSON.stringify([text,k]))
assert.equal(ide.tidy('fun main() {\nif (a) {\n println("{") // {\n} else {\nb\n}\n\n}',2),'fun main() {\n  if (a) {\n    println("{") // {\n  } else {\n    b\n  }\n\n}')
for(const [,src] of ide.programs)assert.equal(ide.tidy(src),src)// The starters are already in order.
const benchWith=saved=>vm.runInNewContext(fs.readFileSync(__dirname+'/../public/bench.js','utf8')+'\n;bench',{localStorage:{getItem:()=>saved}})
assert.equal(benchWith('{"size":18,"tab":"2","wrap":"<b>"}').values.size,18);assert.equal(benchWith('{"tab":"2"}').values.tab,2);assert.equal(benchWith('{"wrap":"<b>"}').values.wrap,'off');assert.equal(benchWith('broken').values.size,14);assert.equal(benchWith('null').values.size,14)
console.log(tests+' Kotlin example cases, 41 binary searches, traces, runtime errors and limits passed.')
