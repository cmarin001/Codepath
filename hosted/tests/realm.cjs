const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const src=['es','kotlin','ide','data','topics','patterns','course','drills','ranked','realm'].map(k=>fs.readFileSync(__dirname+'/../public/'+k+'.js','utf8')).join('\n;')
const storage=new Map()
const boot=(prefix='')=>vm.runInNewContext(src+'\n;({R:realmRules,G:guilds,ladder,ranked,saga,liveIDE})',{accountPrefix:prefix,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}})
const {R,G,ladder,ranked,saga,liveIDE}=boot()
for(let h=0;h<6;h++){
 const s=R.start()
 for(let n=0;n<12;n++){
   if(n)assert.equal(R.begin(s,h),false)
   s.peak=n
   assert(R.begin(s,h))
   const {key}=s.active,e=ladder.byKey.get(key)
   assert(e)
   assert.equal(R.win(s,h,'m11-99',2).chapter,-1)
   assert.equal(R.win(s,h,key,e.tier).chapter,n)
   assert.equal(R.win(s,h,key,e.tier).gain,0)
   assert.equal(s.chapters[h],n+1)
 }
 assert(!R.begin(s,h))
 s.coins+=1000 // Enough for the whole market.
 for(let i=0;i<R.gear.length;i++){
   const before=s.coins
   assert.equal(R.buy(s,h,i),R.fit(h,i))
   if(!R.fit(h,i)){assert.equal(s.coins,before);continue}
   assert.equal(s.coins,before-R.gear[i][2])
   assert(R.buy(s,h,i))
   assert.equal(s.coins,before-R.gear[i][2])
   assert(ranked.avatar(h,i).endsWith('</svg>'))
 }
}
const s=R.start()
assert(!R.buy(s,4,14))
assert(!R.buy(s,5,14))
assert(!R.choose(s,0))
s.peak=7
assert(R.choose(s,2))
assert(!G.complete(s,7))
assert(G.complete(s,6))
assert(!G.complete(s,6))
assert(R.choose(s,-1))
assert.equal(G.next(s),undefined)
assert(R.choose(s,6))
const solutions=['x / 2 % 2','x * 100 / y','(y - x % y) % y','if (x > y) x - y else 0','x-y','if (x > 2*y+5) x-2*y-5 else 0','x * 100 / (x+y)','(x+y-1)/y','if (x>y+8) x-y-8 else 0','(x+2)/(y+2)','x*y','if (x+y>16) x+y-16 else 0','x-y','if (x<y) 1 else 0','100*y/(x+y)','(x+y-1)/y+1','x-y','if (x/100>y) x/100-y else 0']
solutions.forEach((exp,i)=>{
 const source='fun main() {\n val x = readln().toInt()\n val y = readln().toInt()\n println('+exp+')\n}'
 const checks=liveIDE.check(source,G.fixtures(i))
 assert(checks.every(c=>c.pass),i+' '+JSON.stringify(checks.find(c=>!c.pass)))
 if(i!==6)assert(G.complete(s,i))
})
assert.equal(G.next(s),undefined)
assert.equal(s.skills.length,18)
storage.set('codepath-ranked-v1',JSON.stringify({...ladder.start(),hero:4,rank:29}))
assert.equal(saga.player(),4)
assert.match(saga.reward('m0-0'),/10/)
assert.equal(boot().saga.reward('m0-0'),'')
assert.match(boot('new:').saga.reward('m0-0'),/10/)
assert.equal(JSON.parse(storage.get('codepath-saga-v1')).peak,7)
console.log('All 72 hero battles, relic restrictions, inventory, replay protection, account isolation, Diamond and 18 graded career labs passed.')
const rankedState=JSON.parse(storage.get('codepath-ranked-v1'))
rankedState.season='2001 Q1'
storage.set('codepath-ranked-v1',JSON.stringify(rankedState))
const reset=boot()
assert.equal(reset.ranked.player().rank,0)
assert.equal(reset.saga.player(),4)
assert.equal(JSON.parse(storage.get('codepath-saga-v1')).peak,7)
assert.equal(reset.saga.reward('m0-0'),'')
const inventory=R.start()
assert(R.buy(inventory,4,5))
const reloaded=JSON.parse(JSON.stringify(inventory))
assert.equal(reloaded.looks[4].Hat,5)
assert(R.buy(reloaded,5,5))
assert.equal(reloaded.coins,25)
assert.equal(reloaded.looks[5].Hat,5)
assert.equal(reloaded.looks[4].Hat,5)
console.log('Season reset preserves access and rewards. Shared items retain separate outfits.')
// Replay does not change the hero, victories, coins or equipment.
for(const hero of [4,5])for(let count=0;count<=12;count++){
 const box={setAttribute(){},showModal(){this.open=true}}
 const state={...R.start(),coins:123,chapters:R.start().chapters.map((_,h)=>h===hero?count:0),looks:{[hero]:{Hat:5}}}
 const local=new Map([['codepath-ranked-v1',JSON.stringify({...ladder.start(),hero})],['codepath-saga-v1',JSON.stringify(state)]])
 const {story,translate}=vm.runInNewContext(src+'\n;({story:saga,translate:spanish.translate})',{document:{createElement:()=>box,body:{append(){}}},clearTimeout(){},localStorage:{getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v)}})
 if(hero===4){
   story.story()
   assert.match(box.innerHTML,/307/)
   for(let c=0;c<=count;c++){
     const chapter=R.book[c]
     if(c)story.replay(c)
     assert(box.innerHTML.includes(chapter.scenes[0][1]))
     for(const [i,scene] of chapter.scenes.entries()){
       story.mangoScene(c,i)
       assert(box.innerHTML.includes('data-light="'+c+'"'))
       const full=c===12&&i>=chapter.scenes.findIndex(f=>f[0]==='answer')
       assert.equal(box.innerHTML.includes('listen(2)'),full)
       assert.equal(box.innerHTML.includes('I’m coming home.'),full)
       assert.equal(box.innerHTML.split('</section>')[0].includes('I’m coming home.'),scene[0]==='answer')
       assert.equal(translate(scene[1]),scene[2])
       for(const [en,es] of scene.slice(3)){
         assert(box.innerHTML.includes(en))
         assert.equal(translate(en),es)
       }
     }
   }
   const last=box.innerHTML
   story.replay(count+1);story.mangoScene(count+1,3)
   assert.equal(box.innerHTML,last)
   assert.equal(local.get('codepath-saga-v1'),JSON.stringify(state))
   for(const mode of [0,1,2]){
     const {notes,beats}=story.score(mode)
     assert.equal(beats,[12,63,180][mode])
     assert.deepEqual(Array.from(notes.filter(n=>n.step>=0).slice(0,5),n=>n.key),[65,69,72,69,67])
     const replies=notes.filter(n=>n.step===5)
     assert.equal(replies.length,mode?4:0)
     assert(replies.every(n=>n.key===65&&translate(n.line)==='Vuelvo a casa.'))
   }
   continue
 }
 const frames=[]
 for(let i=0;i<(count===12?(hero===4?16:12):11);i++){
   story.story(i,true)
   frames.push(box.innerHTML)
   assert(box.innerHTML.includes('data-light="'+(i<10?0:count)+'"'))
   if(i===2)assert.match(box.innerHTML,/pet-limon-sad\.webp/)
   if(i===0)assert.doesNotMatch(box.innerHTML,/pet-limon-sad\.webp/)
   if(hero===5&&i===1)assert.equal(box.innerHTML.match(/class="tap"/g).length,6)
   if(hero===4&&i===0)assert.equal(box.innerHTML.match(/class="note"/g).length,5)
   const narration=box.innerHTML.split('class="narration">')[1].split('</p>')[0]
   assert.notEqual(translate(narration),narration)
   assert.match(box.innerHTML,/aria-label="Change language"/)
   if(count===12&&i===(hero===4?14:10)){
     assert.match(narration,/MOTIFF/)
     assert.match(translate(narration),/MOTIFF, el reino principal de las Doce Tierras/)
   }
   assert(!box.innerHTML.includes('undefined'))
 }
 story.replay(count+1)
 assert.equal(box.innerHTML,frames.at(-1))
 for(let c=1;c<=Math.min(11,count);c++){
   story.replay(c)
   assert(box.innerHTML.includes('data-light="'+c+'"'))
   assert.equal((box.innerHTML.match(/class="bloom"/g)||[]).length,c*4)
   assert.equal(box.innerHTML.includes('class="shower"'),c<5)
   const line=box.innerHTML.split('class="narration">')[1].split('</p>')[0]
   assert.notEqual(translate(line),line)
 }
 assert.match(frames.at(-1),/Enter the kingdom/)
 assert.equal(local.get('codepath-saga-v1'),JSON.stringify(state))
 assert.match(frames[6],/Psalm 27:10/)
 assert.match(frames[7],/James 1:5/)
 assert.match(frames.at(-1),/Enter the kingdom/)
 if(count===0)assert.match(frames.at(-1),/Briar Jack/)
 if(count===8)assert.match(frames.at(-1),/met Mango/)
 if(count===10)assert.match(frames.at(-1),/named Limón Grandmaster/)
 if(count===12){
   assert.match(frames.at(-2),/King Mango/)
   assert.match(frames.at(-1),/Four taps came back/)
   assert.match(frames.at(-1),/aria-label="Mango"/)
 }
 assert.equal(local.get('codepath-saga-v1'),JSON.stringify(state))
}
console.log('Mango and Limón prologues, Grandmaster, shared reign and spoiler-safe replay passed.')

