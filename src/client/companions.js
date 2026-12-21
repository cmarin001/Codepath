// Kotlin experiments for concepts that require a separate toolchain in the full lesson.
// Each line of input is a single integer. The program exposes the assumptions.
const companions=(()=>{
  const models=[]
  function model(id,goal,args,body,tests){
    const vars=args.split(' ').map(k=>'    val '+k+' = readln().toInt()').join('\n')
    const source='fun main() {\n'+vars+'\n    '+body.split('; ').join('\n    ')+'\n}'
    models.push([id,source,tests.map(row=>[row.slice(0,-1).join('\n'),String(row.at(-1))]),goal])
  }
  model(5,'Count matching payment IDs in a fixed list. Change the list to test another distribution.','target','val ids = listOf(3, 7, 3, 3, 5); var count = 0; for (id in ids) {;     if (id == target) count++; }; println(count)',[[3,3],[7,1],[9,0]])
  model(6,'Track stack depth for one delimiter type. Each 1 opens and each -1 closes. Reject an early close.','a b c d','var depth = 0; var valid = true; for (delta in listOf(a,b,c,d)) {;     depth += delta;     if (depth < 0) valid = false; }; println(valid && depth == 0)',[[1,-1,1,-1,true],[-1,1,1,-1,false],[1,1,1,-1,false]])
  model(9,'Copy an amount, apply a change to the copy and print both amounts.','original change','val copied = original + change; println(original); println(copied)',[[40,5,'40\n45'],[9,-4,'9\n5'],[0,0,'0\n0']])
  model(10,'Treat the second input as a supplied exchange rate. Compare results for the same amount.','amount rate','println(amount * rate)',[[4,2,8],[4,0,0],[4,5,20]])
  model(11,'Print twice each positive amount in input order.','a b c','for (v in listOf(a,b,c)) {;     if (v > 0) println(v * 2); }',[[1,-2,3,'2\n6'],[0,0,-1,''],[0,4,0,8]])
  model(12,'Apply a fixed adjustment to a quote and enforce a zero floor.','amount adjustment','val adjusted = amount + adjustment; println(if (adjusted < 0) 0 else adjusted)',[[10,-5,5],[3,-5,0],[3,1,4]])
  model(13,'Two attempts share one ID. Negative amounts mean failure. Count the first success and add a separate valid payment.','first retry other','val paid = if (first >= 0) first else if (retry >= 0) retry else 0; println(paid + other)',[[-1,4,3,7],[7,7,2,9],[-1,-1,3,3]])
  model(14,'Model two children starting at time zero. Print when their scope can return.','childA childB','val finish = if (childA > childB) childA else childB; println(finish)',[[100,200,200],[40,30,40],[5,5,5]])
  model(15,'Compare sequential and concurrent completion times for independent requests. Print both durations.','a b','println(a + b); println(if (a > b) a else b)',[[100,200,'300\n200'],[15,10,'25\n15'],[5,5,'10\n5']])
  model(16,'Count completed ticks strictly before cancellation. The cancellation tick itself is excluded.','period cancelAt','require(period > 0); var tick = period; var count = 0; while (tick < cancelAt) {;     count++;     tick += period; }; println(count)',[[5,11,2],[5,5,0],[3,10,3]])
  model(17,'Model visibility with an explicit refresh flag. A stale reader keeps the initial value.','initial written refresh','val observed = if (refresh == 1) written else initial; println(observed)',[[0,1,0,0],[0,1,1,1],[1,0,1,0]])
  model(18,'Simulate two increments. Compare a stale snapshot with a second read after the first write.','counter stale','val first = counter + 1; val read = if (stale == 1) counter else first; println(read + 1)',[[0,1,1],[0,0,2],[4,1,5]])
  model(19,'Establish a lock order independent of transfer direction. Print the lower ID first.','from to','println(if (from < to) from else to); if (from != to) println(if (from > to) from else to)',[[4,12,'4\n12'],[12,4,'4\n12'],[4,4,4]])
  model(20,'Choose between a standard price and a 10% discount using the premium flag. Round the discount down.','price premium','val discount = if (premium == 1) price / 10 else 0; println(price - discount)',[[100,1,90],[100,0,100],[15,1,14]])
  model(21,'Count callbacks across two deliveries. Listeners who leave during the first delivery still receive it.','listeners leaving','val snapshot = listeners; val remaining = listeners - leaving; println(snapshot + remaining)',[[2,1,3],[2,0,4],[2,2,2]])
  model(22,'Simulate WHERE and HAVING for a single user. Negative values represent failed payments. Print the paid sum only above 100.','a b c','var total = 0; for (v in listOf(a,b,c)) {;     if (v >= 0) total += v; }; if (total > 100) println(total)',[[60,50,-200,110],[100,0,-200,''],[100,1,-1,101]])
  model(23,'Model a left join for one user. Zero denotes a missing payment and a negative ID denotes a failed payment. Count paid matches.','a b c','var matched = 0; for (id in listOf(a,b,c)) {;     if (id > 0) matched++; }; println(matched)',[[0,0,0,0],[-2,0,0,0],[1,2,-1,2]])
  model(24,'Model a repository lookup with one stored record. Print the amount for a matching ID or missing.','requested stored amount','if (requested == stored) println(amount) else println("missing")',[[7,7,40,40],[1,2,20,'missing'],[1,1,0,0]])
  model(25,'Model HTTP mapping for an existing user flag and a paid total. Return 404 or print 200 followed by the total.','exists total','if (exists == 0) {;     println(404); } else {;     println(200);     println(total); }',[[0,0,404],[1,0,'200\n0'],[1,75,'200\n75']])
  model(26,'Compare an amount snapshot to a later update of its source. Print the snapshot first.','initial revised','var current = initial; val snapshot = current; current = revised; println(snapshot); println(current)',[[10,70,'10\n70'],[1,1,'1\n1'],[5,0,'5\n0']])
  model(27,'Group three amounts by currency. The first and last are USD. Print EUR then USD.','usdA eur usdB','val totalUsd = usdA + usdB; println(eur); println(totalUsd)',[[3,4,5,'4\n8'],[0,1,0,'1\n0'],[10,0,5,'0\n15']])
  model(28,'Calculate how many rounds a fixed pool needs for equal-duration tasks.','tasks workers','require(workers > 0); println((tasks + workers - 1) / workers)',[[4,2,2],[5,2,3],[0,3,0]])
  model(29,'Calculate UTF-8 length from counts of ASCII and two-byte characters.','ascii twoByte','println(ascii + 2 * twoByte)',[[3,0,3],[0,1,2],[2,2,6]])
  model(30,'Model an optional amount. A presence flag of 1 preserves a valid zero.','present value','if (present == 1) println(value) else println("missing")',[[1,0,0],[0,0,'missing'],[1,3,3]])
  model(31,'Model early failure using a validity flag for the second amount. Print Err or the sum.','first valid second','if (valid == 0) {;     println("Err");     return; }; println(first + second)',[[3,1,2,5],[2,0,3,'Err'],[0,1,0,0]])
  model(32,'Decode two unsigned bytes in big-endian order.','high low','require(high >= 0 && high <= 255); require(low >= 0 && low <= 255); println(high * 256 + low)',[[1,0,256],[255,255,65535],[0,9,9]])
  model(33,'Model a single consumer. Deduplicate equal IDs and report conflicting amounts for the same ID.','idA amountA idB amountB','if (idA != idB) println(amountA + amountB) else if (amountA == amountB) println(amountA) else println("conflict")',[[1,20,1,20,20],[1,20,2,5,25],[1,20,1,4,'conflict']])
  return models
})()
