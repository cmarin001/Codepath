// Reads twelve live roadmap.sh maps, merges topics that mean the same, checks every linked resource and rewrites the catalogue.
// Run by hand: node scripts/roadmap-refresh.mjs. Topic descriptions are deliberately not copied.
import {writeFileSync,existsSync,readFileSync} from 'node:fs'
const record='docs/journey/roadmap-source.json'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const get=(url,options={})=>fetch(url,{signal:AbortSignal.timeout(15000),...options})
const pool=async(items,size,work)=>{let i=0;await Promise.all(Array.from({length:size},async()=>{while(i<items.length)await work(items[i++])}))}
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')

// [letter used in the catalogue, roadmap.sh name, title]
const roads=[['b','backend','Backend'],['s','system-design','System Design'],['j','java','Java'],['k','kotlin','Kotlin'],['p','backend-performance-best-practices','Backend Performance'],
 ['c','computer-science','Computer Science'],['a','software-design-architecture','Software Design and Architecture'],['i','api-design','API Design'],['t','typescript','TypeScript'],['n','nodejs','Node.js'],['h','shell-bash','Shell and Bash'],['d','design-system','Design System']]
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
  'Conduct regular performance testing and benchmarking to identify performance regressions, track improvements, and fine-tune optimization efforts over time':'Performance Testing and Benchmarks'},
 // Many entries of these maps are pieces of one idea ($1, $#, $@). They share one guide with a name that says so.
 c:{
  'C':'C and C++','C++':'C and C++','Big-Theta':'Asymptotic Notation','Big Omega':'Asymptotic Notation','Small O':'Asymptotic Notation','Small Omega':'Asymptotic Notation','Constant':'Common Growth Rates',
  'Logarithmic':'Common Growth Rates','Linear':'Common Growth Rates','Polynomial':'Common Growth Rates','Exponential':'Common Growth Rates','Factorial':'Common Growth Rates','Tail Recursion':'Recursion and Tail Recursion',
  'Non-Tail Recursion':'Recursion and Tail Recursion','Bubble Sort':'Bubble, Selection and Insertion Sort','Selection Sort':'Bubble, Selection and Insertion Sort','Insertion Sort':'Bubble, Selection and Insertion Sort',
  'Full Binary Tree':'Binary Tree','Complete Binary Tree':'Binary Tree','Pre-Order Traversal':'Tree Traversal','In-Order Traversal':'Tree Traversal','Post Order Traversal':'Tree Traversal','Balanced Tree':'Balanced Trees',
  'Unbalanced Tree':'Balanced Trees','Balanced Search Trees':'Balanced Trees','2 3 Search Trees':'Multiway Trees (2-3, 2-3-4, K-ary)','2 3 4 Trees':'Multiway Trees (2-3, 2-3-4, K-ary)',
  'K-ary / M-ary Tree':'Multiway Trees (2-3, 2-3-4, K-ary)','Directed Graph':'Graph','Undirected Graph':'Graph','Adjacency Matrix':'Adjacency Matrix and List','Adjacency List':'Adjacency Matrix and List',
  'Bellman Ford\'s Algorithm':'Bellman-Ford Algorithm','Spanning Tree':'Spanning Trees: Kruskal and Prim','Kruskal\'s Algorithm':'Spanning Trees: Kruskal and Prim','Prim\'s Algorithm':'Spanning Trees: Kruskal and Prim',
  'Finding Hamiltonian Paths':'Backtracking Problems','Solving N Queen Problem':'Backtracking Problems','Maze Solving Problem':'Backtracking Problems','The Knight\'s Tour Problem':'Backtracking Problems',
  'LRU Cache':'Cache Eviction: LRU, LFU and MFU','LFU Cache':'Cache Eviction: LRU, LFU and MFU','MFU Cache':'Cache Eviction: LRU, LFU and MFU','String Search & Manipulations':'String Search',
  'Search Pattern in Text':'String Search','Brute Force Search':'String Search','Substring Search':'String Search','Robin-Karp':'Rabin-Karp Algorithm','Knuth-Morris Pratt':'Knuth-Morris-Pratt and Boyer-Moore',
  'Boyer-Moore':'Knuth-Morris-Pratt and Boyer-Moore','P':'P vs NP','NP':'P vs NP','P = NP':'P vs NP','Co-NP':'P vs NP','NP Hard':'NP-Complete and NP-Hard','NP Complete':'NP-Complete and NP-Hard',
  'Travelling Salesman Problem':'Famous Hard Problems','Knapsack Problem':'Famous Hard Problems','Longest Path Problem':'Famous Hard Problems','Instructions and Programs':'How CPU Executes Programs',
  'Endianess':'Endianness','Big Endian':'Endianness','Little Endian':'Endianness','Unicode':'Character Encodings','ASCII':'Character Encodings','Processes and Threads':'Processes vs Threads',
  'Lock / Mutex / Semaphore':'Locks, Mutexes and Semaphores','OSI Model':'OSI and TCP/IP Models','TCP/IP Model':'OSI and TCP/IP Models','DDL':'SQL Sublanguages: DDL, DML, DQL and DCL',
  'DML':'SQL Sublanguages: DDL, DML, DQL and DCL','DQL':'SQL Sublanguages: DDL, DML, DQL and DCL','DCL':'SQL Sublanguages: DDL, DML, DQL and DCL','Locking':'Database Locking',
  'Hashing / Encryption / Encoding':'Hashing, Encryption and Encoding','Hashing Algorithms':'Hashing, Encryption and Encoding','GoF Design Patterns':'Design Patterns','Common UML Diagrams':'UML Diagrams',
  'Usecase Diagrams':'UML Diagrams','Activity Diagrams':'UML Diagrams','Statemachine Diagrams':'UML Diagrams','Pick a Language':'Pick a Backend Language','Array':'Arrays','SQL vs NoSQL Databases':'SQL vs NoSQL',
  'Normalization / Denormalization':'Normalization','ACID Model':'ACID','Indexes':'Database Indexes','Database Federation':'Federation','Replication':'Data Replication','Sharding':'Sharding Strategies',
  'Databases':'More about Databases','System Design':'What is System Design?','Horizontal vs Vertical Scaling':'Horizontal Scaling','Load Balancing':'Load Balancers','CDN':'Content Delivery Networks',
  'Proxy':'LB vs Reverse Proxy','Queues':'Message Brokers','Long Polling':'Long / Short Polling','Short Polling':'Long / Short Polling','Web Sockets':'WebSockets','SSE':'Server Sent Events','DNS':'DNS and how it works?',
  'HTTP':'What is HTTP?','TLS & HTTPS':'HTTPS','Security':'Web Security','OWASP Top 10':'OWASP Risks'},
 i:{
  'Understand TCP / IP':'OSI and TCP/IP Models','URL, Query & Path Parameters':'URL, Query and Path Parameters','Resource modeling':'Resource Modeling','URI Design':'URI Design and Naming',
  'Naming Conventions':'URI Design and Naming','Filtering, Sorting & Search':'Filtering, Sorting and Search','Error Handling':'API Error Handling','RFC 7807 - Problem Details':'Problem Details (RFC 7807)',
  'Rate Limiting / Throttling':'Rate Limiting','Batch Processing':'Batch Processing in APIs','Performance Metrics':'API Performance','Readme.com':'API Documentation Tools','Stoplight':'API Documentation Tools',
  'Common Vulnerabilities':'API Security','Best Practices':'API Security','ABAC':'ABAC and PBAC','PBAC':'ABAC and PBAC','MAC':'MAC and DAC','DAC':'MAC and DAC','Scopes & Permissions':'Scopes and Permissions',
  'API Keys & Management':'API Keys','Key Generation & Rotation':'API Keys','GDPR':'Personal Data: GDPR, CCPA and PII','CCPA':'Personal Data: GDPR, CCPA and PII','PII':'Personal Data: GDPR, CCPA and PII',
  'Load Balancing':'Load Balancers','Messaging Queues':'Message Brokers','Web Sockets':'WebSockets','Basics of DNS':'DNS and how it works?','HTTP':'What is HTTP?','Learn the Basics':'Learn about APIs',
  'What are APIs':'Learn about APIs','RESTful APIs':'REST','Simple JSON APIs':'JSON APIs','Building JSON / RESTful APIs':'JSON APIs','SOAP APIs':'SOAP','GraphQL APIs':'GraphQL','gRPC APIs':'gRPC',
  'Idempotency':'Idempotent Operations','Caching Strategies':'Caching','Swagger / Open API':'Open API Specs','BFF Pattern':'Backends for Frontend','Real-time APIs':'Real-Time Data',
  'Event Driven Architecture':'Event-Driven','Microservices Architecture':'Microservices','Rabbit MQ':'RabbitMQ','Error Handling / Retries':'Timeouts and Retries','Profiling and Monitoring':'Performance Monitoring',
  'Performance Testing':'Performance Testing and Benchmarks','Load Testing':'Performance Testing and Benchmarks','Authentication Methods':'Authentication','Basic Auth':'Basic Authentication',
  'Token Based Auth':'Token Authentication','OAuth 2.0':'OAuth','Session Based Auth':'Cookie Based Auth','OIDC':'OpenID','Authorization Methods':'Authorization'},
 a:{
  'GoF Design Patterns':'Design Patterns','Abstract Classes':'Abstract and Concrete Classes','Concrete Classes':'Abstract and Concrete Classes','Class Variants':'Abstract and Concrete Classes',
  'Clean Code Principles':'Clean Code','Meaningful names over comments':'Meaningful Names','Be consistent':'Consistent Style','Indentation and Code Style':'Consistent Style',
  'Keep methods / classes / files small':'Small Methods and Files','Minimize cyclomatic complexity':'Cyclomatic Complexity','Pure functions':'Pure Functions',
  'Avoid passing nulls, booleans':'Avoid Passing Nulls and Booleans','Use correct constructs':'Use Correct Constructs','Keep framework code distant':'Keep Framework Code Distant',
  'Organize code by actor it belongs to':'Organize Code by Actor','Command query separation':'Command Query Separation','Tests should be fast and independent':'Fast, Independent Tests',
  'Keep it simple and refactor often':'Keep It Simple and Refactor Often','Encapsulate what varies':'Encapsulate What Varies','Program against abstractions':'Program Against Abstractions',
  'Tell, don\'t ask':'Tell, Don\'t Ask','Model-Driven Design':'Domain-Driven Design','Usecases':'Use Cases','Distributed':'Distributed Architectures','Structural':'Component-Based Architecture',
  'Component-Based':'Component-Based Architecture','Layered':'Layered Architecture','Layered Architectures':'Layered Architecture','Model-View Controller':'Model-View-Controller',
  'Message Queues / Streams':'Message Brokers','Scope / Visibility':'Access Specifiers','Commands / Queries':'CQRS','Monolithic':'Monolith','Serverless Architecture':'Serverless','Publish-Subscribe':'Publisher/Subscriber'},
 t:{
  'Inheritance vs Polymorphism':'Polymorphism','TypeScript vs JavaScript':'TypeScript and JavaScript Together','TS and JS Interoperability':'TypeScript and JavaScript Together','Compiler Options':'tsconfig.json',
  'Installation and Configuration':'tsconfig.json','tsc':'Running TypeScript','ts-node':'Running TypeScript','TS Playground':'Running TypeScript','boolean':'TypeScript Types','number':'TypeScript Types',
  'string':'TypeScript Types','null':'null, undefined and void','undefined':'null, undefined and void','void':'null, undefined and void','any':'any, unknown and never','unknown':'any, unknown and never',
  'never':'any, unknown and never','Type Inference':'Type Inference in TypeScript','Object':'Object Types','Array':'Arrays and Tuples in TypeScript','Tuple':'Arrays and Tuples in TypeScript','Enum':'TypeScript Enums',
  'TypeScript Functions':'Typing Functions','Interface':'TypeScript Interfaces','Interface Declaration':'TypeScript Interfaces','Extending Interfaces':'TypeScript Interfaces','Type Aliases':'Types vs Interfaces',
  'Combining Types':'Union Types','Type Guards / Narrowing':'Type Narrowing','instanceof':'Type Narrowing','Equality':'Type Narrowing','Truthiness':'Type Narrowing','as [type]':'Type Assertions','as any':'Type Assertions',
  'Non-null Assertion':'Type Assertions','as const':'as const and satisfies','satisfies keyword':'as const and satisfies','keyof Operator':'keyof and typeof','typeof':'keyof and typeof','Class':'TypeScript Classes',
  'Classes':'TypeScript Classes','Constructor Params':'TypeScript Classes','Constructor Overloading':'TypeScript Classes','Access Modifiers':'TypeScript Classes',
  'Abstract Classes':'Abstract Classes and Overriding in TypeScript','Method Overriding':'Abstract Classes and Overriding in TypeScript','Generics':'TypeScript Generics','Generic Types':'TypeScript Generics',
  'Partial':'Partial, Readonly and Record','Readonly':'Partial, Readonly and Record','Record':'Partial, Readonly and Record','Pick':'Pick and Omit','Omit':'Pick and Omit','Exclude':'Exclude, Extract and NonNullable',
  'Extract':'Exclude, Extract and NonNullable','NonNullable':'Exclude, Extract and NonNullable','Parameters':'Parameters, ReturnType and Awaited','ReturnType':'Parameters, ReturnType and Awaited',
  'InstanceType':'Parameters, ReturnType and Awaited','Awaited':'Parameters, ReturnType and Awaited','External Modules':'TypeScript Modules','Namespace Augmentation':'Namespaces',
  'Ambient Modules':'Ambient Modules and Global Augmentation','Global Augmentation':'Ambient Modules and Global Augmentation','Ecosystem':'TypeScript Tooling','Formatting':'TypeScript Tooling',
  'Linting':'TypeScript Tooling','Useful Packages':'TypeScript Tooling','Build Tools':'TypeScript Tooling'},
 n:{
  'What is Node.js?':'Introduction to Node.js','Why use Node.js?':'Introduction to Node.js','History of Node.js':'Introduction to Node.js','[global] keyword':'Node.js vs Browser',
  'Monitor Changes (Dev)':'Watch Mode and nodemon','--watch':'Watch Mode and nodemon','nodemon':'Watch Mode and nodemon','Modules':'Node.js Modules','CommonJS':'Node.js Modules','ESM':'Node.js Modules',
  'Creating & Importing':'Node.js Modules','Global Installation':'npm','Local Installation':'npm','Updating Packages':'npm','Running Scripts':'npm Scripts and npx','npx':'npm Scripts and npx',
  'npm workspaces':'npm Workspaces','setTimeout':'Node.js Timers','setInterval':'Node.js Timers','setImmediate':'Node.js Timers','process.nextTick':'Node.js Timers','Error Handling':'Node.js Errors',
  'JavaScript Errors':'Node.js Errors','System Errors':'Node.js Errors','User Specified Errors':'Node.js Errors','Assertion Errors':'Node.js Errors','Callstack / Stack Trace':'Stack Traces','Debugging':'Debugging Node.js',
  'Using Debugger':'Debugging Node.js','node --inspect':'Debugging Node.js','Working with Files':'fs Module','fs module':'fs Module','fs-extra':'fs Module','path module':'path Module','__dirname':'path Module',
  '__filename':'path Module','process.cwd()':'path Module','glob':'glob, globby and chokidar','globby':'glob, globby and chokidar','chokidar':'glob, globby and chokidar','Streams':'Node.js Streams',
  'process.argv':'Command Arguments in Node.js','commander':'Command Arguments in Node.js','dotenv package':'Environment Variables in Node.js','process.env':'Environment Variables in Node.js',
  'process.stdin':'Standard Input and Output in Node.js','stdout / stderr':'Standard Input and Output in Node.js','Exitting / Exit Codes':'Exit Codes in Node.js','prompts package':'Prompts and Inquirer',
  'Inquirer Package':'Prompts and Inquirer','chalk package':'chalk, figlet and cli-progress','figlet package':'chalk, figlet and cli-progress','cli-progress':'chalk, figlet and cli-progress',
  'Building & Consuming APIs':'Building and Consuming APIs in Node.js','http module':'http Module','fastify':'Fastify','fetch':'HTTP Clients: fetch, axios, ky and got','axios':'HTTP Clients: fetch, axios, ky and got',
  'ky':'HTTP Clients: fetch, axios, ky and got','got package':'HTTP Clients: fetch, axios, ky and got','jsonwebtoken':'jsonwebtoken and Passport.js','passport.js':'jsonwebtoken and Passport.js',
  'Template Engines':'Template Engines: ejs, pug and marko','ejs':'Template Engines: ejs, pug and marko','pug':'Template Engines: ejs, pug and marko','marko':'Template Engines: ejs, pug and marko',
  'Working with Databases':'Databases from Node.js','Native Drivers':'Databases from Node.js','Drizzle':'Drizzle and Knex','Knex':'Drizzle and Knex','TypeORM':'TypeORM and Sequelize','Sequelize':'TypeORM and Sequelize',
  'Testing':'Testing Node.js: node:test, Vitest and Jest','node:test':'Testing Node.js: node:test, Vitest and Jest','Vitest':'Testing Node.js: node:test, Vitest and Jest',
  'Jest':'Testing Node.js: node:test, Vitest and Jest','Playwright':'Playwright and Cypress','Cypress':'Playwright and Cypress','Logging':'Logging in Node.js: Winston and Morgan',
  'Winston':'Logging in Node.js: Winston and Morgan','Morgan':'Logging in Node.js: Winston and Morgan','Keep app Running':'Keep Node.js Running: pm2','pm2':'Keep Node.js Running: pm2','Threads':'Worker Threads',
  'Child Process':'Child Process and Cluster','Cluster':'Child Process and Cluster','Using APM':'Application Performance Monitoring'},
 h:{
  'bash':'What is Bash?','Introduction':'What is Bash?','What is scripting?':'What is Bash?','Setting Up Bash':'What is Bash?','dash':'Popular Shells','fish':'Popular Shells','zsh':'Popular Shells','tcsh':'Popular Shells',
  'ksh':'Popular Shells','PowerShell':'PowerShell and cmd','cmd':'PowerShell and cmd','Navigate between dirs':'Moving Between Directories','pwd':'Moving Between Directories','cd':'Moving Between Directories',
  'ls':'Moving Between Directories','Files & Directories':'Files and Directories','cp':'Files and Directories','mv':'Files and Directories','rm':'Files and Directories','touch':'Files and Directories',
  'mkdir':'Files and Directories','rmdir':'Files and Directories','cat':'Viewing Files','less, more':'Viewing Files','head, tail':'Viewing Files','rwx':'File Permissions','chmod':'File Permissions',
  'chown':'File Ownership','chgrp':'File Ownership','?':'Wildcards and Globs','*':'Wildcards and Globs','[...]':'Wildcards and Globs','{...}':'Wildcards and Globs','Tab Completion':'Shell Shortcuts',
  'Bash Alias':'Shell Shortcuts','Repeat Commands':'Shell Shortcuts','Stop Execution':'Shell Shortcuts','Text Editors':'Text Editors in the Terminal','Nano':'Text Editors in the Terminal',
  'Vim':'Text Editors in the Terminal','Vi':'Text Editors in the Terminal','Emacs':'Text Editors in the Terminal','Basic Editor Ops.':'Text Editors in the Terminal','stdin, stdout, stderr':'stdin, stdout and stderr',
  'Redirects & Pipelines':'Redirection','Output redirection':'Redirection','Input redirection':'Redirection','Error redirection':'Redirection','Command substitution':'Command Substitution',
  'Process substitution':'Process Substitution','Here documents':'Here Documents and Here Strings','Here strings':'Here Documents and Here Strings','Regular Expressions':'Regular Expressions in the Shell',
  'Basic regex syntax':'Regular Expressions in the Shell','Extended regex':'Regular Expressions in the Shell','cut, paste':'cut, paste, join and split','join, split':'cut, paste, join and split',
  'sort':'sort, uniq, wc and nl','uniq':'sort, uniq, wc and nl','wc':'sort, uniq, wc and nl','nl':'sort, uniq, wc and nl','Comments':'Bash Script Anatomy','Running with Bash':'Running Shell Scripts',
  'Direct Execution':'Running Shell Scripts','Running with Source':'Running Shell Scripts','Create, Print, Modify':'Shell Variables','Environment vs Shell vars.':'Shell Variables',
  'Variables best practices':'Shell Variables','Function Scopes':'Variable Scopes','Special variables':'Special Variables','$1, $2, $3':'Script Arguments','$*':'Script Arguments','$0':'Script Arguments',
  '$#':'Script Arguments','$@':'Script Arguments','shift':'Script Arguments','Input/Output':'Reading Input and Printing','Read user input':'Reading Input and Printing','printf formatting':'Reading Input and Printing',
  'echo':'Reading Input and Printing','String Manipulation':'String Manipulation in Bash','String length':'String Manipulation in Bash','Pattern replacement':'String Manipulation in Bash',
  'Substring extraction':'String Manipulation in Bash','Case conversion':'String Manipulation in Bash','Strings':'String Manipulation in Bash','Bash Data Types':'Bash Arrays','Arrays':'Bash Arrays','Numeric':'Bash Arrays',
  'Associative Arrays':'Bash Arrays','Arithmetic':'Bash Operators','Logical':'Bash Operators','Comparison':'Bash Operators','File test':'Bash Operators','String operators':'Bash Operators',
  'Arithmetic expansion':'Shell Arithmetic','let':'Shell Arithmetic','expr':'Shell Arithmetic','bc':'Shell Arithmetic','exit':'Exit Codes','$?':'Exit Codes','Success vs failure':'Exit Codes',
  'Conditionals':'Bash Conditionals','if':'Bash Conditionals','case':'Bash Conditionals','Loops':'Bash Loops','for':'Bash Loops','while':'Bash Loops','until':'Bash Loops','break, continue':'Bash Loops',
  'Functions':'Bash Functions','Recursive Functions':'Bash Functions','set -e':'Bash Strict Mode','set -u':'Bash Strict Mode','set -o':'Bash Strict Mode','trap':'trap and Error Logging',
  'Error logging':'trap and Error Logging','Error Handling':'trap and Error Logging','Bash Debug':'Debugging Bash','Debugging':'Debugging Bash','set -x':'Debugging Bash','bash -n':'Debugging Bash',
  'shellcheck':'Debugging Bash','ps':'Process Management','jobs':'Background Jobs in the Shell','fg, bg':'Background Jobs in the Shell','nohup':'Background Jobs in the Shell','disown':'Background Jobs in the Shell',
  'top, htop':'System Load and Memory','uptime':'System Load and Memory','free':'System Load and Memory','df, du':'Disk Usage and I/O','iostat, vmstat':'Disk Usage and I/O','apt':'Package Management',
  'dnf':'Package Management','yum':'Package Management','brew':'Package Management','tar':'Archives and Compression','gzip, gunzip':'Archives and Compression','zip, unzip':'Archives and Compression',
  'bzip2, xz':'Archives and Compression','cron, crontab':'Scheduled Tasks: cron, at and systemd','at':'Scheduled Tasks: cron, at and systemd','systemd timers':'Scheduled Tasks: cron, at and systemd','scp':'scp and rsync',
  'rsync':'scp and rsync','curl':'curl and wget','wget':'curl and wget','ping':'Network Diagnostics','ifconfig, ip':'Network Diagnostics','netstat, ss':'Network Diagnostics'},
 d:{
  'Understand the Basics':'What is a Design System?','Need of Design System':'What is a Design System?','Component Library':'Design System vs Component Library','UI Kit':'Design System vs Component Library',
  'Terminology':'Design System Vocabulary','Component':'Design System Vocabulary','Pattern':'Design System Vocabulary','Pilot':'Design System Vocabulary','What is Atomic Design':'Atomic Design',
  'Stakeholders Involved in Building':'Design System Stakeholders','Making it from Scratch':'Making a Design System','Making it from Existing Design':'Making a Design System','Existing Design Analysis':'Visual Audit',
  'Performing a Visual Audit':'Visual Audit','Identify Existing Design Process':'Visual Audit','...other':'Visual Audit','Creating Design Language':'Design Language','Vision':'Design Language',
  'Design Principles':'Design Language','Guidelines':'Design Guidelines','Tone of Voice':'Voice and Microcopy','Writing Guidelines':'Voice and Microcopy','Microcopy Guidelines':'Voice and Microcopy',
  'Monochrome Version':'Logo Guidance','Small Use Guidance':'Logo Guidance','Placement Guidance':'Logo Guidance','Usage Guidance':'Logo Guidance','File Formats':'Logo Guidance','Token':'Design Tokens',
  'Defining Design Tokens':'Design Tokens','Color':'Color and Dark Mode','Functional Colors':'Color and Dark Mode','Dark Mode':'Color and Dark Mode','Readability':'Typography','Performance':'Typography',
  'Grid':'Grid and Breakpoints','Breakpoints':'Grid and Breakpoints','Units':'Grid and Breakpoints','Grid Relation':'Grid and Breakpoints','Responsiveness':'Grid and Breakpoints','Spaces':'Spacing and Sizing',
  'Spacking':'Spacing and Sizing','Sizing':'Spacing and Sizing','Sizes':'Spacing and Sizing','Visual Forms':'Spacing and Sizing','Icon':'Icons','Style':'Icons','Naming':'Icons','Keywords':'Icons','Reserved Icons':'Icons',
  'A/B Tests & Experiments':'Experiments and Regional Needs','Regional Requirements':'Experiments and Regional Needs','Creating Core Components':'Core Components','Card':'Core Components','Cards':'Core Components',
  'List':'Core Components','Avatar':'Core Components','Badge':'Core Components','Badges':'Core Components','Button':'Buttons','Forms':'Form Controls','Input Text':'Form Controls','Textarea':'Form Controls',
  'Select':'Form Controls','Dropdown':'Form Controls','Dropdowns':'Form Controls','Input Checkbox':'Form Controls','Input Radio':'Form Controls','Input Switch':'Form Controls','Banner':'Feedback Components',
  'Banners':'Feedback Components','Toast':'Feedback Components','Loading Indicator':'Feedback Components','Modal':'Modals and Tooltips','Tooltip':'Modals and Tooltips','Tabs':'Tabs and Carousels',
  'Carousel':'Tabs and Carousels','Tooling':'Design Editors and Plugins','Design Editor':'Design Editors and Plugins','Plugins':'Design Editors and Plugins','Documentation':'Component Documentation',
  'Release Strategy':'Component Releases','Code Style':'Contribution Guidelines','Commit Guidelines':'Contribution Guidelines','PR Templates':'Contribution Guidelines',
  'Project Management':'Design System Project Management','Roadmap':'Design System Project Management','Milestones':'Design System Project Management','Ticketing':'Design System Project Management',
  'Component Analytics':'Design System Analytics','Logging':'Design System Analytics','Tooling Analytics':'Design System Analytics','Service and Health Metrics':'Design System Analytics',
  'Community Meetings':'Community and Support','Communication Channel':'Community and Support','Open Hours':'Community and Support','FAQs':'Community and Support','Version Control':'Version Control Systems'}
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
 'Documentation':['The javadoc command','https://docs.oracle.com/en/java/javase/21/docs/specs/man/javadoc.html'],
 'PACELC':['PACELC design principle','https://en.wikipedia.org/wiki/PACELC_design_principle'],
 'Locks, Mutexes and Semaphores':['Semaphore (programming)','https://en.wikipedia.org/wiki/Semaphore_(programming)'],
 'Cyclomatic Complexity':['Cyclomatic complexity','https://en.wikipedia.org/wiki/Cyclomatic_complexity'],
 'Avoid Passing Nulls and Booleans':['Flag Argument (Martin Fowler)','https://martinfowler.com/bliki/FlagArgument.html'],
 'Encapsulate What Varies':['Information hiding','https://en.wikipedia.org/wiki/Information_hiding'],
 'Policy vs Detail':['The Clean Architecture (Robert C. Martin)','https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html'],
 'DTOs':['Data Transfer Object (Martin Fowler)','https://martinfowler.com/eaaCatalog/dataTransferObject.html'],
 'Entities':['Evans Classification (Martin Fowler)','https://martinfowler.com/bliki/EvansClassification.html'],
 'API Integration Patterns':['Enterprise Integration Patterns','https://www.enterpriseintegrationpatterns.com/patterns/messaging/'],
 'Hybrid Types':['TypeScript: hybrid types','https://www.typescriptlang.org/docs/handbook/interfaces.html'],
 'Parameters, ReturnType and Awaited':['TypeScript: utility types','https://www.typescriptlang.org/docs/handbook/utility-types.html'],
 'Stack Traces':['Node.js: Errors','https://nodejs.org/api/errors.html'],
 'Exit Codes':['Exit and exit status (Advanced Bash-Scripting Guide)','https://tldp.org/LDP/abs/html/exit-status.html'],
 'Visual Audit':['Interface Inventory (Brad Frost)','https://bradfrost.com/blog/post/interface-inventory/'],
 'Icons':['Images and icons (GOV.UK Design System)','https://design-system.service.gov.uk/styles/images/'],
 'Spacing and Sizing':['Spacing (GOV.UK Design System)','https://design-system.service.gov.uk/styles/spacing/'],
 'Color and Dark Mode':['Colour (GOV.UK Design System)','https://design-system.service.gov.uk/styles/colour/'],
 'Typography':['Type scale (GOV.UK Design System)','https://design-system.service.gov.uk/styles/type-scale/'],
 'Core Components':['Components (GOV.UK Design System)','https://design-system.service.gov.uk/components/'],
 'Feedback Components':['Notification banner (GOV.UK Design System)','https://design-system.service.gov.uk/components/notification-banner/'],
 'Buttons':['Button (GOV.UK Design System)','https://design-system.service.gov.uk/components/button/'],
 'Form Controls':['Text input (GOV.UK Design System)','https://design-system.service.gov.uk/components/text-input/'],
 'Experiments and Regional Needs':['Getting started with internationalization (W3C)','https://www.w3.org/International/getting-started/'],
 'Component Documentation':['Storybook: how to document components','https://storybook.js.org/docs/writing-docs'],
 'Voice and Microcopy':['Content design (GOV.UK)','https://www.gov.uk/guidance/content-design'],
 'Grid and Breakpoints':['CSS grid layout (MDN)','https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids'],
 'Tabs and Carousels':['Tabs pattern (W3C)','https://www.w3.org/WAI/ARIA/apg/patterns/tabs/'],
 'Modals and Tooltips':['Dialog (modal) pattern (W3C)','https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/'],
 'Contribution Guidelines':['Propose a component or pattern (GOV.UK Design System)','https://design-system.service.gov.uk/community/propose-a-component-or-pattern/'],
 'Component Catalog':['Storybook documentation','https://storybook.js.org/docs'],
 'Accessibility Testing':['Evaluating Web Accessibility (W3C)','https://www.w3.org/WAI/test-evaluate/'],
 'Component Releases':['Semantic Versioning','https://semver.org/'],
 'Design System Project Management':['Roadmap (GOV.UK Design System)','https://design-system.service.gov.uk/community/roadmap/'],
 'Design System Analytics':['Measuring success (GOV.UK Service Manual)','https://www.gov.uk/service-manual/measuring-success'],
 'Community and Support':['Community (GOV.UK Design System)','https://design-system.service.gov.uk/community/']
}
for(const [label,[title,url]] of Object.entries(extra)){
  if(!merged.has(label))throw Error('roadmap.sh no longer has '+label)
  merged.get(label).links.push({kind:'official',title,url,addedByCodepath:true})
}
// Free courses and handbooks from freeCodeCamp, chosen by hand: label:[page,title]. Listed first on their topic.
const fcc='https://www.freecodecamp.org/news/'
const freeCodeCamp={
 'Introduction to Kotlin':['learn-modern-kotlin','Learn Modern Kotlin'],
 'Why use Kotlin':['kotlin-vs-java-whats-the-difference','Kotlin VS Java – What’s the Difference?'],
 'main Function':['learn-kotlin-complete-course','Learn Kotlin in 14 Hours'],
 'Variables':['kotlin-programming-basics-for-beginners','Kotlin Programming Basics for Beginners'],
 'Higher-order Functions':['my-favorite-examples-of-functional-programming-in-kotlin-e69217b39112','My favorite examples of functional programming in Kotlin'],
 'Functional Programming':['my-favorite-examples-of-functional-programming-in-kotlin-e69217b39112','My favorite examples of functional programming in Kotlin'],
 'Coroutines':['concurrency-in-kotlin-server-side-development','Concurrency in Kotlin Server-Side Development'],
 'Java Basics':['java-for-absolute-beginners-full-course','Java for Absolute Beginners - Full Course'],
 'Introduction to TypeScript':['learn-typescript-beginners-guide','Learn TypeScript – The Ultimate Beginners Guide'],
 'TypeScript Types':['basic-typescript-types','How Types Work in TypeScript – Explained with JavaScript + TypeScript Code'],
 'TypeScript Interfaces':['how-typescript-interfaces-work','How TypeScript Interfaces Work – Explained with Examples'],
 'Types vs Interfaces':['how-typescript-type-aliases-work','How Type Aliases work in TypeScript – Explained with Code Examples'],
 'Literal Types':['typescript-literal-and-collective-types','TypeScript Literal and Collective Types'],
 'Type Predicates':['what-are-type-predicates-in-typescript','What are Type Predicates in TypeScript? Explained with Code examples'],
 'as const and satisfies':['typescript-satisfies-operator','How to Use the TypeScript satisfies Operator'],
 'TypeScript Generics':['how-typescript-generics-work','How TypeScript Generics Work – Explained with Examples'],
 'Running TypeScript':['learn-typescript-with-this-crash-course','Learn TypeScript With This Crash Course'],
 'Introduction to Node.js':['what-is-node-js-explained','What is NodeJS? The JavaScript Engine and Runtime Explained for Beginners'],
 'Node.js Modules':['node-js-basics','What is Node.js? Server-Side JavaScript Development Basics'],
 'Event Loop':['a-guide-to-the-node-js-event-loop','A Guide to the Node.js Event Loop'],
 'Callbacks':['nodejs-callbacks','How Callbacks Work in Node.js'],
 'Debugging Node.js':['how-to-debug-node-js-applications','How to Debug Node.js Applications Using the debugger; Statement'],
 'fs Module':['how-to-work-with-files-in-node-js','How to Work with Files in Node.js'],
 'Express.js':['the-express-handbook','The Express + Node.js Handbook – Learn the Express JavaScript Framework for Beginners'],
 'NestJS':['comprehensive-nestjs-course','Comprehensive NestJS Course'],
 'Prisma':['build-nodejs-database-using-prisma-orm','How to Build a Node.js Database using Prisma and SQLite'],
 'TypeORM and Sequelize':['how-to-setup-typeorm-datasource-nestjs-app','How To Set Up TypeORM DataSource in Your NestJS Project'],
 'Building and Consuming APIs in Node.js':['apis-with-nodejs-and-express-course-in-spanish-for-beginners','APIs with Node.js and Express – Course in Spanish for Beginners'],
 'What is Bash?':['bash-scripting-tutorial-linux-shell-script-and-command-line-for-beginners','Bash Scripting Tutorial – Linux Shell Script and Command Line for Beginners'],
 'Bash Script Anatomy':['shell-scripting-crash-course-how-to-write-bash-scripts-in-linux','Shell Scripting for Beginners – How to Write Bash Scripts in Linux'],
 'Bash Arrays':['bash-array-how-to-declare-an-array-of-strings-in-a-bash-script','Bash Array – How to Declare an Array of Strings in a Bash Script'],
 'Bash Conditionals':['bash-if-statement-linux-shell-if-else-syntax-example','Bash If Statement – Linux Shell If-Else Syntax Example'],
 'Command Substitution':['bash-shell-expansions','Bash and shell expansions: lazy list-making'],
 'Moving Between Directories':['the-linux-commands-handbook','The Linux Command Handbook – Learn Linux Commands for Beginners'],
 'Files and Directories':['bash-commands-bash-ls-bash-head-bash-mv-and-bash-cat-explained-with-examples','Bash Commands: Bash ls, Bash head, Bash mv, and Bash cat Explained with Examples'],
 'Design Principles':['introduction-to-solid-principles','What are the SOLID Principles in Java? Explained With Code Examples'],
 'SOLID':['introduction-to-solid-principles','What are the SOLID Principles in Java? Explained With Code Examples'],
 'Meaningful Names':['programming-naming-conventions-explained','Programming Naming Conventions – Camel, Snake, Kebab, and Pascal Case Explained'],
 'Small Methods and Files':['how-to-write-clean-code','How to Write Clean Code – Tips and Best Practices (Full Handbook)'],
 'Use Correct Constructs':['the-clean-code-handbook','The Clean Code Handbook: How to Write Better Code for Agile Software Development'],
 'Boundaries':['implementing-a-hexagonal-architecture','How to Implement a Hexagonal Architecture'],
 'Architectural Patterns':['an-introduction-to-software-architecture-patterns','The Software Architecture Handbook'],
 'Common Algorithms':['learn-data-structures-and-algorithms','Learn Data Structures and Algorithms – Introduction and Learning Resources'],
 'Data Structures':['learn-data-structures-and-algorithms','Learn Data Structures and Algorithms – Introduction and Learning Resources'],
 'Big O':['big-o-notation-explained-with-examples','Big O Notation Explained with Examples'],
 'Concurrency in Multiple Cores':['concurrency-vs-parallelism-whats-the-difference-and-why-should-you-care','Concurrency vs. Parallelism: What’s the Difference and Why Should You Care?'],
 'CAP Theorem':['understanding-the-cap-theorem-consistency-availability-and-partition-tolerance-in-system-design','Understanding the CAP Theorem: Consistency, Availability, and Partition Tolerance in System Design'],
 'What is a Design System?':['how-to-use-a-design-system','How to Use a Design System – a Case Study'],
 'Making a Design System':['how-to-construct-a-design-system-864adbf2a117','How to construct a design system'],
 'Design System Stakeholders':['how-to-build-a-design-system-with-a-small-team-53a3276d44ac','How to Build a Design System with a Small Team'],
 'Design System Examples':['lessons-learned-from-reading-10-ui-ux-design-systems','Lessons learned from Reading 10 UI/UX design systems'],
 'Design Editors and Plugins':['variables-in-figma-handbook','How to Use Variables in Figma – A Handbook for Beginners'],
 'Color and Dark Mode':['how-to-handle-dark-mode-with-css-and-javascript','SVG Toggle Button Tutorial – How to Handle Dark Mode with CSS and JavaScript'],
 'Typography':['how-to-design-good-typography','Typography for Developers – Free 2-Hour Course for Beginners'],
 'Voice and Microcopy':['how-to-boost-conversions-with-ux-focused-microcopy','How to Boost Conversions with UX-Focused Microcopy'],
 'Grid and Breakpoints':['breakpoints-for-responsive-web-design','How to Use Breakpoints for Responsive Web Design'],
 'Accessibility':['the-web-accessibility-handbook','Everything You Need to Know About Web Accessibility'],
 'Modals and Tooltips':['how-to-build-a-modal-with-javascript','How to Build a Modal with JavaScript'],
 'Git':['git-and-github-for-beginners','Git and GitHub Tutorial – Version Control for Beginners'],
 'PostgreSQL':['posgresql-course-for-beginners','PostgreSQL Course for Beginners'],
 'Kafka':['apache-kafka-handbook','The Apache Kafka Handbook – How to Get Started Using Kafka'],
 'REST':['apis-for-beginners','APIs for Beginners Tutorial'],
 'Microservices':['microservices-architecture-for-humans','Microservices Architecture – Explained in Plain English'],
 'What is System Design?':['learn-system-design-principles','Learn System Design Principles and Prepare for an Job Interview']
}
for(const [label,[page,title]] of Object.entries(freeCodeCamp)){
  if(!merged.has(label))throw Error('roadmap.sh no longer has '+label)
  const t=merged.get(label),url=fcc+page+'/'
  t.links=t.links.filter(l=>l.url.replace(/\/$/,'')!==fcc+page)
  t.links.push({kind:/course|hour/i.test(title)?'course':'article',title:title+' (freeCodeCamp)',url,addedByCodepath:true,first:true})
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
 ['typescript','TypeScript Handbook','Microsoft','https://www.typescriptlang.org/docs/handbook/intro.html'],
 ['node','Node.js documentation','OpenJS Foundation','https://nodejs.org/docs/latest/api/'],
 ['bash','bash(1) manual page','GNU Project, Linux man-pages','https://man7.org/linux/man-pages/man1/bash.1.html'],
 ['cs50','CS50x','Harvard University','https://cs50.harvard.edu/x/'],
 ['ddd','Domain Driven Design','Martin Fowler','https://martinfowler.com/bliki/DomainDrivenDesign.html'],
 ['eaa','Catalog of Patterns of Enterprise Application Architecture','Martin Fowler','https://martinfowler.com/eaaCatalog/'],
 ['apiguide','Web API design best practices','Microsoft Learn','https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design'],
 ['designtokens','Design Tokens Community Group','W3C Community Group','https://www.designtokens.org/'],
 ['wcag','WCAG 2 overview','W3C Web Accessibility Initiative','https://www.w3.org/WAI/standards-guidelines/wcag/'],
 ['aria','ARIA Authoring Practices: patterns','W3C Web Accessibility Initiative','https://www.w3.org/WAI/ARIA/apg/patterns/'],
 ['fcc-kotlin','Learn Modern Kotlin','freeCodeCamp',fcc+'learn-modern-kotlin/'],
 ['fcc-kotlin2','Learn Kotlin in 14 Hours','freeCodeCamp',fcc+'learn-kotlin-complete-course/'],
 ['fcc-java','Java for Absolute Beginners - Full Course','freeCodeCamp',fcc+'java-for-absolute-beginners-full-course/'],
 ['fcc-typescript','Learn TypeScript – The Ultimate Beginners Guide','freeCodeCamp',fcc+'learn-typescript-beginners-guide/'],
 ['fcc-typescript-es','Learn TypeScript in Spanish – Course for Beginners','freeCodeCamp',fcc+'learn-typescript-in-spanish-course-for-beginners/','es'],
 ['fcc-tstypes','How TypeScript Generics Work – Explained with Examples','freeCodeCamp',fcc+'how-typescript-generics-work/'],
 ['fcc-node','What is Node.js? Server-Side JavaScript Development Basics','freeCodeCamp',fcc+'node-js-basics/'],
 ['fcc-node-es','Learn Node.js and Express in Spanish – Course for Beginners','freeCodeCamp',fcc+'learn-node-js-and-express-in-spanish-course-for-beginners/','es'],
 ['fcc-nodeapps','Learn Node.js and Express with This Free 8-hour Back End Development Course','freeCodeCamp',fcc+'free-8-hour-node-express-course/'],
 ['fcc-nodeapps-es','APIs with Node.js and Express – Course in Spanish for Beginners','freeCodeCamp',fcc+'apis-with-nodejs-and-express-course-in-spanish-for-beginners/','es'],
 ['fcc-shell','The Linux Command Handbook – Learn Linux Commands for Beginners','freeCodeCamp',fcc+'the-linux-commands-handbook/'],
 ['fcc-bash','Bash Scripting Tutorial – Linux Shell Script and Command Line for Beginners','freeCodeCamp',fcc+'bash-scripting-tutorial-linux-shell-script-and-command-line-for-beginners/'],
 ['fcc-dsa','Learn Data Structures and Algorithms – Introduction and Learning Resources','freeCodeCamp',fcc+'learn-data-structures-and-algorithms/'],
 ['fcc-graphs','Graph Algorithms Explained','freeCodeCamp',fcc+'graph-algorithms-explained/'],
 ['fcc-cleancode','How to Write Clean Code – Tips and Best Practices (Full Handbook)','freeCodeCamp',fcc+'how-to-write-clean-code/'],
 ['fcc-principles','What are the SOLID Principles in Java? Explained With Code Examples','freeCodeCamp',fcc+'introduction-to-solid-principles/'],
 ['fcc-domain','How to Implement a Hexagonal Architecture','freeCodeCamp',fcc+'implementing-a-hexagonal-architecture/'],
 ['fcc-apidesign','APIs for Beginners Tutorial','freeCodeCamp',fcc+'apis-for-beginners/'],
 ['fcc-designsystem','How to Use a Design System – a Case Study','freeCodeCamp',fcc+'how-to-use-a-design-system/'],
 ['fcc-containers','Docker Full Course','freeCodeCamp',fcc+'docker-full-course/'],
 ['fcc-git','Git and GitHub Tutorial – Version Control for Beginners','freeCodeCamp',fcc+'git-and-github-for-beginners/'],
 ['fcc-git-es','Learn Git and GitHub in Spanish – Course for Beginners','freeCodeCamp',fcc+'learn-git-and-github-in-spanish-course-for-beginners/','es'],
 ['fcc-sql-es','Learn SQL – Course for Beginners in Spanish','freeCodeCamp',fcc+'learn-sql-course-for-beginners-in-spanish/','es'],
 ['fcc-sql','Learn SQL for Efficient Data Storage and Retrieval','freeCodeCamp',fcc+'learn-sql-full-course/'],
 ['fcc-messaging','The Apache Kafka Handbook – How to Get Started Using Kafka','freeCodeCamp',fcc+'apache-kafka-handbook/'],
 ['fcc-testing','Software Testing – Beginner’s Guide','freeCodeCamp',fcc+'software-testing-for-beginners/'],
 ['fcc-dscomponents','Web Accessibility Best Practices – How to Ensure Everyone Can Use Your Website','freeCodeCamp',fcc+'web-accessibility-best-practices/'],
 ['rfc9110','RFC 9110: HTTP Semantics','IETF','https://www.rfc-editor.org/rfc/rfc9110.html']
].map(([id,title,org,url,lang='en'])=>({id,title,org,url,lang}))

