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
]
