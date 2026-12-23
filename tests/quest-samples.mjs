// Kotlin programs with collections, classes and lambdas. quest.cjs carries them through the three languages, quest-real.mjs runs them in the real compilers.
export const samples=[
`val l = mutableListOf<Int>()
l.add(4)
l.add(9)
l.add(l.size)
l[0] = l[1] + 1
l[1] += 5
for (n in l) { println(n) }
for (i in l.size - 1 downTo 0) { println(l[i] * i) }
for (i in 0 until l.size) { if (l[i] > 5 && i < l.size - 1) { println(i) } }
l.removeAt(l.size - 1)
println(l.last())
println(l.contains(14))
while (l.isNotEmpty()) { println(l.removeAt(0)) }`,
`val seen = mutableSetOf<Int>()
val times = mutableMapOf<Int, Int>()
val data = listOf(3, 5, 3, 7, 5, 3)
for (n in data) {
  if (seen.add(n)) { println(n) }
  times[n] = (times[n] ?: 0) + 1
}
println(seen.size)
println(times.getOrDefault(3, 0) * 10)
if (!(9 in seen)) { println(times.containsKey(9)) }`,
`class Purse(private var coins: Int) {
  private var paid = 0
  fun add(n: Int) { coins += n }
  fun pay(n: Int): Boolean {
    if (n > coins) { return false }
    coins -= n
    paid += 1
    return true
  }
  fun total(): Int = coins * 10 + paid
}
val purse = Purse(5)
purse.add(3)
if (purse.pay(6)) { println(purse.total()) }
println(purse.pay(6))
val other = Purse(1)
println(other.total() + purse.total())`,
`interface Rule { fun steps(n: Int): Int }
class Half : Rule { override fun steps(n: Int): Int = n / 2 }
class Cap(private val top: Int) : Rule {
  override fun steps(n: Int): Int {
    if (n > top) { return top }
    return n
  }
}
fun twice(rule: Rule, n: Int): Int = rule.steps(rule.steps(n))
val rules: List<Rule> = listOf(Half(), Cap(4))
for (r in rules) {
  println(r.steps(9))
  println(twice(r, 9))
}
println(twice(Half(), 12))
var pick: Rule = Half()
if (rules.size > 1) { pick = Cap(2) }
println(pick.steps(7))`,
`class Bag {
  private val items = mutableListOf<Int>()
  fun put(n: Int) { items.add(n) }
  fun biggest(): Int {
    var best = 0
    for (n in items) { if (n > best) { best = n } }
    return best
  }
  fun both(): Int = biggest() + items.size
}
val bag = Bag()
bag.put(4)
bag.put(7)
println(bag.both())`,
`fun total(l: List<Int>, keep: (Int) -> Boolean): Int = l.filter(keep).sum()
fun twice(n: Int, f: (Int) -> Int): Int = f(f(n))
val data = listOf(3, 8, 5, 10)
val limit = 4
val big = { n: Int -> n > limit }
println(total(data, big))
println(total(data, { n -> n % 2 == 0 }))
println(twice(3) { it * 2 + 1 })
println(data.filter { it > 4 }.map { n -> n * 2 }.sum())
println(data.map { n -> n + 1 }.fold(1) { a, b -> a * b })
println(data.filter(big).count())
println((data.filter { n -> n > 20 }.maxOrNull() ?: 0) + 1)
println(data.any { n -> n > 9 })
println(data.all { n -> n > 3 } || data.count { n -> n < 5 } > 1)
val doubled = data.map { n -> n * 2 }
for (n in doubled) { println(n) }
for (n in data.filter { n -> big(n) }) { println(n) }`,
// Patterns and algorithms: objects that keep objects, lists of objects that grow, classes that move the cat, recursion.
`interface Order {
fun run(n: Int): Int
fun back(n: Int): Int
}
class Plus(private val x: Int) : Order {
override fun run(n: Int): Int = n + x
override fun back(n: Int): Int = n - x
}
class Duplicate : Order {
override fun run(n: Int): Int = n * 2
override fun back(n: Int): Int = n / 2
}
class Book {
private val past = mutableListOf<Order>()
private var n = 0
fun run(o: Order) {
n = o.run(n)
past.add(o)
}
fun undo() {
val o = past.removeAt(past.size - 1)
n = o.back(n)
}
fun value(): Int = n
}
val b = Book()
b.run(Plus(3))
b.run(Duplicate())
b.run(Plus(1))
println(b.value())
b.undo()
b.undo()
println(b.value())`,
`interface Order {
fun go(times: Int)
}
class Step : Order {
override fun go(times: Int) {
repeat(times) {
cat.turnRight()
}
}
}
class Around : Order {
override fun go(times: Int) {
cat.turnLeft()
cat.turnLeft()
}
}
class Robot(private val a: Order, private val b: Order) {
fun work(n: Int) {
a.go(n)
b.go(n)
}
}
fun twice(o: Order) {
o.go(1)
o.go(1)
}
val r = Robot(Step(), Around())
r.work(3)
r.work(2)
twice(Step())
println(1)`,
`interface Ear {
fun hear(n: Int)
fun total(): Int
}
class Sum : Ear {
private var t = 0
override fun hear(n: Int) {
t += n
}
override fun total(): Int = t
}
val ears = mutableListOf<Ear>()
ears.add(Sum())
ears.add(Sum())
for (n in listOf(2, 3)) {
for (e in ears) {
e.hear(n)
}
}
ears[0].hear(10)
println(ears[0].total())
println(ears.size)`,
`interface Rule {
fun apply(n: Int): Int
}
class Half : Rule {
override fun apply(n: Int): Int = n / 2
}
class Twice : Rule {
override fun apply(n: Int): Int = n * 2
}
fun make(n: Int): Rule {
if (n > 3) {
return Half()
}
return Twice()
}
val r = make(5)
println(r.apply(8))
println(make(1).apply(8))`,
`interface Rule {
fun apply(n: Int): Int
}
class Half : Rule {
override fun apply(n: Int): Int = n / 2
}
class Twice : Rule {
override fun apply(n: Int): Int = n * 2
}
class Plus(private val inner: Rule, private val more: Int) : Rule {
override fun apply(n: Int): Int = inner.apply(n) + more
}
val r: Rule = Plus(Half(), 3)
println(r.apply(8))
val q = Plus(Plus(Twice(), 1), 1)
println(q.apply(2))`,
`interface Rule {
fun apply(n: Int): Int
}
class Half : Rule {
override fun apply(n: Int): Int = n / 2
}
class Twice : Rule {
override fun apply(n: Int): Int = n * 2
}
class Cart(private var rule: Rule) {
fun change(next: Rule) {
rule = next
}
fun price(n: Int): Int = rule.apply(n)
}
val c = Cart(Half())
println(c.price(10))
c.change(Twice())
println(c.price(10))`,
`interface Ear {
fun hear(n: Int)
fun total(): Int
}
class Sum : Ear {
private var t = 0
override fun hear(n: Int) {
t += n
}
override fun total(): Int = t
}
class Count : Ear {
private var t = 0
override fun hear(n: Int) {
t += 1
}
override fun total(): Int = t
}
class Bell(private val ears: List<Ear>) {
fun ring(n: Int) {
for (e in ears) {
e.hear(n)
}
}
fun report(i: Int): Int = ears[i].total()
}
val b = Bell(listOf(Sum(), Count()))
b.ring(4)
b.ring(5)
println(b.report(0))
println(b.report(1))`,
`interface Ear {
fun hear(n: Int): Int
}
class A : Ear {
override fun hear(n: Int): Int = n
}
class Bell {
private val ears = mutableListOf<Ear>()
fun join(e: Ear) {
ears.add(e)
}
fun ring(n: Int): Int {
var t = 0
for (e in ears) {
t += e.hear(n)
}
return t
}
}
val b = Bell()
b.join(A())
b.join(A())
println(b.ring(4))`,
`interface Order {
fun go()
}
class Step : Order {
override fun go() {
cat.turnRight()
}
}
class Turn : Order {
override fun go() {
cat.turnLeft()
cat.turnLeft()
}
}
val plan: List<Order> = listOf(Step(), Turn(), Step())
for (o in plan) {
o.go()
}
println(1)`,
`interface Rule {
fun apply(n: Int): Int
}
class Half : Rule {
override fun apply(n: Int): Int = n / 2
}
class Twice : Rule {
override fun apply(n: Int): Int = n * 2
}
class Old {
fun work(a: Int, b: Int): Int = a * b
}
class Adapter(private val old: Old) : Rule {
override fun apply(n: Int): Int = old.work(n, 3)
}
val rules: List<Rule> = listOf(Half(), Adapter(Old()))
for (r in rules) {
println(r.apply(4))
}`,
`interface Mood {
fun next(n: Int): Mood
fun steps(): Int
}
class Calm : Mood {
override fun next(n: Int): Mood {
if (n > 5) {
return Angry()
}
return Calm()
}
override fun steps(): Int = 1
}
class Angry : Mood {
override fun next(n: Int): Mood = Calm()
override fun steps(): Int = 3
}
var m: Mood = Calm()
for (n in listOf(3, 9)) {
m = m.next(n)
println(m.steps())
}`,
`interface Rule {
fun apply(n: Int): Int
}
class Half : Rule {
override fun apply(n: Int): Int = n / 2
}
class Twice : Rule {
override fun apply(n: Int): Int = n * 2
}
interface Desk {
fun takes(n: Int): Boolean
fun answer(n: Int): Int
}
class Small : Desk {
override fun takes(n: Int): Boolean = n < 5
override fun answer(n: Int): Int = n
}
class Rest : Desk {
override fun takes(n: Int): Boolean = true
override fun answer(n: Int): Int = 0
}
fun ask(desks: List<Desk>, n: Int): Int {
for (d in desks) {
if (d.takes(n)) {
return d.answer(n)
}
}
return 0
}
val desks: List<Desk> = listOf(Small(), Rest())
println(ask(desks, 3))
println(ask(desks, 8))`,
`interface Rule {
fun apply(n: Int): Int
}
class Half : Rule {
override fun apply(n: Int): Int = n / 2
}
class Twice : Rule {
override fun apply(n: Int): Int = n * 2
}
class Memo(private val rule: Rule) {
private val known = mutableMapOf<Int, Int>()
private var asked = 0
fun ask(n: Int): Int {
if (!known.containsKey(n)) {
known[n] = rule.apply(n)
asked += 1
}
return known.getOrDefault(n, 0)
}
fun work(): Int = asked
}
val m = Memo(Twice())
println(m.ask(4) + m.ask(4))
println(m.work())`,
`fun sorted(list: List<Int>): List<Int> {
val l = list.toMutableList()
for (i in 0 until l.size) {
for (j in i + 1 until l.size) {
if (l[j] < l[i]) {
val t = l[i]
l[i] = l[j]
l[j] = t
}
}
}
return l
}
for (n in sorted(listOf(3, 1, 2))) {
println(n)
}`,
`fun find(l: List<Int>, x: Int): Int {
var low = 0
var high = l.size - 1
while (low <= high) {
val mid = (low + high) / 2
if (l[mid] == x) {
return mid
}
if (l[mid] < x) {
low = mid + 1
} else {
high = mid - 1
}
}
return -1
}
println(find(listOf(1, 3, 5, 9), 9))
println(find(listOf(1, 3, 5, 9), 4))`,
`fun sort(l: List<Int>): List<Int> {
if (l.size < 2) {
return l
}
val p = l[0]
val out = mutableListOf<Int>()
for (n in sort(l.filter { n -> n < p })) {
out.add(n)
}
for (n in l.filter { n -> n == p }) {
out.add(n)
}
for (n in sort(l.filter { n -> n > p })) {
out.add(n)
}
return out
}
for (n in sort(listOf(3, 1, 2, 3))) {
println(n)
}`,
`fun reach(edges: List<Int>, from: Int): Int {
val seen = mutableSetOf<Int>()
seen.add(from)
val line = mutableListOf<Int>()
line.add(from)
while (line.isNotEmpty()) {
val at = line.removeAt(0)
for (i in 0 until edges.size / 2) {
if (edges[i * 2] == at && seen.add(edges[i * 2 + 1])) {
line.add(edges[i * 2 + 1])
}
}
}
return seen.size
}
println(reach(listOf(1, 2, 2, 3, 4, 5), 1))`,
`val total = AtomicInteger(0)
val best = AtomicInteger(0)
val door = Mutex()
val numbers = listOf(1, 2, 3, 4)
runBlocking(Dispatchers.Default) {
for (n in numbers) {
launch {
total.addAndGet(n)
door.withLock {
if (best.get() < n) {
best.set(n)
}
}
}
}
}
println(total.get())
println(best.get())`,
`fun sum(l: List<Int>): Int {
var t = 0
for (n in l) {
t += n
}
return t
}
val a = listOf(1, 2, 3)
val b = listOf(4, 5)
runBlocking(Dispatchers.Default) {
val x = async { sum(a) }
val y = async { sum(b) }
println(x.await() + y.await())
}`,
`val mail = Channel<Int>(Channel.UNLIMITED)
val a = listOf(1, 2, 3)
runBlocking(Dispatchers.Default) {
val job = launch {
for (n in a) {
mail.send(n * 2)
}
mail.send(0)
}
while (true) {
val n = mail.receive()
if (n == 0) {
break
}
println(n)
}
job.join()
println(9)
}`
]
