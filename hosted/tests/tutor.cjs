const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const source=fs.readFileSync(__dirname+'/../public/tutor.js','utf8')
for(const language of ['en','es']){
 const storage=new Map(),root={querySelector:()=>null},main={}
 const context={preferences:{values:{language}},document:{querySelector:s=>s==='#mt'?root:null},main,
 ranked:{player:()=>({hero:5}),avatar:()=>'<svg></svg>'},esc:String,setTimeout:()=>0,clearTimeout(){},
 progressStore:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}}
 vm.runInNewContext(source.replace('return {show,evidence','return {state:()=>session,answer,show,evidence'),context)
 const m=context.mentor,click=action=>root.onclick({target:{closest:()=>({dataset:{do:action}})}})
 m.show()
 assert.equal(m.state().phase,'open')
 assert(main.innerHTML.includes('Limón'))
 click('adjust');assert.equal(m.state().phase,'open')
 click('start')
 const correct=()=>{const {i,row}=m.state();m.answer(m.topics[i][9+row][1])}
 m.answer('wrong');m.answer('wrong');assert.equal(m.state().row,1)
 correct();correct();correct();correct()
 assert.equal(m.state().phase,'practice')
 correct();assert.equal(m.state().phase,'reason')
 correct();assert.equal(m.state().phase,'transfer')
 correct();assert.equal(m.state().phase,'close')
 const p=JSON.parse(storage.get('codepath-tutor-v1'))
 assert(p.assessed&&p.log.length===2&&p.skills.some(t=>t.transfer))
 assert(p.skills.every(t=>t.p>0&&t.p<1))
 m.evidence(10,'Ownership',true,true)
 assert.equal(JSON.parse(storage.get('codepath-tutor-v1')).log.at(-1).kind,'code')
}
