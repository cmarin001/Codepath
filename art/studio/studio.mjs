// One command for the whole 3D pipeline. Windows, Linux and macOS.
//   node art/studio/studio.mjs <step> [name] [--force]
// steps: assets  review  motion  export  validate  film  serve  all
// Every job remembers what it was made from. When nothing changed it is skipped, and an interrupted film continues at the next frame.
import {createHash} from 'node:crypto'
import {spawnSync,spawn,execFile} from 'node:child_process'
import {existsSync,mkdirSync,readFileSync,writeFileSync,copyFileSync,readdirSync,statSync,rmSync} from 'node:fs'
import {join,dirname} from 'node:path'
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
const hash=files=>{const h=createHash('sha256');for(const f of files)h.update(readFileSync(f,/\.(glb|blend|webp)$/.test(f)?undefined:'utf8').toString().replaceAll('\r\n','\n'));return h.digest('hex')}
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
async function film(){
 const S=JSON.parse(readFileSync(own('shots.json'),'utf8')),stage=join(cache,'actors'),frames=join(cache,'frames');mkdirSync(stage,{recursive:true})
 for(const w of ['mango','mouse'])if(existsSync(scene(w)))copyFileSync(scene(w),join(stage,w+'.blend'))
 const speeds={};for(const w of ['mango','mouse'])speeds[w]=Object.fromEntries(Object.entries((await audit(w)).clips).map(([k,v])=>[k,v.speed||0]));writeFileSync(join(stage,'clips.json'),JSON.stringify(speeds))
 for(const s of S.shots){
  // A shot is filmed again only when its own lines, the pieces, the animals or the director change.
  const mine=join(cache,'shot-'+s.id+'.json');writeFileSync(mine,JSON.stringify([s,S.size,S.fps,S.samples,S.garden]))
  const from=[mine,own('film.py'),own('lib.py'),own('kit.py'),...source('mango'),...source('mouse')]
  await job('shot '+s.id,from,[join(frames,s.id+'_'+String(Math.round(s.seconds*S.fps)-1).padStart(4,'0')+'.png')],()=>{const mark=join(frames,s.id+'.from'),now=hash(from);mkdirSync(frames,{recursive:true});if(force||existsSync(mark)&&readFileSync(mark,'utf8')!==now)for(const f of readdirSync(frames))if(f.startsWith(s.id+'_'))rmSync(join(frames,f));writeFileSync(mark,now);return run(['-b',kitBlend,'-P',own('film.py'),'--',stage,frames,s.id]).then(()=>'')})
 }
 await job('cut',[own('shots.json'),own('sound.py'),own('studio.mjs')],[join(pub,'garden-intro.mp4'),join(pub,'garden-intro.webp'),join(pub,'garden-film.js')],async()=>{
  const wav=join(cache,'film.wav'),total=S.shots.reduce((n,s)=>n+s.seconds,0),k=S.shots.length;await run(['-b','--factory-startup','-P',own('sound.py'),'--',wav])
  // Lights bleed a little, as through a lens, and the first and last moments fade.
  tool('ffmpeg',['-v','error','-y',...S.shots.flatMap(s=>['-framerate',S.fps,'-i',join(frames,s.id+'_%04d.png')]),'-i',wav,'-filter_complex',S.shots.map((_,i)=>`[${i}:v]`).join('')+`concat=n=${k}:v=1:a=0,format=gbrp,split[a][b];[b]colorlevels=rimin=.55:gimin=.5:bimin=.5,gblur=sigma=16[c];[a][c]blend=all_mode=screen:all_opacity=.42,fade=t=in:d=.8,fade=t=out:st=${total-1}:d=1,format=yuv420p[v]`,'-map','[v]','-map',k+':a','-c:v','libx264','-preset','slow','-crf','23','-c:a','aac','-b:a','96k','-movflags','+faststart','-shortest',join(pub,'garden-intro.mp4')])
  tool('ffmpeg',['-v','error','-y','-i',join(frames,'s7_0112.png'),'-vf','scale=960:-1','-quality','80',join(pub,'garden-intro.webp')])
  let at=0;const lines=S.shots.map(s=>{const c={from:at+.15,to:at+s.seconds-.1,...Object.fromEntries(Object.entries(s.caption).map(([l,t])=>[l,t.replaceAll('{hero}','Mango')]))};at+=s.seconds;return c})
  writeFileSync(join(pub,'garden-film.js'),'// Written by art/studio/studio.mjs from shots.json. Change the shots there.\nexport const film='+JSON.stringify({src:'garden-intro.mp4',poster:'garden-intro.webp',seconds:total})+',captions=[\n '+lines.map(l=>JSON.stringify(l)).join(',\n ')+'\n]\n')
  sheet(S.shots.flatMap(s=>[.12,.5,.9].map(u=>join(frames,s.id+'_'+String(Math.round(s.seconds*S.fps*u)).padStart(4,'0')+'.png'))),6,320,180,join(sheets,'film.webp'));return statSync(join(pub,'garden-intro.mp4')).size+' bytes, '+total+' s'})
}
const steps={assets,review,motion,export:exports,validate,film,
 // Proves the playable part and then opens it.
 serve(){const r=spawnSync(process.execPath,['--test','hosted/tests/garden.cjs'],{cwd:root,stdio:'inherit'});if(r.status)process.exit(r.status);console.log('Open http://localhost:4173/#motiff-garden (or the address of APP_ORIGIN)');spawn(process.platform==='win32'?'npm.cmd':'npm',['start'],{cwd:root,stdio:'inherit',shell:process.platform==='win32'})},
 async all(){await assets();await review();await motion();exports();await film();await validate()}}
if(!steps[step]){console.log('Steps: '+Object.keys(steps).join(', ')+'\nExample: node art/studio/studio.mjs assets mouse --force');process.exitCode=step==='help'?0:1}
else try{await steps[step]()}catch(e){console.error(e.message);process.exitCode=1}
