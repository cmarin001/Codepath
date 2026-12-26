// A bounded, in-browser teaching shell. No eval, host filesystem or network calls.
const cliHelp={
 pwd:'pwd  ·  Print your working directory.',ls:'ls [-la] [PATH]  ·  List entries. -a includes hidden names, -l shows modes.',cd:'cd [DIR]  ·  Change directory. Try .., ~ or -.',whoami:'whoami  ·  Show the current user.',uname:'uname [-a]  ·  Show the simulated system.',tree:'tree [DIR]  ·  Show a directory and its descendants.',find:'find [DIR] [-name "PATTERN"] [-type f|d]  ·  Search by name or type.',mkdir:'mkdir [-p] DIR  ·  Create a directory. -p creates parents.',touch:'touch FILE  ·  Create an empty file if missing.',cp:'cp FILE DEST  ·  Copy a file.',mv:'mv FILE DEST  ·  Move or rename a file.',rm:'rm FILE  ·  Remove a file in the sandbox.',rmdir:'rmdir DIR  ·  Remove an empty directory.',cat:'cat [FILE...]  ·  Read files or piped text.',echo:'echo TEXT  ·  Print words. Use > to replace a file or >> to append.',head:'head [-n N] [FILE]  ·  Show the first N lines.',tail:'tail [-n N] [FILE]  ·  Show the last N lines.',grep:'grep [-ivncF] TEXT [FILE]  ·  Literal text search, case-insensitive, inverted, numbered or counted. No regex.',wc:'wc [-lwc] [FILE]  ·  Count lines, words or UTF-8 bytes.',sort:'sort [-rnu] [FILE]  ·  Sort lines, reverse, compare numbers or deduplicate.',uniq:'uniq [-c] [FILE]  ·  Merge consecutive identical lines. -c counts repeats.',cut:'cut -d " " -f 2 [FILE]  ·  Extract one field using a single separator.',chmod:'chmod 600|644|700|755|u+x|+x|u-x FILE  ·  Change simulated file modes.',stat:'stat FILE  ·  Inspect mode and size.',export:'export NAME=value  ·  Set a session variable.',env:'env  ·  List session variables.',history:'history  ·  Show recent commands.',clear:'clear  ·  Clear terminal output.',help:'help [COMMAND]  ·  Show supported syntax. Use | for stdout, > or >> for files, && for success and ; for a sequence.',man:'man COMMAND  ·  Open the concise lab reference.',
 ps:'ps [aux]  ·  Inspect running services.',ss:'ss [-ltn]  ·  Show listening TCP ports.',systemctl:'systemctl status|start|stop|restart api|worker|broker  ·  Manage mock services.',journalctl:'journalctl -u api|worker|broker [-n N]  ·  Read a service journal.',curl:'curl [-s] http://localhost:8080/health  ·  Check the practice API. Only local simulated requests are supported.',docker:'docker ps [-a] | docker logs NAME | docker start|stop|restart NAME  ·  Inspect the same mock services as containers.',
 events:'events use kafka|nats|jetstream|rabbitmq  ·  Set the transport when empty. events publish N, events status, events trace, events drain N. Jobs wait until drained. Core NATS needs a live worker.',load:'load RATE HIT_PERCENT SLOTS QUERY_MS  ·  Simulate five seconds of reads. Example: load 300 20 12 100'
}
function newShell(seed={}){
 const home='/home/learner',dir={d:true,mode:'755'},file=(text='',mode='644')=>({text,mode})
 const fs=Object.fromEntries(['/', '/home',home,home+'/projects',home+'/projects/payments',home+'/notes','/tmp','/var','/var/log','/etc'].map(p=>[p,{...dir}]))
 const logs=['09:00 INFO started','09:01 ERROR timeout','09:02 INFO accepted','09:03 ERROR refused','09:04 WARN backlog','09:05 ERROR timeout']
 Object.assign(fs,{[home+'/README.txt']:file('Welcome to Codepath. Try ls -la, tree or help.\nService logs are in /var/log.\n'),[home+'/.profile']:file('export TEAM=payments\n'),[home+'/projects/payments/config.env']:file('PORT=8080\nWORKERS=2\n'),[home+'/projects/payments/check.sh']:file('#!/bin/sh\necho checks-passed\n'),[home+'/notes/todo.txt']:file('Review API timeouts\n'),'/etc/hostname':file('codepath\n'),'/var/log/api.log':file(logs.join('\n')+'\n'),'/var/log/worker.log':file('09:00 INFO consumer ready\n'),'/var/log/broker.log':file('09:00 INFO broker ready\n')})
 const services={api:true,worker:true,broker:true}
 if(seed.down){services[seed.down]=false;fs['/var/log/'+seed.down+'.log'].text+='09:06 ERROR service stopped\n'}
 return {fs,home,cwd:home,prev:home,env:{USER:'learner',HOME:home,TEAM:'payments'},services,history:[],status:0,transport:seed.transport||'kafka',pending:seed.pending||0,saved:0,missed:0,sent:0,lastTrace:'',runs:[],load:null}
}
function shellPath(s,str){
 const stack=[]
 str=str.replace(/^~(?=\/|$)/,s.home)
 for(const bit of (str.startsWith('/')?str:s.cwd+'/'+str).split('/'))if(bit==='..')stack.pop();else if(bit&&bit!=='.')stack.push(bit)
 return '/'+stack.join('/')
}
const cliWords={systemctl:['status','start','stop','restart','api','worker','broker'],docker:['ps','logs','start','stop','restart','api','worker','broker'],journalctl:['-u','-n','api','worker','broker'],events:['use','publish','status','trace','drain','kafka','nats','jetstream','rabbitmq']}
// Tab: the line with as much of its last word as is certain, and every match.
function shellComplete(s,line){
 const word=line.match(/[^\s|;&<>]*$/)[0],head=line.slice(0,line.length-word.length),cmd=head.split(/[|;&]+/).pop().trim().split(/\s+/)[0]
 let hits
 if(!cmd&&!/[<>]\s*$/.test(head)&&!/[\/~.]/.test(word))hits=Object.keys(cliHelp).filter(k=>k.startsWith(word)).map(k=>k+' ')
 else{
  const at=word.lastIndexOf('/')+1,name=word.slice(at),dir=shellPath(s,word.slice(0,at)||'.')
  const files=Object.keys(s.fs).filter(p=>p!=='/'&&(p.slice(0,p.lastIndexOf('/'))||'/')===dir).map(p=>[p.split('/').pop(),s.fs[p].d]).filter(([n,d])=>n.startsWith(name)&&(name[0]==='.'||n[0]!=='.')&&(cmd!=='cd'||d))
  hits=[...(cliWords[cmd]||(['help','man'].includes(cmd)?Object.keys(cliHelp):[])).filter(k=>k.startsWith(word)).map(k=>k+' '),...(cliWords[cmd]?[]:files.map(([n,d])=>word.slice(0,at)+n+(d?'/':' ')))]
 }
 hits.sort()
 let same=hits[0]||word
 for(const h of hits)while(!h.startsWith(same))same=same.slice(0,-1)
 return {line:head+same,hits:hits.map(h=>h.trim())}
}
function shellExec(s,line){
 const fail=msg=>{throw Error(msg)},fs=s.fs,has=p=>Object.hasOwn(fs,p),parent=p=>p.slice(0,p.lastIndexOf('/'))||'/',base=p=>p.split('/').pop()
 function path(str){
  if(!str)fail('missing path')
  return shellPath(s,str)
 }
 function node(p){if(!has(p))fail(p+': No such file or directory');return fs[p]}
 function dir(p){if(!node(p).d)fail(p+': Not a directory');return p}
 function read(p){let f=node(p);if(f.d)fail(p+': Is a directory');if(!(Number(f.mode[0])&4))fail(p+': Permission denied');return f.text}
 function write(p,text,mode){
  if(!p.startsWith(s.home+'/')&&!p.startsWith('/tmp/'))fail('Write only inside ~ or /tmp.')
  dir(parent(p))
  if(has(p)&&(fs[p].d||!(Number(fs[p].mode[0])&2)))fail(p+': Cannot write')
  if(text.length>16000||Object.keys(fs).length>120||Object.values(fs).reduce((a,f)=>a+(f.text?.length||0),0)+text.length>80000)fail('Lab storage limit. Remove practice files or reset.')
  fs[p]={mode:mode||fs[p]?.mode||'644',text}
 }
 const list=p=>Object.keys(fs).filter(x=>x!=='/'&&parent(x)===p).sort()
 const perms=m=>[...m].map(d=>[4,2,1].map((bit,j)=>bit&d?'rwx'[j]:'-').join('')).join('')
 const match=(pat,str)=>{let i=0,j=0,star=-1,k=0;while(j<str.length){if(pat[i]==='*'){star=i++;k=j}else if(pat[i]==='?'||pat[i]===str[j]){i++;j++}else if(star!==-1){i=star+1;j=++k}else return false}return /^\**$/.test(pat.slice(i))}
 const expand=w=>{
  if(w.quoted||!/[?*]/.test(w.t))return [w.t]
  let p=path(w.t),bits=list(parent(p)).filter(x=>!base(x).startsWith('.')&&match(base(p),base(x)))
  return bits.length?bits:[w.t]
 }
 function tokenize(raw){
  let words=[],word='',quote='',started=false,quoted=false
  function flush(){if(started)words.push({t:word,quoted});word='';started=quoted=false}
  for(let i=0;i<raw.length;i++){
   let c=raw[i]
   if(c==='\\'&&quote!=="'"){if(++i===raw.length)fail('Trailing escape');word+=raw[i];started=quoted=true;continue}
   if(quote&&c===quote){quote='';continue}
   if(!quote&&['"',"'"].includes(c)){quote=c;started=quoted=true;continue}
   if(!quote&&/\s/.test(c)){flush();continue}
   if(!quote&&'|><;&'.includes(c)){flush();if(['>>','&&','||'].includes(raw.slice(i,i+2)))c+=raw[++i];if(c==='&')fail('Background tasks are not supported.');words.push({op:c});continue}
   word+=c==='$'&&quote==="'"?'\u0001':c;started=true
  }
  if(quote)fail('Unclosed quote')
  flush();return words
 }
 function variable(t){return t.replace(/\$([A-Za-z_][A-Za-z_0-9]*|\?)/g,(_,k)=>k==='?'?String(s.status):k==='PWD'?s.cwd:Object.hasOwn(s.env,k)?s.env[k]:'').replaceAll('\u0001','$')}
 const positive=(v,max=10000)=>{if(!/^\d+$/.test(v)||Number(v)>max)fail('Expected an integer from 0 to '+max);return +v}
 const lines=t=>t?t.replace(/\n$/,'').split('\n'):[]
 const join=a=>a.length?a.join('\n')+'\n':''
 let clear=false,steps=[],stdout='',errors=[],calls=[]
 function command(cmd,args,input){
  let a=[...args],opts=''
  const take=flag=>{let j=a.indexOf(flag);if(j===-1)return null;if(j+1===a.length)fail('Missing value after '+flag);return a.splice(j,2)[1]}
  const flags=allowed=>{while(a.length&&/^-[a-zA-Z]+$/.test(a[0])){let f=a.shift().slice(1);if([...f].some(c=>!allowed.includes(c)))fail('Unsupported option. Try help '+cmd);opts+=f}}
  const need=(n=1)=>{if(a.length!==n)fail('Usage: '+(cliHelp[cmd]||cmd))}
  const src=()=>a.length?a.map(v=>read(path(v))).join(''):input
  const service=k=>{if(!Object.hasOwn(s.services,k))fail('Unknown service. Try api, worker or broker.');return k}
  const output=x=>String(x)+'\n'
  const journal=(k,msg)=>{let f=fs['/var/log/'+k+'.log'];f.text=join([...lines(f.text),'lab INFO '+msg].slice(-60))}
  switch(cmd){
   case 'help':case 'man':if(a.length&&!Object.hasOwn(cliHelp,a[0]))fail('Unknown command. Type help.');return output(a.length?cliHelp[a[0]]:Object.keys(cliHelp).join('  ')+'\n'+cliHelp.help)
   case 'history':return join(s.history.map((v,j)=>(j+1)+'  '+v))
   case 'clear':clear=true;return ''
   case 'pwd':return output(s.cwd)
   case 'whoami':return 'learner\n'
   case 'uname':return 'Linux codepath (simulated)\n'
   case 'cd':{let p=a[0]==='-'?s.prev:path(a[0]||s.home);dir(p);s.prev=s.cwd;s.cwd=p;return a[0]==='-'?output(p):''}
   case 'ls':{flags('laAh');let paths=a.length?a.map(path):[s.cwd];return join(paths.flatMap(p=>node(p).d?list(p):[p]).filter(p=>/[aA]/.test(opts)||!base(p).startsWith('.')).map(p=>{let f=fs[p];return (opts.includes('l')?(f.d?'d':'-')+perms(f.mode)+'  '+(p.startsWith(s.home)||p.startsWith('/tmp/')?'learner':'root')+'  ':'')+base(p)+(f.d?'/':'')}))}
   case 'find':case 'tree':{
    let pattern=take('-name'),type=take('-type'),p=dir(path(a[0]||'.'))
    if(a.length>1)fail(cliHelp[cmd])
    let all=Object.keys(fs).sort().filter(x=>x===p||x.startsWith(p==='/'?'/':p+'/')).filter(x=>(!pattern||match(pattern,base(x)))&&(!type||type===(fs[x].d?'d':'f')))
    return join(all.map(x=>cmd==='find'||x===p?x:'  '.repeat(x.split('/').length-p.split('/').length)+base(x)+(fs[x].d?'/':'')))
   }
   case 'mkdir':case 'touch':{
    if(cmd==='mkdir')flags('p');if(!a.length)fail(cliHelp[cmd])
    for(let v of a){let dest=path(v),paths=[dest]
     if(opts.includes('p')){let p=parent(dest);while(!has(p)){paths.unshift(p);p=parent(p)}}
     for(let p of paths){if(has(p)){if(cmd==='touch'||opts.includes('p')&&fs[p].d)continue;fail('Already exists: '+p)}
      write(p,'');if(cmd==='mkdir')fs[p]={d:true,mode:'755'}}
    }return ''
   }
   case 'cp':case 'mv':{
    need(2);let p=path(a[0]),q=path(a[1]);if(fs[q]?.d)q=path(q+'/'+base(p));if(p===q)fail('Same file')
    if(cmd==='mv'&&!p.startsWith(s.home+'/')&&!p.startsWith('/tmp/'))fail('Read-only system file')
    write(q,read(p),fs[p].mode);if(cmd==='mv')delete fs[p];return ''
   }
   case 'rm':case 'rmdir':{
    need();let p=path(a[0]),f=node(p)
    if(!p.startsWith(s.home+'/')&&!p.startsWith('/tmp/'))fail('Protected path')
    if(cmd==='rm'&&f.d||cmd==='rmdir'&&(!f.d||list(p).length||s.cwd===p))fail('Expected a file for rm or an unused empty directory for rmdir.')
    delete fs[p];return ''
   }
   case 'chmod':case 'stat':{
    need(cmd==='stat'?1:2);let p=path(a.at(-1)),f=node(p)
    if(cmd==='stat')return output(p+'  '+f.mode+' '+perms(f.mode)+'  '+new TextEncoder().encode(f.text||'').length+' bytes')
    if(f.d||(!p.startsWith(s.home+'/')&&!p.startsWith('/tmp/')))fail('Choose a writable practice file.')
    let m=a[0]
    if(/^[0-7]{3}$/.test(m))f.mode=m
    else if(['+x','u+x','u-x'].includes(m))f.mode=[...f.mode].map((v,i)=>i&&m[0]==='u'?v:m==='u-x'?v&6:v|1).join('')
    else fail(cliHelp.chmod)
    return ''
   }
   case 'echo':return output(a.join(' '))
   case 'cat':return src()
   case 'export':{need();let m=a[0].match(/^([A-Za-z_][A-Za-z_0-9]*)=(.*)$/);if(!m||['HOME','USER','PWD','__proto__'].includes(m[1])||m[2].length>512||Object.keys(s.env).length>=40)fail(cliHelp.export);s.env[m[1]]=m[2];return ''}
   case 'env':return join(Object.entries({...s.env,PWD:s.cwd}).map(([k,v])=>k+'='+v))
   case 'head':case 'tail':{let n=positive(take('-n')??(a[0]?.match(/^-\d+$/)?a.shift().slice(1):'10'));let rows=lines(src());return join(cmd==='head'?rows.slice(0,n):n?rows.slice(-n):[])}
   case 'grep':{flags('incvF');if(!a.length)fail(cliHelp.grep);let norm=x=>opts.includes('i')?x.toLowerCase():x,pat=norm(a.shift()),rows=[]
    lines(src()).forEach((v,j)=>{if(norm(v).includes(pat)!==opts.includes('v'))rows.push((opts.includes('n')?(j+1)+':':'')+v)})
    if(!rows.length)s.status=1;return opts.includes('c')?output(rows.length):join(rows)}
   case 'wc':{flags('lcw');let t=src();return output([['l',t.split('\n').length-1],['w',t.match(/\S+/g)?.length||0],['c',new TextEncoder().encode(t).length]].filter(([k])=>!opts||opts.includes(k)).map(x=>x[1]).join(' ')+(a.length===1?' '+a[0]:''))}
   case 'sort':{flags('nru');let rows=lines(src()).sort(opts.includes('n')?(x,y)=>parseFloat(x)-parseFloat(y):undefined);if(opts.includes('r'))rows.reverse();return join(opts.includes('u')?[...new Set(rows)]:rows)}
   case 'uniq':{flags('c');let out=[];for(let v of lines(src())){if(out.at(-1)?.v===v)out.at(-1).n++;else out.push({v,n:1})}return join(out.map(o=>(opts?' '+o.n+' ':'')+o.v))}
   case 'cut':{a=a.flatMap(v=>/^-[df].+/.test(v)?[v.slice(0,2),v.slice(2)]:[v]);let d=take('-d')??'\t',n=positive(take('-f'));if(!n||d.length!==1)fail(cliHelp.cut);return join(lines(src()).map(x=>x.includes(d)?x.split(d)[n-1]||'':x))}
   case 'ps':return join(['PID   COMMAND',...Object.keys(s.services).flatMap((k,j)=>s.services[k]?[(210+j)+'   '+k]:[])])
   case 'ss':return join(['State     Local Address',...Object.keys(s.services).filter(k=>s.services[k]&&k!=='worker').map(k=>'LISTEN    127.0.0.1:'+(k==='api'?8080:9092))])
   case 'journalctl':{let k=service(take('-u')),n=positive(take('-n')??'60');return n?join(lines(fs['/var/log/'+k+'.log'].text).slice(-n)):''}
   case 'docker':case 'systemctl':{
    let [op,k]=a
    if(cmd==='docker'&&op==='ps')return join(['NAME    STATUS',...Object.keys(s.services).filter(x=>s.services[x]||a.includes('-a')).map(x=>x+'    '+(s.services[x]?'Up':'Exited'))])
    service(k)
    if(cmd==='docker'&&op==='logs')return fs['/var/log/'+k+'.log'].text
    if(op==='status'){if(!s.services[k])s.status=3;return output(k+' · '+(s.services[k]?'active (running)':'inactive (dead)'))}
    if(!['start','stop','restart'].includes(op))fail(cliHelp[cmd]);s.services[k]=op!=='stop';journal(k,op+' '+k);return cmd==='docker'?output(k):''
   }
   case 'curl':{flags('sSf');need();if(!/^(https?:\/\/)?(localhost|127\.0\.0\.1):8080\/health$/.test(a[0]))fail(cliHelp.curl)
    if(!s.services.api)fail('Connection refused on port 8080')
    return output(JSON.stringify({status:s.services.broker?'UP':'DEGRADED',worker:s.services.worker?'running':'stopped',pending:s.pending}))}
   case 'load':{
    need(4);let [rate,hit,workers,latency]=a.map((x,j)=>positive(x,[5000,100,100,3000][j]));if(!workers||!latency||!rate)fail(cliHelp.load)
    let r=simulateLoad({rate,hit,workers,latency});s.load={rate,hit,workers,latency,pending:r.frames.at(-1).state.pending}
    return join([...r.stats.map(([k,v])=>k+'  '+v),r.diagnosis])
   }
   case 'events':{
    const brokers=['kafka','nats','jetstream','rabbitmq'],[op,arg]=a
    if(op==='use'){if(!brokers.includes(arg)||s.pending)fail(cliHelp.events);s.transport=arg;return output(arg)}
    if(op==='trace')return output(s.lastTrace||'Publish a batch first.')
    if(!s.services.broker)fail('Broker unavailable. Check systemctl status broker.')
    if(op==='publish'){
     let batch=positive(arg,6);if(!batch)fail('Use a batch of 1 to 6.')
     let live=s.transport==='nats',ready=s.services.worker
     let r=messageRun({broker:brokers.indexOf(s.transport),batch,scenario:live&&ready?'normal':'offline',workers:1,audit:false})
     s.lastTrace=join(r.frames.slice(0,!live||!ready?r.frames.findIndex(f=>f.title==='Workers reconnect'):undefined).map(f=>f.event.eventId+'  '+f.title))
     s.sent+=batch;if(live){s.missed+=r.stats.missed;s.saved+=r.stats.receipts}else s.pending+=batch
     journal('broker','published '+batch+' via '+s.transport)
    }else if(op==='drain'){
     if(!s.services.worker)fail('Worker stopped. Inspect its journal.')
     let n=Math.min(s.pending,positive(arg));s.pending-=n;s.saved+=n;journal('worker','processed '+n);s.lastTrace=(s.lastTrace+'\nWorker processed '+n+' pending jobs.').slice(-4000)
    }else if(op!=='status')fail(cliHelp.events)
    return output(s.transport+'  pending='+s.pending+'  saved='+s.saved+'  missed='+s.missed)
   }
   default:{
    if(cmd.includes('/')){let p=path(cmd),text=read(p);if(!(Number(fs[p].mode[0])&1))fail('Permission denied. Inspect executable bits.')
     if(text==='#!/bin/sh\necho checks-passed\n')return 'checks-passed\n'
     fail('Only the supplied check.sh fixture can be executed.')}
    s.status=127;fail('Command not available. Type help for the supported subset.')
   }
  }
 }
 if(!line.trim())return {stdout:'',steps,errors,calls,clear}
 s.history=[...s.history,line.slice(0,512)].slice(-50)
 try{
  if(line.length>512)fail('Maximum 512 characters')
  let tokens=tokenize(line),op=';',input='',skip=false
  if(tokens.at(-1)?.op&&tokens.at(-1).op!==';')fail('Expected a command or file after '+tokens.at(-1).op)
  while(tokens.length){
   let words=[],dest,append=false,redirectIn
   while(tokens.length&&!['|',';','&&','||'].includes(tokens[0].op)){
    let w=tokens.shift()
    if(w.op){let f=tokens.shift();if(!f||f.op)fail('Missing redirect path');if(w.op==='<')redirectIn=path(variable(f.t));else{dest=path(variable(f.t));append=w.op==='>>'}}
    else words.push({...w,t:variable(w.t)})
   }
   if(!words.length)fail('Missing command')
   if(op!=='|')skip=op==='&&'&&s.status!==0||op==='||'&&s.status===0
   let next=tokens.shift()?.op||';'
   if(!skip){
    let [cmd,...args]=words.flatMap(expand),out=''
    s.status=0
    try{
     if(redirectIn)input=read(redirectIn)
     if(args.length>128||args.join(' ').length>4096)fail('Too many arguments')
     out=command(cmd,args,input)
     if(out.length>32000)fail('Output too long. Narrow your selection.')
     if(dest)write(dest,(append&&has(dest)?read(dest):'')+out)
     calls.push({cmd,args,piped:op==="|",out,dest,status:s.status,cwd:s.cwd})
     steps.push({cmd,input:input.slice(0,140),rows:lines(out).length,sample:out.slice(0,240),dest,status:s.status})
     if(dest)out=''
    }catch(e){s.status=s.status||1;errors.push(cmd+': '+e.message);steps.push({cmd,status:s.status,rows:0,sample:e.message});out=''}
    if(next==='|')input=out
    else{stdout+=out;input=''}
   }
   op=next
  }
 }catch(e){s.status=2;errors.push(e.message)}
 s.runs=[...s.runs,...calls.map(c=>({...c,out:c.out.slice(0,800)}))].slice(-40)
 return {stdout:stdout.slice(0,32000),errors,calls,steps,clear}
}
