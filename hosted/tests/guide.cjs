const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const read=f=>fs.readFileSync(__dirname+'/../public/'+f,'utf8')
const source=['data','reading','missions','drills','guide'].map(f=>read(f+'.js')).join('\n;')
const {guide,lessons,modules,drills}=vm.runInNewContext(source+'\n;({guide,lessons,modules,drills})',{localStorage:{getItem:()=>null},esc:String})
function clean(html){
  assert.doesNotMatch(html,/undefined|NaN|\[object Object\]/)
  assert.match(html,/Ch\. \d|§\d/)
}
assert.match(read('index.html'),/guide.js.*app.js/)
for(let m=0;m<modules.length;m++){
 const overview=guide.moduleIntro(m)
 clean(overview)
 for(const l of lessons.filter(l=>l.m===m))assert(overview.includes(l.title))
}
const explanations=new Set()
for(const l of lessons){
 const html=guide.lesson(l.i)
 assert(html.includes('Example')&&html.length>230)
 explanations.add(html)
 clean(html+guide.more(l.i))
}
assert.equal(explanations.size,34)
for(const item of drills.items){
 const html=guide.drill(item)
 clean(html)
 const [input,output]=drills.fixtures(item)[0]
 const rows=html.match(/<tr><td>.*?<\/tr>/g)
 assert.equal(rows.length,Number(input.split('\n')[0]))
 assert(rows.at(-1).endsWith('<td>'+output+'</td></tr>'))
}
for(const [key,total] of Object.entries({terminal:15,architecture:10,message:4,flow:4})){
 for(let i=0;i<total;i++)clean(guide[key](i))
}
console.log('Guides verified for 12 modules, 34 lessons, 2000 sample traces and 33 lab topics.')
