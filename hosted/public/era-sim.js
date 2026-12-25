// The traffic simulator. It is a calculation, not a real system: the same design and workload always give the same numbers.
// The model, tick by tick (one tick is one second):
//  1. Requests of each flow enter at the users and follow the links. Every component adds its load.
//  2. Load ÷ capacity is the utilisation u. Above 98% the rest is refused.
//  3. Waiting time uses Sakasegawa's approximation for c servers: W = S · u^(√(2(c+1))−1) / (c·(1−u)).
//  4. A service also holds each request while it waits for others. Little's law, L = rate × time, says how many. Each copy holds 200.
//     A company outside that gets more calls than it can take answers only (capacity ÷ calls)² of them, because it wastes work on calls that were already abandoned.
//  5. Jobs in a queue wait: backlog grows by arrivals − finished.
//  6. Each way through the system is a fixed time plus an exponential wait. Percentiles come from that mixture.
//  7. A piece in a region adds the distance to every call that leaves it. Nobody can shorten that time with more servers.
//  8. A partition key decides how much falls on the busiest partition. A read that does not use the key asks all of them.
//  9. Containers run only where a node of their region has free cores. Repairs are shorter when somebody can see what happened.
import {clean,cores,cost,global,isUser,kind,trip} from './era-parts.js'
// The model speaks of kinds: Kafka behaves like an event log, a phone like a user. brand keeps the real name.
const cast=design=>({...design,nodes:design.nodes.map(a=>({...a,brand:a.type,type:kind(a.type)}))})
const coresOf=a=>a.props.cpu||cores[a.props.size]
const twinOf=a=>a.at&&a.props.twin&&a.props.twin!=='none'&&a.props.twin!==a.at?a.props.twin:''
// The part of the work that falls on the busiest of n partitions.
export const busiest=(key,n,write=true)=>n<2?1:key==='owner'?.03+.97/n:key==='place'?Math.max(.4,1/n):key==='day'?(write?1:.8+.2/n):1/n
const hosted=(a,design)=>a.brand!=='pod'||design.nodes.some(b=>b.type==='cluster'&&b.at===a.at)
export const hold=200,most=.98
const sqlOps={S:400,M:1200,L:3500,XL:9000},kvOps={S:1500,M:5000,L:14000},findOps={S:150,M:500,L:1500}
const wait=(ms,u,c)=>u<=0?0:ms*Math.pow(Math.min(u,most),Math.sqrt(2*(c+1))-1)/(c*(1-Math.min(u,most)))
// need: 'r books 2' reads, 'w loans' writes, 'f covers' reads a file, 'u covers' saves a file, 'find books' searches words, 'join sales' needs relations, 'job resize' work that can wait, 'call bank' another company, 'say sale' news that starts the tasks in load.topics.sale, 'login'. A ? after the verb means the answer is useful without it.
export const need=s=>{const [verb,what='',times='1']=s.split(' ');return {verb:verb.replace('?',''),soft:verb.endsWith('?'),what,times:+times,text:s}}
const fits={r:['nosql','sql'],w:['nosql','sql'],join:['sql'],find:['search','sql'],f:['storage','sql'],u:['storage','sql'],job:['queue','stream'],call:['vendor'],login:['auth'],say:['bus','queue','stream']}
const door=t=>['dns','cdn','balancer','gateway','limiter','breaker'].includes(t)
export const percentile=(ways,p)=>{
 const all=ways.reduce((s,w)=>s+w.p,0);if(!all)return 0
 let lo=0,hi=Math.max(...ways.map(w=>w.fix+w.vary*12))+1
 for(let i=0;i<34;i++){const t=(lo+hi)/2;let f=0;for(const w of ways)if(t>=w.fix)f+=w.p*(w.vary>.01?1-Math.exp(-(t-w.fix)/w.vary):1);if(f/all<p)lo=t;else hi=t}
 return hi
}
const mean=ways=>{const all=ways.reduce((s,w)=>s+w.p,0);return all?ways.reduce((s,w)=>s+w.p*(w.fix+w.vary),0)/all:0}
const small=ways=>{if(ways.length<9)return ways;ways.sort((a,b)=>b.p-a.p);const rest=ways.slice(7),p=rest.reduce((s,w)=>s+w.p,0)||1e-12;return [...ways.slice(0,7),{p,fix:rest.reduce((s,w)=>s+w.p*w.fix,0)/p,vary:rest.reduce((s,w)=>s+w.p*w.vary,0)/p,ok:rest.reduce((s,w)=>s+w.p*w.ok,0)/p}]}
const then=(a,b)=>small(a.flatMap(x=>b.map(y=>({p:x.p*y.p,fix:x.fix+y.fix,vary:x.vary+y.vary,ok:x.ok*y.ok}))))
const step=(fix,vary=0,ok=1)=>[{p:1,fix,vary,ok}],okOf=w=>w.reduce((s,x)=>s+x.p*x.ok,0)
const either=list=>small(list.flatMap(([share,w])=>w.map(x=>({...x,p:x.p*share}))))

