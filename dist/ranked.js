// Pure promotion rules. Dates are local calendar keys, independent of elapsed hours.
const ladder=(()=>{
 const leagues=[
  ['Wood','#ca8956',[2,2,1],[1,3,1]],
  ['Iron','#98a3ba',[2,2,1],[1,3,1]],
  ['Bronze','#ed8650',[2,2,1],[1,2,2]],
  ['Silver','#adbfde',[1,3,1],[1,2,2]],
  ['Gold','#ffcb49',[1,2,2],[0,3,2]],
  ['Platinum','#57dded',[0,3,2],[0,2,3]],
  ['Emerald','#4ddba5',[0,2,3],[0,1,4]],
  ['Diamond','#8c9eff',[0,2,3],[0,1,4]],
  ['Master','#f28eff',[0,1,4]],
  ['Grandmaster','#ff748c',[0,0,5]],
  ['Challenger','#5eeaff',[0,0,5]],
  ['Sovereign','#ffde80',null]
 ]
 const ranks=leagues.flatMap(([name,color,base,final],l)=>{
   const divisions=l===0?['V','IV','III','II','I']:l<8?['IV','III','II','I']:['']
   return divisions.map(div=>({name:div?name+' '+div:name,div,l,color,need:div==='I'?final:base}))
 })
 const rewards=[[5,'Trailblazer'],[25,'Ironheart'],[60,'Code artisan'],[100,'Goldsmith'],[165,'Mastermind'],[180,'Crown keeper']]
 const season=day=>day.slice(0,4)+' Q'+Math.ceil(Number(day.slice(5,7))/3)
 const level=s=>Math.min(10,s.training.length+1)
 function init(s,day){
   if(!s.version){
     // Map the original two-division ladder by name, including both former Master ranks.
     const map=[3,4,11,12,15,16,19,20,23,24,27,28,31,32,33,34,36]
     const old=s.rank
     s.rank=old||s.wins.length||s.cleared?map[old]:0
     s.history.forEach(h=>h.rank=map[h.rank])
     Object.assign(s,extras(),{veteran:!!(old||s.wins.length||s.cleared)})
     if(!s.veteran)s.daily=null
     s.earned=s.history.flatMap(h=>h.wins).concat(s.wins)
   }
   for(const [n,title] of rewards)if(s.earned.length>=n&&!s.titles.includes(title))s.titles.push(title)
   const id=season(day)
   if(s.season&&s.season!==id){
     const past={season:s.season,rank:s.rank,marks:s.earned.length,stars:s.stars.length}
     Object.assign(s,start(),{hero:s.hero,focus:s.focus,training:s.training,veteran:s.veteran,titles:s.titles,title:s.title,archive:[past,...s.archive]})
   }
   s.season=id
 }
 const extras=()=>({version:2,season:'',training:[],earned:[],fort:0,loss:'',stars:[],legend:null,titles:[],title:'',archive:[]})
 const unlocked=s=>s.veteran||level(s)>=10
 function loss(s,key,day){
   prepare(s,day)
   if(!unlocked(s)||s.daily?.key!==key||s.cleared===day||s.loss===day||s.used===day)return ''
   s.loss=day
   if(!s.wins.length)return 'No marks at risk'
   if(s.fort>=100){s.fort-=100;return 'Fortitude shield used'}
   s.wins.pop()
   return 'One Rank Mark lost'
 }
 const levels=['Easy','Medium','Hard']
 const catalog=course.catalog.flat().map(e=>({key:'m'+e.key,tier:e.i<20?0:e.i<50?1:2,title:e.title,m:e.m,i:e.i}))
   .concat(drills.items.map(e=>({key:'d'+e.id,tier:levels.indexOf(e.level),title:e.title,id:e.id})))
 const byKey=new Map(catalog.map(e=>[e.key,e]))
 const date=(now=new Date())=>[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
 const start=()=>({...extras(),hero:null,rank:0,wins:[],history:[],daily:null,cleared:'',used:'',focus:0})
 const counts=s=>levels.map((_,j)=>s.wins.filter(key=>byKey.get(key)?.tier===j).length)
 const percent=s=>ranks[s.rank].need?s.wins.length*20:100
 function pick(s,tier,day,slot=0){
   const past=new Set(s.history.flatMap(r=>r.wins))
   const pool=catalog.filter(e=>e.tier===tier&&!s.stars.includes(e.key)&&s.legend?.key!==e.key&&!s.wins.includes(e.key)&&!past.has(e.key))
   const preferred=pool.filter(e=>e.m===s.focus)
   const list=preferred.length?preferred:pool
   const seed=Number(day.replaceAll('-',''))+s.rank*31+slot*7
   return list[seed%list.length]
 }
 function prepare(s,day){
   init(s,day)
   if(!unlocked(s)||s.hero===null)return
   if(ranks[s.rank].l>=8&&s.legend?.day!==day){
     const e=pick(s,2,day,13)
     s.legend={day,key:e.key}
   }
   const rank=ranks[s.rank]
   if(!rank.need||s.used===day||s.daily?.day===day||s.hero===null)return
   const have=counts(s)
   const missing=rank.need.map((v,i)=>v>have[i]?i:-1).filter(i=>i>=0)
   const tier=missing[0]??rank.need.findIndex(v=>v>0)
   s.daily={day,key:pick(s,tier,day).key}
 }
 function win(s,key,day){
   prepare(s,day)
   const e=byKey.get(key),rank=ranks[s.rank]
   if(!e)return {reason:'inactive'}
   if(!unlocked(s)){
     if(!s.training.includes(key))s.training.push(key)
     prepare(s,day)
     return {reason:'training'}
   }
   if(s.legend?.key===key&&!s.stars.includes(key)){
     s.stars.push(key)
     return {reason:'legendary'}
   }
   if(s.stars.includes(key))return {reason:'repeat'}
   if(s.hero===null||!rank.need)return {reason:'inactive'}
   const daily=s.daily?.day===day&&s.daily.key===key&&s.cleared!==day
   if(daily)s.cleared=day
   const repeat=s.wins.includes(key)||s.history.some(r=>r.wins.includes(key))
   const credit=!repeat&&counts(s)[e.tier]<rank.need[e.tier]
   if(credit){
     s.wins.push(key)
     if(!s.earned.includes(key)){
       s.earned.push(key)
       s.fort=Math.min(200,s.fort+20)
     }
   }
   if(percent(s)===100&&s.cleared===day&&s.used!==day){
     s.history.push({rank:s.rank,day,wins:s.wins,daily:s.daily.key})
     s.rank++;s.wins=[];s.used=day;s.daily=null
     return {reason:'promoted',from:rank.name,to:ranks[s.rank].name,daily}
   }
   return {reason:credit?'earned':repeat?'repeat':'full',daily}
 }
 return {season,init,loss,rewards,unlocked,level,levels,ranks,leagues,catalog,byKey,date,start,counts,percent,pick,prepare,win}
})()

const ranked=(()=>{
 const {levels,ranks,leagues,date,counts,percent,byKey}=ladder
 const storage=(globalThis.accountPrefix||'')+'codepath-ranked-v1'
 let cached=ladder.start(),persist=true,choosing=false
 function save(s){
   cached=s
   try{(globalThis.progressStore||localStorage).setItem(storage,JSON.stringify(s));persist=true}catch{persist=false}
 }
 function read(day=date(),skip=null){
   if(persist)try{cached=JSON.parse((globalThis.progressStore||localStorage).getItem(storage)||'null')||cached}catch{persist=false}
   const old=JSON.stringify(cached)
   ladder.init(cached,day)
   if(!ladder.unlocked(cached)){
     for(const e of ladder.catalog){
       if(e.key!==skip&&(e.m!=null?course.hasPass?.(e.key.slice(1)):(typeof bank!=='undefined'&&bank.hasPass?.(e.id)))&&!cached.training.includes(e.key))cached.training.push(e.key)
       if(ladder.unlocked(cached))break
     }
   }
   ladder.prepare(cached,day)
   if(old!==JSON.stringify(cached))save(cached)
   return cached
 }
 const heroes=[
  ['Ember','Fox mage','#ff9149','#ffe1b8','#8046ec','Flame'],
  ['Moss','Panda guard','#e9fbff','#343555','#0a9f8b','Leaf'],
  ['Vesper','Owl scholar','#ad95ff','#ffe39f','#5641bc','Star'],
  ['Nova','Cat scout','#58cee3','#c0fff4','#ef537f','Moon'],
  ['Mango','Shepherd of the alley','#fffcf3','#ffc181','#9c59d9'],
  ['Limón','Keeper of the Little Lamp','#ff993e','#ffdf99','#138b78']
 ]
 const avatar=(i,preview)=>globalThis.saga?.portrait(i,preview)??''
 function badge(index){
   const r=ranks[index]
   return `<svg class="rgBadge" aria-hidden="true" viewBox="0 0 100 100" style="color:${r.color}"><path fill="currentColor" d="M4 27 26 36 50 9 74 36 96 27 88 47 78 50 90 51 68 70 50 94 32 70 10 51 22 50 12 47Z"/><path fill="#241f45" stroke="#fff" stroke-opacity=".72" stroke-width="2" d="M50 16 81 34 75 66 50 87 25 66 19 34Z"/><path fill="currentColor" d="M50 22 74 36 69 62 50 78 31 62 26 36Z"/><path fill="#ffffff" opacity=".45" d="M26 36 50 22 74 36 50 44Z"/><path fill="#130f35" opacity=".24" d="M50 44 74 36 69 62 50 78Z"/><text x="50" y="60" text-anchor="middle" font-size="26" fill="#18132b" font-weight="900">${r.div||['M','G','C','★'][r.l-8]}</text></svg>`
 }
 const warning=()=>persist?'':'<p role="alert">Browser storage unavailable. Rank changes will last only in this tab.</p>'
 const dailyLabel=s=>!ladder.unlocked(s)?'Reach level 10':!ranks[s.rank].need?'Ladder complete':s.used===date()?'Next daily at midnight':s.cleared===date()?'Daily cleared':'Daily challenge'
 const launch=e=>e.id?'go(8);bank.open('+e.id+')':'course.open('+e.m+','+e.i+')'
 function home(){
   const s=read(),has=s.hero!==null
   return `<section class="rgRibbon"><div class="rgParty">${has?avatar(s.hero):heroes.slice(0,3).map((h,i)=>avatar(i)).join('')}</div>
   <div class="rgRibbonText"><div class="rgLabel">Ranked journey</div><strong>${has?heroes[s.hero][0]+' · '+ranks[s.rank].name:'Choose your character'}</strong>
   <div>${has?(ladder.unlocked(s)?percent(s):Math.floor(cached.training.length/9*100))+'% · <span>'+dailyLabel(s)+'</span>':'Start in Wood V. Solve challenges to climb the leagues.'}</div></div>
   <button class="rgGold" onclick="ranked.show()">${has?'Play ranked':'Enter league'}</button></section>${globalThis.saga?.shortcuts()||""}`
 }
 function banner(key,refresh=false){
   const s=read()
   return (refresh?"":globalThis.saga?.banner(key)||"")+`<button id="rgContext" class="rgContext" onclick="ranked.show()">${badge(s.rank)}<b>${ranks[s.rank].name}</b> · <span>${s.hero===null?'Choose your character':!ladder.unlocked(s)?'Reach level 10':s.legend?.key===key?'Legendary Ranked':s.daily?.key===key&&s.cleared!==date()&&s.loss!==date()?'Daily challenge · First miss risks one mark':s.daily?.key===key?dailyLabel(s):levels[byKey.get(key).tier]}</span></button>`
 }
 function choose(s){
   return `<section class="rgChoose"><div class="rgLabel">Character select</div><h1>Choose your character</h1>
    <p>Every character starts in Wood V. Switch anytime without losing progress.</p><div class="rgHeroes">${heroes.map(([name,role,, ,color],i)=>`
    <button class="rgHero" aria-pressed="${s.hero===i}" style="--a:${color}" onclick="ranked.select(${i})">${avatar(i)}<strong>${name}</strong><span>${role}</span><b>${s.hero===i?'Selected':'Choose'}</b></button>`).join('')}</div></section>`
 }
 function mission(s){
   const e=byKey.get(s.daily?.key)
   if(!ranks[s.rank].need)return '<div class="card pad"><h2>Sovereign reached</h2><p>All 36 promotions complete. Keep earning Legendary stars.</p></div>'
   const cleared=s.cleared===date()
   return `<article class="card rgDaily"><div class="rgLabel">${dailyLabel(s)}</div>${s.used===date()?'<h2>Promotion earned</h2><p>Keep collecting wins for your next rank. A fresh daily unlocks at local midnight.</p>':`
    <h2>${esc(e.title)}</h2><p><span>${modules[e.m]}</span> · #${e.i+1} · <b>${levels[e.tier]}</b></p>
    <p>${cleared?'Daily complete. Finish the remaining wins today to advance.':'Pass this challenge today. It also fills a matching open slot.'}</p>
    <button class="primary" onclick="${launch(e)}">${cleared?'Review challenge':'Play daily challenge'}</button>`}</article>`
 }
 function quests(s){
   const need=ranks[s.rank].need,have=counts(s)
   if(!need)return ''
   return `<article class="card rgQuests"><div class="flex between wraptext"><h2>Promotion quests</h2><b>${percent(s)}%</b></div>
    <progress max="100" value="${percent(s)}"></progress>
    ${need.map((n,t)=>{
      if(!n)return ''
      const next=have[t]<n?(s.daily?.day===date()&&s.cleared!==date()&&byKey.get(s.daily.key).tier===t?byKey.get(s.daily.key):ladder.pick(s,t,date(),have[t])):null
      return `<div class="rgGoal"><b>${levels[t]}</b><div class="rgSlots">${Array.from({length:n},(_,j)=>`<span class="${j<have[t]?'rgFilled':''}">${j<have[t]?'✓':''}</span>`).join('')}</div><span>${have[t]} / ${n}</span>${next?'<button class="outline" onclick="'+launch(next)+'">Play</button>':'<b class="purple">✓</b>'}</div>`
    }).join('')}
    <label class="rgFocus">Practice focus <select id="rgFocus">${modules.map((v,j)=>`<option value="${j}" ${j===s.focus?'selected':''}>${v}</option>`).join('')}</select></label>
    <small>The focus guides suggestions. Today’s assigned challenge stays fixed.</small></article>`
 }
 function road(s){
   return `<section class="card pad rgRoad"><h2>League path</h2><p>Each row shows what you need to reach the next rank.</p>
   <div class="rgTrack">${ranks.map((r,j)=>`<div class="rgRank ${j===s.rank?'rgActive':''}" ${j===s.rank?'aria-current="step"':''}>${badge(j)}<div><strong>${r.name}</strong><div>${r.need?r.need.map((n,t)=>n?n+' <span>'+levels[t]+'</span>':'').filter(Boolean).join(' · '):'Final league'}</div></div><small>${j<s.rank?'✓ '+esc(s.history.find(h=>h.rank===j)?.day||''):j===s.rank?'Current':''}</small></div>`).join('')}</div></section>`
 }
 function training(s){
   const e=ladder.catalog.find(e=>e.tier===0&&!s.training.includes(e.key))
   return `<article class="card pad rgRules"><div class="rgLabel">Training camp</div><h2><span>Level</span> ${ladder.level(s)} / 10</h2>
   <progress max="9" value="${s.training.length}"></progress>
   <p>Pass nine different module exercises or drills to unlock Ranked at level 10. Previous passes count.</p>
   <button class="primary" onclick="${launch(e)}"><span>Train</span> · ${esc(e.title)}</button></article>`
 }
 function equip(i){
   const s=read(),[n,title]=ladder.rewards[i]
   if(s.earned.length<n&&!s.titles.includes(title))return
   if(!s.titles.includes(title))s.titles.push(title)
   s.title=title;save(s);show()
 }
 function seasonPanel(s){
   const q=Number(s.season.at(-1)),year=Number(s.season.slice(0,4))
   const end=date(new Date(year,q*3,0)),e=byKey.get(s.legend?.key)
   const won=e&&s.stars.includes(e.key)
   return `<section class="rgSeason">
    <div class="flex between wraptext"><b>✦ ${esc(s.season)} · <span>Ends</span> ${end}</b><strong>${esc(s.title)||'<span>Ranked season</span>'}</strong></div>
    <div class="rgStats"><div><small>Level</small><strong>${ladder.unlocked(s)?10:ladder.level(s)} / 10</strong></div>
    <div><small>Rank Marks</small><strong>${ranks[s.rank].need?s.wins.length+' / 5':'★'}</strong></div>
    <div><small>Fortitude</small><strong>${s.fort} / 200</strong></div>
    <div><small>Loss shields</small><strong>${Math.floor(s.fort/100)} / 2</strong></div></div>
    <div class="flex between wraptext"><h3>Ranked Rewards Track</h3><b>${s.earned.length} <span>season marks</span></b></div>
    <div class="rgPrizes">${ladder.rewards.map(([n,title],i)=>{
      const ready=s.earned.length>=n||s.titles.includes(title)
      return `<button ${ready?'':'disabled'} aria-pressed="${title===s.title}" onclick="ranked.equip(${i})"><b>${title}</b><span>${title===s.title?'Equipped':ready?'Equip title':'◆ '+n}</span></button>`
    }).join('')}</div>
    <p>Three-month seasons reset rank to Wood V, marks, stars and shields. Keep your level, unlocked titles and course progress.</p>
    <div class="rgLegend"><b>★ <span>Legendary Ranked</span> · ${s.stars.length}</b>
    ${!e?'<span>Unlock at Master</span>':won?'<span>Star earned · New match tomorrow</span>':`<button class="rgGold" onclick="${launch(e)}"><span>Play for a star</span> · ${esc(e.title)}</button>`}</div>
    ${e?'<p>One separate Hard challenge per day. Earn a star instead of a Rank Mark.</p>':''}
    ${s.archive.length?'<details><summary>Season history</summary>'+s.archive.map(a=>'<p>'+esc(a.season)+' · '+ranks[a.rank].name+' · ◆ '+a.marks+' · ★ '+a.stars+'</p>').join('')+'</details>':''}
   </section>`
 }
 function show(edit=false){
   liveIDE.stop();stopTrace();campaign.clean()
   page=10;choosing=edit
   history.replaceState(null,'','#ranked')
   document.querySelectorAll('nav button').forEach(b=>b.classList.remove('active'))
   const s=read(),r=ranks[s.rank]
   main.innerHTML=`<div class="rgPage"><div class="flex between wraptext"><button class="purple" onclick="go(0)">Back to curriculum</button>
     ${s.hero===null?'':`<button class="outline" onclick="ranked.show(${!edit})">${edit?'Back to league':'Switch character'}</button>`}</div>
     ${edit||s.hero===null?choose(s):`<section class="rgHeader">${avatar(s.hero)}
     <div><div class="rgLabel">${heroes[s.hero][0]} · ${heroes[s.hero][1]}</div><h1>${r.name}</h1>
     <div>${r.need?'<span>Next rank</span> · '+ranks[s.rank+1].name:'Ladder complete'}</div></div>${badge(s.rank)}</section>
     ${globalThis.saga?.shortcuts()||""}
     ${seasonPanel(s)}
     ${ladder.unlocked(s)?'<div class="rgGrid">'+mission(s)+quests(s)+'</div>':training(s)}`}
     ${warning()}<details class="card pad rgRules" open><summary>How to rank up</summary>
     <p>Fill all five slots (100%) and pass today’s challenge. The final requirement triggers promotion automatically, once per local calendar day.</p>
     <p>A daily win can fill one slot. Only your first failed daily submission can cost one current mark. Retries and regular practice are safe.</p>
     <p>Use any of the 1,200 module exercises or 2,000 drills. Basic counts as Easy, Intermediate as Medium, and Advanced or Expert as Hard. The 34 core lessons are unranked practice.</p>
     <p>Each new Rank Mark adds 20 Fortitude. Every 100 protects one mark, up to two shields. Recovering a lost mark grants no extra rewards. Module approval still needs 50 distinct passes.</p>
     </details>${road(s)}</div>`
   const focus=$('#rgFocus')
   if(focus)focus.onchange=()=>{const now=read();now.focus=Number(focus.value);save(now);show()}
   scrollTo(0,0)
 }
 function select(id,quiet=false,stay=false){
   if(!heroes[id])return
   const s=read();s.hero=id;ladder.prepare(s,date());save(s);if(!stay)show();if(!quiet)globalThis.saga?.onSelect(id)
 }
 function defeat(key){
   globalThis.saga?.react?.('retry')
   const day=date(),s=read(day),msg=ladder.loss(s,key,day)
   if(!msg)return ''
   save(s)
   const current=$('#rgContext')
   if(current)current.outerHTML=banner(key,true)
   return '<p class="rgReward"><b>'+msg+'</b> · <span>Retries are safe</span></p>'
 }
 function award(key){
   globalThis.saga?.react?.('win')
   const result=rankAward(key)
   return result+(globalThis.saga?.reward(key)||'')
 }
 function rankAward(key){
   const day=date(),s=read(day,key)
   if(!ladder.unlocked(s)){ladder.win(s,key,day);save(s)
     const current=$('#rgContext')
     if(current)current.outerHTML=banner(key,true)
     return '<button class="outline" onclick="ranked.show()"><span>Level</span> '+ladder.level(s)+' / 10</button>'}
   if(s.hero===null)return '<button class="outline" onclick="ranked.show()">Choose your character to start ranked play</button>'
   if(!ranks[s.rank].need&&s.legend?.key!==key)return ''
   const result=ladder.win(s,key,day);save(s)
   const current=$('#rgContext')
   if(current)current.outerHTML=banner(key,true)
   const promoted=result.reason==='promoted'
   const message={legendary:'Legendary star earned',earned:'Ranked win',repeat:'Already credited',full:'Difficulty quota full',promoted:'Rank up!'}[result.reason]
   return `<section class="rgReward ${promoted?'rgPromotion':''}">${badge(s.rank)}<div><b>${message}</b>${result.daily?' · <span>Daily cleared</span>':''}
   <div>${promoted?result.from+' → '+result.to:ranks[s.rank].name+' · '+percent(s)+'%'}</div>${warning()}</div>
   <button class="outline" onclick="ranked.show()">View league</button></section>`
 }
 let shownDay=date()
 function refresh(){
   const day=date()
   if(day===shownDay)return
   shownDay=day
   if(page===10)show(choosing)
   else if(page===0)render()
   else if($('#rgContext'))$('#rgContext').textContent='New day · Check ranked challenge'
 }
 if(typeof window!=='undefined'){
   window.addEventListener('focus',refresh)
   window.setInterval(refresh,30000)
 }
 return {show,select,home,banner,award,defeat,equip,avatar,player:()=>read()}
})()
