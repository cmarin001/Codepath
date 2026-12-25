const {DatabaseSync}=require('node:sqlite')
const {randomBytes,createHash,verify,createPublicKey}=require('node:crypto')
const random=()=>randomBytes(32).toString('base64url')
const hash=s=>createHash('sha256').update(s).digest('hex')
const decode=s=>JSON.parse(Buffer.from(s,'base64url').toString())
const lifetime=8*3600
const avatars=['google','mango','limon','nova','ember','moss','vesper']
// A name is shown as text. Control characters and marks that reverse the writing direction are dropped.
const clean=s=>typeof s==='string'?s.normalize('NFC').replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu,' ').replace(/\s+/g,' ').trim():''
const photo=s=>typeof s==='string'&&s.length<500&&/^https:\/\/[a-z0-9-]+\.googleusercontent\.com\/[^\s"'<>]*$/.test(s)?s:''

function googleKeys(){
  let keys=[],expires=0,pending
  async function refresh(){
    const res=await fetch('https://www.googleapis.com/oauth2/v3/certs',{signal:AbortSignal.timeout(5000),redirect:'error'})
    if(!res.ok) throw Error('Google keys unavailable')
    const ttl=Number(/max-age=(\d+)/.exec(res.headers.get('cache-control'))?.[1]??300)
    keys=(await res.json()).keys
    expires=Date.now()+1000*Math.min(ttl,3600)
  }
  return async kid=>{
    if(Date.now()>=expires) await (pending??=refresh().finally(()=>{pending=null}))
    const jwk=keys.find(k=>k.kid===kid&&k.alg==='RS256'&&k.kty==='RSA'&&k.use==='sig')
    if(jwk) return createPublicKey({key:jwk,format:'jwk'})
  }
}

module.exports=function auth({env=process.env,getKey=googleKeys()}={}){
  const client=env.GOOGLE_CLIENT_ID,origin=env.APP_ORIGIN
  if(!/^\d+-[a-zA-Z0-9_-]+\.apps\.googleusercontent\.com$/.test(client||'')) throw Error('Configure GOOGLE_CLIENT_ID before starting Codepath')
  const url=new URL(origin)
  if(url.origin!==origin || !(url.protocol==='https:' || (url.protocol==='http:'&&['localhost','127.0.0.1'].includes(url.hostname)))) throw Error('Set APP_ORIGIN to the exact HTTPS origin or local development URL')
  const secure=url.protocol==='https:',prefix=secure?'__Host-cp_':'cp_'
  const allowed=new Set((env.ALLOWED_EMAILS||'').toLowerCase().split(',').map(s=>s.trim()).filter(Boolean))
  const permits=email=>!allowed.size||allowed.has(email)
  const db=new DatabaseSync(env.CODEPATH_DB||'codepath.sqlite')
  db.exec(`
    CREATE TABLE IF NOT EXISTS learners(sub TEXT PRIMARY KEY, account TEXT UNIQUE NOT NULL, email TEXT NOT NULL, joined INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,sub TEXT NOT NULL REFERENCES learners(sub),expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS progress(account TEXT PRIMARY KEY,revision INTEGER NOT NULL,payload TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS profiles(account TEXT PRIMARY KEY REFERENCES learners(account),name TEXT NOT NULL,avatar TEXT NOT NULL,picture TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS challenges(id TEXT PRIMARY KEY,expires INTEGER NOT NULL);
  `)
  function cookie(name,value,age){
    return prefix+name+'='+value+'; Path=/; HttpOnly; SameSite=Lax; Max-Age='+age+(secure?'; Secure':'')
  }
  function read(req,name){
    const part=(req.headers.cookie||'').split(';').map(v=>v.trim()).find(v=>v.startsWith(prefix+name+'='))
    return part?.split('=')[1]||''
  }
  const session=req=>hash(read(req,'session'))
  function user(req){
    const row=db.prepare('SELECT account,email FROM sessions JOIN learners USING(sub) WHERE id=? AND expires>?').get(session(req),Date.now())
    if(row&&permits(row.email))return row
  }
  function begin(res){
    const nonce=random(),now=Date.now()
    db.prepare('DELETE FROM challenges WHERE expires<=?').run(now)
    db.prepare('DELETE FROM sessions WHERE expires<=?').run(now)
    db.prepare('INSERT INTO challenges VALUES (?,?)').run(hash(nonce),now+300000)
    res.setHeader('Set-Cookie',cookie('nonce',nonce,300))
    return {client,nonce}
  }
  async function post(req,res){
    const reject=status=>res.writeHead(status).end()
    if(req.headers.origin!==origin)return reject(403)
    if(req.url==='/auth/logout'){
      db.prepare('DELETE FROM sessions WHERE id=?').run(session(req))
      return res.writeHead(303,{'Set-Cookie':cookie('session','',0),Location:'/'}).end()
    }
    if(req.headers['content-type']!=='application/json')return reject(415)
    const nonce=read(req,'nonce')
    if(!nonce||!db.prepare('DELETE FROM challenges WHERE id=? AND expires>?').run(hash(nonce),Date.now()).changes)return reject(401)
    let body='',p
    try{
      req.setEncoding('utf8')
      for await(const chunk of req){body+=chunk;if(body.length>16384)return reject(413)}
      const jwt=JSON.parse(body).credential
      if(typeof jwt!=='string'||!/^[-\w]+\.[-\w]+\.[-\w]+$/.test(jwt))return reject(401)
      const [a,b,c]=jwt.split('.'),header=decode(a)
      if(header.alg!=='RS256'||typeof header.kid!=='string')return reject(401)
      const key=await getKey(header.kid)
      if(!key||!verify('RSA-SHA256',Buffer.from(a+'.'+b),key,Buffer.from(c,'base64url')))return reject(401)
      p=decode(b)
      const now=Date.now()/1000
      if(!['accounts.google.com','https://accounts.google.com'].includes(p.iss)||p.aud!==client||
        (p.azp!==undefined&&p.azp!==client)||p.nonce!==nonce||
        !Number.isInteger(p.exp)||p.exp<=now||!Number.isInteger(p.iat)||p.iat>now+60||
        typeof p.sub!=='string'||!p.sub||p.email_verified!==true||typeof p.email!=='string'||!p.email)return reject(401)
    }catch{return reject(401)}
    const email=p.email.toLowerCase()
    if(!permits(email))return reject(403)
    const token=random()
    db.prepare('INSERT INTO learners VALUES (?,?,?,?) ON CONFLICT(sub) DO UPDATE SET email=excluded.email').run(p.sub,random(),email,Date.now())
    // Google fills the profile once. Later visits only refresh the photo, so a chosen name and picture stay.
    db.prepare("INSERT INTO profiles SELECT account,?,'google',? FROM learners WHERE sub=? ON CONFLICT(account) DO UPDATE SET picture=excluded.picture")
      .run([...clean(p.name)||email.split('@')[0]].slice(0,40).join(''),photo(p.picture),p.sub)
    db.prepare('DELETE FROM sessions WHERE id=?').run(session(req))
    db.prepare('INSERT INTO sessions VALUES (?,?,?)').run(hash(token),p.sub,Date.now()+1000*lifetime)
    res.writeHead(204,{'Set-Cookie':[cookie('session',token,lifetime),cookie('nonce','',0)]}).end()
  }
  async function profile(req,res){
    const reply=(status,data={})=>res.writeHead(status,{'Content-Type':'application/json','X-Content-Type-Options':'nosniff'}).end(JSON.stringify(data))
    const p=user(req)
    if(!p)return reply(401)
    if(req.method==='PUT'){
      if(req.headers.origin!==origin||req.headers['content-type']!=='application/json'||req.headers['x-learner']!==p.account)return reply(403)
      let body='',input
      req.setEncoding('utf8')
      for await(const chunk of req){body+=chunk;if(body.length>2048)return reply(413)}
      try{input=JSON.parse(body)}catch{return reply(400)}
      const name=clean(input?.name)
      if(!name||[...name].length>40||!avatars.includes(input.avatar))return reply(400)
      db.prepare("INSERT INTO profiles VALUES (?,?,?,'') ON CONFLICT(account) DO UPDATE SET name=excluded.name,avatar=excluded.avatar").run(p.account,name,input.avatar)
    }else if(req.method!=='GET')return reply(405)
    const row=db.prepare('SELECT name,avatar,picture,joined FROM learners LEFT JOIN profiles USING(account) WHERE account=?').get(p.account)
    reply(200,{email:p.email,joined:row.joined,name:row.name||p.email.split('@')[0],avatar:row.avatar||'google',picture:row.picture||''})
  }
  const storage={prepare(sql){
    const statement=db.prepare(sql)
    return {bind:(...args)=>({first:()=>statement.get(...args),run:()=>({meta:statement.run(...args)})})}
  }}
  async function sync(req,res){
    const p=user(req)
    if(p)p.beginner=Array.from(allowed)[1]===p.email
    const request=new Request(origin+'/auth/progress',{method:req.method,headers:req.headers,
      ...(req.method==='PUT'?{body:req,duplex:'half'}:{})})
    const response=await require('./progress.mjs').progress(request,storage,p,origin)
    res.writeHead(response.status,Object.fromEntries(response.headers)).end(await response.text())
  }
  return {user,begin,post,sync,profile,close:()=>db.close()}
}
