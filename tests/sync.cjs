const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const source=fs.readFileSync(__dirname+'/../dist/sync.js','utf8')
async function test(hosted,beginner){
 const account='learner-id',prefix=hosted?'':'learner:'+account+':'
 const profile={account,beginner,revision:0,values:{},email:'test@example.org'}
 async function device(){
   const elements={},storage=new Map()
   const element=()=>({children:[],append(n){this.children.push(n)},prepend(n){this.children.unshift(n)},content:{querySelectorAll:()=>[]},querySelector(){return this.children.at(-1)}})
   const context={accountPrefix:prefix,preferences:{values:{}},window:{addEventListener(){}},document:{querySelector:()=>!hosted,createElement:element,getElementById:id=>elements[id]??=element(),addEventListener(){}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},setTimeout,clearTimeout,
   fetch:async(url,opts)=>{
     if(!opts.body)return Response.json(profile)
     assert.equal(opts.headers['X-Learner'],account)
     const body=JSON.parse(opts.body)
     if(body.revision!==profile.revision)return new Response(null,{status:409})
     profile.values=body.values
     return Response.json({revision:++profile.revision})
   }}
   await vm.runInNewContext(source,context)
   assert.equal(elements.cpIntro.hidden,!beginner)
   return context
 }
 const first=await device(),stale=await device()
 first.progressStore.setItem(prefix+'codepath-ranked-v1','{"hero":5}')
 assert(await first.saveProgress())
 assert.equal((await device()).progressStore.getItem(prefix+'codepath-ranked-v1'),'{"hero":5}')
 stale.progressStore.setItem(prefix+'codepath-ranked-v1','{"hero":2}')
 assert.equal(await stale.saveProgress(),false)
 assert.equal(profile.values['codepath-ranked-v1'],'{"hero":5}')
}
Promise.all([test(true,true),test(false,false)]).then(()=>console.log('Browser bootstrap, guided view, cross-device restore and stale save rejection passed.'))