const es=vm.runInNewContext(src+'\n;spanish.translate',{localStorage:{getItem:()=>null}})
assert.equal(es('THE CHRONICLES OF MOTIFF'),'LAS CRÓNICAS DE MOTIFF')
assert.equal(es('The Shepherd and the Sixth Note'),'El pastor y la sexta nota')
assert.equal(es('The House of the Little Lamp'),'La Casa de la Pequeña Lámpara')
for(const h of [4,5]){
 assert.match(R.tales[h][6],/MOTIFF/)
 assert.match(es(R.tales[h][6]),/MOTIFF/)
 assert(!R.tales[h].join(' ').includes('Aurelia'))
}
console.log('English and Spanish MOTIFF titles, scenes, chapter reveals and endings passed.')

const citations=['Isaiah 58:7','Psalm 46:1','Psalm 147:4','Zechariah 8:16','Isaiah 41:10','Isaiah 11:2']
const spanishRefs=['Isaías 58:7','Salmo 46:1','Salmo 147:4','Zacarías 8:16','Isaías 41:10','Isaías 11:2']
const exact=[
 'No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia',
 'Y reposará sobre él el Espíritu de Jehová; espíritu de sabiduría y de inteligencia, espíritu de consejo y de poder, espíritu de conocimiento y de temor de Jehová'
]
const switched=new Map()
const sameSession=vm.runInNewContext(src+'\n;({saga,ranked})',{localStorage:{getItem:k=>switched.get(k),setItem:(k,v)=>switched.set(k,v)}})
for(const hero of [null,4,5,0,1,2,3,5,4]){
 switched.set('codepath-ranked-v1',JSON.stringify({...ladder.start(),hero}))
 if(hero===null){assert.equal(sameSession.saga.invocation(),'');continue}
 for(const html of [sameSession.saga.invocation(),sameSession.saga.banner('d0'),sameSession.ranked.banner('m0-0')]){
   const verses=Array.from(html.matchAll(/<blockquote>(.*?)<\/blockquote>/g),m=>m[1])
   assert.equal(verses.length,1)
   assert.notEqual(es(verses[0]),verses[0])
   if(hero>=4)assert.equal(es(verses[0]),exact[hero-4])
   assert.deepEqual(Array.from(html.matchAll(/<cite>(.*?)<\/cite>/g),m=>m[1]),[citations[hero]])
   assert.equal(es(citations[hero]),spanishRefs[hero])
   assert(html.includes('<strong>'+R.tales[hero][0]+'</strong>'))
   for(let other=0;other<6;other++)if(other!==hero)assert(!html.includes(citations[other]))
 }
}
console.log('Each selected hero receives one bilingual passage, including after switching.')
for(const [hero,arc] of R.journeys.entries()){
 assert.equal(arc.intro.length,3)
 assert.equal(arc.chapters.length,12)
 assert.equal(arc.missions.length,12)
 for(const [line,translation] of [...arc.intro,...arc.missions,...arc.chapters])assert.equal(es(line),translation)
 for(let n=0;n<=12;n++){
   const box={setAttribute(){},showModal(){this.open=true}}
   const state=R.start()
   state.chapters[hero]=n
   state.peak=n
   if(n<12)assert(R.begin(state,hero))
   const store=new Map([['codepath-ranked-v1',JSON.stringify({...ladder.start(),hero})],['codepath-saga-v1',JSON.stringify(state)]])
   const api=vm.runInNewContext(src+'\n;saga',{esc:String,document:{createElement:()=>box,body:{append(){}}},clearTimeout(){},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}})
   api.open()
   if(n<12){
     assert(box.innerHTML.includes(arc.missions[n][0]))
     assert(api.banner(state.active.key).includes(arc.missions[n][0]))
     assert(!box.innerHTML.includes(arc.chapters[n][0]))
   }
   for(let i=0;i<3;i++){
     api.story(i,true)
     assert(box.innerHTML.includes(arc.intro[i][0]))
   }
   api.story(n?n+2:3,true)
   if(n){
     assert(box.innerHTML.includes(arc.chapters[n-1][0]))
     api.replay(n)
     assert(box.innerHTML.includes(arc.chapters[n-1][0]))
     assert(box.innerHTML.includes('data-light="'+n+'"'))
   }
   const prev=box.innerHTML
   api.replay(n+1)
   assert.equal(box.innerHTML,prev)
   assert.equal(store.get('codepath-saga-v1'),JSON.stringify(state))
 }
}
console.log('48 bilingual missions and chapter reveals match the atlas and replay without spoilers.')

