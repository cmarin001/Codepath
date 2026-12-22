const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs')
const source=fs.readFileSync(__dirname+'/../public/sync.js','utf8')
async function test(fail){
 const calls=[],scripts=['masterclass.js','tutor.js','app.js'].map(src=>({getAttribute:()=>src}))
 const elements={cpAccount:{append(){}},cpSync:{},cpScripts:{content:{querySelectorAll:()=>scripts}}}
 const context={preferences:{values:{language:'en'}},fetch:async()=>({status:401}),
 document:{getElementById:id=>elements[id],querySelector:()=>null,createElement:()=>({}),body:{append(el){
   calls.push(el.src)
   if(el.src==='masterclass.js'&&fail)return el.onerror()
   if(el.src.startsWith('masterclass.js'))context.masterclass={}
   if(el.src==='app.js')assert(context.masterclass)
   el.onload()
 }}}}
 await vm.runInNewContext(source,context)
 assert.equal(calls.at(-1),'app.js')
 assert.equal(calls.length,fail?4:3)
 assert(!elements.cpSync.textContent.includes('Could not'))
}
Promise.all([test(false),test(true)]).catch(err=>{console.error(err);process.exitCode=1})
