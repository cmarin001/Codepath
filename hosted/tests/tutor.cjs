const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const source=fs.readFileSync(__dirname+'/../public/tutor.js','utf8')
for(const language of ['en','es']){
const seen={}
for(let selected=0;selected<6;selected++){
for(const [answers,expected] of [[[0,0,0,0,0],0],[[0,0,2,0,1],0],[[0,0,3,0,2],0],[[1,2,0,1,3],4],[[2,3,0,2,0],5],[[2,2,1,1,1],2],[[1,1,2,0,2],3],[[1,1,1,2,3],1]]){
 let hero=null
 const storage=new Map(),root={querySelector:()=>null},main={}
 let pending
 const handlers={}
 const context={page:10,preferences:{values:{language}},document:{addEventListener:(event,fn)=>{handlers[event]=fn},querySelector:s=>s==='#mt'?root:null},main,
 ranked:{player:()=>({hero}),select:(id,quiet,stay)=>{assert(quiet&&stay);hero=id},avatar:()=>'<svg></svg>'},esc:String,setTimeout:(fn,delay)=>pending={fn,delay},clearTimeout(id){if(id===pending)pending=null},
 progressStore:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}}
 function boot(){
 const c={...context}
 vm.runInNewContext(source.replace('return {show,evidence','return {state:()=>session,answer,show,evidence'),c)
 c.mentor.show();return c.mentor
 }
 let m=boot()
 const click=action=>root.onclick({target:{closest:()=>({dataset:{do:action}})}})
 assert.equal(m.state().phase,'choose')
 assert.equal(main.innerHTML.match(/data-hero=/g).length,6)
 assert(!main.innerHTML.includes('<pre>'))
 root.onclick({target:{closest:()=>({dataset:{hero:String(selected)}})}})
 assert.equal(hero,selected)
 assert(main.innerHTML.includes(m.voice(hero,'hello')))
 for(const event of ['trait','hello','plan','ok','retry','pause','recall','win','play','trace','tip','analogy']){
 const text=m.voice(hero,event,expected)
 assert(text&&!text.includes('|'))
 ;(seen[event]??=new Set()).add(text)
 }
 for(const [j,a] of answers.entries()){
 assert.equal(m.state().phase,'profile')
 assert.equal(m.state().step,j)
 assert(main.innerHTML.includes(['Ember','Moss','Vesper','Nova','Mango','Limón'][selected]))
 assert(!main.innerHTML.includes('<pre>'))
 click('pick'+a)
 if(j===1)m=boot()
 }
 assert.equal(m.state().phase,'open')
 assert.equal(m.state().i,expected)
 click('adjust');assert.equal(m.state().step,0)
 answers.forEach(a=>click('pick'+a))
 click('start')
 assert.equal(m.state().phase,'practice')
 assert.equal(m.state().i,expected)
 assert.equal(m.state().mode,answers[3])
 assert.equal(pending.delay,300000)
 const initialTimer=pending
 handlers.scroll()
 assert.notEqual(pending,initialTimer)
 assert.equal(pending.delay,300000)
 assert(main.innerHTML.includes(language==='es'?'Sigue el ejemplo':'Follow the example'))
 if(answers[0]===0&&answers[2]===2)assert(main.innerHTML.includes('System.out.println'))
 if(answers[0]===0&&answers[2]===3)assert(main.innerHTML.includes('println!'))
 assert.equal(JSON.parse(storage.get('codepath-tutor-v1')).answers,0)
 if(answers[3]===2){const html=main.innerHTML;click('modify');assert.notEqual(main.innerHTML,html)}
 const correct=()=>{const {i,row}=m.state();m.answer(m.topics[i][9+row][1])}
 m.answer('wrong');assert(main.innerHTML.includes(m.voice(hero,'retry')));m.answer('wrong');assert.equal(m.state().row,1)
 correct();correct();assert.equal(m.state().phase,'reason')
 correct();assert.equal(m.state().phase,'transfer')
 correct();assert.equal(m.state().phase,'close');assert(main.innerHTML.includes(m.voice(hero,'recall')))
 const p=JSON.parse(storage.get('codepath-tutor-v1'))
 assert.deepEqual(p.profile,answers)
 assert(p.log.length===2&&p.skills.some(t=>t.transfer))
 assert(p.skills.every(t=>t.p>0&&t.p<1))
 m.evidence(10,'Ownership',true,true)
 assert.equal(JSON.parse(storage.get('codepath-tutor-v1')).log.at(-1).kind,'code')
 m=boot();assert.equal(m.state().phase,'open')
 const before=storage.get('codepath-tutor-v1')
 click('switch');const other=(selected+1)%6
 root.onclick({target:{closest:()=>({dataset:{hero:String(other)}})}})
 assert.equal(hero,other);assert(main.innerHTML.includes(m.voice(other,'plan')))
 assert.equal(storage.get('codepath-tutor-v1'),before)
}
}
for(const [event,lines] of Object.entries(seen))assert.equal(lines.size,event==='analogy'?36:6,event)
}
