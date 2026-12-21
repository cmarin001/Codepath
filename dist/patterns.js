// Original Kotlin demonstrations. Print locators refer to GoF, ISBN 9780201633610.
const patternCards=[]
function pattern(name,page,where,why,caution,path,task,rule,body,call,output){
 const category=page<139?'Creational':page<221?'Structural':'Behavioral'
 const url=name==='Interpreter'?'':'https://refactoring.guru/design-patterns/'+name.toLowerCase().replaceAll(' ','-')
 const code=body+'\n\nfun main() {\n    println('+call+')\n}'
 patternCards.push({name,page,category,url,where,why,caution,steps:path.split(' / '),task,rule,code,output})
}
pattern('Factory Method',107,'A delivery workflow is fixed, but each region supplies its own courier.',
'Put creation behind an overridable method. The base workflow asks for a courier and uses its contract. A region changes only the creator, so the dispatch sequence stays in one place.',
'For one stable product, injecting a courier directly is simpler. Abstract Factory becomes useful when several products must match.',
'Dispatch an order / City creates a bike courier / The courier quotes per parcel',
'x parcels, y cents per parcel from the selected courier. Return the quote.','mul',
`fun interface Courier { fun quote(n: Int): Int }
abstract class Dispatch {
    abstract fun create(): Courier
    fun send(n: Int) = create().quote(n)
}
class City : Dispatch() {
    override fun create() = Courier { it * 3 }
}`,'City().send(4)',12)
pattern('Abstract Factory',87,'A checkout needs a payment client and a receipt printer configured for the same region.',
'Choose a family once. The factory returns two different products through stable interfaces. Switching the family replaces both products together and avoids incompatible combinations.',
'Adding a new product type changes every factory. Use a single factory method if only one component varies.',
'Choose local family / Create client and printer / Combine the two charges',
'x processing fee, y printing fee. Return total cost for one matching pair.','add',
`fun interface Pay { fun fee(): Int }
fun interface Print { fun cost(): Int }
interface Region { fun pay(): Pay; fun printer(): Print }
object Local : Region {
    override fun pay() = Pay { 3 }
    override fun printer() = Print { 2 }
}
fun checkout(r: Region) = r.pay().fee() + r.printer().cost()`,'checkout(Local)',5)
pattern('Builder',97,'A quote has optional services and must be validated before release.',
'Collect choices in a temporary builder. Build checks the combined state and produces an independent final value. The client controls the order of optional steps.',
'For two ordinary optional arguments, Kotlin named parameters are usually enough. Keep the mutable builder out of shared state.',
'Start a quote / Add an optional fee / Validate and freeze the result',
'x base price, y selected fee. Return final price.','add',
`data class Quote(val total: Int)
class QuoteBuilder(private val base: Int) {
    private var extra = 0
    fun fee(n: Int) = apply { extra += n }
    fun build(): Quote {
        require(base >= 0 && extra >= 0)
        return Quote(base + extra)
    }
}`,'QuoteBuilder(5).fee(2).build().total',7)
pattern('Prototype',117,'A customer duplicates a saved payment plan and changes one field.',
'Copy an existing configured instance. The copy starts with the original settings and receives a new limit. An immutable original remains usable for future copies.',
'Kotlin copy is shallow. Copy mutable nested collections explicitly when the new object must own them.',
'Read the saved plan / Copy with a new limit / Inspect the unchanged original',
'x original limit, y replacement limit. Return the original after copying.','first',
`data class Plan(val limit: Int, val currency: String)
fun duplicate(): Int {
    val original = Plan(5, "USD")
    val revised = original.copy(limit = 2)
    check(revised.limit == 2)
    return original.limit
}`,'duplicate()',5)
pattern('Singleton',127,'Several jobs need the same stateless currency lookup within a process.',
'A Kotlin object initializes one accessible instance per class loader. Multiple callers reuse that identity. Immutable lookup data avoids coordinating updates.',
'A singleton cannot enforce uniqueness across servers. Mutable global state can make tests depend on order. Prefer injected instances for request-specific state.',
'Two callers request a table / Kotlin initializes the object once / Both references point to it',
'x first calls, y later calls in one class loader. Return number of initialized tables for these calls.','one',
`object CurrencyTable { val scale = mapOf("USD" to 2) }
fun lookup() = CurrencyTable`,'if (lookup() === lookup()) 1 else 0',1)
pattern('Adapter',139,'A legacy gateway accepts dollars while checkout speaks cents.',
'Implement the interface the client expects. Translate units at one boundary and delegate to the existing service. Reject unrepresentable values instead of silently truncating money.',
'A decorator keeps the same contract and adds behavior. Avoid an adapter when both components already agree on the units.',
'Checkout sends cents / Adapter verifies exact divisibility / Legacy gateway receives whole units',
'x minor units, y units per whole. Return whole units or −1 if conversion is inexact.','exact',
`class Legacy { fun charge(dollars: Int) = dollars }
fun interface Gateway { fun debit(cents: Int): Int }
class Adapter(private val old: Legacy) : Gateway {
    override fun debit(cents: Int) =
        if (cents % 100 == 0) old.charge(cents / 100) else -1
}`,'Adapter(Legacy()).debit(300)',3)
pattern('Bridge',151,'Alerts vary independently by urgency and delivery channel.',
'Keep the alert hierarchy separate from transport implementations. Each alert holds a channel. Adding an urgent alert then works with every channel without creating a subclass per pairing.',
'If there is only one stable dimension, a simple injected function may suffice. An adapter instead repairs a mismatch with an existing interface.',
'Create urgent alert / Alert selects repeat count / Channel computes delivery cost',
'x deliveries, y cost per delivery. Return the transport cost.','mul',
`fun interface Channel { fun send(n: Int): Int }
open class Alert(protected val via: Channel) {
    open fun deliver() = via.send(1)
}
class Urgent(via: Channel) : Alert(via) {
    override fun deliver() = via.send(2)
}
val sms = Channel { count -> count * 3 }`,'Urgent(sms).deliver()',6)
pattern('Composite',163,'An invoice contains individual charges and nested bundles.',
'Give a leaf and a group the same total operation. The group asks each child for its total, so recursion works for any nesting depth.',
'Use a list for flat data. Reject cycles in user-built trees or recursive traversal may never finish.',
'Ask a bundle for its total / Each child returns its own subtotal / Parent combines the results',
'x left subtree total, y right subtree total. Return parent total.','add',
`interface Charge { fun total(): Int }
class Line(val n: Int) : Charge { override fun total() = n }
class Bundle(vararg val parts: Charge) : Charge {
    override fun total() = parts.sumOf { it.total() }
}`,'Bundle(Line(2), Bundle(Line(4))).total()',6)
pattern('Decorator',175,'A checkout can include optional insurance without changing the base quote.',
'Wrap the original quote using its own interface. Calling the outer quote delegates inward and then adds insurance. Wrappers can stack, so the sequence matters for percentage charges.',
'A proxy controls access. Here the intent is adding behavior. For a permanent fee, one calculation can be easier to follow.',
'Caller asks for insured price / Wrapper queries base quote / Wrapper adds insurance',
'x base price, y insurance charge. Return wrapped price.','add',
`fun interface Price { fun total(): Int }
class Insured(val base: Price, val fee: Int) : Price {
    override fun total() = base.total() + fee
}`,'Insured(Price { 6 }, 2).total()',8)
pattern('Facade',185,'A mobile app needs one operation to estimate order cost across subsystems.',
'Expose one entry point for a common sequence. The facade calls inventory and shipping, then returns a combined answer. This limits how many subsystem details clients must learn.',
'A facade cannot make independent writes atomic. Keep business rules in their owners so the facade stays small.',
'App requests an estimate / Facade queries stock and shipping / App receives one quote',
'x goods subtotal, y shipping. Return the estimate.','add',
`class Stock { fun price() = 4 }
class Shipping { fun fee() = 3 }
class Orders(val items: Stock, val ship: Shipping) {
    fun estimate() = items.price() + ship.fee()
}`,'Orders(Stock(), Shipping()).estimate()',7)
pattern('Flyweight',195,'Thousands of receipt lines reuse a few currency formats.',
'Share immutable data by key. Each line keeps its own amount outside the shared format. Separating shared and per-use state saves space when duplication is large.',
'Measure memory before adding a pool. An unbounded key space can retain objects forever. This example assumes single-threaded access.',
'Read two format keys / Reuse or create each format / Count shared objects',
'x and y format IDs. Return the number of unique format objects required.','distinct',
`data class Format(val key: Int)
class Formats {
    private val pool = mutableMapOf<Int, Format>()
    fun get(k: Int) = pool.getOrPut(k) { Format(k) }
}
fun count(): Int {
    val f = Formats()
    return if (f.get(2) === f.get(2)) 1 else 2
}`,'count()',1)
pattern('Proxy',207,'A statement service should read a record only for its owner.',
'Present the same read interface as the underlying service. Check permission before delegating so denied requests never reach storage. A real service derives identity from a verified session.',
'Keep the underlying service inaccessible to untrusted callers. Hiding a button alone cannot enforce access.',
'Request a statement / Compare requester to owner / Delegate or deny',
'x requester ID, y owner ID. Return 1 if allowed or 0 if denied.','eq',
`fun interface View { fun read(user: Int): Int }
class Guard(val owner: Int, val target: View) : View {
    override fun read(user: Int) =
        if (user == owner) target.read(user) else 0
}`,'Guard(3, View { 1 }).read(2)',0)
pattern('Chain of Responsibility',223,'A refund passes through ordered approval levels until someone can authorize it.',
'Each handler knows its own limit and the next handler. A matching handler stops forwarding. Order determines who gets the first chance to respond.',
'Define the end of the chain explicitly. A required sequence in which every step must run may be clearer as a pipeline.',
'Submit refund / First approver checks limit / Escalate only if necessary',
'x requested, y first limit. Return level 1 for x at most y, otherwise level 2.','level',
`class Approver(val level: Int, val cap: Int, val next: Approver? = null) {
    fun approve(n: Int): Int =
        if (n <= cap) level else next?.approve(n) ?: -1
}`,'Approver(1, 3, Approver(2, 10)).approve(6)',2)
pattern('Command',233,'A scheduled credit needs to be stored as work and executed later.',
'Capture the receiver and arguments in a request object. A scheduler depends only on execute. It can queue or log requests without understanding account arithmetic.',
'Running the same command twice can duplicate a payment. Use durable request identities for real retries. A direct call is enough for immediate work.',
'Queue a credit / Scheduler invokes execute / Account receives the amount',
'x initial balance, y credit. Return balance after one execution.','add',
`class Wallet(var balance: Int)
fun interface Command { fun execute() }
class Credit(val wallet: Wallet, val n: Int) : Command {
    override fun execute() { wallet.balance += n }
}
fun runOne(): Int {
    val wallet = Wallet(3)
    val queue = listOf<Command>(Credit(wallet, 2))
    queue.first().execute()
    return wallet.balance
}`,'runOne()',5)
pattern('Interpreter',243,'Analysts express approval limits as a tiny rule language.',
'Represent each expression as a node with an evaluation operation. A comparison node reads the amount and an AND node combines two child rules. The tree is built directly here.',
'Large grammars need dedicated tooling. For one fixed condition, a Boolean expression is easier to maintain.',
'Build a rule tree / Evaluate the two minimum checks / Combine both answers',
'x amount, y minimum. Return 1 when x reaches both y and 3, otherwise 0.','both',
`interface Rule { fun matches(x: Int): Boolean }
class AtLeast(val n: Int) : Rule {
    override fun matches(x: Int) = x >= n
}
class And(val a: Rule, val b: Rule) : Rule {
    override fun matches(x: Int) = a.matches(x) && b.matches(x)
}`,'if (And(AtLeast(2), AtLeast(3)).matches(2)) 1 else 0',0)
pattern('Iterator',257,'A report consumes only the first few rows of a ledger.',
'Expose traversal with hasNext and next. The consumer can stop early without knowing whether data lives in an array, a tree or a paged source.',
'Keep one cursor per traversal. Reusing an exhausted cursor yields no values. Standard collection iterators usually suffice.',
'Obtain a fresh cursor / Advance while data remains / Stop at the requested count',
'x available rows, y requested. Return rows visited.','min',
`fun visit(rows: Iterable<Int>, limit: Int): Int {
    val cursor = rows.iterator()
    var n = 0
    while (n < limit && cursor.hasNext()) {
        cursor.next()
        n++
    }
    return n
}`,'visit(listOf(4, 8), 3)',2)
pattern('Mediator',273,'A form enables submission only when its two controls agree.',
'Route changes to a coordinator. It reads both controls and updates the button. Neither field needs a reference to its sibling.',
'Keep domain validation separate. A mediator coordinating every screen can accumulate unrelated responsibilities.',
'Edit a field / Coordinator reads both values / Coordinator updates the button',
'x and y entered codes. Return 1 for equal codes or 0 otherwise.','eq',
`class Field(var value: Int)
class Button(var enabled: Boolean = false)
class Form(val a: Field, val b: Field, val send: Button) {
    fun changed() { send.enabled = a.value == b.value }
}
fun refresh(): Int {
    val button = Button()
    Form(Field(4), Field(4), button).changed()
    return if (button.enabled) 1 else 0
}`,'refresh()',1)
pattern('Memento',283,'A user edits a quote and wants to undo the last change.',
'Let the owner capture its state in a snapshot. A history manager stores the snapshot and asks the owner to restore it later. Immutable snapshots cannot drift with later edits.',
'Large snapshots cost memory. Restoring local state cannot reverse an external bank transfer.',
'Save original amount / Edit the draft / Restore the snapshot',
'x original, y edited amount. Return amount after undo.','first',
`class Draft(var amount: Int) {
    data class Snapshot(val saved: Int)
    fun save() = Snapshot(amount)
    fun restore(s: Snapshot) { amount = s.saved }
}
fun undo(): Int {
    val d = Draft(3)
    val before = d.save()
    d.amount = 8
    d.restore(before)
    return d.amount
}`,'undo()',3)
pattern('Observer',293,'Receipts and analytics both react to a completed payment.',
'Subscribers register with a publisher. On a payment it traverses a snapshot of listeners. A listener leaving during notification affects the next event.',
'This in-memory example is synchronous and has no durable delivery. Slow or failing observers can delay the publisher.',
'Publish an event / Snapshot the subscribers / Notify each listener once',
'x events, y stable listeners. Return total callback invocations.','mul',
`class Events {
    private val listeners = mutableListOf<() -> Unit>()
    fun subscribe(f: () -> Unit) { listeners.add(f) }
    fun publish() = listeners.toList().forEach { it() }
}
fun calls(): Int {
    var n = 0
    val bus = Events()
    repeat(2) { bus.subscribe { n++ } }
    repeat(3) { bus.publish() }
    return n
}`,'calls()',6)
pattern('State',305,'A ticket changes how it handles payment after the first success.',
'The current state decides the response and the next state. Once paid, another payment request leaves the ticket paid. A strategy is usually selected externally instead.',
'A simple enum and a when expression are often enough for a tiny lifecycle. Define behavior for repeated and invalid events.',
'Start unpaid / First payment enters Paid / Repeated payments stay Paid',
'x previous payments, y new payments. Return 1 if paid after the events or 0 if unpaid.','paid',
`interface Stage { fun pay(): Stage }
object Open : Stage { override fun pay() = Paid }
object Paid : Stage { override fun pay() = this }
class Ticket(var stage: Stage = Open) {
    fun pay() { stage = stage.pay() }
}
fun runTicket(): Int {
    val t = Ticket()
    repeat(2) { t.pay() }
    return if (t.stage === Paid) 1 else 0
}`,'runTicket()',1)
pattern('Strategy',315,'A checkout selects a different discount policy for each campaign.',
'Pass the chosen algorithm to checkout through a function or interface. The caller selects the policy. Checkout remains responsible for applying it once.',
'Use a function for stateless rules. State is a better fit when previous events determine the next behavior.',
'Select a policy / Apply it to the cart / Return the discounted price',
'x cost, y discount. Return price after discount with a zero floor.','left',
`fun interface Policy { fun price(n: Int): Int }
class Checkout(val policy: Policy) {
    fun quote(n: Int) = policy.price(n)
}
val sale = Policy { maxOf(0, it - 2) }`,'Checkout(sale).quote(7)',5)
pattern('Template Method',325,'Several reports need the same validation and export sequence with a different adjustment.',
'Keep the algorithm order in a final method. A subclass overrides only the variable step. This prevents a report variant from silently dropping validation.',
'Inheritance fixes the surrounding workflow. Prefer a strategy when callers must swap behavior at runtime.',
'Validate the input / Invoke the adjustment hook / Apply the common zero floor',
'x original, y adjustment subtracted by the hook. Return twice the nonnegative adjusted value.','reward',
`abstract class Report {
    fun export(n: Int): Int {
        require(n >= 0)
        return 2 * maxOf(0, adjust(n))
    }
    protected abstract fun adjust(n: Int): Int
}
class Net : Report() {
    override fun adjust(n: Int) = n - 2
}`,'Net().export(5)',6)
pattern('Visitor',331,'A ledger needs a new net-total report across stable charge and refund types.',
'Each entry calls a type-specific method on the visitor. The entry chooses the overload using its own type. The visitor supplies the operation, so a new report can be added separately.',
'Adding a new entry type requires changing every visitor. Prefer normal methods if types change frequently and operations are stable.',
'Pass a report to each entry / Entries select their visit overload / Report sums signed contributions',
'x charges, y refunds. Return signed net.','sub',
`interface Entry { fun accept(v: Report): Int }
class Charge(val n: Int) : Entry {
    override fun accept(v: Report) = v.visit(this)
}
class Refund(val n: Int) : Entry {
    override fun accept(v: Report) = v.visit(this)
}
interface Report {
    fun visit(c: Charge): Int
    fun visit(r: Refund): Int
}
object Net : Report {
    override fun visit(c: Charge) = c.n
    override fun visit(r: Refund) = -r.n
}
val ledger = listOf<Entry>(Charge(7), Refund(2))`,'ledger.sumOf { it.accept(Net) }',5)

