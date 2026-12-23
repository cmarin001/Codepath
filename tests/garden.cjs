// The moonlit garden: its rules, its maps, its models and its film.
const assert=require('node:assert/strict'),fs=require('node:fs'),{pathToFileURL}=require('node:url')
const dir=[__dirname+'/../dist/',__dirname+'/../public/'].find(d=>fs.existsSync(d+'quest-lang.js')),load=f=>import(pathToFileURL(dir+f).href)
;(async()=>{
 const {api,parse,print,languages}=await load('quest-lang.js'),before=Object.keys(api).join(),G=await load('garden-levels.js'),C=await load('quest-check.js')
 G.enter();const all=G.levels(),[follow,trail,quiet]=all
 assert.equal(all.length,3)
 for(const l of all){
  assert.equal(l.places.length,4);assert.equal(new Set(l.places.map(p=>p.rows.join())).size,4,l.id+' has four different maps')
  assert(C.trial(l,l.ref).ok,l.id);assert(G.proofOf(l),l.id+' can be solved, and not by a memorized route')
  // The same program in every language of the site.
  for(const lang of Object.keys(languages))assert(C.trial(l,parse(print(l.ref,lang).text,lang),lang).ok,l.id+' '+lang)
  assert.deepEqual(G.garden(l,77),G.garden(l,77));let kinds=new Set()
  for(let n=1000;n<1100;n++){const p=G.garden(l,n);kinds.add(p.rows.join());assert(C.trial({...l,places:[p]},l.ref).ok,l.id+' seed '+n)}
  assert(kinds.size>15,l.id+' only makes '+kinds.size+' gardens')
  const more=G.another(l,5);assert.equal(more.places.length,5);assert.equal(l.places.length,4);assert(C.trial(more,l.ref).ok)
 }
 // The mouse reacts to the program, not to a script.
 const end=(l,code)=>{const r=C.record(l.places[0],parse(code,'kotlin'));return {why:r.problem?.why,s:r.world.state}}
 const a=C.record(follow.places[0],follow.ref),moves=new Set(a.events.map(v=>v.world.state.mouse&&[v.world.state.mouse.x,v.world.state.mouse.y]+'').filter(Boolean));assert(moves.size>2,'the mouse runs ahead')
 assert.equal(C.record(follow.places[0],parse('cat.turnLeft()','kotlin')).world.state.mouse.x,follow.places[0].mouse.x,'and waits while nobody comes near')
 const toy='while (!cat.isToyAhead()) {\n cat.moveForward()\n}\ncat.play()\n',until=body=>toy+'while (!cat.isMouseNear()) {\n'+body+'\n}\ncat.greet()'
 assert.equal(end(quiet,until('cat.moveForward()')).why,'loud');assert.equal(end(quiet,until('cat.sneak()')).why,'seen')
 assert.equal(end(quiet,'cat.play()').why,'notoy');assert.equal(end(quiet,'cat.greet()').why,'nomouse')
 assert(!C.trial(trail,parse('cat.turnLeft()','kotlin')).ok)
 // He never waits in a puddle, where nobody can stand.
 for(const p of trail.places)for(const v of C.record(p,trail.ref).events){const m=v.world.state.mouse;if(m)assert.notEqual(p.rows[m.y][m.x],'~')}
 G.exit();assert.equal(Object.keys(api).join(),before,'the words of the garden leave with it')
 // The stage asks for these pieces and movements by name.
 const glb=f=>{const b=fs.readFileSync(dir+f);assert.equal(b.toString('latin1',0,4),'glTF');return JSON.parse(b.subarray(20,20+b.readUInt32LE(12)))}
 const kit=glb('garden-kit.glb'),names=kit.nodes.map(n=>n.name);for(const n of ['hedgeA','hedgeB','pathA','pathB','grassA','grassB','daisy','bell','mushroom','lantern','food','water','yarn','puddle','burrow','tree','arch','cottage'])assert(names.includes(n),'piece '+n)
 const clips=f=>glb(f).animations.map(x=>x.name);for(const n of ['idle','scurry','alert','nibble','startle','bow'])assert(clips('pet-mouse.glb').includes(n),'mouse '+n)
 for(const who of ['mango','limon'])for(const n of ['walk','run','sneak','jump','eat','drink','greet','bat','sit','win','sad','pounce','climb','wake','groom','stretch','sleep','beg'])assert(clips('pet-'+who+'.glb').includes(n),who+' '+n)
 // The film is a real one, it can start before it is whole, and its words cover it in both languages.
 const {film,captions}=await load('garden-film.js'),mp4=fs.readFileSync(dir+film.src);assert.equal(mp4.toString('latin1',4,8),'ftyp');assert(mp4.indexOf('moov')<mp4.indexOf('mdat'));assert(mp4.length<6e6)
 const at=mp4.indexOf('mvhd');assert(Math.abs(mp4.readUInt32BE(at+20)/mp4.readUInt32BE(at+16)-film.seconds)<.3,'length of the film');assert(film.seconds>20)
 assert.equal(captions.length,7);captions.forEach((c,i)=>{assert(c.en&&c.es&&c.en!==c.es&&c.from<c.to&&c.to<=film.seconds&&(!i||c.from>=captions[i-1].to));assert(!/\{/.test(c.en+c.es))})
 console.log('The garden passed: rules, 300 new maps, models and film.')
})().catch(e=>{console.error(e);process.exitCode=1})
