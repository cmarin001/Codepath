// Checks Designing the New Era: the model, every level, the progress rules, the words and hostile data.
const assert=require('node:assert/strict'),fs=require('node:fs'),{pathToFileURL}=require('node:url')
const dir=[__dirname+'/../dist/',__dirname+'/../public/'].find(d=>fs.existsSync(d+'era-sim.js')),load=f=>import(pathToFileURL(dir+f).href)
;(async()=>{
const P=await load('era-parts.js'),{draw,layout}=await load('era-design.js'),{simulate,single,gaps,need}=await load('era-sim.js'),C=await load('era-check.js'),L=await load('era-levels.js'),R=await load('era-state.js'),K=await load('era-talk.js'),M=await load('era-method.js'),X=await load('era-cross.js'),E=await load('era-deal.js'),D=await load('era-drill.js'),S=await load('era-seal.js'),Y=await load('era-yard.js'),Z=await load('era-city.js'),{room}=await import(pathToFileURL(__dirname+'/era-room.mjs').href)
const both=(t,where)=>{assert.equal(typeof t,'string',where);const [en,es,more]=t.split('|');assert(en&&es&&!more,where+': two languages in “'+t+'”');assert(!/undefined|NaN/.test(t),where)}
// ---- registry
for(const [k,p] of Object.entries(P.parts)){both(p.name.includes('|')?p.name:p.name+'|'+p.name,k);both(p.duty,k);assert(P.icons[p.icon]&&P.groups[p.group],k);for(const to of p.to)assert(P.parts[to],k+' → '+to);for(const q of Object.values(p.props))both(q.label,k);assert(P.cost({type:k,props:P.defaults(k)})>=0,k)}
for(const a of Object.keys(P.parts))for(const b of Object.keys(P.parts)){const w=P.why({id:'a',type:a},{id:'b',type:b});assert.equal(!w,P.parts[a].to.includes(b),a+' → '+b);if(w)both(w,a+' → '+b)}
// ---- the model
const shop={flows:[{id:'a',rps:80,cpu:8,needs:['r books']}],data:{books:{gb:5,hot:1,keys:2000}}},one=draw('u:client s:service q:sql | u>s>q'),cached=draw('u:client s:service k:cache q:sql | u>s>k s>q')
assert.equal(JSON.stringify(simulate(one,shop)),JSON.stringify(simulate(one,shop)),'the same design gives the same numbers')
let before=null;for(const scale of [.2,.6,1,1.4,2,4]){const r=simulate(one,shop,{scale});for(const f of Object.values(r.flows)){assert(f.p50<=f.p95&&f.p95<=f.p99&&f.ok>=0&&f.ok<=1);assert(Object.values(f).every(Number.isFinite))}if(before)assert(r.ok<=before.ok+1e-9&&r.top>before.top,'more load is never easier');before=r}
assert(Math.abs(simulate(one,shop).nodes.s.top-.64)<.01,'80 requests of 8 ms use 64% of a core');assert(simulate(cached,shop).nodes.q.top<simulate(one,shop).nodes.q.top/2,'a cache rests the database')
assert.deepEqual(single(one,shop).sort(),['q','s']);assert.equal(gaps(draw('u:client s:service | u>s'),shop)[0].missing[0],'r books')
const down={events:[{at:10,for:10,on:'service',kind:'down',exact:true}],seconds:30},r1=simulate(one,shop,down),r3=simulate(draw('u:client b:balancer s:service(3) q:sql | u>b>s>q'),shop,down)
assert(Math.abs(r1.ok-2/3)<.02&&r3.ok>.97&&r3.ticks[5].flows.a.ok>.999,'copies survive a fall')
assert.equal(r1.ticks[25].flows.a.ok,1,'and the system comes back')
const pile={flows:[{id:'a',rps:20,cpu:1,needs:['job x']}],jobs:{x:{cpu:100}},seconds:50},q=simulate(draw('u:client s:service m:queue w:worker | u>s>m>w'),pile);assert(Math.abs(q.left-50*(20-9.5))<20,'a queue grows by arrivals minus work done: '+q.left)
const trace=simulate(one,shop).ticks[9].flows.a.trace;assert(trace.s>8&&trace.q>=4)
// ---- the dealer, against numbers that can be counted by hand
{const cols={k:{name:'K|K',many:400}},s={rps:100,rows:400,cols,how:Object.keys(E.hows),by:['k'],doors:[1,4],gb:40,bear:30},loads=how=>E.deal(s,{how,by:'k',doors:4}).doors.map(d=>d.load)
assert.deepEqual(loads('turns'),[25,25,25,25],'turns are equal');for(const how of Object.keys(E.hows))assert(Math.abs(loads(how).reduce((a,b)=>a+b)-100)<1e-6&&Math.abs(E.deal(s,{how,by:'k',doors:4}).doors.reduce((a,d)=>a+d.gb,0)-40)<1e-6,how+' loses nothing')
const move=(how,x)=>E.deal({...s,rows:8000,cols:{k:{name:'K|K',many:4000}},...x},{how,by:'k',doors:4}).move;assert(Math.abs(move('hash')-80)<4,'mod n moves four of five');assert(Math.abs(move('ring')-20)<6,'the ring moves one of five');assert(move('table')<21&&move('range')<21)
const hot={...s,cols:{k:{name:'K|K',list:[['A|A',60],['B|B',20],['C|C',20]]}},rows:3000};assert(Math.max(...E.deal(hot,{how:'table',by:'k',doors:4}).doors.map(d=>d.load))>55,'a hot key cannot be shared');assert(Math.max(...E.deal({...hot,salt:[1,8]},{how:'table',by:'k',doors:4,salt:8}).doors.map(d=>d.load))<30,'a cut key can')
assert.deepEqual(E.deal({...s,power:[3,1],doors:[2]},{how:'weigh',doors:2}).doors.map(d=>d.load),[75,25]);for(const bad of [null,5,{how:'<b>',by:'__proto__',doors:1e9,salt:-1}])assert.equal(E.tidy(s,bad).doors,1)}
// ---- the drill, against numbers that can be counted by hand
{const p={what:'plan',gb:100,speed:5,server:100,wake:30,picks:{},goals:{coins:1e9}},run=(ev,c)=>D.verdict({...p,fixed:c,events:[ev]},{}).rows[0]
let r=run({kind:'disk'},{});assert.deepEqual([r.lost,r.out],[1440,50]);r=run({kind:'disk'},{log:5});assert.deepEqual([r.lost,r.out],[5,122]);assert.equal(run({kind:'disk'},{tried:0}).out,90);assert.equal(run({kind:'house'},{}).lost,Infinity);assert.equal(run({kind:'house'},{where:'near'}).lost,1440);assert.equal(run({kind:'region'},{where:'near',mirror:'sync'}).out,Infinity)
assert.deepEqual(['async','sync'].map(m=>run({kind:'disk'},{mirror:m,auto:1})).map(r=>[r.lost,r.out]),[[.1,1],[0,1]]);r=run({kind:'slip',found:60},{mirror:'sync',log:5});assert.deepEqual([r.by,r.lost],['copy',60],'a spare repeats the mistake');assert.equal(run({kind:'slip',found:9e4},{}).by,'none','no copy is old enough');assert.equal(run({kind:'thief',found:60},{}).by,'none');assert.equal(run({kind:'thief',found:60},{seal:1}).by,'copy')
const t=(c,x)=>D.verdict({what:'storm',rps:80,cap:100,for:20,picks:{},fixed:c,goals:{},...x},{});r=t({tries:0});assert.equal(r.lost,1600);assert.equal(r.peak,80);assert.equal(t({tries:3}).peak,320,'four times the load');assert.equal(t({tries:3}).heal,Infinity,'the storm feeds itself');assert.equal(t({tries:3,budget:10}).heal,0)
for(const wait of ['now','same','double','spread'])for(const shed of [0,1]){const r=t({wait,shed,tries:10},{seconds:200});assert(Math.abs(r.rows.reduce((n,x)=>n+x.ok,0)+r.lost-r.fresh)<1e-6,wait+': every request is served or gives up')}
const v=(n,w,rr,x)=>D.verdict({what:'vote',fall:1,picks:{},fixed:{n,w,r:rr},goals:{},...x},{}).facts;assert.deepEqual(v(3,2,2),{write:true,read:true,fresh:true,safe:true,one:true});assert.deepEqual(v(3,1,1),{write:true,read:true,fresh:false,safe:false,one:false});assert(!v(3,3,1).write);assert(!v(5,3,3,{fall:3}).write&&v(5,3,3,{fall:2}).write);assert(!D.verdict({what:'vote',house:true,picks:{},fixed:{n:3,homes:2},goals:{}},{}).facts.write)
for(const list of Object.values(D.rules))for(const t of list)both(t,'rules');for(const bad of [null,5,{wait:'<b>',tries:1e9}])assert.deepEqual(D.tidy({what:'storm',picks:{wait:['same','now'],tries:[0,3]}},bad),{wait:'same',tries:0,budget:0,cut:0,shed:0})}
// ---- the seal, against answers that can be worked out by hand
{const people=[['A|A',{role:'x',team:'n'}],['B|B',{role:'y',team:'s'}]],things=[['T|T',{kind:'t',team:'n',owner:0}],['U|U',{kind:'u',team:'s',owner:1,guest:[0]}]],may=(cards,i,act,j)=>S.may({who:people,things,cards},cards.map((_,k)=>k),i,act,j)
assert(!may([],0,'r',0),'without a card everything is closed');const all=['a|a','allow','','rw',''];assert(may([all],1,'w',0));assert(!may([all,['b|b','deny','role=y','w','']],1,'w',0),'a no always wins');assert(may([all,['b|b','deny','role=y','w','']],1,'r',0));assert(!may([['b|b','deny','role=y','w',''],all],1,'w',0),'the order of the cards does not matter')
const own=['a|a','allow','','r','owner=me'],guest=['a|a','allow','','r','guest=me'],team=['a|a','allow','role=x','r','team=mine&kind=t'];assert.deepEqual([may([own],0,'r',0),may([own],0,'r',1),may([guest],0,'r',1),may([guest],1,'r',1),may([team],0,'r',0),may([team],0,'r',1),may([team],1,'r',1)],[true,false,true,false,true,false,false])
assert(!S.may({who:[['A|A',{}]],things:[['T|T',{}]],cards:[['a|a','allow','','r','team=mine']]},[0],0,'r',0),'two missing facts are not the same fact')
const t=(ev,c)=>S.verdict({what:'ticket',users:6000,rps:300,risky:2,picks:{},fixed:{life:10,renew:1,...c},events:[ev],goals:{}},{}),open=(ev,c)=>t(ev,c).rows[0].open
assert.equal(open({kind:'leave'},{list:'never'}),1450);assert.equal(open({kind:'leave'},{list:'renew'}),10);assert.equal(open({kind:'leave'},{list:'always'}),0);assert.equal(open({kind:'log'},{list:'never'}),10);assert.equal(open({kind:'steal',found:300},{list:'renew'}),310);assert.equal(open({kind:'steal',found:300},{spin:1}),20);assert.equal(open({kind:'steal',found:300},{tied:1}),0);assert.equal(open({kind:'deed',found:300},{step:1}),0);assert.equal(open({kind:'steal',found:9e5},{list:'always'}),1450,'nothing lives longer than its renewal')
assert.equal(t({kind:'log'},{}).looks,10,'6,000 people every ten minutes');assert.equal(t({kind:'log'},{list:'always'}).looks,310);assert.equal(t({kind:'log'},{step:1,renew:10}).asks,5)
assert.equal(S.found(1000),5);assert.equal(S.found(1e9),45);assert.equal(S.found(1e6,1),0,'the common ones are refused');for(let n=0,b=-1;n<20;n+=.5){const x=S.found(10**n);assert(x>=b&&x<=100);b=x}
const l=(ev,c,x)=>S.verdict({what:'lock',people:1000,rps:20,picks:{},fixed:{grind:100,...c},events:[ev],goals:{},...x},{}),book={kind:'book',days:1};assert.equal(l(book,{salt:0}).rows[0].guesses,864e6,'a day at 10,000 a second');assert.equal(l(book,{salt:1}).rows[0].guesses,864e3);assert.equal(l(book,{grind:0}).rows[0].found,100);assert.equal(l({kind:'door',days:2,machines:1},{tries:10}).rows[0].guesses,480);assert.equal(l({kind:'reuse',reuse:3},{}).rows[0].got,3);assert.equal(l({kind:'reuse',reuse:3},{second:1}).rows[0].got,0);assert.equal(l(book,{}).cores,2,'20 logins of 100 ms')
const w=on=>S.verdict({what:'walls',rooms:['A|A','B|B','C|C'],doors:[[0,1],[1,2],[2,0]],roads:[[0,2]],thieves:[[1,[0]]]},{on});assert.deepEqual([w([0,1]).pass,w([0]).pass,w([0,1,2]).pass],[true,false,false],'a road crosses rooms, and so does a thief')
for(const list of Object.values(S.rules))for(const x of list)both(x,'rules');for(const bad of [null,5,{on:'x'},{on:[9,-1,'0',null]},{life:'<b>'}]){assert.deepEqual(S.tidy({what:'walls',doors:[[0,1]],keep:[0]},bad),{on:[0]});assert.equal(S.tidy({what:'ticket',picks:{life:[5,60]}},bad).life,5)}}
// ---- the yard, against numbers that can be worked out by hand
{const run=(s,c)=>Y.verdict({picks:{},goals:{},...s,fixed:c},{}),got=(s,c)=>run(s,c).got
const box={what:'image',libs:[200,120],code:[10,20],tools:500,every:20,net:50};assert.deepEqual(got(box,{base:'slim',order:'libs',stages:2}),{size:330,build:26,moved:20,leak:0,mixed:0,pull:6.6});assert.deepEqual(got(box,{base:'full',order:'code',stages:1,key:'erase',tag:'latest'}),{size:1610,build:140,moved:210,leak:1,mixed:1,pull:32.2},'an erased key still travels')
const sea={what:'ship',copies:10,per:20,rps:180,boot:30,bad:{share:.3,seen:5}},go=(c,x)=>got({...sea,...x},c)
assert.deepEqual(go({how:'stop'}),{lost:5400,time:.5,extra:0,harm:66420});assert.deepEqual([go({surge:2}).lost,go({surge:2}).time],[0,2.5],'five turns of half a minute');assert.equal(go({surge:0,out:3}).lost,4800,'40 a second are missing during four turns');assert.equal(go({ready:0}).lost,5400,'without the notice nobody waits');assert.equal(go({surge:0,out:0}).time,Infinity)
assert.deepEqual(go({how:'two'}),{lost:0,time:.5,extra:10,harm:17820});assert.equal(go({how:'few',look:10,back:'auto'}).harm,972);assert.equal(go({how:'few',look:2,back:'auto'}).harm,14904,'a short look lets the fault through');assert.deepEqual([1,0].map(ready=>go({ready},{bad:{dead:1}}).harm>0),[false,true],'a version that never starts stops the change')
const yard={what:'pack',kinds:[['A|A',2,1,1],['B|B',2,1,1]]};assert.deepEqual(got(yard,{size:'small',count:2,spread:0}),{waiting:0,burst:0,gone:1,homeless:2,coins:40});assert.equal(got(yard,{size:'small',count:2,spread:1}).gone,0);assert.equal(got(yard,{size:'small',count:1}).waiting,2);assert.equal(got(yard,{size:'small',count:1,ask:.5}).burst,1,'a small label overloads')
const flat={what:'tend',per:50,minutes:60,load:[[0,100]]};assert.deepEqual(got(flat,{aim:100}),{refused:0,hours:2,cuts:0});assert.equal(got(flat,{aim:50}).hours,4);const jump={what:'tend',per:50,minutes:10,load:[[0,100],[5,200]]};assert.equal(got(jump,{aim:100,boot:1}).refused,+(100*60/(150*600)*100).toFixed(2),'one minute without the new copies');assert(got(jump,{aim:100,max:3}).refused>got(jump,{aim:100,max:4}).refused)
const ring=(e,c)=>run({what:'alarm',events:[{name:'a|a',real:1,...e}]},c).rows[0];assert.equal(ring({fail:10,for:60},{at:1,win:60}).when,6);assert.equal(ring({fail:10,for:5},{at:1,win:60}).when,Infinity,'it ends before');assert.equal(ring({fail:.8,for:300},{at:1,win:1}).when,Infinity);assert.equal(ring({fail:.8,for:300},{at:1,win:1,slow:1}).when,225);assert.equal(ring({fail:0,for:9,busy:1},{on:'cause'}).when,1);assert.equal(ring({fail:50,for:9},{on:'cause'}).when,Infinity)
for(const list of Object.values(Y.rules))for(const x of list)both(x,'rules');for(const bad of [null,5,{how:'<b>',surge:1e9}])assert.deepEqual(Y.tidy({what:'ship',picks:{how:['stop','two']}},bad),{how:'stop',surge:1,out:0,ready:1,first:5,look:10,back:'hand'})}
// ---- the city, against numbers that can be worked out by hand
{const got=(s,c)=>Z.verdict({picks:{},goals:{},...s,fixed:c},{}).got,near=(a,b,m)=>assert(Math.abs(a-b)<=Math.abs(b)*.01+1e-9,m+': '+a+' and not '+b)
const page={what:'tail',base:5,work:300,hic:200,p:.01,busy:0},one=got(page,{parts:100,other:0});near(one.pages,63.4,'1 − 0.99^100');assert.deepEqual([one.usual,one.worst],[208,208]);assert.equal(got(page,{parts:1}).worst,305,'one slow page in a hundred leaves 99 quick ones');assert.equal(got({...page,p:.005},{parts:100,twin:30}).worst,38);assert.equal(got({...page,p:.005},{parts:100,twin:30,other:0}).worst,208,'the same machine keeps its hiccup');assert.equal(got(page,{twin:'all'}).more,100);assert.equal(got({...page,busy:.6},{twin:'all'}).pages,100,'twice 60% does not fit');assert.deepEqual([got(page,{until:50}).miss,got(page,{until:50}).worst,got(page,{until:7}).miss],[1,50,100])
const note=(acts,c,x)=>got({what:'stamp',who:['A','B'],acts,...x},c),chain=[{who:0,at:0},{who:1,at:2,saw:[0]}],apart=[{who:0,at:0},{who:0,at:5,saw:[0]},{who:1,at:6,saw:[0],kill:0}]
assert.deepEqual([note(chain,{label:'wall'}).lost,note(chain,{label:'wall'},{off:{1:-5}}).back,note(chain,{label:'wall',tune:1},{off:{1:-5}}).lost,note(chain,{label:'count'},{off:{1:-5}}).lost],[0,1,0,0],'a slow clock loses, a counter does not')
assert.deepEqual(['wall','count'].map(label=>note(apart,{label}).lost),[1,1],'one number always throws one side away');assert.deepEqual(['last','ask','sum','tomb'].map(join=>{const g=note(apart,{label:'each',join},{text:1});return [g.lost,g.ask,g.ghost,g.mix]}),[[1,0,0,0],[0,1,0,0],[0,0,1,1],[0,0,0,1]]);assert.deepEqual(Z.verdict({what:'stamp',who:['A','B'],acts:apart,picks:{},goals:{},fixed:{label:'each'}},{}).marks,['[1, 0]','[2, 0]','[1, 1]'])
const talk=(c,x)=>got({what:'rumor',n:1000,loss:0,...x},{each:1,tell:3,doubt:5,ask:0,...c});assert.equal(talk({net:'all'}).busy,1998);assert.deepEqual([talk({net:'one'}).busy,talk({net:'one'}).alone,talk({net:'one'}).know],[2000,1,6]);near(talk({}).know,11.58,'1.58 + 5 + 5 rounds of four');assert.equal(talk({}).busy,talk({},{n:1e6}).busy,'the size does not tire anybody');near(talk({doubt:0,net:'one'},{n:10,loss:.1}).wrong,86400,'one in ten of 864,000 a day');near(talk({doubt:0,net:'one',ask:3},{n:10,loss:.1}).wrong,86.4,'four attempts');assert.deepEqual([4,5,6].map(doubt=>talk({doubt},{pause:[5,20]}).wrong),[20,0,0],'a breath longer than the doubt')
const flow=(c,x)=>got({what:'river',rate:1000,late:[[.8,0],[.2,5]],twice:.02,...x},{win:10,hold:0,late:'drop',once:0,by:'own',...c});assert.equal(flow({by:'come'}).astray,10,'half of the late fifth crosses the hour');assert.deepEqual([flow({}).gone,flow({hold:5}).gone,flow({late:'fix'}).gone,flow({late:'fix'}).again,flow({late:'fix',hold:5}).again],[10,0,0,1,0]);assert.deepEqual([flow({}).twice,flow({once:1}).twice,flow({}).notes,flow({once:1,hold:5}).notes,flow({late:'fix'}).notes,flow({hold:5}).wait],[2,0,10,30,15,15])
const keep=(c,x)=>got({what:'shelf',gb:1000,rate:1,row:128,keys:800,...x},{kind:'level',grow:10,bits:0,mem:1,...c});assert.deepEqual([keep({kind:'page'}).push,keep({}).push,keep({kind:'tier'}).push],[128,30,3]);assert.deepEqual([keep({kind:'page'}).walk,keep({}).walk,keep({kind:'tier'}).walk],[1,3,30]);assert.equal(keep({}).none,3);near(keep({bits:10}).none,.0246,'three files, 0.8% each');assert.equal(keep({bits:10}).ram,2);assert.equal(keep({grow:4,mem:16}).push,12)
for(const list of Object.values(Z.rules))for(const x of list)both(x,'rules');for(const bad of [null,5,{by:'<b>',win:1e9}])assert.deepEqual(Z.tidy({what:'river',picks:{win:[1,5]}},bad),{by:'own',win:1,hold:0,late:'drop',once:1})}
// ---- a fallen index does not answer, and the second copy of a cache keeps its part
{const load={flows:[{id:'find',name:'a|a',rps:20,cpu:5,needs:['find toys']}],data:{toys:{gb:1}},events:[{at:5,for:20,on:'search',kind:'down',exact:true}],seconds:30},ok=n=>simulate(draw('u:client s:service i:search('+n+') | u>s>i'),load).ok;assert(ok(1)<.4&&ok(2)>.99)}
// ---- hostile or old designs
for(const bad of [null,1,'x',[],{},{nodes:1},{nodes:[null,{id:'a b',type:'sql'},{id:'x',type:'constructor'},{id:'x',type:'__proto__'},{id:'ok',type:'service',props:{copies:1e9,size:'<b>',timeout:'9e99'},x:1e9,y:-5,name:'<img src=x onerror=1>'}],links:[['ok','ok'],['ok','no'],5,null]}]){const d=P.clean(bad);assert(d.nodes.every(a=>P.parts[a.type]&&/^\w+$/.test(a.id)));assert.equal(d.links.length,0);simulate(d,shop)}
{const a=P.clean({nodes:[{id:'s',type:'service',props:{copies:1e9,size:'<b>'}}]}).nodes[0];assert.equal(a.props.copies,40);assert.equal(a.props.size,'S')}
// ---- the levels
function scene(c,at){
 for(const t of [c.says,...Object.values(c.show),...c.who,...Object.values(c.guards||{}).map(g=>g[0]),...c.run.flat().map(p=>p[2])])both(t,at)
 for(const k of Object.keys(c.show))assert(k in c.vars,at);const used=c.run.flat().flatMap(p=>p[0].split(/[ ,]+/)).filter(Boolean).map(w=>w.replace('!',''));for(const k of used)assert(k in (c.guards||{}),at+' '+k)
 assert.equal(c.run.length,c.who.length,at)
}
// The engine of crossed steps, against numbers that can be counted by hand.
{const c={vars:{n:0},show:{n:'a|b'},who:['A|A','B|B'],rule:'n == 2',run:[0,1].map(()=>[['','r n a','a|b'],['','w n a+1','a|b']])},r=X.every(c);assert.deepEqual([r.total,r.good,r.bad,r.stuck],[6,2,4,0]);assert.equal(X.play(c,[],r.way).result,'bad');assert.equal(X.play(c,[],[0,0,1,1]).result,'good');assert.equal(X.play(c,[],[7,'x']).log.length,0,'impossible moves do nothing')
 for(const s of X.scenes){for(const t of [s.name,s.story,s.look])both(t,'scene');scene(s,s.name);const g=Object.keys(s.guards),sets=Array.from({length:2**g.length},(_,b)=>g.filter((_,i)=>b>>i&1));assert(X.every(s).way&&sets.some(on=>!X.every(s,on).way),s.name)}}
const Yard=Y;let count=0,alt=0;const wrong=[];const signs=new Map(),titles=new Set(),stories=new Set()
for(const w of L.built){
 const list=await L.load(w);assert.equal(list.length,L.total,'world '+w);assert.deepEqual(list.map(l=>l.n),Array.from({length:100},(_,i)=>i+1))
 for(const l of list)try{
  const at=l.id;count++;for(const k of ['title','story','hint','why'])both(l[k],at+' '+k);assert(L.modes[l.mode]&&L.picture[l.place],at)
  for(const lang of [0,1]){const t=l.title.split('|')[lang]+lang,s=l.story.split('|')[lang];assert(!titles.has(t)&&!stories.has(s),at+' repeats words');titles.add(t);stories.add(s)}
  const rel=M.related(l);assert(rel.src.length&&rel.src.every(k=>M.sources[k]),at)
  // What makes two levels different is the problem, not the names in it.
  const sign=JSON.stringify(l.kind==='build'?[l.load.flows.map(f=>[f.rps,f.cpu,f.needs.map(s=>s.split(' ')[0]),!!f.open]),l.load.events,Object.values(l.load.data||{}),l.goals,l.start.replace(/\w+:/g,'')]:l.kind==='split'?[l.uses,l.changes.map(c=>c[1]),l.goals]:l.kind==='order'?l.cards.map(c=>c[0]):l.kind==='math'?l.ask.map(a=>a[2]):['deal','drill','seal','yard','city'].includes(l.kind)?l.scene:l.kind==='race'?[l.scene.task,l.scene.run.map(p=>p.map(c=>c.slice(0,2))),l.scene.rule]:l.cards.map(c=>c[0]));assert(!signs.has(sign),at+' is the same problem as '+signs.get(sign));signs.set(sign,at)
  if(l.kind==='build'){
   for(const f of l.load.flows){both(f.name,at);for(const s of f.needs){const n=need(s);if(n.verb==='job')assert(l.load.jobs[n.what],at);else if(n.verb==='call')assert(l.load.vendors[n.what],at);else if(n.verb!=='login')assert(l.load.data[n.what],at+' '+s)}}
   for(const k of [...Object.keys(l.load.data||{}),...Object.keys(l.load.jobs||{})])both(P.nouns[k],at+' '+k);for(const k of Object.keys(l.load.vendors||{}))both(P.vendorNames[k],at)
   for(const k of l.kit)assert(P.parts[k]&&!P.parts[k].fixed,at)
   for(const [what,k] of Object.entries(l.load.home||{}))assert(l.load.data[what]&&l.locked?.includes(k),at+' the home of '+what+' is fixed')
   for(const v of l.load.events||[])if(v.on&&!P.parts[v.on]&&!P.vendorNames[v.on])assert(v.on[0]==='@'?l.load.data[v.on.slice(1)]:v.on[0]==='#'?l.load.flows.some(f=>f.id===v.on.slice(1)):l.locked?.includes(v.on),at+': the player can avoid the event on '+v.on)
   for(const k of l.locked||[])assert(draw(l.start).nodes.some(a=>a.id===k)&&[l.ref,l.alt].every(d=>draw(d).nodes.some(a=>a.id===k)),at+' keeps '+k)
   const begin=C.build(l,draw(l.start)),ref=C.build(l,draw(l.ref));assert(!begin.pass,at+' starts solved');assert(ref.pass,at+' reference '+JSON.stringify(ref.items.filter(i=>!i.ok)))
   const other=C.build(l,draw(l.alt));assert(other.pass,at+' alternative '+JSON.stringify(other.items.filter(i=>!i.ok)));assert.notEqual(l.ref,l.alt);alt++
   // The reference uses only what the learner can reach: what is on the board and what the kit offers.
   for(const d of [l.ref,l.alt])for(const a of draw(d).nodes)assert(P.parts[a.type].fixed||l.kit.includes(a.type)||draw(l.start).nodes.filter(b=>b.type===a.type).length>=draw(d).nodes.filter(b=>b.type===a.type).length,at+' needs '+a.type)
   assert((ref.stars|other.stars)&2,at+' second star');if(l.most!==2){const best=room(l,{draw,build:C.build});assert(best&&C.build(l,best.design).stars&4,at+' third star')}
   if(l.find){assert(K.causes[l.find.why]&&draw(l.start).nodes.some(a=>a.id===l.find.on),at)}
   for(let i=0;i<3;i++){both(K.clue(l,i,draw(l.start),begin),at+' clue '+i);both(K.clue(l,i,draw(l.ref),ref),at+' clue '+i)}
   if(begin.gaps.length)both(K.gapText(l,begin.gaps[0]),at)
   if(l.mode==='Boss')assert(C.traitsOf(draw(l.ref)).length>=2,at+' has decisions to explain')
   // A copy of the answer with a needed road cut must not pass.
   const cut=draw(l.ref);cut.links=cut.links.filter(k=>cut.nodes.find(a=>a.id===k[0]).type!=='client');assert(!C.build(l,cut).pass,at+' passes without users')
  }
  if(l.kind==='split'){for(const c of l.cards)both(c,at);for(const c of l.changes)both(c[0],at);const ref={box:l.ref,flip:l.flip||[]};assert(C.split(l,ref).pass&&Math.max(...l.ref)<l.rooms,at+' '+JSON.stringify(C.split(l,ref).items));assert(!C.split(l,l.cards.map(()=>0)).pass&&!C.split(l,l.cards.map((_,i)=>i%l.rooms)).pass|| l.ref.every((b,i)=>b===i%l.rooms),at)
   if(l.names){assert.equal(l.names.length,l.rooms,at);l.names.forEach(b=>both(b.includes('|')?b:b+'|'+b,at))}for(const u of [...l.uses,...l.changes.map(c=>c[1])])assert(u.every(i=>l.cards[i]),at);assert.equal(new Set(l.uses.map(String)).size,l.uses.length,at+' repeats a call')
   // A contract that is asked for is really needed, and a locked card cannot be moved.
   if(l.flip?.length)assert(!C.split(l,l.ref).pass,at+' does not need its contracts');if(l.lock){const [c,r]=l.lock[0];assert(!C.split(l,{box:l.ref.map((b,i)=>i===c?(r+1)%l.rooms:b),flip:l.flip||[]}).ready,at)}
   both(K.clue(l,1,null,C.split(l,l.lock?l.ref:l.cards.map(()=>0))),at);assert(!C.split(l,[]).ready)}
  if(l.kind==='order'){
   l.who.forEach(p=>both(p.includes('|')?p:p+'|'+p,at));for(const c of l.cards){both(c[0],at);assert(l.who[c[1]]&&l.who[c[2]],at)}for(const r of l.rules){both(r[2],at);assert(r[0]<r[1]&&l.cards[r[1]],at)}
   const right=l.cards.map((_,i)=>i),start=C.mixed(l);assert(C.order(l,right).pass&&!C.order(l,start).pass&&!C.order(l,[...right].reverse()).pass&&!C.order(l,[]).ready&&!C.order(l,right.map(()=>0)).ready,at);assert.deepEqual([...start].sort((a,b)=>a-b),right);both(K.clue(l,1,null,C.order(l,start)),at)
  }
  if(l.kind==='brief'){for(const c of l.cards)both(c[0],at);l.bins.forEach(b=>both(b.includes('|')?b:b+'|'+b,at));assert(l.bins.every((_,b)=>l.cards.some(c=>c[1]===b)),at);assert(C.brief(l,l.cards.map(c=>c[1])).pass);assert(!C.brief(l,l.cards.map(()=>0)).pass)}
  if(l.kind==='ask'){for(const c of l.cards){both(c[0],at);both(c[1],at)}assert(l.cards.filter(c=>c[2]).length<=l.budget&&l.cards.length>l.budget,at);assert(C.ask(l,l.cards.map((c,i)=>c[2]?i:-1).filter(i=>i>=0)).pass);assert(!C.ask(l,l.cards.map((_,i)=>i).slice(-l.budget)).pass)}
  if(l.kind==='math'){for(const q of l.ask){both(q[0],at);both(q[4],at);const near=n=>Math.abs(n-q[2])<=Math.max(.006,Math.abs(q[2])*.005);for(const t of q[4].split('|'))assert(t.replace(/(\d) (?=\d{3})/g,'$1').match(/\d+(\.\d+)?/g).some(n=>near(+n)),at+' shows its result: '+t)}assert(C.math(l,l.ask.map(q=>String(q[2]))).pass);assert(!C.math(l,l.ask.map(q=>String(q[2]*1.5+1))).pass);assert(!C.math(l,l.ask.map(()=>'x')).ready)}
  if(l.kind==='deal'){const s=l.scene,all=E.choices(s),good=all.filter(c=>E.verdict(s,c).pass)
   for(const c of Object.values(s.cols)){both(c.name,at);for(const v of c.list||[])both(v[0].includes('|')?v[0]:v[0]+'|'+v[0],at);assert(!c.of||s.cols[c.of],at)}for(const q of s.asks||[]){both(q.name,at);for(const k of q.col.split('+'))assert(s.cols[k],at)}for(const b of s.by||[])for(const k of b.split('+'))assert(s.cols[k],at)
   assert.deepEqual(E.tidy(s,l.ref),{by:null,salt:1,...l.ref},at+' reference is one of the choices');assert(C.check(l,l.ref).pass,at+' reference '+JSON.stringify(C.check(l,l.ref).items));assert(!E.verdict(s,s.start).pass,at+' starts solved')
   assert(good.length<=Math.max(1,all.length/2),at+' too many roads '+good.length+'/'+all.length);assert.deepEqual(E.deal(s,l.ref),E.deal({...s},l.ref),at+' always the same')}
  if(l.kind==='drill'){const s=l.scene,all=D.choices(s),good=all.filter(c=>D.verdict(s,c).pass),v=C.check(l,l.ref)
   for(const k of [...Object.keys(s.picks),...Object.keys(s.fixed||{})]){both(D.picks[k][0],at);for(const x of s.picks[k]||[s.fixed[k]])both(D.words(k,x),at)}for(const g of D.goals(s))both(g,at);for(const i of v.items){const t=String(D.gotText(i));both(t.includes('|')?t:'a|a',at)}
   assert.deepEqual(D.tidy(s,l.ref),{...D.tidy(s,{}),...l.ref},at+' reference is one of the choices');assert(v.pass&&v.items.length,at+' reference '+JSON.stringify(v.items));assert(!D.verdict(s,s.start).pass,at+' starts solved')
   assert(good.length<=all.length/2,at+' too many roads '+good.length+'/'+all.length);for(const c of all)assert(D.verdict(s,c).items.every(i=>!Number.isNaN(i.got)),at)}
  if(l.kind==='seal'){const s=l.scene,all=S.choices(s),good=all.filter(c=>S.verdict(s,c).pass),v=C.check(l,l.ref)
   assert(v.pass&&v.items.length,at+' reference '+JSON.stringify(v.items));assert(!S.verdict(s,s.start).pass&&!C.check(l,null).pass,at+' starts solved');assert(good.length<=Math.max(1,all.length/2),at+' too many roads '+good.length+'/'+all.length)
   for(const g of S.goals(s))both(g,at);for(const c of all)for(const i of S.verdict(s,c).items){assert(Number.isFinite(i.got),at);const x=String(S.gotText(i));both(x.includes('|')?x:x+'a|a',at)}both(S.clue(s,l.ref,s.start),at);both(S.clue(s,l.ref,l.ref),at)
   if(s.what==='rules'){for(const x of [...s.who,...s.things,...s.cards])both(x[0].includes('|')?x[0]:x[0]+'|'+x[0],at);assert(s.want.length===s.who.length&&s.want.every(r=>r.length===s.things.length&&r.every(x=>[...x].every(a=>s.acts.includes(a)))),at);const facts=new Set([...s.who,...s.things].flatMap(x=>Object.keys(x[1])));for(const c of s.cards){assert(['allow','deny'].includes(c[1])&&[...c[3]].every(a=>s.acts.includes(a)),at);for(const q of (c[2]+'&'+c[4]).split('&').filter(Boolean)){const [k,x]=q.split('=');assert(facts.has(k)&&(['me','mine'].includes(x)||[...s.who,...s.things].some(y=>[y[1][k]].flat().map(String).includes(x))),at+' card asks for '+q)}}}
   if(s.what==='walls'){for(const x of s.rooms)both(x,at);for(const [a,b] of [...s.doors,...s.roads])assert(s.rooms[a]&&s.rooms[b]&&a!==b,at);assert.equal(new Set(s.doors.map(String)).size,s.doors.length,at+' repeats a door')}
   // Every card, door or decision of the answer is really needed.
   if(l.ref.on)for(const k of l.ref.on.filter(k=>!(s.keep||[]).includes(k)))assert(!S.verdict(s,{on:l.ref.on.filter(x=>x!==k)}).pass,at+' does not need '+k)
   else{for(const k in s.picks){assert(s.picks[k].includes(l.ref[k]),at+' '+k);for(const x of s.picks[k])both(S.words(k,x),at)}}}
  if(l.kind==='yard'||l.kind==='city'){const Y=l.kind==='city'?Z:Yard,s=l.scene,all=Y.choices(s),good=all.filter(c=>Y.verdict(s,c).pass),v=C.check(l,l.ref)
   assert(v.pass&&v.items.length===Object.keys(s.goals).length,at+' reference '+JSON.stringify(v.items));assert(!Y.verdict(s,s.start).pass&&!C.check(l,null).pass,at+' starts solved');assert(good.length<=all.length/2,at+' too many roads '+good.length+'/'+all.length)
   for(const k of [...Object.keys(s.picks),...Object.keys(s.fixed||{})]){both(Y.picks[k][0],at);for(const x of s.picks[k]||[s.fixed[k]])both(Y.words(k,x),at)}for(const k in s.picks)assert(s.picks[k].includes(l.ref[k]),at+' '+k);for(const x of [...s.kinds||[],...(s.events||[]).map(e=>[e.name]),...(s.acts||[]).map(a=>[a.what])])both(x[0],at)
   if(s.what==='river')assert(Math.abs(s.late.reduce((n,x)=>n+x[0],0)-1)<1e-9,at+' the shares add up');if(s.acts){s.acts.forEach((a,i)=>assert(s.who[a.who]&&(a.saw||[]).every(j=>j<i)&&(a.kill===undefined||a.saw.includes(a.kill)),at));const all=Z.family(s.acts);s.acts.forEach((a,i)=>assert(s.acts.every((b,j)=>j>=i||b.who!==a.who||all[i].has(j)),at+' nobody forgets what they wrote'))}
   for(const g of Y.goals(s))both(g,at);for(const c of all)for(const i of Y.verdict(s,c).items){assert(typeof i.got==='number'&&!Number.isNaN(i.got),at+' '+i.kind);assert(!/undefined|NaN/.test(Y.gotText(i)),at)}both(Y.clue(s,l.ref,s.start),at);both(Y.clue(s,l.ref,l.ref),at)}
  if(l.kind==='race'){
   const c=l.scene,g=Object.keys(c.guards||{});scene(c,at)
   if(c.task==='break'){const r=X.every(c,c.on);assert(r.good&&r.way,at+' has good and bad orders');assert(C.race(l,r.way).pass&&!C.race(l,r.way.slice(0,-1)).ready,at)}
   else{
    assert(C.race(l,l.ref).pass&&!C.race(l,[]).pass&&!C.race(l,g).pass,at+' answer');for(const k of l.ref)assert(!C.race(l,l.ref.filter(q=>q!==k)).pass,at+' needs '+k)
    // Nobody passes without the protections of the answer.
    for(let b=0;b<2**g.length;b++){const on=g.filter((_,i)=>b>>i&1);assert(!C.race(l,on).pass||l.ref.every(k=>on.includes(k)),at+' also passes with '+on)}}}
  if(l.kind!=='build')for(let i=0;i<2;i++)both(K.clue(l,i,null,null),at+' clue')
 }catch(e){wrong.push(e.message.includes(l.id)?e.message:l.id+': '+e.message)}
}
assert.deepEqual(wrong,[])
// ---- numbers as people write them
for(const [t,v] of [['1 200',1200],['1,200',1200],['1.200',1200],['0,02',.02],['0.02',.02],['86400',86400],['432 000',432000],['2.78',2.78]])assert.equal(C.read(t),v,t)
assert(Number.isNaN(C.read('abc'))&&Number.isNaN(C.read(''))&&Number.isNaN(C.read('1;2')));const third=(await L.load(1))[38];assert(C.math(third,['83.333','58,333','6']).pass,'a decimal with three digits')
// ---- progress: nothing opens without solving, and one hard level does not close the road
const one1=await L.load(1),s=R.blank();assert(R.open(s,one1[0])&&R.open(s,one1[19])&&!R.open(s,one1[20]));assert.equal(R.missing(s,1,1),16)
for(let i=0;i<16;i++)assert(R.record(s,one1[i],i%2?1:3,0,1));assert(R.open(s,one1[20])&&!R.open(s,one1[40]));assert.equal(R.next(s,one1).n,17);assert(!R.record(s,one1[0],5,0,2),'only the first time is new');assert.equal(s.levels['w1-001'].s,7);R.record(s,one1[0],0,2,3);assert.equal(s.levels['w1-001'].s,7,'a failure takes nothing away')
const full=R.blank();for(const l of one1)R.record(full,l,7,0,1);assert(one1.every(l=>R.open(full,l)));assert(R.honours(full,one1).filter(h=>h.done).length===7,'every title can be reached')
for(const bad of [null,5,[],{levels:5,album:{},guess:null},{levels:{x:{s:7},'w1-001':'a','w1-002':{s:99}},album:[null,{id:'<b>',name:{},design:{nodes:[{id:'s',type:'service'}]}}]}]){const c=R.clean(bad);assert(Array.isArray(c.album)&&c.guess.all===0);for(const k in c.levels)assert(/^w1-002$/.test(k)&&c.levels[k].s<=7);R.honours(c,one1)}
assert.deepEqual(R.numbers({read:-5,write:'x',job:1e9,gb:''}),{read:0,write:5,job:500,file:0,gb:10})
const heavy=R.clean({...full,album:Array.from({length:50},(_,i)=>({id:'a'+i,name:'n'.repeat(500),notes:'x'.repeat(9000),design:draw(one1[99].ref)}))});assert.equal(heavy.album.length,R.albumLimit);assert(JSON.stringify(heavy).length<250000,'the album fits in the account')
// ---- words and sums
for(let h=0;h<6;h++)for(const k of K.events)both(K.say(h,k),K.names[h]+' '+k);for(const t of Object.values(C.traits))for(const x of t)both(x.includes('|')?x:x+'|'+x,'trait');for(const c of Object.values(K.causes))both(c,'cause')
for(const x of [...M.steps.flat(),...M.model])both(x,'method');for(const [n,f,when,inputs,calc] of M.sums){both(n,'sum');both(f,'sum');both(when,'sum');assert(Number.isFinite(calc(...inputs.map(i=>i[1]))),n)}
for(const [n,u] of Object.values(M.sources))assert(!u||/^https:\/\//.test(u),n)
assert.equal(L.worlds.length,15);for(const w of L.worlds){both(w.name,'world');both(w.learn,'world');assert(fs.existsSync(dir+w.art),w.art)}for(const p of Object.values(L.picture))assert(fs.existsSync(dir+p))
// ---- the save key is allowed on both sides and the gate has its door
const sync=fs.readFileSync(dir+'sync.js','utf8');assert(sync.includes('|era-v1|'));assert(fs.readFileSync(dir+'detective.js','utf8').includes("#era"));{const app=fs.readFileSync(dir+'app.js','utf8');for(const [a,b] of [['architecture','era'],['founding','era-founders'],['workflow','era-flow'],['messages','era-messages']])assert(app.includes("'#"+a+"':'#"+b+"'"),a);assert(!/go\(5\)|page===5/.test(['app.js','archive.js','realm.js','roadmap.js','terminal.js'].map(f=>fs.readFileSync(dir+f,'utf8')).join('')),'architecture has no page of its own')}
assert.deepEqual(L.outline().map(l=>l.id+l.n+l.world+l.band+l.mode),(await Promise.all(L.built.map(L.load))).flat().map(l=>l.id+l.n+l.world+l.band+l.mode),'the plan of the worlds is up to date')
// every level page draws, in both languages, on a page that answers anything
{const any=new Proxy(function(){},{get:(_,k)=>k===Symbol.iterator?function*(){}:k===Symbol.toPrimitive?()=>0:any,set:()=>true,apply:()=>any,construct:()=>any}),keep={}
 for(const k of ['document','location','history','scrollTo','requestAnimationFrame','cancelAnimationFrame','matchMedia','ResizeObserver','localStorage','addEventListener','removeEventListener']){keep[k]=Object.getOwnPropertyDescriptor(globalThis,k);Object.defineProperty(globalThis,k,{value:any,configurable:true,writable:true})}
 const icons=fs.readFileSync(dir+'icons.js','utf8');globalThis.icon=require('node:vm').runInThisContext('(()=>{'+icons+';return icon})()')
 const page=await load('era.js'),list=[];for(const w of L.built)list.push(...await L.load(w))
 const done={v:1,levels:Object.fromEntries(list.map(l=>[l.id,{s:1,t:1,h:0}])),guess:{good:0,all:0},album:[]}
 for(const es of [0,1])for(const l of list){let html='';globalThis.location={hash:'#era-'+l.id,pathname:'/',search:''}
  const root={set innerHTML(v){html=v},querySelector:()=>any,querySelectorAll:()=>[]}
  await page.show({root,hero:0,T:(a,b)=>es?b:a,tr:t=>String(t).split('|')[es]??String(t),esc:String,load:()=>structuredClone(done),save:()=>true})
  assert.ok(html.includes(l.title.split('|')[es]),l.id+' does not draw');assert.ok(!/undefined|NaN|\[object/.test(html),l.id+' draws a missing value')}
 for(const k in keep)keep[k]?Object.defineProperty(globalThis,k,keep[k]):delete globalThis[k]}
console.log(count+' levels in '+L.built.length+' of 15 worlds: references, '+alt+' alternatives, starts, stars, clues, words and progress ok')
})().catch(e=>{console.error(e);process.exitCode=1})
