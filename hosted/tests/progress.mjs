import assert from 'node:assert/strict'
import {access} from '../worker/access.mjs'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
const sql=new DatabaseSync(':memory:')
sql.exec(readFileSync('drizzle/0000_far_jocasta.sql','utf8'))
const env={LEARNERS:'one@example.org,two@example.org',DB:{prepare:q=>({bind:(...args)=>({first:()=>sql.prepare(q).get(...args),run:()=>({meta:sql.prepare(q).run(...args)})})})}}
const read=(id,body,account)=>access(new Request('https://learn.example.org/auth/progress',{method:body?'PUT':'GET',headers:{...(id?{'oai-authenticated-user-id':id,'oai-authenticated-user-email':id+'@example.org'}:{}),origin:'https://learn.example.org','content-type':'application/json','x-learner':account||''},body:JSON.stringify(body)}),env)
assert.equal((await read()).status,401)
assert.equal((await read('unknown')).status,403)
const a=await (await read('one')).json(),b=await (await read('two')).json()
assert(!a.beginner&&b.beginner)
const body={revision:0,values:{'codepath-master-v1':'{}','codepath-saga-v1':'{"coins":30}', 'codepath-ranked-v1':'{"hero":5}'}}
assert.equal((await read('one',body,a.account)).status,200)
assert.equal((await read('one',body,a.account)).status,409)
assert.equal((await read('two',body,a.account)).status,403)
assert.deepEqual((await (await read('two')).json()).values,{})
assert.deepEqual((await (await read('one')).json()).values,body.values)
console.log('Hosted identity, SQLite migration, account separation and conflict checks passed')
