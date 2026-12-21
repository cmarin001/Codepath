// Persistent adventures are separate from the quarterly ladder.
const realmRules=(()=>{
 const limonOpening=[
   "When thunder shook the windows of Saffron Quay, his mother would tap his paw three times. It meant “I’m here.” Little Limón always tapped back four times. The extra one meant “I know.”",
   "The night Veyr’s men emptied the quay, they lifted him into a wagon bound for the hills. His mother ran beside it, tapping the boards. He pushed his paw through a gap. The wheels were too loud for her to hear his answer.",
   "For weeks he practiced saying every name in his family so he could tell the search parties. Then a boatman brought the list of those who had died at the flooded quay. Limón knew how to read every name on it.",
   "At the House of the Little Lamp, a woman named Mara warmed his paws in her apron. The refuge had one bed left. He slept on its very edge, leaving room for his brothers.",
   "A family took him home in spring. He learned which stair creaked and whose lap was warmest. For a whole summer he slept in the middle of the bed.",
   "In autumn they left him outside the refuge with his blanket. “Wait here.” He sat facing the bend in the road until the blanket was white with frost. For years afterward, he hated how quickly his ears lifted at the sound of wheels.",
   "Mara sat beside him and read Psalm 27:10. Even if his father and mother forsook him, the Lord would take him in. Limón whispered, “I know my mother tried to keep up. I saw her running.”",
   "That night he prayed to the God of Abraham, Isaac and Jacob. “Lord, I don’t know how to live with this.” Remembering the promise in James 1:5, he asked God for wisdom. It was the first time in months he had asked for anything.",
   "God answered with a calling. Limón would become the wisest Grandmaster the twelve kingdoms had ever known. Beside King Mango, he would govern MOTIFF so that families could live in peace, earn a living and raise their little ones safely.",
   "At dawn a basket appeared on the refuge steps. Inside, a frightened kitten would not let anyone near. Limón lay down beside the basket and tapped the wicker three times. After a long silence, one small paw came through."
 ]
 const limonEnding=[
   "King Mango drew a second chair up to the council table. From that day, he and Grandmaster Limón governed MOTIFF, the principal kingdom of the Twelve Lands. They signed the Peace of the Twelve Lands. The old war tolls would pay for seed, apprenticeships and a refuge in every town. That winter, for the first time, every family had grain to spare.",
   "Years later, the greatest Grandmaster in the history of the kingdoms still took the night shift at the Little Lamp. One stormy evening he tapped a trembling kitten’s paw three times. Four taps came back. Limón bowed his head. “Thank you, Lord. I remember her voice.”"
 ]
 const mangoOpening=[
   "The queen of MOTIFF made up a little song the night Mango was born. Five notes meant “Where is my little one?” She always sang the sixth herself. He was still too small to answer.",
   "When the bells announced the heir, Veyr the Unwriter opened the royal book. He drew a line through Mango’s name. In the nursery, the king stared at the cradle and asked his wife why she was crying.",
   "The queen felt her son’s name slipping away. She fastened half her locket to his blanket and lowered him into a basket on the millstream. She followed along the bank, singing the five notes until she forgot whom she was singing to.",
   "A miller found the little orange and white kitten asleep against the waterwheel. He raised him as the youngest of eight. When Mango asked where he came from, the miller took him down to the water. “Here,” he said, “is where I became your father.”",
   "While his older brothers worked the mill, Mango kept the sheep. He carved a harp from a broken flour scoop. His paws knew five notes he could never quite finish.",
   "One winter a lamb went missing. Mango found her in a ravine, too cold to stand. He tucked her inside his coat and prayed, “Lord, do You come looking for me like this, too?” He stayed with her until morning.",
   "That same morning, a prophet came to the mill carrying a horn of oil. The Lord had sent her to anoint a king. The miller called his seven eldest sons. By the time they had all passed before her, the oil was still in the horn.",
   "“Is there another?” she asked. The miller looked toward the hills. They found Mango asleep against the gate, one paw still resting on the lamb to feel her breathing.",
   "God had seen what happened in the ravine. The prophet poured the oil over Mango’s head. He looked down at the mud on his feet. “What do I do tomorrow?” he asked.",
   "“The sheep will be hungry,” she said. So the future king got up before dawn and fed them. Years passed before anyone called him Your Majesty. In those years, he learned the name of every sheep he was given to keep."
 ]
 const mangoEnding=[
   "When Veyr’s last line vanished, the palace rose beside the millstream. An older woman stood on the bank, turning half a locket in her paw. She looked straight at Mango. For one terrible moment she did not know him.",
   "The two halves of the locket clicked together. He took out his little harp and played the five notes. The queen drew a sharp breath. This time, before she could finish the song, Mango sang the sixth. “Here I am, Mama.”",
   "She held him until the bells fell quiet. Over her shoulder he saw the miller standing at the edge of the crowd, cap in hand, already turning for home. “Papa,” Mango called. “Where are you going?”",
   "The miller stopped. Mango took him by the paw and brought him to the queen. She folded both his flour-dusted hands in hers. “Tell me,” she said, “what was he like when he was little?”",
   "On the day of his coronation, King Mango pulled a second chair up to the table for Grandmaster Limón. Together they would govern MOTIFF, the principal kingdom of the Twelve Lands. They signed the Peace of the Twelve Lands. Their first order sent the royal grain wagons to the villages winter had cut off.",
   "That evening the queen heard a harp in the courtyard. Her son was counting the wagons as they came home. One was missing. She brought him his coat, and together they went out to find it."
 ]
 const tales=[
 ['Ember','The Last Hearth','Cinderfen','On the coldest night of the war, Ember carried the last living flame in a cracked teacup. It spoke in the voice of her missing sister.','The Ash Regent sealed every chimney in the valley and made a law against dawn. Ember must find the names of the twelve stolen fires.','The teacup trembles. A familiar pawprint appears in the soot.','Her sister steps out of the kiln carrying a tray of bread. Ember lights the first public hearth, where even a stranger can come in from the cold.'],
 ['Moss','The Mountain That Walked','Verdant Gate','Moss woke inside his father’s armor. The city that he had promised to defend was walking away on twelve enormous stone legs.','A glass general stole the command bells. If the city crosses the salt flats, its gardens and everyone inside will turn to dust.','One bell rings under the road. A garden sprouts through the stones.','Moss returns the bells to the gardeners. The city kneels at the river, and his father opens the gate from inside.'],
 ['Vesper','The Atlas of Unborn Stars','The Sky Archive','Every owl in the Archive was born beneath a named star. Vesper hatched beneath a hole in the sky.','An ink serpent has been eating tomorrow’s pages. To write her own constellation, Vesper must read the letters hiding in the margins.','A new pinprick of light opens in the midnight atlas.','The lost pages scatter across the sky. Vesper leaves one page blank so that the next child can choose a star.'],
 ['Nova','Courier of the Broken Moon','Tideglass','Nova delivered a sealed letter to the moon. When she broke the wax, the moon split in two and the sea stood still.','A false postmaster switched her letter with a curse. Twelve witnesses are trapped between the frozen waves.','A drop of salt water slides down the face of a wave.','The two halves meet in the reflection of a single drop. Nova delivers the real letter, and the tide carries the witnesses home.'],
 ['Mango','The Shepherd and the Sixth Note','MOTIFF',...mangoOpening.slice(0,3),mangoEnding.join(' ')],
 ['Limón','The House of the Little Lamp','Saffron Quay',...limonOpening.slice(0,3),limonEnding.join(' ')]
 ]
 const memories=[
   "Briar Jack’s thorns came loose from a scrap of wool. Inside its hem, a silver thread spelled Mango. He had always thought the miller chose his name. Someone had loved him enough to sew it there before the river.",
   "The Iron Sexton rang five bells. Mango dropped his grain sack. “Who taught you that song?” The old cat pointed across the water. “A woman who comes here every spring. She pays me to play it toward the hills.”",
   "Admiral Verdigris sent a bronze giant to bar the grain ships. The soldiers laughed when Mango took off their heavy armor. He chose five smooth stones from the stream and prayed to the Lord who had kept him safe among the sheep. One stone struck the latch in the giant’s breastplate. The iron gears fell still.",
   "The crowd sang Mango’s name all the way home. That night the Regent, afraid of losing his crown, sent riders to kill him. Mango fled into the caves with his harp. He had never felt so lonely as on the night everyone knew his name.",
   "The Tithe King drove the indebted families into the hills. They found Mango in the cave. He had enough bread for one supper. By morning someone had built an oven, someone had found grain, and the cave had become a village.",
   "While hunting Mango, the Regent entered the cave alone. Mango’s companions urged him to end the chase. He quietly cut a corner from the royal cloak instead. Even that troubled him. At dawn he returned the cloth. “I will wait for God’s time.”",
   "In the orchard mirror Mango saw his mother running beside the basket. All his life he had pictured her walking away. He sat beneath the branches and wept for the years he had spent believing she had let him go easily.",
   "At the Sevenfold Spire, Mango met Limón. The prince showed him half a locket. The Grandmaster-to-be unfolded a scrap of blanket. “I saw my mother running, too,” Limón said. They stayed up until dawn, each helping the other remember.",
   "The Glass General promised a quick victory. Eager to prove himself, Mango took the village carts for his army. A little girl came to ask how her father would get to the healer. For the first time, Mango heard the Regent’s voice coming out of his own mouth.",
   "Mango stood before the village. “I was wrong. You told me what would happen, and I would not listen.” He returned the carts, sold his silver saddle to pay for the lost harvest and walked beside the girl’s father all the way to the healer.",
   "The bridge gave way under Mango. Through the ash he heard footsteps coming back. Limón lay flat on the broken stones and reached for him. As their paws met, Mango heard the five notes rising from the far bank. The missing half of his locket was singing."
 ]
 const bosses=[
 ['Briar Jack','Whisperwood','Untangle the gate’s counting vines','A thorn uncurls into a trail.'],
 ['The Iron Sexton','Bell Foundry','Repair the register of stolen bells','A buried bell tolls once.'],
 ['Admiral Verdigris','Copper Sound','Decode the convoy’s cargo manifest','A ship returns from the mist.'],
 ['Sister Argent','Mirror Marsh','Find the lie among the reflected records','One reflection refuses to vanish.'],
 ['The Tithe King','Gilded Steps','Reconcile the tribute ledger','A gold key falls from the ledger.'],
 ['The Pale Mechanist','Clockwork Reach','Restart the stalled sequence','Time moves forward again.'],
 ['Thorn Empress','Orchid Vault','Trace a signal through the roots','The roots draw a map in the soil.'],
 ['Prism Warden','Sevenfold Spire','Reassemble the broken light paths','Seven banners rise over the pass.'],
 ['The Glass General','Hollow Citadel','Find the flaw in the sentry formation','The sentries lower their blades.'],
 ['The Ink Serpent','Black Estuary','Read the records before the ink dries','A page escapes the black tide.'],
 ['The Ash Regent','Eclipse Bridge','Stabilize the last crossing','The eclipse cracks like an eggshell.'],
 ['Veyr the Unwriter','The Unwritten Throne','Restore the final line of reality','The lost kingdom returns.']
 ]
 const gear=[
 ['Skin','Glacier spirit',65,'#99eaff'],['Skin','Rose dusk',95,'#ffafcb'],['Skin','Aurora royal',145,'#cbb6ff'],
 ['Hat','Crown of daybreak',75,'#ffcf4c'],['Hat','Astral hood',45,'#9d86ff'],['Hat','Forest beret',35,'#63deae'],
 ['Gem','Ruby heart',30,'#f63666'],['Gem','Sea crystal',45,'#26f8fc'],['Gem','Amethyst',40,'#be80ff'],
 ['Cape','Sunset silk',50,'#ff5148'],['Cape','Peacock velvet',60,'#14bfa4'],['Cape','Midnight brocade',80,'#3545ba'],
 ['Glasses','Moon spectacles',35,'#ffde82'],['Glasses','Storm shades',55,'#23315d'],
 ['Relic','Starfall staff',90,'#c38cff',[0,2,4]],['Relic','Solstice wand',110,'#ffac35',[0,2,4]],
 ['Relic','Bastion shield',80,'#4edccb',[1]],['Relic','Ironwood hammer',100,'#ffa448',[1]],
 ['Relic','Comet blaster',95,'#44eeff',[3,5]],['Relic','Solar ray pistol',120,'#ffab39',[3,5]]
 ]
 const start=()=>({coins:60,owned:[],looks:{},seen:[],wins:[],chapters:[0,0,0,0,0,0],peak:0,track:-1,skills:[],active:null})
 function fit(hero,id){return !!gear[id]&&!!tales[hero]&&(!gear[id][4]||gear[id][4].includes(hero))}
 function buy(s,h,id){
   if(!fit(h,id))return false
   const [slot,,price]=gear[id]
   if(!s.owned.includes(id)){
     if(price>s.coins)return false
     s.coins-=price;s.owned.push(id)
   }
   const look=s.looks[h]??={}
   if(look[slot]===id)delete look[slot]
   else look[slot]=id
   return true
 }
 function challenge(hero,n){
   const m=[0,0,1,2,3,4,5,6,7,8,9,10][n]
   return 'm'+m+'-'+([0,10,20,30,40,50,60,70,80,80,90,90][n]+[1,2,3,4,0,5][hero])
 }
 function choose(s,t){
   if(!Number.isInteger(t)||t< -1||t>6||(t!==-1&&s.peak<7))return false
   s.track=t;return true
 }
 function begin(s,h){
   const n=s.chapters[h]
   if(!tales[h]||n>=bosses.length||n>s.peak)return false
   s.active={h,n,key:challenge(h,n)};return true
 }
 function win(s,h,key,tier){
   let gain=0,chapter=-1
   if(!s.wins.includes(key)){s.wins.push(key);gain=[10,15,25][tier]}
   const a=s.active
   if(a&&a.h===h&&a.n===s.chapters[h]&&a.n<=s.peak&&a.key===key&&key===challenge(h,a.n)){
     chapter=a.n;s.chapters[h]++;s.active=null;gain+=40+chapter*5
   }
   s.coins+=gain
   return {gain,chapter}
 }
 return {start,mangoOpening,mangoEnding,limonOpening,limonEnding,tales,bosses,memories,gear,fit,buy,begin,choose,win,challenge}
})()