// Which connected component keeps a set of data: the most suitable kind first, then the first one placed.
function plan(design,load){
 const by=Object.fromEntries(design.nodes.map(a=>[a.id,a])),out=Object.fromEntries(design.nodes.map(a=>[a.id,[]]))
 for(const [a,b] of design.links)out[a].push(by[b])
 const memo=new Map()
 // A level may say in which store some data lives (load.home: {people:'p'}). Then no other store can answer for it, except a search index.
 const lives=(a,what)=>!load.home?.[what]||load.home[what]===a.id||!['sql','nosql','storage'].includes(a.type)
 // Can this component, alone or with what it calls, give what is needed?
 function gives(a,s,seen=''){
  const k=a.id+'|'+s;if(memo.has(k))return memo.get(k);if(seen.includes(','+a.id+','))return false
  const {verb,what}=need(s),path=(seen||',')+a.id+',';let r=false
  if(a.type==='bus')r=['job','say'].includes(verb)&&out[a.id].length>0
  else if(fits[verb]?.includes(a.type))r=(verb!=='call'||a.vendor===what)&&lives(a,what)
  else if(a.type==='cache')r=['r','find','f','join'].includes(verb)&&out[a.id].some(b=>gives(b,s,path))
  else if(door(a.type)||a.type==='service'||a.type==='worker')r=(!a.runs||door(a.type)||!load.jobs?.[what]||a.runs.includes(what)||true)&&(verb==='login'&&a.type==='gateway'&&a.props.login||verb==='job'&&(a.type==='service'||a.type==='worker')||out[a.id].some(b=>gives(b,s,path)))
  if(!seen)memo.set(k,r);return r
 }
 return {by,out,gives,lives,home:a=>hosted(a,design)}
}
const runs=(a,f)=>!a.runs||a.runs.includes(f.id)
// Can a request of this flow be answered from here? Files that anybody may see need no service.
const known=(a,f)=>a.type==='gateway'&&a.props.login&&f.needs.includes('login')?{...f,needs:f.needs.filter(s=>s!=='login')}:f
function serves(P,a,f){
 if(a.type==='service')return P.home(a)&&runs(a,f)&&f.needs.every(s=>need(s).soft||P.gives(a,s))
 if(a.type==='storage')return f.open&&f.needs.every(s=>['f','u'].includes(need(s).verb))
 if(door(a.type))return P.out[a.id].some(b=>serves(P,b,known(a,f)))
 return false
}
export const gaps=(input,load)=>{
 const design=cast(clean(input)),P=plan(design,load),users=design.nodes.filter(a=>a.type==='client'),list=[]
 for(const f of load.flows){const from=users.find(u=>u.id===f.from)||users[0],all=load.crowd&&!f.from?users:[from];const cut=all.find(u=>!u||!P.out[u.id].some(b=>serves(P,b,f)));if(!from||cut){
  const services=design.nodes.filter(a=>a.type==='service'&&runs(a,f)),missing=f.needs.filter(s=>!need(s).soft&&!services.some(a=>P.gives(a,s)))
  list.push({flow:f.id,missing,road:!missing.length,...(all.length>1&&cut?{who:cut.id,kind:cut.brand}:{}),...(services.some(a=>!P.home(a))?{homeless:true}:{})})}}
 // In a workload with regions, every piece lives somewhere.
 if(load.places==='must'){const lost=design.nodes.find(a=>!a.at&&!global.includes(a.brand));if(lost)list.push({flow:'',unplaced:lost.id,missing:[],road:false})}
 for(const k in load.timed||{})if(!design.nodes.some(a=>a.type==='scheduler'&&P.out[a.id].some(b=>b.type!=='bus'||P.out[b.id].length)))list.push({flow:'',timed:k,missing:[],road:false})
 return list
}

