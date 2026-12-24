// The core concepts: each one is on the roadmap and in at least one game level that really exists.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{pathToFileURL}=require('node:url')
const dir=[__dirname+'/../dist/',__dirname+'/../public/'].find(d=>fs.existsSync(d+'concepts.js')),read=f=>fs.readFileSync(dir+f,'utf8'),load=f=>import(pathToFileURL(dir+f).href)
const asked={
'Data structures and algorithms':'Two pointers,Sliding window,Fast and slow pointers,Binary search,Prefix sum,Stack and queue,Heap and top K,Trees and graphs,Union find,Intervals,Backtracking,Dynamic programming',
'System design':'Load balancing,Caching,Sharding,Replication,CAP theorem,Message queues,API gateway,CDN,Rate limiting,Consistent hashing,Microservices,SQL and NoSQL',
SQL:'Queries,GROUP BY,HAVING,Joins,DISTINCT,LIMIT,INSERT,UPDATE,DELETE,Database management,Cursors,Window functions',
'API concepts':'REST,GraphQL,HTTP methods,Status codes,Authentication,Authorization,JWT and OAuth,Rate limiting,Pagination,Versioning,Idempotency,HTTP caching,Webhooks,WebSockets',
Microservices:'Service discovery,API gateway,Load balancing,Circuit breaker,Message queues,Database per service,Saga,CQRS,Event sourcing,Docker,Kubernetes,Observability and metrics',
'Computer networks':'OSI and TCP/IP models,IP addressing,Subnetting,DNS,HTTP and HTTPS,TCP and UDP,DHCP,NAT,Routing,Firewalls,VPN',
Linux:'File systems,Permissions,Processes,Users and groups,Shell scripting,Package managers,Networking,Cron jobs,SSH,Pipes and redirects,grep, sed and awk,Services'}
;(async()=>{
const context=vm.createContext({});vm.runInContext(['resources.js','concepts.js'].map(read).join('\n;')+'\n;globalThis.X={coreConcepts,roadmapSource}',context)
const {coreConcepts:C,roadmapSource:R}=context.X,topics=new Map(R.topics.map(t=>[t[1],t]))
assert.deepEqual([...C.groups.map(g=>g.name.split('|')[0])],Object.keys(asked))
const E=await load('era-levels.js'),F=await load('rift-worlds.js'),Q=await load('quest-levels.js'),D=await load('detective-levels.js'),cases=[...read('detective-cases.js').matchAll(/^\{id:'(\w+)'/gm)].map(m=>m[1])
assert(cases.length>=10);const seen=new Map();let links=0
async function exists(ref){
 let m;if(m=/^era-(w(\d+)-\d+)$/.exec(ref))return (await E.load(+m[2])).some(l=>l.id===m[1])
 if(m=/^rift-(w(\d+)-\d+)$/.exec(ref))return F.built.includes(+m[2])&&(await F.load(+m[2])).some(l=>l.id===m[1])
 if(m=/^motiff-(w\d+-\d+)$/.exec(ref))return !!Q.byId(m[1])
 if(m=/^case-level-(\d+)$/.exec(ref))return +m[1]>=1&&+m[1]<=D.total
 return (m=/^case-(\w+)$/.exec(ref))&&cases.includes(m[1])
}
for(const g of C.groups){const name=g.name.split('|')[0];assert.equal([...g.concepts.map(c=>c.name)].join(','),asked[name],name)
 for(const c of g.concepts){assert(c.topics.length&&c.play.length,c.name+' is played');for(const t of c.topics){assert(topics.get(t)?.[3].includes('x'),c.name+' → '+t);assert(topics.get(t)[2].length,t+' has a source');for(const p of c.play)assert(C.play(t).includes(p),t+' → '+p)}
  for(const p of c.play){links++;if(!seen.has(p))seen.set(p,await exists(p));assert(seen.get(p),c.name+' → '+p+' does not exist');const l=C.label(p).split('|');assert(l.length===2&&l.every(x=>x&&!/undefined|NaN/.test(x)),p)}}}
console.log(C.groups.reduce((n,g)=>n+g.concepts.length,0)+' concepts are on the roadmap and in the games, '+links+' links to '+seen.size+' levels')
})().catch(e=>{console.error(e);process.exit(1)})
