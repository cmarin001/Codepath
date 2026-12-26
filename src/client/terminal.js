const terminalLab=(()=>{
const root='/home/learner/', project=root+'projects/payments/',health='curl localhost:8080/health'
const seen=(s,cmd,fragment='',arg='')=>s.runs.some(r=>r.cmd===cmd&&r.out.includes(fragment)&&r.args.join(' ').includes(arg))
const linux='The Linux Command Line · ',ops='Java Concurrency in Practice · Ch. 6, Task Execution',mq='Kafka: The Definitive Guide · Ch. 4, Kafka Consumers'
const lessons=[]
function task(track,name,goal,hint,solution,check,why,book,seed={}){
 lessons.push({track,name,goal,hint,solution,check,why,book,seed})
}
const a='Linux basics',b='Text pipelines',c='Service operations',d='Distributed systems'
task(a,'Read the room','Print your starting directory, then list hidden files in your home folder. Find .profile.','pwd prints the current path. Add -a to a directory listing.','pwd && ls -la',s=>seen(s,'pwd',s.home)&&seen(s,'ls','.profile'),'A leading dot hides a name from a default listing. It does not restrict access.',linux+'Navigation')
task(a,'Follow the path','Enter the payments project in ~/projects and print config.env. Stay in that directory.','Use tree to explore. cd changes how relative paths resolve.','cd projects/payments && cat config.env',s=>s.cwd===project.slice(0,-1)&&seen(s,'cat','PORT=8080'),'A relative path starts at your working directory. An absolute path starts at /.',linux+'Exploring the System')
task(a,'Build a workspace','Create ~/lab and put a copy of the project config.env inside it. Keep the original.','Make the destination directory first. cp takes a source and a destination.','mkdir lab && cp projects/payments/config.env lab/config.env',s=>!!s.fs[project+'config.env']&&s.fs[root+'lab/config.env']?.text==='PORT=8080\nWORKERS=2\n','You can now edit the copy without changing the project.',linux+'Manipulating Files and Directories')
task(a,'Find the logs','Search /var for just the files ending in .log using find.','Quote the wildcard so find receives the pattern.','find /var -name "*.log"',s=>s.runs.some(r=>r.cmd==='find'&&r.out.trim().split('\n').length===3&&['api','worker','broker'].every(k=>r.out.includes('/var/log/'+k+'.log'))),'Quoting prevents the shell from expanding a wildcard before find runs.',linux+'Searching for Files')
task(a,'Grant execution','Give only the owner execute permission on the supplied check.sh, keeping its read and write bits intact. Run it.','Inspect the current mode with stat. u+x changes only the owner bit.','cd projects/payments && chmod u+x check.sh && ./check.sh',s=>s.fs[project+'check.sh']?.mode==='744'&&s.runs.some(r=>r.cmd.endsWith('/check.sh')&&r.out==='checks-passed\n'),'744 gives the owner read, write and execute rights. Others retain read access.',linux+'Permissions')
task(b,'Write a handoff','Save two lines in ~/notes/shift.txt. Write payments on line one and ready on line two.','Use > once, then >> to append. $TEAM expands to the team name.','echo "$TEAM" > notes/shift.txt && echo ready >> notes/shift.txt',s=>s.fs[root+'notes/shift.txt']?.text==='payments\nready\n','Redirection sends standard output into a file. A second > would erase the first line.',linux+'Redirection')
task(b,'Measure failures','Filter ERROR records from /var/log/api.log and pipe the result to wc to count lines.','Compare the input and output row counts for grep and wc.','grep ERROR /var/log/api.log | wc -l',s=>s.runs.some((r,i)=>r.cmd==='wc'&&r.piped&&r.out.trim()==='3'&&s.runs[i-1]?.cmd==='grep'&&s.runs[i-1].out.includes('ERROR')),'Three records become one summary line. A pipe passes output to the next command as input.',linux+'Redirection')
task(b,'Group causes','Count each distinct error cause in api.log with uniq. Output one row per cause, including the frequency.','Filter errors, extract field 3 using spaces, then sort before counting.','grep ERROR /var/log/api.log | cut -d " " -f 3 | sort | uniq -c',s=>s.runs.some(r=>r.cmd==='uniq'&&/2 timeout/.test(r.out)&&/1 refused/.test(r.out)),'uniq only merges adjacent matches. Sorting brings repeated causes together.',linux+'Text Processing')
task(c,'Locate a listener','List processes, check which port the API listens on and request its /health endpoint on localhost.','Use ps, ss and curl. Match the port to the project config.','ps aux && ss -ltn && '+health,s=>seen(s,'ps','api')&&seen(s,'ss',':8080')&&seen(s,'curl','"UP"'),'A running process can exist without a listening socket. HTTP tests one more layer.',linux+'Processes')
task(c,'Recover the API','Inspect the API journal, bring the stopped service back and confirm a healthy HTTP response.','Read journalctl by unit, start api with systemctl, then use curl.','journalctl -u api -n 3 && systemctl start api && '+health,s=>seen(s,'journalctl','service stopped','api')&&s.services.api&&seen(s,'curl','"UP"'),'Starting the service restores the listener. Check the endpoint before declaring recovery.',ops,{down:'api'})
task(c,'Repair a container','List stopped containers, read the broker logs, restart it with Docker and confirm the API returns UP.','docker ps hides stopped containers unless you add -a.','docker ps -a && docker logs broker && docker restart broker && '+health,s=>seen(s,'docker','Exited')&&seen(s,'docker','service stopped','logs broker')&&seen(s,'docker','','restart broker')&&s.services.broker&&seen(s,'curl','"UP"'),'The API was reachable while its dependency was down. Health checks can reveal partial failure.','Docker Deep Dive · Containers',{down:'broker'})
task(d,'Size a connection pool','Run load 300 20 12 100. Then change only the slot count to find the smallest pool with no waiting after five seconds.','Multiply cache misses per second by query time in seconds.','load 300 20 12 100 && load 300 20 24 100',s=>seen(s,'load','Waiting at 5 s  600','300 20 12 100')&&s.load?.workers===24&&s.load.rate===300&&s.load.latency===100&&s.load.hit===20&&!s.load.pending,'At 240 misses per second and 100 ms per query, 24 slots just keep up. Bursts would need headroom.','Java Concurrency in Practice · Ch. 8, Applying Thread Pools')
task(d,'Trace Kafka delivery','Publish three events. Inspect their trace. Drain two jobs and leave one pending.','Use events publish, events trace and events drain. Processing is manual here.','events publish 3 && events trace && events drain 2',s=>s.transport==='kafka'&&s.sent===3&&s.saved===2&&s.pending===1&&seen(s,'events','Record available','trace'),'A successful publish does not imply the consumer has finished. Pending work measures that gap.',mq)
task(d,'Compare NATS delivery','The worker is offline. Publish two via Core NATS, then switch to JetStream and publish two more. Start the worker and drain the backlog.','Use events use jetstream while the worker is still offline.','events publish 2 && events use jetstream && events publish 2 && systemctl start worker && events drain 2',s=>s.transport==='jetstream'&&s.missed===2&&s.saved===2&&s.sent===4&&seen(s,'events','jetstream  pending=2'),'Core NATS missed the offline subscriber. The configured JetStream consumer could catch up.','Programming Rust · Concurrency, channels',{down:'worker',transport:'nats'})
task(d,'Capstone · Receipt incident','Recover four pending RabbitMQ receipts. Inspect the backlog and worker journal, restore processing, then save the healthy /health response with zero pending to ~/report.json.','Check events status and journalctl before restarting the worker. Drain the queue before saving the response.','events status && journalctl -u worker && systemctl restart worker && events drain 4 && '+health+' > report.json',s=>seen(s,'events','pending=4','status')&&seen(s,'journalctl','service stopped','worker')&&s.services.worker&&s.saved===4&&!s.pending&&s.fs[root+'report.json']?.text==='{"status":"UP","worker":"running","pending":0}\n','Recovery requires evidence of consumption. A healthy API alone cannot prove that receipts were processed.',ops,{down:'worker',transport:'rabbitmq',pending:4})
const key=(globalThis.accountPrefix||'')+'codepath-terminal-1',day=86400000
let records=JSON.parse((globalThis.progressStore||localStorage).getItem(key)||'{}'),index=records.current??0,s,log,steps,cursor,passed,hints=0,free,feedback='',saved=true
function persist(){try{(globalThis.progressStore||localStorage).setItem(key,JSON.stringify({...records,current:index}))}catch{saved=false}}
function start(n){
 if(index===-1&&s)free={s,log,steps}
 index=n
 s=newShell(lessons[n]?.seed)
 log=[];steps=[];passed=false;hints=0;feedback=''
 if(n===-1&&free)({s,log,steps}=free)
 cursor=s.history.length
 persist()
}
const glyphs=new Map([['⇥','Complete'],['↑','Previous command'],['↓','Next command'],['|'],['>'],['>>'],['&&'],['~'],['/'],['-'],['"'],['help']])
const tilde=p=>p===s.home?'~':p.startsWith(s.home+'/')?'~'+p.slice(s.home.length):p
const prompt=cwd=>({full:'learner@codepath:'+tilde(cwd)+'$',folder:tilde(cwd)+' $',short:'$'})[bench.values.prompt]
const due=i=>records[i]?.next<=Date.now()
function show(){
 if(!s)start(index)
 const count=lessons.filter((_,i)=>records[i]).length,review=lessons.findIndex((_,i)=>due(i))
 main.innerHTML=`<section id="tl"><div class="flex between th"><div><h1>Terminal lab</h1><p>Practice in an isolated Linux simulation. Files and services stay in this tab.</p></div><div><b id="tcount">${count} / ${lessons.length} complete</b><progress aria-label="Terminal lab" max="${lessons.length}" value="${count}"></progress></div></div>
 <div class="flex between tm"><select aria-label="Choose a terminal mission" id="tselect">${[a,b,c,d].map(t=>'<optgroup label="'+t+'">'+lessons.map((l,i)=>l.track===t?`<option value="${i}" ${i===index?'selected':''}>${due(i)?'↻ ':records[i]?'✓ ':''}${i+1}. ${l.name}</option>`:'').join('')+'</optgroup>').join('')}<option value="-1" ${index===-1?'selected':''}>Free practice</option></select><button class="outline" id="tfree">${index===-1?'Guided path':'Free practice'}</button>${review>=0?'<button class="purple" id="treview">Review due · '+lessons[review].name+'</button>':''}</div>
 ${index>=0?globalThis.saga?.invocation?.()||'':''}
 <div class="tg benchFrame"><aside class="card" id="tgoal"></aside><div class="twork"><div class="tbox"><div class="tbar benchBar"><b>${icon('terminal',18)} <span translate="no">learner@codepath</span></b><div class="benchTools"><button type="button" class="benchTool" id="tcopy" title="Copy">${icon('copy',18)}<span>Copy</span></button><button type="button" class="benchTool" id="tclear" title="Clear">${icon('clear',18)}<span>Clear</span></button><button type="button" class="benchTool" id="treset" title="Reset session">${icon('review',18)}<span>Reset session</span></button>${bench.tools('terminal')}</div></div><div id="tlog" role="log" tabindex="0" aria-label="Console"></div><form id="tform"><label for="tinput" id="tcwd"></label><input id="tinput" aria-label="Terminal command" placeholder="Type a command or help" maxlength="512" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="primary">Run ↵</button></form>
 <div class="tfoot"><div id="tstate"></div></div></div>
 <div class="benchKeys tkeys">${[...glyphs].map(([k,name])=>`<button type="button" ${name?`aria-label="${name}" title="${name}"`:'translate="no"'}>${esc(k)}</button>`).join('')}</div><p class="svHide" role="status" id="tsay"></p></div></div><section class="card" id="tpipe"></section>
 <details class="card tdocs"><summary>Command reference · ${Object.keys(cliHelp).length} commands</summary><p>Choose a command to put it in the prompt. Type man followed by its name for syntax.</p><dl class="ideKeymap">${[['Tab','Complete a command, a file or a folder'],['↑ ↓','Earlier commands. Type the first letters to find only those'],['Ctrl + L','Clear the console'],['Ctrl + C','Drop the line you are writing'],['Ctrl + U','Erase the line']].map(([k,t])=>`<div><dt translate="no">${k}</dt><dd>${t}</dd></div>`).join('')}</dl><p>This shell supports selected flags, literal grep searches and the supplied check.sh script. Docker and systemctl control the same practice services. Codepath’s events and load commands use teaching models. Trace IDs restart per batch. No external network, package installs or host access.</p>${Object.entries(cliHelp).map(([k,v])=>`<button data-fill="${k}"><code>${k}</code>${esc(v)}</button>`).join('')}</details>
 <p class="tend">${saved?'Check save status above.':'Browser storage unavailable. Progress is temporary.'} Each mission starts fresh. Free practice keeps its session until you reload or reset.</p></section>`
 const change=i=>{start(i);show()}
 $('#tselect').onchange=e=>change(+e.target.value)
 $('#tfree').onclick=()=>change(index===-1?Math.max(0,lessons.findIndex((_,i)=>!records[i])):-1)
 if(review>=0)$('#treview').onclick=()=>change(review)
 $('#treset').onclick=()=>{if(index===-1){s=null;free=null}change(index)}
 const input=$('#tinput')
 let typed=''
 const put=text=>{input.value=text;input.focus();input.setSelectionRange(text.length,text.length)}
 // Only the commands that start with what was typed, as fish and zsh do.
 function recall(delta){let k=cursor+delta;while(k>=0&&k<s.history.length&&!s.history[k].startsWith(typed))k+=delta;if(k<0)return input.focus();cursor=Math.min(k,s.history.length);put(cursor===s.history.length?typed:s.history[cursor])}
 function complete(){
  const at=input.selectionStart,rest=input.value.slice(at),r=shellComplete(s,input.value.slice(0,at))
  if(!r.hits.length)return false
  if(r.hits.length>1&&r.line===input.value.slice(0,at)){log=[...log,{cwd:s.cwd,line:input.value,out:r.hits.slice(0,60).join('   '),error:''}].slice(-40);paint()}
  put(r.line+rest);input.setSelectionRange(r.line.length,r.line.length);typed=input.value
  return true
 }
 const clear=()=>{log=[];paint();input.focus()}
 input.oninput=()=>{typed=input.value;cursor=s.history.length}
 input.onkeydown=e=>{
 const letter=e.ctrlKey&&!e.altKey&&!e.shiftKey?e.key.toLowerCase():''
 let done=true
 if(e.key==='ArrowUp'||e.key==='ArrowDown')recall(e.key==='ArrowUp'?-1:1)
 else if(e.key==='Tab'&&!e.shiftKey&&input.value)done=complete()
 else if(letter==='l')clear()
 else if(letter==='u'){input.value=input.value.slice(input.selectionStart);input.setSelectionRange(0,0);typed=input.value}
 else if(letter==='c'&&input.selectionStart===input.selectionEnd){if(input.value)log=[...log,{cwd:s.cwd,line:input.value+'^C',out:'',error:''}].slice(-40);put(typed='');cursor=s.history.length;paint()}
 else done=false
 if(done)e.preventDefault()
 }
 document.querySelectorAll('.tkeys button').forEach((el,i)=>el.onclick=()=>{const k=[...glyphs.keys()][i];if(i===0){if(!complete())input.focus();return}if(i<3)return recall(i===1?-1:1);input.setRangeText(['|','>','>>','&&'].includes(k)?' '+k+' ':k,input.selectionStart,input.selectionEnd,'end');typed=input.value;input.focus()})
 $('#tcopy').onclick=e=>bench.copy(log.map(t=>prompt(t.cwd)+' '+t.line+'\n'+(t.out?t.out.trimEnd()+'\n':'')+(t.error?t.error+'\n':'')).join(''),e.currentTarget)
 $('#tclear').onclick=clear
 $('#tlog').onclick=()=>{if(getSelection().isCollapsed)input.focus({preventScroll:true})}
 bench.changed=()=>{if($('#tlog')){$('#tlog').replaceChildren();paint()}}
 document.querySelectorAll('#tl [data-fill]').forEach(el=>el.onclick=()=>put(typed=el.dataset.fill+' '))
 $('#tform').onsubmit=e=>{
 e.preventDefault()
 const line=input.value.trim()
 if(!line)return
 const cwd=s.cwd,result=shellExec(s,line)
 globalThis.saga?.react?.(result.errors.length?'retry':'run')
 cursor=s.history.length;steps=result.steps
 if(result.clear)log=[]
 if(!result.clear||result.stdout||result.errors.length)log=[...log,{cwd,line,out:result.stdout,error:result.errors.join('\n'),status:s.status}].slice(-40)
 input.value=typed=''
 if(!passed&&index>=0&&!result.errors.length&&lessons[index].check(s)){
 passed=true
 globalThis.saga?.react?.('win')
 let old=records[index]
 if(!old||due(index)){
 const streak=hints?0:(old?.streak||0)+1
 records[index]={streak,next:Date.now()+day*[1,1,3,7,14,30][Math.min(5,streak)]}
 persist()
 // The page stays in place, so the console keeps its text and a screen reader hears the result.
 const count=lessons.filter((_,i)=>records[i]).length,option=$('#tselect').selectedOptions[0]
 $('#tcount').textContent=localeText(count+' / '+lessons.length+' complete');$('#tl .th progress').value=count
 option.textContent=localeText('✓ '+(index+1)+'. '+lessons[index].name)
 }
 paint();$('#tsay').textContent=localeText('Mission complete')
 }else{feedback=result.errors.length?'Try help followed by the command name to check its syntax.':s.status?'Check the exit status below. A search with no matches returns 1.':'Command finished. Check the goal for remaining steps.';paint()}
 $('#tinput').focus({preventScroll:true})
 }
 paint()
}
function paint(){
 const l=lessons[index],next=lessons.findIndex((_,i)=>i>index&&!records[i]),r=records[index]
 $('#tgoal').innerHTML=l?`<strong>${l.track} · ${index+1} / ${lessons.length}</strong><h2>${l.name}</h2>${guide.terminal(index)}<p>${esc(l.goal)}</p>
 ${passed?`<div class="tpass">✓ Mission complete</div><p>${l.why}</p><button class="primary" id="tnext">${next>=0?'Next mission →':'Free practice →'}</button>`:`<div class="twhy">${feedback|| (due(index)?'Recall challenge · Try without hints.':'Run one command at a time or chain them with &&.')}</div>${hints?'<p>'+esc(l.hint)+'</p>':''}${hints===2?'<code>'+esc(l.solution)+'</code>':'<button id="thint" class="purple">'+(hints?'Reveal example':'Show hint')+'</button>'}`}
 <hr><small>Related reading</small><p>${l.book}</p>${r?'<p>Review '+(due(index)?'due now':localizedDate(r.next,true))+' · '+r.streak+' unassisted passes</p>':''}`:`<strong>Sandbox</strong><h2>Free practice</h2><p>Explore with tree, inspect /var/log, or stop a worker and observe a backlog.</p><code>systemctl stop worker
events publish 3
events trace
systemctl start worker
events drain 3</code><p>Try events use nats and repeat. What survives downtime?</p><button class="purple" onclick="go(12,'#era-messages')">Open visual message lab →</button>`
 if($('#thint'))$('#thint').onclick=()=>{hints++;paint()}
 if($('#tnext'))$('#tnext').onclick=()=>{start(next);show()}
 const out=$('#tlog')
 // Old lines stay as they are: a screen reader then reads only what is new.
 const shown=[...out.children].filter(n=>log.includes(n.entry)||n.remove())
 for(const t of log.slice(shown.length?log.indexOf(shown.at(-1).entry)+1:0)){
  const n=document.createElement('div');n.entry=t
  n.innerHTML=`<b>${esc(prompt(t.cwd))}</b> ${esc(t.line)}${t.out?'\n'+esc(t.out.trimEnd()):''}${t.error?'\n<span class="terr">'+esc(t.error)+'</span>':t.status?'\n<i>exit '+t.status+'</i>':''}`
  out.append(n)
 }
 if(!log.length)out.innerHTML='<p><b>Codepath Linux · practice shell</b>\nExplore with ls or tree. Type help for commands.\nUse help grep to inspect a command.</p>'
 out.scrollTop=out.scrollHeight
 $('#tcwd').textContent=prompt(s.cwd)
 $('#tstate').innerHTML=Object.entries(s.services).map(([k,v])=>`<span class="${v?'':'tdown'}">● ${k} ${v?'up':'down'}</span>`).join('')+`<span>${s.transport} · ${s.pending} pending · ${s.saved} saved · ${s.missed} missed</span>`
 $('#tpipe').innerHTML=`<div class="flex between"><h3>Command trace</h3><b>Exit ${s.status}</b></div>`+(steps.length?`<div class="tsteps">${steps.map((x,i)=>`<article><b>${i+1} · ${esc(x.cmd)}</b> · exit ${x.status}<p>${x.rows} row${x.rows===1?"":"s"} ${x.dest?'→ '+esc(x.dest):''}</p>${x.input?'<details><summary>Input</summary><code>'+esc(x.input)+'</code></details>':''}<code>${esc(x.sample||'No output')}</code></article>`).join('')}</div>`:'<p>Run a pipeline to see a sample of each stage’s output and its exit status. Zero means success.</p>')
}
return {show,lessons}
})()
