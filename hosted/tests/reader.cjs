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
