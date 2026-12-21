const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const { once } = require('node:events')
const server = require('../server.cjs')()

async function check() {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  try {
    const get = (route, method = 'GET') => fetch('http://127.0.0.1:' + server.address().port + route, { method })
    const page = await get('/')
    assert.equal(page.status, 200)
    const html = await page.text()
    const files = [...html.matchAll(/(?:src|href)=["']?([^"' >]+)/g)].map(m => m[1])
    assert.deepEqual([...files,'index.html'].sort(), fs.readdirSync(path.join(__dirname, '../dist')).sort())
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
