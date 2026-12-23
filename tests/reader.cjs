const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const read=k=>fs.readFileSync(__dirname+'/../dist/'+k+'.js','utf8')
const src=['data','reading','reader'].map(read).join('\n;').replace('return {refresh,open,close}', 'return {refresh,open,close,findSection,example,blank,textBlocks}')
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
 // Text pieces as PDF.js reports them: [text, x, baseline, font, width, size]
 const blocks=rows=>JSON.parse(JSON.stringify(l.textBlocks({styles:{p:{fontFamily:'serif'},m:{fontFamily:'monospace'}},
   items:rows.map(([str,x,y,fontName,width,height=10])=>({str,fontName,width,height,transform:[height,0,0,height,x,y]}))})))
 assert.deepEqual(blocks([]),[])
 assert.deepEqual(blocks([['',50,700,'p',0],[' ',50,700,'p',5]]),[])
 // Wrapped lines join, inline code stays in its sentence, a hyphenated word is repaired.
 assert.deepEqual(blocks([['The ',50,700,'p',20],['is',70,700,'m',12],[' check is a func-',82,700,'p',90],['tion of',50,687,'p',40]]),
   [{code:false,text:'The is check is a function of'}])
 // A paragraph starts after a gap, an indent or a size change.
 assert.deepEqual(blocks([['Title',50,740,'p',60,20],['One',50,710,'p',30],['two.',50,697,'p',30],['Three',65,684,'p',30],['four.',50,671,'p',30],['Five.',50,650,'p',30]]).map(b=>b.text),
   ['Title','One two.','Three four.','Five.'])
 // Hanging bullets keep their second line.
 assert.deepEqual(blocks([['• One',50,700,'p',30],['two',62,687,'p',20],['• Three',50,674,'p',30]]).map(b=>b.text),['• One two','• Three'])
 // Code keeps its lines and indentation. A margin note beside it is prose.
 assert.deepEqual(blocks([['fun f() {',50,700,'m',54],['Declares f',200,700,'p',50],['g()',62,690,'m',18],['}',50,680,'m',6],['Then',50,650,'p',30]]),
   [{code:true,text:'fun f() {'},{code:false,text:'Declares f'},{code:true,text:'  g()\n}'},{code:false,text:'Then'}])
 const a=l.blank(),b=l.blank();a.notes[1]='A';a.pins.push(1);assert(!b.notes[1]&&!b.pins.length)
}
