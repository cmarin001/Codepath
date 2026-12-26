# Coverage and backlog

> The table below describes the eight long lessons and what was planned next. Since 26 December 2026, 173 short lessons cover most of those plans: see [README.md](README.md). The Roadmap shows them on each topic.

Every one of the 88 modules of the Roadmap, on 25 December 2026. "Today" comes from the curriculum. "Next" is a proposal, not a promise.

- 11 modules link to at least one of the 8 visual lessons that are built and tested (evidence: `tests/visuals.cjs` and `tests/visual/see-*.png`).
- 67 have a next visual lesson: 17 in wave 1, 23 in wave 2, 21 in wave 3, 6 in wave 4.
- 21 do not need one now: their ideas are names, tools or lists, or they already have a model.

A built lesson covers the topics that `visuals.js` names, not the whole module.

## Order

1. **Wave 1**: ideas that are hard to see in words, used every day, and close to models that we have. The join lesson opens the way for the PostgreSQL ones; the payment lesson for messages, retries and load.
2. **Wave 2**: ideas that build on wave 1.
3. **Wave 3**: useful, with a good guide already.
4. **Wave 4**: optional paths.

A lesson enters the site only when its model has a test, its challenge can be solved, both languages are complete, and somebody has looked at it on a phone.

## Matrix

