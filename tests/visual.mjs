// Pictures and access checks of the real pages, in the Edge or Chrome that is already installed. No packages.
//   npm run visual            compare with tests/visual/*.png and check every page
//   npm run visual -- --write save new pictures after a change that was meant
// Every page opens in a fresh, empty browser profile with a made-up record. No learner data is read.
import http from 'node:http'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {spawn} from 'node:child_process'
import {inflateSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../',import.meta.url)),shots=path.join(root,'tests','visual'),out=path.join(os.tmpdir(),'codepath-visual'),write=process.argv.includes('--write')
const exe=[process.env.BROWSER,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/microsoft-edge','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p=>p&&fs.existsSync(p))
if(!exe){console.error('No Edge or Chrome found. Set BROWSER to its path.');process.exit(2)}

const level=(w,n,s)=>Object.fromEntries(Array.from({length:n},(_,i)=>['w'+w+'-'+String(i+1).padStart(3,'0'),{s}]))
const begun={'codepath-era-v1':{levels:{...level(1,100,3),...level(2,40,1)}},'codepath-rift-v1':{levels:level(1,34,3)},'codepath-detective-v1':{cases:{bread:{closed:true},bells:{closed:true}}}}
const P=[375,812],T=[820,1180],D=[1440,900],C=[1280,4500]
// A visual lesson, on one of its parts and at one step.
const see=(part,at)=>'new Promise((ok,no)=>{let n=0;const t=setInterval(()=>{if(++n>150){clearInterval(t);no(Error("no lesson"))}const b=document.querySelector(".svRail [data-phase='+part+']");if(!b)return;clearInterval(t);b.click();setTimeout(()=>{const s=document.querySelector(".svScrub");s.value='+at+';s.oninput({target:s});scrollTo(0,0);ok()},600)},60)})'
// These pages need an account.
const members=['see-heap','see-plot-phone','see-race','ranked']
// name, hash, [width, height], theme, language, script to run on the page, extra records
const pages=[
 ['tutor','#tutor',D,'light','en'],['tutor-home','#tutor',D,'light','en','',{'codepath-tutor-v1':{guideChosen:true},'codepath-ranked-v1':{hero:1,rank:0,wins:[],history:[],daily:null,cleared:'',used:'',focus:0}}],['archive','#archive',D,'light','en'],['archive-es-phone','#archive',P,'dark','es'],['era','#era',D,'dark','en'],['rift','#rift',D,'dark','es'],['kingdom-phone','#motiff',P,'light','en'],
 ['curriculum','#archive',D,'dark','en','go(0)'],['curriculum-tablet','#archive',T,'light','es','go(0)'],['roadmap','#roadmap',T,'dark','en'],['ide','#ide',D,'light','es'],['ide-phone','#ide',P,'dark','en'],['terminal','#terminal',D,'light','en'],
 ['visualizer','#archive',D,'dark','es','go(4)'],['library-phone','#reading',P,'light','en'],['board','#era-w1-001',D,'light','en'],['board-phone','#era-w1-001',P,'dark','es'],['cards','#era-w1-003',T,'dark','en'],['lab','#rift-w1-003',D,'light','en'],
 ['see-heap','#see-d-heap',D,'light','en',see('s0',2)],['see-plot-phone','#see-ml-line',P,'dark','es',see('s0',3)],['see-race','#see-j-race',T,'light','es',see('s0',4)],
 ['see-memory','#see-memory',D,'light','en',see('watch',2)],['see-growth','#see-growth',T,'dark','es',see('explore',4)],['see-sort','#see-sort',D,'dark','en',see('watch',24)],['see-tree','#see-tree',D,'light','en',see('explore',17)],['see-path-phone','#see-path',P,'dark','es',see('watch',9)],['see-path','#see-path',T,'light','en',see('explore',19)],['see-join-phone','#see-join',P,'light','es',see('watch',5)],['see-once','#see-once',D,'light','es',see('explain',9)],['see-cert-phone','#see-cert',P,'dark','en',see('explore',6)],
 ['sign-in','#era-w2-001',D,'light','en'],['sign-in-phone','#see-d-heap',P,'dark','es'],
 ['ranked','#ranked',D,'light','es'],['menu-phone','#archive',P,'light','es','cpFrame.menu(true)'],['menu-320','#tutor',[320,640],'dark','es','cpFrame.menu(true)'],['wide','#archive',[1920,1080],'dark','en'],
 ['catalog-kingdom','catalog.html?realm=kingdom&theme=light',C,'','en'],['catalog-archive','catalog.html?realm=archive&theme=dark',C,'','en'],['catalog-era','catalog.html?realm=era&theme=light',C,'','en'],['catalog-rift','catalog.html?realm=rift&theme=dark',C,'','en']]

const mime={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2',mp4:'video/mp4',glb:'model/gltf-binary',bin:'application/octet-stream'}
const server=http.createServer((q,r)=>{const f=path.join(root,'dist',path.basename(new URL(q.url,'http://x').pathname)||'index.html'),name=q.url.split('?')[0]==='/'?path.join(root,'dist','index.html'):f;if(q.url.startsWith('/auth')||!fs.existsSync(name)||!fs.statSync(name).isFile()){r.writeHead(q.url.startsWith('/auth')?401:404);return r.end()}r.writeHead(200,{'content-type':mime[name.split('.').pop()]||'text/plain'});r.end(fs.readFileSync(name))})
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const base='http://127.0.0.1:'+server.address().port+'/'

const profile=fs.mkdtempSync(path.join(os.tmpdir(),'codepath-profile-'))
const browser=spawn(exe,['--headless=new','--remote-debugging-port=0','--user-data-dir='+profile,'--no-first-run','--hide-scrollbars','--force-color-profile=srgb','--force-device-scale-factor=1','about:blank'],{stdio:['ignore','ignore','pipe']})
const ws=await new Promise((ok,no)=>{let s='';const t=setTimeout(()=>no(Error('The browser did not start')),20000);browser.stderr.on('data',d=>{s+=d;const m=/ws:\/\/\S+/.exec(s);if(m){clearTimeout(t);ok(m[0])}})})
const socket=new WebSocket(ws),calls=new Map;let id=0
await new Promise(ok=>socket.onopen=ok)
socket.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const [ok,no]=calls.get(m.id);calls.delete(m.id);m.error?no(Error(m.error.message)):ok(m.result)}else listeners.forEach(f=>f(m))}
const listeners=new Set,send=(method,params={},sessionId)=>new Promise((ok,no)=>{calls.set(++id,[ok,no]);socket.send(JSON.stringify({id,method,params,sessionId}))})

