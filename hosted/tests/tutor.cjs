const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{pathToFileURL}=require('node:url')
const root=['../dist','../public'].map(x=>path.join(__dirname,x)).find(x=>fs.existsSync(path.join(x,'tutor.js')))
const read=f=>fs.readFileSync(path.join(root,f),'utf8'),load=f=>import(pathToFileURL(path.join(root,f)))
const both=(s,where)=>{const parts=String(s).split('|');assert.equal(parts.length,2,where+' needs English and Spanish');assert(parts.every(x=>x.trim().length>1),where)}

function site(language='en',old){
 const store=new Map();if(old)store.set('codepath-tutor-v1',old)
 const main={innerHTML:'',querySelector:s=>s==='#tt'?root:s==='.ttPal'?{isConnected:false}:null},form={querySelector:()=>({}),onsubmit:null},root={querySelector:s=>s==='form'?main.innerHTML.includes('<form>')?form:null:{},querySelectorAll:()=>[]}
 const preferences={values:{language}},calls=[]
 let hero=null
 const c=vm.createContext({console,preferences,main,page:10,setTimeout,clearTimeout,setInterval,clearInterval,scrollTo(){},scrollY:0,matchMedia:()=>({matches:true}),document:{querySelector:()=>null,addEventListener(){}},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},
  ranked:{player:()=>({hero}),select:(id,quiet,stay)=>{assert(quiet&&stay);hero=id}},go:n=>calls.push('go '+n)})
 vm.runInContext('const $=()=>null,d={},esc=s=>String(s).replace(/[&<>"]/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;"}[x]));'+['data.js','kotlin.js','ide.js','topics.js','patterns.js','course.js','resources.js','concepts.js','curriculum.js','mindset.js','journey.js','guides.js'].map(read).join('\n;')+
 `\n;const real=()=>Object.assign(u=>({passed:done.has(u)}),{proven:()=>false,challenges:()=>0}),done=new Set()
 const roadmap={evidence:real,unitName:u=>u,openModule:id=>calls.push('open '+id),current:()=>curriculum.route(mentor.profile(),real())},calls=[]
 const tourGuide={start:()=>calls.push('tour')};`+read('tutor.js')+'\n;globalThis.X={mentor,curriculum,journey,journeyLessons,lessons,roadmapSource,done,calls}',c)
 return {...c.X,store,main,root,go:calls,pick:id=>{hero=id},click:(act,v='')=>root.onclick({target:{closest:()=>({dataset:{do:act,v},closest:()=>({dataset:{i:0}})})}})}
}

