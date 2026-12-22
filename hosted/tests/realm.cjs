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
   if(i===2)assert.match(box.innerHTML,/class="tear"/)
   if(i===0)assert.doesNotMatch(box.innerHTML,/class="tear"/)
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

for(const hero of [null,0,1,2,3,4,5]){
 const store=new Map([['codepath-ranked-v1',JSON.stringify({...ladder.start(),hero})]])
 const api=vm.runInNewContext(src+'\n;({saga,ranked})',{localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}})
 if(hero!==4&&hero!==5){assert.equal(api.saga.invocation(),'');continue}
 for(const id of ['d0','m0-0']){
   const html=api.saga.banner(id)
   const verses=Array.from(html.matchAll(/<blockquote>(.*?)<\/blockquote>/g),m=>es(m[1]))
   assert.equal(verses.length,2)
   if(hero===5)verses.reverse()
   assert.deepEqual(verses,[
     'No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia',
     'Y reposará sobre él el Espíritu de Jehová; espíritu de sabiduría y de inteligencia, espíritu de consejo y de poder, espíritu de conocimiento y de temor de Jehová'
   ])
   assert.equal(html.indexOf('Isaiah 41:10')<html.indexOf('Isaiah 11:2'),hero===4)
 }
}
console.log('Bilingual challenge openings, speaker order and other heroes passed.')