// Specializations are independent of marks. Each lab models one engineering decision.
const guilds=(()=>{
 const paths=[
 ['High Warden of the Obsidian Kernel','Linux administrator','Read permissions, reason about capacity and plan disk blocks.'],
 ['Archon of the Eternal Forge','Backend engineer','Protect request budgets and understand queues and retries.'],
 ['Oracle of the Thousand Minds','AI engineer','Evaluate predictions, batch examples and budget context.'],
 ['Dawnweaver of the Crystal Veil','Frontend engineer','Lay out cards, size images and reason about frame budgets.'],
 ['Sentinel of the Unbroken Seal','Cybersecurity','Apply least privilege, manage sessions and interpret security alerts.'],
 ['Stormlord of the Celestial Fleet','DevOps','Plan replicas, rolling releases and reliability budgets.'],
 ['Legendary Master of the Six Crowns','Legendary Master','Complete all 18 trials across the six orders. Each victory carries over.']
 ]
 // title, problem, underlying principle, correct decision, distractor, integer model
 const labs=[
 ['The permission scroll','x is one octal permission digit (0–7). Print 1 if it grants writing and 0 otherwise. Ignore y.','In chmod, read is 4, write is 2 and execute is 1. Look at the second binary digit.','6 grants read and write','5 grants read and write',(x,y)=>Math.floor(x/2)%2],
 ['The crowded archive','x MiB are used on a y MiB volume. Print the whole percentage used, rounding down.','df reports capacity by filesystem. du estimates space used by a directory tree. Multiply before integer division.','Use df for filesystem capacity','Use pwd for filesystem capacity',(x,y)=>Math.floor(100*x/y)],
 ['The last block','Store an x-byte file in blocks of y bytes. Print unused bytes inside the final block. An empty file wastes zero.','Partial blocks still occupy a whole allocation unit. A file ending exactly on a boundary has zero slack.','Count a partial block once','Discard the partial block',(x,y)=>(y-x%y)%y],
 ['A flood of orders','x requests arrive while the worker can serve y. Print the number left waiting. The queue begins empty.','Excess work accumulates in a queue. A bounded queue limits memory growth and lets the service reject excess demand.','Bound the waiting queue','Always accept an unlimited backlog',(x,y)=>Math.max(0,x-y)],
 ['The duplicate courier','x events arrive, including y duplicate deliveries. Print how many distinct events remain.','A retried message can reach the same handler twice. Recording a stable event ID with the change can prevent repeating a side effect.','Reuse the original event ID','Issue a fresh ID on every retry',(x,y)=>x-y],
 ['The last millisecond','The caller gives x milliseconds. Two serial calls each cost y milliseconds. Reserve another 5 ms for the response. Print the nonnegative time remaining.','A deadline applies to the entire request. Pass remaining time downstream and bound each retry.','Share a single deadline','Give every retry the full budget again',(x,y)=>Math.max(0,x-2*y-5)],
 ['The oracle’s judgment','x predictions are true positives and y are false positives. Print precision as a whole percent rounded down.','Precision answers how many positive predictions were correct. Recall measures how many actual positives were detected.','Use predicted positives as denominator','Use all actual positives as denominator',(x,y)=>Math.floor(100*x/(x+y))],
 ['The caravan of samples','Divide x examples into batches of size y. Print the number of batches, including a partial last one.','A batch is a group of examples processed together. Dropping an incomplete final batch can exclude evaluation examples.','Keep every evaluation example','Silently drop the remainder',(x,y)=>Math.ceil(x/y)],
 ['Window of prophecy','A model has an x-token context limit. Reserve y tokens for the answer and 8 tokens for fixed instructions. Print the remaining nonnegative input capacity.','Input and output share a finite context in this model. Keep essential instructions and trim low-priority material first.','Reserve answer space before adding documents','Fill the entire budget with documents',(x,y)=>Math.max(0,x-y-8)],
 ['The responsive hall','Fit cards of width y in a container of width x. Each adjacent pair needs a 2 px gap. Print the maximum number that fits.','For n cards there are n − 1 gaps. Add one gap to the container and to each card before dividing.','Count gaps only between cards','Add a gap after every card',(x,y)=>Math.floor((x+2)/(y+2))],
 ['Paint the banner','An image is x CSS pixels wide. The device has integer pixel ratio y. Print the minimum source width for a one-to-one physical pixel match.','A dense screen uses multiple device pixels per CSS pixel. Responsive image candidates let browsers select an appropriate source.','Offer width variants','Always fetch the largest image',(x,y)=>x*y],
 ['The frozen frame','A scene has a 16 ms frame budget. Scripting takes x ms and rendering takes y ms. Print how far over budget the frame runs, or zero.','Long tasks can delay input and paint. Profile the expensive stage before changing rendering behavior.','Measure both stages','Ignore rendering time',(x,y)=>Math.max(0,x+y-16)],
 ['Narrow the gate','An account holds x permissions and needs exactly y of them. Return how many unnecessary grants should be removed.','Least privilege limits each identity to permissions required for its role. Review inherited grants as well as direct ones.','Review effective permissions','Give every account an admin role',(x,y)=>x-y],
 ['The expired seal','A session is x minutes old with lifetime y. Print 1 if still valid, 0 at expiry or later.','Expiry must be enforced when the service handles a request. A visible countdown is only feedback.','Validate expiry on the server','Trust a client countdown',(x,y)=>Number(x<y)],
 ['The signal tower','x alerts are confirmed incidents. Another y are false alarms. Print false alarms as a whole percentage of all alerts, rounded down.','This measures the fraction of raised alerts that are false. It differs from the false positive rate over all actual negatives.','Review a labeled alert sample','Treat every alert as a confirmed incident',(x,y)=>Math.floor(100*y/(x+y))],
 ['The replica fleet','x requests arrive per second. Each replica can handle y. Print the minimum replica count with at least one spare beyond estimated demand.','Round demand up to the next whole replica before adding spare capacity. Real sizing also considers latency and peak load.','Plan capacity for a replica failure','Assume all replicas remain healthy',(x,y)=>Math.ceil(x/y)+1],
 ['A rolling dawn','x replicas are desired. At most y may be unavailable during a rollout. Print the minimum available count.','Readiness determines which instances can serve traffic. Wait for replacements to be ready before retiring more old instances.','Gate replacement on readiness','Route requests to every starting process',(x,y)=>x-y],
 ['The error treasury','A 99% success objective allows one failure per 100 requests. x requests have completed and y failed. Print the remaining whole failure budget, clamped at zero.','A service level objective defines a target over a window. An exhausted budget is a reason to prioritize reliability work.','Review failures before expanding the rollout','Reset the counter at every deployment',(x,y)=>Math.max(0,Math.floor(x/100)-y)]
 ]
 function fixtures(i){
   let pairs=[[5,2],[0,3],[8,4],[7,7],[1,4],[19,3],[24,6],[35,9],[100,11],[13,1]]
   if(i===0)pairs=Array.from({length:8},(_,x)=>[x,1])
   if(i===1)pairs=[[2,5],[0,3],[4,4],[3,7],[7,11],[4,32],[8,13],[9,91]]
   if([4,12,16].includes(i))pairs=[[4,4],[5,2],[7,3],[19,3],[11,7],[32,4],[13,8],[91,9]]
   if(i===17)pairs=[[500,2],[99,1],[200,2],[1900,6],[120,9],[900,1],[1099,1],[2000,25]]
   return pairs.map(([x,y])=>[x+'\n'+y,String(labs[i][5](x,y))])
 }
 function order(t){return t===6?Array.from({length:18},(_,i)=>i):[0,1,2].map(j=>t*3+j)}
 function next(s){return s.peak>=7&&s.track>=0?order(s.track).find(i=>!s.skills.includes(i)):undefined}
 function complete(s,i){
   if(!labs[i]||next(s)!==i)return false
   s.skills.push(i);s.coins+=30;return true
 }
 return {paths,labs,fixtures,order,next,complete}
})()