{
 const saved=new Map(),box={setAttribute(){},showModal(){this.open=true},querySelector(){return null},close(){this.open=false}}
 const env={localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},document:{createElement:()=>box,body:{append(){}}},clearTimeout(){},location:{hash:'#roadmaps'}}
 const bootPlan=()=>vm.runInNewContext(src+'\n;({saga,studyPlan,course})',{...env})
 const {saga,studyPlan,course}=bootPlan()
 saga.start()
 assert.match(box.innerHTML,/roadmap.sh\/backend/)
 assert.equal(studyPlan.summary(6).list.length,48)
 for(let t=0;t<=6;t++){
   const {list,required,next}=studyPlan.summary(t)
   assert.equal(next.id,'core-0')
   assert.equal(new Set(list.map(x=>x.id)).size,list.length)
   assert(!studyPlan.summary(t,required.map(x=>x.id)).next)
   saga.study(t)
   assert.equal(box.innerHTML.match(/class="studyStep"/g).length,list.length)
   assert(!box.innerHTML.includes('undefined'))
   for(const x of list){
     assert.equal(es(x.task[0]),x.task[1])
     assert.equal(es(x.title[0]),x.title[1])
     if(x.lab.includes('.')){
       const [m,i]=x.lab.split('.')
       assert(course.catalog[m][i])
     }
     for(const ref of x.refs){
       const [a,b,title,translated]=studyPlan.resources[ref]
       assert.equal(es(title),translated)
       assert.notEqual(a,b)
       for(const link of [a,b]){
         assert.match(link,/^https:\/\//)
         assert(box.innerHTML.includes('href="'+link+'"'))
       }
     }
   }
 }
 saga.studyCheck(1,0)
 const loadPlan=()=>JSON.parse(saved.get('codepath-saga-v1'))
 assert.deepEqual(loadPlan().studyDone,['core-0'])
 bootPlan().saga.study(3)
 assert.match(box.innerHTML,/id="step-core-1" open/)
 saga.studyCheck(3,0)
 assert.deepEqual(loadPlan().studyDone,[])
 assert.equal(loadPlan().track,-1)
 assert.equal(loadPlan().coins,R.start().coins)
 assert.deepEqual(loadPlan().skills,[])
 console.log('All seven plans, 48 activities, bilingual links, saved progress and independent ranked state passed.')
}

