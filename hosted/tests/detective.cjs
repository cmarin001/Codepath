// Plays every case of the SQL investigation on the real database engine.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const dir=[__dirname+'/../dist/',__dirname+'/../public/'].find(d=>fs.existsSync(d+'detective-db.js')),load=f=>import(pathToFileURL(path.join(dir,f)).href)
;(async()=>{
const [{cases},{start,compare},{translate},{PGlite}]=await Promise.all(['detective-cases.js','detective-db.js','detective-oracle.js','pglite.js'].map(load))
const both=(s,at)=>{const p=s.split('|');assert(p.length===2&&p.every(x=>x.trim()),at+': '+s)}
const text=(s,at)=>/^[A-ZÁ-Ú][\wáéíóúñ]*(?: [A-Z]\w+)?$/.test(s)||both(s,at)
assert.equal(new Set(cases.map(c=>c.id)).size,cases.length)
for(const c of cases){
 for(const k of ['title','where','learn','gain'])both(c[k],c.id+'.'+k)
 for(const [who,line] of [...c.intro,...c.finale]){both(line,c.id);if(who&&who!=='pet')text(who,c.id)}
 assert.equal(c.clues.length,3);for(const x of c.clues){both(x[1],c.id);both(x[2],c.id)}
 both(c.accuse.ask,c.id);assert.equal(c.accuse.options.filter(o=>!o[1]).length,1,c.id+' has one true answer')
 for(const [name,why] of c.accuse.options){text(name,c.id);if(why)both(why,c.id)}
 for(const s of c.steps){both(s.ask,c.id);both(s.found,c.id);assert.equal(s.hints.length,2,c.id)}
}
assert.equal(compare([[1,'a']],[['a','1.0','extra']]),'');assert.equal(compare([[1],[2]],[[2],[1]]),'');assert.equal(compare([[1],[2]],[[2],[1]],true),'order');assert.equal(compare([[1]],[[1],[2]]),'more');assert.equal(compare([[1,1]],[[1,2]]),'values')
// ---- the engine
// Node loads this bundle happily with imports that no browser can resolve.
assert(!/\bimport ?(?:"|(?:\w+|\* ?as \w+|\{[^}]*\}) ?from ?")(?!\.)/.test(fs.readFileSync(dir+'pglite.js','utf8')),'pglite.js has an import a browser cannot load')
const {scene,spots}=await import(pathToFileURL(dir+'detective-scenes.js'))
for(const c of cases){assert(scene(c.scene),c.id+' has a scene');for(const x of c.clues)assert(spots[x[0]],x[0]+' has a place')}
const db=await start(PGlite,async f=>new Response(fs.readFileSync(dir+f)))
let steps=0
for(const c of cases){
 await db.open(c)
 for(const s of c.steps){
  const sql=s.answer||s.show,at=c.id+': '+s.ask.slice(0,50);steps++
  if(s.starter){const r=await db.run(s.starter);assert(await db.check(s,s.starter,r.notices||[]),at+' is solved by its starter');await db.open(c);for(const p of c.steps.slice(0,c.steps.indexOf(s)))await db.run(p.answer||p.show)}
  else if(s.probe)assert(await db.check(s,'select 1',[]),at+' is solved by nothing')
  const r=await db.run(sql);assert(!r.error,at+' '+r.error)
  assert.equal(await db.check(s,sql,r.notices),'',at)
  if(s.answer){
   // Copying what the screen shows must not count.
   const t=r.tables.at(-1),quote=v=>v===null?'null':"'"+String(v).replaceAll("'","''")+"'"
   const fake=t.rows.map(row=>'select '+row.map(quote).join(', ')+(c.dialect==='oracle'?' from dual':'')).join(' union all ')
   if(!s.ordered)assert.equal(await db.check(s,fake),'luck',at+' accepts a constant')
   assert.equal(await db.check(s,'delete from x'),'select')
  }
 }
}
// ---- a learner may break things: nothing leaks into the next query
await db.open(cases[0])
assert.match((await db.run('selec name from staff')).error,/syntax/)
assert.equal((await db.run('begin; delete from notes; select * from missing')).error.includes('missing'),true)
assert.equal((await db.run('select count(*) from notes')).tables[0].rows[0][0],6)
assert.equal((await db.run('begin; delete from staff')).changed,6)
assert.equal((await db.run('select count(*) from staff')).tables[0].rows[0][0],0)
await db.open(cases[0]);assert.equal((await db.run('select count(*) from staff')).tables[0].rows[0][0],6)
assert.deepEqual((await db.tables()).map(r=>r[0]),['door_log','notes','staff'])
// ---- Oracle syntax
await db.open(cases[6])
const say=async sql=>{const r=await db.run(sql);assert(!r.error,sql+'\n'+r.error+'\n'+translate(sql).join('\n'));return r}
assert.deepEqual((await say("declare\n n number := 2; -- it's a comment\nbegin\n if n > 1 then dbms_output.put_line('big; / '||n); elsif n = 1 then null; end if;\n for i in 1..2 loop dbms_output.put_line(i); end loop;\nend;\n/\nselect nvl(null, 'x') from dual;")).notices,['big; / 2','1','2'])
await say("create or replace package tools as\n function twice(p in number) return number;\n procedure note(p varchar2);\nend;\n/\ncreate or replace package body tools as\n function twice(p in number) return number is begin if p is null then return 0; end if; return case when p > 0 then p * 2 else 0 end; end twice;\n procedure note(p varchar2) is begin insert into history values (twice(4), p); end;\nend tools;\n/\nbegin tools.note('it''s'); end;\n/")
assert.deepEqual((await say("select file_id, what from history")).tables[0].rows.map(r=>r.map(String)),[['8',"it's"]])
await say("create or replace trigger t1 before insert or update on files for each row when (new.id > 100)\ndeclare n number;\nbegin\n select count(*) into n from files;\n if inserting then :new.name := upper(:new.name); end if;\nend;\n/\ninsert into files values (101, 'low', 'open');")
assert.equal((await say('select name from files where id = 101')).tables[0].rows[0][0],'LOW')
assert.match((await db.run('drop package public')).error,/oracle:package/)
console.log(cases.length+' cases and '+steps+' steps solved on the real engine.')
process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})
