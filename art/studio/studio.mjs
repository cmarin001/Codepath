// One command for the whole 3D pipeline. Windows, Linux and macOS.
//   node art/studio/studio.mjs <step> [name] [--force]
// steps: assets  review  motion  strides  worlds  tales  export  validate  film  serve  all
// Every job remembers what it was made from. When nothing changed it is skipped, and an interrupted film continues at the next frame.
import {createHash} from 'node:crypto'
import {spawnSync,spawn,execFile} from 'node:child_process'
import {existsSync,mkdirSync,readFileSync,writeFileSync,copyFileSync,readdirSync,statSync,rmSync} from 'node:fs'
import {join,dirname,resolve,sep} from 'node:path'
import {createServer} from 'node:http'
import {fileURLToPath} from 'node:url'
import {createRequire} from 'node:module'
const here=dirname(fileURLToPath(import.meta.url)),root=join(here,'../..'),cache=join(here,'.cache'),blend=join(here,'blend'),pub=join(root,'hosted/public'),sheets=join(root,'docs/studio')
const [step='help',...rest]=process.argv.slice(2),force=rest.includes('--force'),only=rest.find(a=>!a.startsWith('-'))
for(const d of [cache,blend,sheets])mkdirSync(d,{recursive:true})
const own=f=>join(here,f),pets=f=>join(root,'art/pets',f)
function blender(){
 const list=[process.env.BLENDER,'blender','/snap/bin/blender','/Applications/Blender.app/Contents/MacOS/Blender',...(process.platform==='win32'&&existsSync('C:/Program Files/Blender Foundation')?readdirSync('C:/Program Files/Blender Foundation').sort().reverse().map(d=>'C:/Program Files/Blender Foundation/'+d+'/blender.exe'):[])].filter(Boolean)
 const found=list.find(b=>spawnSync(b,['--version'],{stdio:'ignore'}).status===0);if(!found)throw Error('Blender 5 was not found. Install it from blender.org or set BLENDER to its path.');return found
}
let exe;const seconds=t=>((Date.now()-t)/1000).toFixed(1)+' s'
// The script fails when Blender prints a Python error, because Blender itself ends with 0.
async function run(args,env={}){
 exe??=blender();const [bad,text]=await new Promise(ok=>execFile(exe,args,{encoding:'utf8',maxBuffer:1<<28,env:{...process.env,...env}},(e,a,b)=>ok([e,a+b])))
 if(bad||/Traceback \(most recent call last\)/.test(text))throw Error('Blender failed:\n'+text.split('\n').filter(l=>!/^\s*$/.test(l)).slice(-25).join('\n'));return text
}
const tool=(cmd,args)=>{const r=spawnSync(cmd,args,{encoding:'utf8'});if(r.error)throw Error(cmd+' was not found. Install FFmpeg.');if(r.status)throw Error(cmd+': '+r.stderr.slice(-900));return r.stdout}
const hash=files=>{const h=createHash('sha256');for(const f of files)h.update(readFileSync(f,/\.(glb|blend|webp|png)$/.test(f)?undefined:'utf8').toString().replaceAll('\r\n','\n'));return h.digest('hex')}
const book=join(cache,'done.json'),load=()=>existsSync(book)?JSON.parse(readFileSync(book)):{},done=load()
async function job(name,inputs,outputs,work){
 if(only&&!name.split(' ').includes(only))return
 const now=hash(inputs);if(!force&&done[name]===now&&outputs.every(existsSync))return console.log('· '+name+': nothing changed')
 const t=Date.now();console.log('> '+name);const note=await work();done[name]=now;writeFileSync(book,JSON.stringify({...load(),[name]:now},null,1));console.log('  '+name+' done in '+seconds(t)+(note?' · '+note:''))
}
// Jobs that do not need each other run side by side, three at most: more would fill the memory of a laptop card.
async function together(list,work){const left=[...list],errors=[];await Promise.all([1,2,3].map(async()=>{while(left.length)try{await work(left.shift())}catch(e){errors.push(e)}}));if(errors.length)throw Error(errors.map(e=>e.message).join('\n'))}
const cats=['mango','limon'],actors=[...cats,'mouse'],kitBlend=join(cache,'kit-film.blend')
const source=w=>w==='mouse'?[own('mouse.py'),pets('quadruped.py')]:[pets('mammals.py'),pets('quadruped.py'),pets('gear.py')]
const made=w=>join(cache,w+'.glb'),scene=w=>join(blend,w+'.blend')

