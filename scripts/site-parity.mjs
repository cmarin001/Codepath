import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const read = path => readFileSync(path, 'utf8')
const update = process.argv.includes('--write')
const files = readdirSync('hosted/public').sort()

// Preserve the published experience while namespacing standalone learner data.
const keys = {
  'bank.js': ['codepath-drills-v1'],
  'ide.js': ['codepath-live-kotlin-v1', 'codepath-draft-'],
  'reading.js': ['codepath-read-v1']
}
function replaceOnce(source, needle, value) {
  if (source.split(needle).length !== 2) throw Error('Review site adapter for ' + needle)
  return source.replace(needle, () => value)
}
function adapt(name) {
  if (/\.(glb|webp|bin|mp4|woff2)$/.test(name)) return readFileSync('hosted/public/' + name)
  let body = read('hosted/public/' + name)
  for (const key of keys[name] || []) {
    body = replaceOnce(body, "'"+key+"'", "(globalThis.accountPrefix||'')+'"+key+"'")
  }
  if (name === 'preferences.js') body += read('scripts/learner-session.js')
  if (name === 'sync.js') {
    // Offer the published opt-in import for local guests. Never read another learner's namespace.
    body = replaceOnce(body, 'for(const k of Object.keys(localStorage)){', `const keys=Object.keys(localStorage)
       const sourcePrefix=keys.some(k=>k.startsWith(prefix+'codepath-'))?prefix:''
       for(const k of keys){`)
    body = replaceOnce(body, 'if(!k.startsWith(prefix))continue', 'if(!k.startsWith(sourcePrefix))continue')
    body = replaceOnce(body, 'const name=k.slice(prefix.length)', 'const name=k.slice(sourcePrefix.length)')
    const line = body.split('\n').find(s => s.includes("'/signin-with-chatgpt'"))
    if (!line) throw Error('Review guest sign-in adapter')
    body = replaceOnce(body, line, "     link(tr('Sign in with Google','Entrar con Google'),'/login')")
  }
  return body
}

if (read('hosted/public/learn.html') !== read('hosted/public/index.html'))
  throw Error('Review changed learning entry point')
const outputs = files.map(name => ['src/client/'+name, adapt(name)])
outputs.push(['progress.mjs', read('hosted/worker/progress.mjs')])
// Git may check text out with Windows line endings; only the content has to match.
const lines = bytes => bytes.toString('latin1').replaceAll('\r\n', '\n')
for (const [path, content] of outputs) {
  if (update) writeFileSync(path, content)
  else if (lines(readFileSync(path)) !== lines(Buffer.from(content))) throw Error('Site mismatch in '+path+'. Review changes and run npm run sync:site')
}
if (JSON.stringify(files) !== JSON.stringify(readdirSync('src/client').sort()))
  throw Error('Review unexpected standalone assets')
console.log('Matched '+files.length+' site files and shared progress validation.')
