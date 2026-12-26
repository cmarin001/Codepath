const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),{readFileSync}=require('node:fs')
const read=f=>readFileSync(__dirname+'/../public/'+f,'utf8')
const lessons=['a','b','c','d','e','f','g','h','first','second'].map(id=>({id}))
const boot=extra=>vm.runInNewContext(read('members.js')+';members',{document:{querySelector:()=>null},visuals:{list:lessons,packs:[{lessons:[['first'],['second']]}]},...extra})
const free=['','#archive','#roadmap','#tutor','#ide','#terminal','#reading','see-a','see-first','module-1','module-7','module-1-100','drill-1','drill-100','master-array','#era','#era-1','#era-w1-100','#era-founder-1','#motiff-1','#motiff-w1-001','#motiff-garden-2','#rift','#rift-w1-005','case-bread','case-vans','case-level-100','case-levels-3']
const account=['see-second','module-2-1','module-12-100','drill-101','drill-2000','master-stack','ranked','#era-2','#era-w2-001','#era-w10-001','#era-w1-0010','#era-founder-10','#era-lab','#era-real-proxy','#era-flow','#era-compare-a-b','#motiff-10','#motiff-w13-100','#rift-range','#rift-w2-001','case-alibi','case-level-101','case-level-1000']
test('A guest opens the first part of everything, and an account opens the rest',()=>{
 const guest=boot({}),member=boot({progressStore:{}})
 for(const a of free)assert.equal(guest.open(a),true,a)
 for(const a of account)assert.equal(guest.open(a),false,a)
 for(const a of [...free,...account])assert.equal(member.open(a),true,a)
})
test('Every door asks before it opens',()=>{
 for(const f of ['visuals','course','bank','masterclass','ranked','archive','era','rift','quest','detective'])assert.match(read(f+'.js'),/members\.wall\(/,f)
})
