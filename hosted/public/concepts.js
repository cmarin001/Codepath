// The core concepts: one list that joins every idea with its roadmap topic and with the game levels where it is played.
// It is written by hand, so scripts/roadmap-refresh.mjs never touches it. tests/concepts.cjs checks that every link is real.
const coreConcepts=(()=>{
const pg='https://www.postgresql.org/docs/current/',rfc='https://www.rfc-editor.org/rfc/rfc',man='https://man7.org/linux/man-pages/'
// Topics that roadmap.sh does not list under their own name: [topic, kind, title, address, ...]
const fresh=[
['Two Pointers','article','Two Pointers · USACO Guide','https://usaco.guide/silver/two-pointers'],
['Sliding Window','article','Sliding Window · USACO Guide','https://usaco.guide/gold/sliding-window'],
['Fast and Slow Pointers','article','Tortoise and Hare Algorithm · cp-algorithms','https://cp-algorithms.com/others/tortoise_and_hare.html'],
['Prefix Sum','article','Introduction to Prefix Sums · USACO Guide','https://usaco.guide/silver/prefix-sums'],
['Top K Elements','official','PriorityQueue (Java SE 21)','https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html','article','Priority Queues · USACO Guide','https://usaco.guide/silver/priority-queues'],
['Union Find','article','Disjoint Set Union · cp-algorithms','https://cp-algorithms.com/data_structures/disjoint_set_union.html'],
['Intervals','article','Greedy Algorithms with Sorting · USACO Guide','https://usaco.guide/silver/greedy-sorting'],
['Dynamic Programming','article','Introduction to Dynamic Programming · cp-algorithms','https://cp-algorithms.com/dynamic_programming/intro-to-dp.html','article','Introduction to DP · USACO Guide','https://usaco.guide/gold/intro-dp'],
['Consistent Hashing','article','Consistent hashing · Wikipedia','https://en.wikipedia.org/wiki/Consistent_hashing'],
['SELECT and WHERE','official','SELECT · PostgreSQL',pg+'sql-select.html'],
['NULL in SQL','official','Comparison Functions and Operators · PostgreSQL',pg+'functions-comparison.html'],
['DISTINCT','official','Select Lists · PostgreSQL',pg+'queries-select-lists.html'],
['LIMIT and OFFSET','official','LIMIT and OFFSET · PostgreSQL',pg+'queries-limit.html'],
['GROUP BY','official','Aggregate Functions · PostgreSQL',pg+'tutorial-agg.html'],
['HAVING','official','Table Expressions · PostgreSQL',pg+'queries-table-expressions.html'],
['JOIN','official','Joins Between Tables · PostgreSQL',pg+'tutorial-join.html'],
['Subqueries','official','Subquery Expressions · PostgreSQL',pg+'functions-subquery.html'],
['Common Table Expressions','official','WITH Queries · PostgreSQL',pg+'queries-with.html'],
['Set Operations','official','UNION, INTERSECT, EXCEPT · PostgreSQL',pg+'queries-union.html'],
['INSERT','official','Inserting Data · PostgreSQL',pg+'dml-insert.html'],
['UPDATE','official','Updating Data · PostgreSQL',pg+'dml-update.html'],
['DELETE','official','Deleting Data · PostgreSQL',pg+'dml-delete.html'],
['Window Functions','official','Window Functions · PostgreSQL',pg+'tutorial-window.html'],
['Cursors','official','Cursors · PostgreSQL',pg+'plpgsql-cursors.html','official','PL/SQL Static SQL · Oracle','https://docs.oracle.com/en/database/oracle/oracle-database/23/lnpls/static-sql.html'],
['Database Management','official','Managing Databases · PostgreSQL',pg+'managing-databases.html'],
['Database per Service','article','Pattern: Database per service · microservices.io','https://microservices.io/patterns/data/database-per-service.html'],
['Saga','article','Pattern: Saga · microservices.io','https://microservices.io/patterns/data/saga.html'],
['Docker','official','Docker overview','https://docs.docker.com/get-started/docker-overview/'],
['Kubernetes','official','Kubernetes overview','https://kubernetes.io/docs/concepts/overview/','official','Learn Kubernetes Basics','https://kubernetes.io/docs/tutorials/kubernetes-basics/'],
['IP Addressing','official','RFC 1918: Private addresses',rfc+'1918'],
['Subnetting','official','RFC 4632: CIDR',rfc+'4632'],
['ARP and MAC Addresses','official','RFC 826: ARP',rfc+'826'],
['DHCP','official','RFC 2131: DHCP',rfc+'2131'],
['NAT','official','RFC 3022: Traditional NAT',rfc+'3022'],
['Routing','official','RFC 1812: Requirements for IPv4 routers',rfc+'1812'],
['Firewalls','official','nftables wiki','https://wiki.nftables.org/wiki-nftables/index.php/Main_Page'],
['VPN','official','WireGuard','https://www.wireguard.com/'],
['File Systems and Mounts','official','mount(8)',man+'man8/mount.8.html','official','hier(7): the directories of the system',man+'man7/hier.7.html'],
['Users and Groups','official','useradd(8)',man+'man8/useradd.8.html','official','passwd(5)',man+'man5/passwd.5.html'],
['Services','official','systemctl(1)',man+'man1/systemctl.1.html']
]
// Each group: its name and lines of concept | roadmap topics, separated by ; | game levels.
const groups=[
['Data structures and algorithms|Estructuras de datos y algoritmos',`
Two pointers|Two Pointers|motiff-w14-001 motiff-w14-021 motiff-w14-041
Sliding window|Sliding Window|motiff-w14-004 motiff-w14-023 motiff-w14-042
Fast and slow pointers|Fast and Slow Pointers|motiff-w14-007 motiff-w14-025 motiff-w14-045
Binary search|Binary Search|motiff-w10-006 motiff-w10-027 motiff-w10-053
Prefix sum|Prefix Sum|motiff-w14-009 motiff-w14-026 motiff-w14-047
Stack and queue|Stack;Queue|motiff-w14-011 motiff-w14-012 motiff-w14-028 motiff-w14-030
Heap and top K|Heap;Top K Elements|motiff-w14-014 motiff-w14-031 motiff-w14-052
Trees and graphs|Tree;Graph;Breadth First Search;Depth First Search|motiff-w14-016 motiff-w14-033 motiff-w10-048 motiff-w10-049
Union find|Union Find|motiff-w14-017 motiff-w14-036 motiff-w14-055
Intervals|Intervals|motiff-w14-018 motiff-w14-037 motiff-w14-057
Backtracking|Backtracking Problems|motiff-w14-019 motiff-w14-039 motiff-w10-057
Dynamic programming|Dynamic Programming|motiff-w14-020 motiff-w14-040 motiff-w10-077`],
['System design|Diseño de sistemas',`
Load balancing|Load Balancers|era-w1-021 era-w10-002 era-w10-005
Caching|Caching|era-w1-036 era-w6-004 era-w6-012
Sharding|Sharding Strategies|era-w5-048 era-w5-073 era-w10-011
Replication|Data Replication|era-w1-084 era-w5-081 era-w10-031
CAP theorem|CAP Theorem|era-w8-044 era-w5-095 era-w8-096
Message queues|Message Brokers;Task Queues|era-w1-026 era-w7-026
API gateway|API Gateways|era-w4-009 era-w4-015 era-w16-029
CDN|Content Delivery Networks|era-w1-023 era-w4-013 era-w6-020
Rate limiting|Rate Limiting|era-w4-029 era-w4-089
Consistent hashing|Consistent Hashing|era-w5-052 era-w10-021 era-w10-047
Microservices|Microservices|era-w9-001 era-w9-004
SQL and NoSQL|SQL vs NoSQL|era-w5-021 era-w5-030 era-w5-010`],
['SQL',`
Queries|SELECT and WHERE;NULL in SQL;Subqueries;Common Table Expressions;Set Operations|case-bread case-level-1 case-level-501
GROUP BY|GROUP BY|case-level-201
HAVING|HAVING|case-level-202
Joins|JOIN|case-level-301 case-vans
DISTINCT|DISTINCT|case-level-2
LIMIT|LIMIT and OFFSET|case-level-101
INSERT|INSERT|case-plates case-level-1201
UPDATE|UPDATE|case-plates case-level-1202
DELETE|DELETE|case-plates case-level-1203
Database management|Database Management;Database Indexes;Views;Transactions|case-shelves case-level-1301
Cursors|Cursors|case-thread case-level-1401
Window functions|Window Functions|case-alibi case-level-702 case-level-801`],
['API concepts|Conceptos de API',`
REST|REST;REST Principles|era-w16-001 era-w4-038
GraphQL|GraphQL|era-w16-013 era-w16-014 era-w16-015
HTTP methods|HTTP Methods|era-w16-002 era-w4-008
Status codes|HTTP Status Codes|era-w16-003 era-w4-034 rift-w3-013
Authentication|Authentication|era-w12-001 era-w12-003 era-w16-004
Authorization|Authorization|era-w12-002 era-w12-006 era-w16-016
JWT and OAuth|JWT;OAuth|era-w16-004 era-w16-005 era-w12-026
Rate limiting|Rate Limiting;Throttling|era-w4-029 era-w4-043
Pagination|Pagination|era-w16-006 era-w4-031 era-w5-065
Versioning|Versioning Strategies|era-w16-008 era-w4-086 era-w4-090
Idempotency|Idempotent Operations|era-w16-007 era-w4-018 era-w4-028
HTTP caching|HTTP Caching|era-w16-017 era-w6-033
Webhooks|Webhooks vs Polling|era-w16-009 era-w16-010 era-w4-040
WebSockets|WebSockets|era-w16-011 era-w16-012 era-w4-044`],
['Microservices|Microservicios',`
Service discovery|Service Discovery|era-w16-018 era-w16-019
API gateway|API Gateways;Gateway Routing|era-w16-029 era-w4-009
Load balancing|Load Balancing Algorithms|era-w10-002 era-w10-008 era-w10-043
Circuit breaker|Circuit Breaker|era-w16-028 era-w9-032 era-w1-086
Message queues|Messaging;Publisher/Subscriber|era-w7-026 era-w1-026
Database per service|Database per Service|era-w16-020 era-w9-015
Saga|Saga;Compensating Transaction|era-w16-021 era-w9-010 era-w9-084
CQRS|CQRS|era-w16-022 era-w3-083 era-w8-056
Event sourcing|Event Sourcing|era-w16-023 era-w16-024 era-w7-080
Docker|Docker|era-w16-025 era-w13-001 era-w13-002
Kubernetes|Kubernetes|era-w16-026 era-w13-012 era-w13-003
Observability and metrics|Observability;Monitoring;Instrumentation|era-w16-027 era-w13-029 era-w9-058`],
['Computer networks|Redes de computadoras',`
OSI and TCP/IP models|OSI and TCP/IP Models|rift-w3-001 rift-w3-002 rift-w3-003
IP addressing|IP Addressing;ARP and MAC Addresses|rift-w3-006
Subnetting|Subnetting|rift-w3-007 rift-w3-008 rift-w3-009
DNS|DNS and how it works?|rift-w3-011 rift-w3-012 era-w4-003 era-w4-005
HTTP and HTTPS|What is HTTP?;HTTPS|rift-w3-013 rift-w3-014 era-w4-021
TCP and UDP|TCP;UDP|rift-w3-004 rift-w3-005 era-w4-006
DHCP|DHCP|rift-w3-015 rift-w3-016
NAT|NAT|rift-w3-018
Routing|Routing|rift-w3-017
Firewalls|Firewalls|rift-w3-019 rift-w1-083
VPN|VPN|rift-w3-020`],
['Linux',`
File systems|File Systems and Mounts;Files and Directories|rift-w2-002 rift-w2-003
Permissions|File Permissions|rift-w2-004 rift-w2-005 rift-w1-011
Processes|Process Management|rift-w2-006
Users and groups|Users and Groups;File Ownership|rift-w2-001 rift-w2-009
Shell scripting|Bash Script Anatomy;Running Shell Scripts|rift-w2-015
Package managers|Package Management|rift-w2-018
Networking|Network Diagnostics|rift-w3-006 rift-w3-010 rift-w2-008
Cron jobs|Scheduled Tasks: cron, at and systemd|rift-w2-016 rift-w2-017
SSH|ssh|rift-w2-019
Pipes and redirects|Pipes;Redirection|rift-w2-011 rift-w2-014
grep, sed and awk|grep;sed;awk|rift-w2-011 rift-w2-012 rift-w2-013
Services|Services|rift-w2-007 rift-w2-008`]
].map(([name,lines])=>({name,concepts:lines.trim().split('\n').map(l=>{const [name,topics,play]=l.split('|');return {name,topics:topics.split(';'),play:play?play.split(' '):[]}})}))

roadmapSource.roads.push(['x','','Core concepts','2026-12-24'])
for(const [name,...l] of fresh)roadmapSource.topics.push(['core',name,Array.from({length:l.length/3},(_,i)=>l.slice(i*3,i*3+3)),'x'])
const play={}
for(const c of groups.flatMap(g=>g.concepts))for(const t of c.topics){
 const topic=roadmapSource.topics.find(x=>x[1]===t);if(!topic)throw Error('No topic '+t)
 if(!topic[3].includes('x'))topic[3]+='x'
 play[t]=[...new Set([...(play[t]||[]),...c.play])]
}
// era-w4-038 → "Designing the New Era 4 · 38"
const games={era:'Designing the New Era|Diseñar la nueva era',motiff:'The Coding Adventure|La aventura del código',rift:'The Fractured Timeline|La línea del tiempo rota',case:'The Erased Archive|El archivo borrado'}
function label(ref){
 const [,game,rest]=/^(era|motiff|rift|case)-(.+)$/.exec(ref),m=/^w(\d+)-(\d+)$/.exec(rest)||/^level-()(\d+)$/.exec(rest)
 return games[game].split('|').map(n=>n+(m?' '+(m[1]?m[1]+' · ':'')+(+m[2]):'')).join('|')
}
return {groups,play:t=>play[t]||[],label}
})()
globalThis.coreConcepts=coreConcepts