export function simulate(input,load,{events=load.events||[],seconds=load.seconds||60,scale=1,skip=null}={}){
 const raw=clean(input),design=cast(raw);if(skip)design.nodes=design.nodes.filter(a=>a.id!==skip),design.links=design.links.filter(l=>!l.includes(skip)),raw.nodes=raw.nodes.filter(a=>a.id!==skip),raw.links=design.links
 const P=plan(design,load),{by,out,gives,lives}=P,users=design.nodes.filter(a=>a.type==='client'),has=t=>design.nodes.find(a=>a.type===t),watch=!!has('monitor'),scribe=has('logs'),tracer=has('tracer'),yards=design.nodes.filter(a=>a.type==='cluster'),pods=design.nodes.filter(a=>a.brand==='pod')
 // Repairs: twice as long if nobody watches, and shorter when alerts, logs and traces help.
 const fix=(watch?1:2)*(watch&&has('alerts')?.8:1)*(scribe?.85:1)*(tracer?1-.15*Math.min(1,tracer.props.share/10):1),toll=1+(scribe?scribe.props.share*.0003:0)+(tracer?tracer.props.share*.001:0)
 const S={};for(const a of design.nodes)S[a.id]={backlog:0,cold:0,copies:a.props.copies||1,hot:0,seen:0,sum:0,up:1,gb:0,done:0,lost:0,held:0,miss:0,twice:0,mixed:0,aside:0}
 const data=load.data||{},parents=Object.fromEntries(design.nodes.map(a=>[a.id,design.links.filter(l=>l[1]===a.id).map(l=>by[l[0]])]))
 const balanced=a=>parents[a.id].some(b=>['balancer','gateway','dns','queue','stream','bus','scheduler'].includes(b.type))||a.brand==='pod'||a.type==='scheduler'||!parents[a.id].length
 // A store keeps the data that is asked of it, and the data nobody asks for. It does not keep what lives in the store of another team.
 const kept={},keeps=(id,d)=>kept[id]?.has(d)||!Object.values(kept).some(x=>x.has(d))
 const fills=a=>!owner(a)?0:Object.entries(data).filter(([d,v])=>(load.home?.[d]?load.home[d]===a.id:keeps(a.id,d))&&!(v.files&&design.nodes.some(b=>b.type==='storage'))).reduce((s,[,v])=>s+(v.gb||0),0)
 const isFull=a=>!!a.props.disk&&['sql','nosql'].includes(a.type)&&fills(a)>a.props.disk*(a.props.shards||1)*.9
 function owner(a){return parents[a.id].length>0&&(a.type==='nosql'||!parents[a.id].some(p=>out[p.id].some(b=>b.type==='nosql')))}
 const ticks=[],log=[],say=(t,k,id,x)=>log.push({t,k,id,x}),total={},spans={};let stale=0,lost=0,broke=0
 // An event names a piece, a kind of piece, a company, '@ships' (the store that keeps the ships) or '#buy' (the services that attend that request).
 const hits=e=>design.nodes.filter(a=>e.kind==='region'?a.at===e.on&&a.type!=='client':a.id===e.on||a.type===e.on||a.brand===e.on||a.vendor===e.on||kept[a.id]?.has(e.on))
 let state={}
 // Processor, memory and disk of a piece, from 0 to 1. A part that does not apply stays empty.
 const sum=o=>Object.values(o||{}).reduce((a,b)=>a+b,0),part=v=>v===undefined?undefined:+Math.min(9,v).toFixed(3)
 function meters(a,x,s){
  const c=Math.max(1,x.live||1),k=a.type
  return (k==='service'||k==='worker'?[x.cpu,x.mem]:k==='sql'||k==='nosql'?[x.raw,Math.min(1,sum(x.hot)/({S:4,M:16,L:64,XL:256}[a.props.size]*(a.props.shards||1))),fills(a)/(a.props.disk*(a.props.shards||1))]:k==='cache'?[x.raw,Math.min(1,sum(x.hot)/(a.props.gb*c))]:a.brand==='proxy'?[x.raw,a.props.ttl?Math.min(1,sum(x.hot)/(10*c)):undefined]:k==='queue'||k==='stream'?[a.brand===k?undefined:x.raw,a.brand==='nats'&&!a.props.keep||a.brand==='rabbit'&&!a.props.durable?s.backlog/(a.props.keep===false?100:a.props.limit):undefined,a.brand==='nats'&&!a.props.keep||a.brand==='rabbit'&&!a.props.durable?undefined:s.backlog/a.props.limit]:['search','gateway','balancer','auth','cluster'].includes(k)?[x.raw]:[]).map(part)
 }
 for(let t=0;t<seconds;t++){
  let push=scale;const down={},slow={}
  for(const e of events){
   const repair=e.for??30,long=e.kind==='down'&&!e.exact?Math.max(1,Math.round(repair*fix)):repair,on=t>=e.at&&t<e.at+long
   if(e.kind==='traffic'){if(on)push*=e.x;if(t===e.at)say(t,'traffic','',e.x);if(t===e.at+long)say(t,'calm','');continue}
   if(e.kind==='region'){if(t===e.at)say(t,'dark',e.on);if(t===e.at+long)say(t,'light',e.on);if(on)for(const a of hits(e))down[a.id]={one:false,since:t-e.at,region:true};continue}
   for(const a of hits(e)){
    // Kubernetes starts a new container by itself.
    if(e.kind==='down'&&a.brand==='pod'&&!e.hold){if(t>=e.at&&t<e.at+Math.min(long,5))down[a.id]={one:e.one!==false,since:t-e.at};if(t===e.at)say(t,'down',a.id);if(t===e.at+Math.min(long,5))say(t,'back',a.id);continue}
    if(e.kind==='down'){if(on)down[a.id]={one:e.one!==false,since:t-e.at};if(t===e.at)say(t,'down',a.id);if(t===e.at+long)say(t,'back',a.id);if(a.type==='cache'&&on)S[a.id].cold=t}
    if(e.kind==='slow'&&on)slow[a.id]=e.x;if(e.kind==='slow'&&t===e.at)say(t,'slow',a.id,e.x)
    if(e.kind==='cold'&&t===e.at){S[a.id].cold=t;S[a.id].wiped=true;say(t,'cold',a.id)}
   }
  }
  // Containers take their places on the nodes of their region: always on the emptiest one.
  const placed={},asked={}
  for(const at of new Set(yards.map(y=>y.at))){
   const list=yards.filter(y=>y.at===at).flatMap(y=>Array.from({length:Math.round(S[y.id].copies)},(_,i)=>({free:cores[y.props.size]*.9,y,i}))),want=pods.filter(p=>p.at===at)
   const sick=m=>{const d=down[m.y.id];return d&&(!d.one||m.i===0)},safe=list.some(sick)&&list.some(m=>down[m.y.id]?.since>=10&&down[m.y.id].one)?list.filter(m=>!sick(m)):list
   for(const y of yards.filter(y=>y.at===at))asked[y.id]=[0,0,0]
   for(const p of want)for(let i=0;i<Math.round(S[p.id].copies);i++){const m=safe.reduce((a,b)=>b.free>a.free+1e-9?b:a,safe[0]||{free:0});if(m.free+1e-9<p.props.cpu){if(m.y)asked[m.y.id][2]++;continue}m.free-=p.props.cpu;asked[m.y.id][0]+=p.props.cpu;if(!sick(m))placed[p.id]=(placed[p.id]||0)+1}
   for(const y of yards.filter(y=>y.at===at))asked[y.id][1]=Math.max(.01,cores[y.props.size]*.9*Math.round(S[y.id].copies))
  }
  // Working copies of each component during this second.
  const alive={},able={}
  for(const a of design.nodes){
   const d=down[a.id],s=S[a.id],shared=['service','worker','gateway','cache','search','auth','scheduler','cluster'].includes(a.type),k=shared?Math.round(s.copies):1
   let live=a.brand==='pod'?placed[a.id]||0:shared&&!balanced(a)?1:k
   if(d)live=shared&&d.one?Math.max(0,Math.min(live,k-1)):0
   alive[a.id]=live;able[a.id]=1
   // A balancer needs two seconds to notice that a copy fell.
   if(d&&live&&d.since<2)able[a.id]=1-1/k
   // Kafka, RabbitMQ and NATS go on with the servers that remain. What was only in memory is gone.
   if(d&&['queue','stream'].includes(a.type)&&a.props.copies>1&&!d.region)alive[a.id]=1
   if(d&&d.since===0&&!alive[a.id]&&(a.brand==='rabbit'&&!a.props.durable||a.brand==='nats'&&!a.props.keep)&&s.backlog){s.lost+=s.backlog;s.backlog=0}
   if(d&&d.since===0&&a.brand==='processor'&&!a.props.save){const w=(state[a.id]?.rate||0)*a.props.win/2;if(w>=1){lost+=w;say(t,'loss',a.id,Math.round(w))}}
   if(['sql','nosql'].includes(a.type)&&d){
    const rep=(d.region?0:a.props.replicas)||(twinOf(a)?1:0),take=a.type==='nosql'?rep>0:rep>0&&a.props.failover
    alive[a.id]=take&&d.since>=8?1:0;s.reads=rep>0
    if(d.since===0&&rep>0&&!a.props.sync&&a.type==='sql'&&a.props.failover){const w=(state[a.id]?.writes||0)*.5;lost+=w;if(w>=1)say(t,'loss',a.id,Math.round(w))}
    if(take&&d.since===8)say(t,'takeover',a.id)
   }else s.reads=!d
  }
  let last=state,now,flows,edges,trace,cur=null,who=null
  for(let pass=0;pass<4;pass++){
   now={};edges={};flows={};trace={}
   for(const a of design.nodes)now[a.id]={count:0,rate:0,work:0,reads:0,writes:0,gb:0,time:0,want:0,saved:0,asked:0}
   const u=id=>last[id]?.u||0,ok=id=>last[id]?last[id].ok:1
   const link=(a,b,rate)=>{const k=a.id+'>'+b.id;edges[k]=(edges[k]||0)+rate}
   // How long a request spends in each component, on average. It is what a tracing tool would show.
   const mark=(a,ways,rate)=>{if(cur){const x=trace[cur];x[a.id]=(x[a.id]||0)+mean(ways)*rate}return ways}
   const file=what=>data[what]?.kb||100
   // The extra time of a road: what the learner wrote on it, plus the distance between regions.
   function hop(a,b,write){
    let ms=design.wires?.[a.id+'>'+b.id]||0;const twin=twinOf(b),to=twin?(down[b.id]?twin:(!write||b.type==='nosql')&&a.at===twin?twin:b.at):b.at
    if(twin&&(to===twin||b.type==='nosql'))stale=Math.max(stale,b.props.sync?0:2)
    if(a.at&&to&&a.at!==to)ms+=trip(a.at,to);return ms
   }
   const trek=(a,b,rate,ways,write)=>{const ms=hop(a,b,write);if(!ms)return ways;if(cur)trace[cur]['~']=(trace[cur]['~']||0)+ms*rate;return then(step(ms),ways)}
   // A task goes to a queue, to a bus that gives it to one of its listeners, or straight to a worker.
   function post(from,to,name,rate,i=0){
    link(from,to,rate);const x=now[to.id]
    if(to.type==='bus'){x.rate+=rate;const list=out[to.id];if(!alive[to.id]||!list.length){x.spill=(x.spill||0)+rate;return 0}post(to,list[i%list.length],name,rate);return 1}
    if(to.type==='worker'){x.rate+=rate;const good=okOf(job(to,name,rate));if(from.type==='bus')now[from.id].spill=(now[from.id].spill||0)+rate*(1-good);return good}
    x.rate+=rate;x.jobs??={};x.jobs[name]=(x.jobs[name]||0)+rate;return down[to.id]&&!alive[to.id]||to.brand!=='nats'&&S[to.id].backlog>=to.props.limit||to.brand==='nats'&&to.props.keep&&S[to.id].backlog>=to.props.limit?0:1
   }
   const pace=q=>({kafka:5,rabbit:3,nats:1})[q.brand]||4
   function store(a,n,rate){
    const x=now[a.id],times=n.times,d=data[n.what]||{};x.rate+=rate;(kept[a.id]??=new Set()).add(n.what).add('@'+n.what);const write=n.verb==='w'||n.verb==='u',sl=slow[a.id]||1
    let ops=times,ms=n.verb==='w'?8:4
    if(a.type==='sql'){if(n.verb==='join')ops=20*times,ms=30;if(n.verb==='find')ops=25*times,ms=60;if(n.verb==='f'||n.verb==='u')x.gb+=rate*file(n.what)/1e6,ops=Math.max(2,file(n.what)/32),ms=6+file(n.what)/40;if(!a.props.index&&!write)ops*=12,ms*=6;if(a.props.sync&&a.props.replicas&&write)ms+=6}
    if(['sql','nosql'].includes(a.type)){const n2=a.props.shards||1,k=n2<2?1:!write&&d.by&&d.by!==a.props.key?n2:a.props.key==='id'?1:busiest(a.props.key,n2,write)*n2;if(k!==1)ops*=k;if(write&&a.props.sync&&twinOf(a)&&!down[a.id])ms+=trip(a.at,twinOf(a));(x.hot??={})[n.what]=d.hot??(d.gb||1)*.2}
    if(a.type==='nosql')ms=(n.verb==='w'?5:3)+(ms>8?ms-8:0);if(a.type==='storage'){ms=25+file(n.what)/60;x.gb+=rate*file(n.what)/1e6;return step(ms*sl)}
    if(a.type==='search'){ms=12;stale=Math.max(stale,2)}
    if(write)x.writes+=rate*ops;else x.reads+=rate*ops
    if(a.type==='sql'&&a.props.replicas&&!write)stale=Math.max(stale,u(a.id)>.8?5:1)
    if(write&&isFull(a))return step(ms,0,0)
    if(down[a.id]&&!alive[a.id]){if(!write&&S[a.id].reads)return step(ms*sl,wait(ms,u(a.id),4),ok(a.id));return step(1000,0,0)}
    return step(ms*sl*times**.5,wait(ms*sl,u(a.id),4),ok(a.id))
   }
   function remember(a,n,rate){
    const d=data[n.what]||{},x=now[a.id],gb=a.type==='cdn'?1e6:(a.props.gb||10)*Math.max(1,alive[a.id]),room=Math.min(1,gb/Math.max(.001,d.hot??(d.gb||1)*.2)),keys=d.keys||1000,ttl=a.props.ttl
    let hit=Math.pow(room,1-(d.skew??.8))*Math.max(0,1-Math.min(1,keys/(Math.max(rate,.01)*ttl)));hit=Math.min(.99,hit)
    if(!alive[a.id])hit=0
    ;(x.hot??={})[n.what]=d.hot??(d.gb||1)*.2
    const cold=S[a.id].wiped?t-S[a.id].cold:99;hit*=Math.min(1,cold/20)
    // One of several copies fell: its part of the memory is missing.
    if(down[a.id])hit*=1-1/Math.max(1,a.props.copies||1)
    x.saved+=rate*hit;x.asked+=rate;if(hit>.01)stale=Math.max(stale,ttl);return hit
   }
   function ask(a,s,rate,f){// a needs s: from a cache, a store, or another service
    const n=need(s),kids=out[a.id]
    if(n.verb==='login'&&a.type==='gateway'&&a.props.login)return step(2)
    if(n.verb==='say'){
     const bus=kids.find(b=>b.type==='bus'),list=load.topics[n.what]
     if(bus){now[bus.id].rate+=rate;link(a,bus,rate);const live=alive[bus.id]&&out[bus.id].length;list.forEach((k,i)=>live?post(bus,out[bus.id][i%out[bus.id].length],k,rate):now[bus.id].spill=(now[bus.id].spill||0)+rate);return trek(a,bus,rate,step(3,0,live?1:0),true)}
     // Without a bus, the service itself tells each listener, one after another.
     const lines=kids.filter(b=>b.type==='queue'||b.type==='stream');return list.reduce((ways,k,i)=>{const q=lines[i%lines.length];return then(ways,trek(a,q,rate,step(pace(q),0,post(a,q,k,rate)),true))},step(0))
    }
    if(n.verb==='job'){
     const bus=kids.find(b=>b.type==='bus');if(bus){now[bus.id].rate+=rate;link(a,bus,rate);const live=alive[bus.id]&&out[bus.id].length;if(live)post(bus,out[bus.id][0],n.what,rate);else now[bus.id].spill=(now[bus.id].spill||0)+rate;return trek(a,bus,rate,step(3,0,live?1:0),true)}
     const q=kids.find(b=>b.type==='queue'||b.type==='stream')
     if(q&&(q.brand!==q.type||a.at||design.wires))return trek(a,q,rate,step(pace(q),0,post(a,q,n.what,rate)),true)
     if(q){link(a,q,rate);const x=now[q.id];x.rate+=rate;x.jobs??={};x.jobs[n.what]=(x.jobs[n.what]||0)+rate;return step(4,0,down[q.id]&&!alive[q.id]||S[q.id].backlog>=q.props.limit?0:1)}
     return job(a,n.what,rate)
    }
    const c=['r','find','f','join'].includes(n.verb)&&kids.find(b=>b.type==='cache')
    const direct=kids.filter(b=>fits[n.verb]?.includes(b.type)&&(n.verb!=='call'||b.vendor===n.what)&&lives(b,n.what)).sort((x,y)=>fits[n.verb].indexOf(x.type)-fits[n.verb].indexOf(y.type))[0]
    const write=n.verb==='w'||n.verb==='u',via=()=>direct||kids.find(b=>b.type!=='cache'&&gives(b,s))
    if(c&&(gives(c,s)||via())){
     link(a,c,rate);now[c.id].rate+=rate;const hit=remember(c,n,rate),behind=gives(c,s)?c:a,to=behind===c?out[c.id].find(b=>gives(b,s)):via()
     link(behind,to,rate*(1-hit));return trek(a,c,rate,then(mark(c,step(alive[c.id]?1:0),rate),either([[hit,step(0)],[1-hit,trek(behind,to,rate*(1-hit),reach(to,n,s,rate*(1-hit),f))]])))
    }
    const b=via();if(!b)return step(0,0,0)
    link(a,b,rate);return trek(a,b,rate,reach(b,n,s,rate,f),write)
   }
   function reach(b,n,s,rate,f){return ['vendor','auth'].includes(b.type)||fits[n.verb]?.includes(b.type)&&b.type!=='queue'?mark(b,answer(b,n,s,rate,f),rate):answer(b,n,s,rate,f)}
   function answer(b,n,s,rate,f){
    if(b.type==='vendor'){const v=load.vendors?.[b.vendor]||{ms:100};now[b.id].rate+=rate;const bad=down[b.id];return bad?step(30000,0,0):step(v.ms*(slow[b.id]||1),v.ms*.2,Math.min(1,(v.cap||1e9)/Math.max(rate,last[b.id]?.rate||0,1e-9))**2)}
    if(b.type==='breaker'){now[b.id].rate+=rate;const to=out[b.id].find(c=>gives(c,s));if(!to)return step(0,0,0);const sick=down[to.id]||(slow[to.id]||1)>3,since=sick?1:0;if(since&&t%10>1){return step(1,0,0)}link(b,to,rate);return trek(b,to,rate,reach(to,n,s,rate,f))}
    if(b.type==='auth'){now[b.id].rate+=rate;now[b.id].work+=rate*3;return step(4,wait(3,u(b.id),Math.max(1,alive[b.id])),ok(b.id)*(alive[b.id]?1:0))}
    if(fits[n.verb]?.includes(b.type)&&b.type!=='queue')return store(b,n,rate)
    if(door(b.type)){now[b.id].rate+=rate;const to=out[b.id].filter(c=>gives(c,s));if(!to.length||!alive[b.id])return step(0,0,0);return then(step(b.type==='gateway'?3:1),either(to.map(c=>{link(b,c,rate/to.length);return [1/to.length,trek(b,c,rate/to.length,reach(c,n,s,rate/to.length,f),n.verb==='w')]})))}
    // Another service answers for its own data. Half of the usual work, plus the trip.
    return work(b,(f?.cpu||5)*.5,[s],rate,f)
   }
   function job(a,name,rate){const j=load.jobs[name];return work(a,j.cpu,j.needs||[],rate,null,true)}
   function work(a,cpu,needs,rate,f,inside=false){
    const x=now[a.id];if(toll!==1)cpu*=toll;if(a.props.save)cpu*=1.1;if(!inside)x.rate+=rate;if(f)(kept[a.id]??=new Set()).add('#'+f.id);x.work+=rate*cpu;x.count+=rate;const c=Math.max(1,alive[a.id]*coresOf(a)),sl=slow[a.id]||1
    if(!alive[a.id])return step(1000,0,0)
    let ways=step(cpu*sl,wait(last[a.id]?.count?last[a.id].work/last[a.id].count:cpu,u(a.id),c),inside?1:ok(a.id)*able[a.id])
    mark(a,ways,rate)
    for(const s of needs){
     const before=cur&&{...trace[cur]},n=need(s),limit=a.props.timeout||60000,again=a.props.retries||0
     // A stream processor writes one total for each group and window.
     const pass=a.brand==='processor'&&['r','w'].includes(n.verb)?Math.min(rate,(data[n.what]?.groups||50)/a.props.win):rate;if(a.brand==='processor')stale=Math.max(stale,a.props.win)
     let w=ask(a,s,pass,f)
     const cut=w=>w.map(o=>o.fix>limit?{...o,fix:limit,vary:0,ok:0}:o.vary>.01&&o.fix+o.vary*3>limit?{...o,vary:Math.min(o.vary,(limit-o.fix)/2),ok:o.ok*(1-Math.exp(-(limit-o.fix)/o.vary))}:o)
     const full=mean(w);w=cut(w);const good=okOf(w)
     if(before){const k=mean(w)/Math.max(full,1e-9);if(k<1)for(const id in trace[cur])trace[cur][id]=(before[id]||0)+(trace[cur][id]-(before[id]||0))*k}
     if(again&&good<.999&&n.verb!=='job'&&n.verb!=='say'){// every new try is new load for the one behind
      let left=rate*(1-good),got=good,miss=1-good
      for(let i=0;i<again&&left>1e-6;i++){const v=okOf(cut(ask(a,s,left,f)));got+=miss*v;miss*=1-v;left*=1-v}
      w=[{p:good||1e-9,fix:mean(w.map(o=>({...o,p:o.p*o.ok||1e-12}))),vary:0,ok:1},{p:Math.max(1e-9,1-good),fix:mean(w)*2,vary:mean(w)*.2,ok:(got-good)/Math.max(1e-9,1-good)}]
     }
     if(n.soft)w=w.map(o=>({...o,ok:1}))
     ways=then(ways,w)
    }
    x.time+=rate*mean(ways);return ways
   }
   function enter(a,g,rate){const f=known(a,g)
    const x=now[a.id];if(a.type==='service')return work(a,f.cpu,f.needs,rate,f)
    if(a.type==='storage'){let w=step(0);for(const s of f.needs)w=then(w,store(a,need(s),rate));return w}
    x.rate+=rate;if(!alive[a.id])return step(1000,0,0)
    const world=who?.at&&['dns','cdn'].includes(a.type)
    let share=1,pre=step(world&&a.type==='cdn'?11:{dns:1,cdn:1,balancer:1,gateway:3,limiter:1}[a.type]||0)
    if(a.type==='limiter'){x.want+=rate;share=last[a.id]?Math.min(1,a.props.limit*scaleOut(a)/Math.max(last[a.id].want,1e-9)):1}
    if(a.type==='gateway'){x.work+=rate*.5;pre=step(a.brand==='proxy'?1:3,0,ok(a.id)*able[a.id])}
    mark(a,pre,rate);let hit=0;if(a.type==='cdn'&&f.open&&f.needs.length===1&&need(f.needs[0]).verb==='f'){hit=remember(a,need(f.needs[0]),rate);x.gb+=rate*file(need(f.needs[0]).what)/1e6}
    if(a.brand==='proxy'&&a.props.ttl&&f.open&&f.needs.length===1&&['f','r'].includes(need(f.needs[0]).verb))hit=remember(a,need(f.needs[0]),rate)
    const to=out[a.id].filter(b=>serves(P,b,f)),files=to.filter(b=>b.type==='storage'),go=files.length&&a.type!=='balancer'?files:to.some(b=>door(b.type))&&a.type==='cdn'?to.filter(b=>door(b.type)):to
    // Health checks: a door that shares traffic leaves out what is down.
    const sees=['balancer','gateway','dns'].includes(a.type),well=sees?go.filter(b=>alive[b.id]||down[b.id]?.since<2):go,near=a.type==='dns'&&a.props.near&&who?.at?Math.min(...(well.length?well:go).map(b=>b.at?trip(who.at,b.at):999)):0,use=(well.length?well:go).filter(b=>!near||(b.at?trip(who.at,b.at):999)===near)
    if(!use.length)return step(0,0,0)
    const rest=rate*share*(1-hit),tail=either(use.map(b=>{link(a,b,rest/use.length);const r=rest/use.length,ways=enter(b,f,r),ms=world?(b.at?trip(who.at,b.at):['dns','cdn'].includes(b.type)?0:f.far||load.far||40):0;return [1/use.length,ms?then(step(ms),ways):trek(a,b,r,ways)]}))
    const far=a.type==='cdn'&&!world?step((f.far||load.far||40)-10):step(0)
    return then(pre,either([[hit,step(5)],[(1-hit)*share,then(far,tail)],[(1-hit)*(1-share),step(1,0,0)]].filter(w=>w[0]>0)))
   }
   const scaleOut=()=>1
   for(const f of load.flows){
    const total=f.rps*push*(f.shape?f.shape(t):1),crowd=load.crowd&&!f.from&&users.length>1?users:[users.find(a=>a.id===f.from)||users[0]],heads=crowd.length>1?crowd.reduce((s,a)=>s+(a.props.people??100),0):0
    cur=f.id;trace[cur]={};let came=0
    const trips=crowd.map(from=>{who=from
    const rate=total*(heads?(from.props.people??100)/heads:1)*(from?.props.together?(t%10?.5:5.5):1);came+=rate
    const first=from?out[from.id].filter(b=>serves(P,b,f)):[],cdn=first.find(b=>b.type==='cdn'),go=cdn?[cdn]:[first.find(b=>b.type==='storage')||first[0]].filter(Boolean)
    if(from)now[from.id].rate+=rate
    const own=from?.props.keeps&&f.open&&f.needs.some(s=>need(s).verb==='f')?.3:0
    let ways=go.length?either(go.map(b=>{link(from,b,rate*(1-own));return [1,enter(b,f,rate*(1-own))]})):step(0,0,0)
    const far=from?.at&&go[0]?(['dns','cdn'].includes(go[0].type)?0:go[0].at?trip(from.at,go[0].at):f.far||load.far||40):cdn?10:f.far||load.far||40
    ways=then(far?step(far):step(0),ways)
    if(from?.brand==='phone')ways=then(step(45,15),ways);if(from?.brand==='iot')ways=then(step(80,20),ways);if(own)ways=either([[own,step(2)],[1-own,ways]])
    return [rate,ways,go.length>0]})
    who=null;const rate=came,ways=trips.length>1?either(trips.map(([r,w])=>[r/Math.max(came,1e-9),w])):trips[0][1],go=trips.every(x=>x[2])
    flows[f.id]={in:rate,ways,ok:Math.min(1,okOf(ways)),road:go};cur=null;for(const id in trace[f.id])trace[f.id][id]/=Math.max(rate,1e-9)
   }
   // The clock starts its tasks. Two copies that did not agree start everything twice.
   for(const a of design.nodes)if(a.type==='scheduler'){const x=now[a.id];x.fired=0;const many=a.props.lock?1:a.props.copies||1,due=a.props.spread?1:t%a.props.every===0?a.props.every:0
    for(const [i,[k,v]] of Object.entries(load.timed||{}).entries())for(const to of [out[a.id][i%Math.max(1,out[a.id].length)]].filter(Boolean)){const n=v.n/60*due*(alive[a.id]?Math.min(many,alive[a.id]):0);x.fired+=n;x.rate+=n;if(n)x.failed=(x.failed||0)+n*(1-post(a,to,k,n))}}
   // Jobs leave the queue at the speed of the workers behind it.
   for(const q of design.nodes)if(q.type==='queue'||q.type==='stream'){
    const x=now[q.id],s=S[q.id],team=out[q.id].filter(b=>b.type==='worker'),jobs=x.jobs||{},arrive=Object.values(jobs).reduce((a,b)=>a+b,0),kinds=arrive?jobs:s.mix||{},sum=Object.values(kinds).reduce((a,b)=>a+b,0)
    if(arrive)s.mix=jobs
    let done=0
    for(const w of team){
     // A message that always fails is tried 20 times, or 3 if the broker sets it aside.
     const again=k=>1+(load.jobs[k].poison||0)*(q.props.dead?3:20)
     const hands=q.type==='stream'?Math.min(alive[w.id],q.props.shards):alive[w.id],cpu=sum?Object.entries(kinds).reduce((a,[k,r])=>a+load.jobs[k].cpu*again(k)*toll*(w.props.save?1.1:1)*r/sum,0):1,one=coresOf(w)*1000/cpu*.95,top=q.type==='stream'&&q.props.key!=='id'?busiest(q.props.key,q.props.shards):0,whole=hands*coresOf(w)*1000/cpu*.95,speed=top?Math.min(whole,one/top):whole
     if(alive[w.id]>1||team.length>1)for(const [k,r] of Object.entries(kinds))if(load.jobs[k].order&&!(q.type==='stream'&&q.props.key===load.jobs[k].order))x.mixed=(x.mixed||0)+r
     const take=Math.min(speed,(s.backlog+arrive)/team.length);if(take>0&&sum)for(const [k,r] of Object.entries(kinds)){link(q,w,take*r/sum);const good=okOf(job(w,k,take*r/sum*again(k)));if(load.jobs[k].poison&&q.props.dead)x.aside=(x.aside||0)+take*r/sum*load.jobs[k].poison;now[w.id].rate+=take*r/sum;done+=take*r/sum*(good>.5?1:0)}
    }
    x.arrive=arrive;x.done=done
   }
   const next={}
   for(const a of design.nodes){
    const x=now[a.id],c=Math.max(1,alive[a.id]);let cap=Infinity,use=0
    if(a.type==='service'||a.type==='worker'){cap=c*coresOf(a)*1000;x.cpu=x.work/cap;x.mem=x.time/1000/(c*hold);use=x.work/cap;const held=x.time/1000,room=c*hold;x.held=held;if(a.type==='service'&&held/room>use)use=held/room}
    if(a.type==='sql'){const o=sqlOps[a.props.size]*a.props.shards,w=x.writes*2/o,r=x.reads/(o*(1+a.props.replicas));use=a.props.replicas?Math.max(w+r*.5,r):w+r;if(down[a.id]&&a.props.replicas)use=x.reads/(o*a.props.replicas)}
    if(a.type==='nosql')use=(x.reads/(1+a.props.replicas)+x.writes)/(kvOps[a.props.size]*a.props.shards)
    if(a.type==='search')use=x.reads/(findOps[a.props.size]*c)
    if(a.type==='cache')use=x.rate/(50000*c)
    if(a.type==='gateway')use=x.rate/((a.brand==='proxy'?8000:3000)*c);if(a.type==='balancer')use=x.rate/50000
    if(a.type==='auth')use=x.work/(c*1000)
    if(['kafka','rabbit','nats'].includes(a.brand))use=x.rate/({kafka:50000,rabbit:15000,nats:200000}[a.brand]*a.props.copies)
    if(a.type==='cluster')use=asked[a.id][0]/asked[a.id][1]*most
    next[a.id]={...x,live:alive[a.id],u:pass?use*.5+(last[a.id]?.u||0)*.5:use,ok:use>most?most/use:1,raw:use}
   }
   last=next
  }
  state=last
  // What changes from one second to the next: queues, copies, memory of what happened.
  const row={t,flows:{},nodes:{},edges}
  for(const a of design.nodes){
   const s=S[a.id],x=last[a.id];s.gb+=x.gb
   if(a.type==='queue'||a.type==='stream'){const before=s.backlog,room=a.brand==='nats'&&!a.props.keep?100:a.props.limit;s.backlog=Math.max(0,s.backlog+(x.arrive||0)-(x.done||0));if(s.backlog>room){s.lost+=s.backlog-room;s.backlog=room}s.mixed+=x.mixed||0;s.aside+=x.aside||0;s.lag=x.done>0?s.backlog/x.done:s.backlog>0?(s.lag||0)+1:0;s.most=Math.max(s.most||0,s.lag);if(before<=100&&s.backlog>100)say(t,'backlog',a.id)}
   if(x.spill){s.lost+=x.spill;s.spilled=(s.spilled||0)+x.spill}
   if(a.type==='scheduler'){for(const v of Object.values(load.timed||{})){const due=v.n/60*(a.props.spread?1:t%a.props.every===0?a.props.every:0);s.due=(s.due||0)+due}s.done+=x.fired||0;s.miss+=(x.fired?0:Object.values(load.timed||{}).reduce((n,v)=>n+v.n/60*(a.props.spread?1:t%a.props.every===0?a.props.every:0),0))+(x.failed||0)}
   if(a.type==='logs')s.gb+=load.flows.reduce((n,f)=>n+flows[f.id].in,0)*a.props.share*2e-8;if(a.type==='tracer')s.gb+=load.flows.reduce((n,f)=>n+flows[f.id].in,0)*a.props.share*5e-8
   // The cluster buys a machine when a container finds no place, and it takes 20 seconds to arrive.
   if(a.type==='cluster'&&a.props.max>a.props.copies){if(asked[a.id][2]&&s.copies<a.props.max&&!s.coming)s.coming={at:t+20,to:s.copies+1};if(s.coming&&t>=s.coming.at){s.copies=s.coming.to;s.coming=null;say(t,'grow',a.id,s.copies)}}
   const can=a.props.max>a.props.copies&&a.type==='service'
   if(can){if(x.raw>.7)s.hot++;else if(x.raw<.3)s.hot--;else s.hot=0
    if(s.hot>=4&&s.copies<a.props.max){const more=Math.min(a.props.max,Math.ceil(s.copies*Math.min(2,x.raw/.6)));s.coming??={at:t+(a.brand==='pod'?3:8),to:more};s.hot=0}
    if(s.coming&&t>=s.coming.at){s.copies=s.coming.to;s.coming=null;say(t,'grow',a.id,s.copies)}
    if(s.hot<=-15&&s.copies>a.props.copies){s.copies--;s.hot=0}}
   s.sum+=s.copies;s.top=Math.max(s.top||0,x.raw)
   if(x.raw>most&&!s.over){s.over=1;say(t,'full',a.id,Math.round(x.raw*100))}if(x.raw<.9)s.over=0
   row.nodes[a.id]={u:+Math.min(9,x.raw).toFixed(3),rate:+x.rate.toFixed(2),live:alive[a.id],of:Math.round(s.copies),bad:!!down[a.id],slow:!!slow[a.id],hit:x.asked?x.saved/x.asked:undefined,use:meters(a,x,s),wait:asked[a.id]?.[2]||undefined,queue:s.backlog?Math.round(s.backlog):a.type==='queue'||a.type==='stream'?0:undefined,lag:s.lag?+s.lag.toFixed(1):undefined}
   if(x.asked){s.asked=(s.asked||0)+x.asked;s.saved=(s.saved||0)+x.saved}
  }
  for(const f of load.flows){
   const v=flows[f.id],T=total[f.id]??={in:0,ok:0,ways:[],worst:1};T.in+=v.in;T.ok+=v.in*v.ok;T.worst=Math.min(T.worst,v.ok)
   const good=v.ways.map(w=>({p:w.p*w.ok*v.in,fix:w.fix,vary:w.vary})).filter(w=>w.p>1e-9);T.ways.push(...good)
   row.flows[f.id]={in:+v.in.toFixed(2),ok:v.ok,mean:Math.round(mean(good)),p95:Math.round(percentile(good,.95)),p99:Math.round(percentile(good,.99)),trace:trace[f.id]}
  }
  ticks.push(row)
 }
 const flows={};let all=0,good=0;for(const f of load.flows){const T=total[f.id];all+=T.in;good+=T.ok;flows[f.id]={in:T.in/seconds,ok:T.in?T.ok/T.in:1,worst:T.worst,mean:mean(T.ways),p50:percentile(T.ways,.5),p95:percentile(T.ways,.95),p99:percentile(T.ways,.99)}}
 const month=30*86400/seconds,nodes={};let price=0
 for(const a of design.nodes){const s=S[a.id],c=cost({...a,type:a.brand},s.gb*month,a.type==='service'||a.type==='cluster'?s.sum/seconds:undefined);price+=c;nodes[a.id]={top:s.top||0,cost:c,hit:s.asked?s.saved/s.asked:undefined,lag:s.most,left:Math.round(s.backlog),dropped:s.lost}}
 const queues=design.nodes.filter(a=>a.type==='queue'||a.type==='stream'),of=(t,k)=>design.nodes.filter(a=>!t||a.type===t).reduce((s,a)=>s+S[a.id][k],0),asks=Object.values(load.timed||{}).reduce((s,v)=>s+v.n/60*seconds,0),clocks=design.nodes.filter(a=>a.type==='scheduler')
 for(const a of design.nodes)nodes[a.id].use=[0,1,2].map(i=>{const v=ticks.map(r=>r.nodes[a.id].use[i]).filter(v=>v!==undefined);return v.length?Math.max(...v):undefined})
 return {missed:asks?Math.max(0,Math.min(...clocks.map(a=>S[a.id].miss),asks)):0,twice:asks?Math.max(0,of('scheduler','done')-Math.max(...clocks.map(a=>S[a.id].due),0)):0,mixed:of('','mixed'),aside:of('','aside'),design:raw,ticks,log,flows,nodes,cost:price,ok:all?good/all:1,rate:all/seconds,stale,lost:lost+queues.reduce((s,q)=>s+S[q.id].lost,0)+of('bus','lost'),lag:Math.max(0,...queues.map(q=>S[q.id].most||0)),left:queues.reduce((s,q)=>s+S[q.id].backlog,0),full:design.nodes.filter(isFull).map(a=>a.id),top:Math.max(0,...design.nodes.map(a=>S[a.id].top||0))}
}
// What a single failure does, and what it means in a month. The minutes are teaching values for one copy that nobody watches half the time.
const rest={dns:.5,cdn:4,balancer:4,storage:4,queue:4,stream:4,limiter:4,bus:4,breaker:.5,vendor:216},monthly=43200
export function health(input,load){
 const design=clean(input),watch=design.nodes.some(a=>a.type==='monitor'),list=[],flows={}
 const after=events=>simulate(design,load,{seconds:14,events}),calm=after([]).ticks.at(-1).flows,live=load.flows.filter(f=>calm[f.id].ok>=.5);for(const f of load.flows)flows[f.id]={down:live.includes(f)?0:null}
 const stops=ev=>{const r=after([{at:0,for:99,kind:'down',exact:true,hold:true,...ev}]);return {flows:live.filter(f=>r.ticks.at(-1).flows[f.id].ok<.5).map(f=>f.id),missed:!!load.timed&&r.missed>0}}
 for(const a of design.nodes){
  if(isUser(a.type)||global.includes(a.type)&&!['dns','cdn','vendor'].includes(a.type))continue
  const cost=rest[a.type]??22*(watch?1:2),one=stops({on:a.id})
  if(one.flows.length||one.missed){for(const id of one.flows)flows[id].down+=cost;if(!Object.hasOwn(rest,a.type))list.push({id:a.id,flows:one.flows})}
  else if(a.props.copies>1){const all=stops({on:a.id,one:false});for(const id of all.flows)flows[id].down+=cost*cost/monthly*10}
 }
 for(const at of new Set(design.nodes.map(a=>a.at).filter(Boolean))){const one=stops({kind:'region',on:at});if(one.flows.length){list.push({region:at,flows:one.flows});for(const id of one.flows)flows[id].down+=4}}
 for(const f of Object.values(flows))f.up=f.down===null?null:1-Math.min(monthly,f.down)/monthly
 return {single:list,flows}
}
// Components that take a flow down with them when their only copy stops. Things that belong to others are not yours to fix.
export function single(input,load){
 const design=clean(input),bad=[]
 for(const a of design.nodes){
  if(isUser(a.type)||global.includes(a.type)||['balancer','storage','queue','stream','breaker','limiter','bus'].includes(a.type))continue
  const r=simulate(design,load,{seconds:14,events:[{at:0,for:99,on:a.id,kind:'down',exact:true,hold:true}]}),end=r.ticks.at(-1)
  if(load.flows.some(f=>end.flows[f.id].ok<.5)||load.timed&&r.missed>0)bad.push(a.id)
 }
 return bad
}