{
 const store=new Map(),nodes={}
 const box={setAttribute(){},showModal(){this.open=true},querySelector(key){return nodes[key]??={value:'',innerHTML:''}}}
 const start=()=>vm.runInNewContext(src+'\n;({L:collectionLab,api:saga})',{document:{createElement:()=>box,body:{append(){}}},location:{hash:'#generics'},clearTimeout(){},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}})
 const {L,api}=start()
 assert.equal(L.tasks.length,50)
 assert.equal(L.tasks.filter(q=>q.choices).length,25)
 api.start()
 assert.match(box.innerHTML,/Generics &amp; Collections/)
 assert.equal((box.innerHTML.match(/<article>/g)||[]).length,10)
 for(const l of L.lessons)for(const [en,spa] of [l.title,l.explain])assert.equal(es(en),spa)
 for(const [id,q] of L.tasks.entries()){
   api.collections(id)
   assert.equal(es(q.prompt[0]),q.prompt[1])
   if(q.choices){
     assert.equal(es(q.reason[0]),q.reason[1])
     assert.equal(q.choices.filter(v=>L.check(id,v).pass).length,1)
     api.chooseType(0,{parentElement:{children:[]}})
   }else{
     const code='xs'+q.solution
     assert.equal(L.check(id,code).cases.length,8)
     assert(L.check(id,code).pass)
     assert(!L.check(id,'xs').pass)
     nodes['#gcSrc'].value=code
     api.labEdit()
     assert(nodes['#gcTrace'].innerHTML.includes('gcActive'))
   }
   api.labGrade()
   assert(nodes['#gcResult'].innerHTML.includes('Correct'))
 }
 assert.match(nodes['#gcResult'].innerHTML,/Module approved/)
 const again=start()
 again.api.collections()
 assert.match(box.innerHTML,/50\/50/)
 assert.equal(L.run('xs.distinct().sortedDescending().take(2)',[4,4,7,3]).steps.at(-1)[1],'[7, 4]')
 assert.equal(L.run('xs.groupingBy { it }.eachCount()',[3,3,1]).steps.at(-1)[1],'{3=2, 1=1}')
 assert.equal(L.run('xs.filter { it > 0 }.sum()',[-1,3,2]).value,5)
 assert.equal(L.run('xs.firstOrNull()',[]).value,null)
 for(const bad of ['xs.sum().size','xs.constructor()','xs;alert(1)','xs.map { x -> x }','xs'+'.distinct()'.repeat(9)])assert.equal(L.run(bad,[1]),null)
 console.log('All 50 Kotlin collection and generic exercises, 200 pipeline cases, replay, translation and unsupported syntax passed.')
}

