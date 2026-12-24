"""Vesper, an eared owl with folding wings.
blender -b --factory-startup -P owl.py -- vesper <out.glb> [preview dir]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from quadruped import *
import gear

args = sys.argv[sys.argv.index('--') + 1:]
NAME, OUT = args[0], args[1]
PREVIEW = args[2] if len(args) > 2 else None
reset()
sin, cos, pi, TAU = math.sin, math.cos, math.pi, 2 * math.pi
def n3(p, k, o=0): return noise.noise(Vector((p.x*k + o, p.y*k - o, p.z*k + 2*o)))
fur_mat = material('fur', (1, 1, 1), .85)

# ---------- body: an upright egg, and a head that turns freely on top ----------
s = Sculpt()
s.ball((0, .03, .47), (.265, .245, .31)); s.ball((0, .00, .62), (.245, .225, .26))
s.ball((0, -.07, .55), (.20, .20, .27)); s.ball((0, .14, .36), (.16, .17, .18))
body = s.fuse('body', smooth=10, target=6500)
H = Vector((0, -.03, .985))
s = Sculpt()
s.ball(H, (.275, .245, .225)); s.ball(H + Vector((0, .03, .03)), (.235, .225, .215)); s.ball(H + Vector((0, 0, -.11)), (.225, .21, .14))
def disc(x):
    s.ball(H + Vector((x*.105, -.135, .000)), (.145, .105, .150))
    s.limb([(x*.05, H.y - .205, H.z + .115, .034), (x*.13, H.y - .165, H.z + .155, .032)])      # brow running into the tuft
s.both(disc); s.ball(H + Vector((0, -.185, -.045)), (.045, .06, .10))
head = s.fuse('headSkin', smooth=8, target=6500)
EX, EY, EZ, ER = .102, -.226, .985, .074

def coat_body(p, n):
    w = n3(p, 7)*.03 + n3(p, 19)*.012; front = smoothstep(.02, -.10, p.y + w)
    # soft bars across a pale breast, mottled back
    bars = smoothstep(.40, .75, .5 + .5*sin(p.z*58 + w*34 + abs(p.x)*9)) * smoothstep(.15, .35, .5 + .5*sin(p.x*46 + w*40))
    pale = front * smoothstep(.27, .19, abs(p.x) + w)
    fleck = smoothstep(.12, .38, n3(p, 24, 3))
    return max(.75*(1 - front), .4*smoothstep(.62, .80, p.z)), pale * (1 - .75*bars), 0, max(bars * front * .9, fleck * (1 - front))
def coat_head(p, n):
    w = n3(p, 8)*.02 + n3(p, 22)*.008; ax = abs(p.x); front = smoothstep(-.10, -.16, p.y)
    d = math.sqrt((ax - EX)**2 + ((p.z - EZ)*.95)**2) + w*.4
    rays = .5 + .5*sin(math.atan2(p.z - EZ, ax - EX)*26 + w*30)
    dish = front * smoothstep(.142, .128, d)
    rim = front * smoothstep(.126, .140, d) * smoothstep(.172, .156, d) * smoothstep(.02, .05, ax)
    brow = front * smoothstep(.045, .030, abs(p.z - EZ - .088 - ax*.38)) * smoothstep(.17, .13, ax)
    chin = front * smoothstep(.075, .05, ax) * smoothstep(EZ - .06, EZ - .10, p.z)
    fleck = smoothstep(.10, .36, n3(p, 26, 5)) * (1 - dish)
    return .8*smoothstep(EZ + .06, EZ + .16, p.z + w), max(brow, chin, dish * (.80 - .30*rays*smoothstep(.05, .11, d))), rim * (1 - brow), fleck * (1 - brow)
def down(k):
    def f(p, n):
        eye = min((p - Vector((x*EX, EY - .035, EZ))).length for x in (1, -1)); beak = (p - Vector((0, -.27, .94))).length
        return k * smoothstep(.060, .125, eye) * smoothstep(.03, .09, beak), .66 + .34*smoothstep(-1, .4, n.z)
    return f
for o, coat, k in ((body, coat_body, .85), (head, coat_head, .75)):
    o.data.materials.append(fur_mat); paint(o, coat, down(k))

# ---------- feathers ----------
def feather(root, tip, width, out, coat, thick=.005, rows=9, bend=.02):
    """A flat vane with a rounded end, facing 'out'. coat(t, u) returns the four masks along and across it."""
    root, tip, out = Vector(root), Vector(tip), Vector(out).normalized()
    along = tip - root; side = along.cross(out).normalized(); out = side.cross(along).normalized()
    if out.dot(Vector(root) - Vector((0, 0, root.z))) < 0: out = -out
    v, f, info, cols = [], [], [], 5
    for back in (0, 1):
        for r in range(rows + 1):
            t = r / rows; w = width * (.45 + .55*smoothstep(0, .35, t)) * math.sqrt(max(0, 1 - max(0, (t - .62)/.38)**2.4))
            for c in range(cols):
                u = c/(cols - 1)*2 - 1
                v.append(root + along*t + side*(u*w) + out*(bend*sin(pi*t) + .010*(1 - u*u) + (-thick if back else thick)))
                info.append((t, u))
    n = (rows + 1)*cols
    for b in (0, 1):
        for r in range(rows):
            for c in range(cols - 1):
                a = b*n + r*cols + c; q = (a, a + 1, a + cols + 1, a + cols); f.append(q if b else tuple(reversed(q)))
    for r in range(rows):
        for c, flip in ((0, 0), (cols - 1, 1)):
            a = r*cols + c; q = (a, a + cols, a + cols + n, a + n); f.append(q if flip else tuple(reversed(q)))
    o = mesh_object('feather', v, f, fur_mat)
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    at = {i: q for i, q in enumerate(info)}; col = o.data.color_attributes.new('Coat', 'FLOAT_COLOR', 'POINT'); uv = o.data.uv_layers.new(name='Fur')
    for i, q in at.items(): col.data[i].color = coat(*q)
    for l in o.data.loops: uv.data[l.index].uv = (0, .80 + .20*at[l.vertex_index][0] - .10*(abs(at[l.vertex_index][1]) < .1))
    o.data.color_attributes.active_color = col; o.data.color_attributes.render_color_index = 0
    return o
def flight(t, u):       # barred, dark tipped
    return .55, .55*smoothstep(.55, .8, .5 + .5*sin(t*30 + 1)) * (t < .86), 0, max(smoothstep(.5, .75, .5 + .5*sin(t*30 + 4)), .7*(t > .92))
def covert(t, u): return .9, .75*smoothstep(.80, .92, t)*(abs(u) < .7), 0, .55*(abs(u) < .2) + .4*smoothstep(.7, .5, t)
def join(name, parts):
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts: p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); parts[0].name = name
    return parts[0]
rigid, FAN = [], 5
SHOULDER, WRIST = (.225, -.045, .735), (.272, .015, .50)
pivots = [WRIST, (.272, .00, .54), (.268, -.012, .60), (.258, -.028, .665), (.244, -.038, .710)]
for x, S in ((1, 'L'), (-1, 'R')):
    def m(p): return (p[0]*x, p[1], p[2])
    for k in range(FAN):
        px, py, pz = pivots[k]; parts = []
        for i in range(3):
            q = k*3 + i                       # 0 is the outermost, longest feather
            tip = (.172 + .070*(q/14), .275 - .010*q, .135 + .021*q)
            if k == 0: tip = (.150 + .014*i, .270 - .030*i, .110 + .012*i)
            parts.append(feather(m((px - .004*k, py + .012*i, pz + .012*i)), m(tip), .046, (x, .15, 0), flight, bend=.045))
        rigid.append((join('fan%d%s' % (k, S), parts), 'fan%d%s' % (k, S)))
    parts = [ball_object('blade', m((.250, .000, .625)), (.036, .085, .155), fur_mat)]
    paint(parts[0], lambda p, n: (.8, 0, 0, 0), lambda p, n: (0, .9))
    for row, (z0, z1, count, out) in enumerate(((.56, .40, 6, .294), (.635, .49, 6, .298), (.70, .57, 5, .288), (.755, .645, 4, .270))):
        for i in range(count):
            y = -.075 + .175*i/(count - 1)
            parts.append(feather(m((out - .030, y*.75, z0)), m((out, y*1.05 + .030, z1)), .034, (x, 0, .1), covert, rows=6, bend=.014))
    rigid.append((join('wing' + S, parts), 'wing' + S))
rigid.append((join('tailFan', [feather((.018*i, .215, .335), (.050*i, .385 - .012*abs(i), .085), .042, (0, 1, .5), flight, bend=.01) for i in range(-3, 4)]), 'tail1'))

# ---------- face ----------
dark, white, iris = material('dark', (.018, .012, .02), .25), material('shine', (1, 1, 1), .1), material('iris', (.95, .42, .04), .15)
horn, claw = material('beak', (.36, .30, .24), .4), material('claw', (.07, .06, .07), .4)
for x, side in ((1, 'L'), (-1, 'R')):
    c, yaw = Vector((x*EX, EY, EZ)), x*.26
    rigid += [(ball_object('eyeDark' + side, c, ER, dark), 'eye' + side), (cap('iris' + side, c, ER*1.012, .92, iris, yaw=yaw), 'eye' + side),
              (cap('pupil' + side, c, ER*1.028, .50, dark, yaw=yaw), 'eye' + side)]
    rigid += [(shine('shineA' + side, c, ER, (.022, -.063, .028), .0165, white, yaw), 'eye' + side), (shine('shineB' + side, c, ER, (-.019, -.066, -.021), .008, white, yaw), 'eye' + side)]
    lid = cap('lid' + side, c, ER*1.09, 1.45, fur_mat, yaw=yaw, pitch=-2.25, segs=24); paint(lid, lambda p, n: (.5, .35, 0, 0), lambda p, n: (0, .85)); rigid.append((lid, 'lid' + side))
    tuft = [feather((x*(.105 + .018*i), -.115 + .014*i, 1.135 - .006*i), (x*(.185 + .030*i), -.075 + .030*i, 1.345 - .045*i), .030, (0, -1, .2), lambda t, u: (.7, .5*(u < -.3), .8*smoothstep(.2, .6, t), 0), rows=7, bend=-.012) for i in range(3)]
    rigid.append((join('tuft' + side, tuft), 'ear' + side))
    leg = ball_object('shank' + side, (x*.105, .00, .175), (.066, .072, .130), fur_mat); paint(leg, lambda p, n: (0, .75, 0, .5*smoothstep(.5, .8, .5 + .5*sin(p.z*70))), lambda p, n: (.4, .85)); foot = [leg]
    for dx, dy, r in ((-.050, -.130, .019), (0, -.155, .020), (.050, -.130, .019), (.0, .085, .017)):
        a, b = Vector((x*.105 + dx*.25, -.005 + dy*.15, .050)), Vector((x*.105 + dx, dy, .022))
        foot.append(gear.tube('toe', [a, a.lerp(b, .5) + Vector((0, 0, .008)), b], [r*1.05, r, r*.9], material('toe', (.80, .66, .46), .7)))
        foot.append(gear.tube('claw', [b, b + Vector((dx*.12, math.copysign(.026, dy), .004)), b + Vector((dx*.2, math.copysign(.044, dy), -.016))], [r*.62, r*.42, .002], claw, 6))
    rigid.append((join('leg' + side, foot), 'foot' + side))
rigid.append((gear.tube('beak', [(0, -.255, .972), (0, -.292, .955), (0, -.318, .920), (0, -.316, .882), (0, -.302, .862)], [.024, .030, .025, .013, .002], horn, 12), 'head'))

# A big head on a small body, like the other companions.
NAPE, BIG = Vector((0, -.02, .82)), 1.15
def grow(p): return NAPE + (Vector(p) - NAPE) * BIG
for o in [head] + [o for o, b in rigid if b[:3] in ('hea', 'ear', 'eye', 'lid')]:
    for v in o.data.vertices: v.co = grow(v.co)

# ---------- skeleton ----------
bones = {'root': ((0, 0, 0), (0, 0, .15), None, False), 'hips': ((0, .06, .26), (0, .04, .44), 'root', True), 'spine': ((0, .04, .44), (0, .02, .60), 'hips', True),
 'chest': ((0, .02, .60), (0, 0, .78), 'spine', True), 'neck': ((0, 0, .78), (0, -.01, .86), 'chest', True), 'head': ((0, -.01, .86), (0, -.02, 1.15), 'neck', True),
 'tail1': ((0, .20, .34), (0, .36, .10), 'hips', True)}
for x, S in ((1, 'L'), (-1, 'R')):
    bones['ear'+S] = (grow((x*.11, -.11, 1.13)), grow((x*.18, -.07, 1.32)), 'head', True)
    for k in ('eye', 'lid'): bones[k+S] = (grow((x*EX, EY, EZ)), grow((x*EX, EY - .1, EZ)), 'head', True)
    bones['wing'+S] = ((x*SHOULDER[0], *SHOULDER[1:]), (x*WRIST[0], *WRIST[1:]), 'chest', True)
    for k in range(FAN): bones['fan%d%s' % (k, S)] = ((x*pivots[k][0], *pivots[k][1:]), (x*pivots[k][0], pivots[k][1] + .05, pivots[k][2] - .12), 'wing'+S, True)
    bones['foot'+S] = ((x*.105, 0, .06), (x*.105, -.12, .02), 'root', True)
rig = Rig(bones)
for o, _ in rigid: o.select_set(False)
TRUNK = ('hips', 'spine', 'chest')
for b in bones:
    if b not in TRUNK: rig.o.data.bones[b].use_deform = False
rig.skin(body)
for b, v in bones.items(): rig.o.data.bones[b].use_deform = v[3]
rig.attach(head, 'head')
for o, b in rigid: rig.attach(o, b)
gear.dress(body, rig, Vector((0, -.01, .785)), (0, .10, 1), -.03, .56, grow((0, -.03, 1.20)), .145, Vector((0, -.42, 0)), .030, head)

# ---------- movement ----------
def wing(S, a=0, flap=0, reach=0):
    """a: 0 folded, 1 open. flap lifts the open wing. reach swings it forward."""
    x = 1 if S == 'L' else -1
    rig.turn('wing'+S, y=-x*(1.42*a + flap), z=x*(-reach))
    for k, open_ in enumerate((.10, .48, .88, 1.22, 1.46)): rig.turn('fan%d%s' % (k, S), x=open_*a)
def wings(a=0, flap=0, reach=0): wing('L', a, flap, reach); wing('R', a, flap, reach)
def foot(S, x=0, y=0, z=0, p=0): rig.shift('foot'+S, (x, y, z)); rig.turn('foot'+S, x=p)
def feet(y=0, z=0, p=0):
    for S in 'LR': foot(S, 0, y, z, p)
def lids(a):
    for S in 'LR': rig.turn('lid'+S, x=a*2.25)
def tufts(a): rig.turn('earL', x=a, y=a*.5); rig.turn('earR', x=a, y=-a*.5)
def look(x=0, z=0, y=0): rig.turn('neck', x=x*.3, z=z*.35, y=y*.2); rig.turn('head', x=x*.7, z=z*.65, y=y*.8)
def blink(t, at=.5, w=.022): return max(0, 1 - abs(t - at)/w)
def hold(t, stops):
    """Owls turn the head in quick moves and then stay still. stops: [(time, value), ...]"""
    v = stops[0][1]
    for (t0, a), (t1, b) in zip(stops, stops[1:]):
        if t >= t0: v = a + (b - a)*smoothstep(t1 - .05, t1, t)
    return v
def gait(t, phase, stride, lift, duty):
    u = (t + phase) % 1
    if u < duty: return -stride/2 + stride*u/duty, 0
    v = (u - duty)/(1 - duty); return stride/2 - stride*v*v*(3 - 2*v), lift*sin(pi*v)
def squat(a, lean=0): rig.shift('hips', (0, .02*a, -.12*a)); rig.turn('hips', x=.16*a + lean)

def idle(t):
    rig.shift('hips', (0, 0, .006*sin(TAU*2*t))); rig.turn('chest', x=.012*sin(TAU*2*t))
    look(.04, hold(t, [(0, 0), (.14, .95), (.38, -.70), (.62, -1.25), (.86, 0), (1, 0)]), hold(t, [(0, 0), (.20, .16), (.40, 0), (.70, -.20), (.86, 0), (1, 0)])); lids(max(blink(t, .28), blink(t, .75)))
def sit(t):
    """Perched and fluffed up, eyes half closing now and then."""
    squat(.35); rig.turn('chest', x=.016*sin(TAU*2*t))
    look(.05, hold(t, [(0, 0), (.22, .60), (.50, -.65), (.80, 0), (1, 0)]), hold(t, [(0, 0), (.55, .22), (.72, 0), (1, 0)])); lids(max(.12, blink(t, .15, .03), .75*blink(t, .64, .10)))
def walk(t):
    for S, ph in (('L', 0), ('R', .5)):
        y, z = gait(2*t, ph, .17, .055, .64); foot(S, 0, y, z, .9*z/.055*.4)
    rig.shift('hips', (.022*sin(TAU*2*t), 0, -.02 + .012*cos(TAU*4*t))); rig.turn('hips', x=.10, y=.10*sin(TAU*2*t), z=.10*sin(TAU*2*t)); look(-.06 + .05*sin(TAU*4*t)); wings(.05)
def beat(t, n, up=.75): return up*sin(TAU*n*t)
def flying(t, n, lean, lift):
    f = beat(t, n); rig.shift('hips', (0, 0, lift - .045*sin(TAU*n*t))); rig.turn('hips', x=lean); wings(1, f - .02, .10*cos(TAU*n*t)); look(-lean*.85)
    feet(.13, lift + .02, .95); rig.turn('tail1', x=.35)
def run(t): flying(t, 2, .62, .15)
def crouch(t):
    a = smoothstep(0, .4, t); squat(a, .10*a); look(-.20*a); wings(.22*a + .10*a*sin(TAU*3*t)*smoothstep(.35, .5, t)*smoothstep(1, .85, t))
def jump(t): flying(t, 3, .45 - .35*smoothstep(.5, 1, t), .03)
def fall(t):
    """Gliding down on open wings with the feet reaching for the ground."""
    rig.turn('hips', x=.12); wings(1, .30 + .06*sin(TAU*t)); look(.18); feet(-.05, .02, -.25); rig.turn('tail1', x=.45)
def land(t):
    a = smoothstep(0, .18, t)*smoothstep(1, .35, t); squat(a); wings(1 - smoothstep(.05, .85, t), .35*(1 - t)); lids(.3*a)
def groom(t):
    """Preening under a lifted wing."""
    k = smoothstep(0, .12, t)*smoothstep(1, .88, t); n = sin(TAU*6*t); squat(.25)
    wing('L', .30*k, .16*k); rig.turn('neck', z=.45*k, x=.18*k); rig.turn('head', z=(1.15 + .05*n)*k, x=(.52 + .07*n)*k, y=-.12*k); lids(.6*k)
def sleep(t):
    squat(.55); rig.turn('chest', x=.03 + .02*sin(TAU*t)); rig.turn('neck', x=.22); rig.turn('head', x=.26 + .02*sin(TAU*t), y=.10); lids(1); tufts(.25)
def type_(t):
    squat(.4); a, b = max(0, sin(TAU*4*t)), max(0, -sin(TAU*4*t)); foot('L', 0, -.05, .045*a, -.2*a); foot('R', 0, -.05, .045*b, -.2*b); look(.42 + .05*sin(TAU*4*t)); lids(.10)
def think(t): squat(.2); look(.05, .12*sin(TAU*t), 1.05*smoothstep(.05, .25, t)*smoothstep(1, .72, t)); lids(blink(t, .5, .04))
def sad(t): squat(.55); rig.turn('chest', x=.12 + .015*sin(TAU*t)); rig.turn('neck', x=.30); rig.turn('head', x=.36 + .03*sin(TAU*t)); lids(.45 + .5*blink(t, .5, .06)); tufts(.75); wings(.10)
def win(t):
    h = abs(sin(TAU*t)); rig.shift('hips', (0, 0, .20*h - .05*(1 - h))); feet(0, .19*h, .3*h); wings(1, beat(t, 4, .6)); look(-.12*h, 0, .20*sin(TAU*t)); lids(.12)
def play(t):
    """High five with the right wing."""
    k = smoothstep(0, .2, t)*smoothstep(1, .82, t); hit = smoothstep(.34, .44, t)*smoothstep(.66, .52, t); squat(.25)
    wing('R', .30*k); rig.turn('wingR', x=(-2.60 + .40*hit)*k, z=-.95*k); rig.turn('chest', y=-.08*k); look(.02, 0, .20*k); lids(.55*hit)
def turn(t):
    for S, ph in (('L', 0), ('R', .5)):
        y, z = gait(4*t, ph, .08, .05, .55); foot(S, 0, y if S == 'L' else -y, z)
    rig.shift('hips', (0, 0, .012*sin(TAU*8*t))); rig.turn('hips', x=.05, y=.06*sin(TAU*4*t)); wings(.30, .12*sin(TAU*4*t)); look(0, .55)
def beg(t):
    """As tall as an owl gets, both wings open."""
    k = smoothstep(0, .14, t)*smoothstep(1, .87, t); rig.shift('hips', (0, -.01*k, .045*k)); rig.turn('hips', x=-.10*k); wings(k, (.42 + .10*sin(TAU*3*t))*k, .12*k); look(.10*k, .45*sin(TAU*t)*k); lids(max(blink(t, .35), blink(t, .7)))
def bat(t):
    """Nudging a toy with one foot."""
    k = max(0, sin(TAU*2*t))**.7; squat(.2); rig.turn('hips', y=.10*k); foot('R', 0, -.17*k, .06*k, -.5*k); look(.46, -.14*sin(TAU*2*t)); wings(.12*k)
def scratch(t): k = smoothstep(0, .15, t)*smoothstep(1, .85, t); squat(.2); rig.turn('hips', y=.14*k); foot('R', .02*k, -.13*k, (.30 + .03*sin(TAU*8*t))*k, -1.1*k); look(.42*k, 0, -.30*k); lids(.7*k)
def piano(t):
    a, b = max(0, sin(TAU*4*t)), max(0, -sin(TAU*4*t)); squat(.3); wing('L', .35, .10 + .14*a, .9); wing('R', .35, .10 + .14*b, .9); look(.30 + .06*sin(TAU*2*t), 0, .12*sin(TAU*t)); lids(.35)
def stretch(t):
    """One wing and the leg below it, then settle."""
    k = smoothstep(0, .3, t)*smoothstep(1, .72, t); wing('L', k, -.30*k); foot('L', .05*k, .12*k, .02*k, .6*k); rig.shift('hips', (-.03*k, 0, -.02*k)); rig.turn('hips', y=-.12*k); look(0, -.3*k, .1*k); lids(.8*k)
CLIPS = [('idle', 6, idle), ('walk', 1, walk), ('run', .5, run), ('crouch', .8, crouch), ('jump', .7, jump), ('fall', .8, fall), ('land', .6, land),
 ('sit', 6, sit), ('groom', 4, groom), ('sleep', 4, sleep), ('type', 2, type_), ('think', 2.5, think), ('sad', 4, sad), ('win', 1.2, win),
 ('play', 2, play), ('bat', 1.6, bat), ('scratch', 1.4, scratch), ('piano', 2, piano), ('stretch', 3, stretch), ('turn', 1.6, turn), ('beg', 4, beg)]
if PREVIEW:
    import preview
    preview.sheet(rig, PREVIEW, NAME, CLIPS)
else:
    for name, sec, fn in CLIPS: rig.clip(name, sec, fn, 1 if sec <= .8 else 2)
    if os.environ.get('BLEND'): bpy.ops.wm.save_as_mainfile(filepath=os.environ['BLEND'], compress=True)      # the editable source
    export(OUT)
    print('EXPORTED', OUT, os.path.getsize(OUT), 'verts', sum(len(o.data.vertices) for o in bpy.data.objects if o.type == 'MESH'))