globalThis.saga=(()=>{
 const R=realmRules,G=guilds,{gear,tales,bosses}=R
 const storeKey=(globalThis.accountPrefix||'')+'codepath-saga-v1'
 const storage=()=>globalThis.progressStore||localStorage
 let s=R.start(),box,clock,preview,slot='Skin',offline=false
 try{s={...s,...JSON.parse(storage().getItem(storeKey)||'{}')}}catch{offline=true}
 const save=()=>{try{storage().setItem(storeKey,JSON.stringify(s))}catch{offline=true}}
 function player(){
   const p=ranked.player()
   const peak=Math.max(...[p,...p.archive].map(a=>ladder.ranks[a.rank]?.l||0))
   if(peak>s.peak){s.peak=peak;save()}
   return p.hero
 }
 const coin=n=>`<b class="gold">◈ ${n}</b>`
 const btn=(label,action,cls='')=>`<button class="${cls}" onclick="saga.${action}">${label}</button>`
 function portrait(h,base,trial){
   const look={...s.looks[h]}
   if(R.fit(h,trial))look[gear[trial][0]]=trial
   const color=k=>gear[look[k]]?.[3]
   const ink='#201937'
   if(color('Skin')){
     const shades=['#ff9149','#e9fbff','#ad95ff','#58cee3','#fffcf3','#ff993e']
     base=base.replaceAll(shades[h],color('Skin'))
   }
   if(color('Cape'))base=base.replaceAll(['#8046ec','#0a9f8b','#5641bc','#ef537f','#9c59d9','#138b78'][h],color('Cape'))
   let art=''
   if(color('Hat')){
     const shapes=['M31 25 26 5 47 16 60 0 73 16 94 5 89 25Z','M21 26 53 1 80 0 74 8 98 26Z','M22 25Q14 6 53 5L60 0 65 5Q101 4 91 25Z']
     art+=`<path d="${shapes[look.Hat-3]}" fill="${color('Hat')}"/><path d="M29 23H91V30H29Z" fill="#fff1b3"/><path d="M60 16 67 25 60 32 53 25Z" fill="#ee5084"/>`
   }
   if(color('Gem'))art+=`<path fill="${color('Gem')}" d="M48 96 60 84 72 96 60 111Z"/><path d="M55 95 60 90" stroke="white"/>`
   if(color('Glasses'))art+=`<path d="M53 52Q60 47 67 52M18 48L28 51M92 51L102 48" fill="none"/><g fill="${color('Glasses')}" fill-opacity="${look.Glasses===12?.17:.93}"><circle cx="40" cy="54" r="13"/><circle cx="80" cy="54" r="13"/></g><path stroke="white" d="M31 52 37 46M71 52 77 46"/>`
   if(color('Relic')){
     const shapes=['M103 24 107 35 119 36 110 44 113 56 103 50 93 56 96 44 87 36 99 35Z','M102 20 115 41 102 56 89 41Z','M83 62 101 55 118 62Q118 92 101 102Q83 92 83 62Z','M82 43 115 36 119 58 86 64Z','M74 71 106 61 116 63 117 74 99 80 105 99 92 103 84 83 74 83Z','M76 66H109V61H118V80H99L95 102H81L85 80H76Z']
     art+=`<g fill="${color('Relic')}">${look.Relic<18?'<path d="M102 43 91 110" stroke-width="8"/><path d="M102 43 91 110" stroke="#f5ba64" stroke-width="4"/>':''}<path d="${shapes[look.Relic-14]}"/><circle cx="100" cy="${[41,40,73,50,72,72][look.Relic-14]}" r="4" fill="white"/></g>`
   }
   return base.replace('</svg>',`<g stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">${art}</g></svg>`)
 }
 function foe(n){
   const c=ladder.leagues[n][1]
   const sigils=[
    'M9 99 26 88 10 60 25 70 14 43 32 57 42 75ZM141 99 124 88 140 60 125 70 136 43 118 57 108 75Z',
    'M38 59Q42 -2 75 5Q108 -2 112 59ZM24 54H126V62H24Z',
    'M12 49 32 14 75 24 118 14 138 49 75 39Z',
    'M18 57 37 20 54 58 75 4 96 58 113 20 132 57 75 38Z',
    'M35 49 24 7 59 30 75 2 91 30 126 7 115 49Z',
    'M20 70H6V45H32V60H118V45H144V70H130V83H20Z',
    'M75 49Q-8 -20 30 39Q-8 5 31 68ZM75 49Q158 -20 120 39Q158 5 119 68Z',
    'M20 41 75 3 130 41 75 62Z',
    'M27 53 39 10 75 29 111 10 123 53Z',
    'M14 96Q-3 16 75 32Q153 16 136 96L110 64 75 46 40 64Z',
    'M30 48 39 5 57 31 87 1 85 31 115 12 111 48Z',
    'M8 47 9 8 43 32 52 2 75 30 98 2 107 32 141 8 142 47 75 35Z'
   ]
   return `<svg class="foe" viewBox="0 0 150 150" aria-label="${bosses[n][0]}" role="img"><g stroke="${c}" stroke-width="3" fill="#191233"><path d="M8 142Q11 96 48 94L13 76 36 69 13 18 59 49 75 18 91 49 137 18 114 69 137 76 102 94Q139 96 142 142Z"/><path d="${sigils[n]}" fill="#432f61"/><path d="M40 62 75 38 110 62 100 99 75 119 50 99Z" fill="#372450"/><path d="M49 68 69 76 61 82ZM101 68 81 76 89 82Z" fill="${c}"/><path d="M65 99 75 89 85 99" fill="none"/><path fill="${c}" d="M75 7 84 29 75 49 66 29Z"/>${Array.from({length:n+1},(_,i)=>`<circle cx="${75+56*Math.cos(Math.PI*i/12)}" cy="${73-55*Math.sin(Math.PI*i/12)}" r="2"/>`).join('')}</g></svg>`
 }
 function scene(h,n=-1,together=false,lamp=false){
   return `<div class="vista" style="--sky:${ladder.leagues[Math.max(0,n)][1]}">
   <svg viewBox="0 0 800 270" preserveAspectRatio="xMidYMax slice" class="hills" aria-hidden="true">
   <circle cx="404" cy="116" r="98" fill="#fff0bb" opacity=".13"/><circle cx="404" cy="116" r="78" fill="#ffedbc"/>
   <path fill="#59467b" d="M0 194 130 65 230 149 300 88 434 180 600 65 665 122 760 80 800 150V270H0Z"/>
   <g fill="#2b2252">${[290,335,375,422,462].map((x,i)=>`<path transform="translate(${x} ${[125,99,58,92,132][i]})" d="M0 150V35H-6L20 0 46 35H40V150Z"/><path fill="#ffd890" d="M${x+16} ${[125,99,58,92,132][i]+45}h7v17h-7Z"/>`).join('')}<path d="M395 60V23L439 29 396 43" fill="#db597c"/><path d="M0 260V113L135 190 263 165 414 202 525 165 701 178 800 112V270Z"/></g>
   <path fill="#17142f" d="M0 166Q252 249 396 215T800 168V270H0Z"/><path d="M395 207Q489 237 356 270H235Q435 229 395 207" fill="#806493"/>
   </svg>${Array.from({length:26},(_,i)=>`<i style="left:${i*37%99}%;top:${i*51%85}%;animation-delay:-${i*.2}s"></i>`).join('')}
   ${h==null?'':ranked.avatar(h)}${lamp?'<svg aria-hidden="true" viewBox="0 0 64 96" style="position:absolute;bottom:1%;left:45%;width:10%;max-height:43%;filter:drop-shadow(0 0 14px #ffb242)"><path d="M23 21V14a9 9 0 1 1 18 0v7" stroke="#ffbc57" stroke-width="5" fill="none"/><path d="M6 36 23 18H41L58 36 52 83H12Z" fill="#542c3e" stroke="#ffce66" stroke-width="3"/><path fill="#ffae46" d="M15 39H49L45 76H19Z"/><path fill="#fffbd4" d="M32 74Q16 68 34 44Q31 54 39 58Q47 70 32 74"/></svg>':''}${together?ranked.avatar(h===4?5:4).replace('class="rgFace"','class="rgFace" style="left:auto;right:8%"'):n<0?'':foe(n)}</div>`
 }
 function language(){
   const selector=document.getElementById('language')
   selector.value=selector.value==='es'?'en':'es'
   selector.dispatchEvent(new Event('change',{bubbles:true}))
 }
 function draw(content){
   clearTimeout(clock)
   if(!box){
     box=document.createElement('dialog');box.className='realm';box.setAttribute('aria-label','Kingdoms of the Lost Sun')
     document.body.append(box);box.oncancel=e=>{e.preventDefault();close()}
   }
   box.innerHTML='<div class="realmLanguage" translate="no"><strong>MOTIFF</strong><button onclick="saga.language()" lang="en" aria-label="English / Español">English / Español</button></div>'+content+(offline?'<p>Storage unavailable · progress lasts for this tab.</p>':'')
   if(!box.open)box.showModal()
   box.scrollTop=0
 }
 function close(){
   clearTimeout(clock);box?.close()
   if(!s.dismissed){s.dismissed=true;save()}
   if(page===10)ranked.show()
   else if(page===0&&!document.querySelector('#rgContext')&&!d.open)render()
 }
 function prologue(){
   draw(`${scene(null)}<div class="folio"><small>THE CHRONICLES OF MOTIFF</small><h1>Kingdoms of the Lost Sun</h1><p>MOTIFF is the heart of the Twelve Lands. When Veyr stole the last line of history, twelve kingdoms woke without a future. Six travelers still remember a fragment. Choose whose story you will restore.</p>
   <div class="cast">${tales.map(([name,title],i)=>btn(ranked.avatar(i)+'<b>'+name+'</b><small>'+title+'</small>','pick('+i+')')).join('')}</div>
   ${btn('Skip opening','skip()')}</div>`)
 }
 function pick(h){ranked.select(h,true);story(0)}
 function skip(){s.dismissed=true;save();close()}
 const limonTasks=[
   "When the gatehouse reports zero beds, use the refuge’s spare count. Repair the rule so a family has somewhere to sleep.",
   "Choose the first shelter’s bed count unless it is zero. Then return the backup shelter’s count.",
   "Rescue boats and landing crews each have a capacity. Verify the predicted number of safe arrivals using the smaller capacity.",
   "Two refuges each have x rooms with y beds per room. Find their combined capacity.",
   "Each village earns two seed sacks for every unit above its quota. Find the absolute difference between their awards.",
   "Count the clocks whose remaining time meets or exceeds the evacuation time.",
   "Each road can carry only as much as its narrower section. Find the last road with the requested capacity.",
   "Each hall has x tables seating y people. Find the largest gathering the council can host.",
   "Each village signals 1 if its grain meets its needs and 0 otherwise. Find the highest signal.",
   "Each refuge houses x people in rooms of capacity y. Include partly filled rooms. Find the largest room count needed.",
   "Add the travelers from both banks each day. Find the longest stretch with the target total.",
   "Each town sends 1 if its harvest meets its needs and 0 otherwise. Find the longest uninterrupted run of the requested signal."
 ]
 function story(i=0,paused=false){
   const h=player()
   if(h===null)return prologue()
   const [name,title,land,first,second,third,last]=tales[h],n=s.chapters[h]
   const opening=h===4?R.mangoOpening:h===5?R.limonOpening:[first,second,third]
   const ending=h===4?R.mangoEnding:h===5?R.limonEnding:[last]
   const call=h===4?'Will you guide Mango home? Briar Jack has hidden a scrap of his blanket in the thorn gate. Count the thorns to recover the first thread of his story.':h===5?'Will you walk with him? Briar Jack has sealed the road to the refuge. Help Limón repair the gatehouse register before nightfall.':`${name} needs a guide. Each program you repair opens a road through the twelve lands. Your first enemy, Briar Jack, waits in Whisperwood.`
   const script=[...opening,...(n===12?ending:[n?memory(h,n-1):call])]
   const final=i===script.length-1
   const enemy=final&&n<12?n:i===1?11:-1
   const together=i>=opening.length&&(h===5&&(n===12||n===8)||h===4&&(n===8||n===11||n===12&&i===opening.length+4))
   draw(`${scene(h,enemy,together,h===5&&i>=3)}<div class="folio"><small>${land} · ${name} · ${i+1} / ${script.length}</small><h1>${title}</h1><p class="narration">${script[i]}</p>
   ${h===4&&i===opening.length-1?'<p><small>Inspired by David’s story · 1 Samuel 16–17, 24 · Psalm 23</small></p>':''}
   <div class="tools">${i?btn('Back','story('+(i-1)+',true)'):''}${final?btn('Enter the kingdom','finish()','bright'):btn('Next scene →','story('+(i+1)+','+paused+')','bright')}${!final?btn(paused?'Play':'Pause','story('+i+','+!paused+')'):''}${btn('Skip','finish(true)')}</div></div>`)
   if(!final&&!paused&&!matchMedia('(prefers-reduced-motion: reduce)').matches)clock=setTimeout(()=>story(i+1),Math.max(10500,script[i].split(/\s+/).length*360))
 }
 function finish(skip=false){
   const h=player()
   if(!s.seen.includes(h))s.seen.push(h)
   s.dismissed=true;save()
   if(skip){close();go(0)}else open()
 }
 const fragments=[
 ['Ember finds the first spark under a loaf of frozen bread.','The bells ring in her sister’s four-note rhythm.','A smuggler returns the broken handle of the teacup.','The mirror shows a hand knocking on the inside of a kiln.','A coin melts into a tiny copper key.','A stolen hour thaws the baker’s ovens.','The orchard gives up a basket of warm coals.','A prism splits one flame into twelve colors.','Her sister’s handwriting covers the kiln door.','The missing recipe calls for a fire freely shared.','Eleven fires are awake. The last one is inside the teacup.'],
 ['Moss finds a seed caught in his father’s visor.','The first command bell orders the city to slow down.','A captain saw someone waving from inside the western gate.','The glass shows a crack in the general’s armor.','The road tax bought a thousand barrels of fresh water.','Moss changes the rhythm of the city’s enormous feet.','A root points toward the last river.','The city turns. Its shadow falls across the flats.','The general’s glass heart opens like a flower.','A note from his father reads “Ring the low bell twice.”','One step from the water, the city raises its final foot.'],
 ['A pinhole in a leaf reveals the first missing star.','The sexton kept a letter inside a hollow bell.','A compass points straight up.','Vesper sees a younger version of herself drawing the sky.','The king’s vault contains the index of forgotten names.','A frozen minute gives her time to copy a constellation.','The roots form an arrow toward the Spire.','Light reveals a sentence written in invisible ink.','A guard returns the lost atlas cover.','The serpent coughs up tomorrow’s first page.','Vesper dips her feather in the last drop of living ink.'],
 ['A drop falls from the frozen tide.','The sexton admits he forged a postal stamp.','Nova finds the first witness inside a glass bottle.','The reflection of the seal reads backwards.','A receipt proves the postmaster paid for a second envelope.','Nova rewinds the moment when the letters changed hands.','The first wave breaks over the gardens.','The seven lights reveal a path across the water.','The general surrenders a bag of undelivered mail.','A washed-out address reappears in blue ink.','Nova holds the true letter against the broken moon.'],
 R.memories,
 [
   "Briar Jack’s thorns fell away. Beyond them stood six families in the rain. The gatekeeper wanted their papers. Limón fetched six blankets first.",
   "The Iron Sexton rang the closing bell while a mother was still on the road. Limón stayed on the steps with her son. When she arrived, he asked her to teach him the safest way through the hills.",
   "The admiral’s ships could carry twice as many people as the docks could receive. Limón nearly sent them all. A deckhand stopped him. He thanked her in front of the fleet and gave her command of the landing.",
   "In the marsh, Limón saw the family who had left him. All these years he had wondered what he had done wrong. This time he looked at the little orange face in the glass. “You were a child,” he said. “They were meant to come back.”",
   "The Tithe King had fined families for borrowing grain during the flood. Limón found his mother’s name in the ledger. He read every other name before closing the book. By morning the council had forgiven every flood debt.",
   "The Pale Mechanist offered him one hour with his mother in exchange for a year from every child in the refuge. Limón put his paw on the dial. He stood there a long time before he let go.",
   "The Empress’s orchards were heavy with fruit while the hillside villages went hungry. Limón gave the growers carts and paid the villagers to mend the roads. By harvest both sides had work.",
   "At the Sevenfold Spire he met Mango. The prince carried half a locket. Limón carried a scrap of blanket. They sat up till dawn telling each other the small things they feared they might forget.",
   "The Glass General demanded a border fortress. Limón brought the two villages to the river and listened until sundown. Both needed the same broken mill. They rebuilt it together and divided the flour.",
   "The twelve teachers named Limón Grandmaster. Asked for his first decree, he unfolded a letter from Mara. “We turned away a family last night.” He took off his ceremonial cloak, handed it to a cold child and went to find them.",
   "The Ash Regent offered Limón the throne if he would abandon Mango at the bridge. “Someone once told me to wait,” he said. “I know how long that road can be.” He crossed back for his friend."
 ]
 ]
 const riddles=[
 'Briar Jack has woven a scrap of Mango’s blanket into x rows of y thorns. Count every thorn to free it.',
 'The sexton hid y bells on each of x shelves. Restore the missing multiplication rule.',
 'The bronze giant’s armor has eight plates per row, numbered from zero. Check the predicted position of the latch at row x, column y.',
 'Each mirror shows x villagers and y guards. Combine the populations behind the two mirrors.',
 'Subtract tribute y from harvest x in each village. How far apart are their remaining stores?',
 'Each clock spends x beats asleep and y awake. Count clocks with the exact target cycle length.',
 'Each branch carries x amber and y emerald leaves. Find the last branch with the requested total.',
 'A prism fuses x red and y blue sparks. Find the brightest combined flash.',
 'Each sentry returns 1 when strength x meets threshold y. Find the highest signal.',
 'Ink flows through two pipes in series. Each pair yields its smaller capacity. Find the strongest pair.',
 'Guide Limón back across the bridge to Mango. A stone glows with 1 when its markings match, otherwise 0. Find the longest run of the target glow.',
 'Veyr forged the second entry in each birth record. Read only the first. The longest consecutive run of the target reveals the true royal line.'
 ]
 function clue(h,n){
   if(h===5)return limonTasks[n]
   if(h===4)return riddles[n]
   const stage=Math.floor(ladder.byKey.get(R.challenge(h,n)).i/10)
   const moves=['Remove the false adjustment','Restore the lost rule','Verify a prophecy','Join two fragments','Compare the two fragments','Count the matching signals','Locate the final signal','Sum the hidden values','Find the strongest signal','Trace the longest uninterrupted signal']
   return moves[stage]+' to recover the next fragment of '+tales[h][1]+'.'
 }
 // Register the original English text with the live language switcher.
 if(typeof spanish!=='undefined'){
   const pair=(source,translations)=>{
     if(source.length!==translations.length)throw Error('Incomplete MOTIFF translation')
     source.forEach((line,i)=>spanish.register(line,translations[i]))
   }
   const mangoEnd=[
    'Cuando desapareció el último trazo de Veyr, el palacio volvió a alzarse junto al arroyo del molino. En la orilla, una mujer ya mayor daba vueltas a la mitad de un relicario entre sus patas. Miró a Mango a los ojos. Durante un instante terrible, no lo reconoció.',
    'Las dos mitades del relicario encajaron con un clic. Mango sacó su pequeña arpa y tocó las cinco notas. La reina contuvo el aliento. Esta vez, antes de que ella pudiera terminar la canción, Mango cantó la sexta. «Aquí estoy, mamá».',
    'Ella lo abrazó hasta que las campanas callaron. Por encima de su hombro, Mango vio al molinero al borde de la multitud. Con la gorra en la mano, ya se daba la vuelta para volver a casa. «Papá —lo llamó Mango—, ¿adónde vas?»',
    'El molinero se detuvo. Mango lo tomó de la pata y lo llevó ante la reina. Ella le tomó las dos manos, todavía cubiertas de harina. «Cuénteme —le pidió—, ¿cómo era de pequeño?»',
    'El día de su coronación, el rey Mango acercó una segunda silla a la mesa para el gran maestro Limón. Juntos gobernarían MOTIFF, el reino principal de las Doce Tierras. Firmaron la Paz de las Doce Tierras. Su primera orden fue enviar los carros reales de grano a las aldeas aisladas por el invierno.',
    'Esa tarde, la reina oyó un arpa en el patio. Su hijo contaba los carros que volvían a casa. Faltaba uno. Ella le llevó su abrigo y juntos salieron a buscarlo.'
   ]
   const limonEnd=[
    'El rey Mango acercó una segunda silla a la mesa del consejo. Desde aquel día, él y el gran maestro Limón gobernaron juntos MOTIFF, el reino principal de las Doce Tierras. Firmaron la Paz de las Doce Tierras. Los antiguos peajes de guerra pagarían semillas, formación en oficios y un refugio en cada pueblo. Aquel invierno, por primera vez, a todas las familias les sobró grano.',
    'Años después, el mayor gran maestro en la historia de los reinos seguía haciendo el turno de noche en la Pequeña Lámpara. Una noche de tormenta dio tres golpecitos en la pata de un gatito que temblaba. El gatito respondió con cuatro. Limón inclinó la cabeza. «Gracias, Señor. Recuerdo su voz».'
   ]
   pair(R.mangoEnding,mangoEnd)
   pair(R.limonEnding,limonEnd)
   pair([tales[4][6],tales[5][6]],[mangoEnd.join(' '),limonEnd.join(' ')])
   pair(R.mangoOpening,[
    'La noche en que nació Mango, la reina de MOTIFF inventó una canción. Cinco notas preguntaban «¿Dónde está mi pequeño?». La sexta siempre la cantaba ella. Él aún era demasiado pequeño para responder.',
    'Cuando las campanas anunciaron al heredero, Veyr, el que borra la historia, abrió el libro real. Tachó el nombre de Mango. En la habitación del bebé, el rey miró la cuna y le preguntó a su esposa por qué lloraba.',
    'La reina sintió que el nombre de su hijo se le escapaba de la memoria. Sujetó la mitad de su relicario a la manta del pequeño y lo dejó en una cesta sobre el arroyo del molino. Lo siguió por la orilla cantando las cinco notas hasta que olvidó a quién le cantaba.',
    'Un molinero encontró al gatito blanco y naranja dormido junto a la rueda del molino. Lo crio como al menor de sus ocho hijos. Cuando Mango le preguntó de dónde venía, lo llevó al arroyo. «Aquí —le dijo— fue donde me convertí en tu papá».',
    'Mientras sus hermanos mayores trabajaban en el molino, Mango cuidaba las ovejas. Talló un arpa en una vieja pala de harina rota. Sus patas conocían cinco notas, pero nunca lograba terminar la melodía.',
    'Un invierno se perdió una corderita. Mango la encontró en un barranco, tan helada que no podía levantarse. La cobijó bajo su abrigo y oró. «Señor, ¿tú también sales a buscarme así cuando me pierdo?». Se quedó con ella hasta el amanecer.',
    'Esa misma mañana llegó al molino una profetisa con un cuerno lleno de aceite. El Señor la había enviado a ungir a un rey. El molinero llamó a sus siete hijos mayores. Cuando todos pasaron ante ella, el cuerno seguía lleno.',
    '«¿Queda alguno más?», preguntó. El molinero miró hacia las colinas. Encontraron a Mango dormido junto a la cerca, con una pata sobre la corderita para sentirla respirar.',
    'Dios había visto lo que ocurrió en el barranco. La profetisa derramó el aceite sobre la cabeza de Mango. Él se miró las patas llenas de barro. «¿Y mañana qué hago?», preguntó.',
    '«Las ovejas tendrán hambre», le dijo. Así que el futuro rey se levantó antes del amanecer y les dio de comer. Pasarían años antes de que alguien lo llamara Su Majestad. En ese tiempo aprendió el nombre de cada oveja que le confiaron.'
   ])
   pair(R.limonOpening,[
    'Cuando los truenos sacudían las ventanas del Muelle del Azafrán, su mamá le daba tres golpecitos en la pata. Querían decir «Aquí estoy». El pequeño Limón siempre respondía con cuatro. El último significaba «Lo sé».',
    'La noche en que los hombres de Veyr desalojaron el muelle, lo subieron a un carro rumbo a las colinas. Su mamá corrió a su lado, golpeando las tablas. Él sacó una patita por una rendija. El ruido de las ruedas no dejó que ella oyera su respuesta.',
    'Durante semanas repitió los nombres de todos los suyos para poder decírselos a quienes los buscaban. Después, un barquero trajo la lista de los que habían muerto en la inundación del muelle. Limón sabía leer cada nombre de aquella lista.',
    'En la Casa de la Pequeña Lámpara, una mujer llamada Mara le calentó las patas con su delantal. Solo quedaba una cama en el refugio. Durmió en la orilla, dejando espacio para sus hermanos.',
    'Una familia lo llevó a casa en primavera. Aprendió qué escalón crujía y en qué regazo se sentía más abrigado. Durante todo un verano durmió en el centro de la cama.',
    'En otoño lo dejaron a las puertas del refugio con su manta. «Espera aquí». Se quedó mirando la curva del camino hasta que la escarcha le cubrió la manta. Años después aún le dolía que sus orejas se alzaran tan rápido al oír unas ruedas.',
    'Mara se sentó a su lado y leyó el Salmo 27:10. Aunque su padre y su madre lo abandonaran, el Señor lo acogería. Limón susurró «Yo sé que mamá intentó alcanzarme. La vi correr».',
    'Esa noche oró al Dios de Abraham, de Isaac y de Jacob. «Señor, no sé cómo vivir con este dolor». Recordó la promesa de Santiago 1:5 y le pidió sabiduría a Dios. Era la primera vez en meses que pedía algo.',
    'Dios le respondió con un llamado. Limón se convertiría en el gran maestro más sabio que los doce reinos hubieran conocido. Junto al rey Mango gobernaría MOTIFF para que las familias pudieran vivir en paz, ganarse el sustento y criar a sus pequeños a salvo.',
    'Al amanecer apareció una cesta en los escalones del refugio. Dentro había un gatito asustado que no dejaba acercarse a nadie. Limón se acostó junto a la cesta y dio tres golpecitos en el mimbre. Tras un largo silencio, asomó una patita.'
   ])
   pair(R.memories,[
    'Las espinas de Jack soltaron un retazo de lana. En el dobladillo, un hilo de plata formaba el nombre de Mango. Siempre creyó que lo había elegido el molinero. Alguien lo había amado tanto que lo bordó antes de dejarlo en el río.',
    'El Sacristán de Hierro hizo sonar cinco campanas. A Mango se le cayó el saco de grano. «¿Quién te enseñó esa canción?». El anciano señaló la otra orilla. «Una mujer que viene cada primavera. Me paga para que la toque hacia las colinas».',
    'El almirante envió un gigante de bronce para bloquear los barcos de grano. Los soldados se rieron cuando Mango se quitó la pesada armadura. Escogió cinco piedras lisas del arroyo y oró al Señor que lo había protegido entre las ovejas. Una piedra golpeó el cerrojo del pecho del gigante. Los engranajes se detuvieron.',
    'La multitud cantó el nombre de Mango hasta llegar a casa. Esa noche el regente, temeroso de perder la corona, envió jinetes a matarlo. Mango huyó a las cuevas con su arpa. Nunca se había sentido tan solo como la noche en que todos conocían su nombre.',
    'El Rey del Diezmo desterró a las familias endeudadas. Encontraron a Mango en la cueva. Solo tenía pan para una cena. Al amanecer alguien había hecho un horno, otro había encontrado grano y la cueva se había convertido en una aldea.',
    'Mientras perseguía a Mango, el regente entró solo en la cueva. Sus compañeros le pidieron que acabara con la persecución. Mango cortó en silencio una esquina del manto real. Hasta eso le pesó en la conciencia. Al amanecer devolvió el trozo de tela. «Esperaré el tiempo de Dios».',
    'En el espejo del huerto Mango vio a su mamá corriendo junto a la cesta. Toda su vida la había imaginado alejándose. Se sentó bajo las ramas y lloró por los años que pasó creyendo que para ella había sido fácil dejarlo ir.',
    'En la Torre de los Siete Destellos, Mango conoció a Limón. El príncipe le mostró medio relicario. El futuro gran maestro desplegó un retazo de manta. «Yo también vi a mi mamá correr», dijo Limón. Hablaron hasta el amanecer, ayudándose a recordar.',
    'El General de Cristal prometió una victoria rápida. Ansioso por demostrar su valor, Mango tomó los carros de la aldea para su ejército. Una niña le preguntó cómo llegaría ahora su papá hasta el curandero. Por primera vez, Mango oyó la voz del regente salir de su propia boca.',
    'Mango se presentó ante la aldea. «Me equivoqué. Me dijeron lo que pasaría y no escuché». Devolvió los carros, vendió su silla de plata para pagar la cosecha perdida y acompañó a pie al padre de la niña hasta el curandero.',
    'El puente cedió bajo Mango. Entre las cenizas oyó pasos que regresaban. Limón se tendió sobre las piedras rotas y le tendió la pata. Al tocarse, Mango oyó las cinco notas desde la otra orilla. La mitad perdida de su relicario estaba cantando.'
   ])
   pair(fragments[5],[
    'Cayeron las espinas de Jack. Al otro lado esperaban seis familias bajo la lluvia. El guardia pidió sus documentos. Limón fue primero por seis mantas.',
    'El Sacristán de Hierro tocó la campana de cierre cuando una madre seguía en camino. Limón esperó con su hijo en las escaleras. Cuando llegó, le pidió que le enseñara la ruta más segura por las colinas.',
    'Los barcos del almirante podían llevar el doble de personas de las que cabían en los muelles. Limón casi los envió a todos. Una marinera lo detuvo. Él le dio las gracias ante la flota y le confió el desembarco.',
    'En el pantano, Limón vio a la familia que lo había dejado. Durante años se había preguntado qué hizo mal. Esta vez miró la carita naranja en el espejo. «Eras un niño —dijo—. Ellos tenían que volver por ti».',
    'El Rey del Diezmo había multado a las familias por pedir grano durante la inundación. Limón encontró el nombre de su mamá en el libro. Leyó todos los demás antes de cerrarlo. Al amanecer, el consejo había perdonado cada deuda de la inundación.',
    'El Mecánico Pálido le ofreció una hora con su mamá a cambio de un año de vida de cada niño del refugio. Limón puso la pata en la esfera del reloj. Pasó mucho tiempo antes de retirarla.',
    'Los árboles de la emperatriz se doblaban bajo el peso de la fruta mientras las aldeas pasaban hambre. Limón dio carros a los agricultores y pagó a los aldeanos por reparar los caminos. Al llegar la cosecha, todos tenían trabajo.',
    'En la Torre de los Siete Destellos conoció a Mango. El príncipe llevaba medio relicario. Limón, un retazo de manta. Pasaron la noche contándose esas pequeñas cosas que temían olvidar.',
    'El General de Cristal exigía una fortaleza en la frontera. Limón reunió a las dos aldeas junto al río y escuchó hasta el atardecer. Ambas necesitaban el mismo molino en ruinas. Lo reconstruyeron juntas y se repartieron la harina.',
    'Los doce maestros nombraron gran maestro a Limón. Al pedirle su primer decreto, desplegó una carta de Mara. «Anoche tuvimos que rechazar a una familia». Se quitó la capa ceremonial, abrigó a un niño y salió a buscarla.',
    'El Regente de Ceniza le ofreció el trono si abandonaba a Mango en el puente. «Una vez alguien me dijo que esperara —respondió—. Sé lo largo que puede hacerse ese camino». Volvió a cruzar por su amigo.'
   ])
   pair(riddles,[
    'Jack entretejió un retazo de la manta de Mango en x filas de y espinas. Cuenta todas las espinas para liberarlo.',
    'El sacristán escondió y campanas en cada uno de los x estantes. Restaura la multiplicación que falta.',
    'La armadura del gigante de bronce tiene ocho placas por fila, numeradas desde cero. Verifica la posición prevista del cerrojo en la fila x y columna y.',
    'Cada espejo muestra x aldeanos y y guardias. Suma las poblaciones de los dos espejos.',
    'En cada aldea resta el tributo y de la cosecha x. ¿Cuál es la diferencia absoluta entre las reservas restantes?',
    'Cada reloj pasa x pulsos dormido y otros y despierto. Cuenta los relojes cuyo ciclo dura exactamente lo indicado.',
    'Cada rama tiene x hojas de ámbar y otras y de esmeralda. Encuentra la última rama con el total solicitado.',
    'Un prisma combina x chispas rojas con y chispas azules. Encuentra el destello combinado más brillante.',
    'Cada centinela devuelve 1 si la fuerza x alcanza el umbral y. Encuentra la señal más alta.',
    'La tinta pasa por dos tuberías en serie. Cada par aporta su menor capacidad. Encuentra el mayor de esos valores.',
    'Guía a Limón de vuelta a Mango por el puente. Una piedra emite 1 si coinciden sus marcas y 0 en caso contrario. Halla la racha más larga del valor solicitado.',
    'Veyr falsificó el segundo dato de cada acta de nacimiento. Lee solo el primero. La racha más larga del valor buscado revela el verdadero linaje real.'
   ])
   pair(limonTasks,[
    'Cuando la entrada registre cero camas, usa la reserva del refugio. Corrige la regla para que una familia tenga dónde dormir.',
    'Usa el número de camas del primer refugio, salvo si es cero. En ese caso devuelve el número del refugio de respaldo.',
    'Los barcos de rescate y los equipos de desembarco tienen capacidades distintas. Verifica la predicción de llegadas seguras usando la menor capacidad.',
    'Dos refugios tienen cada uno x habitaciones con y camas por habitación. Calcula la capacidad total.',
    'Cada aldea gana dos sacos de semillas por unidad que supera su cuota. Calcula la diferencia absoluta entre los premios.',
    'Cuenta los relojes cuyo tiempo restante sea igual o superior al tiempo de evacuación.',
    'La capacidad de cada camino es la del tramo más estrecho. Encuentra el último camino con la capacidad solicitada.',
    'Cada salón tiene x mesas con y plazas por mesa. Encuentra el mayor número de personas que puede reunir el consejo.',
    'Cada aldea envía 1 si tiene suficiente grano y 0 en caso contrario. Encuentra la señal más alta.',
    'Cada refugio aloja x personas en habitaciones de capacidad y. Incluye las habitaciones parcialmente ocupadas. Encuentra el mayor número de habitaciones necesarias.',
    'Suma los viajeros de ambas orillas cada día. Encuentra la racha más larga con el total solicitado.',
    'Cada pueblo envía 1 si su cosecha cubre sus necesidades y 0 en caso contrario. Encuentra la racha más larga de la señal indicada.'
   ])
   const enemies=['Jack el Espinoso','El Sacristán de Hierro','El Almirante Verdín','Hermana Argenta','El Rey del Diezmo','El Mecánico Pálido','La Emperatriz de las Espinas','El Guardián del Prisma','El General de Cristal','La Serpiente de Tinta','El Regente de Ceniza','Veyr, el que borra la historia']
   const lands=['Bosque de los Susurros','Fundición de Campanas','Bahía de Cobre','Pantano de los Espejos','Escalinata Dorada','Confines del Reloj','Cámara de las Orquídeas','Torre de los Siete Destellos','Ciudadela Hueca','Estuario Negro','Puente del Eclipse','El Trono sin Historia']
   const tiers=['Madera','Hierro','Bronce','Plata','Oro','Platino','Esmeralda','Diamante','Maestro','Gran Maestro','Retador','Soberano']
   bosses.forEach(([enemy,land],i)=>{
     const league=ladder.leagues[i][0]
     pair([enemy,land,'Challenge '+enemy,enemy+' defeated!',league,'Reach '+league],[enemies[i],lands[i],'Desafiar a '+enemies[i],'¡Victoria sobre '+enemies[i]+'!',tiers[i],'Alcanza '+tiers[i]])
   })
   for(const [hero] of tales)spanish.register('Pass the concept check and every code test to break the seal for '+hero+'.','Supera la pregunta conceptual y todas las pruebas de código para romper el sello de '+hero+'.')
   for(let i=0;i<=12;i++)spanish.register(i+' / 12 victories',i+' / 12 victorias')
   pair(gear.map(item=>item[1]),['Espíritu glaciar','Ocaso rosado','Aurora real','Corona del alba','Capucha astral','Boina del bosque','Corazón de rubí','Cristal marino','Amatista','Seda del ocaso','Terciopelo de pavo real','Brocado de medianoche','Gafas lunares','Gafas de tormenta','Báculo estelar','Varita del solsticio','Escudo del bastión','Martillo de palo de hierro','Lanzarrayos de cometa','Pistola de rayos solares'])
   pair(['Skin','Hat','Gem','Cape','Glasses','Relic'],['Aspecto','Sombrero','Gema','Capa','Gafas','Reliquia'])
   for(const [slot] of gear)spanish.register('Remove '+slot,'Quitar '+spanish.translate(slot).toLowerCase())
   for(let n=1;n<=145;n++)spanish.register('Earn '+n+' more coins','Consigue '+n+' monedas más')
 }
 function memory(h,n){return n===11?tales[h][6]:fragments[h][n]}

 function onSelect(h){if(!s.seen.includes(h))story()}
 function start(){
   const h=player()
   if(!s.dismissed&&(!location.hash||location.hash==='#realm')){if(h==null)prologue();else story()}
   else if(location.hash==='#realm')open()
 }

 function nav(tab){
   return `<div class="tools head">${['Kingdom','Market','Paths','Story'].map((v,i)=>btn(v,'open('+i+')',i===tab?'bright':'')).join('')}${coin(s.coins)}${btn('Close ×','close()')}</div>`
 }
 function open(tab=0){
   const h=player()
   preview=undefined
   if(h==null)return prologue()
   if(tab===3)return story()
   if(tab===1)return market()
   if(tab===2)return paths()
   const n=s.chapters[h],b=bosses[n],ready=n<=s.peak
   const done=n===12,lead=done?tales[h][6]:n?memory(h,n-1):h===5?'At the Little Lamp, Mara put the register in his paws. “When you have counted the beds,” she said, “go out and count the people waiting.”':tales[h][3]
   const task=done?'':ladder.byKey.get(R.challenge(h,n))
   draw(nav(0)+scene(h,done?-1:n,h>=4&&done,h===5)+`<div class="folio">
   <small>${tales[h][0]} · ${tales[h][1]} · ${n} / 12 victories</small><h1>${done?(h===5?'The Peace of the Twelve Lands':h===4?'The sixth note':'A kingdom restored'):b[1]}</h1><p>${lead}</p>
   ${done?'':`<div class="call"><small>${ladder.leagues[n][0]} · ${ladder.levels[task.tier]} · ${coin(40+5*n)} bounty</small>
   <h2>${b[0]}</h2>${h===5?limonTasks[n]:h===4?riddles[n]:b[2]+'.'} <p>${esc(task.title)} · ${modules[task.m]}</p>${ready?btn('Challenge '+b[0],'fight()','bright'):btn('Reach '+ladder.leagues[n][0]+' · View leagues','league()','bright')}</div>`}
   ${done&&h===4?btn('Watch the homecoming','story('+R.mangoOpening.length+')','bright'):''}
   <div class="tools">${btn('Switch hero','switchHero()')}${btn('Ranked play','league()')}${btn(s.track===-1?'Explore paths':G.paths[s.track][1],'open(2)')}</div>
   <details><summary>Atlas of the twelve lands</summary>${bosses.map(([enemy,land],i)=>`<div class="land"><b>${i<n?'✓':i===n?'◆':'◇'} <span>${land}</span></b> · ${enemy} · ${ladder.leagues[i][0]}${i<n?'<p>'+memory(h,i)+'</p>':''}</div>`).join('')}</details></div>`)
 }
 function league(){box.close();ranked.show()}
 function switchHero(){box.close();ranked.show(true)}
 function fight(){
   const h=player()
   if(!R.begin(s,h))return
   save();box.close()
   const e=ladder.byKey.get(s.active.key)
   course.open(e.m,e.i)
 }
 function banner(key){
   const a=s.active
   return a&&a.key===key&&a.h===player()?`<div class="siege" id="bossBrief">${foe(a.n)}<div><b>${bosses[a.n][0]} · ${bosses[a.n][1]}</b><br><span>${clue(a.h,a.n)}</span> Pass the concept check and every code test to break the seal for ${tales[a.h][0]}. ${btn('Kingdom','open()')}</div></div>`:''
 }
 function reward(key){
   const h=player(),e=ladder.byKey.get(key)
   if(!e&&!/^core\d+$/.test(key))return ''
   const {chapter:n,gain}=R.win(s,h,key,e?.tier||0)
   if(n>=0&&typeof document!=='undefined')document.getElementById('bossBrief')?.remove()
   if(!gain)return ''
   save()
   return `<div class="siege">${h==null?'':ranked.avatar(h)}<div>${coin('+'+gain)} ${n<0?'First clear':`<b>${bosses[n][0]} defeated!</b><p>${n===11&&h===4?'The palace has returned. Someone is waiting by the river.':memory(h,n)}</p>`} ${btn(n<0?'Market':n===11&&h===4?'Watch the homecoming':'Continue the story',n<0?'open(1)':n===11&&h===4?'story('+R.mangoOpening.length+')':'open()')}</div></div>`
 }
 function shortcuts(){
   const h=player()
   return `<div class="realmLinks">${btn(h==null?'Choose a hero':'Kingdom · '+s.chapters[h]+'/12','open()')}${btn('Market · ◈ '+s.coins,'open(1)')}${btn(s.track<0?'Career paths':G.paths[s.track][1],'open(2)')}</div>`
 }
 function market(){
   const h=player(),look=s.looks[h]||{},item=gear[preview],owned=s.owned.includes(preview),on=look[slot]===preview
   draw(nav(1)+`<div class="folio"><small>THE NIGHT BAZAAR · ${tales[h][0]}</small><h1>Outfit your hero</h1>
   <div class="shop"><div class="fitting">${ranked.avatar(h,preview)}<h2>${item?item[1]:'Current outfit'}</h2>
   ${item?owned?btn(on?'Unequip':'Equip','trade()','bright'):s.coins>=item[2]?btn('Buy & equip · ◈ '+item[2],'trade()','bright'):'Earn '+(item[2]-s.coins)+' more coins':''}
   ${look[slot]!=null&&(!item||!on)?btn('Remove '+slot,'remove()'):''}</div>
   <div><div class="tools">${[...new Set(gear.map(i=>i[0]))].map(k=>btn(k,"category('"+k+"')",slot===k?'bright':'')).join('')}</div>
   ${gear.map(([k,title,price,c],i)=>slot===k&&R.fit(h,i)?btn(`<i style="background:${c}"></i><b>${title}</b> ${look[k]===i?'Equipped':s.owned.includes(i)?'Owned':coin(price)}`,'tryOn('+i+')','item '+(i===preview?'chosen':'')):'').join('')}</div></div>
   <p>Preview any item before buying. Compatible heroes share purchases and keep separate outfits. Relics depend on the hero’s role. All gear is cosmetic.</p>
   <small>Earn ◈ 10 / 15 / 25 on the first clear of each Easy / Medium / Hard challenge, plus boss bounties. No real money.</small></div>`)
 }
 function category(k){slot=k;preview=undefined;market()}
 function tryOn(i){if(R.fit(player(),i)){preview=i;market()}}
 function trade(){if(R.buy(s,player(),preview))save();preview=undefined;market()}
 function remove(){const h=player();if(s.looks[h])delete s.looks[h][slot];preview=undefined;save();market()}
 function paths(){
   const ready=s.peak>=7,next=G.next(s)
   draw(nav(2)+`<div class="folio"><small>THE SEVEN ORDERS · ${s.skills.length}/18</small><h1>Choose your calling</h1>
   <p>${ready?'Choose a parallel curriculum. Change orders anytime and keep your victories.':'Reach Diamond IV to open the orders. Preview their trials below.'} League challenges continue independently.</p>
   ${btn('Leagues only','join(-1)',s.track===-1?'bright':'')}
   ${s.track>=0?`<div class="call"><small>${G.paths[s.track][0]}</small><h2>${next==null?'Order mastered':G.labs[next][0]}</h2>${next!=null?btn('Begin trial · ◈ 30','trial()','bright'):''}</div>`:''}
   <div class="orders">${G.paths.map(([name,role,desc],t)=>{
    const list=G.order(t),count=list.filter(i=>s.skills.includes(i)).length
    return `<article><small>${role} · ${count}/${list.length}</small><h3>${name}</h3><p>${desc}</p><progress max="${list.length}" value="${count}"></progress>
    <details><summary>Trials</summary>${list.map(i=>'<p>'+(s.skills.includes(i)?'✓ ':'◇ ')+G.labs[i][0]+'</p>').join('')}</details>${ready?btn(s.track===t?'Active':'Join order','join('+t+')',s.track===t?'bright':''):''}</article>`
   }).join('')}</div></div>`)
 }
 function join(t){if(R.choose(s,t)){save();paths()}}
 function trial(){
   const i=G.next(s)
   if(i==null)return
   const [title,task,why,a,b]=G.labs[i],cases=G.fixtures(i),right=[1,0,0,1,0,1,1,1,0,0,1,0,1,0,0,1,1,0][i]
   liveIDE.stop();campaign.clean();stopTrace();box.close();page=11
   main.innerHTML=`<section class="card pad"><button class="outline" onclick="saga.returnPath()">← Career paths</button><p>${G.paths[Math.floor(i/3)][1]} · Kotlin simulation</p>
   <h1>${title}</h1><p>${why}</p><h3>Choose the sound engineering decision</h3>
   ${(right?[b,a]:[a,b]).map((v,k)=>`<label style="display:block;padding:8px"><input type="radio" name="judgment" value="${k}"> ${v}</label>`).join('')}
   <h3>Implement the rule</h3><p>${task} Inputs are nonnegative integers and y is positive. Replace -1 with your result.</p></section>
   <div id="trialIDE"></div><button class="primary" id="resolve">Submit trial</button><div role="status" id="verdict"></div>`
   scrollTo(0,0)
   liveIDE.show($('#trialIDE'),['guild-'+i,'fun main() {\n    val x = readln().toInt()\n    val y = readln().toInt()\n    println(-1)\n}',cases.slice(0,3)])
   $('#resolve').onclick=()=>{
     const picked=$('input[name="judgment"]:checked'),failed=liveIDE.check($('#ideCode').value,cases).find(c=>!c.pass)
     if(!picked||Number(picked.value)!==right)$('#verdict').textContent='Revisit your decision. '+why
     else if(failed)$('#verdict').textContent='Try again. Input '+failed.input.replace('\n',', ')+' should produce '+failed.expected+'. Your result was '+failed.actual
     else if(G.complete(s,i)){
       save();$('#resolve').disabled=true
       $('#verdict').innerHTML=`<div class="siege">${coin('+30')} ${cases.length} tests passed. ${btn('Continue','returnPath()')}</div>`
     }
     $('#verdict').scrollIntoView({block:'nearest'})
   }
 }
 function returnPath(){go(0);open(2)}
 return {open,close,language,player,portrait,shortcuts,story,pick,finish,skip,onSelect,start,fight,league,switchHero,banner,reward,category,tryOn,remove,trade,join,trial,returnPath}
})()
