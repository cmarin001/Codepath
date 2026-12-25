// Serve only packaged website assets. There is no shell execution endpoint.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const zlib = require('node:zlib')

const types = { '.svg': 'image/svg+xml', '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.glb': 'model/gltf-binary', '.webp': 'image/webp', '.mp4': 'video/mp4', '.bin': 'application/octet-stream', '.woff2': 'font/woff2' }
function createServer(options) {
  const guests = (options?.env ?? process.env).CODEPATH_GUESTS === 'true'
  const auth = require('./auth.cjs')(options)
  const login = fs.readFileSync(path.join(__dirname,'login.html'),'utf8')
  const directory = path.join(__dirname, 'dist')
  const assets = new Map()
  for (const file of fs.readdirSync(directory, { withFileTypes: true })) {
    const type = types[path.extname(file.name)]
    if (!file.isFile() || !type) continue
    const body = fs.readFileSync(path.join(directory, file.name))
    // Text travels compressed. The pages themselves do not, because an account is written into them.
    assets.set('/' + file.name, { type, body, zip: /\.(js|css|svg)$/.test(file.name) ? zlib.gzipSync(body) : null })
  }
  if (!assets.has('/index.html')) throw Error('Missing dist/index.html')
  assets.set('/login', assets.get('/index.html'))
  assets.set('/', assets.get('/index.html'))
  assets.set('/healthz', { type: 'text/plain', body: Buffer.from('ok\n') })
  const server = http.createServer((req, res) => {
    res.setHeader('Cache-Control','private, no-store')
    res.setHeader('X-Frame-Options','DENY')
    res.setHeader('Cross-Origin-Opener-Policy','same-origin-allow-popups')
    res.setHeader('Referrer-Policy','strict-origin-when-cross-origin')
    if(req.url==='/auth/progress')return auth.sync(req,res).catch(()=>res.writeHead(500).end())
    if(req.url==='/auth/profile')return auth.profile(req,res).catch(()=>res.writeHead(500).end())
    if(req.method==='POST' && ['/auth/google','/auth/logout'].includes(req.url)){
      return auth.post(req,res).catch(()=>res.writeHead(500).end())
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return res.writeHead(405, { Allow: 'GET, HEAD' }).end()
    }
    if(req.url==='/auth/account'){
      const person=auth.user(req)
      return person?res.writeHead(200,{'Content-Type':'text/plain'}).end(person.account):res.writeHead(401).end()
    }
    const route = req.url.split('?')[0]
    const entry = assets.get(route)
    if (!entry) return res.writeHead(404).end()
    const person = auth.user(req)
    let body = entry.body
    if(entry.type==='text/html'){
      const nonce = require('node:crypto').randomBytes(24).toString('base64')
      if(!person && (!guests || route==='/login')){
        const challenge=auth.begin(res)
        res.setHeader('Content-Security-Policy',`default-src 'none'; script-src 'nonce-${nonce}' https://accounts.google.com/gsi/; style-src 'unsafe-inline' https://accounts.google.com/gsi/; frame-src https://accounts.google.com/gsi/; connect-src https://accounts.google.com/gsi/; img-src https://*.googleusercontent.com data:; base-uri 'none'; frame-ancestors 'none'`)
        body=Buffer.from(login.replace('CLIENT_VALUE',challenge.client).replace('NONCE_VALUE',nonce).replace('LOGIN_VALUE',challenge.nonce))
      }else if(person){
        body=Buffer.from(body.toString().replace('<head>',`<head><meta name="learner" content="${person.account}">`))
      }
    }else if(!guests&&!person&&entry.type!=='text/plain')return res.writeHead(401).end()
    if (entry.zip) {
      res.setHeader('Vary','Accept-Encoding')
      if (/\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
        body = entry.zip
        res.setHeader('Content-Encoding','gzip')
      }
    }
    res.writeHead(200, {
      'Content-Type': entry.type + (/^model\/|webp$|octet-stream$/.test(entry.type) ? '' : '; charset=utf-8'),
      'Content-Length': body.length,
      'X-Content-Type-Options': 'nosniff'
    })
    res.end(req.method === 'HEAD' ? undefined : body)
  })
  server.on('close',auth.close)
  return server
}
module.exports = createServer
if (require.main === module) {
  const host = process.env.HOST || '127.0.0.1'
  const port = Number(process.env.PORT || 8080)
  createServer().listen(port, host, () => console.log('Codepath listening on', host, port))
}
