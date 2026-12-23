// Reads five live roadmap.sh maps, merges topics that mean the same, checks every linked resource and rewrites the catalogue.
// Run by hand: node scripts/roadmap-refresh.mjs. Topic descriptions are deliberately not copied.
import {writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const get=(url,options={})=>fetch(url,{signal:AbortSignal.timeout(15000),...options})
const pool=async(items,size,work)=>{let i=0;await Promise.all(Array.from({length:size},async()=>{while(i<items.length)await work(items[i++])}))}
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')

// [letter used in the catalogue, roadmap.sh name, title]
const roads=[['b','backend','Backend'],['s','system-design','System Design'],['j','java','Java'],['k','kotlin','Kotlin'],['p','backend-performance-best-practices','Backend Performance']]
// The same idea under another name, or a name too vague outside its own map. Everything else merges by equal label.
const same={
 s:{'Domain Name System':'DNS and how it works?','HTTP':'What is HTTP?','Replication':'Data Replication','Sharding':'Sharding Strategies','Back Pressure':'Backpressure',
  'Message Queues':'Message Brokers','Databases':'More about Databases','Security':'Web Security','Cache-Aside':'Cache Aside','Pipes & Filters':'Pipes and Filters',
  'Scheduler Agent Supervisor':'Scheduling Agent Supervisor','Availability':'Availability Patterns','High Availability':'Availability Patterns','Resiliency':'Reliability Patterns'},
 j:{'Learn the Basics':'Java Basics'},
 k:{'Arrays':'Arrays in Kotlin','Inheritance':'Inheritance in Kotlin','Interfaces':'Interfaces in Kotlin','Loops':'Loops in Kotlin','Data types':'Data Types in Kotlin','Date & Time':'Date & Time in Kotlin',
  'Spring Boot':'Spring (Spring Boot)','Spring':'Spring (Spring Boot)','Kotline Notebook':'Kotlin Notebooks','Defining Classess':'Defining Classes','Gradle Pluggins':'Gradle Plugins','if':'if as an expression','CI/CD Tools':'CI / CD'},
 // This map is a checklist: each line becomes a topic with a short name.
 p:{'Utilize caching mechanisms (HTTP, Server/Client, CDN)':'Caching','Use cache-aside, write-through, or read-through caching patterns based on your application requirements':'Cache Aside',
  'Use proper cache-invalidation strategies to ensure data consistency and prevent stale content':'Cache Invalidation',
  'Use connection pooling to reduce connection overhead':'Connection Pooling','Fine-tune connection pool settings (e.g., max connections, idle timeout, connection reuse params) to optimize resource utilization and prevent connection exhaustion':'Pool Size and Timeouts',
  'Create efficient database indexes':'Database Indexes','Keep an eye on and fine-tune ORM queries':'ORMs','Utilize lazy loading, eager loading, and batch processing to optimize data retrieval':'Lazy, Eager and Batch Loading',
  'Implement efficient pagination for large datasets':'Pagination','Avoid SELECT * queries and fetch only required columns':'Extraneous Fetching','Consider denormalizing schema for read-heavy workloads and reducing JOIN operations':'Denormalization',
  'Optimize JOIN operations and avoid unnecessary joins':'Join Optimization','Regularly clean up unused data and perform maintenance tasks like vacuuming, indexing, and optimizing queries':'Database Maintenance',
  'Enable slow-query logging and monitor it':'Slow Query Log','Set up database replication for redundancy and improved read performance':'Data Replication','Use DB sharding for data distribution if required':'Sharding Strategies',
  'Use profiling tools offered by your database':'Profiling Performance','Keep your dependencies up to date':'Dependency Updates','Implement proper authentication and authorization to prevent unauthorized access':'Authorization',
  'Implement request throttling and rate limiting':'Throttling','Regularly audit and update security measures':'Security Audits','Minimize network latency by hosting your backend close to your users':'Hosting Close to Users',
  'Utilize HTTP keep-alive to reduce connection overhead':'HTTP Keep-Alive','Use CDNs for static and frequently accessed assets':'Content Delivery Networks',
  'Prefetch or preload resources, data, or dependencies needed for subsequent requests to minimize latency':'Prefetch and Preload','Enforce reasonable payload size limits':'Payload Size Limits','Enable compression for responses':'Response Compression',
  'Minimise unnecessary processing or expensive computation on the server.':'Avoid Expensive Work per Request','Offload heavy tasks to background jobs or queues':'Background Jobs',
  'Utilize message brokers for asynchrnous communication between services.':'Message Brokers','Use Horizontal or Vertical scaling whatever appropriate':'Horizontal Scaling','Use load balancing to distribute traffic across servers':'Load Balancers',
  'Implement streaming of large requests/responses':'Streaming Large Payloads','Profile your code to identify performance bottlenecks':'Code Profiling','Optimize algorithms and data structures used':'Algorithm Choice',
  'Identify and optimize critical paths or frequently accessed endpoints for overall system health.':'Critical Paths','Consider using compiled languages like Go or Rust for performance-critical parts of your backend.':'Compiled Languages for Hot Paths',
  'Look into different architectural styles (SOA, Micro services) and decompose services if required.':'Microservices','Set appropriate connection timeouts and implement efficient retry mechanism to handle network issues':'Timeouts and Retries',
  'Batch similar requests together to minimize overhead and reduce the number of round trips.':'Request Batching','Implement comprehensive monitoring and logging to track performance metrics and troubleshoot issues':'Monitoring',
  'Use tools like Prometheus, Grafana, ELK stack.':'Prometheus, Grafana and ELK','Use asynchronous logging mechanisms to minimise the logging overhead.':'Asynchronous Logging',
  'Conduct regular performance testing and benchmarking to identify performance regressions, track improvements, and fine-tune optimization efforts over time':'Performance Testing and Benchmarks'}
}
const tree=(await(await get('https://api.github.com/repos/kamranahmedse/developer-roadmap/git/trees/master?recursive=1')).json()).tree.map(x=>x.path)
const maps=await Promise.all(roads.map(async([,name])=>(await get('https://roadmap.sh/'+name+'.json')).json()))
const nodes=roads.flatMap(([key,road],i)=>maps[i].nodes.flatMap(n=>n.type==='checklist'?n.data.checklists.map(c=>({id:c.id,data:c,list:true})):['topic','subtopic'].includes(n.type)?[n]:[]).map(n=>{
  const own=n.data.label.replace(/\uFEFF/g,'').trim().replace(/\s+/g,' ')
  if(n.list&&!same[key][own])throw Error('Give this checklist line a short name: '+own)
  return {id:n.id,list:n.list,road,key,own,label:same[key]?.[own]||own}
}))
for(const [key,names] of Object.entries(same))for(const own of Object.keys(names))if(!nodes.some(n=>n.key===key&&n.own===own))throw Error('roadmap.sh no longer has '+own)
await pool(nodes,12,async t=>{
  if(t.list){t.links=[];return}
  const file=tree.find(p=>p.startsWith('roadmaps/'+t.road+'/content/')&&p.endsWith('@'+t.id+'.md'))
  const name=file?file.split('/').pop().slice(0,-3):slug(t.own)+'@'+t.id
  const page=await get('https://roadmap.sh/'+t.road+'/'+name+'.json')
  t.links=page.ok?((await page.json()).resources||[]).map(r=>({kind:r.type,title:r.title.trim(),url:r.url})):[]
})
const merged=new Map()
for(const n of nodes){
  const t=merged.get(n.label)||{id:n.id,label:n.label,roads:'',from:[],links:[]}
  if(!t.roads.includes(n.key))t.roads+=n.key
  t.from.push(n.road+'/'+n.own)
  for(const l of n.links)if(!t.links.some(x=>x.url===l.url))t.links.push(l)
  merged.set(n.label,t)
}
const topics=[...merged.values()]
// Official pages for topics whose own links are missing, blocked or dead. Checked like every other link.
const extra={
 'Cache Invalidation':['Using HTTP cache: revalidation and invalidation','https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching'],
 'Connection Pooling':['HikariCP: a JDBC connection pool','https://github.com/brettwooldridge/HikariCP'],
 'Pool Size and Timeouts':['About Pool Sizing (HikariCP)','https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing'],
 'Lazy, Eager and Batch Loading':['Hibernate ORM user guide: fetching','https://docs.jboss.org/hibernate/orm/current/userguide/html_single/Hibernate_User_Guide.html'],
 'Pagination':['Paging Through Results (Use The Index, Luke)','https://use-the-index-luke.com/no-offset'],
 'Join Optimization':['Controlling the Planner with Explicit JOIN Clauses','https://www.postgresql.org/docs/current/explicit-joins.html'],
 'Database Maintenance':['Routine Database Maintenance Tasks','https://www.postgresql.org/docs/current/maintenance.html'],
 'Slow Query Log':['Error Reporting and Logging: log_min_duration_statement','https://www.postgresql.org/docs/current/runtime-config-logging.html'],
 'Dependency Updates':['Vulnerable and outdated components (OWASP)','https://owasp.org/Top10/2021/A06_2021-Vulnerable_and_Outdated_Components/'],
 'Authorization':['Authorization Cheat Sheet (OWASP)','https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html'],
 'Security Audits':['Application Security Verification Standard (OWASP)','https://owasp.org/www-project-application-security-verification-standard/'],
 'Hosting Close to Users':['Understanding latency','https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Understanding_latency'],
 'HTTP Keep-Alive':['Connection management in HTTP/1.x','https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Connection_management_in_HTTP_1.x'],
 'Prefetch and Preload':['Speculative loading','https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Speculative_loading'],
 'Payload Size Limits':['413 Content Too Large','https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/413'],
 'Response Compression':['Compression in HTTP','https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression'],
 'Avoid Expensive Work per Request':['Handling Overload (Site Reliability Engineering)','https://sre.google/sre-book/handling-overload/'],
 'Streaming Large Payloads':['Transfer-Encoding','https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Transfer-Encoding'],
 'Code Profiling':['Java Flight Recorder','https://dev.java/learn/jvm/jfr/'],
 'Algorithm Choice':['VisuAlgo','https://visualgo.net/en'],
 'Critical Paths':['Monitoring Distributed Systems (Site Reliability Engineering)','https://sre.google/sre-book/monitoring-distributed-systems/'],
 'Compiled Languages for Hot Paths':['The Rust Programming Language','https://doc.rust-lang.org/book/'],
 'Timeouts and Retries':['Timeouts, retries and backoff with jitter (AWS)','https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/'],
 'Request Batching':['JDBC batch processing with PostgreSQL','https://jdbc.postgresql.org/documentation/query/'],
 'Prometheus, Grafana and ELK':['Prometheus overview','https://prometheus.io/docs/introduction/overview/'],
 'Asynchronous Logging':['Asynchronous loggers (Log4j)','https://logging.apache.org/log4j/2.x/manual/async.html'],
 'Performance Testing and Benchmarks':['k6 documentation','https://grafana.com/docs/k6/latest/'],
 'Pick a Backend Language':['Comparison to Java','https://kotlinlang.org/docs/comparison-to-java.html'],
 'Idempotent Operations':['Idempotent requests (Stripe API)','https://docs.stripe.com/api/idempotent_requests'],
 'Data Types':['Creating Primitive Type Variables in Your Programs','https://dev.java/learn/language/constructs/basics/primitive-types/'],
 'Strings and Methods':['Strings','https://dev.java/learn/language/constructs/numbers-strings/strings/'],
 'Math Operations':['Summary of Operators','https://dev.java/learn/language/constructs/basics/all-operators/'],
 'Attributes and Methods':['Creating Classes','https://dev.java/learn/language/oop/classes-objects/creating-classes/'],
 'Access Specifiers':['More on Classes','https://dev.java/learn/language/oop/classes-objects/more-on-classes/'],
 'Basics of OOP':['Objects, Classes, Interfaces, Packages, and Inheritance','https://dev.java/learn/language/oop/classes/'],
 'Method Chaining':['Calling Methods and Constructors','https://dev.java/learn/language/oop/classes-objects/calling-methods-constructors/'],
 'Object Lifecycle':['Java Language Specification: Execution','https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html'],
 'Abstraction':['Abstract Methods and Classes','https://dev.java/learn/language/oop/inheritance/abstract-classes/'],
 'Annotations':['Annotations','https://dev.java/learn/language/annotations-exceptions/annotations/'],
 'Lambda Expressions':['Lambda Expressions','https://dev.java/learn/language/fp/lambdas/'],
 'High Order Functions':['Using Lambdas Expressions in Your Application','https://dev.java/learn/language/fp/lambdas/functional-interfaces/'],
 'Array vs ArrayList':['Extending Collection with List','https://dev.java/learn/api/collections-and-streams/collections-framework/lists/'],
 'Map':['Using Maps to Store Key Value Pairs','https://dev.java/learn/api/collections-and-streams/collections-framework/maps/'],
 'Queue':['Storing Elements in Stacks and Queues','https://dev.java/learn/api/collections-and-streams/collections-framework/stacks-queues/'],
 'Iterator':['Iterating over the Elements of a Collection','https://dev.java/learn/api/collections-and-streams/collections-framework/iterating/'],
 'Web Frameworks':['Building a RESTful Web Service','https://spring.io/guides/gs/rest-service'],
 'Build Tools':['Gradle User Manual','https://docs.gradle.org/current/userguide/userguide.html'],
 'I/O Operations':['The Java I/O API','https://dev.java/learn/api/io/java-io/'],
 'Java Memory Model':['Java Language Specification: Threads and Locks','https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html'],
 'Regular Expressions':['Regular Expressions','https://dev.java/learn/api/date-time-regex/regex/'],
 'Documentation':['The javadoc command','https://docs.oracle.com/en/java/javase/21/docs/specs/man/javadoc.html']
}
for(const [label,[title,url]] of Object.entries(extra)){
  if(!merged.has(label))throw Error('roadmap.sh no longer has '+label)
  merged.get(label).links.push({kind:'official',title,url,addedByCodepath:true})
}
// The brief's own sources. "org" and "edition" are only filled in where the page itself states them.
const core=[
 ['kotlin','Kotlin documentation','JetBrains','https://kotlinlang.org/docs/home.html'],
 ['java','Learn Java','Oracle','https://dev.java/learn/'],
 ['rust','The Rust Programming Language','Klabnik, Nichols and the Rust community','https://doc.rust-lang.org/book/'],
 ['visualgo','VisuAlgo','Steven Halim and contributors','https://visualgo.net/en'],
 ['guru','Design Patterns','Refactoring.Guru','https://refactoring.guru/design-patterns'],
 ['mdn','HTTP','MDN Web Docs','https://developer.mozilla.org/en-US/docs/Web/HTTP'],
 ['git','Pro Git, 2nd edition','Scott Chacon and Ben Straub','https://git-scm.com/book/en/v2'],
 ['linux','Linux Journey','Linux Journey','https://linuxjourney.com/'],
 ['postgres','PostgreSQL documentation','PostgreSQL Global Development Group','https://www.postgresql.org/docs/current/index.html'],
 ['spring','Spring guides','Spring','https://spring.io/guides'],
 ['kafka','Apache Kafka documentation','Apache Software Foundation','https://kafka.apache.org/documentation/'],
 ['nats','NATS documentation','NATS','https://docs.nats.io/'],
 ['rabbit','RabbitMQ documentation','RabbitMQ','https://www.rabbitmq.com/docs'],
 ['docker','Docker documentation','Docker','https://docs.docker.com/'],
 ['k8s','Kubernetes documentation','Kubernetes','https://kubernetes.io/docs/home/'],
 ['owasp','OWASP Top 10','OWASP Foundation','https://owasp.org/www-project-top-ten/'],
 ['openapi','OpenAPI Specification','OpenAPI Initiative','https://spec.openapis.org/oas/latest.html'],
 ['sre','Google SRE books','Google','https://sre.google/books/'],
 ['bbc','What is computational thinking?','BBC Bitesize','https://www.bbc.co.uk/bitesize/guides/zp92mp3/revision/1'],
 ['ada','Ada Lovelace','Computer History Museum','https://www.computerhistory.org/babbage/adalovelace/'],
 ['history','Timeline: software and languages','Computer History Museum','https://www.computerhistory.org/timeline/software-languages/'],
 ['thinkpython','Think Python, 3rd edition','Allen B. Downey','https://allendowney.github.io/ThinkPython/'],
 ['truth','Truth table','Wikipedia','https://en.wikipedia.org/wiki/Truth_table'],
 ['truth-es','Tabla de verdad','Wikipedia','https://es.wikipedia.org/wiki/Tabla_de_verdad','es'],
 ['flowchart','Flowchart','Wikipedia','https://en.wikipedia.org/wiki/Flowchart'],
 ['boundary','Boundary-value analysis','Wikipedia','https://en.wikipedia.org/wiki/Boundary-value_analysis'],
 ['coupling','Reducing Coupling','Martin Fowler, IEEE Software','https://martinfowler.com/ieeeSoftware/coupling.pdf'],
 ['cohesion','Cohesion (computer science)','Wikipedia','https://en.wikipedia.org/wiki/Cohesion_(computer_science)'],
 ['javaoop','Objects, Classes, Interfaces, Packages, and Inheritance','Oracle, dev.java','https://dev.java/learn/oop/'],
 ['trouble','Effective Troubleshooting (Site Reliability Engineering)','Google','https://sre.google/sre-book/effective-troubleshooting/'],
 ['network','How does the Internet work?','MDN Web Docs','https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work'],
 ['dns','DNS','MDN Web Docs','https://developer.mozilla.org/en-US/docs/Glossary/DNS'],
 ['httpguide','Overview of HTTP','MDN Web Docs','https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview'],
 ['httpguide-es','Generalidades del protocolo HTTP','MDN Web Docs','https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Overview','es'],
 ['status','HTTP response status codes','MDN Web Docs','https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status'],
 ['primer','The System Design Primer','Donne Martin and contributors','https://github.com/donnemartin/system-design-primer'],
 ['cloudpatterns','Cloud design patterns','Microsoft Learn','https://learn.microsoft.com/en-us/azure/architecture/patterns/'],
 ['antipatterns','Performance antipatterns for cloud applications','Microsoft Learn','https://learn.microsoft.com/en-us/azure/architecture/antipatterns/'],
 ['javaapi','Java Platform API specification','Oracle','https://docs.oracle.com/en/java/javase/21/docs/api/index.html'],
 ['jls','Java Language Specification: Threads and Locks','Oracle','https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html'],
 ['gradle','Gradle User Manual','Gradle','https://docs.gradle.org/current/userguide/userguide.html'],
 ['maven','Maven Getting Started Guide','Apache Software Foundation','https://maven.apache.org/guides/getting-started/index.html'],
 ['slf4j','SLF4J user manual','SLF4J','https://www.slf4j.org/manual.html'],
 ['junit','JUnit User Guide','JUnit','https://docs.junit.org/current/user-guide/'],
 ['hibernate','Hibernate ORM documentation','Hibernate','https://hibernate.org/orm/documentation/'],
 ['quarkus','Quarkus guides','Quarkus','https://quarkus.io/guides/'],
 ['rfc9110','RFC 9110: HTTP Semantics','IETF','https://www.rfc-editor.org/rfc/rfc9110.html']
].map(([id,title,org,url,lang='en'])=>({id,title,org,url,lang}))

const status={},urls=[...new Set([...topics.flatMap(t=>t.links.map(l=>l.url)),...core.map(c=>c.url)])]
const site=u=>new URL(u).hostname.split('.').slice(-2).join('.')
await pool(urls,32,async url=>{
  try{
    // A deleted video still answers 200 on its page, so ask the video index instead.
    if(/youtube\.com\/watch|youtu\.be\//.test(url)){status[url]=(await get('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(url))).status;return}
    const r=await get(url,{headers:{'User-Agent':'Mozilla/5.0 (compatible; link-check)'}})
    const deep=new URL(url).pathname.length>1,landed=new URL(r.url).pathname
    // A redirect to another site's front page or blog index means the article is gone.
    status[url]=r.ok&&deep&&site(url)!==site(r.url)&&/^\/(blog\/?)?$/.test(landed)?'moved':r.status
    await r.body?.cancel()
  }catch(e){status[url]='failed'}
})
const checked=new Date().toISOString().slice(0,10)
for(const t of topics)for(const l of t.links)l.status=status[l.url]
for(const c of core)c.status=status[c.url]
writeFileSync('docs/journey/roadmap-source.json',JSON.stringify({sources:roads.map(([key,road],i)=>({key,url:'https://roadmap.sh/'+road,updated:maps[i].updatedAt,topics:nodes.filter(n=>n.key===key).length})),checked,topics,core},null,1)+'\n')

// Official documentation and long reads first, at most four per topic, verified links only.
const weight={official:0,book:1,opensource:2,article:3,course:4,video:5}
const pick=t=>t.links.filter(l=>l.status===200&&/^https:/.test(l.url)&&weight[l.kind]!=null).sort((a,b)=>weight[a.kind]-weight[b.kind]).slice(0,4).map(l=>[l.kind,l.title,l.url])
writeFileSync('hosted/public/resources.js',
 '// Generated by scripts/roadmap-refresh.mjs. Topic names and outbound links from roadmap.sh: '+roads.map(r=>r[1]).join(', ')+'.\n'+
 '// Only links that answered on the date below are listed. Do not edit by hand.\n'+
 'const roadmapSource='+JSON.stringify({checked,roads:roads.map(([key,road,title],i)=>[key,road,title,maps[i].updatedAt.slice(0,10)]),
   topics:topics.map(t=>[t.id,t.label,pick(t),t.roads]),
   core:Object.fromEntries(core.filter(c=>c.status===200).map(c=>[c.id,[c.title,c.org,c.url,c.lang]]))}).replaceAll('],["','],\n["')+'\n')
console.log(nodes.length+' roadmap entries, '+topics.length+' different topics, '+urls.length+' links, '+Object.values(status).filter(s=>s===200).length+' verified')
console.log('Without a verified link: '+(topics.filter(t=>!pick(t).length).map(t=>t.label).join(', ')||'none'))