// A page that answered in the last week is not asked again: sites start refusing everything after a few full runs.
const last=existsSync(record)?JSON.parse(readFileSync(record,'utf8')):null,fresh=last&&Date.now()-Date.parse(last.checked)<7*864e5
const status=fresh?Object.fromEntries([...last.topics.flatMap(t=>t.links),...last.core].filter(l=>l.status===200).map(l=>[l.url,200])):{}
const urls=[...new Set([...topics.flatMap(t=>t.links.map(l=>l.url)),...core.map(c=>c.url)])]
const site=u=>new URL(u).hostname.split('.').slice(-2).join('.')
const check=async url=>{
  try{
    // A deleted video still answers 200 on its page, so ask the video index instead.
    if(/youtube\.com\/watch|youtu\.be\//.test(url)){status[url]=(await get('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(url))).status;return}
    const r=await get(url,{headers:{'User-Agent':'Mozilla/5.0 (compatible; link-check)'}})
    const deep=new URL(url).pathname.length>1,landed=new URL(r.url).pathname
    // A redirect to another site's front page or blog index means the article is gone.
    status[url]=r.ok&&deep&&site(url)!==site(r.url)&&/^\/(blog\/?)?$/.test(landed)?'moved':r.status
    await r.body?.cancel()
  }catch(e){status[url]='failed'}
}
await pool(urls.filter(u=>!status[u]),32,check)
// So many requests at once drop some good connections: ask those again, slowly, before giving a link up.
await pool(urls.filter(u=>status[u]==='failed'),6,check)
const checked=fresh?last.checked:new Date().toISOString().slice(0,10)
for(const t of topics)for(const l of t.links)l.status=status[l.url]
for(const c of core)c.status=status[c.url]
writeFileSync(record,JSON.stringify({sources:roads.map(([key,road],i)=>({key,url:'https://roadmap.sh/'+road,updated:maps[i].updatedAt,topics:nodes.filter(n=>n.key===key).length})),checked,topics,core},null,1)+'\n')

// Official documentation and long reads first, at most four per topic, verified links only.
const weight={official:0,book:1,opensource:2,article:3,course:4,video:5}
const pick=t=>t.links.filter(l=>l.status===200&&/^https:/.test(l.url)&&weight[l.kind]!=null).sort((a,b)=>!!b.first-!!a.first||weight[a.kind]-weight[b.kind]).slice(0,4).map(l=>[l.kind,l.title,l.url])
writeFileSync('hosted/public/resources.js',
 '// Generated by scripts/roadmap-refresh.mjs. Topic names and outbound links from roadmap.sh: '+roads.map(r=>r[1]).join(', ')+'.\n'+
 '// Only links that answered on the date below are listed. Do not edit by hand.\n'+
 'const roadmapSource='+JSON.stringify({checked,roads:roads.map(([key,road,title],i)=>[key,road,title,maps[i].updatedAt.slice(0,10)]),
   topics:topics.map(t=>[t.id,t.label,pick(t),t.roads]),
   core:Object.fromEntries(core.filter(c=>c.status===200).map(c=>[c.id,[c.title,c.org,c.url,c.lang]]))}).replaceAll('],["','],\n["')+'\n')
console.log(nodes.length+' roadmap entries, '+topics.length+' different topics, '+urls.length+' links, '+Object.values(status).filter(s=>s===200).length+' verified')
console.log('Without a verified link: '+(topics.filter(t=>!pick(t).length).map(t=>t.label).join(', ')||'none'))