// Labels map to the concrete Kotlin example. The first element describes the relationship.
const connections=`fork|Dispatch|City.create|Bike courier|send asks the subclass for a product before calling quote.|How can you introduce a second region without copying send?
fork|Local|Pay|Print|Both products come from the same regional factory.|What prevents a caller from mixing providers?
chain|QuoteBuilder|fee(2)|Quote(7)|Changing the builder later leaves the earlier quote intact.|Which validation belongs in build rather than fee?
fork|Original|Saved plan 5|Revised plan 2|Both values originate from one configuration but have different limits.|What happens if both copies contain the same mutable list?
merge|CurrencyTable|Caller A|Caller B|Both lookups converge on the same object identity.|Would a second JVM see that same object?
chain|Gateway|Adapter|Legacy|300 cents becomes 3 dollars at the interface boundary.|How should a gateway respond to 301 cents?
chain|Urgent|Channel|SMS|Urgency determines the repeat count. SMS determines cost per delivery.|Could you add an email channel without subclassing Urgent?
fork|Bundle|Line 2|Bundle of 4|A parent sees the same total operation on both child types.|Which object should know whether the second child is nested?
chain|Caller|Insured +2|Base price 6|The outer call waits for the inner answer before adding its fee.|Would a percentage tax before insurance give the same result as after?
fork|Orders|Stock 4|Shipping 3|One method coordinates two independent services.|Where should a stock-specific validation rule live?
merge|Format 2|Line A|Line B|Both lines reuse one format. Their amounts remain separate.|Which fields would make sharing unsafe?
chain|User 2|Guard owner 3|View|The guard rejects the request before invoking View.|What happens if another route exposes the underlying View?
chain|Refund 6|Limit 3|Limit 10|The first handler forwards. The second accepts and stops.|Who responds if every handler declines?
chain|Queue|Credit +2|Wallet 3|The queued object captures the receiver and the credit amount.|How would a duplicate command change the final balance?
fork|And|AtLeast 2|AtLeast 3|The left check succeeds on 2. The right fails, so the result is false.|How could you support OR without editing AtLeast?
chain|Report|Cursor|Rows 4 and 8|A third request finds an exhausted cursor.|Why would two reports need two separate iterators?
merge|Form|Field A|Field B|The mediator compares both inputs and updates the button.|Where should a third field announce a change?
chain|Draft 3|Snapshot 3|Restored 3|The snapshot survives the intermediate edit to 8.|Can undo also cancel a payment sent to a bank?
fork|Events|Listener A|Listener B|Each publication calls two listeners. Three publications produce six calls.|What happens if A unsubscribes during the first delivery?
chain|Open|Paid|Paid again|The same pay operation has different effects before and after the transition.|Which object decides what a repeated event does?
chain|Checkout|Sale policy|Price 5|The selected policy removes two units from seven.|Who selects the algorithm, and could it change between requests?
chain|Validate 5|Adjust to 3|Export 6|The subclass controls only the middle operation.|Can a subclass skip validation by overriding export?
merge|Net visitor|Charge +7|Refund −2|Each entry selects a different overload. Net receives both contributions.|How many visitors must change when you introduce a new entry type?`.split('\n')
connections.forEach((line,i)=>{
 const [shape,...values]=line.split('|')
 patternCards[i].map={shape,labels:values.slice(0,3),explanation:values[3],question:values[4]}
})
