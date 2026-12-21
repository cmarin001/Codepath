import {progress} from './progress.mjs'
export async function access(request,env){
  const id=request.headers.get('oai-authenticated-user-id')
  const email=request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase()
  const allowed=(env.LEARNERS||'').split(',').map(v=>v.trim().toLowerCase()).filter(Boolean)
  if(!id||!email||!allowed.includes(email))return new Response(null,{status:id?403:401,headers:{'Cache-Control':'private, no-store'}})
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id))
  const account=Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('')
  return progress(request,env.DB,{account,email,beginner:email===allowed[1]},new URL(request.url).origin)
}
