// Folder hints follow the learner's inventory. Each locator is independent of lesson progress.
const shelf = {
Joy:['The Joy of Kotlin','hosted','Pierre-Yves Saumont','the joy of kotlin'],
AndroidK:['Building Android Projects with Kotlin','hosted','Pankaj Kumar','building android projects with kotlin'],
HandsDS:['Hands-On Data Structures and Algorithms with Kotlin','hosted','Chandra Sekhar Nayak','hands on data structures and algorithms with kotlin'],
PatternsK:['Hands-On Design Patterns with Kotlin','hosted','Alexey Soshin','hands on design patterns with kotlin'],
GoF:['Design Patterns: Elements of Reusable Object-Oriented Software','architecture','Gamma, Helm, Johnson & Vlissides','design patterns elements of reusable'],
JS:['You Don’t Know JS: Scope & Closures','js/youDontKnowJSYetSeries','Simpson','you dont know js scope closures'],
CSS:['CSS Master','css','Brown','css master'],
Angular:['Angular in Action','angular','Wilken','angular in action','angular-in-action'],
Flutter:['Flutter in Action','flutter','Windmill','flutter in action','flutter-in-action'],
Node:['Node Cookbook','js/nodeJs','Griggs · 4th ed.','node cookbook fourth'],
Net:['UNIX Network Programming','linux/Networking','Stevens et al. · Vol. 1, 3rd ed.','unix network programming volume 1'],
Server:['NGINX Cookbook','server','Use your cookbook edition','nginx cookbook'],
Game:['Game Coding Complete','games','McShaffry & Graham · 4th ed.','game coding complete'],
Fn:['An Introduction to Functional Programming Through Lambda Calculus','lambda','Michaelson','an introduction to functional programming'],

K:['Kotlin in Action','kotlin','Jemerov & Isakova · 1st ed.','kotlin in action','kotlin-in-action'],
C:['Kotlin Coroutines by Tutorials','kotlin','Babić, Kordić & Srivastava · v3 numbering','kotlin coroutines by tutorials'],
D:['Data Structures & Algorithms in Kotlin','kotlin','Galata et al. · 2nd ed. numbering','data structures algorithms in kotlin'],
G:['Grokking Algorithms','algorithms','Bhargava','grokking algorithms','grokking-algorithms'],
A:['Algorithms','algorithms','Sedgewick & Wayne · 4th ed.','4th edition by robert sedgewick'],
J:['Java Concurrency in Practice','java/generics','Goetz et al.','java concurrency in practice'],
H:['Head First Design Patterns','architecture','Freeman & Robson','head first design patterns building'],
L:['Learning SQL','sql','Beaulieu','learning sql'],
P:['Pro Spring 6','java/Spring','Cosmina et al. · 6th ed.','pro spring 6'],
S:['Pro Spring Boot 3 with Kotlin','kotlin','Späth & Gutierrez','pro spring boot 3 with kotlin'],
E:['Effective Java','java/generics','Bloch · 3rd ed.','effective java'],
M:['Modern Java in Action','java/generics','Urma, Fusco & Mycroft','modern java in action','modern-java-in-action'],
R:['The Rust Programming Language','rust','Klabnik & Nichols · Rust 2018','the rust programming language'],
B:['Rust in Action','rust','McNamara','rust in action','rust-in-action'],
U:['Programming Rust','rust','Blandy et al. · 3rd ed. per filename','programming rust fast'],
T:['JUnit in Action','java/Testing','Tudose · 3rd ed.','junit in action'],
I:['Java Persistence with Hibernate','hibernate','Bauer, King & Gregory · 2nd ed.','java persistence with hibernate 2nd'],
F:['Kafka: The Definitive Guide','kafka','Shapira et al. · 2nd ed.','kafka the definitive guide real time data and stream processing at scale gwen'],
X:['Designing Data-Intensive Applications','architecture','Kleppmann · 1st ed.','designing data intensive applications'],
Y:['Clean Architecture','architecture','Martin','clean architecture'],
O:['The Go Programming Language','go','Donovan & Kernighan','the go programming language alan'],
N:['The Linux Command Line','linux','Shotts','the linux command line a complete'],
V:['Practical Vim','vim','Neil','practical vim'],
W:['Docker Deep Dive','docker','Poulton','docker deep dive'],
Q:['Discrete Mathematics and Its Applications','mathematics','Rosen','discrete mathematics and its applications kenneth'],
Z:['Cracking the Coding Interview','interviews','McDowell','coding interview'],
Arduino:['Arduino Cookbook','arduino','Margolis · 2nd ed.','arduino cookbook'],
Pi:['Raspberry Pi Cookbook','raspberryPi','Monk','raspberry pi cookbook'],
TS:['Effective TypeScript','js/typescript','Vanderkam · 62 items','effective typescript'],
API:['API Design Patterns','restAndServices','Geewax','api design patterns by jj'],
Git:['Mastering Git','git','Ahmad & Belanger','mastering git'],
Web:['Spring in Action','java/Spring','Walls · 5th ed.','spring in action 5th edition','spring-in-action-fifth-edition']
}
const routeText=`K|§2.1 · Functions and variables|Variables|Declare attempts with val. Predict the product type before changing fee to 20L.|2
K|§2.1 · Expression bodies, then §2.5 · Exceptions|expression body|Convert the expression into a block. Explain why a negative count never reaches multiplication.|2
K|§2.3 · Choices with when|when|Write two overlapping conditions. Reverse them and predict the result for zero.|2
K|§6.1 · Nullability and fallback values|Elvis|Trace null, zero and a positive amount. Explain which cases evaluate the fallback.|6
K|§2.4 · Loops, then §6.3 · Collections|read-only|Sum the positive amounts twice. Show that the source list has not changed.|2
G|Ch. 5 · Hash tables|hash function|Count three repeated IDs by hand. Explain why a lookup avoids scanning the previous IDs.|5
D|Ch. 4 · Stack data structures|stack|Draw the stack after each character of ([)]. Identify the first impossible closing symbol.
D|Ch. 11 · Binary search|binary search|Trace [1,3,3] with target 3. Adapt ordinary binary search to keep the first matching index.
A|§1.4 · Analysis of algorithms, exercise 1.4.15|3-sum|Start with the 2-sum part. Prove why moving one endpoint eliminates a whole set of pairs.
K|§4.3 · Generated methods and data classes|data classes|Compare two Money values, then copy one. Explain what happens to a nested mutable list.|4
K|§4.1 · Interfaces, then §4.3 · Delegation|interfaces|Define RateSource. Supply a fake and name the one change needed to swap it out.|4
K|§5.1 and §5.2 · Lambdas and collection operations|filter|Write down the list after each operation. Check how many times the mapper runs.|5
K|§8.1 · Function types and parameters|function types|Write the type of the pricing rule before implementing two interchangeable rules.|8
K|§5.2 · Collection operations and grouping|groupBy|Draw the rows after filtering, deduplication and grouping. Explain why the order matters.|5
C|Ch. 3 · Coroutine builders and jobs|Job|Draw a parent and two children. Mark the earliest instant the parent can return.
C|Ch. 5 · Async and await|async|Predict the finish time for delays of 100 and 200 ms. Compare both modes in Visualizer.
C|Ch. 3 · Managing jobs, then Ch. 4 · Suspension|cancel|Cancel during the second delay. Explain how cleanup still executes and what join waits for.
J|§3.1 · Visibility, especially §3.1.4|volatile|Draw a writer and a reader of a stop flag. Explain why visibility alone cannot protect count++.
J|§2.2 · Atomicity, then §15.2 · Compare-and-swap|race conditions|Interleave two reads before either write. Compare the result with an atomic increment.
J|§10.1 · Deadlock, especially lock ordering|lock ordering|Draw the wait cycle for opposite transfers. Remove the cycle by imposing one order.
H|Ch. 1 · Encapsulating interchangeable behavior|Strategy|Extract discount calculation. Add a new policy without changing checkout.
H|Ch. 2 · One-to-many notifications|Observer|Unsubscribe a listener during delivery. Predict who receives the next event.
L|Ch. 4 · Filtering, then Ch. 8 · Grouping and aggregates|HAVING|Cross out failed rows before grouping. Decide whether a total of exactly 100 passes.
L|Ch. 10 · Outer joins, with Ch. 8 on COUNT|outer joins|Draw a user with no payments. Compare COUNT(*) with COUNT(p.id) on the joined row.
P|Ch. 3 · Inversion of control and dependency injection|constructor injection|Build a service with a fake repository without starting Spring. Identify who constructs each object.
S|Ch. 3 · Web development, pp. 75–131 · Ch. 4 · SQL access, pp. 133–182 · Ch. 8 · Testing, pp. 343–379|Web Development|Read only the controller, query and testing examples. Trace an unknown user and a known user with no payments.
E|Ch. 4, Item 17 and Ch. 8, Item 50 · Immutability and defensive copies|defensive copies|Apply the copying principle to a Java record. Mutate the source list and compare both objects.
M|§6.2 and §6.3 · Summarizing and grouping|groupingBy|Translate the Kotlin payment summary to a Java collector. Test both on the same paid rows.|6
J|§6.2 · Executors and §6.3 · Parallel work within a task|Future|Draw four tasks on two workers. Mark result retrieval, exceptions and shutdown separately.
R|§4.1–4.3 · Ownership, borrowing and slices|References and Borrowing|Call byte_len twice on the same string. Explain why the original is still valid.
R|§6.1–6.2 · Enums and match|Option|Trace Some(0) and None through an exhaustive match. Explain why they differ.
R|§9.2 · Recoverable errors|propagating errors|Desugar ? into a match. Identify which inputs are skipped when parsing fails.
B|§5.2.1 · Byte order|endianness|Decode [1,0] in both byte orders by hand. Explain the result of a one-byte input.|5
R|§16.1–16.2 · Threads and message passing|message passing|Draw two producers and a single ledger owner. Mark when the final sender disappears.`
const extras=`Kotlin and the JVM|D|Ch. 2 · Complexity|time complexity|Count the comparisons in a linear scan and in binary search for 16 values.
Kotlin and the JVM|K|§5.3 · Lazy collection operations|sequences|Compare eager and lazy pipelines with take(1). Count each predicate call.|5
Kotlin and the JVM|T|Index · JUnit Jupiter test inputs|parameterized tests|Turn three payment edge cases into one parameterized test.
Kotlin and the JVM|J|Ch. 12 · Testing concurrent programs|testing for correctness|Use a barrier to reproduce the lost update without sleeping.
Backend and data|S|Spring Data, pp. 183–254|Spring Data|Replace the fake repository with a persistent implementation. Keep the service test unchanged.
Backend and data|Web|§6.1 · REST controllers|RestController|Compare the Java endpoint with the Kotlin controller. Use the newer Kotlin book for Boot 3 setup.|6
Backend and data|I|Index · Fetch strategies|fetching|Count SQL statements while loading ten users and their payments. Eliminate redundant reads.
Backend and data|L|Ch. 12 · Transactions|rollback|Force a transfer to fail halfway through. Check both balances after rollback.
Backend and data|F|Ch. 3 · Producers, then Ch. 4 · Consumers|consumer groups|Publish a payment event keyed by account. Predict which consumer can process its next event.
Backend and data|X|Ch. 7 · Transactions, then Ch. 11 · Stream processing|idempotence|Simulate delivery of one payment twice. Explain where the deduplication record belongs.
Backend and data|Y|Ch. 22 · The clean architecture|dependency rule|Draw which packages can depend on the HTTP controller, service and SQL adapter.
Backend and data|API|Index · Request design|pagination|Design a paginated payment history. Describe how to avoid losing a row when new records arrive.
Rust and systems|U|Index · Thread communication|channels|Compare the channel example with your ledger. Test a bounded channel with a slow receiver.
Rust and systems|O|Ch. 8 · Goroutines and channels, then Ch. 9 · Shared memory|channels|Port the ledger to Go. Compare channel closure and synchronization with Rust.
Rust and systems|Arduino|Ch. 4 · Serial communication|Serial|Emit a sequence number and sensor value over serial. Write down the record format.
Rust and systems|Pi|Index · Serial communication|serial port|Read the sensor stream and flag missing sequence numbers.
Tools and interviews|N|Ch. 6 · Redirection|pipelines|Count failed payments in a log using a pipeline. Explain stdin and stdout.
Tools and interviews|V|Ch. 1 · The Vim way|dot command|Repeat one small edit across three test cases.
Tools and interviews|Git|Index · Branching|merge conflicts|Resolve conflicting changes to one test in a disposable repository.
Tools and interviews|W|Index · Container images|Dockerfile|Containerize the API. Rebuild after a code change and inspect which layers are reused.
Tools and interviews|Q|Index · Proof techniques|mathematical induction|Prove that the binary search interval strictly shrinks after every iteration.
Tools and interviews|Z|Ch. 1 · Arrays and strings|arrays and strings|Solve a duplicate detection problem twice and explain the time and memory tradeoff.
Tools and interviews|TS|Item 1 · TypeScript and JavaScript|relationship|Model a nullable API field in TypeScript and compare the runtime checks with Kotlin.
Web and mobile|JS|Ch. 5 · Scope closure|closure|Build two independent counters and explain which binding each callback retains.
Web and mobile|CSS|Index · Selectors|specificity|Style an overdue exercise. Predict which of two competing rules wins.
Web and mobile|Angular|Ch. 4 · Component basics|component|Split the curriculum into list and lesson components. Write down what data crosses the boundary.|4
Web and mobile|Flutter|Ch. 4 · Widgets and layout|layout|Sketch a mobile exercise card as a widget tree before implementing it.|4
Web and mobile|Node|Index · Streams|streams|Read a payment CSV in chunks and explain why the whole file need not fit in memory.
Networks and deployment|Net|Ch. 4 · Basic TCP sockets|connect|Draw a client and server from socket creation through close.
Networks and deployment|Server|Index · Reverse proxy|proxy_pass|Draw the route from a browser through NGINX to a Spring controller.
Programming foundations|Fn|Index · Evaluating expressions|reduction|Substitute an argument into a lambda by hand. Compare with invoking a Kotlin function value.
Programming foundations|Game|Index · Updating state|game loop|Separate input, update and rendering in a small simulation. Explain how replay depends on deterministic updates.`
const readings=routeText.split('\n').map((row,i)=>[modules[lessons[i].m],...row.split('|')]).concat(extras.split('\n').map(r=>r.split('|')))
const readKey=(globalThis.accountPrefix||'')+'codepath-read-v1',finished=new Set(JSON.parse((globalThis.progressStore||localStorage).getItem(readKey)||'[]'))
let routeFilter='',bookFilter=''
function markRead(i,checked){
if(checked)finished.add(i);else finished.delete(i)
;(globalThis.progressStore||localStorage).setItem(readKey,JSON.stringify([...finished]))
if(page===3){updateReadingCount();document.querySelectorAll('[data-read="'+i+'"]').forEach(box=>box.checked=checked)}
}
function updateReadingCount(){
let n=lessons.filter(l=>finished.has(l.i)).length
$('#readcount').textContent=n+' of '+lessons.length+' core readings · '+(finished.size-n)+' extensions'
$('#readmeter').value=n
}
// Fetch only on demand. Keep the original reading indices stable for saved progress.
const hostedFiles = {
  "Joy": "The Joy of Kotlin (Pierre-Yves Saumont) (Z-Library).pdf",
  "K": "Kotlin in Action (Dmitry Jemerov, Svetlana Isakova) (Z-Library).pdf",
  "AndroidK": "Building Android Projects with Kotlin Use Android SDK, Jetpack, Material Design, and JUnit to Build Android and JVM Apps That… (Pankaj Kumar) (Z-Library).pdf",
  "D": "Data Structures Algorithms in Kotlin Implementing Practical Data Structures in Kotlin (raywenderlich Tutorial Team, Irina Galata etc.) (Z-Library).pdf",
  "HandsDS": "Hands-On Data Structures and Algorithms with Kotlin (Chandra Sekhar Nayak) (Z-Library).pdf",
  "PatternsK": "Hands-on Design Patterns with Kotlin Build scalable applications using traditional, reactive, and concurrent design patterns… (Alexey Soshin) (z-library.sk, 1lib.sk, z-lib.sk).pdf"
}
function hostedURL(k){
 return Object.hasOwn(hostedFiles,k)
   ? 'https://raw.githubusercontent.com/cmarin001/Codepath/main/hosted/'+encodeURIComponent(hostedFiles[k]) : ''
}
// Alternative books use their own search terms, never the assigned edition's section numbers.
const companionBooks = {
 0:{Joy:'variables'}, 1:{Joy:'functions'}, 2:{Joy:'when'}, 3:{Joy:'null'},
 4:{Joy:'lists',HandsDS:'arrays'}, 5:{HandsDS:'hash',D:'hash tables'},
 6:{HandsDS:'stack'}, 7:{HandsDS:'binary search'}, 8:{HandsDS:'arrays'},
 9:{Joy:'immutability'}, 10:{PatternsK:'delegation'}, 11:{Joy:'map'},
 12:{Joy:'higher-order functions'}, 13:{Joy:'fold'},
 14:{AndroidK:'coroutines'}, 15:{PatternsK:'async'}, 16:{AndroidK:'cancellation'},
 20:{PatternsK:'strategy'}, 21:{PatternsK:'observer'}, 25:{AndroidK:'JUnit'}
}
function pdfLink(k,i=''){
 const label=typeof preferences!=='undefined'&&preferences.values.language==='es'?'Leer en el libro':'Read in book'
 const button=(book,text)=>`<button type="button" class="purple localfile" data-book="${book}" data-reading="${i}">${esc(text)}</button>`
 const primary=button(k,label+(hostedURL(k)?' · '+shelf[k][0]:''))
 if(i===''||!companionBooks[i])return primary
 const more=typeof preferences!=='undefined'&&preferences.values.language==='es'?'Lectura complementaria':'Related reading'
 return primary+'<div class="small">'+more+'</div>'+Object.keys(companionBooks[i]).map(book=>button(book,shelf[book][0])).join(' ')
}
function reading(i,detail=false){
let [path,k,location,term,goal,ch]=readings[i], [name,folder,author,,url]=shelf[k]
let title=lessons[i]?.title||term[0].toUpperCase()+term.slice(1)
let link=url&&ch?'https://livebook.manning.com/book/'+url+'/chapter-'+ch:k==='A'?'https://algs4.cs.princeton.edu/14analysis/':k==='S'?'https://link.springer.com/book/10.1007/979-8-8688-1131-9':k==='J'?'https://jcip.net/contents.html':k==='R'?'https://doc.rust-lang.org/book/'+({29:'ch04-02-references-and-borrowing',30:'ch06-02-match',31:'ch09-02-recoverable-errors-with-result',33:'ch16-02-message-passing'}[i])+'.html':''
return `<article class="reading ${detail?'block':'card pad'}">${detail?'':'<div class=eyebrow>'+esc(path)+'</div><h3>'+(lessons[i]?(i+1)+'. ':'')+esc(title)+'</h3>'}
<b>${esc(name)}</b><div class=small>${esc(author)} · Folder <code>${esc(folder)}</code></div>
<div class=locator>${esc(location)}</div><div class=small>Find in book <code>${esc(term)}</code></div>
<div data-local="${k}">${pdfLink(k,i)}</div>
${link?'<a href="'+link+'" target="_blank" rel="noopener">'+(k==='R'?'Current online edition':k==='J'||k==='S'?'Publisher contents':'Online chapter')+'</a>':''}
<p><b>After reading</b> · ${esc(goal)}</p><div class="flex between wraptext"><label><input type=checkbox data-read="${i}" ${finished.has(i)?'checked':''} onchange="markRead(${i},this.checked)"> Reading complete</label>${!detail&&lessons[i]?'<button class="outline" onclick="practice('+i+')">Practice</button>':''}</div></article>`
}
function readingList(){
 globalThis.libraryView?.refresh()
let old=''
$('#readingList').innerHTML=readings.map(([p,k],i)=>{
if((routeFilter&&routeFilter!==p)&&(routeFilter!=='core'||!lessons[i])||bookFilter&&k!==bookFilter&&!companionBooks[i]?.[bookFilter])return ''
let head=p===old?'':'<h2 class=heading>'+esc(p)+'</h2>';old=p;return head+reading(i)
}).join('')||'<p>No readings match both filters. Clear a filter to see more.</p>'
}
function readingHome(){
return `<section class="card pad readingHead"><h2>Read alongside your exercises</h2>
<p>Try the problem for 5 minutes. Read the indicated section for 15–20 minutes. Close the book, explain the idea and test your solution. Finish the 34 core readings in order, then choose an extension.</p>
<p class=small>Use the folder and search term to find your copy. Section numbers follow the stated editions. If yours differs, search by topic. Online previews may require access. Printed page numbers can differ from PDF positions.</p>
<div id="personalShelf" translate="no"></div>
<div class="flex wraptext selectors"><label>Topic<select onchange="routeFilter=this.value;readingList()"><option value="">All topics</option><option value=core ${routeFilter==="core"?"selected":""}>Core route</option>${[...new Set(readings.map(r=>r[0]))].map(p=>'<option value="'+esc(p)+'" '+(p===routeFilter?'selected':'')+'>'+esc(p)+'</option>').join('')}</select></label>
<label>Book<select onchange="bookFilter=this.value;readingList()"><option value="">All books</option>${Object.entries(shelf).sort((a,b)=>a[1][0].localeCompare(b[1][0])).map(([k,b])=>'<option value="'+k+'" '+(k===bookFilter?'selected':'')+'>'+esc(b[0])+'</option>').join('')}</select></label>
<button class=purple onclick="routeFilter=bookFilter='';render()">Clear filters</button></div></section><div id=readingList></div>`
}
