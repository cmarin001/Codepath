const {test} = require('node:test')
const assert = require('node:assert/strict')
const {once} = require('node:events')
const create = require('../server.cjs')

test('Optional guest pages allow practice and keep account data private', async t => {
  const env = {
    CODEPATH_DB: ':memory:', CODEPATH_GUESTS: 'true',
    APP_ORIGIN: 'http://localhost:8080', GOOGLE_CLIENT_ID: '123-test.apps.googleusercontent.com'
  }
  const server = create({env}).listen(0,'127.0.0.1')
  t.after(() => server.close())
  await once(server,'listening')
  const request = (path, options) => fetch('http://127.0.0.1:'+server.address().port+path,options)
  const home = await (await request('/')).text()
  assert.match(home,/app\.js/)
  assert.doesNotMatch(home,/name="learner"/)
  assert.equal(await (await request('/learn.html')).text(), home)
  assert.match(await (await request('/login')).text(),/accounts.google.com\/gsi\/client/)
  assert.match(await (await request('/sync.js')).text(),/Sign in with Google/)
  for (const path of ['/auth/account','/auth/progress']) assert.equal((await request(path)).status,401)
  assert.equal((await request('/auth/progress',{method:'PUT',headers:{origin:env.APP_ORIGIN}})).status,401)
  for (const path of ['/.env','/codepath.sqlite','/server.cjs']) assert.equal((await request(path)).status,404)
})
