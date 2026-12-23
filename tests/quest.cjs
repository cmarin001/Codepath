// Checks every level of the adventure and the way programs run.
const assert=require('node:assert/strict'),fs=require('node:fs'),{pathToFileURL}=require('node:url')
const dir=[__dirname+'/../dist/',__dirname+'/../public/'].find(d=>fs.existsSync(d+'quest-lang.js')),load=f=>import(pathToFileURL(dir+f).href)
;(async()=>{
const L=await load('quest-lang.js'),W=await load('quest-world.js'),C=await load('quest-check.js'),Q=await load('quest-levels.js'),X=await load('quest-text.js')
const all=Array.from({length:Q.playable},(_,i)=>Q.levelsOf(i+1)).flat()
const calls=path=>path.map(name=>({k:'call',name})),langs=Object.keys(L.languages)
// ---- the languages
const run=(code,lang,place={rows:['#####','#...#','#####'],x:1,y:1,d:1})=>{const r=C.record(place,L.parse(code,lang),lang);return {...r,said:r.events.filter(e=>e.k==='print').map(e=>e.text).join()}}
const bad=(code,lang,line,word)=>{try{L.parse(code,lang)}catch(e){assert.equal(e.line,line,code+' → '+e.message);assert(e.text.includes('|')&&(!word||e.text.includes(word)),code+' → '+e.text);return}assert.fail('accepted '+code)}
assert.equal(run('var sum = 0\nfor (i in 1..4) {\n  if (i % 2 == 0) continue\n  sum += i\n}\nprintln("sum $sum")','kotlin').said,'sum 4')
assert.equal(run('int n = 7;\nwhile (true) { n--; if (n < 3) break; }\nSystem.out.println(n + 1 * 2);','java').said,'4')
assert.equal(run('let mut n = 1;\nfor i in 1..=3 { n = n * i; }\nprintln!("{} {n}", n / 4);','rust').said,'1 6')
assert.equal(run('fun main() {\n  println(!false && 1 + 1 == 2 || false)\n}','kotlin').said,'true')
assert.equal(run('println(2147483647 + 1)','kotlin').said,'-2147483648');assert.equal(run('println!("{}", 2147483647 + 1);','rust').problem.why,'math')
assert.equal(run('println(1 / 0)','kotlin').problem.why,'math')
bad('cat.moveforward()','kotlin',1,'moveForward');bad('cat.moveForward();','rust',1,'move_forward');bad('cat.moveForward()\ncat.jump();','java',1,'semicolon');bad('moveForward()','kotlin',1,'cat.moveForward')
bad('if (cat.jump()) { }','kotlin',1,'nothing');bad('while (3) { }','java',1,'true or false');bad('val x = 1\nx = 2','kotlin',2,'var');bad('let x = 1;\nx += 1;','rust',2,'mut');bad('println(y)','kotlin',1,'exist')
bad('if (cat.isPathClear()) {\n cat.jump()','kotlin',1,'closed');bad('cat.isPathClear()','kotlin',1,'question');bad('cat.moveForward(3)','kotlin',1,'loop');bad('fetch("x")','java',1);bad('cat.constructor()','kotlin',1);bad('int x = true;','java',1);bad('cat.jump() cat.jump()','kotlin',1,'one instruction')
assert.equal(run('while (true) { }','java').problem.why,'loop');assert.equal(run('while (true) {\n cat.turnLeft()\n}','kotlin').problem.why,'loop')
for(const junk of ['','{','}}','((((','cat.','"','for (','let','if','@','cat.jump(','val x: = 3','\\','while(','fn main() {','😀']) for(const l of langs){try{L.parse(junk,l)}catch(e){assert(e.text?.includes('|'),`${l} ${junk}: ${e.stack}`)}}
assert.throws(()=>L.parse('('.repeat(3000),'kotlin'));assert.throws(()=>L.parse('if (true) {'.repeat(300),'kotlin'),e=>!!e.text)
// ---- the levels
// Saved progress points at level numbers. If this changes on purpose, raise the version and run scripts/quest-report.mjs.
assert.equal(require('node:crypto').createHash('sha256').update(JSON.stringify(Array.from({length:Q.playable},(_,i)=>Q.levelsOf(i+1)))).digest('hex').slice(0,16),'a2cc2526ee4adc8d')
assert.equal(all.length,Q.playable*100);assert.equal(new Set(all.map(l=>l.id)).size,all.length);assert.equal(new Set(all.map(l=>l.world+l.shape)).size,all.length)
const text=(s,at)=>{const p=X.both(s);assert(p.length===2&&p.every(x=>x.trim()),at+': '+s)}
let places=0
for(const l of all){
 const at=l.id+' ',good=C.trial(l,l.ref),moves=l.allow.filter(a=>L.api[a][0]==='do');places+=l.places.length
 assert(good.ok,at+'reference');assert.equal(good.actions,l.par.actions);assert(Object.values(C.stars(l,good)).every(Boolean),at+'three stars are possible')
 for(const p of l.places)assert(W.solve(p,moves),at+'has a place without solution')
 // The same program, written in each language and read again, must do the same.
 for(const g of langs){const t=L.print(l.ref,g);const again=L.parse(t.text,g),r=C.trial(l,again,g);assert(r.ok&&r.actions===good.actions&&r.blocks===good.blocks,at+g);assert.equal(t.text.split('\n').length,t.at.length)
  assert.deepEqual(L.toBlocks(again),JSON.parse(JSON.stringify(l.ref)).map(function clean(s){for(const k of ['then','else','body'])if(s[k])s[k]=s[k].map(clean);return s}),at+g+' blocks')}
 assert(!C.trial(l,[]).ok,at+'empty program');assert(!C.trial(l,l.ref.slice(0,-1)).ok,at+'unfinished program')
 assert(!C.trial(l,[{k:'while',c:{k:'bool',v:true},body:calls(['turnLeft'])}]).ok,at+'endless program')
 if(l.world>1)for(const p of l.places)assert(!C.trial(l,calls(W.solve(p,moves))).ok,at+'a copied route passes')
 if(l.repair)assert(l.start&&!C.trial({...l,most:0},l.start).ok,at+'broken start');if(l.budget)assert.equal(W.solve(l.places[0],moves).length,l.budget,at+'budget')
 assert(X.families[l.family]&&l.parts.every(p=>X.parts[p]),at+'text');assert(l.concepts.length&&l.concepts.every(c=>X.concepts[c]),at+l.concepts);assert(!l.concept||X.concepts[l.concept])
 for(const p of l.places)assert(p.rows.length<=10&&p.rows[0].length<=11&&p.rows.every(r=>r.length===p.rows[0].length),at+'size')
}
for(const [id,f] of Object.entries(X.families)){f[0].forEach(t=>text(t,id));f.slice(1).forEach(t=>text(t,id))}
for(const [id,c] of Object.entries(X.concepts)){text(c[0],id);text(c[1],id);text(c[2],id);const r=C.record(Q.demo(c[3]),L.parse(c[4],'kotlin'));assert(!r.problem||r.problem.why.startsWith('left'),id+' demo '+JSON.stringify(r.problem))}
for(const x of [X.parts,X.extra,X.problems])for(const [k,v] of Object.entries(x))text(v,k)
for(const x of X.worlds){text(x.name,'world');text(x.learn,'world');for(const h of [4,5])x.say?.[h].forEach(t=>text(t,'say'))}
assert(X.proofs.every(w=>w.length===5&&w.every(q=>q.length===4)))
// ---- opening worlds, groups and review
const R=await load('quest-state.js'),yes=()=>true,s=R.blank(),win=(w,from,to)=>{for(let n=from;n<=to;n++)s.levels[R.id(w,n)]={s:1,t:1,h:0}}
assert.deepEqual(R.world(s,1,()=>false),{open:false,built:true,need:['truth','flow'],before:0});assert.deepEqual(R.world(s,1,x=>x==='truth').need,['flow']);assert(R.world(s,1,yes).open);assert(!R.world(s,2,yes).open);assert(!R.world(s,Q.playable+1,yes).built)
assert(R.open(s,all[0],yes));assert(!R.open(s,all[20],yes));win(1,1,15);assert(!R.open(s,all[20],yes));win(1,16,16);assert(R.open(s,all[20],yes));assert(!R.open(s,all[40],yes));win(1,17,40);assert(R.open(s,all[40],yes));assert(R.world(s,2,yes).open);assert(!R.open(s,all[100],()=>false))
const l0=all[100],ok={ok:true,actions:l0.par.actions,blocks:l0.par.blocks},no={ok:false,problem:{why:'wall'}},t=R.blank()
for(let i=0;i<3;i++)assert(!R.attempt(t,l0,no,C.stars(l0,no),0,1));assert(t.concepts.if.review);assert.equal(t.levels[l0.id].t,3);assert(!t.levels[l0.id].s)
assert(R.attempt(t,l0,{...ok,actions:ok.actions+2},C.stars(l0,{...ok,actions:ok.actions+2}),1,5));assert.equal(R.marks(t.levels[l0.id]),2);assert(!R.attempt(t,l0,ok,C.stars(l0,ok),0,9));assert.equal(R.marks(t.levels[l0.id]),3);assert.equal(t.levels[l0.id].d,5);assert.equal(t.concepts.if.good,1)
assert.deepEqual(R.clean(null).levels,{});assert.deepEqual(R.clean([]).levels,{})
// Conditions survive the trip through the block editor.
for(const l of all.filter(l=>l.rule))assert.deepEqual(L.condition(L.terms(l.rule)),l.rule,l.id)
console.log(all.length+' levels and '+places+' maps checked in 3 languages.')
})().catch(e=>{console.error(e);process.exit(1)})
