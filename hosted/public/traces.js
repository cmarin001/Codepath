const examples={
0:['3,20','0,20'],1:['12,3','12,-1'],2:['-1','0','5'],3:['null','0'],4:['2,-3,4',''],5:['a,b,a,c,a',''],6:['([])','([)]',']','(('],7:['1,3,3,5,7,9,12,16','1,3,3',''],8:['1,2,4,5,9','4,4','4'],11:['-1,2,3',''],31:['2,3','2,x'],32:['1,0','255,255','9']}
function trace(i,input,target,alt=0){
let code=[],steps=[],a=[],vars={}
function program(s){code=s.split('|')}
function hit(line,why,changes={},focus=[],actor='',ms=null){
Object.assign(vars,changes)
steps.push({line,why,vars:{...vars},a:[...a],focus,actor,ms})
}
function check(ok,message){if(!ok)throw Error(message)}
if(i in examples){
let raw=input.trim()?input.split(',').map(x=>x.trim()):[]
check(raw.length<=16&&input.length<=65,'Use at most 16 items and 65 characters.')
if(i===6){check(/^[()[\]]{0,16}$/.test(input),'Enter up to 16 parentheses or square brackets.');a=[...input]}
else if(i===5||i===31){check(raw.every(x=>/^[a-zA-Z0-9-]{1,6}$/.test(x)),'Use short IDs or numbers, separated by commas.');a=raw}
else if(i===3&&input.trim()==='null')a=[null]
else{check(raw.every(x=>/^-?\d{1,4}$/.test(x)),'Use comma-separated integers from −9999 to 9999.');a=raw.map(Number)}
if(i<4)check(a.length===(i<2?2:1),'Expected '+(i<2?'two integers.':'one value.'))
if(i===7||i===8){check(a.every((x,j)=>!j||x>=a[j-1]),'Sort the values in ascending order first.');check(/^-?\d{1,5}$/.test(target),'Enter a whole number for the target.');target=Number(target);vars.target=target}
}
let [x,y]=a
switch(i){
case 0:
program('val attempts = '+x+'|val fee = '+y+'|println(attempts * fee)')
hit(1,'Kotlin infers Int from the literal. The binding cannot be reassigned.',{attempts:x},[0])
hit(2,'Bind the fee before using it in the expression.',{fee:y},[1])
hit(3,x+' × '+y+' is evaluated before println writes the result.',{output:x*y},[0,1]);break
case 1:
program('fun total(cents: Int, count: Int) = run {|    require(count >= 0)|    cents * count|}|total('+x+', '+y+')')
hit(5,'Bind the arguments in parameter order.',{cents:x,count:y})
hit(2,y<0?'The guard fails. Execution stops before multiplication.':'Zero is allowed. Continue into the expression.',{guard:y>=0,...(y<0?{error:'IllegalArgumentException'}:{})},[1])
if(y>=0)hit(3,'The last expression supplies the return value.',{result:x*y});break
case 2:
program('val balance = '+x+'|when {|    balance < 0 -> "debt"|    balance == 0 -> "empty"|    else -> "credit"|}')
hit(1,'Read the balance once.',{balance:x})
hit(3,x<0?'Negative balance matches. Skip the remaining checks.':'Nonnegative balance. Try the next branch.',x<0?{result:'debt'}:{})
if(x>=0)hit(4,x===0?'Zero matches exactly.':'This is not zero.',x===0?{result:'empty'}:{})
if(x>0)hit(5,'Only positive balances reach the fallback.',{result:'credit'});break
case 3:
program('val amount: Int? = '+x+'|val total = amount ?: 10')
hit(1,'The nullable type allows both a number and null.',{amount:x})
hit(2,x===null?'Null selects the fallback.':'A present value survives, even when it is zero.',{total:x??10});break
case 4:case 5:case 6:case 11:case 31:{
let sum=0,map=new Map(),stack=[],out=[],ids=i===5,br=i===6,pipe=i===11,rust=i===31
program(ids?'val counts = mutableMapOf<String, Int>()|for (id in ids) {|    val old = counts[id] ?: 0|    counts[id] = old + 1|}|return counts':br?'val stack = mutableListOf<Char>()|for (c in input) {|    if (c in "([") stack.add(c)|    else if (stack.removeLastOrNull()|        != (if (c == \')\') \'(\' else \'[\'))|        return false|}|return stack.isEmpty()':pipe?'val kept = values.filter {|    it > 0|}|return kept.map {|    it * 2|}':rust?'let mut sum: i64 = 0;|for text in values {|    let n = text.parse::<i64>()?;|    sum += n;|}|Ok(sum)':'var sum = 0|for (n in values) {|    if (n > 0)|        sum += n|}|return sum')
hit(1,'Start with an empty accumulator.',ids?{counts:'{}'}:br?{stack:'[]'}:pipe?{kept:'[]'}:{sum})
for(let [j,v] of a.entries()){
let f=[j]
if(pipe){if(v>0)out.push(v);hit(2,v>0?'Keep this positive value.':'Discard this value before mapping.',{it:v,kept:JSON.stringify(out)},f);continue}
hit(2,'Read item '+j+' in input order.',{item:v},f)
if(ids){let old=map.get(v)||0;hit(3,'Missing keys start at zero. Existing keys reuse their previous count.',{old},f);map.set(v,old+1);hit(4,'Update just this key.',{counts:JSON.stringify(Object.fromEntries(map))},f)}
else if(br){
if('(['.includes(v)){stack.push(v);hit(3,'Push the opener. It must close first.',{stack:stack.join('')},f)}
else{let top=stack.pop();hit(4,'Pop the most recent unmatched opener.',{stack:stack.join('')||'[]',top:top??'empty'},f)
let ok=top===(v===')'?'(':'[');hit(5,ok?'Matching pair. Continue.':'Wrong type or empty stack.',{match:ok},f);if(!ok){hit(6,'No later character can repair this prefix.',{result:false});return {code,steps}}}}
else if(rust){let ok=/^-?\d+$/.test(v);hit(3,ok?'Parsing succeeds. The ? operator unwraps the number.':'Parsing fails. The ? operator returns early.',ok?{n:+v}:{result:'Err'},f);if(!ok)return {code,steps};sum+=+v;hit(4,'Only parsed amounts reach the sum.',{sum},f)}
else{hit(3,v>0?'Positive value. Enter the addition.':'Skip the addition and move on.',{positive:v>0},f);if(v>0){sum+=v;hit(4,'Add the current value to the running total.',{sum},f)}}
}
if(pipe){let doubled=[];hit(4,'Filtering is complete. Map now visits only the survivors.',{result:'[]'});a.forEach((v,j)=>{if(v>0){doubled.push(v*2);hit(5,'Double '+v+' and append it in order.',{it:v,result:JSON.stringify(doubled)},[j])}})}
else hit(br?8:6,br?'Every opener must have been removed.':'No items remain. Return the accumulated value.',{result:br?!stack.length:ids?vars.counts:rust?'Ok('+sum+')':sum});break}
case 7:{
program('var low = 0|var high = a.size|while (low < high) {|    val mid = low + (high - low) / 2|    if (a[mid] < target)|        low = mid + 1|    else high = mid|}|return low')
let low=0,high=a.length
hit(1,'Start with index zero as the earliest possible answer.',{low})
hit(2,'High is exclusive. The answer can be the array length.',{high})
while(true){
hit(3,low<high?'There are still elements to inspect.':'The boundaries meet. No elements remain to check.',{mid:'–'})
if(low===high)break
let mid=Math.floor((low+high)/2)
hit(4,'Integer division rounds down. Inspect index '+mid+'.',{mid},[mid])
let less=a[mid]<target
hit(5,a[mid]+' < '+target+' is '+less+'. '+(less?'Everything to its left is also too small.':'This could be the first qualifying value. Check earlier positions.'),{},[mid])
if(less)hit(6,'Exclude the midpoint and everything before it.',{low:low=mid+1})
else hit(7,'Keep this index as a possible answer while searching left for duplicates.',{high:high=mid})
}
hit(9,low===a.length?'No value qualifies. Return the length.':'Index '+low+' holds the first value at least '+target+'.',{result:low},[low]);break}
case 8:{
program('var left = 0|var right = a.lastIndex|while (left < right) {|    val sum = a[left].toLong() + a[right]|    if (sum == target.toLong()) return true|    if (sum < target) left++|    else right--|}|return false')
let left=0,right=a.length-1
hit(1,'Begin at the smallest value.',{left});hit(2,'Pair it with the largest.',{right})
while(left<right){let f=[left,right],sum=a[left]+a[right];hit(3,'Two distinct indices remain.',{sum:'–'},f);hit(4,'Widen before adding to avoid Int overflow.',{sum},f)
if(sum===target){hit(5,'These two entries reach the target.',{result:true},f);return {code,steps}}
hit(5,'The sum differs from the target.',{},f)
if(sum<target)hit(6,'Even the largest partner is too small for this left value.',{left:++left})
else hit(7,'Even the smallest partner is too large for this right value.',{right:--right})}
hit(3,'Fewer than two candidates remain.');hit(9,'A single position cannot be used twice.',{result:false});break}
case 32:
check(a.every(v=>v>=0&&v<=255),'Each byte must be between 0 and 255.')
program('let hi = *bytes.first()?;|let lo = *bytes.get(1)?;|Some(u16::from_be_bytes([hi, lo]))')
hit(1,a.length?'Read the most significant byte.':'Missing first byte. Return None.',a.length?{hi:x}:{result:'None'},[0])
if(a.length)hit(2,a.length>1?'Read the least significant byte.':'Missing second byte. Return None.',a.length>1?{lo:y}:{result:'None'},[1])
if(a.length>1)hit(3,x+' × 256 + '+y+' combines both bytes.',{result:x*256+y},[0,1]);break
default:scenario(i,alt,program,hit)
}
return {code,steps}
}
function scenario(i,alt,program,hit){
function sequence(...rows){
program(rows.map(r=>r[0]).join('|'))
rows.forEach(([,why,v,actor,time],j)=>hit(j+1,why,v,[],actor,time))
}
switch(i){
case 9:sequence(
['val a = Money("USD", 20)','Create the original value.',{a:'USD 20'}],
['val b = a.copy(cents = 35)','Copy changes cents in a new object. Currency is retained.',{b:'USD 35'}],
['val same = a == b','Generated equality compares both properties. The original still holds 20.',{same:false}]);break
case 10:sequence(
['val source = RateSource { 2 }','Supply a predictable implementation of the functional interface.',{rate:2}],
['val converter = Converter(source)','The converter stores the dependency for later use.',{source:'fixed'}],
['converter.convert(4)','The converter multiplies 4 by the injected rate without a network call.',{result:8}]);break
case 12:sequence(
['val rule: (Int) -> Int = { it - 5 }','Define a function without calling it.',{rule:'subtract 5'}],
['val raw = rule(3)','Apply the rule once to the amount.',{raw:-2}],
['val price = raw.coerceAtLeast(0)','The caller applies a lower bound after pricing.',{price:0}]);break
case 13:sequence(
['val rows = payments.filter { it.paid }','Discard the failed A before checking IDs.',{input:'A failed, B EUR 2, A USD 3, A USD 3',rows:'B, A, A'}],
['val unique = rows.distinctBy { it.id }','Keep the first paid row per ID.',{unique:'B, A'}],
['val groups = unique.groupBy { it.currency }','Build a bucket per currency.',{groups:'EUR [2], USD [3]'}],
['val totals = groups.mapValues { entry ->','Visit each bucket separately.',{buckets:2}],
['    entry.value.sumOf { it.cents }','Add cents within each currency.',{totals:'EUR 2, USD 3'}],
['}.toSortedMap()','Order by currency key for stable output.',{result:'EUR 2, USD 3'}]);break
case 14:
program('coroutineScope {|    launch { delay(100) }|    launch { delay(200) }|}|println("done")')
hit(1,'Enter a scope that owns both children.',{scope:'open'},[],'Parent',0)
hit(2,'The first child suspends without holding the thread.',{A:'waiting'},[],'A',0)
hit(3,'The second delay overlaps the first.',{B:'waiting'},[],'B',0)
hit(2,'A finishes. B still keeps the scope alive.',{A:'done'},[],'A',100)
hit(3,'The last child completes.',{B:'done'},[],'B',200)
hit(5,'Only now can the caller continue.',{scope:'closed',output:'done'},[],'Parent',200);break
case 15:
program(alt?'val a = lookupA()|val b = lookupB()|return a + b':'val a = async { lookupA() }|val b = async { lookupB() }|return a.await() + b.await()')
hit(1,'Start a 100 ms lookup.',{A:'waiting'},[],'A',0)
if(!alt)hit(2,'Start B immediately so its 200 ms delay overlaps A.',{B:'waiting'},[],'B',0)
hit(1,'A produces 4 after 100 ms.',{A:4},[],'A',100)
if(alt)hit(2,'B must now wait its full 200 ms.',{B:'waiting'},[],'B',100)
hit(2,'B produces 7. Both results are available.',{B:7},[],'B',alt?300:200)
hit(3,alt?'Sequential delays add to 300 ms.':'The longer delay determines the 200 ms total.',{result:11},[],'Caller',alt?300:200);break
case 16:
program('val job = launch {|    try { while (true) {|        delay(100)|        tick()|    } } finally { cleanup() }|}|delay(150)|job.cancelAndJoin()')
;[[1,'Launch a child job.',{job:'active'},'Parent',0],[3,'Suspend until the first tick.',{},'Child',0],[7,'Parent waits independently.',{},'Parent',0],[4,'One delay completes.',{ticks:1},'Child',100],[3,'Start a second cancellable delay.',{},'Child',100],[8,'Request cancellation during the delay.',{job:'cancelling'},'Parent',150],[5,'Cancellation exits the loop through finally.',{cleanup:1},'Child',150],[8,'Join returns only after cleanup.',{job:'done'},'Parent',150]].forEach(([l,w,v,a,t])=>hit(l,w,v,[],a,t));break
case 17:
program('@Volatile var stop = false|val worker = thread {|    while (!stop) work()|}|stop = true|worker.join(1000)')
;[[1,'Publish a shared flag.',{stop:false},'Main'],[2,'Start a worker.',{worker:'running'},'Main'],[3,'The first read permits one unit of work.',{read:false},'Worker'],[5,'Write the volatile flag.',{stop:true},'Main'],[3,'The next volatile read observes true. Exit the loop.',{read:true,worker:'exiting'},'Worker'],[6,'In this schedule the worker finishes before the timeout.',{worker:'done'},'Main']].forEach(([l,w,v,a])=>hit(l,w,v,[],a));break
case 18:
if(alt){program('val count = AtomicInteger(0)|// Each worker runs this once:|count.incrementAndGet()')
hit(1,'Use one shared atomic counter.',{count:0},[],'Main')
hit(3,'A completes one indivisible update.',{count:1},[],'A')
hit(3,'B increments the updated value. Neither write is lost.',{count:2},[],'B')}
else{program('var count = 0|// Each worker runs these lines:|val local = count|barrier.await()|count = local + 1')
hit(1,'Both workers share one counter.',{count:0},[],'Main')
for(let k of ['A','B']){hit(3,'Copy the shared value into a private local.',{[k]:0},[],k);hit(4,k==='A'?'A waits for B to read.':'Both have read zero. Release both workers.',{},[],k)}
hit(5,'A stores 0 + 1.',{count:1},[],'A')
hit(5,'B uses its stale zero and overwrites 1 with 1. Switch to Atomic to compare.',{count:1,expected:2},[],'B')}break
case 19:sequence(
['val first = minOf(from.id, to.id)','A transfers from 12 to 4. Both transfers choose the same order.',{first:4,second:12},'A'],
['lock(4)','A acquires the smaller ID.',{lock4:'A'},'A'],
['lock(4) // opposite transfer','B waits without holding lock 12. No circular dependency.',{B:'waiting'},'B'],
['lock(12)','A can acquire the second lock.',{lock12:'A'},'A'],
['transferAndRelease()','Move 2 units and release both locks. Total stays at 10.',{lock4:'free',lock12:'free',balances:'6 + 4'},'A'],
['transferInOrder(4, 12)','B can now finish in the same order.',{B:'done',balances:'4 + 6'},'B']);break
case 20:sequence(
['val premium: (Int) -> Int = { it * 9 / 10 }','Choose a discount algorithm outside checkout.',{policy:'90% of price'}],
['val checkout = Checkout(premium)','Inject the function so checkout can delegate pricing.',{amount:100}],
['checkout.price(100)','The selected strategy returns 90.',{result:90}]);break
case 21:sequence(
['val snapshot = listeners.toList()','Copy membership before notification.',{listeners:'A, B',snapshot:'A, B'}],
['snapshot[0].onEvent(event)','A unsubscribes itself. The snapshot still contains both.',{listeners:'B',calls:1}],
['snapshot[1].onEvent(event)','B still receives this event.',{calls:2}],
['listeners.toList().forEach { it.onEvent(next) }','The next snapshot contains only B.',{calls:3}]);break
case 22:case 23:{
let join=i===23
program(join?"SELECT u.id, COUNT(p.id)|FROM users u|LEFT JOIN payments p ON p.user_id = u.id|    AND p.status = 'paid'|GROUP BY u.id":"SELECT user_id, SUM(cents)|FROM payments|WHERE status = 'paid'|GROUP BY user_id|HAVING SUM(cents) > 100")
hit(2,'SQL logical order starts with the input rows.',{rows:join?'A, B, C':'A 60 paid, A 50 paid, B 100 paid, C 200 failed'})
if(join){
hit(4,'Only paid records are eligible matches. C has only a failed payment.',{eligible:'A p1, A p2, B p3'})
hit(3,'A gets two rows. Preserve C with null payment fields.',{joined:'A p1, A p2, B p3, C null'})
hit(5,'Collect matches by user ID.',{groups:3})
hit(1,'COUNT ignores null payment IDs. Counting rows would give C one.',{result:'A 2, B 1, C 0'})
}else{
hit(3,'Remove failed payments before grouping.',{paid:'A 60, A 50, B 100'})
hit(4,'Group the three rows into two users.',{groups:'A [60,50], B [100]'})
hit(5,'100 is equal to the threshold. Only 110 exceeds it.',{kept:'A'})
hit(1,'Project the surviving user and sum.',{result:'A 110'})}break}
case 24:sequence(
['val repo = FakeRepository(mapOf(7 to payment))','Only ID 7 exists in the fake.',{ids:'[7]'}],
['val service = PaymentService(repo)','Inject the fake directly.',{source:'fake'}],
['service.find(7)','Lookup delegates to the supplied repository.',{found:'payment'}],
['service.find(9)','The missing key returns absence.',{result:'null'}]);break
case 25:sequence(
['@GetMapping("/users/{id}/total")','Route GET /users/7/total to the handler.',{id:7},'HTTP'],
['fun total(@PathVariable id: Long) =','Spring binds the path value.',{id:7},'Controller'],
['    service.paidTotal(id)','The query finds an existing user with no paid records. The service returns zero.',{exists:true,cents:0},'Service'],
['        ?.let { ResponseEntity.ok(it) }','Zero is present. Skip the absent-user fallback.',{status:200,body:0},'Controller']);program('@GetMapping("/users/{id}/total")|fun total(@PathVariable id: Long) =|    service.paidTotal(id)|        ?.let { ResponseEntity.ok(it) }|        ?: ResponseEntity.notFound().build<Long>()');break
case 26:sequence(
['var items = new ArrayList<>(List.of("A"));','Create a mutable source.',{items:'[A]'}],
['var receipt = new Receipt(List.copyOf(items));','Snapshot immutable elements into an unmodifiable list.',{receipt:'[A]'}],
['items.add("B");','The source grows independently.',{items:'[A, B]'}],
['receipt.items();','The receipt still contains just A.',{result:'[A]'}]);break
case 27:sequence(
['var totals = payments.stream()','Read two USD payments.',{input:'USD 3, USD 5'}],
['    .collect(groupingBy(Payment::currency,','The classifier sends both records into the same bucket.',{key:'USD'}],
['        summingLong(Payment::cents)));','The downstream collector adds 3 and 5 within that bucket.',{result:'USD 8'}]);break
case 28:sequence(
['var pool = Executors.newFixedThreadPool(2);','Two workers can run concurrently.',{active:0},'Main',0],
['try { var jobs = pool.invokeAll(tasks);','Submit four equal 100 ms tasks. Two wait in the queue.',{active:2,queued:2},'Pool',0],

['    for (var f : jobs) results.add(f.get());','The second pair starts after 100 ms. At 200 ms all four have finished. Read futures in submission order.',{active:0,done:4},'Main',200],
['} finally { pool.shutdown(); }','Release pool resources even if a future throws.',{pool:'shutdown'},'Main',200]);break
case 29:sequence(
['let s = String::from("é");','The String owns the UTF-8 buffer.',{owner:'s',bytes:'C3 A9'}],
['let n = byte_len(&s);','Borrow the string. One character occupies two bytes.',{n:2}],
['let m = byte_len(&s);','Borrow again because ownership stayed with s.',{m:2}],
['println!("{s}");','The original owner remains usable.',{output:'é'}]);break
case 30:sequence(
['let amount = Some(0_i64);','Zero is wrapped as a present value.',{amount:'Some(0)'}],
['match amount {','Inspect the enum variant before extracting data.',{variant:'Some'}],
['    Some(n) => n.to_string(),','Bind n to zero and return its textual form. Skip None.',{n:0,result:'"0"'}]);program('let amount = Some(0_i64);|match amount {|    Some(n) => n.to_string(),|    None => "missing".to_string(),|}');break
case 33:
program('for (id, cents) in rx {|    if seen.insert(id) {|        total = total.checked_add(cents)?;|    }|}|Some(total)')
hit(1,'A sends the first record.',{id:7,cents:20,total:0},[],'A')
hit(2,'One consumer owns the set. The first insertion succeeds.',{seen:'{7}'},[],'Consumer')
hit(3,'Checked addition succeeds.',{total:20},[],'Consumer')
hit(1,'B sends an identical record.',{},[],'B')
hit(2,'Insertion returns false. Skip addition.',{duplicate:true},[],'Consumer')
hit(6,'Both producers dropped their senders. The empty channel closes.',{result:'Some(20)'},[],'Consumer');break
}}
