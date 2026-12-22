const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const read=k=>fs.readFileSync(__dirname+'/../public/'+k+'.js','utf8')
const src=['data','reading','reader'].map(read).join('\n;').replace('return {refresh,open,close}', 'return {refresh,open,close,findSection,example,blank}')
for(const language of ['en','es']){
 const scope={localStorage:{getItem:()=>null},preferences:{values:{language}},atob,Blob,esc:String}
 const {libraryView:l,readings,reading}=vm.runInNewContext(src+';({libraryView,readings,reading})',scope)
 assert(l.example().size>1500)
 assert.equal(l.findSection([{title:'2.10 Other',dest:1,items:[{title:'2.1 Variables',dest:2}]}],'§2.1 · Basics','variables'),2)
 assert.equal(l.findSection(null,'§2.1','test'),undefined)
 assert.equal(l.findSection([{title:'Elvis',dest:4}],'Ch. 6','elvis'),4)
 for(const [i,row] of readings.entries()){
   assert(reading(i).includes('data-book="'+row[1]+'" data-reading="'+i+'"'))
   assert(reading(i).includes(language==='es'?'Leer en el libro':'Read in book'))
 }
 const a=l.blank(),b=l.blank();a.notes[1]='A';a.pins.push(1);assert(!b.notes[1]&&!b.pins.length)
}

// The GitHub copies are optional. Keep the local-only route for other titles.
async function hostedBooks(language){
 const requests=[]
 const scope={localStorage:{getItem:()=>null},preferences:{values:{language}},atob,Blob,esc:String,
   fetch:async(url,options)=>{requests.push({url,options});return new Response('%PDF-1.7')}}
 const code=src.replace('findSection,example,blank}', 'findSection,example,blank,downloadBook}')
 const {libraryView:l,hostedFiles,hostedURL,reading,lessons,companionBooks}=vm.runInNewContext(
   code+';({libraryView,hostedFiles,hostedURL,reading,lessons,companionBooks})',scope)
 const linked=new Set(),covered=new Set()
 for(const i of lessons.keys()){
   for(const [,k] of reading(i).matchAll(/data-book="([^"]+)"/g)){
     if(hostedURL(k)){linked.add(k);covered.add(i)}
   }
 }
 assert.equal(covered.size,20)
 assert.deepEqual([...linked].sort(),['AndroidK','D','HandsDS','Joy','K','PatternsK'])
 assert.equal(requests.length,0)
 assert.equal(hostedURL('J'),'')
 assert.equal(companionBooks[20].PatternsK,'strategy')
 assert.match(reading(21),language==='es'?/Lectura complementaria/:/Related reading/)
 assert.equal(l.findSection([{title:'Chapter 40',dest:2},{title:'Chapter 4: Stacks',dest:3}],'Ch. 4 · Stack','stack'),3)
 for(const k of linked){
   const url=new URL(hostedURL(k))
   assert.equal(url.origin,'https://raw.githubusercontent.com')
   assert.equal(decodeURIComponent(url.pathname),'/cmarin001/Codepath/main/hosted/'+hostedFiles[k])
   assert.equal(await (await l.downloadBook(url.href)).text(),'%PDF-1.7')
   assert.equal(requests.at(-1).options.credentials,'omit')
 }
 scope.fetch=async()=>new Response('not found',{status:404})
 await assert.rejects(l.downloadBook(hostedURL('K')),/404/)
 scope.fetch=async()=>new Response('<html>')
 await assert.rejects(l.downloadBook(hostedURL('K')),/Invalid PDF/)
}
Promise.all(['en','es'].map(hostedBooks)).catch(error=>{console.error(error);process.exitCode=1})
