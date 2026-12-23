"""The garden mouse. Same coat masks, export and clip system as the companions, so the page treats it like one of them.
blender -b --factory-startup -P mouse.py -- <out.glb>      BLEND=<file> also keeps the editable source"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [here, os.path.join(here, '..', 'pets')]
from quadruped import *
OUT = sys.argv[sys.argv.index('--')+1]; S = .30      # sculpted at cat size, then made small
sin, cos, pi, TAU = math.sin, math.cos, math.pi, 2*math.pi
H = Vector((0, -.50, .52))
TAIL = [(0, .50, .22), (0, .78, .15), (0, 1.06, .10), (0, 1.32, .13), (0, 1.56, .24), (0, 1.74, .42)]

def silhouette_and_anatomy():
    s = Sculpt()
    s.ball((0, .16, .34), (.29, .36, .30), (-.12, 0, 0)); s.ball((0, -.12, .37), (.235, .28, .245)); s.ball((0, .28, .27), (.27, .24, .22))      # pear body, heavy behind
    s.limb([(0, -.22, .42, .20), (0, -.40, .49, .185)])
    s.ball(H + Vector((0, .03, .03)), (.215, .22, .20)); s.limb([(*(H + Vector((0, -.12, -.02))), .150), (*(H + Vector((0, -.24, -.055))), .092), (*(H + Vector((0, -.335, -.065))), .046)])
    def pair(x):
        s.ball(H + Vector((x*.105, -.10, -.05)), (.105, .125, .098))      # cheeks full of seeds
        s.limb([(x*.13, -.24, .30, .078), (x*.135, -.27, .15, .046), (x*.13, -.31, .055, .036)]); s.ball((x*.13, -.355, .032), (.042, .066, .030))
        for t in (-.026, 0, .026): s.ball((x*.13 + t, -.412, .024), (.014, .030, .016))
        s.ball((x*.205, .20, .22), (.105, .175, .170)); s.limb([(x*.23, .22, .12, .060), (x*.225, .10, .040, .040)]); s.ball((x*.225, .06, .032), (.050, .125, .030))
        for t in (-.032, 0, .032): s.ball((x*.225 + t, -.055, .024), (.016, .038, .017))
    s.both(pair); return s.fuse('body', voxel=.017, smooth=7, target=6500)
def coat(o):
    def masks(p, n):
        w = noise.noise(p*7)*.03; ax = abs(p.x); head = p.y < -.36 and p.z > .34
        belly = smoothstep(.27, .17, p.z + w) if not head else smoothstep(.475, .415, p.z + w - .06*smoothstep(-.70, -.82, p.y))
        return smoothstep(.36, .56, p.z + w) * (.7 + .3*cos(ax*9)), belly, smoothstep(.10, .05, p.z), 0
    def fur(p, n):
        tip = (p - (H + Vector((0, -.375, -.055)))).length; eye = min((p - (H + Vector((x*.125, -.165, .055)))).length for x in (1, -1))
        return .62*max(0, (.80 + .22*smoothstep(-.1, .3, p.y) - .55*smoothstep(.13, .04, p.z)) * smoothstep(.05, .17, tip) * smoothstep(.075, .15, eye) * (1 - .35*smoothstep(-.55, -.75, p.y))), .66 + .34*smoothstep(-1, .5, n.z)
    o.data.materials.append(material('fur', (1, 1, 1), .85)); paint(o, masks, fur)
def ring_tube(name, pts, radii, mat, segs=9):
    v, f = [], []
    for i, p in enumerate(pts):
        d = (Vector(pts[min(i+1, len(pts)-1)]) - Vector(pts[max(i-1, 0)])).normalized(); a = d.cross(Vector((1, 0, 0))).normalized(); b = d.cross(a)
        for k in range(segs): q = TAU*k/segs; v.append(Vector(p) + (a*cos(q) + b*sin(q))*radii[i])
    for i in range(len(pts)-1):
        for k in range(segs): f.append((i*segs+k, i*segs+(k+1) % segs, (i+1)*segs+(k+1) % segs, (i+1)*segs+k))
    f.append(tuple(range(segs))[::-1]); f.append(tuple((len(pts)-1)*segs + k for k in range(segs))); return mesh_object(name, v, f, mat)
def round_ear(name, x, inner, mat):
    """A thin round cup with a rolled edge."""
    R, N, v, f = .150*(.80 if inner else 1), 28, [], []
    for side in ((0,) if inner else (0, 1)):
        o = len(v); v.append(Vector((0, .040 - .010*side - (.006 if inner else 0), 0)))
        for r in range(1, 7):
            t = r/6
            for k in range(N):
                a = TAU*k/N; roll = .012*smoothstep(.75, 1, t); v.append(Vector((cos(a)*R*t*(.92 + .08*sin(a)), .040*(1 - t*t) - roll - side*.012*(1 - t**6) * -1 - (.006 if inner else 0), sin(a)*R*t*1.06)))
        for k in range(N): f.append((o, o+1+k, o+1+(k+1) % N) if not side else (o, o+1+(k+1) % N, o+1+k))
        for r in range(5):
            for k in range(N):
                a, b = o+1+r*N+k, o+1+r*N+(k+1) % N; q = (a, a+N, b+N, b); f.append(q if not side else q[::-1])
    m = Matrix.Translation(H + Vector((x*.165, .035, .235))) @ Matrix.Rotation(x*.42, 4, 'Z') @ Matrix.Rotation(x*.30, 4, 'Y') @ Matrix.Rotation(-.12, 4, 'X')
    return mesh_object(name, [m @ q for q in v], f, mat)

reset(); body = silhouette_and_anatomy(); stage('anatomy'); coat(body); stage('coat', 'mouse')
pink = material('coral', (.86, .42, .40), .55); dark = material('dark', (.012, .009, .012), .12); shine_ = material('shine', (1, 1, 1), .1); furm = bpy.data.materials['fur']
rigid = []
for x, T in ((1, 'L'), (-1, 'R')):
    c = H + Vector((x*.120, -.140, .056)); yaw = x*.62
    rigid += [(ball_object('eyeDark'+T, c, .062, dark), 'eye'+T), (shine('shineA'+T, c, .062, (.016, -.054, .029), .017, shine_, yaw), 'eye'+T), (shine('shineB'+T, c, .062, (-.015, -.059, -.019), .0075, shine_, yaw), 'eye'+T)]
    lid = cap('lid'+T, c, .067, 1.30, furm, yaw=yaw, pitch=-2.75, segs=22); paint(lid, lambda p, n: (.6, 0, .3, 0), lambda p, n: (0, .8)); rigid.append((lid, 'lid'+T))
    e = round_ear('ear'+T, x, False, furm); paint(e, lambda p, n: (.9, 0, .5, 0), lambda p, n: (.10, .9)); rigid += [(e, 'ear'+T), (round_ear('earIn'+T, x, True, pink), 'ear'+T)]
rigid.append((ball_object('nose', H + Vector((0, -.383, -.050)), (.027, .020, .021), pink), 'head'))
rigid.append((whiskers([(H + Vector((x*.035, -.320 + .012*i, -.062 - .010*(i % 2))), H + Vector((x*(.27 - .02*i), -.27 + .05*i, .03 - .045*i))) for x in (1, -1) for i in range(4)], shine_, True), 'head'))
fine = []      # a tapering tail in many rings
for i in range(len(TAIL)-1):
    for k in range(4): fine.append(Vector(TAIL[i]).lerp(Vector(TAIL[i+1]), k/4))
fine.append(Vector(TAIL[-1]))
for _ in range(3): fine = [fine[0]] + [(a + b*2 + c)/4 for a, b, c in zip(fine, fine[1:], fine[2:])] + [fine[-1]]
tail_o = ring_tube('tailSkin', fine, [.040*(1 - i/len(fine))**.8 + .008 for i in range(len(fine))], pink)

bones = {'root': ((0, 0, 0), (0, 0, .15), None, False), 'hips': ((0, .20, .30), (0, .42, .28), 'root', True), 'spine': ((0, .20, .30), (0, -.04, .36), 'hips', True),
 'chest': ((0, -.04, .36), (0, -.26, .42), 'spine', True), 'neck': ((0, -.26, .42), (0, -.40, .49), 'chest', True), 'head': ((0, -.40, .49), (0, -.80, .47), 'neck', True)}
for i in range(5): bones['tail%d' % (i+1)] = (TAIL[i], TAIL[i+1], 'tail%d' % i if i else 'hips', True)
for x, T in ((1, 'L'), (-1, 'R')):
    bones['ear'+T] = (tuple(H + Vector((x*.12, .03, .13))), tuple(H + Vector((x*.20, .03, .36))), 'head', True); c = H + Vector((x*.122, -.150, .058))
    for b in ('eye', 'lid'): bones[b+T] = (tuple(c), (c.x, c.y-.1, c.z), 'head', True)
    bones['arm'+T] = ((x*.13, -.22, .30), (x*.135, -.215, .165), 'chest', True); bones['fore'+T] = ((x*.135, -.215, .165), (x*.13, -.31, .060), 'arm'+T, True); bones['paw'+T] = ((x*.13, -.31, .060), (x*.13, -.40, .020), 'fore'+T, True)
    bones['thigh'+T] = ((x*.20, .24, .26), (x*.225, .10, .165), 'hips', True); bones['shin'+T] = ((x*.225, .10, .165), (x*.225, .19, .055), 'thigh'+T, True); bones['foot'+T] = ((x*.225, .19, .055), (x*.225, .00, .020), 'shin'+T, True)
    bones['pawCtl'+T] = (*bones['paw'+T][:2], 'root', False); bones['footCtl'+T] = (*bones['foot'+T][:2], 'root', False)
for o in bpy.data.objects:      # down to mouse size, all at once
    for q in o.data.vertices: q.co *= S
stage('face-and-tail', 'mouse')
bones = {k: (tuple(Vector(a)*S), tuple(Vector(b)*S), p, d) for k, (a, b, p, d) in bones.items()}
rig = Rig(bones); FACE = [b for b in bones if b[:3] in ('ear', 'eye', 'lid')]
for o in bpy.data.objects: o.select_set(False)
for b in FACE + ['tail%d' % i for i in range(1, 6)]: rig.o.data.bones[b].use_deform = False
rig.skin(body)
for b in FACE + ['tail%d' % i for i in range(1, 6)]: rig.o.data.bones[b].use_deform = True
for o, b in rigid: rig.attach(o, b)
for i in range(5): tail_o.vertex_groups.new(name='tail%d' % (i+1))      # the tail bends smoothly from bone to bone
n = 9
for i in range(len(fine)):
    u = i/(len(fine)-1)*5 - .5; a = max(0, min(4, math.floor(u))); b = min(4, a+1); w = max(0, min(1, u - a))
    for k in range(n):
        for g, q in ((a, 1-w), (b, w)):
            if q > 0: tail_o.vertex_groups['tail%d' % (g+1)].add([i*n+k], q, 'ADD')
tail_o.parent = rig.o; tail_o.modifiers.new('Armature', 'ARMATURE').object = rig.o
for T in 'LR': rig.ik('fore'+T, 'pawCtl'+T); rig.follow('paw'+T, 'pawCtl'+T); rig.ik('shin'+T, 'footCtl'+T); rig.follow('foot'+T, 'footCtl'+T)

stage('rig', 'mouse')
def plant(kind, T, x=0, y=0, z=0, pitch=0):
    name = {'f': 'paw', 'h': 'foot'}[kind]; head, tl = Vector(bones[name+T][0]), Vector(bones[name+T][1]); arm = Matrix.Rotation(pitch, 3, 'X') @ (head - tl)
    rig.turn(name+'Ctl'+T, x=pitch); rig.shift(name+'Ctl'+T, Vector((x, y, z))*S + tl + arm - head)
def feet():
    for T in 'LR': plant('f', T); plant('h', T)
def shift(v): rig.shift('hips', Vector(v)*S)
def look(x=0, z=0, y=0): rig.turn('neck', x=x*.4, z=z*.4); rig.turn('head', x=x*.6, z=z*.6, y=y)
def tail(lift=0, sway=.1, t=0, k=1):
    for i in range(5): rig.turn('tail%d' % (i+1), x=lift if i < 2 else -lift*.4, z=sway*sin(TAU*t*k - i*.8))
def lids(a):
    for T in 'LR': rig.turn('lid'+T, x=a*2.75)
def ears(a=0, f=0): rig.turn('earL', x=a+f); rig.turn('earR', x=a-f*.5)
def blink(t, at, w=.02): return max(0, 1 - abs(t-at)/w)
def gait(t, ph, stride, lift, duty):
    u = (t+ph) % 1
    if u < duty: return -stride/2 + stride*u/duty, 0, .3*smoothstep(.8*duty, duty, u)
    v = (u-duty)/(1-duty); e = v*v*(3-2*v); return stride/2 - stride*e, lift*sin(pi*v), .3*(1-smoothstep(0, .35, v))
def idle(t):
    """The nose never rests."""
    feet(); q = sin(TAU*14*t)*smoothstep(.1, .2, (t*2) % 1); shift((0, 0, .008*sin(TAU*3*t))); look(.10*sin(TAU*t) + .035*q, .35*sin(TAU*t)*abs(sin(pi*t))); tail(.02, .14, t); lids(max(blink(t, .32), blink(t, .8))); ears(0, .25*blink(t, .5, .03))
def scurry(t):
    for kind, T, ph in (('h', 'L', 0), ('h', 'R', .12), ('f', 'L', .48), ('f', 'R', .60)): y, z, p = gait(t, ph, .30, .07, .40); plant(kind, T, 0, y, z, p)
    c = sin(TAU*t); shift((0, 0, -.02 + .035*sin(TAU*t + 1))); rig.turn('hips', x=.10*c); rig.turn('spine', x=-.13*c); look(-.02 + .09*c); tail(.16, .06, t); ears(.35)
def up_pose(k):
    """Standing on the two back feet, front paws together."""
    feet(); shift((0, .05*k, .10*k)); rig.turn('hips', x=-.62*k); rig.turn('spine', x=-.22*k); rig.turn('chest', x=-.10*k); rig.turn('neck', x=.40*k); rig.turn('head', x=.42*k)
    for T, x in (('L', 1), ('R', -1)): plant('f', T, -x*.055*k, -.02*k, .36*k, .7*k)
def alert(t): up_pose(1); q = sin(TAU*12*t); rig.turn('head', x=.42 + .04*q, z=.40*sin(TAU*t)); tail(-.05, .10, t); ears(-.1, .1*sin(TAU*2*t)); lids(blink(t, .45))
def nibble(t):
    up_pose(.85); c = sin(TAU*7*t); rig.turn('head', x=.52 + .05*c)
    for T, x in (('L', 1), ('R', -1)): plant('f', T, -x*.085, -.06, .38 + .012*c, .5)
    tail(0, .10, t); lids(max(.15, blink(t, .6)))
def startle(t):
    k = smoothstep(0, .12, t)*smoothstep(1, .55, t); hop = max(0, sin(pi*min(1, t/.5)))
    for T in 'LR': plant('f', T, 0, -.03*k, .16*hop, 0); plant('h', T, 0, .03*k, .14*hop, 0)
    shift((0, 0, .16*hop)); look(-.25*k); tail(.22*k, .3*k, t, 3); ears(-.3*k)
def bow(t):
    k = smoothstep(0, .25, t)*smoothstep(1, .75, t); up_pose(1); rig.turn('spine', x=-.22 + .45*k); rig.turn('head', x=.42 + .30*k); tail(0, .2, t, 2); lids(.7*k); ears(.15*k)
CLIPS = [('idle', 4, idle), ('scurry', .32, scurry), ('alert', 3, alert), ('nibble', 2, nibble), ('startle', .6, startle), ('bow', 2, bow)]
for name, sec, fn in CLIPS[:1]: rig.o.animation_data_create(); alert(.2); stage('pose', 'mouse')
for name, sec, fn in CLIPS: rig.clip(name, sec, fn, 1 if sec < 1 else 2)
if os.environ.get('BLEND'): bpy.ops.wm.save_as_mainfile(filepath=os.environ['BLEND'], compress=True)
export(OUT, 1); print('EXPORTED', OUT, os.path.getsize(OUT))