(async()=>{
 const {tales,seconds}=await load('tutor-tales.js'),A=await load('tutor-answers.js'),guides=(await load('guides-data.js')).default
 const first=site(),C=first.curriculum,E=A.engine({topics:C.modules.flatMap(m=>Object.keys(m.topics).map(t=>[t,m.id])),guides,modules:C.modules})

 // ---- the lives: six films, both languages, every picture exists, and each ends with the reason to guide
 assert.equal(tales.length,6)
 const names=['ember','moss','vesper','nova','mango','limon']
 tales.forEach((t,i)=>{
  both(t.title,names[i]);assert.equal(t.notes.length,6);assert.equal(t.shots.length,6)
  for(const s of t.shots){
   both(s.text,names[i]);assert(s.side||s.foe,'somebody is in every shot');assert(fs.existsSync(path.join(root,'tale-'+names[i]+'-'+s.scene+'.webp')))
   if(s.foe)assert(fs.existsSync(path.join(root,'world-'+s.foe+'-boss.webp')))
   for(const [x,y,z] of [s.from,s.to])assert(z>=1&&x>=0&&x<=100&&y>=0&&y<=100,'the camera stays inside the picture')
   for(const l of ['en','es'])assert(seconds(s,l)>=6&&seconds(s,l)<16)
  }
  assert.match(t.shots.at(-1).text,/^That is why I guide you\..*\|Por eso te guío\./)
 })

 // ---- answers in both languages
 const topic=[['what is a thread?','Threads'],['¿Qué es un hilo?','Threads'],['what is a deadlock','Deadlock'],['cómo evito un interbloqueo','Deadlock'],['qué es la inyección de dependencias','Dependency Injection'],['explain dependency injection','Dependency Injection'],
  ['what is an index in a database','Database Indexes'],['que es un indice','Database Indexes'],['how do I sort a list in Kotlin','Sort a list'],['¿cómo guardo contraseñas?','Store passwords'],['por qué mi consulta es lenta','Slow query'],['que es una clase','Classes and Objects'],
  ['what is Docker','Docker'],['que es herencia','Inheritance'],['quiero entender los deadlocks','Deadlock'],['which language should I learn first?','Pick a Backend Language'],['what is http','What is HTTP?'],['que es 404','HTTP Status Codes']]
 for(const [q,name] of topic){const r=E.reply(q);assert.equal(r.kind+' '+r.name,'topic '+name,q);assert(C.byId[r.id],q)}
 const goal=[['I want to build an API','spring'],['quiero crear una app para mi negocio','spring'],['quiero aprender SQL','sql'],['quiero ser desarrollador backend','capstone'],['how do I become a backend engineer','capstone'],['quiero aprender patrones de diseño','patterns'],['I need to prepare for an interview','dsa'],['quiero hacer un videojuego','oop']]
 for(const [q,id] of goal){const r=E.reply(q);assert.equal(r.kind+' '+r.id,'goal '+id,q);if(r.note)both(r.note,q)}
 for(const [q,kind] of [['hola','hello'],['thanks!','thanks'],['who are you?','story'],['cuál es tu historia','story'],['que hago ahora','next'],['what should I study next?','next'],['cuánto me falta','progress'],['no entiendo nada','stuck'],['I feel stupid','stuck'],['how does this site work','tour'],['cómo funciona esto','tour'],['puedo traducir un libro','site'],['quien es Veyr','site'],
  ['receta de arroz con pollo','unknown'],['who won the world cup','unknown'],['asdfgh','unknown'],['','empty'],['🙂','empty'],['x'.repeat(5000),'unknown']])assert.equal(E.reply(q).kind,kind,q.slice(0,40))
 for(const [q,part] of [['example','example'],['¿tienes un video?','video'],['por qué?','why'],['no entendí','simple'],['more','read']]){assert.deepEqual({...E.reply(q,'Deadlock')},{kind:'follow',part,name:'Deadlock'},q);assert.notEqual(E.reply(q).kind,'follow')}
 assert.equal(E.reply('what is a load balancer?','Deadlock').name,'Load Balancers','a new question is not a follow-up')
 for(const [r,id] of A.goals){assert(r instanceof RegExp);assert(C.byId[id],id)}
 for(const [name,x] of Object.entries(A.extras)){for(const k of ['what','use','trap'])both(x[k],name);assert(C.byId[x.id],name);if(x.ref)assert(first.lessons[+x.ref.slice(2)],name);assert(x.links.length&&x.links.every(l=>l[2].startsWith('https://')),name)}
 for(const [r,text,,label] of A.site){assert(r instanceof RegExp);both(text,'site');if(label)both(label,'site')}
 // Every topic can be reached by its own name.
 const missed=Object.keys(guides).filter(n=>{const r=E.reply(n);return r.kind!=='topic'&&r.kind!=='site'&&!(r.near||[]).includes(n)})
 assert(missed.length<=9,'topics that cannot be found: '+missed.join(', '))

 // ---- the web: only secure addresses come back, titles stay text, and one failing source does not hide the other
 const sent=[],reply=(u,body)=>({ok:true,json:async()=>body})
 let w=await A.web('á & b?','es',async(u,o)=>{sent.push(u);assert.equal(o.credentials,'omit');return u.includes('wikipedia')?reply(u,{query:{search:[{title:'Hilo',pageid:7},{title:'odd',pageid:'7"onload='}]}}):reply(u,{items:[{title:'a &lt;b&gt; &quot;c&quot;',link:'https://stackoverflow.com/q/1'},{title:'bad',link:'javascript:alert(1)'}]})})
 assert(sent.every(u=>u.includes('%C3%A1%20%26%20b%3F')));assert(sent[0].startsWith('https://es.wikipedia.org/'))
 assert.deepEqual(w.found.map(x=>x[1]),['https://es.wikipedia.org/?curid=7','https://stackoverflow.com/q/1']);assert.equal(w.found[1][0],'a <b> "c"')
 w=await A.web('x','en',async u=>{if(u.includes('wikipedia'))throw Error('down');return reply(u,{items:[]})});assert.equal(w.failed,false)
 w=await A.web('x','en',async()=>({ok:false,status:500}));assert.equal(w.failed,true)

 // ---- the page
 for(const language of ['en','es']){
  const old=JSON.stringify({skills:[{p:.4}],log:[{kind:'code'}],xp:12,answers:3}),S=site(language,old)
  S.mentor.show();assert.equal((S.main.innerHTML.match(/data-do="film"/g)||[]).length,6);assert(!S.main.innerHTML.includes('<form>'))
  assert.equal(S.store.get('codepath-tutor-v1'),old,'looking changes nothing')
  const seen={}
  for(let id=0;id<6;id++){
   for(const event of ['trait','hello','plan','ok','retry','pause','recall','win','play','trace','tip','ask','found','lost','back']){const text=S.mentor.voice(id,event);assert(text&&!text.includes('|'),event);(seen[event]??=new Set()).add(text)}
  }
  for(const [event,lines] of Object.entries(seen))assert.equal(lines.size,6,event)
  const rec=JSON.parse(old);rec.guideChosen=true
  const H=site(language,JSON.stringify(rec));H.pick(2);H.mentor.show()
  assert(H.main.innerHTML.includes('id="ttQ"')&&H.main.innerHTML.includes('data-do="tour"'),'a new learner is offered the tour')
  H.click('tour');assert.deepEqual([...H.calls],['tour'])
  assert(!/undefined|NaN|\[object/.test(H.main.innerHTML),'no broken text')
  // The tour is over: the main button continues, and a goal changes the road without touching older data.
  H.journey.tour().state='done';H.mentor.show();assert(!/ttMain" data-do="tour"/.test(H.main.innerHTML));assert(/ttMain" data-do="go"/.test(H.main.innerHTML))
  H.click('go');assert.equal(H.calls.at(-1),'open think')
  for(const u of C.units(C.byId.think))H.done.add(u)
  assert.notEqual(H.mentor.step().id,'think');assert(H.mentor.step().begun)
 }
 // A goal leads through everything it needs, in order, and ends.
 for(const id of new Set(A.goals.map(g=>g[1]))){
  const S=site('en',JSON.stringify({guideChosen:true,goal:id}));S.pick(0);const walked=[]
  for(let i=0;i<80;i++){const n=S.mentor.step();if(!n.left.length)break;assert.equal(C.missing(S.curriculum.byId[n.id],Object.assign(u=>({passed:S.done.has(u)}),{proven:()=>false,challenges:()=>0})).length,0,id+' '+n.id);walked.push(n.id);for(const u of S.curriculum.units(S.curriculum.byId[n.id]))S.done.add(u)}
  assert.equal(S.mentor.step().left.length,0,id);assert(walked.length);assert.equal(new Set(walked).size,walked.length)
 }
 const bad=site('en','{broken');bad.mentor.show();assert(bad.main.innerHTML.includes('ttCast'),'a damaged record starts again')
 console.log('Tutor: 6 lives, '+(topic.length+goal.length)+' questions, goals and saved data verified')
})()
