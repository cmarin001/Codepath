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
 // Each portrait is drawn locally. No external fonts, images or player data.
 function catPortrait(mango,name,fur,cream,cloak){
   const dark='#311f3c',eye=mango?'#49bfe9':'#9ad65b'
   const head=mango?'M19 42 21 6Q36 10 45 24L53 22 47 16 65 20 62 14 78 24Q88 12 101 6L101 42 110 55 103 56 113 71 101 69 104 80 88 77 91 89 73 85 60 95 47 85 29 89 32 77 16 80 19 69 7 71 17 56 10 55Z':
   'M19 41Q13 22 17 10Q34 12 43 24Q60 19 77 24Q89 12 103 10Q107 22 101 41C117 80 85 88 60 88S3 80 19 41Z'
   return `<svg class="rgFace" viewBox="0 0 120 120" role="img" aria-label="${name}" stroke="${dark}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <ellipse cx="60" cy="110" rx="43" ry="6" fill="#11092f" opacity=".28" stroke="none"/>
    <path fill="${cloak}" d="M22 107Q25 74 60 72T98 107Q60 119 22 107Z"/>
    <path fill="${fur}" d="${head}"/>
    <g stroke="none">
    ${mango?`<path fill="${cream}" d="M21 41 22 8Q34 13 44 26L55 24Q44 53 20 48ZM66 22 78 26Q89 13 100 8L99 42 106 53Q74 51 66 22Z"/>
    <path fill="#fff" d="M24 37 33 33 28 40 38 38 23 48ZM96 37 87 33 92 40 82 38 97 48Z"/>`:
    `<path fill="#c75522" d="M40 27 50 24 50 40ZM54 24H66L60 42ZM70 24 80 27 70 40ZM17 51 32 55 17 58ZM103 51 88 55 103 58ZM19 64 33 65 23 71ZM101 64 87 65 97 71Z"/>
    <path fill="${cream}" d="M30 78Q32 67 48 66Q60 54 72 66Q88 67 90 78Q60 95 30 78Z"/>`}
    <path fill="#ff9999" d="M25 18 37 29 25 34ZM95 18 83 29 95 34Z"/>
    <g class="cpRest">${[41,79].map(x=>`<g transform="translate(${x} 53)"><ellipse rx="10" ry="12" fill="${dark}"/><ellipse cy="2" rx="8" ry="9" fill="${eye}"/><ellipse cy="-1" rx="5" ry="9" fill="${dark}"/><circle cx="-3" cy="-5" r="3.4" fill="white"/><circle cx="4" cy="4" r="1.5" fill="white"/></g>`).join('')}</g>
    </g>
    <path stroke-width="1.8" fill="#f88c92" d="M55 63Q60 61 65 63L60 68Z"/>
    <path class="cpRest" stroke-width="1.8" fill="none" d="M60 68Q55 76 50 70M60 68Q65 76 70 70"/><path stroke-width="1.8" fill="none" d="M32 64 5 59M32 69 7 75M88 64 115 59M88 69 113 75"/>
    <!--expression--><path fill="${cloak}" d="M29 80Q60 94 91 80L95 91Q60 106 25 91Z"/>
    <g stroke-width="2.2">
    ${mango?'<path fill="#ffae36" d="M66 94C54 87 43 108 55 110Q73 111 66 94Z"/><path fill="#ff7140" stroke="none" d="M52 104Q62 107 67 99Q66 111 55 109Z"/>':'<path fill="#ffea44" d="M49 104Q48 91 63 92L69 90 69 96Q70 110 55 109L49 111Z"/>'}
    <path fill="#8dd94d" d="M65 94Q64 82 79 86Q75 95 65 94Z"/>
    <path stroke="white" d="M55 100 58 97"/>
    </g></svg>`
 }
 function avatar(i,preview){
   const base=baseAvatar(i)
   return globalThis.saga?.portrait(i,base,preview)??base
 }
 function baseAvatar(i){
   const [name,,fur,face,cloak]=heroes[i]
   if(i===4||i===5)return catPortrait(i===4,name,fur,face,cloak)
   const ears=i===1?`<circle cx="29" cy="29" r="17" fill="${face}"/><circle cx="91" cy="29" r="17" fill="${face}"/>`:
   `<path fill="${fur}" d="M22 46 14 7Q32 10 47 28H73Q91 8 106 7L98 46Z"/><path fill="${face}" stroke="none" d="M26 34 22 18 38 29M94 34 98 18 82 29"/>`
   const mask=[
    '<path d="M19 53Q42 50 60 70Q80 49 101 53L89 76 60 85 31 76Z"/>',
    '<ellipse cx="41" cy="53" rx="14" ry="17" transform="rotate(30 41 53)"/><ellipse cx="79" cy="53" rx="14" ry="17" transform="rotate(-30 79 53)"/>',
    '<circle cx="42" cy="53" r="19"/><circle cx="78" cy="53" r="19"/>',
    '<path d="M42 65Q60 54 78 65L69 78H51Z"/><path d="M46 23H54L58 40ZM66 23H74L62 40Z"/>'
   ][i]
   const crest=['M60 85 68 95 60 107 52 95Z','M60 86 71 90 69 101 60 108 51 101 49 90Z','M60 84 64 93 74 96 64 99 60 110 56 99 46 96 56 93Z','M65 85A12 12 0 1 0 73 102Q55 103 65 85Z'][i]
   return `<svg role="img" aria-label="${name}" class="rgFace" viewBox="0 0 120 120" stroke="#201b43" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">
    <ellipse cx="60" cy="110" rx="43" ry="6" fill="#11092f" opacity=".28" stroke="none"/>
    <path d="M23 108Q26 75 60 73Q94 75 97 108Q60 118 23 108Z" fill="${cloak}"/>
    <path d="M26 107 44 86M94 107 76 86" fill="none"/>
    ${ears}<path d="M18 52Q18 19 60 19T102 52Q103 82 60 84Q17 82 18 52Z" fill="${fur}"/>
    <g fill="${face}" stroke="none">${mask}</g>
    <g class="cpRest">${[42,78].map(x=>`<ellipse cx="${x}" cy="53" rx="6.5" ry="9" fill="#211a43" stroke="none"/><circle cx="${x-2}" cy="49" r="2.7" fill="white" stroke="none"/>`).join('')}</g>
    <path d="M55 63H65L60 ${i===2?74:68}Z" fill="${i===2?'#ff8e38':'#201b43'}"/>
    ${i===2?'':'<path class="cpRest" d="M54 70Q60 75 66 70" fill="none" stroke-width="2"/>'}
    ${i===3?'<path d="M30 63 10 59M30 69 12 73M90 63 110 59M90 69 108 73" stroke-width="2"/>':''}
    <!--expression--><path d="M30 80Q60 92 90 80L95 88Q60 101 25 88Z" fill="${cloak}"/>
    <path d="${crest}" fill="#ffe481" stroke-width="2.6"/>
    ${i===0?'<path fill="#744ae3" d="M31 26 53 3 73 2 67 10 88 26Z"/><path fill="#ffdc78" d="M26 25H94L88 33H32Z"/>':''}
    ${i===1?'<path fill="#44dcb8" d="M19 31Q59 0 101 31L98 41Q60 23 22 41Z"/><path fill="#ffdc78" d="M60 14 70 26 60 36 50 26Z"/>':''}
    </svg>`
 }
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