| Stage | Module | Today | Visual lesson | Next | Model of the next one | Wave |
|---:|---|---|---|---|---|---:|
| 0 | Break a problem down | Full lesson with a model | Has its own model already | — | — | — |
| 0 | Reason with conditions | Full lesson with a model | Has its own model already | — | — | — |
| 0 | Give each part one job | Full lesson with a model | Has its own model already | — | — | — |
| 1 | Kotlin foundations | Code lesson | **Built:** Values, references and memory | A `for` and a `when`, line by line | Runs in the Kotlin interpreter | 2 |
| 1 | Null, casts and errors | Guide in words | Planned | The path of a null through `?.` and `?:` | Really calculated in JavaScript | 3 |
| 1 | Functions in depth | Guide in words | Planned | A function call: parameters, frame, return | Runs in the Kotlin interpreter | 2 |
| 1 | The Java path | Code lesson | **Built:** Values, references and memory | Pass by value with objects, in Java | Labelled model | 3 |
| 1 | The Rust path | Code lesson | Planned | Ownership moves from one name to another | Labelled model | 4 |
| 1 | Other backend languages | Guide in words | Planned | Same task, three run models | Labelled model | 4 |
| 1 | The TypeScript path | Guide in words | Planned | What remains after the types are removed | Labelled model | 4 |
| 2 | Objects and interfaces | Code lesson | Planned | One interface, two objects: which method runs | Labelled model | 2 |
| 2 | Objects in Java | Guide in words | Planned | Fields, constructors and the order they run | Labelled model | 3 |
| 2 | Kotlin classes | Guide in words | Planned | `==` against `===` on two objects | Labelled model | 3 |
| 2 | Packages and code organisation | Guide in words | Words are enough | — | — | — |
| 2 | Functional thinking | Code lesson | Planned | A list through map, filter and fold | Really calculated in JavaScript | 2 |
| 2 | TypeScript in depth | Guide in words | Planned | Narrowing a union, branch by branch | Labelled model | 4 |
| 3 | Data structures and algorithms | Code lesson | **Built:** Big O and growth; Merge sort, step by step | Binary search, two pointers, stack | Runs in the Kotlin interpreter | 1 |
| 3 | Kotlin collections | Guide in words | Planned | List, set and map: the same question, the work counted | Really calculated in JavaScript | 2 |
| 3 | Java collections and lambdas | Guide in words | Planned | A stream is lazy: what is pulled and when | Labelled model | 3 |
| 3 | Trees, heaps and tries | Guide in words | **Built:** Search trees | A heap that repairs itself, and a trie | Really calculated in JavaScript | 1 |
| 3 | Graphs and paths | Guide in words | **Built:** The cheapest route | Topological sort, union-find | Really calculated in JavaScript | 1 |
| 3 | Harder algorithms and limits | Guide in words | **Built:** Big O and growth | The table of a dynamic program, cell by cell | Really calculated in JavaScript | 2 |
| 4 | The Java standard library | Guide in words | Words are enough | — | — | — |
| 4 | Build tools, logs and documentation | Guide in words | Words are enough | — | — | — |
| 4 | Linux and the shell | Terminal practice | Planned | Permissions: who may do what to a file | Labelled model | 3 |
| 4 | Kotlin libraries, files and dates | Guide in words | Words are enough | — | — | — |
| 4 | Kotlin tools and Java together | Guide in words | Words are enough | — | — | — |
| 4 | Kotlin beyond the server | Guide in words | Words are enough | — | — | — |
| 4 | Version control | Guide in words | Planned | Commits, branches, merge and rebase as a graph | Labelled model | 1 |
| 4 | Working with AI tools | Guide in words | Planned | What an agent may do: permission, tool, approval | Labelled model | 2 |
| 4 | Pipelines and text | Guide in words | Planned | A line through a pipe | Labelled model | 3 |
| 4 | Bash scripts | Guide in words | Planned | Quotes and expansion of one command | Labelled model | 3 |
| 5 | How a request travels | Full lesson with a model | Planned | A name becomes an address: caches and servers | Labelled model | 2 |
| 5 | TCP, UDP and remote calls | Guide in words | Planned | TCP: open, lose a packet, send it again | Labelled model | 1 |
| 5 | Addresses and networks | Guide in words | Planned | Which addresses fit in a subnet | Really calculated in JavaScript | 3 |
| 5 | Frontend basics | Guide in words | Words are enough | — | — | — |
| 5 | How a computer works | Guide in words | **Built:** Values, references and memory | Process, thread and time slices | Labelled model | 2 |
| 5 | HTTP in detail | Guide in words | Planned | Cache headers: who answers, and when | Labelled model | 2 |
| 5 | Look after a Linux machine | Guide in words | Words are enough | — | — | — |
| 6 | Design patterns | Code lesson | Planned | Strategy and observer: which object is called | Labelled model | 3 |
| 6 | Clean code | Guide in words | Words are enough | — | — | — |
| 6 | Design principles | Guide in words | Planned | A dependency turned around | Labelled model | 3 |
| 6 | Design systems | Guide in words | Words are enough | — | — | — |
| 6 | Components and running the system | Guide in words | Words are enough | — | — | — |
| 7 | Relational databases and SQL | Code lesson | **Built:** SQL joins | GROUP BY: rows become groups | Runs in PostgreSQL | 1 |
| 7 | Other relational engines | Guide in words | Words are enough | — | — | — |
| 7 | Transactions, indexes and schema change | Architecture simulator | **Built:** SQL joins | Two transactions: what each one sees. An index as a tree | Runs in PostgreSQL | 1 |
| 7 | Choose the right kind of database | Guide in words | Planned | One question, four ways to store it | Labelled model | 3 |
| 7 | NoSQL and specialised stores | Guide in words | Planned | Partition key: where a row goes | Labelled model | 3 |
| 8 | Design an HTTP API | Code lesson | Planned | Pages by offset and by cursor while rows arrive | Runs in PostgreSQL | 2 |
| 8 | Other API styles | Guide in words | Planned | One screen by REST and by GraphQL: trips and bytes | Labelled model | 4 |
| 8 | Authentication | Guide in words | Planned | Login with OAuth and PKCE: who holds what | Labelled model | 1 |
| 8 | Real-time data | Guide in words | Planned | Polling, SSE and WebSocket: messages in a minute | Labelled model | 3 |
| 8 | Web servers | Terminal practice | Planned | One loop against one thread per request | Labelled model | 3 |
| 8 | API design in depth | Guide in words | Planned | Status, retry and version on one request | Labelled model | 3 |
| 8 | Node.js: the runtime | Guide in words | Planned | The event loop: which callback is next | Labelled model | 2 |
| 9 | Spring Boot services | Code lesson | Planned | One request through filter, controller, service and transaction | Labelled model | 2 |
| 9 | Kotlin on the server | Guide in words | Words are enough | — | — | — |
| 9 | Talk to the database from Java | Guide in words | Planned | The N+1 queries, counted | Runs in PostgreSQL | 1 |
| 9 | Other JVM frameworks | Guide in words | Words are enough | — | — | — |
| 9 | Node.js applications | Guide in words | Words are enough | — | — | — |
| 10 | Testing and quality | Guide in words | Planned | Which test finds the fault, and how late | Labelled model | 3 |
| 10 | Testing tools for the JVM | Guide in words | Words are enough | — | — | — |
| 11 | Coroutines | Code lesson | Planned | A scope, two children and a cancellation | Labelled model | 1 |
| 11 | Threads and shared data | Code lesson | Planned | A lost update, and a deadlock | Labelled model | 1 |
| 11 | Caching | Architecture simulator | Planned | Hit, miss, expiry and a stampede | Labelled model | 1 |
| 11 | Make a backend fast | Guide in words | Planned | Little's law: queue, time and load | Really calculated in JavaScript | 2 |
| 11 | Performance antipatterns | Guide in words | Planned | Chatty calls against one batch | Labelled model | 3 |
| 12 | Think in systems | Architecture simulator | Planned | Latency along one request | Labelled model | 2 |
| 12 | Load balancers, CDNs and gateways | Guide in words | Planned | A load balancer with a slow server | Labelled model | 1 |
| 12 | Stay available | Guide in words | Planned | Two copies, one failure: the arithmetic | Really calculated in JavaScript | 2 |
| 12 | Messages between services | Architecture simulator, Terminal practice | Planned | Partitions, groups and order | Labelled model | 1 |
| 12 | Work in the background | Guide in words | **Built:** Paying once: idempotency | A job that runs twice | Labelled model | 2 |
| 12 | Messaging patterns | Guide in words | Planned | A saga and its compensations | Labelled model | 2 |
| 12 | Survive failure and load | Architecture simulator, Terminal practice | Planned | Timeout, retry with jitter, circuit breaker | Labelled model | 1 |
| 12 | Scale the data | Architecture simulator | Planned | Consistent hashing: how many keys move | Really calculated in JavaScript | 1 |
| 13 | Web security | Guide in words | **Built:** How a browser trusts a certificate | SQL injection: text against parameters | Runs in PostgreSQL | 1 |
| 13 | Containers | Terminal practice | Planned | Image layers: what is rebuilt | Labelled model | 2 |
| 13 | Build and deploy safely | Guide in words | Planned | Canary: how many people meet a fault | Labelled model | 2 |
| 13 | See inside a running system | Terminal practice | Planned | One trace over four services | Labelled model | 2 |
| 13 | Permissions, API keys and compliance | Guide in words | Planned | Roles and rules for one request | Labelled model | 2 |
| 14 | Architecture and system design | Architecture simulator | Planned | The same feature in one program and in three services | Labelled model | 3 |
| 14 | Data patterns: CQRS and events | Guide in words | Planned | CQRS: the read side arrives later | Labelled model | 2 |
| 14 | Cloud design patterns | Guide in words | Planned | Bulkhead: one full pool, the others alive | Labelled model | 3 |
| 14 | Search engines | Guide in words | Planned | An inverted index and its score | Really calculated in JavaScript | 3 |
| 14 | Domain-driven design and enterprise patterns | Guide in words | Words are enough | — | — | — |
| 15 | Capstones and incidents | Architecture simulator, Terminal practice | Words are enough | — | — | — |
| 15 | Systems programming in Rust | Code lesson | Planned | Big and little endian | Really calculated in JavaScript | 4 |

## Work on the player

| Item | Why | When |
|---|---|---|
| Move the Visualizer's 34 traces to this player | One way to see a run | One at a time, when a lesson replaces a trace |
| The learner's own program in the sort lesson | Today four fixed programs run there | After wave 1 |
| Test in Firefox and Safari, on a real phone and with a screen reader | Only Chromium was used | Before the first release |
