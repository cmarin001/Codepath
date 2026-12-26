const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const { once } = require('node:events')
const {generateKeyPairSync,sign}=require('node:crypto')
const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048})
const origin='https://learn.example.org'
const env={GOOGLE_CLIENT_ID:'123-test.apps.googleusercontent.com',APP_ORIGIN:origin,CODEPATH_DB:':memory:',ALLOWED_EMAILS:'one@example.org,two@example.org'}
const create=require('../server.cjs')
assert.throws(()=>create({env:{}}),/GOOGLE_CLIENT_ID/)
assert.throws(()=>create({env:{...env,APP_ORIGIN:'http://example.org'}}),/APP_ORIGIN/)
const server=create({env,getKey:k=>k==='test'?publicKey:null})
const enc=value=>Buffer.from(JSON.stringify(value)).toString('base64url')
async function check() {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  try {
    const base='http://127.0.0.1:'+server.address().port
    let cookie=''
    const get=(route,method='GET')=>fetch(base+route,{method,headers:{cookie}})
    const account=async()=> (await get('/auth/account')).text()
    const logout=()=>fetch(base+'/auth/logout',{method:'POST',redirect:'manual',headers:{cookie,origin}})
    assert.equal((await get('/app.js')).status,200)
    assert.equal((await get('/auth/account')).status,401)
    async function attempt(fields={},source=origin,badSignature=false){
      const page=await get('/login')
      const html=await page.text()
      assert.match(page.headers.get('content-security-policy'),/connect-src 'self'/,'the page may send the credential to its own server')
      assert.match(html,/accounts.google.com\/gsi\/client/)
      assert(!html.includes('app.js'))
      const challenge=page.headers.getSetCookie()[0].split(';')[0]
      const nonce=challenge.split('=')[1]
      assert(html.includes(nonce))
      const now=Math.floor(Date.now()/1000)
      const payload={iss:'https://accounts.google.com',aud:env.GOOGLE_CLIENT_ID,sub:'1',email:'one@example.org',email_verified:true,nonce,iat:now,exp:now+3600,...fields}
      const data=enc({alg:'RS256',kid:'test'})+'.'+enc(payload)
      const credential=data+'.'+sign('RSA-SHA256',Buffer.from(data+(badSignature?'x':'')),privateKey).toString('base64url')
      const send=()=>fetch(base+'/auth/google',{method:'POST',headers:{cookie:challenge,origin:source,'Content-Type':'application/json'},body:JSON.stringify({credential})})
      const result=await send()
      if(result.ok){
        const value=result.headers.getSetCookie()[0]
        assert.match(value,/^__Host-cp_session=.*HttpOnly.*SameSite=Lax.*Secure/)
        cookie=value.split(';')[0]
        assert.equal((await send()).status,401)
      }
      return result.status
    }
    for(const bad of [{iss:'other'},{aud:'other'},{azp:'other'},{nonce:'other'},{exp:0},{email_verified:false},{sub:''}])assert.equal(await attempt(bad),401)
    assert.equal(await attempt({},origin,true),401)
    assert.equal(await attempt({},'https://elsewhere.example'),403)
    assert.equal(await attempt({email:'blocked@example.org'}),403)
    assert.equal(await attempt(),204)
    const first=await account()
    const profile=(body,headers={})=>fetch(base+'/auth/profile',{method:body?'PUT':'GET',headers:{cookie,origin,'content-type':'application/json','x-learner':first,...headers},body:body&&JSON.stringify(body)})
    const me=async()=>(await profile()).json()
    assert.equal((await me()).name,'one');assert.equal((await me()).avatar,'google')
    for(const bad of [{name:'',avatar:'nova'},{name:'\u202e \n',avatar:'nova'},{name:'x'.repeat(41),avatar:'nova'},{name:'Ana',avatar:'../x'},{name:5,avatar:'nova'},null].filter(Boolean))assert.equal((await profile(bad)).status,400)
    assert.equal((await profile({name:'x'.repeat(3000),avatar:'nova'})).status,413)
    for(const wrong of [{origin:'https://wrong.example'},{'x-learner':'other'},{'content-type':'text/plain'}])assert.equal((await profile({name:'Ana',avatar:'nova'},wrong)).status,403)
    assert.equal((await profile({name:'  Ana\n  Ruiz ',avatar:'nova'})).status,200)
    cookie=''
    assert.equal(await attempt({name:'Google Name',picture:'https://lh3.googleusercontent.com/a/x=s96-c'}),204)
    assert.deepEqual((({name,avatar,picture})=>({name,avatar,picture}))(await me()),{name:'Ana Ruiz',avatar:'nova',picture:'https://lh3.googleusercontent.com/a/x=s96-c'},'a new visit keeps the chosen name and picture')
    cookie=''
    assert.equal(await attempt({picture:'https://evil.example/a.png'}),204);assert.equal((await me()).picture,'','only photos of Google')
    assert.equal(first.length,43)
    const progress=async()=> (await get('/auth/progress')).json()
    const put=(id,revision,values,source=origin)=>fetch(base+'/auth/progress',{method:'PUT',headers:{cookie,origin:source,'content-type':'application/json','x-learner':id},body:JSON.stringify({revision,values})})
    const saved={'codepath-era-v1':'{"v":1,"levels":{"w1-001":{"s":7,"t":1,"h":0}},"guess":{"good":1,"all":1},"album":[]}','codepath-quest-v1':'{"levels":{"w1-001":{"s":7,"t":1,"h":0}}}','codepath-detective-v1':'{"cases":{"bread":{"clues":["oven"],"sql":[]}}}','codepath-journey-v1':'{"proven":{"think":{"t":1}}}','codepath-saga-v1':'{"coins":50}', 'codepath-ranked-v1':'{"hero":4}', 'codepath-draft-course-0-0':'{"code":"println(8)"}'}
    assert.equal((await progress()).beginner,false)
    assert.equal((await put(first,0,saved,'https://wrong.example')).status,403)
    assert.equal((await put(first,0,{bad:'thing'})).status,400)
    assert.equal((await put(first,0,saved)).status,200)
    assert.equal((await put(first,0,{})).status,409)
    assert.deepEqual((await progress()).values,saved)
    assert.equal((await logout()).status,303)
    assert.equal((await get('/app.js')).status,200)
    assert.equal((await get('/auth/progress')).status,401)
    assert.equal((await get('/auth/profile')).status,401)
    assert.equal(await attempt({sub:'2',email:'two@example.org'}),204)
    assert.notEqual(await account(),first)
    assert.equal((await progress()).beginner,true)
    assert.equal((await me()).name,'two')
    assert.deepEqual((await progress()).values,{})
    assert.equal((await put(first,1,saved)).status,403)
    assert.equal((await put(await account(),0,{'codepath-history-v1':'{}'})).status,200)
    const clock=Date.now
    try{
      Date.now=()=>clock()+9*3600000
      assert.equal((await get('/auth/account')).status,401)
    }finally{Date.now=clock;cookie=''}
    assert.equal(await attempt(),204)
    assert.equal(await account(),first)
    assert.deepEqual((await progress()).values,saved)
    assert.equal((await put(first,1,saved)).status,200)
    assert.equal((await progress()).revision,2)
    console.log('Registration, returning users, account isolation, origin, claims, signature, replay, allowlist, expiry and logout passed.')
    const page = await get('/')
    assert.equal(page.status, 200)
    const html = await page.text()
    const files = [...html.matchAll(/(?:src|href)=["']?([^"' >]+)/g)].map(m => m[1])
    assert.equal(await (await get('/learn.html?v=1')).text(),html)
    assert.match(html,/name="learner"/)
    assert.equal((await get('/favicon.svg')).headers.get('content-type'),'image/svg+xml; charset=utf-8')
    const lazy=[...require('node:fs').readdirSync(require('node:path').join(__dirname,'../dist')).filter(f=>/^see-p-\w+\.js$/.test(f)),'see-kit.js','catalog.html','font-licenses.html','catalog.js','see.js','see.css','see-core.js','see-draw.js','see-memory.js','see-growth.js','see-sort.js','see-tree.js','see-path.js','see-join.js','see-once.js','see-cert.js','font-display.woff2','font-signal.woff2','font-text-400.woff2','font-text-600.woff2','font-text-700.woff2','font-code.woff2','scenery.js','scenery-art.js','scenery-state.js','era-board.js','era-check.js','era-design.js','era-lab.js','era-levels.js','era-method.js','era-parts.js','era-sim.js','era-real.js','era-state.js','era-talk.js','era-w1.js','era-w2.js','era-w3.js','era-w4.js','era-w5.js','era-w6.js','era-w7.js','era-w8.js','era-w9.js','era-cross.js','era-deal.js','era-drill.js','era-seal.js','era-w12.js','era-yard.js','era-w13.js','era-city.js','era-w14.js','era-globe.js','era-w15.js','era-w16.js','era-w11.js','era-w10.js','era.css','era.js','rift.js','rift.css','rift-state.js','rift-talk.js','rift-tools.js','rift-method.js','rift-road.js','rift-lab.js','rift-board.js','rift-storm.webp','rift-city.webp','rift-command.webp','rift-watch.webp','rift-mind.webp','rift-vault.webp','rift-check.js','rift-w1.js','rift-w1b.js','rift-w2.js','rift-w2b.js','rift-w2c.js','rift-w3.js','rift-worlds.js','range.js','range-term.js','range-vm.js','range-worker.js','range-cpu.bin',...fs.readdirSync(path.join(__dirname,'../dist')).filter(n=>/^range-state-\d+\.bin$/.test(n)),...Array.from({length:14},(_,i)=>['boss','minion','place','tiles'].map(k=>'world-'+(i+1)+'-'+k+'.webp')).flat(),'pet-ember-moves.webp','pet-moss-moves.webp','pet-vesper-moves.webp','pet-nova-moves.webp','pet-mango-moves.webp','pet-limon-moves.webp','pdf-engine.js','pdf-worker.js','three-engine.js','painting.js','guides-data.js','tutor-answers.js','tutor-tales.js',...['ember','moss','vesper','nova','mango','limon'].flatMap(w=>[1,2].map(k=>'tale-'+w+'-'+k+'.webp')),'quest.js','quest-state.js','quest-levels.js','quest-later.js','quest-draw.js','quest-text.js','quest-words.js','quest-words10.js','quest-words12.js','quest-words14.js','quest-keys.js','quest-plan.js','quest-team.js','quest-trial.js','quest-data.js','quest-algo.js','quest-patterns.js','quest-types.js','quest-lang.js','quest-world.js','quest-check.js','quest-board.js','quest-blocks.js','quest-foes.js','garden-levels.js','garden-film.js','garden3d.js','garden-kit.glb','garden-intro.webp','garden-intro.mp4','pet-mouse.glb','detective.js','detective-cases.js','detective-levels.js','detective-repairs.js','detective-scenes.js','detective-db.js','detective-oracle.js','pglite.js','pglite-engine.bin','pglite-init.bin','pglite-files.bin','pal3d.js',...['ember','moss','vesper','nova','mango','limon'].flatMap(w=>['pet-'+w+'.glb','pet-'+w+'.webp','pet-'+w+'-sad.webp'])]
    for(const name of lazy){
      const res=await get('/'+name)
      assert.equal(res.status,200)
      // The server writes the signed-in account into the head of a page.
      const got=Buffer.from(await res.arrayBuffer()),sent=name.endsWith('.html')?Buffer.from(got.toString().replace(/<meta name="learner"[^>]*>/,'')):got
      assert(sent.equals(fs.readFileSync(path.join(__dirname,'../dist',name))),name)
      if(name.endsWith('.webp'))assert.equal(res.headers.get('content-type'),'image/webp')
      if(name.endsWith('.glb'))assert.equal(res.headers.get('content-type'),'model/gltf-binary')
    }
    assert.deepEqual([...files,...lazy,'index.html','learn.html','favicon.svg'].sort(), fs.readdirSync(path.join(__dirname, '../dist')).sort())
    let code = ''
    for (const file of files) {
      const res = await get('/' + file + '?v=1')
      assert.equal(res.status, 200)
      const body = await res.text()
      assert.equal(body, fs.readFileSync(path.join(__dirname, '../dist', file), 'utf8'))
      if (file.endsWith('.js')) code += body + '\n;\n'
    }
    new vm.Script(code)
    assert.equal(await (await get('/healthz')).text(), 'ok\n')
    assert.equal((await get('/index.html','HEAD')).status, 200)
    assert.equal((await get('/','POST')).status, 405)
    for (const route of ['/server.cjs','/.git/config','/tests/server.cjs','/README.md','/missing']) {
      assert.equal((await get(route)).status, 404)
    }
    console.log('HTTP checks passed for the homepage, '+files.length+' assets, health and access boundaries.')
  } finally { server.close() }
}
check().catch(err => { console.error(err); process.exitCode = 1 })
