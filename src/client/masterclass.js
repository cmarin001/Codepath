// Ordered data-structure master classes. Books are the assigned lecture inside a stop, not the route.
const masterclass = (() => {
  const storeKey = (globalThis.accountPrefix || '') + 'codepath-master-v1'
  const lang = () => (document.documentElement.lang === 'es' ? 'es' : 'en')
  const tx = (en, es) => (lang() === 'es' ? es : en)
  const esc = s => String(s ?? '').replaceAll('&', '&').replaceAll('<', '<').replaceAll('>', '>')
  const load = () => {
    try { return JSON.parse((globalThis.progressStore || localStorage).getItem(storeKey) || '{}') } catch { return {} }
  }
  const persist = s => { try { (globalThis.progressStore || localStorage).setItem(storeKey, JSON.stringify(s)) } catch {} }
  const F = (line, en, es, view) => ({ line, why: [en, es], view })

  function arrayPlay(mode) {
    const code = mode === 'append'
      ? ['val a = mutableListOf(8, 3, 5, 1)', 'a.add(9)', 'return a']
      : ['val a = intArrayOf(8, 3, 5, 1)', 'val i = 1', 'val value = 9', 'for (k in a.lastIndex downTo i) a[k + 1] = a[k]', 'a[i] = value']
    if (mode === 'append') {
      const before = [8, 3, 5, 1].map((t, i) => ({ t, i }))
      const after = [8, 3, 5, 1, 9].map((t, i) => ({ t, i, hot: i === 4 }))
      return { code, frames: [
        F(0, 'Arrival order only needs the next free slot. Nothing in front of 9 has to move.', 'El orden de llegada solo necesita el siguiente hueco libre. Nada delante del 9 tiene que moverse.', { kind: 'cells', items: before, caption: 'length 4', ops: { n: 0, en: 'moves', es: 'movimientos' } }),
        F(1, 'One write past the last used index. Growing the block is rare, so this is amortized O(1).', 'Una escritura después del último índice usado. Agrandar el bloque es raro, así que esto es O(1) amortizado.', { kind: 'cells', items: after, caption: 'append', ops: { n: 1, en: 'writes', es: 'escrituras' }, oracle: '1' })
      ] }
    }
    const work = [8, 3, 5, 1, null]
    const frames = [F(0, 'Slots sit in one block. Index 2 is exactly two widths past the start, so reading it does not look at 8 or 3.', 'Las casillas están en un solo bloque. El índice 2 está a dos anchos del inicio, así que leerlo no mira el 8 ni el 3.', { kind: 'cells', items: work.map((t, i) => ({ t: t ?? '·', i, hot: i === 2 })), caption: 'address = base + index × width', ops: { n: 0, en: 'shifts', es: 'desplazamientos' } })]
    frames.push(F(1, 'The hole belongs at index 1. If you write 9 now, you erase 3.', 'El hueco corresponde al índice 1. Si escribes 9 ahora, borras el 3.', { kind: 'cells', items: work.map((t, i) => ({ t: t ?? '·', i, hot: i === 1 })), caption: 'insert index', ops: { n: 0, en: 'shifts', es: 'desplazamientos' } }))
    frames.push(F(2, '9 waits outside the block until the tail has slid right.', 'El 9 espera fuera del bloque hasta que la cola se deslice a la derecha.', { kind: 'cells', items: work.map((t, i) => ({ t: t ?? '·', i })), caption: 'value = 9', ops: { n: 0, en: 'shifts', es: 'desplazamientos' } }))
    let shifts = 0
    for (let k = 3; k >= 1; k--) {
      work[k + 1] = work[k]
      shifts++
      frames.push(F(3, 'Copy index ' + k + ' into index ' + (k + 1) + '. Starting at the end keeps a value you still need.', 'Copia el índice ' + k + ' al índice ' + (k + 1) + '. Empezar por el final conserva un valor que aún necesitas.', { kind: 'cells', items: work.map((t, i) => ({ t: t ?? '·', i, hot: i === k || i === k + 1 })), caption: 'k = ' + k, ops: { n: shifts, en: 'shifts', es: 'desplazamientos' } }))
    }
    work[1] = 9
    frames.push(F(4, 'The hole is free. One write finishes the insert, but the tail already moved 3 times. That slide is the O(n) cost.', 'El hueco está libre. Una escritura termina la inserción, pero la cola ya se movió 3 veces. Ese deslizamiento es el costo O(n).', { kind: 'cells', items: work.map((t, i) => ({ t, i, hot: i === 1 })), caption: '[8, 9, 3, 5, 1]', ops: { n: 3, en: 'shifts', es: 'desplazamientos' }, oracle: '3' }))
    return { code, frames }
  }

  function listPlay() {
    const code = ['class Node(val value: String, var next: Node? = null)', 'val x = Node("X")', 'x.next = a.next', 'a.next = x']
    const links = (nodes, caption, extra = {}) => ({ kind: 'links', nodes, caption, ...extra })
    const chain = (hot, subs) => ['A', 'B', 'C'].map(t => ({ t, sub: subs[t], hot: hot === t }))
    return { code, frames: [
      F(0, 'Each node stores a value and the address of the next node. B and C do not sit a fixed width from A, so index 2 means two hops.', 'Cada nodo guarda un valor y la dirección del siguiente. B y C no están a un ancho fijo de A, así que el índice 2 significa dos saltos.', links(chain('C', { A: 'next → B', B: 'next → C', C: 'next → ·' }), 'A → B → C')),
      F(1, 'X exists and points nowhere. A still points at B. No other node has moved.', 'X existe y no apunta a nada. A sigue apuntando a B. Ningún otro nodo se movió.', links([{ t: 'X', sub: 'next → ·', hot: true }, { t: 'A', sub: 'next → B', hot: false }, { t: 'B', sub: 'next → C', hot: false }], 'X is loose')),
      F(2, 'Point X at whatever A points at, which is B. A still points at B too. This write has not yet spliced X into the chain.', 'Apunta X a lo que A apunta, que es B. A también sigue apuntando a B. Esta escritura aún no inserta X en la cadena.', links([{ t: 'X', sub: 'next → B', hot: true }, { t: 'A', sub: 'next → B', hot: false }, { t: 'B', sub: 'next → C', hot: true }], 'X → B and A → B')),
      F(3, 'Swing A at X. The chain is A → X → B → C. Two pointer writes, and B and C never slid. Reaching C is still a walk.', 'Gira A hacia X. La cadena es A → X → B → C. Dos escrituras de puntero, y B y C no se deslizaron. Llegar a C sigue siendo un recorrido.', links([
        { t: 'A', sub: 'next → X', hot: true },
        { t: 'X', sub: 'next → B', hot: true },
        { t: 'B', sub: 'next → C', hot: false },
        { t: 'C', sub: 'next → ·', hot: false }
      ], 'A → X → B → C', { ops: { n: 2, en: 'pointer writes', es: 'escrituras de puntero' }, oracle: '2' }))
    ] }
  }

  function stackPlay(mode) {
    const input = mode === 'valid' ? '([]' + ')' : '([)]'
    const code = ['val stack = ArrayDeque<Char>()', 'for (c in input) {', "    if (c == '(' || c == '[') stack.addLast(c)", "    else if (stack.removeLastOrNull() != (if (c == ')') '(' else '[')) return false", '}', 'return stack.isEmpty()']
    const pair = { ')': '(', ']': '[' }
    const view = (items, hot) => ({ kind: 'stack', items, hot, caption: items.join('') || 'empty' })
    const stack = []
    const frames = [F(0, 'The stack remembers unfinished openers, newest on top. A counter of opens and closes cannot remember which opener is waiting.', 'La pila recuerda los abridores pendientes, el más nuevo arriba. Un contador de aperturas y cierres no recuerda qué abridor espera.', view([], ''))]
    for (const c of input) {
      frames.push(F(1, 'Read ' + c + '. Decide from this character alone whether it opens work or closes work.', 'Lee ' + c + '. Decide solo con este carácter si abre trabajo o lo cierra.', view(stack.slice(), c)))
      if (c === '(' || c === '[') {
        stack.push(c)
        frames.push(F(2, 'Push ' + c + '. It must be closed before anything underneath it.', 'Empuja ' + c + '. Debe cerrarse antes que lo que tiene debajo.', view(stack.slice(), c)))
      } else {
        const top = stack.pop()
        const ok = top === pair[c]
        frames.push(F(3, ok ? 'Pop ' + top + ', which matches ' + c + '. Continue.' : 'Pop ' + (top || 'nothing') + '. ' + c + ' needed ' + pair[c] + '. The prefix is already illegal, even if later characters could balance a counter.', ok ? 'Saca ' + top + ', que coincide con ' + c + '. Sigue.' : 'Saca ' + (top || 'nada') + '. ' + c + ' necesitaba ' + pair[c] + '. El prefijo ya es ilegal, aunque luego un contador pudiera cuadrar.', { ...view(stack.slice(), c), result: ok ? undefined : false, oracle: ok ? undefined : 'false' }))
        if (!ok) return { code, frames }
      }
    }
    const ok = stack.length === 0
    frames.push(F(5, ok ? 'The stack is empty. Every opener was closed by the matching closer, most recent first.' : 'An opener is still waiting. Equal counts would have missed this too.', ok ? 'La pila está vacía. Cada abridor fue cerrado por su par, el más reciente primero.' : 'Todavía espera un abridor. Un conteo igual también habría fallado aquí.', { ...view(stack.slice(), ''), result: ok, oracle: String(ok) }))
    return { code, frames }
  }

  function queuePlay(mode) {
    const fair = mode !== 'stack'
    const code = fair
      ? ['val q = ArrayDeque<String>()', 'q.addLast("A"); q.addLast("B"); q.addLast("C")', 'val next = q.removeFirst()']
      : ['val q = ArrayDeque<String>()', 'q.addLast("A"); q.addLast("B"); q.addLast("C")', 'val next = q.removeLast()']
    const jobs = []
    const frames = [F(0, 'A, B and C arrive in that order. The structure has not served anyone.', 'A, B y C llegan en ese orden. La estructura aún no atiende a nadie.', { kind: 'queue', items: [], front: fair, caption: 'empty' })]
    for (const name of ['A', 'B', 'C']) {
      jobs.push(name)
      frames.push(F(1, 'Enqueue ' + name + ' at the back. Arrival order is now stored.', 'Encola ' + name + ' al final. El orden de llegada ya quedó guardado.', { kind: 'queue', items: jobs.slice(), front: true, caption: 'back gets ' + name }))
    }
    const served = fair ? jobs.shift() : jobs.pop()
    frames.push(F(2, fair
      ? 'removeFirst serves ' + served + '. The person who asked first leaves first. Breadth-first search needs this same order or it will not find a shortest path.'
      : 'removeLast serves ' + served + '. C arrived last and leaves first. A, who asked first, is now last. That is a stack, and it is the wrong tool for a line or an unweighted shortest path.',
      fair
        ? 'removeFirst atiende a ' + served + '. Quien pidió primero sale primero. La búsqueda en anchura necesita este mismo orden o no hallará un camino más corto.'
        : 'removeLast atiende a ' + served + '. C llegó al final y sale primero. A, que pidió primero, queda último. Eso es una pila, y no sirve para una fila ni para un camino más corto sin pesos.',
      { kind: 'queue', items: jobs.slice(), front: fair, served, caption: 'served ' + served, oracle: served }))
    return { code, frames }
  }

  function hashPlay(mode) {
    const ids = ['a', 'b', 'c', 'd', 'a']
    const mapMode = mode !== 'scan'
    const code = mapMode
      ? ['val counts = mutableMapOf<String, Int>()', 'for (id in listOf("a", "b", "c", "d", "a")) {', '    val bucket = id[0].code % 4', '    counts[id] = (counts[id] ?: 0) + 1', '}']
      : ['val rows = mutableListOf<Pair<String, Int>>()', 'for (id in listOf("a", "b", "c", "d", "a")) {', '    val i = rows.indexOfFirst { it.first == id }', '    if (i < 0) rows += id to 1 else rows[i] = id to (rows[i].second + 1)', '}']
    const frames = []
    if (mapMode) {
      const buckets = [[], [], [], []]
      const snap = () => buckets.map(col => col.map(cell => ({ ...cell })))
      let jumps = 0
      frames.push(F(0, 'Four buckets. A hash turns the key into a bucket number so the next lookup does not walk every key already stored.', 'Cuatro cubetas. Un hash convierte la clave en un número de cubeta para no recorrer cada clave ya guardada.', { kind: 'buckets', buckets: snap(), hot: -1, caption: 'empty map', ops: { n: 0, en: 'bucket jumps', es: 'saltos de cubeta' } }))
      for (const id of ids) {
        const b = id.charCodeAt(0) % 4
        jumps++
        frames.push(F(2, "Jump straight to bucket " + b + " for '" + id + "'. One hash, regardless of how many other keys exist.", "Salta directo a la cubeta " + b + " para '" + id + "'. Un hash, sin importar cuántas otras claves existan.", { kind: 'buckets', buckets: snap(), hot: b, caption: id + ' → ' + b, ops: { n: jumps, en: 'bucket jumps', es: 'saltos de cubeta' } }))
        const row = buckets[b].find(x => x.id === id)
        if (row) row.n++
        else buckets[b].push({ id, n: 1 })
        frames.push(F(3, row ? "The key was already in that bucket. Compare the full key, then increment. A second '" + id + "' does not scan the other buckets." : 'The bucket does not contain this key. Store it. A collision would mean scanning only this short chain, not the whole collection.', row ? "La clave ya estaba en esa cubeta. Compara la clave completa y luego incrementa. Una segunda '" + id + "' no recorre las otras cubetas." : 'La cubeta no contiene esta clave. Guárdala. Una colisión significaría recorrer solo esta cadena corta, no toda la colección.', { kind: 'buckets', buckets: snap(), hot: b, caption: buckets.map(x => x.map(y => y.id + ':' + y.n).join(' ') || '·').join(' | '), ops: { n: jumps, en: 'bucket jumps', es: 'saltos de cubeta' }, oracle: jumps === ids.length ? String(jumps) : undefined }))
      }
      return { code, frames }
    }
    const rows = []
    let comps = 0
    frames.push(F(0, 'A list of pairs can store the same counts. Finding a key means walking from the first pair every time.', 'Una lista de pares puede guardar los mismos conteos. Hallar una clave significa recorrer desde el primer par cada vez.', { kind: 'cells', items: [{ t: '·', i: 0 }], caption: 'no rows yet', ops: { n: 0, en: 'key comparisons', es: 'comparaciones de clave' } }))
    for (const id of ids) {
      let found = -1
      for (let i = 0; i < rows.length; i++) {
        comps++
        frames.push(F(2, "Compare '" + id + "' with row " + i + " (" + rows[i].id + '). ' + (rows[i].id === id ? 'Match. Stop the walk.' : 'Different key. Keep walking.'), "Compara '" + id + "' con la fila " + i + ' (' + rows[i].id + '). ' + (rows[i].id === id ? 'Coincide. Detén el recorrido.' : 'Clave distinta. Sigue.'), { kind: 'cells', items: rows.map((r, j) => ({ t: r.id + ':' + r.n, i: j, hot: j === i })), caption: 'looking for ' + id, ops: { n: comps, en: 'key comparisons', es: 'comparaciones de clave' } }))
        if (rows[i].id === id) { found = i; break }
      }
      if (found < 0) rows.push({ id, n: 1 })
      else rows[found].n++
      frames.push(F(3, found < 0 ? 'Not found after looking at every previous key. Append a new row. The next new key will have an even longer walk.' : 'Update the matched row only. The walk still started at the front.', found < 0 ? 'No apareció tras mirar cada clave previa. Agrega una fila. La próxima clave nueva tendrá un recorrido aún más largo.' : 'Actualiza solo la fila hallada. El recorrido igual empezó por el frente.', { kind: 'cells', items: rows.map((r, j) => ({ t: r.id + ':' + r.n, i: j, hot: j === Math.max(found, rows.length - 1) })), caption: rows.map(r => r.id + ':' + r.n).join('  '), ops: { n: comps, en: 'key comparisons', es: 'comparaciones de clave' }, oracle: id === ids.at(-1) && found >= 0 ? String(comps) : undefined }))
    }
    frames.push(F(3, 'Five keys cost ' + comps + ' comparisons. The 10,000th new key would look at about 9,999 rows. The map still jumps to one bucket. Use the list only while the collection is tiny or you must keep insertion order without a second structure.', 'Cinco claves costaron ' + comps + ' comparaciones. La clave nueva número 10.000 miraría unas 9.999 filas. El mapa sigue saltando a una cubeta. Usa la lista solo si la colección es diminuta o debes conservar el orden de inserción sin otra estructura.', { kind: 'compare', left: { t: 'List scan', n: String(comps), s: 'grows with keys already stored' }, right: { t: 'Hash jump', n: '5', s: 'one bucket per key here' }, caption: 'same five keys', ops: { n: comps, en: 'key comparisons', es: 'comparaciones de clave' }, oracle: String(comps) }))
    return { code, frames }
  }

  function searchPlay(mode) {
    const a = [1, 3, 3, 5, 8]
    const target = 3
    const cells = (lo, hi, mid) => a.map((t, i) => ({ t, i, hot: i === mid, tag: i === lo ? 'lo' : i + 1 === hi && mode === 'bound' ? 'hi' : i === hi && mode !== 'bound' ? 'hi' : '' }))
    if (mode === 'early') {
      const code = ['var lo = 0', 'var hi = a.lastIndex', 'while (lo <= hi) {', '    val mid = (lo + hi) / 2', '    if (a[mid] == target) return mid', '    if (a[mid] < target) lo = mid + 1 else hi = mid - 1', '}']
      let lo = 0, hi = a.length - 1
      const frames = [
        F(0, 'Inclusive bounds. Both ends can hold the answer.', 'Límites inclusivos. Ambos extremos pueden contener la respuesta.', { kind: 'cells', items: cells(lo, hi, -1), caption: 'target 3', ops: { n: 0, en: 'comparisons', es: 'comparaciones' } }),
        F(1, 'hi is the last index, 4, not the length.', 'hi es el último índice, 4, no la longitud.', { kind: 'cells', items: cells(lo, hi, -1), caption: 'hi = 4' })
      ]
      let comps = 0
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2)
        comps++
        frames.push(F(3, 'Inspect index ' + mid + ', value ' + a[mid] + '.', 'Inspecciona el índice ' + mid + ', valor ' + a[mid] + '.', { kind: 'cells', items: cells(lo, hi, mid), caption: 'mid = ' + mid, ops: { n: comps, en: 'comparisons', es: 'comparaciones' } }))
        if (a[mid] === target) {
          frames.push(F(4, 'Equal, so this line returns ' + mid + ' immediately. Index 1 also holds 3. If you needed the first match, this answer is wrong. Stopping at the first hit throws away the chance to look left.', 'Es igual, así que esta línea devuelve ' + mid + ' de inmediato. El índice 1 también tiene 3. Si necesitabas la primera coincidencia, esta respuesta es incorrecta. Detenerse en el primer hallazgo pierde la chance de mirar a la izquierda.', { kind: 'cells', items: cells(lo, hi, mid), caption: 'returns ' + mid, ops: { n: comps, en: 'comparisons', es: 'comparaciones' }, oracle: String(mid) }))
          return { code, frames }
        }
        if (a[mid] < target) lo = mid + 1
        else hi = mid - 1
      }
      return { code, frames }
    }
    const code = ['var lo = 0', 'var hi = a.size', 'while (lo < hi) {', '    val mid = lo + (hi - lo) / 2', '    if (a[mid] < target) lo = mid + 1', '    else hi = mid', '}', 'return lo']
    let lo = 0, hi = a.length
    const frames = [
      F(0, 'lo is the first index that might be the answer.', 'lo es el primer índice que podría ser la respuesta.', { kind: 'cells', items: a.map((t, i) => ({ t, i, tag: i === 0 ? 'lo' : '' })), caption: 'target 3' }),
      F(1, 'hi is exclusive. The answer is allowed to be the length, which means every value was smaller.', 'hi es exclusivo. La respuesta puede ser la longitud, lo que significa que todo valor fue menor.', { kind: 'cells', items: a.map((t, i) => ({ t, i, tag: i === 0 ? 'lo' : '' })), caption: 'hi = 5' })
    ]
    let comps = 0
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2)
      comps++
      const less = a[mid] < target
      frames.push(F(3, 'Midpoint ' + mid + ' holds ' + a[mid] + '. Integer division rounds down, so the interval shrinks even when the length is odd.', 'El punto medio ' + mid + ' tiene ' + a[mid] + '. La división entera redondea hacia abajo, así que el intervalo se encoge aunque la longitud sea impar.', { kind: 'cells', items: a.map((t, i) => ({ t, i, hot: i === mid, tag: i === lo ? 'lo' : '' })), caption: 'mid = ' + mid, ops: { n: comps, en: 'comparisons', es: 'comparaciones' } }))
      if (less) {
        lo = mid + 1
        frames.push(F(4, a[mid] + ' is too small. Every index up through ' + mid + ' is also too small, because the array is sorted. Move lo to ' + lo + '.', a[mid] + ' es demasiado pequeño. Todo índice hasta ' + mid + ' también es pequeño, porque el arreglo está ordenado. Mueve lo a ' + lo + '.', { kind: 'cells', items: a.map((t, i) => ({ t, i, hot: i === lo, tag: i === lo ? 'lo' : '' })), caption: 'lo = ' + lo }))
      } else {
        hi = mid
        frames.push(F(5, a[mid] + ' is large enough. Keep ' + mid + ' as a candidate by setting hi there, and keep searching left for an earlier match.', a[mid] + ' es suficiente. Conserva ' + mid + ' como candidato al poner hi ahí, y sigue buscando a la izquierda una coincidencia anterior.', { kind: 'cells', items: a.map((t, i) => ({ t, i, hot: i === mid })), caption: 'hi = ' + hi }))
      }
    }
    frames.push(F(7, 'lo and hi meet at ' + lo + '. That is the first index whose value is at least 3. A hash map could tell you that 3 occurs, but not this position, unless you stored the indexes yourself.', 'lo y hi se encuentran en ' + lo + '. Ese es el primer índice cuyo valor es al menos 3. Un mapa hash podría decirte que el 3 existe, pero no esta posición, a menos que guardaras los índices.', { kind: 'cells', items: a.map((t, i) => ({ t, i, hot: i === lo })), caption: 'lower bound ' + lo, ops: { n: comps, en: 'comparisons', es: 'comparaciones' }, oracle: String(lo) }))
    return { code, frames }
  }

  function treeText(root) {
    const lines = []
    const walk = (node, prefix, last) => {
      if (!node) return
      lines.push(prefix + (last ? '└ ' : '├ ') + node.v)
      const next = prefix + (last ? '  ' : '│ ')
      if (node.l) walk(node.l, next, !node.r)
      if (node.r) walk(node.r, next, true)
    }
    if (!root) return '(empty)'
    lines.push(String(root.v))
    if (root.l) walk(root.l, '', !root.r)
    else if (root.r) lines.push('├ ·')
    if (root.r) walk(root.r, '', true)
    return lines.join('\n')
  }
  function inorder(node, out = []) { if (!node) return out; inorder(node.l, out); out.push(node.v); inorder(node.r, out); return out }

  function bstPlay() {
    const code = ['fun insert(node: Node?, value: Int): Node {', '    if (node == null) return Node(value)', '    if (value < node.value) node.left = insert(node.left, value)', '    else node.right = insert(node.right, value)', '    return node', '}']
    const values = [5, 2, 8, 3]
    let root = null
    const shot = (line, en, es, caption, oracle) => F(line, en, es, { kind: 'ascii', text: root ? treeText(root) : '(empty)', caption, oracle })
    const frames = [shot(0, 'An empty tree. The first value becomes the root and every later value is a comparison against it.', 'Un árbol vacío. El primer valor se vuelve la raíz y cada valor posterior se compara contra ella.', 'no nodes')]
    const insert = (node, value) => {
      if (!node) {
        frames.push(shot(1, 'Null child. Create a node for ' + value + ' here. No array tail slides, but you spent one comparison per ancestor.', 'Hijo nulo. Crea aquí un nodo para ' + value + '. Ninguna cola de arreglo se desliza, pero gastaste una comparación por ancestro.', 'place ' + value))
        return { v: value, l: null, r: null }
      }
      const goLeft = value < node.v
      frames.push(shot(goLeft ? 2 : 3, value + (goLeft ? ' < ' : ' > ') + node.v + '. The invariant says smaller keys live to the left, so this comparison chooses the only legal child.', value + (goLeft ? ' < ' : ' > ') + node.v + '. El invariante dice que las claves menores viven a la izquierda, así que esta comparación elige el único hijo legal.', value + ' vs ' + node.v))
      if (goLeft) node.l = insert(node.l, value)
      else node.r = insert(node.r, value)
      return node
    }
    for (const value of values) {
      root = insert(root, value)
      frames.push(shot(4, 'The node returns up the call stack. In-order now reads ' + inorder(root).join(', ') + '.', 'El nodo regresa por la pila de llamadas. El recorrido inorden ahora lee ' + inorder(root).join(', ') + '.', inorder(root).join(', ')))
    }
    frames.push(shot(4, 'In-order is 2, 3, 5, 8 because of the invariant, not because you sorted at the end. A hash map can find 3 in expected constant time and still cannot list the keys from 2 through 5 without scanning everything. The tree loses to the map when you only test equality, and only while it stays balanced.', 'El inorden es 2, 3, 5, 8 por el invariante, no porque ordenaras al final. Un mapa hash puede hallar el 3 en tiempo constante esperado y aun así no puede listar las claves de 2 a 5 sin recorrer todo. El árbol pierde contra el mapa cuando solo pruebas igualdad, y solo mientras se mantenga equilibrado.', 'range queries need this order', inorder(root).join(',')))
    return { code, frames }
  }

  function heapPlay() {
    const code = ['val heap = mutableListOf(1, 3, 5)', 'heap.add(2)', 'var i = heap.lastIndex', 'while (i > 0) {', '    val p = (i - 1) / 2', '    if (heap[i] >= heap[p]) break', '    swap(heap, i, p)', '    i = p', '}']
    const a = [1, 3, 5]
    const ascii = () => {
      const g = i => (a[i] == null ? '·' : String(a[i]))
      return '      ' + g(0) + '\n   /     \\\n  ' + g(1) + '       ' + g(2) + '\n /\n' + g(3)
    }
    const cells = (hot) => a.map((t, i) => ({ t: t ?? '·', i, hot: hot.includes(i) }))
    const frames = [F(0, 'A binary heap is an array that pretends to be a complete tree. Index i has its parent at (i − 1) / 2 and its children at 2i + 1 and 2i + 2.', 'Un montículo binario es un arreglo que finge ser un árbol completo. El índice i tiene a su padre en (i − 1) / 2 y a sus hijos en 2i + 1 y 2i + 2.', { kind: 'heap', items: cells([]), text: ascii(), caption: '[1, 3, 5]' })]
    a.push(2)
    frames.push(F(1, 'Append 2 in the next free slot, index 3. The tree shape stays complete. The heap order may now be wrong.', 'Agrega 2 en el siguiente hueco libre, índice 3. La forma del árbol sigue completa. El orden del montículo puede quedar mal.', { kind: 'heap', items: cells([3]), text: ascii(), caption: 'i = 3' }))
    let i = a.length - 1
    frames.push(F(2, 'Swim starts at the new index.', 'El ascenso empieza en el índice nuevo.', { kind: 'heap', items: cells([i]), text: ascii(), caption: 'i = ' + i }))
    while (i > 0) {
      const p = Math.floor((i - 1) / 2)
      frames.push(F(4, 'Parent of ' + i + ' is ' + p + ', which holds ' + a[p] + '.', 'El padre de ' + i + ' es ' + p + ', que tiene ' + a[p] + '.', { kind: 'heap', items: cells([i, p]), text: ascii(), caption: 'p = ' + p }))
      if (a[i] >= a[p]) {
        frames.push(F(5, a[i] + ' is not smaller than its parent ' + a[p] + '. The min-heap invariant holds. Stop. A sorted array would have shifted every later element to open this hole; the heap swapped along a path of length log n.', a[i] + ' no es menor que su padre ' + a[p] + '. El invariante del montículo mínimo se cumple. Detente. Un arreglo ordenado habría desplazado cada elemento posterior para abrir este hueco; el montículo intercambió a lo largo de un camino de longitud log n.', { kind: 'heap', items: cells([i, p]), text: ascii(), caption: a.join(', '), oracle: a.join(',') }))
        break
      }
      frames.push(F(5, a[i] + ' is smaller than parent ' + a[p] + '. The parent must be the smaller one, so this pair is illegal.', a[i] + ' es menor que el padre ' + a[p] + '. El padre debe ser el menor, así que este par es ilegal.', { kind: 'heap', items: cells([i, p]), text: ascii(), caption: 'must swap' }))
      ;[a[i], a[p]] = [a[p], a[i]]
      frames.push(F(6, 'Swap along the path only. Siblings stay where they are.', 'Intercambia solo a lo largo del camino. Los hermanos se quedan donde están.', { kind: 'heap', items: cells([i, p]), text: ascii(), caption: a.join(', ') }))
      i = p
      frames.push(F(7, 'Continue from the parent index.', 'Continúa desde el índice del padre.', { kind: 'heap', items: cells([i]), text: ascii(), caption: 'i = ' + i }))
    }
    return { code, frames }
  }

  function graphPlay(mode) {
    const bfs = mode !== 'dfs'
    const code = bfs
      ? ['val queue = ArrayDeque<String>()', 'queue.addLast("A")', 'while (queue.isNotEmpty()) {', '    val v = queue.removeFirst()', '    for (w in adj[v]) if (w !in seen) { seen += w; parent[w] = v; queue.addLast(w) }', '}']
      : ['fun dfs(v: String, depth: Int) {', '    seen += v', '    for (w in adj[v]) if (w !in seen) dfs(w, depth + 1)', '}']
    if (bfs) {
      const seen = ['A']
      const parent = { A: '' }
      const dist = { A: 0 }
      const queue = ['A']
      const frames = [F(1, 'Put the start in the queue. Distance is counted in edges.', 'Pon el inicio en la cola. La distancia se cuenta en aristas.', { kind: 'graph', seen: seen.slice(), hot: 'A', pile: queue.slice(), pileName: 'queue front →', caption: 'dist(A) = 0' })]
      let guard = 0
      while (queue.length && guard++ < 8) {
        const v = queue.shift()
        frames.push(F(3, 'Dequeue ' + v + '. Its neighbors are the next ring, one edge farther.', 'Desencola ' + v + '. Sus vecinos son el siguiente anillo, una arista más lejos.', { kind: 'graph', seen: seen.slice(), hot: v, pile: queue.slice(), pileName: 'queue front →', caption: 'visit ' + v }))
        for (const w of { A: ['B', 'D'], B: ['C'], C: ['D'], D: [] }[v]) {
          if (seen.includes(w)) continue
          seen.push(w)
          parent[w] = v
          dist[w] = dist[v] + 1
          queue.push(w)
          const found = w === 'D'
          frames.push(F(4, 'First visit to ' + w + ' is from ' + v + ', so the distance is ' + dist[w] + '. ' + (found ? 'D is reached in one edge. A longer route A–B–C–D still exists, but it cannot be dequeued first because C is not even in the queue yet.' : 'Enqueue it. Later visits cannot improve this distance.'), 'La primera visita a ' + w + ' viene de ' + v + ', así que la distancia es ' + dist[w] + '. ' + (found ? 'D se alcanza en una arista. Todavía existe la ruta más larga A–B–C–D, pero no puede salir primero de la cola porque C ni siquiera está en la cola.' : 'Encolarlo. Visitas posteriores no pueden mejorar esta distancia.'), { kind: 'graph', seen: seen.slice(), hot: w, hotEdge: [v, w], pile: queue.slice(), pileName: 'queue front →', caption: 'dist(' + w + ') = ' + dist[w], oracle: found ? String(dist[w]) : undefined }))
          if (found) return { code, frames }
        }
      }
      return { code, frames }
    }
    const frames = [
      F(0, 'adj lists the neighbors in order. A’s first neighbor is B, not D. Depth-first follows the first unseen neighbor as far as it can.', 'adj lista los vecinos en orden. El primer vecino de A es B, no D. La búsqueda en profundidad sigue el primer vecino no visto hasta donde pueda.', { kind: 'graph', seen: [], hot: 'A', pile: [], pileName: 'call stack', caption: 'A: B, D' }),
      F(1, 'Mark A seen and call its first neighbor.', 'Marca A como visto y llama a su primer vecino.', { kind: 'graph', seen: ['A'], hot: 'A', pile: ['dfs A'], pileName: 'call stack', caption: 'depth 0' }),
      F(2, 'B is unseen. Recurse. The short edge A–D is still waiting behind this call.', 'B no se ha visto. Recurre. La arista corta A–D sigue esperando detrás de esta llamada.', { kind: 'graph', seen: ['A', 'B'], hot: 'B', hotEdge: ['A', 'B'], pile: ['dfs A', 'dfs B'], pileName: 'call stack', caption: 'depth 1' }),
      F(2, 'C is B’s first neighbor. Recurse again. The stack is the path.', 'C es el primer vecino de B. Recurre otra vez. La pila es el camino.', { kind: 'graph', seen: ['A', 'B', 'C'], hot: 'C', hotEdge: ['B', 'C'], pile: ['dfs A', 'dfs B', 'dfs C'], pileName: 'call stack', caption: 'depth 2' }),
      F(2, 'D is reached from C at depth 3. The path is A–B–C–D. This is a real path, and it is not a shortest path. The edge A–D was never the first choice.', 'D se alcanza desde C a profundidad 3. El camino es A–B–C–D. Es un camino real, y no es un camino más corto. La arista A–D nunca fue la primera opción.', { kind: 'graph', seen: ['A', 'B', 'C', 'D'], hot: 'D', hotEdge: ['C', 'D'], pile: ['dfs A', 'dfs B', 'dfs C', 'dfs D'], pileName: 'call stack', caption: 'depth 3', oracle: '3' })
    ]
    return { code, frames }
  }

  const classes = [
    {
      id: 'array', title: ['Arrays', 'Arreglos'], minutes: 25,
      story: [
        ['Rook', 'You inserted a rush job at the front of a million-slot buffer. Why did the printer freeze?', 'Insertaste un trabajo urgente al frente de un búfer de un millón de casillas. ¿Por qué se congeló la impresora?'],
        ['You', 'I only wrote one value.', 'Solo escribí un valor.'],
        ['Rook', 'The other 999,999 had to step aside to make the hole. Watch them move.', 'Los otros 999.999 tuvieron que hacerse a un lado para abrir el hueco. Míralos moverse.']
      ],
      parts: [
        ['What is stored', 'Qué se guarda', 'An array is one contiguous block of equal-sized slots. The element at index i lives at base + i × width. Reading that address does not look at the elements in front of it. That random access is the reason to choose an array. The slots are glued together, so the block cannot open a hole for free.', 'Un arreglo es un bloque contiguo de casillas del mismo tamaño. El elemento en el índice i vive en base + i × ancho. Leer esa dirección no mira los elementos de delante. Ese acceso directo es la razón para elegir un arreglo. Las casillas están pegadas, así que el bloque no abre un hueco gratis.'],
        ['What it costs', 'Lo que cuesta', 'Index read and write are O(1). Append is amortized O(1): most calls write one slot, and occasionally the block is copied into a larger one. Insert or delete at index i slides every later element, so it is O(n). A search in an unsorted array is also O(n). Sorting later does not make today’s insert cheap.', 'Leer y escribir por índice es O(1). Agregar al final es O(1) amortizado: casi siempre escribes una casilla y de vez en cuando el bloque se copia a uno mayor. Insertar o borrar en el índice i desliza cada elemento posterior, así que es O(n). Buscar en un arreglo desordenado también es O(n). Ordenar después no abarata la inserción de hoy.'],
        ['The invariant', 'El invariante', 'Say this before you code: every live element occupies a prefix of the block, indexes are zero-based, and length is the count of live elements, not the capacity. The spare capacity past length is not data. If you insert in the middle, every index greater than the hole increases by one.', 'Di esto antes de programar: cada elemento vivo ocupa un prefijo del bloque, los índices empiezan en cero y la longitud es la cantidad de elementos vivos, no la capacidad. La capacidad libre después de la longitud no es dato. Si insertas en el medio, cada índice mayor que el hueco aumenta en uno.'],
        ['Why the other way loses', 'Por qué pierde la otra forma', 'A linked list inserts behind a node you already hold in O(1), but then index 500,000 costs 500,000 hops. If the operation you actually do is “give me slot i” or “add the next arrival”, the array wins. Use a list only when you splice at a node you are already holding and you do not need random access.', 'Una lista enlazada inserta detrás de un nodo que ya tienes en O(1), pero entonces el índice 500.000 cuesta 500.000 saltos. Si la operación real es “dame la casilla i” o “agrega la siguiente llegada”, gana el arreglo. Usa una lista solo cuando empalmas en un nodo que ya sostienes y no necesitas acceso directo.']
      ],
      costs: [['Index read', 'Lectura por índice', 'O(1)'], ['Append', 'Agregar al final', 'O(1) amortized'], ['Insert at i', 'Insertar en i', 'O(n)']],
      lecture: {
        book: 'Grokking Algorithms', edition: 'Bhargava · 1st ed., 2016', folder: 'algorithms',
        where: 'Chapter 2 · Arrays and linked lists', pages: 'pp. 21–31, and slow down on pp. 29–30',
        how: [
          ['Run the shift stepper once before you open the book. Count the moves with your finger.', 'Recorre el desplazamiento una vez antes de abrir el libro. Cuenta los movimientos con el dedo.'],
          ['On pp. 29–30, cover the code and redraw the boxes as each one steps right. Do not read the linked-list pages yet.', 'En las pp. 29–30, tapa el código y redibuja las cajas mientras cada una da un paso a la derecha. Aún no leas las páginas de la lista enlazada.'],
          ['Close the book. Say which operation stayed O(1) and which became O(n). Then take the quiz.', 'Cierra el libro. Di qué operación siguió en O(1) y cuál pasó a O(n). Luego haz el cuestionario.']
        ],
        also: 'Then Kotlin in Action, 1st ed., Chapter 6, the List section. Search “List”. Read how to call it, not why it is cheap. Shelf folder kotlin.'
      },
      modes: [{ id: 'shift', label: ['Insert in the middle', 'Insertar en el medio'], expect: '3' }, { id: 'append', label: ['Append instead', 'Agregar al final'], expect: '1' }],
      play: arrayPlay,
      quiz: {
        q: ['A million-slot buffer must accept a new reading at the front, a thousand times. What dominates the cost?', 'Un búfer de un millón de casillas debe aceptar una lectura nueva al frente, mil veces. ¿Qué domina el costo?'],
        choices: [
          { t: ['The thousand writes of the new value', 'Las mil escrituras del valor nuevo'], ok: false, why: ['Those writes are the cheap part. Each one also slides the live tail.', 'Esas escrituras son la parte barata. Cada una además desliza la cola viva.'] },
          { t: ['Sliding the tail on every insert', 'Deslizar la cola en cada inserción'], ok: true, why: ['Each front insert moves about a million slots. A thousand of them is about a billion moves. If you only needed arrival order, append. If you truly need the front, use a deque with O(1) head inserts, not a packed array.', 'Cada inserción al frente mueve cerca de un millón de casillas. Mil de ellas son cerca de mil millones de movimientos. Si solo necesitabas el orden de llegada, agrega al final. Si de verdad necesitas el frente, usa una deque con inserciones O(1) en la cabeza, no un arreglo compacto.'] },
          { t: ['Hashing the new reading', 'Calcular el hash de la lectura nueva'], ok: false, why: ['Nothing here is looking the reading up by key. Hashing does not open a hole in a packed block.', 'Aquí nada busca la lectura por clave. El hash no abre un hueco en un bloque compacto.'] }
        ]
      }
    },
    {
      id: 'list', title: ['Linked lists', 'Listas enlazadas'], minutes: 25,
      story: [
        ['Rook', 'You are holding node A. You need X to stand between A and B.', 'Sostienes el nodo A. Necesitas que X quede entre A y B.'],
        ['You', 'So I shift B and C to the right?', '¿Entonces desplazo B y C a la derecha?'],
        ['Rook', 'They are not in a row. They are addresses. Swing two pointers and stop touching C.', 'No están en fila. Son direcciones. Gira dos punteros y deja de tocar C.']
      ],
      parts: [
        ['What is stored', 'Qué se guarda', 'A node is a value plus the address of the next node. The nodes can live anywhere in memory. The list is the chain of those addresses, not a block. A doubly linked node also stores the previous address, which makes “remove this node” possible without walking from the head.', 'Un nodo es un valor más la dirección del siguiente. Los nodos pueden vivir en cualquier parte de la memoria. La lista es la cadena de esas direcciones, no un bloque. Un nodo doblemente enlazado también guarda la dirección anterior, lo que permite “borra este nodo” sin recorrer desde la cabeza.'],
        ['What it costs', 'Lo que cuesta', 'If you already hold a node, splicing a new node after it is two pointer writes, O(1). Reaching index i from the head is i hops, O(n). You cannot jump to the middle. Extra pointers also cost memory and a bug whenever one of them is left pointing at a removed node.', 'Si ya sostienes un nodo, empalmar otro después de él son dos escrituras de puntero, O(1). Llegar al índice i desde la cabeza son i saltos, O(n). No puedes saltar al medio. Los punteros extra también cuestan memoria y un error cuando uno sigue apuntando a un nodo borrado.'],
        ['The invariant', 'El invariante', 'Every live node is reachable by following next from the head, and the last next is null. After a splice, the new node’s next must already point at the rest of the chain before you swing the previous node. Reverse those two writes and you lose the tail.', 'Cada nodo vivo se alcanza siguiendo next desde la cabeza, y el último next es null. Tras un empalme, el next del nodo nuevo ya debe apuntar al resto de la cadena antes de girar el nodo anterior. Si inviertes esas dos escrituras, pierdes la cola.'],
        ['Why the other way loses', 'Por qué pierde la otra forma', 'An array is better the moment the next operation is an index. A hash map is better the moment the next operation is “have I seen this key?”. The list wins only for splice and delete at a node you hold, or for queues implemented with real head and tail pointers. A list used as a random-access buffer is an array that forgot its strength.', 'Un arreglo es mejor en cuanto la siguiente operación es un índice. Un mapa hash es mejor en cuanto la siguiente operación es “¿ya vi esta clave?”. La lista gana solo para empalmar y borrar en un nodo que sostienes, o para colas con punteros reales de cabeza y cola. Una lista usada como búfer de acceso directo es un arreglo que olvidó su fuerza.']
      ],
      costs: [['Splice at a held node', 'Empalme en un nodo que tienes', 'O(1)'], ['Reach index i', 'Llegar al índice i', 'O(n)'], ['Random access', 'Acceso directo', 'no']],
      lecture: {
        book: 'Data Structures & Algorithms in Kotlin', edition: 'Galata et al. · 2nd ed.', folder: 'kotlin',
        where: 'Chapter 3 · Linked List', pages: 'opens on p. 57. Read adding and removing. Stop at the challenges.',
        how: [
          ['Draw three boxes and arrows for A, B and C before you read any code in the chapter.', 'Dibuja tres cajas y flechas para A, B y C antes de leer cualquier código del capítulo.'],
          ['From p. 57, read only the insert-after operation. Check that their code sets the new node’s next before swinging the previous node.', 'Desde la p. 57, lee solo la inserción después de un nodo. Comprueba que su código asigna el next del nodo nuevo antes de girar el nodo anterior.'],
          ['Close the book and splice X after A from memory. Then explain, in one sentence, when an array is still the better structure.', 'Cierra el libro y empalma X después de A de memoria. Luego explica, en una frase, cuándo un arreglo sigue siendo la mejor estructura.']
        ],
        also: 'Picture version: Grokking Algorithms, 1st ed., pp. 27–31. Shelf folder algorithms. Read it after the stepper, not instead of the Kotlin chapter.'
      },
      modes: [{ id: 'splice', label: ['Splice after A', 'Empalmar tras A'], expect: '2' }],
      play: listPlay,
      quiz: {
        q: ['You already hold a node in a million-node chain and must insert just after it, a million times. What wins?', 'Ya sostienes un nodo en una cadena de un millón y debes insertar justo después, un millón de veces. ¿Qué gana?'],
        choices: [
          { t: ['The linked list, two pointer writes', 'La lista enlazada, dos escrituras de puntero'], ok: true, why: ['You do not need an index. B and C never move. An array would slide the tail on every insert. The list loses the moment someone asks for index 500,000.', 'No necesitas un índice. B y C nunca se mueven. Un arreglo deslizaría la cola en cada inserción. La lista pierde en cuanto alguien pide el índice 500.000.'] },
          { t: ['The array, because inserts are always O(1)', 'El arreglo, porque las inserciones siempre son O(1)'], ok: false, why: ['Append is amortized O(1). An insert after an arbitrary position slides the tail and is O(n).', 'Agregar al final es O(1) amortizado. Una inserción tras una posición arbitraria desliza la cola y es O(n).'] },
          { t: ['A hash map, because keys are unique', 'Un mapa hash, porque las claves son únicas'], ok: false, why: ['Nothing in this operation looks a key up. A map does not remember “the node after A” unless you build a list anyway.', 'Nada en esta operación busca una clave. Un mapa no recuerda “el nodo después de A” a menos que igual construyas una lista.'] }
        ]
      }
    },
    {
      id: 'stack', title: ['Stacks', 'Pilas'], minutes: 20, practiceId: 6,
      story: [
        ['Rook', '([)] has two opens and two closes. Ship it?', '([)] tiene dos aperturas y dos cierres. ¿Lo publicamos?'],
        ['You', 'The counts match.', 'Los conteos coinciden.'],
        ['Rook', 'The closer meets the wrong opener. A count has no memory. A stack does.', 'El cierre encuentra al abridor equivocado. Un conteo no tiene memoria. Una pila sí.']
      ],
      parts: [
        ['What is stored', 'Qué se guarda', 'A stack stores unfinished work in arrival order and only exposes the most recent item. Push adds on top. Pop removes that same item. The earlier items stay, but you may not touch them. Call stacks, undo histories, and bracket matching are the same rule.', 'Una pila guarda trabajo pendiente en orden de llegada y solo expone el elemento más reciente. Push agrega arriba. Pop quita ese mismo elemento. Los anteriores siguen ahí, pero no puedes tocarlos. Las pilas de llamadas, el deshacer y el emparejamiento de paréntesis son la misma regla.'],
        ['What it costs', 'Lo que cuesta', 'Push and pop at the top are O(1) if the stack is an array deque or a linked list with the head at the top. Searching for an item buried in the stack is not a stack operation; that is O(n), and it means you chose the wrong structure.', 'Push y pop en la cima son O(1) si la pila es una deque de arreglo o una lista con la cabeza en la cima. Buscar un elemento enterrado no es una operación de pila; eso es O(n), y significa que elegiste la estructura equivocada.'],
        ['The invariant', 'El invariante', 'The top is the most recently pushed item that has not been popped. For brackets, the top is the opener that must close next. Pop only after you know the closer matches that opener. An empty pop is a closer with nothing to close.', 'La cima es el elemento empujado más reciente que no se ha sacado. Para paréntesis, la cima es el abridor que debe cerrarse ahora. Haz pop solo después de saber que el cierre coincide con ese abridor. Un pop en vacío es un cierre sin nada que cerrar.'],
        ['Why the other way loses', 'Por qué pierde la otra forma', 'A counter knows how many openers remain, not which one. ([)] balances the counter and still nests illegally. A queue would close the oldest opener first, which is the opposite rule. The stack wins exactly when the most recent unfinished job must finish first.', 'Un contador sabe cuántos abridores quedan, no cuál. ([)] equilibra el contador y aun así anida de forma ilegal. Una cola cerraría primero el abridor más antiguo, que es la regla contraria. La pila gana exactamente cuando el trabajo pendiente más reciente debe terminar primero.']
      ],
      costs: [['Push / pop', 'Push / pop', 'O(1)'], ['Random read', 'Lectura arbitraria', 'not the point'], ['Buried search', 'Búsqueda enterrada', 'O(n), wrong tool']],
      lecture: {
        book: 'Grokking Algorithms', edition: 'Bhargava · 1st ed., 2016', folder: 'algorithms',
        where: 'Chapter 3 · The stack and the call stack', pages: 'pp. 42–50',
        how: [
          ['Step the broken input ([)] before you read. Write the stack after each character on paper.', 'Recorre la entrada rota ([)] antes de leer. Escribe la pila después de cada carácter en papel.'],
          ['Read pp. 42–50 only. When he draws the call stack, label push and pop on his picture with the same words you used for the brackets.', 'Lee solo las pp. 42–50. Cuando dibuje la pila de llamadas, marca push y pop en su dibujo con las mismas palabras que usaste para los paréntesis.'],
          ['Close the book and explain why a counter accepts ([)]. Then run the valid input in the stepper.', 'Cierra el libro y explica por qué un contador acepta ([)]. Luego ejecuta la entrada válida en el recorrido.']
        ],
        also: 'Implementation: Data Structures & Algorithms in Kotlin, 2nd ed., Chapter 4, opens on p. 89. Read push and pop. Stop at the challenges. Shelf folder kotlin.'
      },
      modes: [{ id: 'broken', label: ['Broken ([)]', 'Roto ([)]'], expect: 'false' }, { id: 'valid', label: ['Valid ([])', 'Válido ([])'], expect: 'true' }],
      play: stackPlay,
      quiz: {
        q: ['Why is a running count of openers and closers not enough?', '¿Por qué no basta un conteo de abridores y cierres?'],
        choices: [
          { t: ['Because the counts in ([)] disagree', 'Porque los conteos en ([)] no coinciden'], ok: false, why: ['They agree: two opens, two closes. The structure is still illegal.', 'Coinciden: dos aperturas, dos cierres. La estructura igual es ilegal.'] },
          { t: ['Because the most recent opener is the one that must close', 'Porque el abridor más reciente es el que debe cerrarse'], ok: true, why: ['The stack stores that opener on top. A count throws the identity away. A queue would close the oldest opener first.', 'La pila guarda ese abridor en la cima. Un conteo tira la identidad. Una cola cerraría primero el abridor más antiguo.'] },
          { t: ['Because push is O(n)', 'Porque push es O(n)'], ok: false, why: ['Push at the top is O(1). The reason to use a stack here is order, not speed.', 'Push en la cima es O(1). La razón de usar una pila aquí es el orden, no la velocidad.'] }
        ]
      }
    },
    {
      id: 'queue', title: ['Queues', 'Colas'], minutes: 20,
      story: [
        ['Rook', 'A pressed print, then B, then C. Your buffer just printed C.', 'A pulsó imprimir, luego B, luego C. Tu búfer acaba de imprimir C.'],
        ['You', 'I removed the last element. That was easy.', 'Quité el último elemento. Fue fácil.'],
        ['Rook', 'Easy and unfair. A line removes the front. Watch both.', 'Fácil e injusto. Una fila quita el frente. Mira ambas.']
      ],
      parts: [
        ['What is stored', 'Qué se guarda', 'A queue stores arrivals and serves the oldest. Enqueue adds at the back. Dequeue removes the front. The two ends are the whole interface. A deque exposes both ends; a plain queue should not let a caller pop the back.', 'Una cola guarda llegadas y atiende a la más antigua. Enqueue agrega atrás. Dequeue quita el frente. Los dos extremos son toda la interfaz. Una deque expone ambos extremos; una cola simple no debería permitir sacar por atrás.'],
        ['What it costs', 'Lo que cuesta', 'With a ring buffer or a linked list that keeps head and tail, both ends are O(1). An array list that removes index 0 slides every later job and turns a queue into an O(n) tax. Capacity is a separate choice: a bounded queue rejects or blocks when it is full, which is how you keep a slow consumer from eating memory.', 'Con un búfer circular o una lista que guarda cabeza y cola, ambos extremos son O(1). Una lista-arreglo que quita el índice 0 desliza cada trabajo posterior y convierte la cola en un impuesto O(n). La capacidad es otra decisión: una cola acotada rechaza o bloquea cuando está llena, y así un consumidor lento no se come la memoria.'],
        ['The invariant', 'El invariante', 'The front is the earliest item that has not been served. Items leave in the order they arrived. If your remove call can return the newest item, you built a stack and named it a queue.', 'El frente es el elemento más antiguo que no se ha atendido. Los elementos salen en el orden en que llegaron. Si tu remove puede devolver el más nuevo, construiste una pila y la llamaste cola.'],
        ['Why the other way loses', 'Por qué pierde la otra forma', 'A stack serves the newest request, so the oldest waits forever under a steady load. Breadth-first search is a queue for the same reason: the first time you reach a node, you reached it by the fewest edges. A stack search can reach it later, by a longer path, and report that path as if it were the answer.', 'Una pila atiende la solicitud más nueva, así que la más antigua espera para siempre bajo carga constante. La búsqueda en anchura es una cola por la misma razón: la primera vez que llegas a un nodo, llegaste por la menor cantidad de aristas. Una búsqueda con pila puede llegar después, por un camino más largo, y reportar ese camino como si fuera la respuesta.']
      ],
      costs: [['Enqueue / dequeue at the ends', 'Encolar / desencolar en los extremos', 'O(1)'], ['Remove index 0 of an array', 'Quitar el índice 0 de un arreglo', 'O(n)'], ['Fairness', 'Justicia', 'oldest leaves first']],
      lecture: {
        book: 'Data Structures & Algorithms in Kotlin', edition: 'Galata et al. · 2nd ed.', folder: 'kotlin',
        where: 'Chapter 5 · Queues', pages: 'opens on p. 98. Read the list-based queue, then the ring buffer. Stop at the challenges.',
        how: [
          ['Serve A, B and C both ways in the stepper. Write down who waits.', 'Atiende A, B y C de las dos formas en el recorrido. Anota quién espera.'],
          ['On p. 98, cover the code and name the two operations. Then read only until you can say why removing the front of an array list shifts every job.', 'En la p. 98, tapa el código y nombra las dos operaciones. Luego lee solo hasta poder decir por qué quitar el frente de una lista-arreglo desplaza cada trabajo.'],
          ['Read the ring buffer next. Draw the head and tail wrapping around. Skip the double-stack queue on this pass.', 'Luego lee el búfer circular. Dibuja la cabeza y la cola dando la vuelta. Salta la cola de dos pilas en esta pasada.']
        ],
        also: 'The one-page picture of the same rule is Grokking Algorithms, 1st ed., pp. 103–104, inside the breadth-first chapter. Do not start that chapter yet.'
      },
      modes: [{ id: 'fair', label: ['Serve the front', 'Atender el frente'], expect: 'A' }, { id: 'stack', label: ['Pop the back', 'Sacar el final'], expect: 'C' }],
      play: queuePlay,
      quiz: {
        q: ['A, B and C arrived in that order. Which serve is a queue?', 'A, B y C llegaron en ese orden. ¿Qué atención es una cola?'],
        choices: [
          { t: ['removeLast serves C', 'removeLast atiende a C'], ok: false, why: ['That is a stack. C arrived last and left first.', 'Eso es una pila. C llegó al final y salió primero.'] },
          { t: ['removeFirst serves A', 'removeFirst atiende a A'], ok: true, why: ['The oldest arrival leaves. The same order is why breadth-first search finds a shortest unweighted path.', 'La llegada más antigua sale. El mismo orden es la razón de que la búsqueda en anchura halle un camino más corto sin pesos.'] },
          { t: ['Sort, then serve the smallest name', 'Ordena y atiende el nombre menor'], ok: false, why: ['Sorting ignores arrival time. A queue does not compare the values at all.', 'Ordenar ignora la hora de llegada. Una cola no compara los valores.'] }
        ]
      }
    },
    {
      id: 'hash', title: ['Hash tables', 'Tablas hash'], minutes: 30, practiceId: 5,
      story: [
        ['Rook', 'Every new payment id, you scan every id you have already counted.', 'Con cada id de pago nuevo, recorres cada id que ya contaste.'],
        ['You', 'The list is right there.', 'La lista está ahí mismo.'],
        ['Rook', 'Right, and longer every time. Jump to the bucket instead.', 'Sí, y más larga cada vez. Salta a la cubeta.']
      ],
      parts: [
        ['What is stored', 'Qué se guarda', 'A hash table stores key-value pairs in buckets. A hash function turns the key into a bucket index. The bucket holds the pair, because two different keys can hash to the same index. That collision is normal. Equality of the full key decides whether you found the pair or must keep looking inside the bucket.', 'Una tabla hash guarda pares clave-valor en cubetas. Una función hash convierte la clave en un índice de cubeta. La cubeta guarda el par, porque dos claves distintas pueden caer en el mismo índice. Esa colisión es normal. La igualdad de la clave completa decide si hallaste el par o debes seguir dentro de la cubeta.'],
        ['What it costs', 'Lo que cuesta', 'A good hash plus a short chain is expected O(1) per lookup, insert and update. It is not a promise: a terrible hash puts everyone in one bucket and you are back to a list, O(n). The table also uses more memory than the pairs themselves. Resizing copies the pairs into more buckets when the load factor grows. Order of keys is not part of the deal.', 'Un buen hash más una cadena corta es O(1) esperado por búsqueda, inserción y actualización. No es una promesa: un hash pésimo mete a todos en una cubeta y vuelves a una lista, O(n). La tabla también usa más memoria que los pares. Al crecer el factor de carga, redimensionar copia los pares a más cubetas. El orden de las claves no forma parte del trato.'],
        ['The invariant', 'El invariante', 'A key lives only in the bucket its current hash selects. If you resize, every key must be rehashed. Updating a count replaces the value for that key; it must not append a second pair for the same key. A missing key and a stored zero are different if zero is a real count.', 'Una clave vive solo en la cubeta que elige su hash actual. Si redimensionas, cada clave debe rehashearse. Actualizar un conteo reemplaza el valor de esa clave; no debe agregar un segundo par para la misma clave. Una clave ausente y un cero guardado son distintos si el cero es un conteo real.'],
        ['Why the other way loses', 'Por qué pierde la otra forma', 'Scanning a list compares the new key with keys you have already stored. Five keys in the stepper already cost more comparisons than bucket jumps, and the 10,000th new key looks at thousands of rows. A sorted array finds a key in O(log n) and keeps order, which the hash table will not do. Use the map when the question is membership or “the value for this key”. Use a sorted structure when the question is order, range, or predecessor.', 'Recorrer una lista compara la clave nueva con claves que ya guardaste. Cinco claves en el recorrido ya cuestan más comparaciones que saltos de cubeta, y la clave nueva número 10.000 mira miles de filas. Un arreglo ordenado halla una clave en O(log n) y conserva el orden, cosa que la tabla hash no hará. Usa el mapa cuando la pregunta es pertenencia o “el valor de esta clave”. Usa una estructura ordenada cuando la pregunta es orden, rango o predecesor.']
      ],
      costs: [['Expected lookup', 'Búsqueda esperada', 'O(1)'], ['Worst-case chain', 'Cadena peor caso', 'O(n)'], ['Sorted predecessor', 'Predecesor ordenado', 'not available']],
      lecture: {
        book: 'Grokking Algorithms', edition: 'Bhargava · 1st ed., 2016', folder: 'algorithms',
        where: 'Chapter 5 · Hash tables', pages: 'pp. 73–93. First sitting pp. 76–81. Second sitting pp. 86–93.',
        how: [
          ['Run the map and the list scan before you open the chapter. Write both comparison counts.', 'Ejecuta el mapa y el recorrido de la lista antes de abrir el capítulo. Anota ambos conteos.'],
          ['Read pp. 76–81 only: the hash function, lookups, and duplicate detection. Invent a bad hash (the first letter) and collide two names before you read his collision pages.', 'Lee solo las pp. 76–81: la función hash, las búsquedas y la detección de duplicados. Inventa un hash malo (la primera letra) y haz chocar dos nombres antes de leer sus páginas de colisiones.'],
          ['On a second sitting read pp. 86–93, collisions through load factor. Close the book and say what a collision costs and what a resize is for.', 'En una segunda sesión lee las pp. 86–93, de colisiones hasta el factor de carga. Cierra el libro y di cuánto cuesta una colisión y para qué sirve redimensionar.']
        ],
        also: 'Formal version, after the pictures: Algorithms, Sedgewick & Wayne, 4th ed., §3.4 Hash Tables, starts on p. 458. Read separate chaining. Shelf folder algorithms.'
      },
      modes: [{ id: 'map', label: ['Bucket jump', 'Salto a la cubeta'], expect: '5' }, { id: 'scan', label: ['Scan the list', 'Recorrer la lista'], expect: '7' }],
      play: hashPlay,
      quiz: {
        q: ['You only need the count for a payment id, millions of times. What should store it?', 'Solo necesitas el conteo de un id de pago, millones de veces. ¿Qué debería guardarlo?'],
        choices: [
          { t: ['A list you scan from the front', 'Una lista que recorres desde el frente'], ok: false, why: ['Each miss walks the ids you already stored. That cost grows with the collection.', 'Cada fallo recorre los ids que ya guardaste. Ese costo crece con la colección.'] },
          { t: ['A hash map from id to count', 'Un mapa hash de id a conteo'], ok: true, why: ['The question is equality, not order. Expected cost stays one bucket jump plus a short chain. Keep a sorted structure only if you also need ranges or predecessors.', 'La pregunta es igualdad, no orden. El costo esperado sigue siendo un salto de cubeta más una cadena corta. Conserva una estructura ordenada solo si además necesitas rangos o predecesores.'] },
          { t: ['A stack of every event', 'Una pila de cada evento'], ok: false, why: ['A stack can replay arrivals, but the count for one id is buried. You would still scan.', 'Una pila puede reproducir las llegadas, pero el conteo de un id queda enterrado. Igual tendrías que recorrer.'] }
        ]
      }
    },
    {
      id: 'search', title: ['Binary search', 'Búsqueda binaria'], minutes: 30, practiceId: 7,
      story: [
        ['Rook', 'The array is sorted: 1, 3, 3, 5, 8. Where is the first 3?', 'El arreglo está ordenado: 1, 3, 3, 5, 8. ¿Dónde está el primer 3?'],
        ['You', 'Index 2. I hit a 3 and returned.', 'Índice 2. Encontré un 3 y regresé.'],
        ['Rook', 'There is an earlier 3. Equality is not a reason to stop if you need the first one.', 'Hay un 3 anterior. La igualdad no es razón para detenerse si necesitas el primero.']
      ],
      parts: [
        ['What is stored', 'Qué se guarda', 'Binary search does not build a new structure. It uses a sorted array. The algorithm keeps a half-open window of indexes that might still hold the answer and throws away half of that window after one comparison. The sort is the expensive preparation. The search is the cheap question you ask afterward.', 'La búsqueda binaria no construye una estructura nueva. Usa un arreglo ordenado. El algoritmo mantiene una ventana semiabierta de índices que aún podrían tener la respuesta y descarta la mitad de esa ventana tras una comparación. El ordenamiento es la preparación cara. La búsqueda es la pregunta barata que haces después.'],
        ['What it costs', 'Lo que cuesta', 'Each comparison halves the remaining indexes, so a search among n sorted elements is O(log n) comparisons. Sorting first is O(n log n), which is wasted if you search once. A hash map answers “does this exact key exist?” in expected O(1) and does not give you the first index, the next larger key, or a range.', 'Cada comparación parte a la mitad los índices restantes, así que una búsqueda entre n elementos ordenados es O(log n) comparaciones. Ordenar primero es O(n log n), y se desperdicia si buscas una sola vez. Un mapa hash responde “¿existe esta clave exacta?” en O(1) esperado y no te da el primer índice, la clave siguiente ni un rango.'],
        ['The invariant', 'El invariante', 'For a lower bound, every index below lo is too small, and hi is the first index that might be big enough. hi is exclusive. When the middle value is big enough, keep it by moving hi down. When it is too small, move lo past it. Returning on the first equal value breaks the invariant if duplicates exist.', 'Para una cota inferior, todo índice menor que lo es demasiado pequeño, y hi es el primer índice que podría ser suficiente. hi es exclusivo. Cuando el valor medio es suficiente, consérvalo bajando hi. Cuando es demasiado pequeño, mueve lo más allá. Regresar en el primer valor igual rompe el invariante si hay duplicados.'],
        ['Why the other way loses', 'Por qué pierde la otra forma', 'A linear scan finds the first 3 as well, in O(n). That is honest and sometimes faster for tiny arrays, and it does not need the data sorted. It loses as soon as you search a long sorted array many times. The early-return binary search is worse than both when you needed the leftmost match: it is fast and wrong. Fast and wrong is not a better algorithm.', 'Un recorrido lineal también halla el primer 3, en O(n). Es honesto y a veces más rápido en arreglos diminutos, y no necesita datos ordenados. Pierde en cuanto buscas muchas veces en un arreglo ordenado largo. La búsqueda binaria que regresa al primer igual es peor que ambas cuando necesitabas la coincidencia más a la izquierda: es rápida e incorrecta. Rápido e incorrecto no es un mejor algoritmo.']
      ],
      costs: [['Search, once sorted', 'Búsqueda, ya ordenado', 'O(log n)'], ['Sort first', 'Ordenar primero', 'O(n log n)'], ['Exact key only', 'Solo clave exacta', 'hash map is enough']],
      lecture: {
        book: 'Grokking Algorithms', edition: 'Bhargava · 1st ed., 2016', folder: 'algorithms',
        where: 'Chapter 1 · Binary search', pages: 'pp. 3–12. The search itself is pp. 3–9. Big O starts on p. 10.',
        how: [
          ['Step the lower-bound run and write lo, mid and hi after each comparison. Predict the next bound before you press Next.', 'Recorre la cota inferior y escribe lo, mid y hi después de cada comparación. Predice el siguiente límite antes de pulsar Siguiente.'],
          ['Read pp. 3–9 with a pencil. When he guesses a number, mark which half he throws away. Stop at p. 10 and guess how many comparisons a million sorted elements need before you read his answer.', 'Lee las pp. 3–9 con lápiz. Cuando adivine un número, marca qué mitad descarta. Detente en la p. 10 y adivina cuántas comparaciones necesitan un millón de elementos ordenados antes de leer su respuesta.'],
          ['Then run the early-return mode. Close the book and say which line makes the first-match answer wrong.', 'Luego ejecuta el modo que regresa temprano. Cierra el libro y di qué línea vuelve incorrecta la primera coincidencia.']
        ],
        also: 'Worked Kotlin version: Data Structures & Algorithms in Kotlin, 2nd ed., Chapter 11, the search before the challenges. Page numbers move between printings; search “binary search”.'
      },
      modes: [{ id: 'bound', label: ['First index ≥ target', 'Primer índice ≥ objetivo'], expect: '1' }, { id: 'early', label: ['Return on equal', 'Regresar al igual'], expect: '2' }],
      play: searchPlay,
      quiz: {
        q: ['[1, 3, 3, 5, 8], target 3. The middle comparison sees index 2 and the value 3. What preserves the first match?', '[1, 3, 3, 5, 8], objetivo 3. La comparación media ve el índice 2 y el valor 3. ¿Qué conserva la primera coincidencia?'],
        choices: [
          { t: ['return mid', 'return mid'], ok: false, why: ['Index 2 is a match and not the first match. Returning here is the bug.', 'El índice 2 es una coincidencia y no es la primera. Regresar aquí es el error.'] },
          { t: ['hi = mid, and keep searching', 'hi = mid, y seguir buscando'], ok: true, why: ['3 is big enough, so the answer is at mid or to its left. hi stays exclusive at mid. The next steps move onto index 1.', '3 es suficiente, así que la respuesta está en mid o a su izquierda. hi queda exclusivo en mid. Los pasos siguientes llegan al índice 1.'] },
          { t: ['lo = mid + 1', 'lo = mid + 1'], ok: false, why: ['That throws index 2 away. It is legal only when the middle value is strictly too small.', 'Eso descarta el índice 2. Es legal solo cuando el valor medio es estrictamente demasiado pequeño.'] }
        ]
      }
    },
    {
      id: 'bst', title: ['Binary search trees', 'Árboles de búsqueda'], minutes: 30,
      story: [
        ['Rook', 'The ids between 2 and 5, in order. Your hash map has them.', 'Los ids entre 2 y 5, en orden. Tu mapa hash los tiene.'],
        ['You', 'I will read every bucket and sort the ones that fall inside.', 'Leeré cada cubeta y ordenaré los que caigan dentro.'],
        ['Rook', 'You stored equality and threw the order away. Put the order in the links.', 'Guardaste igualdad y tiraste el orden. Pon el orden en los enlaces.']
      ],
      parts: [
        ['What is stored', 'Qué se guarda', 'Each node stores a key and two children. Every key in the left subtree is smaller, and every key in the right subtree is larger. The links are the index. An in-order walk visits the keys sorted, because it exhausts the left subtree, then the node, then the right subtree. The tree is a sorted collection that can grow without sliding an array.', 'Cada nodo guarda una clave y dos hijos. Toda clave del subárbol izquierdo es menor, y toda clave del derecho es mayor. Los enlaces son el índice. Un recorrido inorden visita las claves ordenadas, porque agota el subárbol izquierdo, luego el nodo, luego el derecho. El árbol es una colección ordenada que puede crecer sin deslizar un arreglo.'],
        ['What it costs', 'Lo que cuesta', 'Search, insert and the next-larger key follow one path from the root, so they are O(h) where h is the height. In a balanced tree h is O(log n). In a tree built from sorted input, h is n and the tree is a linked list wearing a costume. Rebalancing (AVL or red-black) exists to stop that. A hash map is still faster for pure equality and still cannot walk a range without scanning.', 'Buscar, insertar y la clave siguiente siguen un camino desde la raíz, así que son O(h), donde h es la altura. En un árbol equilibrado h es O(log n). En un árbol construido con entrada ordenada, h es n y el árbol es una lista disfrazada. El reequilibrio (AVL o rojinegro) existe para impedir eso. Un mapa hash sigue siendo más rápido para igualdad pura y sigue sin poder recorrer un rango sin escanear.'],
        ['The invariant', 'El invariante', 'Left is smaller, right is larger, and both subtrees are search trees. An insert chooses one child from one comparison and must not “fix” the path afterward by swapping arbitrary nodes. If you break the invariant once, every later search can miss a key that is physically in the tree.', 'La izquierda es menor, la derecha es mayor, y ambos subárboles son árboles de búsqueda. Una inserción elige un hijo a partir de una comparación y no debe “arreglar” el camino después intercambiando nodos al azar. Si rompes el invariante una vez, cada búsqueda posterior puede perder una clave que está físicamente en el árbol.'],
        ['Why the other way loses', 'Por qué pierde la otra forma', 'A sorted array answers the same order questions in O(log n) and is simpler, until inserts arrive: each insert slides the tail. The tree inserts along one path. A hash map wins when you will never ask for order. Use the tree, or a balanced library map, when you need predecessor, successor, or “every key from a to b”.', 'Un arreglo ordenado responde las mismas preguntas de orden en O(log n) y es más simple, hasta que llegan inserciones: cada una desliza la cola. El árbol inserta a lo largo de un camino. Un mapa hash gana cuando nunca preguntarás por el orden. Usa el árbol, o un mapa equilibrado de la biblioteca, cuando necesites predecesor, sucesor o “cada clave de a hasta b”.']
      ],
      costs: [['Balanced search', 'Búsqueda equilibrada', 'O(log n)'], ['Skewed search', 'Búsqueda sesgada', 'O(n)'], ['In-order range', 'Rango inorden', 'walk the relevant spine']],
      lecture: {
        book: 'Algorithms', edition: 'Sedgewick & Wayne · 4th ed.', folder: 'algorithms',
        where: '§3.2 · Binary search trees', pages: 'starts on p. 396. Read the definition and the search/insert trace. Stop before deletion.',
        how: [
          ['Insert 5, then 2, then 8, then 3 in the stepper. After each value, point at the comparison that chose the child.', 'Inserta 5, luego 2, luego 8, luego 3 en el recorrido. Después de cada valor, señala la comparación que eligió el hijo.'],
          ['From p. 396, read with the picture. Cover the code and say the invariant in your own words before you uncover the insert method.', 'Desde la p. 396, lee con el dibujo. Tapa el código y di el invariante con tus palabras antes de descubrir el método de inserción.'],
          ['Stop when deletion starts. Close the book and list the keys from 2 through 5 without sorting. That list is the reason not to use a hash map.', 'Detente cuando empiece el borrado. Cierra el libro y lista las claves de 2 a 5 sin ordenar. Esa lista es la razón para no usar un mapa hash.']
        ],
        also: 'Kotlin implementation: Data Structures & Algorithms in Kotlin, 2nd ed., Chapter 8, opens on p. 152. Read insert and the in-order walk. Shelf folder kotlin.'
      },
      modes: [{ id: 'insert', label: ['Insert 5, 2, 8, 3', 'Insertar 5, 2, 8, 3'], expect: '2,3,5,8' }],
      play: bstPlay,
      quiz: {
        q: ['You need every id from 2 through 5, in order, and the set keeps growing. What fits?', 'Necesitas cada id de 2 a 5, en orden, y el conjunto sigue creciendo. ¿Qué encaja?'],
        choices: [
          { t: ['A hash map, then scan every bucket', 'Un mapa hash, y luego recorrer cada cubeta'], ok: false, why: ['Equality is cheap and the range is not. You will look at keys you do not want, then sort.', 'La igualdad es barata y el rango no. Mirarás claves que no quieres y luego ordenarás.'] },
          { t: ['A binary search tree, walked in order', 'Un árbol de búsqueda, recorrido en orden'], ok: true, why: ['The links already store order. Inserts follow one path instead of sliding an array. Balance it, or a sorted insert sequence turns it into a list.', 'Los enlaces ya guardan el orden. Las inserciones siguen un camino en lugar de deslizar un arreglo. Equilíbralo, o una secuencia ordenada de inserciones lo convierte en una lista.'] },
          { t: ['A stack of arrivals', 'Una pila de llegadas'], ok: false, why: ['Arrival order is not key order. The range would still require a scan and a sort.', 'El orden de llegada no es el orden de las claves. El rango igual exigiría un recorrido y un ordenamiento.'] }
        ]
      }
    },
    {
      id: 'heap', title: ['Heaps', 'Montículos'], minutes: 25,
      story: [
        ['Rook', 'You keep the jobs in a sorted array so the smallest is always at index 0.', 'Mantienes los trabajos en un arreglo ordenado para que el menor esté siempre en el índice 0.'],
        ['You', 'Extracting the minimum is instant.', 'Extraer el mínimo es instantáneo.'],
        ['Rook', 'Inserting the next job slides the whole array. A heap only fixes one path.', 'Insertar el siguiente trabajo desliza todo el arreglo. Un montículo solo arregla un camino.']
      ],
      parts: [
        ['What is stored', 'Qué se guarda', 'A binary heap is a complete binary tree packed into an array. Completeness means every level is full except possibly the last, which is filled from the left, so the array has no holes. The heap order says every parent is less than or equal to its children, in a min-heap. The smallest key is at index 0. The rest are not sorted.', 'Un montículo binario es un árbol binario completo empaquetado en un arreglo. Completo significa que cada nivel está lleno salvo quizá el último, que se llena desde la izquierda, así que el arreglo no tiene huecos. El orden del montículo dice que cada padre es menor o igual que sus hijos, en un montículo mínimo. La clave menor está en el índice 0. El resto no está ordenado.'],
        ['What it costs', 'Lo que cuesta', 'Index arithmetic finds a parent or a child in O(1). Insert appends and swims up, at most the height of the tree, O(log n). Extract-min removes the root, moves the last element there, and sinks it, also O(log n). A sorted array extracts the minimum in O(1) and inserts in O(n). If both operations are frequent, the heap wins. Building a heap from n items is O(n), better than sorting.', 'La aritmética de índices halla un padre o un hijo en O(1). Insertar agrega al final y asciende, como mucho la altura del árbol, O(log n). Extraer el mínimo quita la raíz, pone ahí el último elemento y lo hunde, también O(log n). Un arreglo ordenado extrae el mínimo en O(1) e inserta en O(n). Si ambas operaciones son frecuentes, gana el montículo. Construir un montículo con n elementos es O(n), mejor que ordenar.'],
        ['The invariant', 'El invariante', 'The array is complete, and every parent is ordered before its children. Swim and sink repair one path. They do not sort the array. After an insert, index 0 is still the minimum, and a sibling that was not on the path does not move.', 'El arreglo está completo, y cada padre está ordenado antes que sus hijos. Ascender y hundir reparan un camino. No ordenan el arreglo. Tras una inserción, el índice 0 sigue siendo el mínimo, y un hermano que no estaba en el camino no se mueve.'],
        ['Why the other way loses', 'Por qué pierde la otra forma', 'A sorted array answers “who is smallest?” instantly and then pays O(n) to open a hole for the next insert. A hash map does not know who is smallest at all. A binary search tree can also extract the minimum in O(log n) when balanced, with more pointer overhead. The heap is the structure for a priority queue: repeated insert and extract-min, nothing else.', 'Un arreglo ordenado responde “¿quién es el menor?” al instante y luego paga O(n) para abrir un hueco en la siguiente inserción. Un mapa hash no sabe quién es el menor. Un árbol de búsqueda también puede extraer el mínimo en O(log n) si está equilibrado, con más costo de punteros. El montículo es la estructura para una cola de prioridad: insertar y extraer el mínimo, una y otra vez, y nada más.']
      ],
      costs: [['Insert / extract-min', 'Insertar / extraer mínimo', 'O(log n)'], ['Sorted-array insert', 'Inserción en arreglo ordenado', 'O(n)'], ['Find an arbitrary key', 'Hallar una clave cualquiera', 'O(n), not the job']],
      lecture: {
        book: 'Algorithms', edition: 'Sedgewick & Wayne · 4th ed.', folder: 'algorithms',
        where: '§2.4 · Priority queues', pages: 'starts on p. 308. Read the binary-heap picture and swim. Stop when heapsort begins.',
        how: [
          ['Draw indexes 0, 1, 2, 3 and arrows to the children 2i+1 and 2i+2 before you read.', 'Dibuja los índices 0, 1, 2, 3 y flechas a los hijos 2i+1 y 2i+2 antes de leer.'],
          ['From p. 308, follow one swim in his figure with your finger. Check it against the stepper: 2 climbs past 3 and stops under 1.', 'Desde la p. 308, sigue un ascenso en su figura con el dedo. Compáralo con el recorrido: 2 sube por encima de 3 y se detiene bajo 1.'],
          ['Stop at heapsort. Close the book and say why a sorted array loses when inserts and extract-min alternate.', 'Detente en heapsort. Cierra el libro y di por qué un arreglo ordenado pierde cuando se alternan inserciones y extraer el mínimo.']
        ],
        also: 'Kotlin picture of the same array layout: Data Structures & Algorithms in Kotlin, 2nd ed., Chapter 12. Search “heap”. Read the representation before the challenges.'
      },
      modes: [{ id: 'swim', label: ['Swim 2 into the heap', 'Ascender 2 en el montículo'], expect: '1,2,5,3' }],
      play: heapPlay,
      quiz: {
        q: ['Jobs arrive constantly, and you always run the smallest one next. What should hold them?', 'Los trabajos llegan sin parar, y siempre ejecutas el menor a continuación. ¿Qué debería guardarlos?'],
        choices: [
          { t: ['A sorted array', 'Un arreglo ordenado'], ok: false, why: ['Extract-min is O(1) and every insert slides the tail, O(n). The inserts dominate.', 'Extraer el mínimo es O(1) y cada inserción desliza la cola, O(n). Las inserciones dominan.'] },
          { t: ['A binary heap', 'Un montículo binario'], ok: true, why: ['Both insert and extract-min are O(log n), and the array stays compact. You do not get a fully sorted list, and you do not need one.', 'Tanto insertar como extraer el mínimo son O(log n), y el arreglo sigue compacto. No obtienes una lista totalmente ordenada, y no la necesitas.'] },
          { t: ['A hash set of the jobs', 'Un conjunto hash de los trabajos'], ok: false, why: ['Membership is not priority. Finding the minimum would scan every job.', 'La pertenencia no es prioridad. Hallar el mínimo recorrería cada trabajo.'] }
        ]
      }
    },
    {
      id: 'graph', title: ['Graphs', 'Grafos'], minutes: 30,
      story: [
        ['Rook', 'A is connected straight to D. Your search reported A–B–C–D.', 'A está conectado directo con D. Tu búsqueda reportó A–B–C–D.'],
        ['You', 'It is a real path. I followed the first neighbor.', 'Es un camino real. Seguí el primer vecino.'],
        ['Rook', 'Real is not shortest. The queue explores one edge at a time. The stack dives.', 'Real no es el más corto. La cola explora una arista a la vez. La pila se zambulle.']
      ],
      parts: [
        ['What is stored', 'Qué se guarda', 'A graph is a set of nodes plus a set of edges. An adjacency list stores, for each node, only the nodes it touches. That is compact when most pairs are not connected. An adjacency matrix stores every possible pair, which makes “is there an edge?” O(1) and wastes memory on sparse graphs. The edges are the data. The search order is a separate choice.', 'Un grafo es un conjunto de nodos más un conjunto de aristas. Una lista de adyacencia guarda, para cada nodo, solo los nodos que toca. Eso es compacto cuando la mayoría de los pares no están conectados. Una matriz de adyacencia guarda cada par posible, lo que hace “¿hay arista?” O(1) y desperdicia memoria en grafos dispersos. Las aristas son el dato. El orden de búsqueda es otra decisión.'],
        ['What it costs', 'Lo que cuesta', 'A traversal visits each node and each edge once, O(n + m), whether you use a queue or a stack. The difference is which path you discover. Breadth-first, with a queue, first reaches a node by the fewest edges. Depth-first, with a stack or recursion, follows one neighbor to the end and can report a long path first. Weighted shortest paths need Dijkstra or another algorithm; a plain queue is not enough once edges have costs.', 'Un recorrido visita cada nodo y cada arista una vez, O(n + m), uses una cola o una pila. La diferencia es qué camino descubres. La búsqueda en anchura, con una cola, llega primero a un nodo por la menor cantidad de aristas. La búsqueda en profundidad, con una pila o recursión, sigue un vecino hasta el final y puede reportar primero un camino largo. Los caminos más cortos con pesos necesitan Dijkstra u otro algoritmo; una cola simple no basta cuando las aristas tienen costo.'],
        ['The invariant', 'El invariante', 'In breadth-first search, the queue holds the frontier of nodes at the current distance, and the first time you see a node you have a shortest path to it. Do not enqueue a node twice. In depth-first search, the call stack is one path from the start, and “seen” must be marked when you first touch a node or a cycle will recurse forever.', 'En la búsqueda en anchura, la cola guarda la frontera de nodos a la distancia actual, y la primera vez que ves un nodo tienes un camino más corto hacia él. No encoles un nodo dos veces. En la búsqueda en profundidad, la pila de llamadas es un camino desde el inicio, y “visto” debe marcarse cuando tocas un nodo por primera vez o un ciclo recurrirá para siempre.'],
        ['Why the other way loses', 'Por qué pierde la otra forma', 'Depth-first is the right tool for cycles, topological order, and “is there any path?”. It is the wrong tool for “what is a shortest unweighted path?”, because the first path it finishes can be the long one, as A–B–C–D is here while A–D exists. Breadth-first loses on huge graphs when you only needed one deep path and the queue tries to hold an entire ring. Pick the search from the question, not from whichever is easier to code.', 'La búsqueda en profundidad sirve para ciclos, orden topológico y “¿hay algún camino?”. No sirve para “¿cuál es un camino más corto sin pesos?”, porque el primer camino que termina puede ser el largo, como A–B–C–D aquí mientras existe A–D. La búsqueda en anchura pierde en grafos enormes cuando solo necesitabas un camino profundo y la cola intenta guardar un anillo entero. Elige la búsqueda a partir de la pregunta, no de lo que sea más fácil de programar.']
      ],
      costs: [['Traverse', 'Recorrer', 'O(nodes + edges)'], ['Unweighted shortest path', 'Camino más corto sin pesos', 'breadth-first'], ['Any path / cycles', 'Cualquier camino / ciclos', 'depth-first']],
      lecture: {
        book: 'Grokking Algorithms', edition: 'Bhargava · 1st ed., 2016', folder: 'algorithms',
        where: 'Chapter 6 · Breadth-first search', pages: 'pp. 95–110. Graph picture pp. 98–99. Shortest path p. 102. Queues pp. 103–104.',
        how: [
          ['Run breadth-first, then depth-first, on this four-node graph before you open the chapter. Write both paths.', 'Ejecuta anchura y luego profundidad en este grafo de cuatro nodos antes de abrir el capítulo. Escribe ambos caminos.'],
          ['Read pp. 98–104 before any of his code. On p. 102, cover the answer and say why the queue, not the stack, finds the fewest edges.', 'Lee las pp. 98–104 antes de cualquier código suyo. En la p. 102, tapa la respuesta y di por qué la cola, no la pila, halla la menor cantidad de aristas.'],
          ['Stop around p. 110, before you memorize his mango seller. Close the book and explain why A–B–C–D can be discovered first and still be the worse answer.', 'Detente cerca de la p. 110, antes de memorizar a su vendedor de mangos. Cierra el libro y explica por qué A–B–C–D puede descubrirse primero y seguir siendo la peor respuesta.']
        ],
        also: 'Adjacency-list code: Algorithms, 4th ed., §4.1 Undirected Graphs, starts on p. 518. Read the representation and breadth-first search. Shelf folder algorithms.'
      },
      modes: [{ id: 'bfs', label: ['Breadth-first', 'En anchura'], expect: '1' }, { id: 'dfs', label: ['Depth-first', 'En profundidad'], expect: '3' }],
      play: graphPlay,
      quiz: {
        q: ['You need a path with the fewest edges. A goes straight to D, and also A–B–C–D. Which search is the one to trust?', 'Necesitas un camino con la menor cantidad de aristas. A va directo a D, y también A–B–C–D. ¿Qué búsqueda es la que hay que creer?'],
        choices: [
          { t: ['Depth-first, because it found a path', 'En profundidad, porque halló un camino'], ok: false, why: ['It found a path of length 3 by following the first neighbor. A shorter path exists. “A path” was not the question.', 'Halló un camino de longitud 3 al seguir el primer vecino. Existe un camino más corto. “Un camino” no era la pregunta.'] },
          { t: ['Breadth-first, because the queue expands one edge at a time', 'En anchura, porque la cola se expande una arista a la vez'], ok: true, why: ['The first time D is reached, it is reached by one edge. The longer route is still in the graph and is simply not first. This stops being true if edges have different weights.', 'La primera vez que se alcanza D, se alcanza por una arista. La ruta más larga sigue en el grafo y simplemente no es la primera. Esto deja de ser cierto si las aristas tienen pesos distintos.'] },
          { t: ['Either, if you mark nodes seen', 'Cualquiera, si marcas los nodos vistos'], ok: false, why: ['Seen prevents infinite cycles. It does not choose which path is shortest.', 'Visto evita ciclos infinitos. No elige qué camino es el más corto.'] }
        ]
      }
    }
  ]

  let index = 0
  let frame = 0
  let modeId = classes[0].modes[0].id
  let picked = null
  let timer = 0
  const current = () => classes[index]
  const run = () => current().play(modeId)

  function halt() { clearInterval(timer); timer = 0 }

  function draw(view) {
    if (!view) return ''
    const cap = view.caption ? '<p class="mc-cap">' + esc(view.caption) + '</p>' : ''
    if (view.kind === 'cells') {
      return '<div class="mc-cells">' + view.items.map(it => '<div class="mc-cell ' + (it.hot ? 'hot' : '') + '"><small>' + (it.i ?? '') + '</small><b>' + esc(it.t ?? '·') + '</b>' + (it.tag ? '<em>' + esc(it.tag) + '</em>' : '') + '</div>').join('') + '</div>' + cap
    }
    if (view.kind === 'links') {
      return '<div class="mc-nodes">' + view.nodes.map((n, i) => '<div class="mc-node ' + (n.hot ? 'hot' : '') + '"><b>' + esc(n.t) + '</b><small>' + esc(n.sub || '') + '</small></div>' + (i < view.nodes.length - 1 ? '<span class="mc-arrow">→</span>' : '')).join('') + '</div>' + cap
    }
    if (view.kind === 'stack') {
      const plates = [...view.items].reverse().map(t => '<div class="mc-plate' + (t === view.hot ? ' hot' : '') + '">' + esc(t) + '</div>').join('') || '<div class="mc-plate ghost">empty</div>'
      return '<div class="mc-stack"><small>' + tx('top', 'cima') + '</small>' + plates + '<small>' + tx('bottom', 'fondo') + '</small></div>' + cap
    }
    if (view.kind === 'queue') {
      const row = view.items.map((t, i) => '<div class="mc-plate' + (i === 0 ? ' hot' : '') + '">' + esc(t) + '</div>').join('') || '<div class="mc-plate ghost">empty</div>'
      return '<div class="mc-queue"><small>' + tx('front', 'frente') + '</small>' + row + '<small>' + tx('back', 'final') + '</small>' + (view.served ? '<b class="mc-served">' + tx('served ', 'atiende ') + esc(view.served) + '</b>' : '') + '</div>' + cap
    }
    if (view.kind === 'buckets') {
      return '<div class="mc-buckets">' + view.buckets.map((bucket, i) => '<div class="mc-bucket' + (i === view.hot ? ' hot' : '') + '"><small>' + i + '</small>' + (bucket.map(x => '<em>' + esc(x.id + ':' + x.n) + '</em>').join('') || '<em class="ghost">·</em>') + '</div>').join('') + '</div>' + cap
    }
    if (view.kind === 'ascii') return '<pre class="mc-ascii">' + esc(view.text) + '</pre>' + cap
    if (view.kind === 'heap') return '<div class="mc-heap"><div class="mc-cells">' + view.items.map(it => '<div class="mc-cell ' + (it.hot ? 'hot' : '') + '"><small>' + it.i + '</small><b>' + esc(it.t) + '</b></div>').join('') + '</div><pre class="mc-ascii">' + esc(view.text) + '</pre></div>' + cap
    if (view.kind === 'compare') {
      return '<div class="mc-versus"><div><b>' + esc(view.left.t) + '</b><strong>' + esc(view.left.n) + '</strong><small>' + esc(view.left.s) + '</small></div><div class="win"><b>' + esc(view.right.t) + '</b><strong>' + esc(view.right.n) + '</strong><small>' + esc(view.right.s) + '</small></div></div>' + cap
    }
    if (view.kind === 'graph') {
      const pos = { A: [48, 78], B: [150, 40], C: [150, 128], D: [252, 78] }
      const edges = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['A', 'D']]
      const lines = edges.map(([a, b]) => {
        const hot = view.hotEdge && view.hotEdge[0] === a && view.hotEdge[1] === b
        return '<line x1="' + pos[a][0] + '" y1="' + pos[a][1] + '" x2="' + pos[b][0] + '" y2="' + pos[b][1] + '"' + (hot ? ' class="hot"' : '') + '/>'
      }).join('')
      const nodes = Object.entries(pos).map(([id, xy]) => {
        const cls = (view.seen?.includes(id) ? 'seen' : '') + (view.hot === id ? ' hot' : '')
        return '<g class="' + cls + '"><circle cx="' + xy[0] + '" cy="' + xy[1] + '" r="16"/><text x="' + xy[0] + '" y="' + (xy[1] + 4) + '">' + id + '</text></g>'
      }).join('')
      const pile = (view.pile || []).map(x => '<span>' + esc(x) + '</span>').join('') || '<em>—</em>'
      return '<div class="mc-graph"><svg viewBox="0 0 300 170" role="img">' + lines + nodes + '</svg><div class="mc-pile"><small>' + esc(view.pileName || '') + '</small>' + pile + '</div></div>' + cap
    }
    return ''
  }

  function paint() {
    const data = run()
    frame = Math.max(0, Math.min(frame, data.frames.length - 1))
    const step = data.frames[frame]
    const vis = document.getElementById('mcVisual')
    if (!vis) return
    vis.innerHTML = draw(step.view)
    document.getElementById('mcWhy').textContent = tx(step.why[0], step.why[1])
    const ops = step.view.ops
    document.getElementById('mcOps').textContent = ops ? ops.n + ' ' + tx(ops.en, ops.es) : ''
    document.getElementById('mcPos').textContent = (frame + 1) + ' / ' + data.frames.length
    ;[...document.getElementById('mcLines').children].forEach((li, i) => li.classList.toggle('on', i === step.line))
    document.getElementById('mcPrev').disabled = frame === 0
    document.getElementById('mcNext').disabled = frame === data.frames.length - 1
    document.getElementById('mcPlay').textContent = timer ? tx('Pause', 'Pausa') : tx('Play', 'Reproducir')
  }

  function show() {
    halt()
    const c = current()
    const saved = load()
    const data = run()
    frame = Math.max(0, Math.min(frame, data.frames.length - 1))
    const step = data.frames[frame]
    const choice = picked == null ? null : c.quiz.choices[picked]
    const main = document.querySelector('main')
    if (!main) return
    main.innerHTML = strip() + '<article class="mc mc-class"><header class="mc-head"><p class="eyebrow">' + tx('Stop', 'Parada') + ' ' + (index + 1) + ' / ' + classes.length + ' · ' + c.minutes + ' min</p><h1>' + tx(c.title[0], c.title[1]) + '</h1><p class="mc-lead">' + tx('Step the code before the lecture. The highlighted line is the one executing. The note under it is why, and why the other structure loses.', 'Recorre el código antes de la lectura. La línea resaltada es la que se ejecuta. La nota de abajo dice por qué, y por qué pierde la otra estructura.') + '</p></header>'
      + '<div class="mc-story">' + c.story.map(([who, en, es]) => '<div class="mc-bubble"><b>' + esc(who === 'You' ? tx('You', 'Tú') : who) + '</b><p>' + esc(tx(en, es)) + '</p></div>').join('') + '</div>'
      + '<section class="mc-lab"><div class="mc-modes">' + c.modes.map(m => '<button type="button" class="' + (m.id === modeId ? 'primary' : 'outline') + '" onclick="masterclass.setMode(\'' + m.id + '\')">' + esc(tx(m.label[0], m.label[1])) + '</button>').join('') + '</div>'
      + '<div class="mc-stage"><div><div id="mcVisual">' + draw(step.view) + '</div><p id="mcOps" class="mc-ops">' + (step.view.ops ? step.view.ops.n + ' ' + tx(step.view.ops.en, step.view.ops.es) : '') + '</p></div>'
      + '<div><ol id="mcLines" class="mc-code">' + data.code.map((line, i) => '<li class="' + (i === step.line ? 'on' : '') + '" onclick="masterclass.jump(' + i + ')"><span>' + esc(line) + '</span></li>').join('') + '</ol></div></div>'
      + '<p id="mcWhy" class="mc-why" aria-live="polite">' + esc(tx(step.why[0], step.why[1])) + '</p>'
      + '<div class="mc-controls"><button type="button" id="mcPrev" class="outline" onclick="masterclass.move(-1)"' + (frame === 0 ? ' disabled' : '') + '>' + tx('Previous line', 'Línea anterior') + '</button><button type="button" id="mcPlay" class="primary" onclick="masterclass.toggle()">' + tx('Play', 'Reproducir') + '</button><button type="button" id="mcNext" class="outline" onclick="masterclass.move(1)"' + (frame === data.frames.length - 1 ? ' disabled' : '') + '>' + tx('Next line', 'Línea siguiente') + '</button><b id="mcPos">' + (frame + 1) + ' / ' + data.frames.length + '</b></div></section>'
      + '<div class="mc-split"><section class="mc-prose">' + c.parts.map(p => '<h2>' + esc(tx(p[0], p[1])) + '</h2><p>' + esc(tx(p[2], p[3])) + '</p>').join('')
      + '<table class="mc-costs"><tbody>' + c.costs.map(row => '<tr><td>' + esc(tx(row[0], row[1])) + '</td><td>' + esc(row[2]) + '</td></tr>').join('') + '</tbody></table></section>'
      + '<aside class="mc-lecture"><p class="eyebrow">' + tx('Assigned lecture', 'Lectura asignada') + '</p><h2>' + esc(c.lecture.book) + '</h2><p>' + esc(c.lecture.edition) + '</p><p class="mc-where">' + esc(c.lecture.where) + '</p><p><b>' + esc(c.lecture.pages) + '</b></p>' + (typeof shelf==='undefined'?'':pdfLink(Object.keys(shelf).find(k=>shelf[k][0]===c.lecture.book)||'G').replace('data-reading=""','data-print="'+(c.lecture.pages.match(/[0-9]+/)?.[0]||'')+'"')) + '<p class="mc-folder">' + tx('Shelf folder', 'Carpeta') + ' <code>' + esc(c.lecture.folder) + '</code></p><h3>' + tx('How to read it', 'Cómo leerlo') + '</h3><ol>' + c.lecture.how.map(s => '<li>' + esc(tx(s[0], s[1])) + '</li>').join('') + '</ol><p class="mc-also">' + esc(c.lecture.also) + '</p></aside></div>'
      + '<section class="mc-quiz"><h2>' + tx('Which answer holds?', '¿Qué respuesta se sostiene?') + '</h2><p>' + esc(tx(c.quiz.q[0], c.quiz.q[1])) + '</p>'
      + c.quiz.choices.map((ch, i) => '<button type="button" class="mc-choice' + (picked === i ? (ch.ok ? ' right' : ' wrong') : '') + '" onclick="masterclass.answer(' + i + ')">' + esc(tx(ch.t[0], ch.t[1])) + '</button>').join('')
      + (choice ? '<p class="mc-because">' + esc(tx(choice.why[0], choice.why[1])) + '</p>' : '')
      + '<div class="mc-jump">' + (c.practiceId != null ? '<button type="button" class="outline" onclick="practice(' + c.practiceId + ')">' + tx('Practice this in the curriculum', 'Practicar esto en el programa') + '</button>' : '')
      + (index < classes.length - 1 ? '<button type="button" class="primary" onclick="masterclass.open(\'' + classes[index + 1].id + '\')">' + tx('Next stop · ', 'Siguiente parada · ') + esc(tx(classes[index + 1].title[0], classes[index + 1].title[1])) + '</button>' : '<p>' + (savedCount(saved) === classes.length ? tx('The route is complete. You can choose a structure from the question, not from habit.', 'La ruta está completa. Puedes elegir una estructura a partir de la pregunta, no del hábito.') : '') + '</p>')
      + '</div></section></article>'
  }

  function savedCount(saved) { return classes.filter(c => saved[c.id]).length }

  function open(id) {
    if (id) {
      const i = classes.findIndex(c => c.id === id)
      if (i >= 0) index = i
    } else {
      const saved = load()
      const next = classes.findIndex(c => !saved[c.id])
      index = next < 0 ? 0 : next
    }
    modeId = classes[index].modes[0].id
    frame = 0
    picked = null
    page = 9
    history.replaceState(null, '', location.pathname + location.search + '#master-' + classes[index].id)
    render()
    scrollTo(0, 0)
  }

  function move(delta) {
    halt()
    frame += delta
    paint()
  }
  function jump(line) {
    halt()
    const hit = run().frames.findIndex(f => f.line === line)
    if (hit >= 0) frame = hit
    paint()
  }
  function toggle() {
    if (timer) { halt(); paint(); return }
    timer = setInterval(() => {
      if (frame >= run().frames.length - 1) { halt(); paint(); return }
      frame++
      paint()
    }, 900)
    paint()
  }
  function setMode(id) {
    if (!current().modes.some(m => m.id === id)) return
    modeId = id
    frame = 0
    picked = null
    show()
  }
  function answer(i) {
    picked = i
    const c = current()
    globalThis.saga?.react?.(c.quiz.choices[i]?.ok ? 'win' : 'retry')
    if (c.quiz.choices[i]?.ok) {
      const saved = load()
      saved[c.id] = 1
      persist(saved)
    }
    show()
  }
  function strip() {
    const saved = load()
    const focus = page === 9 ? index : Math.max(0, classes.findIndex(c => !saved[c.id]))
    const done = savedCount(saved)
    return '<section class="mc mc-strip"><div class="mc-strip-head"><div><p class="eyebrow">' + tx('Ordered route · not a bookshelf', 'Ruta ordenada · no un estante') + '</p><h2>' + tx('Data structures master class', 'Clase magistral de estructuras') + '</h2><p class="mc-lead">' + tx('Nine stops, in the order to learn them. Each stop explains the structure, assigns a chapter and pages, then steps the code against the weaker choice.', 'Nueve paradas, en el orden para aprenderlas. Cada una explica la estructura, asigna un capítulo y páginas, y recorre el código contra la opción más débil.') + '</p></div><div class="mc-score"><b>' + done + '/' + classes.length + '</b><small>' + tx('stops clear', 'paradas listas') + '</small></div></div><ol class="mc-route">'
      + classes.map((c, i) => '<li><button type="button" class="' + (i === focus ? 'on' : '') + (saved[c.id] ? ' done' : '') + '" onclick="masterclass.open(\'' + c.id + '\')"><span>' + String(i + 1).padStart(2, '0') + '</span>' + esc(tx(c.title[0], c.title[1])) + '</button></li>').join('')
      + '</ol></section>'
  }
  function banner() {
    return '<div class="mc mc-banner"><p><b>' + tx('Master class', 'Clase magistral') + '</b> ' + tx('These lessons are the drills. The route above teaches each structure, names the pages, and shows the line that is running.', 'Estas lecciones son los ejercicios. La ruta de arriba enseña cada estructura, indica las páginas y muestra la línea que se ejecuta.') + '</p><button type="button" class="primary" onclick="masterclass.open(\'array\')">' + tx('Start with arrays', 'Empezar por arreglos') + '</button></div>'
  }
  function navButton() {
    return '<button type="button" class="' + (page === 9 ? 'active' : '') + '" onclick="masterclass.open()">' + icon('spark') + tx('Master class', 'Clase magistral') + '</button>'
  }
  function audit() {
    const problems = []
    if (classes.length !== 9) problems.push('count')
    for (const c of classes) {
      if (c.quiz.choices.filter(ch => ch.ok).length !== 1) problems.push('quiz ' + c.id)
      if (!c.lecture.pages.includes('p.')) problems.push('pages ' + c.id)
      for (const m of c.modes) {
        const data = c.play(m.id)
        if (!data.frames.length || !data.code.length) problems.push('empty ' + c.id)
        for (const f of data.frames) {
          if (f.line < 0 || f.line >= data.code.length) problems.push('line ' + c.id + ' ' + f.line)
          if (!f.why[0] || !f.why[1] || !f.view) problems.push('frame ' + c.id)
        }
        const got = [...data.frames].reverse().find(f => f.view.oracle != null)?.view.oracle
        if (got !== m.expect) problems.push(c.id + ' ' + m.id + ' got ' + got)
      }
    }
    return problems
  }
  return { open, show, halt, move, jump, toggle, setMode, answer, strip, banner, navButton, audit }
})()