{
 // Exercise the companion lifecycle without starting a real animation timer.
 function element(){
   return {style:{setProperty(){}},dataset:{},events:{},classList:{toggle(){},add(){}},
     setAttribute(k,v){this[k]=v},addEventListener(k,v){this.events[k]=v},
     focus(){},matches(){return false},append(node){node.parentElement=this},querySelector(){return null}}
 }
 const root=element(),nodes=new Map(),body=element(),modal=element(),media={...element(),matches:false}
 const get=k=>{if(!nodes.has(k))nodes.set(k,element());return nodes.get(k)}
 root.querySelector=get
 get('.palSkin svg').querySelectorAll=()=>[]
 let active=4,mode='free',queued,open=false
 const doc={...element(),documentElement:{lang:'en'},body,querySelectorAll:()=>open?[modal]:[],createElement:()=>root}
 let tick,clock=0,flight,stops=0
 root.querySelectorAll=()=>[]
 root.matches=()=>false
 root.getBoundingClientRect=()=>({left:256,top:550})
 get('.palFace').animate=(frames,options)=>{flight={frames,options};return {cancel(){stops++}}}
 const factory=vm.runInNewContext(src+'\n;createStudyPal',{
   localStorage:{getItem:()=>null},document:doc,window:{...element(),setInterval(){}},innerWidth:360,innerHeight:720,
   matchMedia:()=>media,MutationObserver:class{observe(){}},requestAnimationFrame:fn=>{queued=fn;return 1},
   performance:{now:()=>clock},cancelAnimationFrame(){},Date:class extends Date{static now(){return clock}},setInterval(fn){tick=fn},clearTimeout(){},setTimeout(){}
 })
 const pal=factory({read:()=>mode,write:v=>{mode=v},hero:()=>active,avatar:i=>ranked.avatar(i)})
 const click=pal=>root.events.click({target:{closest:()=>({dataset:{pal}})}})
 const sync=()=>{pal.schedule();queued()}
 assert.equal(root.parentElement,body)
 root.querySelector=k=>k===':focus-visible'?null:get(k)
 assert.match(get('.palSkin').innerHTML,/data-pet="mango".*pet-mango\.webp/)
 const draw=vm.runInNewContext(src+'\n;companionBody',{localStorage:{getItem:()=>null}})
 // Cards reserve the same headroom for every pet. Floating portraits fill the square.
 assert.match(get('.palSkin').innerHTML,/viewBox="0 0 120 120"/)
 for(const [i,who] of ['ember','moss','vesper','nova','mango','limon'].entries()){
   assert.match(draw(i,ranked.avatar(i)),/viewBox="0 -46 120 166"/)
   assert.match(draw(i,ranked.avatar(i),0,true),/viewBox="0 0 120 120"/)
   assert.match(draw(i,ranked.avatar(i),4,true),/viewBox="0 0 120 120".*-sad\.webp/)
   assert.match(ranked.avatar(i),new RegExp('data-pet="'+who+'".*href="pet-'+who+'\\.webp"'));assert.doesNotMatch(ranked.avatar(i),/<path/)
   assert.match(draw(i,ranked.avatar(i),4),new RegExp('pet-'+who+'-sad\\.webp'));assert.doesNotMatch(draw(i,ranked.avatar(i),2),/-sad/)
 }
 assert.match(ranked.avatar(4,6),/data-still="mango-sit-6"/)
 clock=299999;tick();assert(!flight)
 clock=300000;tick()
 const first=root.dataset.pose
 if(first==='piano')assert(flight.options.duration>30000)
 else assert.equal(flight.options.duration,30000)
 assert.equal(root.dataset.roam,'on')
 if(first==="piano")assert.equal(new Set(flight.frames.map(f=>f.transform)).size,2)
 else assert(new Set(flight.frames.map(f=>f.transform)).size>=4)
 clock+=29999;tick();assert.equal(root.dataset.pose,first)
 doc.events.pointermove({});assert.equal(stops,1);assert.equal(root.dataset.pose,'idle')
 tick();assert.equal(root.dataset.roam,'off')
 clock+=299999;tick();assert.equal(root.dataset.roam,"off");clock++;tick();assert.notEqual(root.dataset.pose,first)
 doc.events.wheel({});assert.equal(stops,2)
 get('.mpSelect').value='3'
 click('piano');assert.equal(root.dataset.pose,'piano');assert.match(get('.mpTitle').textContent,/Será llena la tierra/)
 doc.events.pointermove({});assert.equal(root.dataset.pose,'piano')
 click('open')
 root.events.input({target:{dataset:{track:'bass'},value:'0'}})
 assert.equal(get('.mpLevel-bass').textContent,'0%')
 assert.equal(root.dataset.pose,'piano')
 click('piano');assert.equal(root.dataset.pose,'idle')
 click('piano');click('sound');assert.equal(root.dataset.pose,'idle');click('sound')
 click('sound');click('piano');assert.equal(root.dataset.pose,'idle');click('sound')
 for(active=0;active<6;active++){
   sync()
   assert(get('.palSkin').innerHTML.includes(R.tales[active][0]))
   pal.act('win')
   assert.equal(root.dataset.pose,'win')
   assert(!get('.palBubble').hidden)
   pal.act('retry')
   assert.equal(root.dataset.pose,'retry')
 }
 active=4
 click('mode')
 assert.equal(mode,'paused')
 open=true;sync();pal.act('win')
 assert.equal(root.parentElement,modal)
 assert.equal(root.dataset.pose,'idle')
 assert(get('.palBubble').hidden)
 click('mode');assert.equal(mode,'free')
 click('open');click('play');assert.equal(root.dataset.pose,'play')
 click('hide');assert.equal(mode,'hidden')
 assert(get('.palFace').hidden)
 click('show');assert.equal(mode,'free')
 doc.documentElement.lang='es'
 modal.querySelector=k=>k==='#gcType'
 click('tip');assert.match(get('.palBubble').textContent,/tipo/)
 open=false;sync();assert.equal(root.parentElement,body)
 pal.act('win')
 assert.equal(root.dataset.mood,'0')
 assert.equal(root.dataset.who,'mango')
 assert.match(get('.palToy').innerHTML,/yarn/)
 for(let n=1;n<=4;n++){pal.act('retry');assert.equal(root.dataset.mood,String(n));assert.equal(root.dataset.pose,'retry');assert.equal(get('.palSkin').innerHTML.includes('-sad.webp'),n>=3)}
 assert.match(get('.palBubble').textContent,/húmedos/)
 pal.act('win')
 assert.equal(root.dataset.mood,'0')
 assert.doesNotMatch(get('.palSkin').innerHTML,/cpEmotion|cpDrop/)
 assert.match(get('.palBubble').textContent,/feliz/)
 active=0;sync();assert.equal(root.dataset.who,'ember');assert.match(get('.palToy').innerHTML,/spark/)
 active=1;sync();assert.equal(root.dataset.who,'moss')
 active=2;sync();assert.equal(root.dataset.who,'vesper')
 active=3;sync();assert.equal(root.dataset.who,'nova');assert.match(get('.palToy').innerHTML,/moon/)
 active=5;sync();assert.equal(root.dataset.who,'limon');assert.match(get('.palToy').innerHTML,/lamp/)
 active=4;sync()
 media.matches=true;media.events.change()
 assert.equal(root.dataset.mode,'paused')
 pal.act('win');assert.equal(root.dataset.pose,'idle')
 assert.equal(get('.palToggle').title,'Liberar')
 console.log('Six companions, dialog transfer, bilingual tips, high five, pause, hide, restore and reduced motion passed.')
}
