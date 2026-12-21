// Serve only packaged website assets. There is no shell execution endpoint.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }
function createServer() {
  const directory = path.join(__dirname, 'dist')
  const assets = new Map()
  for (const file of fs.readdirSync(directory, { withFileTypes: true })) {
    const type = types[path.extname(file.name)]
    if (!file.isFile() || !type) continue
    const body = fs.readFileSync(path.join(directory, file.name))
    assets.set('/' + file.name, { type, body })
  }
  if (!assets.has('/index.html')) throw Error('Missing dist/index.html')
  assets.set('/', assets.get('/index.html'))
  assets.set('/healthz', { type: 'text/plain', body: Buffer.from('ok\n') })
  return http.createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return res.writeHead(405, { Allow: 'GET, HEAD' }).end()
    }
    const entry = assets.get(req.url.split('?')[0])
    if (!entry) return res.writeHead(404).end()
    res.writeHead(200, {
      'Content-Type': entry.type + '; charset=utf-8',
      'Content-Length': entry.body.length,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff'
    })
    res.end(req.method === 'HEAD' ? undefined : entry.body)
  })
}
module.exports = createServer
if (require.main === module) {
  const host = process.env.HOST || '127.0.0.1'
  const port = Number(process.env.PORT || 8080)
  createServer().listen(port, host, () => console.log('Codepath listening on', host, port))
}