// What a person needs from any page: words that can be read, controls with a name and a size, nothing outside the screen.
function measure(){
 const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&e.checkVisibility({opacityProperty:true,visibilityProperty:true})&&!e.closest('[inert]')}
 const rgb=c=>{const m=(c.match(/[\d.]+(e-\d+)?/g)||[0,0,0,0]).map(Number);return c.startsWith('color(srgb')?[m[0]*255,m[1]*255,m[2]*255,m[3]??1]:m},lum=v=>{const [r,g,b]=v.map(x=>(x/=255)<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b}
 const who=e=>(e.id?'#'+e.id:e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/)[0]:'')),top=[...document.querySelectorAll('dialog[open]')].pop()||document.body,bad=[]
 if(document.documentElement.scrollWidth>innerWidth)bad.push('wider than the screen by '+(document.documentElement.scrollWidth-innerWidth))
 for(const e of top.querySelectorAll('button,a[href],select,input:not([type=hidden]),summary,textarea')){if(!vis(e))continue;const r=e.getBoundingClientRect();if(!(e.getAttribute('aria-label')||e.labels?.[0]?.textContent||e.textContent||e.title||e.getAttribute('aria-labelledby')||'').trim()&&!e.querySelector('img[alt]:not([alt=""])'))bad.push('no name: '+who(e));if((r.height<23.5||r.width<23.5)&&!['checkbox','radio'].includes(e.type)&&getComputedStyle(e).display!=='inline')bad.push('small target: '+who(e)+' '+Math.round(r.width)+'x'+Math.round(r.height))}
 const seen=new Set,walk=document.createTreeWalker(top,4)
 while(walk.nextNode()){const e=walk.currentNode.parentElement;if(!walk.currentNode.data.trim()||seen.has(e)||e.closest('option,svg,[aria-hidden=true],script,style,:disabled,.studyPal,template')||!vis(e))continue;seen.add(e)
  const c=getComputedStyle(e);let b=e,bg=null,op=1;for(let q=e;q;q=q.parentElement)op*=+getComputedStyle(q).opacity
  while(b){const s=getComputedStyle(b);if(s.backgroundImage!=='none')break;const x=rgb(s.backgroundColor);if(x.length<4||x[3]>=.99){bg=x;break}if(x[3]>0)break;b=b.parentElement}
  if(!bg)continue;const t=rgb(c.color),a=(t[3]??1)*op,A=lum(t.slice(0,3).map((v,i)=>v*a+bg[i]*(1-a))),B=lum(bg.slice(0,3)),k=(Math.max(A,B)+.05)/(Math.min(A,B)+.05),size=parseFloat(c.fontSize)
  if(k<(size>=24||size>=18.66&&c.fontWeight>=700?3:4.5)-.02)bad.push('contrast '+k.toFixed(1)+': '+who(e)+' "'+e.textContent.trim().slice(0,24)+'"')}
 return [...new Set(bad)]
}
// A small PNG reader: 8 bits, no interlace, which is what the browser writes.
function pixels(png){
 let at=8,w,h,n;const data=[];while(at<png.length){const len=png.readUInt32BE(at),type=png.toString('latin1',at+4,at+8),body=png.subarray(at+8,at+8+len);if(type==='IHDR'){w=body.readUInt32BE(0);h=body.readUInt32BE(4);n={2:3,6:4}[body[9]]}if(type==='IDAT')data.push(body);at+=len+12}
 const raw=inflateSync(Buffer.concat(data)),row=w*n,px=Buffer.alloc(row*h)
 for(let y=0;y<h;y++){const f=raw[y*(row+1)];for(let i=0;i<row;i++){const a=i>=n?px[y*row+i-n]:0,b=y?px[(y-1)*row+i]:0,c=y&&i>=n?px[(y-1)*row+i-n]:0,p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);px[y*row+i]=raw[y*(row+1)+1+i]+(f===1?a:f===2?b:f===3?(a+b)>>1:f===4?(pa<=pb&&pa<=pc?a:pb<=pc?b:c):0)}}
 return {w,h,n,px}
}
// Compared as 8 x 8 tiles, so a different font smoothing does not count and a moved box does.
function changed(a,b){if(a.w!==b.w||a.h!==b.h)return 1;const tile=(p,X,Y,k)=>{let s=0;for(let y=Y;y<Y+8;y++)for(let x=X;x<X+8;x++)s+=p.px[(y*p.w+x)*p.n+k];return s/64};let bad=0,all=0;for(let y=0;y+8<=a.h;y+=8)for(let x=0;x+8<=a.w;x+=8){all++;if([0,1,2].some(k=>Math.abs(tile(a,x,y,k)-tile(b,x,y,k))>14))bad++}return bad/all}

