// Reads the live roadmap.sh/backend topics, checks every linked resource and rewrites the catalogue.
// Run by hand: node scripts/roadmap-refresh.mjs. Topic descriptions are deliberately not copied.
import {writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const get=(url,options={})=>fetch(url,{signal:AbortSignal.timeout(15000),...options})
const pool=async(items,size,work)=>{let i=0;await Promise.all(Array.from({length:size},async()=>{while(i<items.length)await work(items[i++])}))}
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')

const map=await(await get('https://roadmap.sh/backend.json')).json()
const tree=(await(await get('https://api.github.com/repos/kamranahmedse/developer-roadmap/git/trees/master?recursive=1')).json()).tree.map(x=>x.path)
const topics=map.nodes.filter(n=>['topic','subtopic'].includes(n.type)).map(n=>({id:n.id,label:n.data.label}))
await pool(topics,12,async t=>{
  const file=tree.find(p=>p.startsWith('roadmaps/backend/content/')&&p.endsWith('@'+t.id+'.md'))
  const name=file?file.split('/').pop().slice(0,-3):slug(t.label)+'@'+t.id
  const page=await get('https://roadmap.sh/backend/'+name+'.json')
  t.links=page.ok?((await page.json()).resources||[]).map(r=>({kind:r.type,title:r.title.trim(),url:r.url})):[]
})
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
writeFileSync('docs/journey/roadmap-source.json',JSON.stringify({source:'https://roadmap.sh/backend',roadmapUpdated:map.updatedAt,checked,topics,core},null,1)+'\n')

// Official documentation and long reads first, at most four per topic, verified links only.
const weight={official:0,book:1,opensource:2,article:3,course:4,video:5}
const pick=t=>t.links.filter(l=>l.status===200&&/^https:/.test(l.url)&&weight[l.kind]!=null).sort((a,b)=>weight[a.kind]-weight[b.kind]).slice(0,4).map(l=>[l.kind,l.title,l.url])
writeFileSync('hosted/public/resources.js',
 '// Generated by scripts/roadmap-refresh.mjs. Topic names and outbound links from https://roadmap.sh/backend.\n'+
 '// Only links that answered on the date below are listed. Do not edit by hand.\n'+
 'const roadmapSource='+JSON.stringify({checked,updated:map.updatedAt.slice(0,10),
   topics:topics.map(t=>[t.id,t.label,pick(t)]),
   core:Object.fromEntries(core.filter(c=>c.status===200).map(c=>[c.id,[c.title,c.org,c.url,c.lang]]))}).replaceAll('],["','],\n["')+'\n')
console.log(topics.length+' topics, '+urls.length+' links, '+Object.values(status).filter(s=>s===200).length+' verified')
console.log('Without a verified link: '+(topics.filter(t=>!pick(t).length).map(t=>t.label).join(', ')||'none'))