async function assets(){
 await together([...actors,'kit'],w=>w==='kit'?kit():job('assets '+w,source(w),[made(w),scene(w)],()=>{const s=join(cache,'stages',w);mkdirSync(s,{recursive:true});return run(['-b','--factory-startup','-P',source(w)[0],'--',...(w==='mouse'?[]:[w]),made(w)],{BLEND:scene(w),STAGE_DIR:s}).then(()=>'')}))
}
const kit=()=>job('assets kit',[own('kit.py')],[join(cache,'garden-kit.glb'),kitBlend,scene('garden-kit')],async()=>{
  const [a,b]=await Promise.all([run(['-b','--factory-startup','-P',own('kit.py'),'--',join(cache,'garden-kit.glb')],{BLEND:scene('garden-kit'),HI:'0'}),run(['-b','--factory-startup','-P',own('kit.py'),'--','-'],{BLEND:kitBlend,HI:'1'})]),n=t=>[...t.matchAll(/PIECE \S+ (\d+)/g)].reduce((x,m)=>x+ +m[1],0)
  return n(a)+' triangles for the game, '+n(b)+' for the film'})
const sheet=(files,cols,w,h,out)=>{const inputs=files.flatMap(f=>['-i',f]),fit=files.map((_,i)=>`[${i}]scale=${w}:${h}:force_original_aspect_ratio=decrease,pad=${w}:${h}:-1:-1:color=0x8a909b[v${i}]`).join(';'),rows=Math.ceil(files.length/cols);tool('ffmpeg',['-v','error','-y',...inputs,'-filter_complex',fit+';'+files.map((_,i)=>`[v${i}]`).join('')+(files.length>1?`xstack=inputs=${files.length}:fill=0x8a909b:layout=${files.map((_,i)=>(i%cols)*w+'_'+Math.floor(i/cols)*h).join('|')}`:'null'),'-frames:v','1','-quality','80',out])}
const pictures=d=>readdirSync(d).filter(f=>f.endsWith('.png')).sort().map(f=>join(d,f))
async function review(){
 await together([...actors,'kit'],w=>w==='kit'?reviewKit():job('review '+w,[...source(w),own('review.py'),own('lib.py')],[join(sheets,'reference-'+w+'.webp'),join(sheets,'stages-'+w+'.webp')],async()=>{const d=join(cache,'review',w);rmSync(d,{recursive:true,force:true});await run(['-b',scene(w),'-P',own('review.py'),'--',w,d,'views',w==='mouse'?'60000':'90000']);sheet(pictures(d),3,640,640,join(sheets,'reference-'+w+'.webp'));const s=pictures(join(cache,'stages',w));sheet(s,s.length,420,420,join(sheets,'stages-'+w+'.webp'))}))
}
const reviewKit=()=>job('review kit',[own('kit.py'),own('sets.py'),own('lib.py')],[join(sheets,'reference-kit.webp')],async()=>{const d=join(cache,'review','kit');rmSync(d,{recursive:true,force:true});await run(['-b',kitBlend,'-P',own('sets.py'),'--',d]);sheet(pictures(d),8,240,240,join(sheets,'reference-kit.webp'))})
// Four moments of every movement in one sheet per animal.
async function motion(){
 await together(actors,w=>job('motion '+w,[...source(w),own('review.py'),own('lib.py')],[join(sheets,'motion-'+w+'.webp')],async()=>{const d=join(cache,'motion',w),names=Object.keys((await audit(w)).clips),poses=Object.fromEntries(names.map(n=>[n,[.1,.35,.6,.85]]));rmSync(d,{recursive:true,force:true});await run(['-b',scene(w),'-P',own('review.py'),'--',w,d,'poses','26000'],{POSES:JSON.stringify(poses)});sheet(pictures(d),8,220,220,join(sheets,'motion-'+w+'.webp'));return names.length+' movements'}))
}
// How each animal moves on the page: its Blender body with the whole coat, filmed and painted, all moments in one picture.
async function strides(){
 const paints=['strides.py','strides.json','lib.py'].map(own)
 await together(['mango','limon','nova','ember','moss','vesper'],async w=>{
  const from=w==='vesper'?[pets('owl.py'),pets('quadruped.py'),pets('gear.py')]:[...source(w),pets('locks.py')],body=join(cache,'stride-'+w+'.blend'),d=join(cache,'strides',w),out=join(pub,'pet-'+w+'-moves.webp')
  await job('body '+w,from,[body],()=>run(['-b','--factory-startup','-P',from[0],'--',w,join(cache,'stride-'+w+'.glb')],{BLEND:body}).then(()=>''))
  await job('strides '+w,[...from,...paints],[out],async()=>{rmSync(d,{recursive:true,force:true});await run(['-b',body,'-P',own('strides.py'),'--',w,d]);tool('ffmpeg',['-v','error','-y','-i',join(d,'%02d.png'),'-vf','format=rgba,premultiply=inplace=1,scale=400:400:flags=area,tile=6x6:color=0x00000000,unpremultiply=inplace=1','-frames:v','1','-c:v','libwebp','-quality','84',out]);return statSync(out).size+' bytes'})
 })
}
// The fourteen worlds of the coding adventure: a place, a villain, its helper and the pieces of the board.
const small=(from,out,filter,q)=>tool('ffmpeg',['-v','error','-y','-i',from,'-vf',filter,'-frames:v','1','-c:v','libwebp','-quality',String(q),out])
async function worlds(){
 const d=join(cache,'worlds'),all=Array.from({length:14},(_,i)=>i+1),no=n=>String(n).padStart(2,'0'),code=['worlds.py','villains.py','places.py','lib.py','kit.py'].map(own),clean='format=rgba,premultiply=inplace=1,',back=',unpremultiply=inplace=1'
 await together(['place','boss','minion','tiles'],kind=>job('worlds '+kind,code,all.map(n=>join(pub,'world-'+n+'-'+kind+'.webp')),async()=>{
  await run(['-b','--factory-startup','-P',own('worlds.py'),'--',kind,d,'all'])
  let size=0;for(const n of all){const out=join(pub,'world-'+n+'-'+kind+'.webp')
   if(kind==='tiles')small(join(d,'tile-'+no(n)+'-%d.png'),out,clean+'tile=5x1:color=0x00000000'+back,82);else small(join(d,kind+'-'+no(n)+'.png'),out,kind==='place'?'scale=1600:-1':clean+'scale='+(kind==='boss'?600:360)+':-1:flags=area'+back,kind==='place'?80:86);size+=statSync(out).size}
  return size+' bytes'}))
}
// Two scenes from the life of each companion, for the films of the tutor. A name after the step paints only that one.
async function tales(){
 const d=join(cache,'tales'),code=['worlds.py','tales.py','places.py','lib.py','kit.py'].map(own)
 await together(['ember','moss','vesper','nova','mango','limon'].filter(w=>!only||w===only),w=>{const out=[1,2].map(k=>join(pub,'tale-'+w+'-'+k+'.webp'));return job('tales '+w,code,out,async()=>{await run(['-b','--factory-startup','-P',own('worlds.py'),'--','tale',d,w]);out.forEach((f,i)=>small(join(d,'tale-'+w+'-'+(i+1)+'.png'),f,'scale=1600:-1',80));return out.reduce((n,f)=>n+statSync(f).size,0)+' bytes'})})
}
async function audit(w){const f=join(cache,'audit-'+w+'.json');await job('audit '+w,[...source(w),own('audit.py')],[f],()=>run(['-b',scene(w),'-P',own('audit.py'),'--',f]).then(()=>''));return JSON.parse(readFileSync(f))}
function exports(){for(const [from,to] of [...actors.map(w=>[made(w),'pet-'+w+'.glb']),[join(cache,'garden-kit.glb'),'garden-kit.glb']]){if(only&&!to.includes(only))continue;copyFileSync(from,join(pub,to));console.log('> '+to+' '+statSync(from).size+' bytes')}console.log('  Now run: npm run sync:site')}
// Limits the browser can carry. A model that passes them needs a reason, not a new limit.
const budget={'pet-mango.glb':[2.7e6,60000],'pet-limon.glb':[2.7e6,60000],'pet-mouse.glb':[1.1e6,20000],'garden-kit.glb':[2.2e6,50000]}
async function validate(){
 let bad=0;const lib=createRequire(import.meta.url),report={}
 let validator;try{validator=lib('gltf-validator')}catch{throw Error('Run once: npm --prefix art/studio install')}
 await together(actors,audit)
 for(const w of actors){const a=await audit(w);for(const p of a.problems){bad++;console.log('  PROBLEM '+w+' '+p)}report[w]={height:a.height,clips:a.clips}}
 for(const [f,[size,most]] of Object.entries(budget)){
  const bytes=readFileSync(join(pub,f)),r=await validator.validateBytes(new Uint8Array(bytes),{uri:f}),tri=r.info.totalTriangleCount,errors=r.issues.numErrors
  report[f]={bytes:bytes.length,triangles:tri,vertices:r.info.totalVertexCount,animations:r.info.animationCount,materials:r.info.materialCount,textures:0,errors,warnings:r.issues.numWarnings}
  console.log('> '+f+': '+errors+' errors, '+r.issues.numWarnings+' warnings, '+tri+' triangles, '+bytes.length+' bytes')
  if(errors||bytes.length>size||tri>most){bad++;console.log('  PROBLEM '+f+(errors?' '+JSON.stringify(r.issues.messages.filter(m=>!m.severity).slice(0,3)):' is over its budget'))}
 }
 writeFileSync(join(sheets,'measurements.json'),JSON.stringify(report,null,1)+'\n');if(bad)process.exitCode=1;console.log(bad?bad+' problems':'  Everything is inside its limits')
}
// The film is drawn by anime.html in a browser without a window. Three pages share the frames.
function browser(){
 const list=[process.env.BROWSER,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','/snap/bin/chromium'].filter(Boolean)
 const found=list.find(existsSync);if(!found)throw Error('Chrome, Chromium or Edge was not found. Set BROWSER to its path.');return found
}
async function draw(frames,count){
 rmSync(frames,{recursive:true,force:true});mkdirSync(frames,{recursive:true});const kinds={js:'text/javascript',html:'text/html',json:'application/json',png:'image/png',webp:'image/webp'};let got=0,finish,fail
 const all=new Promise((a,b)=>{finish=a;fail=b}),server=createServer((q,r)=>{
  const path=decodeURIComponent(q.url.split('?')[0])
  if(q.method==='POST'){const parts=[];q.on('data',d=>parts.push(d));q.on('end',()=>{r.end();const n=Number(path.slice(7));if(path.startsWith('/frame/')&&Number.isInteger(n)&&n<count){writeFileSync(join(frames,String(n).padStart(5,'0')+'.jpg'),Buffer.concat(parts));if(++got%200===0)console.log('  '+got+' of '+count+' frames');if(got===count)finish()}else if(path==='/error')fail(Error('The film page stopped: '+Buffer.concat(parts)))});return}
  const file=resolve(root,'.'+path);if(!file.startsWith(resolve(root)+sep)||!existsSync(file)||!statSync(file).isFile())return r.writeHead(404).end();r.writeHead(200,{'content-type':kinds[file.split('.').pop()]||'application/octet-stream'}).end(readFileSync(file))
 })
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const at='http://127.0.0.1:'+server.address().port+'/art/studio/anime.html?film=',homes=[0,1,2].map(k=>join(cache,'browser'+k))
 const pages=homes.map((home,k)=>spawn(browser(),['--headless=new','--no-first-run','--mute-audio','--disable-extensions','--user-data-dir='+home,at+k],{stdio:'ignore'}));pages.forEach(p=>p.on('error',fail));const late=setTimeout(()=>fail(Error('The film page took more than 20 minutes.')),12e5)
 try{await all}finally{clearTimeout(late);pages.forEach(p=>p.kill());server.close();server.closeAllConnections()}
}
async function film(){
 const S=JSON.parse(readFileSync(own('shots.json'),'utf8')),stage=join(cache,'actors'),plates=join(cache,'plates'),frames=join(cache,'frames');for(const d of [stage,plates])mkdirSync(d,{recursive:true})
 for(const w of ['mango','mouse'])if(existsSync(scene(w)))copyFileSync(scene(w),join(stage,w+'.blend'))
 const speeds={};for(const w of ['mango','mouse'])speeds[w]=Object.fromEntries(Object.entries((await audit(w)).clips).map(([k,v])=>[k,v.speed||0]));writeFileSync(join(stage,'clips.json'),JSON.stringify(speeds))
 // The places and the running animals come from Blender, one frame of every two, as in drawn films.
 await together(S.plates.map(p=>p.id),async id=>{
  const p=S.plates.find(p=>p.id===id),mine=join(cache,'plate-'+id+'.json'),last=(Math.ceil(Math.round(p.seconds*S.fps)/2)-1)*2;writeFileSync(mine,JSON.stringify([p,S.size,S.fps,S.garden]))
  await job('plate '+id,[mine,own('film.py'),own('lib.py'),own('kit.py'),...(p.mango?source('mango'):[]),...(p.mouse?source('mouse'):[])],[join(plates,id+'_'+String(last).padStart(4,'0')+'.png')],()=>{for(const f of readdirSync(plates))if(f.startsWith(id+'_'))rmSync(join(plates,f));return run(['-b',kitBlend,'-P',own('film.py'),'--',stage,plates,id,'0','2','60000'],{QUICK:'1.25'}).then(()=>'')})
 })
 const portraits=['pet-mango','pet-mango-sad'];await job('portraits',portraits.map(n=>join(pub,n+'.webp')),portraits.map(n=>join(plates,n+'.png')),()=>{for(const n of portraits)tool('ffmpeg',['-v','error','-y','-i',join(pub,n+'.webp'),'-filter_complex','format=rgba,split[a][b];[b]alphaextract,scale=1536:1536:flags=lanczos[m];[a]format=rgb24,xbr=2[c];[c][m]alphamerge','-frames:v','1',join(plates,n+'.png')])})
 const total=S.shots.reduce((n,s)=>n+s.seconds,0),count=Math.round(total*S.fps),pictures=readdirSync(plates).filter(f=>f.endsWith('.png')).map(f=>join(plates,f))
 await job('drawings',[own('shots.json'),own('anime.js'),own('anime.html'),join(pub,'painting.js'),...pictures],[join(frames,String(count-1).padStart(5,'0')+'.jpg')],()=>draw(frames,count))
 await job('cut',[own('shots.json'),own('sound.py'),own('studio.mjs'),own('anime.js'),join(pub,'painting.js'),...pictures],[join(pub,'garden-intro.mp4'),join(pub,'garden-intro.webp'),join(pub,'garden-film.js')],async()=>{
  const wav=join(cache,'film.wav');await run(['-b','--factory-startup','-P',own('sound.py'),'--',wav])
  tool('ffmpeg',['-v','error','-y','-framerate',S.fps,'-i',join(frames,'%05d.jpg'),'-i',wav,'-af','volume=-2.5dB','-c:v','libx264','-preset','slow','-crf','23','-pix_fmt','yuv420p','-c:a','aac','-b:a','144k','-movflags','+faststart','-shortest',join(pub,'garden-intro.mp4')])
  let at=0;const lines=[],when={};for(const s of S.shots){when[s.id]=at;const words=s.caption,size=c=>c.en.length+14,sum=words.reduce((n,c)=>n+size(c),0);let from=at;for(const c of words){const to=from+s.seconds*size(c)/sum;if(c.en)lines.push({from:+(from+.1).toFixed(2),to:+(to-.05).toFixed(2),...c});from=to}at+=s.seconds}
  const jpg=t=>join(frames,String(Math.round(t*S.fps)).padStart(5,'0')+'.jpg');tool('ffmpeg',['-v','error','-y','-i',jpg(when.note+7),'-vf','scale=960:-1','-quality','82',join(pub,'garden-intro.webp')])
  writeFileSync(join(pub,'garden-film.js'),'// Written by art/studio/studio.mjs from shots.json. Change the shots there.\nexport const film='+JSON.stringify({src:'garden-intro.mp4',poster:'garden-intro.webp',seconds:+total.toFixed(2),title:S.title})+',captions=[\n '+lines.map(l=>JSON.stringify(l)).join(',\n ')+'\n]\n')
  sheet(S.shots.flatMap(s=>[.2,.55,.88].map(u=>jpg(when[s.id]+s.seconds*u))),6,320,180,join(sheets,'film.webp'));return statSync(join(pub,'garden-intro.mp4')).size+' bytes, '+total.toFixed(1)+' s'})
}
const steps={assets,review,motion,strides,worlds,tales,export:exports,validate,film,
 // Proves the playable part and then opens it.
 serve(){const r=spawnSync(process.execPath,['--test','hosted/tests/garden.cjs'],{cwd:root,stdio:'inherit'});if(r.status)process.exit(r.status);console.log('Open http://localhost:8080/#motiff-garden (or the address of APP_ORIGIN)');spawn(process.platform==='win32'?'npm.cmd':'npm',['start'],{cwd:root,stdio:'inherit',shell:process.platform==='win32'})},
 async all(){await assets();await review();await motion();await strides();await worlds();await tales();exports();await film();await validate()}}
if(!steps[step]){console.log('Steps: '+Object.keys(steps).join(', ')+'\nExample: node art/studio/studio.mjs assets mouse --force');process.exitCode=step==='help'?0:1}
else try{await steps[step]()}catch(e){console.error(e.message);process.exitCode=1}