const problems=[]
async function visit([name,hash,[width,height],theme,language,script,extra]){
 const {browserContextId}=await send('Target.createBrowserContext'),{targetId}=await send('Target.createTarget',{url:'about:blank',browserContextId}),{sessionId}=await send('Target.attachToTarget',{targetId,flatten:true}),call=(m,p)=>send(m,p,sessionId)
 const run=async expression=>{const r=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(name+': '+(r.exceptionDetails.exception?.description||r.exceptionDetails.text).slice(0,200));return r.result.value}
 const hear=m=>{if(m.sessionId===sessionId&&m.method==='Runtime.exceptionThrown')problems.push(name+': page error '+(m.params.exceptionDetails.exception?.description||'').slice(0,160))};listeners.add(hear)
 await call('Page.enable');await call('Runtime.enable')
 await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]})
 const seed=JSON.stringify({...Object.fromEntries(Object.entries({...begun,...extra}).map(([k,v])=>[k,JSON.stringify(v)])),'codepath-theme':theme||'light','codepath-language':language})
 await call('Page.addScriptToEvaluateOnNewDocument',{source:'if(location.protocol==="http:")for(const [k,v] of Object.entries('+seed+'))localStorage.getItem(k)??localStorage.setItem(k,v)'+(members.includes(name)?';globalThis.progressStore=localStorage':'')})
 await call('Page.navigate',{url:base+hash})
 const wait=async(js,what)=>{for(let i=0;i<100;i++){if(await run(js).catch(()=>false))return;await new Promise(r=>setTimeout(r,80))}throw Error(name+': '+what)}
 const plain=hash.startsWith('catalog');await wait(plain?'!!document.querySelector(".ctRow canvas")':'typeof cpFrame==="object"&&!!document.querySelector("main")?.children.length&&!document.querySelector("main .cp-skeleton")','did not finish loading')
 if(script)await run(script);await run('document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,700)))');await run('document.querySelector(".driver-popover-close-btn")?.click()')
 for(const p of await run('('+measure+')()'))problems.push(name+': '+p)
 // The companion is drawn by the graphics card, which differs between machines.
 await run('(()=>{const s=document.createElement("style");s.textContent=".studyPal{visibility:hidden!important}*{caret-color:transparent!important}";document.head.append(s);document.activeElement?.blur();return new Promise(r=>setTimeout(r,120))})()')
 const png=Buffer.from((await call('Page.captureScreenshot',{format:'png'})).data,'base64'),file=path.join(shots,name+'.png')
 if(write)fs.writeFileSync(file,png)
 else if(!fs.existsSync(file))problems.push(name+': no saved picture. Run npm run visual -- --write')
 else{const share=changed(pixels(png),pixels(fs.readFileSync(file)));if(share>.01){fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,name+'.png'),png);problems.push(name+': '+(share*100).toFixed(1)+'% of the picture changed. New picture: '+path.join(out,name+'.png'))}}
 listeners.delete(hear);await send('Target.disposeBrowserContext',{browserContextId})
}
if(write)fs.mkdirSync(shots,{recursive:true})
try{const queue=[...pages];await Promise.all(Array.from({length:3},async()=>{while(queue.length){const p=queue.shift();await visit(p).catch(e=>problems.push(e.message))}}))}
finally{const gone=new Promise(r=>browser.once('exit',r));await send('Browser.close').catch(()=>{});await Promise.race([gone,new Promise(r=>setTimeout(r,4000))]);server.close();fs.rmSync(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200})}
console.log(problems.length?problems.join('\n'):(write?'Saved ':'Matched ')+pages.length+' pictures. No overflow, unnamed control, small target or low contrast.')
process.exit(problems.length?1:0)
