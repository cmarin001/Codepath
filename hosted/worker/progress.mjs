// Only the verified session selects the owner. Client identifiers are stale-tab guards.
export async function progress(request, db, person, origin) {
  const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}})
  if(!person)return reply({},401)
  const {account,email,beginner}=person
  if(request.method==='GET'){
    const row=await db.prepare('SELECT revision,payload FROM progress WHERE account=?').bind(account).first()
    return reply({account,email,beginner,revision:row?.revision||0,values:row?JSON.parse(row.payload):{}})
  }
  if(request.method!=='PUT')return reply({},405)
  if(request.headers.get('origin')!==origin||request.headers.get('content-type')!=='application/json'||request.headers.get('x-learner')!==account)return reply({},403)
  if(Number(request.headers.get('content-length'))>1500000)return reply({},413)
  const reader=request.body?.getReader()
  if(!reader)return reply({},400)
  const decoder=new TextDecoder()
  let size=0,body=''
  while(true){
    const {done,value}=await reader.read()
    if(done)break
    if((size+=value.length)>1500000){await reader.cancel();return reply({},413)}
    body+=decoder.decode(value,{stream:true})
  }
  let input
  try{input=JSON.parse(body+decoder.decode())}catch{return reply({},400)}
  const {revision,values}=input||{}
  if(!Number.isSafeInteger(revision)||revision<0||!values||typeof values!=='object'||Array.isArray(values))return reply({},400)
  for(const [key,val] of Object.entries(values)){
    if(!/^codepath-(?:(?:history|modules|design|read|drills|ranked|saga|live-kotlin|master|tutor|path|journey|detective|quest|era|rift)-v1|terminal-1|draft-[a-zA-Z0-9_-]{1,120})$/.test(key)||typeof val!=='string')return reply({},400)
    try{const o=JSON.parse(val);if(!o||typeof o!=='object')return reply({},400)}catch{return reply({},400)}
  }
  const payload=JSON.stringify(values)
  const query=revision===0?
    db.prepare('INSERT INTO progress(account,revision,payload) VALUES (?,1,?) ON CONFLICT(account) DO NOTHING').bind(account,payload):
    db.prepare('UPDATE progress SET revision=revision+1,payload=? WHERE account=? AND revision=?').bind(payload,account,revision)
  const result=await query.run()
  return result.meta.changes===1?reply({revision:revision+1}):reply({},409)
}
