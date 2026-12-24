// The rules of the design system that a machine can check. The reasons are in docs/design-system.md.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{test}=require('node:test')
const site=[path.join(__dirname,'../dist'),path.join(__dirname,'../public')].find(d=>fs.existsSync(path.join(d,'tokens.css')))
const read=f=>fs.readFileSync(path.join(site,f),'utf8'),bare=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/url\((?:"[^"]*"|[^)]*)\)/g,'')
const tokens=bare(read('tokens.css')),sheets=fs.readdirSync(site).filter(f=>f.endsWith('.css')&&f!=='tokens.css'&&f!=='dashboard.css')

// Raw colours outside tokens.css. Each number is artwork that keeps its own paint in every theme. It may only go down.
const art={
 'realm.css':[110,'the companions, their clothes, the piano and the story pictures'],
 'quest.css':[83,'the painted tiles, the world badges and the film of the coding adventure'],
 'tutor.css':[34,'the companion films and their letterbox'],
 'detective.css':[29,'the drawn crime scenes, the cork board and its paper notes'],
 'era.css':[6,'the text over the world paintings'],
 'rift.css':[5,'the lamp that shows if the machine is on'],
 'driver.css':[2,'the sheet of the tour library'],
 'ide.css':[1,'the shadow under a portrait']}
test('colours come from the tokens',()=>{
 for(const f of sheets){const found=bare(read(f)).match(/#[0-9a-f]{3,8}\b|rgba?\([^v)]*\)/gi)||[],[most]=art[f]||[0]
  assert(found.length<=most,f+' has '+found.length+' raw colours and may have '+most+'. Use a semantic token from tokens.css. New ones: '+found.slice(-3).join(' '))}
})
test('every token that is used exists',()=>{
 const all=sheets.map(f=>bare(read(f))).join('\n'),scripts=fs.readdirSync(site).filter(f=>f.endsWith('.js')&&!/engine|worker|pglite|range-|driver/.test(f)).map(read).join('\n')
 const made=new Set([...(tokens+all+scripts).matchAll(/(--[a-z][\w-]*)\s*['"]?\s*[:,]/g)].map(m=>m[1])),unknown=new Set
 for(const [,name] of all.matchAll(/var\((--[a-z][\w-]*)\s*\)/g))if(!made.has(name))unknown.add(name)
 assert.deepEqual([...unknown],[])
})
test('primitives stay inside tokens.css',()=>{for(const f of sheets)assert(!/var\(--(parchment|forest|midnight|gold)-\d/.test(read(f)),f+' uses a primitive colour. Use a semantic token')})

// Contrast of the pairs that the rules allow, in every realm, by day and by night.
const values=realm=>{const map={};for(const [,sel,body] of tokens.matchAll(/([^{}]+)\{([^{}]*)\}/g)){if(sel.trim()===':root'||realm&&sel.includes('data-realm='+realm))for(const [,k,v] of body.matchAll(/(--[\w-]+):([^;]+)/g))map[k]=v.trim()}return map}
const colour=(map,name,night)=>{let v=map[name];for(let i=0;i<6;i++){const d=/^light-dark\(((?:[^(),]|\([^)]*\))+),((?:[^(),]|\([^)]*\))+)\)$/.exec(v);if(d)v=d[night?2:1].trim();const r=/^var\((--[\w-]+)\)$/.exec(v);if(r)v=map[r[1]];if(/^#/.test(v))return v}throw Error(name+' did not resolve: '+v)}
const light=h=>{const n=h.length===4?[...h.slice(1)].map(c=>c+c):h.slice(1).match(/../g),[r,g,b]=n.slice(0,3).map(x=>parseInt(x,16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b}
const ratio=(a,b)=>{const [x,y]=[light(a),light(b)].sort((p,q)=>q-p);return (x+.05)/(y+.05)}
const S=['base','raised','selected','overlay','sunken'],text=[...S.flatMap(s=>['text-primary','text-secondary'].map(t=>[t,'surface-'+s])),...S.slice(0,4).flatMap(s=>['text-accent','text-link'].map(t=>[t,'surface-'+s])),['action-text','action-primary'],['action-text','action-hover'],
 ...['success','warning','danger','info'].flatMap(k=>[['status-'+k,'status-'+k+'-surface'],['text-primary','status-'+k+'-surface'],['status-'+k,'surface-raised'],['status-'+k,'surface-base']]),...['word','string','number','comment'].flatMap(k=>[['code-'+k,'surface-raised'],['code-'+k,'surface-sunken']])]
const edges=[...['base','raised'].flatMap(s=>[['border-default','surface-'+s],['action-primary','surface-'+s],['focus','surface-'+s]])]
test('text reaches 4.5 and edges reach 3 in every realm and theme',()=>{
 const low=[]
 for(const realm of ['','archive','era','rift'])for(const night of [false,true]){const map=values(realm),check=(list,need)=>{for(const [a,b] of list){const k=ratio(colour(map,'--color-'+a,night),colour(map,'--color-'+b,night));if(k<need)low.push((realm||'kingdom')+(night?' night ':' day ')+a+' on '+b+' '+k.toFixed(2))}};check(text,4.5);check(edges,3)
  for(const n of ['plain','data','message','safety','edge']){const t=ratio(colour(map,'--color-text-primary',night),colour(map,'--node-'+n,night)),e=ratio(colour(map,'--node-'+n+'-edge',night),colour(map,'--board-surface',night));if(t<4.5||e<3)low.push((realm||'kingdom')+(night?' night ':' day ')+'node '+n+' '+t.toFixed(1)+' '+e.toFixed(1))}}
 assert.deepEqual(low,[])
})
test('icons are asked for by a name that exists',()=>{
 const {icons}=require('node:vm').runInNewContext(read('icons.js')+';({icons})'),names=new Set
 for(const f of fs.readdirSync(site).filter(f=>f.endsWith('.js')&&!/engine|worker|pglite|driver/.test(f)))for(const [,n] of read(f).matchAll(/\bicon\('([\w-]+)'/g))names.add(f+':'+n)
 assert(names.size>20);assert.deepEqual([...names].filter(n=>!icons[n.split(':')[1]]),[])
})
test('the landscape tells what was really done',async()=>{
 const M=await import(require('node:url').pathToFileURL(path.join(site,'scenery-state.js')).href),none=M.facts(()=>null)
 assert.equal(none.kingdom.windows,0);assert.equal(none.rift.lights,0);assert(none.archive.lamps.every(l=>!l));assert(none.era.worlds.every(w=>w===0))
 // A damaged record must never break the page.
 for(const bad of [[],7,'x',{levels:null},{levels:{'w1-001':null}},{cases:3}])M.facts(()=>bad)
 const rec=(w,n)=>({levels:Object.fromEntries(Array.from({length:n},(_,i)=>['w'+w+'-'+String(i+1).padStart(3,'0'),{s:1}]))})
 const f=M.facts(k=>k==='codepath-era-v1'?rec(2,50):k==='codepath-rift-v1'?rec(1,18):k==='codepath-detective-v1'?{cases:{bread:{closed:true},bells:{closed:false}}}:null)
 assert.equal(f.era.worlds[1],.5);assert.equal(f.rift.lights,18);assert.equal(f.rift.repairs,2);assert.equal(f.archive.books,1);assert.deepEqual([...f.archive.lamps],[true,false,true,true])
 for(const realm of ['kingdom','archive','era','rift'])for(const es of [false,true])assert(M.caption(realm,f,es).length>8)
 assert.notEqual(M.caption('rift',f,true),M.caption('rift',f,false))
})
