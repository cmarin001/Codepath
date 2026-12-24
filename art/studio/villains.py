"""The fourteen bosses of MOTIFF and the small creature that serves each one. Every function returns a Piece that stands on the ground and faces -Y.
Heights: a boss is about 2.4 units tall, a minion about 1."""
from kit import *
MATS.update({'velvet': (.95, 0), 'shell': (.30, 0), 'gem': (.06, 0), 'ink': (.10, 0), 'mirror': (.04, 1), 'ember': (.8, 0)})
R = random.Random

# ---------- shared shapes ----------
def robe(p, profile, colour, folds=9, deep=.10, m=Matrix(), mat='velvet', torn=0, seed=1):
    """A skirt or cloak with folds that deepen towards the hem. profile: (radius, z) from the hem up."""
    n = 96; top = max(z for _, z in profile); low = min(z for _, z in profile); v, f = [], []; r_ = R(seed); cut = [r_.random() for _ in range(n)]
    for i, (r, z) in enumerate(profile):
        k = deep*(1 - (z - low)/(top - low))**.8
        for j in range(n): a = TAU*j/n; q = r*(1 + k*sin(folds*a + .6*sin(3*a))); v.append((q*cos(a), q*sin(a), z + (torn*(cut[j//3*3 % n] - .2) if i == 0 else 0)))
    for i in range(len(profile)-1): f += [(i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j) for j in range(n)]
    c = colour if callable(colour) else (lambda q: mix(rgb(colour), (0, 0, 0), .55*(1 - (q.z - low)/(top - low))))
    return p.add(v, f, mat, c, m, True, .16)
def eye(p, at_, r, colour, tilt=.45, slit=True, lid=None, gaze=0):
    """A lit almond with a slit pupil under a heavy brow."""
    x, y, z = at_; s = 1 if x >= 0 else -1
    p.ball((r*1.25, r*.35, r*.72), 'glow', lambda q: mix(rgb(colour), (1, 1, .9), max(0, .5 - q.length*.6)), at(x, y, z, ry=-s*tilt), level=3, vary=0)
    if slit: p.ball((r*.20, r*.14, r*.60), 'ink', '#08050a', at(x + gaze, y - r*.31, z, ry=-s*tilt*.3), level=2, vary=0)
    if lid: p.ball((r*1.5, r*.55, r*.42), 'velvet', lid, at(x, y - r*.10, z + r*.66, ry=-s*(tilt + .12)), level=3)
def eyes(p, x, y, z, r, colour, **k): [eye(p, (s*x, y, z), r, colour, **k) for s in (-1, 1)]
def claw(p, wrist, tip, r, mat, colour, nail='#1b1420', spread=.10, fingers=4):
    """A hand of thin fingers that reaches from the wrist towards a point."""
    a, b = Vector(wrist), Vector(tip); d = (b - a); side = d.cross(Vector((0, 1, .2))).normalized(); p.ball((r*1.5, r*1.0, r*1.5), mat, colour, at(*a), level=2)
    for i in range(fingers):
        o = side*(i - (fingers-1)/2)*spread; bend = Vector((0, -.05, .06)); p.tube([a + o*.3, a + d*.45 + o + bend, a + d*.8 + o*1.2 + bend*.4], [r*.62, r*.50, r*.36], mat, colour, segs=8); p.tube([a + d*.78 + o*1.2 + bend*.4, a + d*1.08 + o*1.1 - bend*.3], [r*.36, .004], 'shell', nail, segs=6)
def arm(p, pts, radii, mat, colour): p.tube(pts, radii, mat, colour, segs=16); return p
def spikes(p, z, r, n, tall, mat, colour, wide=.05, lean=.25, y=0, jig=0):
    for i in range(n):
        a = TAU*i/n + pi/2; h = tall*(1 + jig*(-1)**i); p.tube([(cos(a)*r, y + sin(a)*r, z), (cos(a)*r*(1 + lean*.5), y + sin(a)*r*(1 + lean*.5), z + h*.6), (cos(a)*r*(1 + lean), y + sin(a)*r*(1 + lean), z + h)], [wide, wide*.6, .004], mat, colour, segs=8)
def vine(p, pts, r, colour, thorns=10, thorn='#d9b48a', seed=1):
    """A bramble: a bent tube with thorns along it."""
    pts = [Vector(q) for q in pts]; p.tube(pts, [r*(1 - .55*i/(len(pts)-1)) for i in range(len(pts))], 'wood', colour, segs=10, vary=.25); g = R(seed)
    for _ in range(thorns): i = g.randrange(len(pts)-1); u = g.random(); a = pts[i].lerp(pts[i+1], u); d = Vector((g.uniform(-1, 1), g.uniform(-1, .3), g.uniform(-.3, 1))).normalized(); p.tube([a, a + d*r*3.2], [r*.55, .002], 'wood', thorn, segs=5)
def crystal(p, m, r, h, colour, tip=.35, sides=6, mat='gem'):
    v = [(r*cos(TAU*k/sides), r*sin(TAU*k/sides), z) for z in (0, h*(1 - tip)) for k in range(sides)] + [(0, 0, h), (0, 0, 0)]; f = [(k, (k+1) % sides, sides + (k+1) % sides, sides + k) for k in range(sides)] + [(sides + k, sides + (k+1) % sides, 2*sides) for k in range(sides)] + [((k+1) % sides, k, 2*sides+1) for k in range(sides)]
    return p.add(v, f, mat, lambda q: mix(rgb(colour), (1, 1, 1), .55*max(0, q.z/h - .35)), m, False, .25)
def gear(p, m, r, thick, colour, teeth=12, mat='metal'):
    n = teeth*4; ring = [r*(1.16 if k % 4 in (1, 2) else 1) for k in range(n)]; v, f = [], []
    for y in (-thick/2, thick/2):
        for q in (.45, 1): v += [((ring[k] if q == 1 else r*q)*cos(TAU*k/n), y, (ring[k] if q == 1 else r*q)*sin(TAU*k/n)) for k in range(n)]
    for a, b in ((0, 1), (1, 3), (3, 2), (2, 0)): f += [(a*n+k, a*n+(k+1) % n, b*n+(k+1) % n, b*n+k) for k in range(n)]
    p.add(v, f, mat, colour, m, False, .12)
    for i in range(5): p.box((r*.10, thick*.6, r*.55), mat, colour, m @ Matrix.Rotation(TAU*i/5, 4, 'Y') @ at(z=r*.27), .01)
def petal(p, m, long, wide, colour, edge, curl=.4, mat='cloth'):
    n = 9; v = [(wide*sin(pi*min(1, .08 + .92*t))**.8*s, -curl*long*t*t + .10*wide*(1 - s*s), long*t) for t in [i/n for i in range(n+1)] for s in (-1, -.5, 0, .5, 1)]; f = [(i*5+j, i*5+j+1, (i+1)*5+j+1, (i+1)*5+j) for i in range(n) for j in range(4)]
    p.add(v, f, mat, lambda q: mix(rgb(colour), rgb(edge), (q.z/long)**1.6), m, True, .12)
def page(p, m, w=.22, h=.30, lines=5, colour='#f3ead4'):
    p.box((w, .008, h), 'matte', colour, m, 0, 2, .012)
    for i in range(lines): p.box((w*.7*(1 - .3*(i % 2)), .004, .010), 'ink', '#2a2030', m @ at(-.02, -.012, h*.32 - i*h*.15), 0)

# ---------- 1. gardens: Thorn Empress ----------
def empress():
    p = Piece('boss'); skin = lambda q: mix(rgb('#9fc7a0'), rgb('#dcefd0'), q.z*.5 + .5)
    for ring, (n, z, long, wide, a, b) in enumerate([(11, .98, 1.05, .30, '#7a1c4d', '#e0559a'), (9, 1.12, .92, .26, '#8f2459', '#f07fb4'), (7, 1.24, .72, .22, '#a83269', '#ffb3d0')]):      # a dress of hanging petals
        for i in range(n): t = TAU*(i + ring*.5)/n; petal(p, at(cos(t)*.13, sin(t)*.13, z, rz=t + pi/2) @ at(rx=2.62 - ring*.12), long, wide, a, b, -.22)
    p.lathe([(.15, 1.05), (.12, 1.22), (.17, 1.45), (.19, 1.55), (.10, 1.64), (.06, 1.70)], 'cloth', '#4c1238'); p.tube([(0, 0, 1.62), (0, -.01, 1.80)], [.055, .05], 'shell', skin)
    p.ball((.17, .165, .205), 'shell', skin, at(0, -.02, 1.94)); p.ball((.085, .09, .08), 'shell', skin, at(0, -.10, 1.82)); eyes(p, .068, -.165, 1.955, .042, '#ffcf3f', tilt=.35, lid='#4a7a55'); p.ball((.045, .02, .012), 'shell', '#8f1f4c', at(0, -.185, 1.835)); p.ball((.016, .03, .03), 'shell', skin, at(0, -.185, 1.89))
    for i in range(9): t = pi*(.02 + .96*i/8); petal(p, at(cos(t)*.13, .06, 1.98 + sin(t)*.13) @ Matrix.Rotation(pi/2 - t, 4, 'Y'), .40 + .10*sin(t), .13, '#b52f74', '#ffd0e4', -.25)
    for s in (-1, 1):
        for j in range(4): vine(p, [(s*.05*j, .03, 2.10), (s*(.12 + .10*j), .0, 2.36 + .04*j), (s*(.10 + .16*j), -.05, 2.62 - .07*j)], .022, '#3c5a34', 5, '#f2d9a8', j+3)
        arm(p, [(s*.17, 0, 1.52), (s*.40, -.05, 1.34), (s*.55, -.28, 1.46)], [.055, .045, .034], 'shell', skin); claw(p, (s*.56, -.30, 1.48), (s*.66, -.44, 1.72), .034, 'shell', skin, '#7a1c4d', .055)
        for j in range(4): vine(p, [(s*(.3 + .1*j), .1, .25), (s*(.75 + .10*j), .15*j - .2, .08), (s*(1.0 + .04*j), -.1 + .2*j, .45 + .12*j), (s*(.86 + .08*j), -.12 + .2*j, .85 + .17*j), (s*(1.08 + .05*j), -.12 + .15*j, 1.10 + .19*j)], .052, '#33502f', 16, '#ecc79a', j+11)
    p.leaves(scatter(p.v[:], p.f[-900:], 160, 5, -1), .085, GREENS, 2); return p
def bud():
    p = Piece('minion'); p.lathe([(.02, 0), (.20, .02), (.26, .10), (.24, .18), (.20, .20)], 'matte', '#8a4a34'); vine(p, [(0, 0, .15), (.05, 0, .34), (0, 0, .50)], .05, '#3f6a38', 9)
    p.ball((.23, .22, .23), 'leaf', '#4f8a48', at(0, 0, .66), .12); [petal(p, at(cos(t)*.10, sin(t)*.10, .78, rz=t + pi/2) @ at(rx=-.35), .26, .10, '#c23a7a', '#ffc2da', -.35) for t in [TAU*i/7 for i in range(7)]]
    eyes(p, .085, -.195, .70, .05, '#ffd84a', lid='#2f5a30'); [p.tube([(x, -.205, .585), (x*.9, -.235, .545 + .02*(i % 2))], [.018, .002], 'shell', '#fff3d6', segs=5) for i, x in enumerate((-.10, -.05, 0, .05, .10))]; p.ball((.13, .03, .03), 'ink', '#2a0c1c', at(0, -.195, .60))
    for s in (-1, 1): vine(p, [(s*.10, 0, .42), (s*.32, -.06, .46), (s*.40, -.12, .66)], .030, '#3f6a38', 6); p.leaves([(Vector((s*.40, -.12, .66)), Vector((s, 0, .5)))]*4, .12, GREENS, 4)
    return p

# ---------- 2. forest: Briar Jack ----------
def jack():
    p = Piece('boss'); bark = '#4a3527'; g = R(4)
    for i in range(16): a = TAU*i/16; vine(p, [(cos(a)*.17, sin(a)*.13, .75), (cos(a+.9)*.24, sin(a+.9)*.18, 1.05), (cos(a+1.9)*.27, sin(a+1.9)*.19, 1.35), (cos(a+2.6)*.10, sin(a+2.6)*.08, 1.62)], .048, bark if i % 3 else '#5d6a35', 6, '#e2bd8c', i)
    for s in (-1, 1):
        vine(p, [(s*.10, 0, .85), (s*.24, -.10, .50), (s*.18, .02, .22), (s*.25, -.10, .02)], .075, bark, 9, seed=20+s); [p.tube([(s*.24, -.06, .05), (s*(.24 + .09*k), -.30, .02)], [.04, .008], 'wood', bark) for k in (-1, 0, 1)]
        vine(p, [(s*.20, 0, 1.52), (s*.52, -.02, 1.40), (s*.60, -.25, 1.12), (s*.55, -.45, 1.22 if s > 0 else 1.05)], .060, bark, 10, seed=30+s); claw(p, (s*.55, -.45, 1.22 if s > 0 else 1.05), (s*.58, -.70, 1.36 if s > 0 else .92), .038, 'wood', bark, '#e2bd8c', .07)
        p.tube([(s*.09, .02, 2.02), (s*.17, .04, 2.32), (s*.30, .02, 2.58), (s*(.46 if s > 0 else .30), -.08, 2.70 if s < 0 else 2.52)], [.055, .085, .065, .008], 'wood', lambda q: mix(rgb('#5a4130'), rgb('#8a6a4a'), g.random()*.4), segs=14, vary=.25); p.tube([(s*.10, -.05, 2.08), (s*.175, -.045, 2.32), (s*.29, -.05, 2.52)], [.02, .042, .006], 'velvet', '#a34a3a', segs=10)
    p.ball((.20, .20, .19), 'wood', lambda q: mix(rgb('#4b3627'), rgb('#7d5d42'), noise.noise(q*4) + .5), at(0, -.04, 1.90), .22, 3); p.ball((.12, .15, .10), 'wood', '#7d5d42', at(0, -.18, 1.83), .15)
    eyes(p, .092, -.205, 1.945, .052, '#ff9a2a', tilt=.5, slit=False); [p.tube([(x, -.315, 1.80 + abs(x)*.35), (x, -.335, 1.755 + abs(x)*.35)], [.015, .002], 'shell', '#fff0cf', segs=5) for x in (-.09, -.055, -.02, .02, .055, .09)]
    for i in range(13): t = -.3 + (pi + .6)*i/12; p.ball((.15, .05, .24), 'leaf', '#39472a', at(cos(t)*.24, .08 + .02*(i % 2), 1.78 + sin(t)*.26, ry=pi/2 - t), .3, 2, 2)      # a hood of dead leaves
    robe(p, [(.46, .62), (.42, .95), (.33, 1.35), (.24, 1.66)], '#4d5a2c', 7, .22, at(0, .10, 0), 'velvet', .5, 3); p.leaves([(Vector((cos(a)*.30, sin(a)*.24, z)), Vector((cos(a), sin(a), .2))) for a, z in [(g.uniform(0, TAU), g.uniform(1.2, 1.7)) for _ in range(150)]], .095, ['#8a3b1e', '#b5652a', '#5d6a35', '#c98b3a'], 6)
    p.tube([(.56, -.60, 1.34), (.57, -.62, 1.12)], .010, 'metal', '#8d7a55'); lamp(p, at(.57, -.62, .92), .11, '#ffb347'); return p
def lamp(p, m, r, colour):
    p.lathe([(r*.9, -r*1.1), (r, -r), (r*.9, -r*.9)], 'metal', '#5a4a34', m); p.ball((r*.62, r*.62, r*.9), 'glow', colour, m, level=3, vary=0); [p.tube([(cos(a)*r*.85, sin(a)*r*.85, -r), (cos(a)*r*.85, sin(a)*r*.85, r)], r*.09, 'metal', '#5a4a34', m, 6) for a in [TAU*k/5 for k in range(5)]]; p.lathe([(r, r*.95), (r*.55, r*1.4), (.01, r*1.7)], 'metal', '#5a4a34', m)
def sprite():
    p = Piece('minion'); g = R(8); p.ball((.24, .22, .26), 'wood', lambda q: mix(rgb('#4b3627'), rgb('#86654a'), noise.noise(q*4) + .5), at(0, 0, .42), .14, 3); [vine(p, [(cos(a)*.24, abs(sin(a))*.2, .3), (cos(a+.5)*.27, abs(sin(a+.5))*.25, .48), (cos(a+1)*.16, abs(sin(a+1))*.16, .66)], .030, '#5d6a35', 5, seed=int(a*9)) for a in [TAU*i/6 for i in range(6)]]
    eyes(p, .095, -.235, .47, .058, '#ff9422', slit=False, tilt=.5); p.ball((.09, .03, .035), 'ink', '#1a0f08', at(0, -.245, .345)); [p.tube([(x, -.265, .37), (x, -.285, .335)], [.014, .002], 'shell', '#fff0cf', segs=5) for x in (-.06, -.02, .02, .06)]
    for s in (-1, 1): vine(p, [(s*.10, 0, .25), (s*.15, -.05, .10), (s*.17, -.12, .01)], .038, '#4a3527', 3); vine(p, [(s*.2, 0, .45), (s*.40, -.08, .42), (s*.46, -.18, .60)], .030, '#4a3527', 5); vine(p, [(s*.07, 0, .64), (s*.14, 0, .85), (s*.30, -.02, .98)], .030, '#6b5038', 4)
    p.leaves([(Vector((g.uniform(-.14, .14), g.uniform(-.1, .1), .66)), Vector((g.uniform(-1, 1), g.uniform(-1, 1), 1))) for _ in range(26)], .13, ['#b5652a', '#8a3b1e', '#6f7d35'], 3); return p

# ---------- 3. valley: the Iron Sexton ----------
def sexton():
    p = Piece('boss'); iron = lambda q: mix(rgb('#3b4048'), rgb('#6f7680'), noise.noise(q*3) + .5); brass = '#c9973f'
    for s in (-1, 1): p.tube([(s*.22, 0, .45), (s*.25, -.02, .22), (s*.25, 0, .10)], [.12, .13, .12], 'metal', iron); p.box((.26, .40, .14), 'metal', iron, at(s*.26, -.07, .07), .04)
    p.lathe([(.60, .30), (.64, .33), (.62, .42), (.52, .62), (.46, .95), (.43, 1.20), (.36, 1.42), (.20, 1.52), (.01, 1.54)], 'metal', lambda q: mix(rgb('#8a5f22'), rgb('#e0b050'), noise.noise(q*2.5)*.7 + .5)); [p.lathe([(r, z), (r+.022, z+.02), (r, z+.05)], 'metal', brass) for r, z in ((.605, .43), (.475, .88), (.435, 1.18))]      # his body is the bell he stole
    for i in range(8): a = TAU*i/8; p.ball(.03, 'metal', brass, at(cos(a)*.56, sin(a)*.56, .56), level=2)
    p.box((.05, .02, .26), 'ink', '#140d08', at(0, -.475, .80, ry=.12), 0); p.box((.05, .02, .18), 'ink', '#140d08', at(.06, -.485, .66, ry=-.5), 0)
    p.lathe([(.23, 1.50), (.25, 1.56), (.24, 1.80), (.19, 1.93), (.01, 1.98)], 'metal', iron); p.box((.34, .08, .055), 'glow', '#ff7a2a', at(0, -.205, 1.745), .02, vary=0); [p.box((.018, .05, .07), 'metal', iron, at(x, -.25, 1.745), 0) for x in (-.10, -.035, .035, .10)]; p.box((.05, .10, .36), 'metal', brass, at(0, -.215, 1.78), .015); [p.ball(.014, 'ink', '#120c0a', at(x, -.235, z), level=1) for x in (-.14, -.09, .09, .14) for z in (1.64, 1.60)]
    p.box((.035, .30, .16), 'metal', brass, at(0, .02, 2.02), .01); 
    for s in (-1, 1):
        p.ball((.23, .22, .20), 'metal', iron, at(s*.50, 0, 1.38)); p.tube([(s*.54, 0, 1.52), (s*.62, 0, 1.78)], [.05, .004], 'metal', brass); arm(p, [(s*.58, 0, 1.30), (s*.74, -.04, 1.02), (s*.70, -.30, .86)], [.10, .085, .10], 'metal', iron); p.ball(.13, 'metal', iron, at(s*.70, -.36, .85))
    p.tube([(.70, -.38, .20), (.70, -.38, 1.95)], .035, 'wood', '#5a3d28'); p.box((.50, .26, .28), 'metal', iron, at(.70, -.38, 1.98), .04); [p.box((.04, .30, .32), 'metal', brass, at(.70 + s*.20, -.38, 1.98), .01) for s in (-1, 1)]
    for i, (x, z) in enumerate(((-.62, .62), (-.72, .52), (-.82, .64))): p.tube([(-.70, -.38, .84), (x, -.42, z + .13)], .008, 'metal', '#777777'); small_bell(p, at(x, -.42, z), .085)
    return p
def small_bell(p, m, r, colour='#e0b050'): p.lathe([(r*1.15, -r*.9), (r*1.05, -r*.75), (r*.80, -r*.2), (r*.68, r*.5), (r*.35, r*.95), (.002, r)], 'metal', colour, m, 28); p.ball(r*.28, 'metal', '#8a5f22', m @ at(z=-r*.95), level=2); p.ball(r*.16, 'metal', colour, m @ at(z=r*1.1), level=2)
def bellkin():
    p = Piece('minion'); small_bell(p, at(z=.52), .34); eyes(p, .12, -.275, .56, .06, '#ff8a2a', lid='#8a5f22'); p.ball((.13, .03, .045), 'ink', '#1c0f06', at(0, -.315, .40)); [p.tube([(x, -.325, .43), (x, -.345, .39)], [.016, .002], 'shell', '#fff0cf', segs=5) for x in (-.08, -.03, .03, .08)]
    for s in (-1, 1): p.tube([(s*.14, 0, .24), (s*.15, -.02, .05)], .045, 'metal', '#4a4f58'); p.ball((.09, .14, .05), 'metal', '#4a4f58', at(s*.15, -.06, .045)); p.tube([(s*.29, 0, .50), (s*.46, -.06, .44), (s*.50, -.16, .60)], [.04, .034, .03], 'metal', '#4a4f58'); p.ball(.055, 'metal', '#6f7680', at(s*.50, -.17, .63))
    p.tube([(.50, -.17, .50), (.50, -.17, .86)], .018, 'wood', '#5a3d28'); p.box((.20, .11, .11), 'metal', '#4a4f58', at(.50, -.17, .88), .02); return p

# ---------- 4. caves: the Prism Warden ----------
PRISM = ['#48d8cf', '#6c8cff', '#b06cf0', '#ff7ab8', '#58e0a0', '#ffd36a']
def warden():
    p = Piece('boss'); g = R(12); rock = lambda q: mix(rgb('#26243f'), rgb('#56527a'), noise.noise(q*3) + .5)
    p.ball((.44, .34, .42), 'matte', rock, at(0, 0, 1.28), .35, 2.4); p.ball((.30, .25, .22), 'matte', rock, at(0, 0, .86), .35, 2.4)
    for s in (-1, 1):
        p.ball((.17, .17, .27), 'matte', rock, at(s*.24, 0, .52), .35, 3); p.ball((.21, .26, .16), 'matte', rock, at(s*.28, -.06, .15), .35, 3); p.ball((.24, .22, .22), 'matte', rock, at(s*.56, 0, 1.46), .35, 3); p.ball((.15, .15, .24), 'matte', rock, at(s*.74, -.08, 1.10), .35, 3); p.ball((.20, .20, .20), 'matte', rock, at(s*.76, -.24, .80), .35, 3)
        for k in range(7): crystal(p, at(s*(.50 + .10*g.random()), .05*g.uniform(-1, 1), 1.56, rx=g.uniform(-.5, .5), ry=s*g.uniform(.0, .9)), g.uniform(.04, .085), g.uniform(.28, .62), g.choice(PRISM))
        for k in range(3): crystal(p, at(s*.76 + (k-1)*.09, -.38, .78, rx=1.9, ry=(k-1)*.3), .04, .26, PRISM[k])
    for k in range(9): a = pi*k/8; crystal(p, at(cos(a)*.24, .16, 1.55 + sin(a)*.10, rx=-.25, ry=pi/2 - a), .06 + .03*sin(a), .42 + .42*sin(a), PRISM[k % 6])
    crystal(p, at(0, -.10, 1.58, rx=.25), .25, .62, '#7f8cf0', .40, 7); p.ball((.15, .05, .11), 'glow', '#7ffff0', at(0, -.37, 1.80, rx=.15), level=3, vary=0); p.ball((.045, .03, .09), 'ink', '#10122a', at(0, -.418, 1.80), level=2); p.ball((.21, .06, .06), 'matte', rock, at(0, -.36, 1.915, rx=.1), .3, 3)
    crystal(p, at(0, -.30, 1.16, rx=.5), .11, .30, '#eaffff', .5, 6, 'glow')
    for k in range(9): a = TAU*k/9; crystal(p, at(cos(a)*1.02, sin(a)*.45, 1.35 + .28*sin(a*2), rx=a, ry=a*2), .035, .17, PRISM[k % 6], .5)
    return p
def bat():
    p = Piece('minion'); p.ball((.19, .18, .20), 'velvet', '#3b3760', at(0, 0, .62), .1); crystal(p, at(-.10, 0, .75, ry=-.25), .06, .30, '#48d8cf'); crystal(p, at(.10, 0, .75, ry=.25), .06, .30, '#b06cf0'); eyes(p, .078, -.17, .65, .055, '#a8fff4', slit=True, lid='#24213f'); [p.tube([(x, -.175, .53), (x, -.185, .47)], [.016, .002], 'shell', '#ffffff', segs=5) for x in (-.04, .04)]
    for s in (-1, 1):
        tips = [(s*.50, 0, .98), (s*.61, .02, .66), (s*.50, .02, .42), (s*.34, .02, .36)]; root = (s*.16, .02, .66); w = (s*.32, .0, .90)
        for t in tips: p.tube([root, w, t], [.025, .020, .006], 'shell', '#6c8cff', segs=6)
        v = [root, w] + tips; p.add(v, [(1, 2, 3), (1, 3, 4), (1, 4, 5), (0, 1, 5)], 'gem', '#5a55b0', smooth=False)
    [crystal(p, at(x, .02, .46, rx=pi), .035, .16, '#ff7ab8') for x in (-.06, .06)]; return p

# ---------- 5. kingdom: the Tithe King ----------
def tithe():
    p = Piece('boss'); g = R(5); skin = lambda q: mix(rgb('#5f7a35'), rgb('#b9c46a'), noise.noise(q*3)*.6 + .4)
    coins(p, 260, .98, .50, 3); robe(p, [(.86, .10), (.80, .40), (.68, .85), (.50, 1.25), (.30, 1.45)], lambda q: mix(rgb('#3d0d24'), rgb('#a02545'), q.z/1.4), 11, .12); 
    for i in range(26): a = -pi/2 + (i/25 - .5)*4.6; p.ball((.13, .10, .11), 'cloth', '#fff4e2', at(cos(a)*.46, sin(a)*.42, 1.36), .2, 4, 3); p.ball(.022, 'ink', '#241a22', at(cos(a)*.56, sin(a)*.52, 1.34), level=1)
    fold = [(-pi/2 + (k/16 - .5)*1.9, 1.22 - .34*(1 - (k/8 - 1)**2)) for k in range(17)]; [p.ball((.045, .03, .045), 'metal', '#f1c04a', at(cos(a)*(.58 + .30*(1.25 - z)), sin(a)*(.58 + .30*(1.25 - z)), z), level=2) for a, z in fold]
    p.lathe([(.001, -.03), (.13, -.03), (.15, 0), (.13, .03), (.001, .03)], 'metal', '#f1c04a', at(0, -.76, .80, rx=pi/2 - .15), 32); p.ball((.07, .04, .07), 'gem', '#e02a4a', at(0, -.79, .80), level=2)
    p.ball((.43, .34, .27), 'shell', skin, at(0, -.10, 1.62), .06, 4); p.ball((.40, .30, .17), 'shell', '#d9d28f', at(0, -.15, 1.52), .05)
    p.tube([(-.36, -.34, 1.60), (-.20, -.46, 1.535), (0, -.48, 1.52), (.20, -.46, 1.535), (.36, -.34, 1.62)], .014, 'ink', '#2c1a14')
    for s in (-1, 1): p.ball((.13, .13, .13), 'shell', skin, at(s*.23, -.16, 1.84)); eye(p, (s*.235, -.275, 1.85), .070, '#ffd84a', tilt=.25, lid='#56702f'); p.ball(.02, 'ink', '#2c3a18', at(s*.05, -.44, 1.66), level=1)
    for _ in range(26): a = g.uniform(-2.8, -.3); p.ball(g.uniform(.015, .035), 'shell', '#7d9440', at(cos(a)*.40, -.10 + sin(a)*.30, g.uniform(1.6, 1.8)), level=2)
    p.lathe([(.235, 1.86), (.25, 1.88), (.245, 1.98), (.25, 2.0)], 'metal', '#f1c04a', at(0, .02, 0)); [p.tube([(cos(a)*.24, .02 + sin(a)*.24, 1.98), (cos(a)*.29, .02 + sin(a)*.29, 2.22)], [.055, .012], 'metal', '#f1c04a', segs=10) or p.ball(.032, 'gem', PRISM[(i*2) % 6] if i % 2 else '#e02a4a', at(cos(a)*.295, .02 + sin(a)*.295, 2.25), level=2) for i, a in enumerate([TAU*k/9 + pi/2 for k in range(9)])]
    for s in (-1, 1): arm(p, [(s*.50, -.05, 1.25), (s*.74, -.25, .95), (s*.56, -.60, .90)], [.15, .14, .09], 'velvet', '#8c1f3e'); p.ball((.10, .10, .08), 'cloth', '#fff4e2', at(s*.58, -.58, .90), .2, 4); claw(p, (s*.52, -.68, .92), (s*.40, -.86, 1.02), .045, 'shell', skin, '#e8d9a0', .07)
    p.ball((.24, .22, .25), 'cloth', '#8a6a3c', at(-.72, -.66, .26), .15); p.lathe([(.07, .46), (.10, .53)], 'cloth', '#8a6a3c', at(-.72, -.66, 0)); [p.lathe([(.001, 0), (.055, 0), (.055, .015), (.001, .015)], 'metal', '#f6cc5a', at(.44 + .01*k, -.84, 1.00 + .02*k, rx=.12*k), 20) for k in range(6)]; return p
def coins(p, n, wide, tall, seed):
    g = R(seed)
    for _ in range(n): a, d = g.uniform(0, TAU), math.sqrt(g.random()); z = max(.01, tall*(1 - d)**1.0*g.uniform(.5, 1)); p.lathe([(.001, 0), (.055, 0), (.058, .008), (.055, .016), (.001, .016)], 'metal', g.choice(['#f6cc5a', '#e3a937', '#ffdf80']), at(cos(a)*d*wide, sin(a)*d*wide*.8, z, rx=g.uniform(-.6, .6), ry=g.uniform(-.6, .6)), 14)
def purse():
    p = Piece('minion'); p.ball((.32, .27, .30), 'cloth', '#7c4a26', at(0, 0, .36), .12, 3); p.lathe([(.16, .60), (.13, .64), (.20, .74)], 'cloth', '#7c4a26'); p.lathe([(.145, .625), (.16, .64), (.145, .655)], 'metal', '#f1c04a'); eyes(p, .11, -.245, .46, .058, '#ffe04a', lid='#4f2d15'); p.ball((.20, .06, .075), 'ink', '#1f0d08', at(0, -.245, .29)); [p.tube([(x, -.285, .345 if i % 2 else .235), (x, -.305, .29)], [.024, .002], 'shell', '#fff0cf', segs=5) for i, x in enumerate((-.15, -.10, -.05, 0, .05, .10, .15))]
    coins(p, 34, .48, .06, 4); [p.lathe([(.001, 0), (.055, 0), (.055, .016), (.001, .016)], 'metal', '#ffdf80', at(x, 0, .76 + abs(x), rx=1.2, rz=x*5), 16) for x in (-.09, .0, .10)]
    for s in (-1, 1): p.tube([(s*.28, 0, .36), (s*.42, -.10, .30), (s*.44, -.20, .42)], [.045, .04, .03], 'cloth', '#7c4a26')
    return p

# ---------- 6. library: the Ink Serpent ----------
def serpent():
    p = Piece('boss'); g = R(3); path_, radii = [], []; n = 150
    for i in range(n):
        t = i/(n-1); a = 1.2 + t*TAU*2.35
        if t < .72: d = .82 - .30*t; path_.append((cos(a)*d, sin(a)*d*.72 + .10, .17 + .62*t)); radii.append(.03 + .165*min(1, t/.18))
        else: u = (t - .72)/.28; b = 1.2 + .72*TAU*2.35 + u*1.6; d = .604*(1-u); path_.append((cos(b)*d, sin(b)*d*.72 + .10*(1-u) - .34*u*u, .616 + 1.42*u - .10*sin(pi*u))); radii.append(.195 - .045*u)
    p.tube(path_, radii, 'ink', lambda q: mix(rgb('#12122a'), rgb('#3a3f8c'), noise.noise(q*4)*.8 + .35), segs=26)
    for i in range(14, n-3, 3): a, b = Vector(path_[i]), Vector(path_[i+1]); d = (b - a).normalized(); up = (Vector((0, 0, 1)) - d*d.z); up = up.normalized() if up.length > .3 else Vector((0, 1, 0)); p.tube([a + up*radii[i]*.9, a + up*(radii[i] + .10) - d*.06], [.035, .003], 'glow' if i % 9 == 5 else 'ink', '#6a78ff', segs=6)
    p.ball((.20, .30, .15), 'ink', '#20224a', at(0, -.44, 2.05, rx=.12), .05); p.ball((.14, .22, .06), 'ink', '#2c2f63', at(0, -.52, 1.90, rx=.40)); p.ball((.10, .16, .02), 'velvet', '#c23a6a', at(0, -.56, 1.935, rx=.35)); eyes(p, .125, -.60, 2.12, .055, '#8affe8', tilt=.55, lid='#16173a')
    for s in (-1, 1):
        p.tube([(s*.08, -.70, 1.99), (s*.075, -.71, 1.86)], [.022, .002], 'shell', '#f3ead4', segs=6); p.tube([(s*.02, -.60, 1.93), (s*.03, -.86, 1.86), (s*.08, -.98, 1.90)], [.014, .010, .003], 'velvet', '#e0457a', segs=6)
        for k in range(4): quill(p, at(s*.13, -.30, 2.10, rx=-.5 - .1*k, ry=s*(.35 + .32*k)), .52 - .05*k, '#e9e2f5' if k % 2 else '#6a78ff')
    for k in range(11): a = TAU*k/11 + .3; page(p, at(cos(a)*(.95 + .15*(k % 3)), abs(sin(a))*.5 + .1, .9 + 1.3*((k*.37) % 1), rx=g.uniform(-.7, .7), ry=g.uniform(-.8, .8), rz=g.uniform(-.7, .7)))
    p.lathe([(.001, .012), (.6, .016), (1.0, .010), (1.12, .0)], 'ink', '#0c0d20', at(0, .05, 0, s=(1.05, .72, 1))); [p.ball((.05*g.uniform(.6, 1.6),)*2 + (.02,), 'ink', '#0c0d20', at(cos(a)*1.25, sin(a)*.85, .01), level=2) for a in [TAU*k/9 for k in range(9)]]; return p
def quill(p, m, long, colour):
    p.tube([(0, 0, 0), (0, .02, long*.5), (0, .08, long)], [.010, .007, .002], 'shell', '#f3ead4', m, 6)
    for s in (-1, 1): v = [(0, 0, long*.2)] + [(s*.075*sin(pi*(.12 + .88*t))**.7, .02 + .06*t*t, long*(.2 + .8*t) + .03) for t in [i/8 for i in range(9)]] + [(0, .08, long)]; p.add(v, [(0, i, i+1) for i in range(1, len(v)-1)], 'matte', colour, m)
def blot():
    p = Piece('minion'); p.lathe([(.44, 0), (.38, .03), (.26, .08), (.24, .20), (.25, .38), (.19, .54), (.08, .66), (.03, .78), (.002, .84)], 'ink', lambda q: mix(rgb('#0c0d20'), rgb('#3a3f8c'), q.z)); eyes(p, .095, -.215, .42, .062, '#8affe8', slit=True); p.ball((.09, .03, .05), 'velvet', '#c23a6a', at(0, -.235, .28))
    for s in (-1, 1): p.tube([(s*.20, 0, .30), (s*.38, -.06, .36), (s*.42, -.12, .22)], [.06, .045, .05], 'ink', '#1a1c40')
    [p.ball((.04, .04, .055), 'ink', '#1a1c40', at(x, y, z), level=2) for x, y, z in ((.42, -.12, .10), (-.30, -.1, .80), (.27, .0, .74), (.46, .05, .52))]; quill(p, at(.05, .02, .62, ry=.5, rx=-.2), .46, '#e9e2f5'); return p

# ---------- 7. guild: Admiral Verdigris ----------
def admiral():
    p = Piece('boss'); g = R(7); cop = lambda q: mix(rgb('#a5562c'), rgb('#4fb49a'), min(1, max(0, noise.noise(q*3.2)*1.5 + .55))); skin = lambda q: mix(rgb('#2f7f74'), rgb('#8fd8bf'), noise.noise(q*4)*.7 + .45)
    for i in range(8):      # he walks on his arms
        a = TAU*i/8 + .2; c, s = cos(a), sin(a)*.8; pts = [(c*.18, s*.18, .60), (c*.45, s*.45, .32), (c*.75, s*.75, .08), (c*1.0, s*1.0, .10), (c*1.08, s*1.08, .30 if i % 2 else .22), (c*.96, s*.96, .38)]; p.tube(pts, [.16, .13, .095, .07, .045, .02], 'shell', skin, segs=14)
        for k in range(5): q = Vector(pts[1]).lerp(Vector(pts[3]), k/4); p.ball((.035, .035, .02), 'shell', '#f0d3b6', at(q.x, q.y, max(.03, q.z - .09)), level=2)
    robe(p, [(.52, .42), (.46, .62), (.36, .95), (.34, 1.20), (.30, 1.42), (.12, 1.52)], lambda q: mix(rgb('#123b46'), rgb('#1f6a72'), q.z*.6), 6, .16); p.lathe([(.355, .94), (.375, .97), (.375, 1.03), (.355, 1.06)], 'metal', '#d8a53c'); [p.ball((.030, .02, .030), 'metal', '#f1c04a', at(s*.12, -.345 + .02*abs(z - 1.2), z), level=2) for s in (-1, 1) for z in (1.12, 1.25, 1.38)]
    p.box((.12, .05, .30), 'cloth', '#efe6cf', at(0, -.30, 1.34), .02); [p.tube([(s*.30, -.12, 1.42), (0, -.36, .98)], [.028, .028], 'metal', '#d8a53c') for s in (1,)]
    p.ball((.25, .24, .27), 'shell', skin, at(0, -.03, 1.72), .05); eyes(p, .115, -.235, 1.77, .058, '#ffc23a', lid='#235f58'); 
    for i in range(9): x = (i - 4)*.05; p.tube([(x, -.23, 1.66), (x*1.4, -.34, 1.50 - .02*(i % 2)), (x*1.7 + .03*sin(i*2), -.33, 1.30 - .05*(i % 3)), (x*2.0 + .06*(-1)**i, -.40, 1.20 - .05*(i % 3))], [.045, .038, .025, .008], 'shell', skin, segs=10)
    p.ball((.52, .16, .17), 'velvet', '#123b46', at(0, -.03, 1.96)); p.ball((.30, .15, .23), 'velvet', '#123b46', at(0, -.03, 2.06)); p.tube([(-.52, -.10, 1.98), (-.25, -.20, 2.12), (0, -.20, 2.26), (.25, -.20, 2.12), (.52, -.10, 1.98)], .022, 'metal', '#f1c04a'); p.ball((.075, .03, .075), 'metal', '#f1c04a', at(0, -.215, 2.08), level=2); quill(p, at(.12, .02, 2.18, ry=.6, rx=-.2), .46, '#f0ece0')
    for s in (-1, 1): p.ball((.17, .16, .08), 'metal', '#d8a53c', at(s*.36, 0, 1.44)); [p.tube([(s*(.30 + .03*k), -.13, 1.42), (s*(.31 + .035*k), -.15, 1.30)], .010, 'metal', '#f1c04a', segs=5) for k in range(6)]; arm(p, [(s*.36, 0, 1.38), (s*.60, -.10, 1.12), (s*.62, -.38, 1.10)], [.10, .085, .075], 'velvet', '#1a5760'); p.lathe([(.085, 0), (.10, .02), (.10, .09), (.085, .11)], 'metal', '#d8a53c', at(s*.62, -.44, 1.10, rx=1.5))
    p.tube([(-.62, -.46, 1.10), (-.60, -.62, 1.20), (-.68, -.66, 1.36), (-.76, -.60, 1.28)], [.055, .045, .03, .008], 'shell', skin); p.tube([(.62, -.46, 1.10), (.62, -.56, 1.14)], .05, 'shell', skin); p.lathe([(.09, 0), (.10, .02), (.09, .03)], 'metal', cop, at(.62, -.58, 1.18, rx=.3)); p.add([(0, 0, 0), (.035, 0, .1), (.05, 0, .55), (0, 0, .92), (-.02, 0, .5), (-.03, 0, .1), (0, -.02, .4), (0, .02, .4)], [(0, 1, 6), (1, 2, 6), (2, 3, 6), (3, 4, 6), (4, 5, 6), (5, 0, 6), (1, 0, 7), (2, 1, 7), (3, 2, 7), (4, 3, 7), (5, 4, 7), (0, 5, 7)], 'metal', cop, at(.62, -.58, 1.20, rx=.25, ry=.25), False); return p
def crab():
    p = Piece('minion'); cop = lambda q: mix(rgb('#a5562c'), rgb('#4fb49a'), min(1, max(0, noise.noise(q*3)*1.5 + .55))); p.ball((.32, .24, .20), 'metal', cop, at(0, 0, .30)); p.lathe([(.33, .26), (.35, .28), (.33, .31)], 'metal', '#d8a53c', at(0, 0, 0, s=(1, .75, 1)))
    for s in (-1, 1):
        p.tube([(s*.10, -.14, .42), (s*.12, -.18, .62)], .022, 'shell', '#8fd8bf'); p.ball(.07, 'shell', '#8fd8bf', at(s*.12, -.18, .66)); eye(p, (s*.12, -.235, .665), .042, '#ffc23a', lid='#235f58'); arm(p, [(s*.28, -.06, .28), (s*.46, -.16, .34), (s*.44, -.26, .50)], [.05, .045, .04], 'metal', cop)
        for k, q in ((-1, .10), (1, .05)): p.tube([(s*.44, -.27, .52), (s*.44 + k*.10, -.30, .62), (s*.44 + k*.02, -.31, .74)], [q*.7, q*.6 + .02, .004], 'metal', cop)
        for k in range(3): p.tube([(s*.24, .08*k - .06, .20), (s*.44, .10*k - .08, .22), (s*.50, .12*k - .10, .01)], [.03, .026, .006], 'metal', cop)
    p.ball((.16, .06, .055), 'velvet', '#123b46', at(0, -.02, .53)); p.ball((.09, .06, .09), 'velvet', '#123b46', at(0, -.02, .56)); return p

# ---------- 8. fortress: the Glass General ----------
def general():
    p = Piece('boss'); glass = lambda q: mix(rgb('#7fb8e8'), rgb('#e2f5ff'), noise.noise(q*3) + .5); gold = '#d8a53c'
    p.ball((.19, .15, .30), 'glow', '#5aa8ff', at(0, 0, 1.20), .3, 3, vary=0)      # nobody is inside, only a cold light
    p.lathe([(.22, .88), (.26, .92), (.23, 1.02), (.36, 1.30), (.38, 1.42), (.30, 1.54), (.12, 1.60)], 'gem', glass, at(0, 0, 0, s=(1, .78, 1))); [p.tube([(0, -.30, 1.56), (s*.20, -.27, 1.28), (0, -.20, .95)], .016, 'metal', gold) for s in (-1, 1)]; crystal(p, at(0, -.30, 1.32, rx=1.3), .06, .12, '#e84a5a')
    for i in range(9): a = TAU*i/9 + .17; p.box((.20, .035, .34), 'gem', glass, at(cos(a)*.28, sin(a)*.24, .72, rz=a + pi/2) @ at(rx=-.28), .02)
    for s in (-1, 1):
        p.lathe([(.10, .06), (.13, .30), (.11, .42), (.14, .55), (.13, .74)], 'gem', glass, at(s*.17, 0, 0)); p.box((.20, .40, .14), 'gem', glass, at(s*.18, -.08, .07), .04); p.ball((.085, .06, .09), 'metal', gold, at(s*.17, -.11, .46)); 
        for k in range(3): p.ball((.24 - .04*k, .21 - .03*k, .11), 'gem', glass, at(s*(.44 + .045*k), 0, 1.54 - .10*k, ry=s*.35))
        crystal(p, at(s*.50, 0, 1.60, ry=s*.45), .05, .34, '#bfe6ff'); p.lathe([(.075, 0), (.10, .14), (.085, .30)], 'gem', glass, at(s*.58, -.03, 1.02, ry=s*.1)); arm(p, [(s*.60, -.03, 1.04), (s*.60, -.22, .94)], [.085, .08], 'gem', glass); p.ball(.095, 'gem', glass, at(s*.60, -.30, .94))
    p.lathe([(.16, 1.60), (.20, 1.66), (.205, 1.84), (.16, 1.98), (.01, 2.04)], 'gem', glass); p.box((.30, .06, .11), 'ink', '#0c1430', at(0, -.175, 1.79), .03); p.box((.07, .06, .20), 'ink', '#0c1430', at(0, -.175, 1.68), .02); eyes(p, .070, -.205, 1.795, .040, '#4ab8ff', slit=False, tilt=.4); p.lathe([(.205, 1.86), (.225, 1.88), (.205, 1.90)], 'metal', gold)
    for i in range(12): t = i/11; petal(p, at(0, -.10 + .28*t, 2.02 - .10*t*t, rx=-.1 - 1.5*t), .36, .045, '#a01f38', '#ff6a7a', -.5)
    p.box((.03, .03, 1.95), 'metal', gold, at(.60, -.36, .98), .01); crystal(p, at(.60, -.36, 1.90), .085, .62, '#dff4ff', .6, 4); p.lathe([(.05, 0), (.10, .03), (.05, .06)], 'metal', gold, at(.60, -.36, 1.86))
    v = [(cos(TAU*k/6 + pi/6)*.30, 0, sin(TAU*k/6 + pi/6)*.38) for k in range(6)]; p.add(v + [(0, -.10, 0)], [(k, (k+1) % 6, 6) for k in range(6)], 'gem', glass, at(-.66, -.42, .92), False); p.tube([v[k % 6] for k in range(7)] + [v[1]]*6, .018, 'metal', gold, at(-.66, -.42, .92)); crystal(p, at(-.66, -.52, .84), .05, .18, '#e84a5a')
    robe(p, [(.60, .06), (.52, .7), (.40, 1.45)], '#26366e', 6, .25, at(0, .34, 0, s=(1, .35, 1))); return p
def soldier():
    p = Piece('minion'); glass = lambda q: mix(rgb('#7fb8e8'), rgb('#e2f5ff'), noise.noise(q*3) + .5); p.lathe([(.20, .16), (.24, .22), (.22, .42), (.12, .48)], 'gem', glass); p.ball((.10, .08, .10), 'glow', '#5aa8ff', at(0, 0, .32), vary=0); p.lathe([(.19, .46), (.24, .54), (.23, .74), (.13, .88), (.01, .91)], 'gem', glass); p.box((.32, .06, .15), 'ink', '#0c1430', at(0, -.200, .67), .04); eyes(p, .080, -.235, .68, .048, '#4ab8ff', slit=False, tilt=.45); p.lathe([(.235, .75), (.255, .77), (.235, .79)], 'metal', '#d8a53c'); petal(p, at(0, 0, .88, rx=-.3), .28, .06, '#a01f38', '#ff6a7a', -.5); petal(p, at(0, .05, .86, rx=-.8), .28, .06, '#a01f38', '#ff6a7a', -.5)
    for s in (-1, 1): p.box((.13, .24, .16), 'gem', glass, at(s*.10, -.04, .08), .03); p.ball((.09, .09, .09), 'gem', glass, at(s*.27, 0, .42)); arm(p, [(s*.29, 0, .38), (s*.36, -.14, .32)], [.05, .05], 'gem', glass)
    p.tube([(.36, -.18, .02), (.36, -.18, .90)], .014, 'metal', '#d8a53c'); crystal(p, at(.36, -.18, .86), .04, .22, '#dff4ff', .6, 4); return p

# ---------- 9. temple: Sister Argent ----------
def argent():
    p = Piece('boss'); silver = '#cfd6de'
    robe(p, [(.66, .0), (.56, .30), (.40, .80), (.30, 1.20), (.32, 1.42), (.16, 1.60)], lambda q: mix(rgb('#3a5560'), rgb('#dfe9ea'), q.z/1.6), 13, .14); robe(p, [(.52, .55), (.42, 1.00), (.36, 1.50), (.27, 1.80), (.21, 2.02), (.05, 2.14)], lambda q: mix(rgb('#1b7a74'), rgb('#eaf5f2'), min(1, q.z/2.1)), 9, .14, at(0, .12, 0), 'cloth', .3)
    p.ball((.20, .15, .24), 'cloth', '#f4f7f5', at(0, -.03, 1.84)); p.ball((.145, .06, .19), 'mirror', '#eef4f8', at(0, -.145, 1.84), level=4, vary=0); p.lathe([(.150, -.02), (.170, 0), (.150, .02)], 'metal', silver, at(0, -.155, 1.84, rx=pi/2, s=(1, 1.3, 1))); eyes(p, .062, -.205, 1.87, .036, '#10a89c', tilt=.3, slit=False); p.tube([(-.045, -.226, 1.775), (.05, -.226, 1.780)], .006, 'ink', '#0f5f5a')
    for i in range(13): a = -.25 + (pi + .5)*i/12; r = .52 + .10*(i % 2); m = at(cos(a)*r, .12, 1.88 + sin(a)*r, ry=pi/2 - a); p.add([(-.05, 0, -.10), (.05, 0, -.12), (.035, 0, .16), (-.02, 0, .20), (0, -.02, .02)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], 'mirror', '#e6f0f5', m, False)
    p.lathe([(.44, -.010), (.455, 0), (.44, .010)], 'metal', silver, at(0, .12, 1.88, rx=pi/2), 64)
    for s in (-1, 1): arm(p, [(s*.28, 0, 1.46), (s*.42, -.14, 1.18), (s*.24, -.38, 1.16)], [.09, .11, .13], 'cloth', '#dfe9ea'); claw(p, (s*.20, -.42, 1.16), (s*.10, -.52, 1.40), .030, 'shell', '#f0ece4', '#1b7a74', .045)
    p.ball((.12, .12, .12), 'mirror', '#f2f8fb', at(0, -.52, 1.52), level=4, vary=0); [p.ball(.012, 'metal', silver, at(.05*sin(i*.9) , -.40 - .02*(i % 2), 1.08 - i*.05), level=2) for i in range(10)]
    p.lathe([(.001, .004), (.95, .006), (.96, 0)], 'mirror', '#a9c6cc', at(0, 0, 0, s=(1, .75, 1)), 64); return p
def ghost():
    p = Piece('minion'); robe(p, [(.27, .10), (.24, .30), (.19, .50), (.10, .62)], lambda q: mix(rgb('#1b7a74'), rgb('#eaf5f2'), q.z/.6), 8, .20, torn=.18, mat='cloth'); p.ball((.24, .05, .28), 'mirror', '#eef4f8', at(0, -.06, .78), level=4, vary=0); p.lathe([(.245, -.03), (.29, 0), (.245, .03)], 'metal', '#d8c07a', at(0, -.05, .78, rx=pi/2, s=(1, 1.17, 1)), 40); eyes(p, .085, -.120, .82, .045, '#4ff0e0', slit=False); p.tube([(-.09, -.112, .69), (0, -.122, .665), (.09, -.112, .69)], .012, 'glow', '#4ff0e0', vary=0); spikes(p, 1.03, .001, 1, .16, 'metal', '#d8c07a', .04, 0, -.05)
    for s in (-1, 1): p.tube([(s*.16, 0, .52), (s*.36, -.10, .50), (s*.42, -.18, .64)], [.06, .05, .012], 'cloth', '#dfe9ea')
    return p

# ---------- 10. labyrinth: the Maze Widow ----------
def widow():
    p = Piece('boss'); dark = lambda q: mix(rgb('#241733'), rgb('#6a4a90'), noise.noise(q*4)*.6 + .4); gold = '#e0ad4a'
    p.ball((.80, .50, .80), 'velvet', dark, at(0, .62, 1.50)); 
    c = Vector((0, .62, 1.50))      # the walls of her labyrinth are drawn on her back
    def line(pts): p.tube([c + Vector((x*.80, -.505*math.sqrt(max(0, 1 - x*x - z*z)), z*.80)) for x, z in pts], .020, 'glow', gold, segs=6, vary=0)
    for k, r in enumerate((.95, .70, .45, .22)): line([(cos(t)*r, sin(t)*r) for t in [(.3 + k*1.3) + (TAU - .7)*i/40 for i in range(41)]])
    [line([(cos(t)*q, sin(t)*q) for q in (r, r + .12, r + .25)]) for t, r in ((.5, .70), (2.4, .45), (3.9, .70), (5.4, .22), (1.5, .22))]
    p.ball((.25, .27, .24), 'velvet', dark, at(0, -.10, 1.00)); p.lathe([(.15, 1.05), (.12, 1.20), (.17, 1.42), (.10, 1.54)], 'velvet', '#3a2455', at(0, -.22, 0)); p.ball((.17, .16, .19), 'shell', '#cbb6dc', at(0, -.26, 1.68)); eyes(p, .070, -.400, 1.695, .040, '#ff4a6a', tilt=.4, lid='#5a3f78'); [eye(p, (s*x, -.385 + x*.25, z), .020, '#ff4a6a', slit=False) for s in (-1, 1) for x, z in ((.045, 1.775), (.105, 1.77))]; p.ball((.05, .02, .012), 'shell', '#5a1a40', at(0, -.415, 1.59)); [p.tube([(s*.025, -.41, 1.585), (s*.02, -.42, 1.545)], [.010, .001], 'shell', '#ffffff', segs=5) for s in (-1, 1)]
    p.ball((.21, .19, .17), 'velvet', '#1a1026', at(0, -.20, 1.80)); p.ball((.13, .13, .15), 'velvet', '#1a1026', at(0, -.12, 2.00)); [p.tube([(s*.05, -.14, 2.02), (s*.30, -.18, 2.16)], [.012, .004], 'metal', gold) for s in (-1, 1)]; robe(p, [(.20, 1.30), (.24, 1.46), (.30, 1.56)], '#6a4a90', 9, .05, at(0, -.20, 0), 'cloth')
    for s in (-1, 1):
        for k in range(4): y = -.22 + .22*k; f = -.75 + .55*k; p.tube([(s*.18, y*.5 - .05, 1.00), (s*(.62 + .05*k), y + f*.35, 1.62 - .08*k), (s*(1.02 + .03*k), y + f*.7, .90), (s*(1.14 - .04*k), y + f, .0)], [.060, .052, .038, .008], 'shell', dark, segs=10); p.ball(.055, 'metal', gold, at(s*(.62 + .05*k), y + f*.35, 1.62 - .08*k), level=2)
        arm(p, [(s*.15, -.24, 1.44), (s*.36, -.36, 1.26), (s*.20, -.58, 1.30)], [.042, .036, .026], 'shell', '#cbb6dc'); claw(p, (s*.19, -.60, 1.31), (s*.13, -.68, 1.44), .024, 'shell', '#cbb6dc', '#5a1a40', .035)
    [p.tube([(-.13, -.70, 1.44), (0, -.74, 1.30 + .05*k), (.13, -.70, 1.44)], .004, 'glow', '#fff0c0', segs=4, vary=0) for k in range(4)]; return p
def spiderling():
    p = Piece('minion'); dark = lambda q: mix(rgb('#2c1c40'), rgb('#7a58a4'), noise.noise(q*4)*.6 + .4); p.ball((.27, .27, .25), 'velvet', dark, at(0, .14, .50)); p.ball((.18, .16, .16), 'velvet', dark, at(0, -.14, .42)); eyes(p, .075, -.285, .44, .052, '#ff4a6a'); [eye(p, (s*.045, -.275, .53), .020, '#ff4a6a', slit=False) for s in (-1, 1)]; [p.tube([(s*.04, -.28, .34), (s*.03, -.30, .27)], [.018, .002], 'shell', '#ffffff', segs=5) for s in (-1, 1)]
    for s in (-1, 1):
        for k in range(4): y = -.16 + .13*k; p.tube([(s*.12, y*.6, .42), (s*(.36 + .02*k), y*1.6, .74 - .04*k), (s*(.52 + .02*k), y*2.4, .0)], [.032, .026, .005], 'shell', dark, segs=8)
    p.tube([(0, .14, .74), (0, .14, 1.05)], .005, 'glow', '#fff0c0', segs=4, vary=0); return p

# ---------- 11. city: the Ash Regent ----------
def ash(q): return mix(rgb('#1b1718'), rgb('#4c4446'), noise.noise(q*3)*.8 + .4)
def regent():
    p = Piece('boss'); g = R(9); robe(p, [(.74, .0), (.62, .35), (.48, .85), (.38, 1.25), (.34, 1.50), (.16, 1.66)], ash, 8, .16, torn=.25, seed=5)
    for i in range(22):      # fire shows through the cracks of the ash
        a = g.uniform(-2.7, -.4); z = g.uniform(.2, 1.2); r = .74 - .28*z; pts = []
        for k in range(5): pts.append((cos(a)*(r + .012), sin(a)*(r + .012), z)); a += g.uniform(-.12, .12); z += g.uniform(.05, .11); r = .74 - .28*z
        p.tube(pts, [.004, .014, .017, .012, .003], 'glow', g.choice(['#ff6a1e', '#ff9a2e', '#ff4a14']), segs=6, vary=0)
    for s in (-1, 1):
        for k in range(9): petal(p, at(s*(.26 + .035*k), .10 + .02*k, 1.58 - .05*k, ry=s*(.35 + .20*k), rx=-.25), .62 - .02*k, .085, '#1b1718', '#6a3426' if k % 2 else '#4c4446', .10, 'velvet')      # wings folded as a mantle
        arm(p, [(s*.34, -.04, 1.46), (s*.56, -.18, 1.14), (s*.44, -.46, 1.12)], [.10, .085, .05], 'velvet', ash); claw(p, (s*.42, -.50, 1.13), (s*.34, -.66, 1.30), .034, 'shell', '#39302f', '#ff7a2a', .055)
    p.ball((.19, .20, .20), 'velvet', ash, at(0, -.06, 1.86)); p.tube([(0, -.22, 1.87), (0, -.42, 1.82), (0, -.54, 1.70)], [.095, .060, .006], 'shell', lambda q: mix(rgb('#2a2324'), rgb('#7a5a40'), .4)); p.tube([(0, -.22, 1.80), (0, -.38, 1.76), (0, -.44, 1.70)], [.065, .035, .005], 'shell', '#2a2324'); eyes(p, .110, -.185, 1.90, .046, '#ff8a2a', tilt=.5, lid='#1b1718')
    p.lathe([(.185, 1.99), (.20, 2.01), (.19, 2.07)], 'metal', '#5a4030', at(0, -.04, 0)); spikes(p, 2.05, .19, 9, .26, 'metal', '#5a4030', .035, .2, -.04, .25); [flame(p, at(cos(a)*.225, -.04 + sin(a)*.225, 2.28 + .06*(i % 2)), .07) for i, a in enumerate([TAU*k/9 + pi/2 for k in range(9)])]
    flame(p, at(0, -.66, 1.42), .15); [p.ball(g.uniform(.008, .018), 'glow', '#ff8a2a', at(g.uniform(-1, 1), g.uniform(-.6, .4), g.uniform(.4, 2.6)), level=1, vary=0) for _ in range(40)]; return p
def flame(p, m, r): p.lathe([(.001, -r*.6), (r*.55, -r*.3), (r*.62, 0), (r*.40, r*.7), (r*.14, r*1.5), (.001, r*2.1)], 'glow', lambda q: mix(rgb('#ffe08a'), rgb('#ff5a14'), max(0, q.z/(r*1.8)) + .15), m, 14, 0)
def crow():
    p = Piece('minion'); p.ball((.21, .24, .25), 'velvet', ash, at(0, .02, .42)); p.ball((.17, .17, .16), 'velvet', ash, at(0, -.10, .68)); p.tube([(0, -.24, .69), (0, -.42, .63)], [.065, .004], 'shell', '#5a4030'); eyes(p, .085, -.225, .73, .042, '#ff8a2a', lid='#1b1718')
    for s in (-1, 1):
        for k in range(5): petal(p, at(s*.17, .05 + .02*k, .56 - .02*k, ry=s*(2.6 - .42*k)), .44 - .03*k, .075, '#1b1718', '#7a3a24', .05, 'velvet')
        p.tube([(s*.08, 0, .22), (s*.09, -.03, .03)], .018, 'shell', '#5a4030'); [p.tube([(s*.09, -.03, .03), (s*.09 + k*.05, -.13, .01)], [.014, .004], 'shell', '#5a4030', segs=6) for k in (-1, 0, 1)]
    flame(p, at(0, -.04, .90), .10); [flame(p, at(x, -.02, .86), .06) for x in (-.09, .09)]; [p.tube([(x, -.215, .30 + abs(x)), (x*.6, -.225, .42), (x*1.2, -.215, .52)], .009, 'glow', '#ff6a1e', segs=5, vary=0) for x in (-.10, .02, .12)]; return p

# ---------- 12. concurrency: the Pale Mechanist ----------
def mechanist():
    p = Piece('boss'); pale = '#efe9df'; brass = '#d0974a'; coat = lambda q: mix(rgb('#122732'), rgb('#2f5f74'), q.z*.6)
    for s in (-1, 1): p.tube([(s*.12, 0, .95), (s*.14, -.03, .50), (s*.14, 0, .08)], [.07, .055, .045], 'shell', '#22323c'); p.ball(.065, 'metal', brass, at(s*.14, -.04, .52)); p.ball((.09, .17, .06), 'ink', '#12181e', at(s*.15, -.06, .055))
    robe(p, [(.42, .50), (.34, .80), (.22, 1.06), (.27, 1.32), (.25, 1.50), (.10, 1.58)], coat, 6, .14); p.box((.20, .04, .42), 'shell', pale, at(0, -.235, 1.28), .02); gear(p, at(0, -.265, 1.26), .10, .03, brass, 10); p.ball(.03, 'glow', '#ffb04a', at(0, -.285, 1.26), level=2, vary=0)
    p.lathe([(.001, -.05), (.23, -.05), (.25, 0), (.23, .04), (.001, .05)], 'shell', pale, at(0, -.05, 1.84, rx=pi/2), 56); p.lathe([(.235, -.03), (.27, 0), (.235, .03)], 'metal', brass, at(0, -.07, 1.84, rx=pi/2), 56)      # his face is a clock
    [p.box((.014, .012, .045 if k % 3 else .07), 'ink', '#22323c', at(cos(a)*.195, -.105, 1.84 + sin(a)*.195, ry=pi/2 - a), 0) for k, a in enumerate([TAU*k/12 for k in range(12)])]; eyes(p, .085, -.115, 1.88, .040, '#ffb04a', tilt=.4); p.tube([(0, -.125, 1.80), (-.11, -.125, 1.735)], [.012, .003], 'ink', '#22323c'); p.tube([(0, -.125, 1.80), (.13, -.125, 1.755)], [.012, .003], 'ink', '#22323c'); p.ball(.02, 'metal', brass, at(0, -.125, 1.80), level=2)
    p.lathe([(.33, 2.06), (.34, 2.075), (.19, 2.09), (.18, 2.42), (.20, 2.44), (.001, 2.45)], 'velvet', '#16242c', at(0, -.03, 0, ry=.08)); p.lathe([(.188, 2.10), (.195, 2.13), (.188, 2.17)], 'cloth', '#b5452e', at(0, -.03, 0, ry=.08)); gear(p, at(.10, -.215, 2.16, ry=.3), .07, .025, brass, 8)
    for k, (z, r1, r2, tool) in enumerate(((1.46, (.52, -.05, 1.62), (.70, -.32, 1.88), 0), (1.40, (.58, -.10, 1.26), (.74, -.42, 1.36), 1), (1.32, (.50, -.10, 1.00), (.60, -.46, .86), 2))):      # six arms, one for each task
        for s in (-1, 1):
            a, b, c = (s*.22, 0, z), (s*r1[0], r1[1], r1[2]), (s*r2[0], r2[1], r2[2]); p.tube([a, b], [.045, .034], 'shell', '#2f5f74'); p.ball(.05, 'metal', brass, at(*b)); p.tube([b, c], [.034, .026], 'shell', pale); claw(p, c, (c[0]*1.06, c[1] - .10, c[2] + .14), .026, 'shell', pale, brass, .042, 3); t = at(c[0]*1.07, c[1] - .12, c[2] + .22)
            if tool == 0: gear(p, t, .14, .04, brass if s > 0 else '#8fa3ad', 11)
            elif tool == 1: p.lathe([(.001, -.02), (.09, -.02), (.10, 0), (.09, .02), (.001, .02)], 'metal', brass, t @ at(rx=pi/2)); p.lathe([(.001, .021), (.08, .021)], 'shell', pale, t @ at(rx=pi/2)); p.box((.008, .01, .06), 'ink', '#222222', t @ at(0, -.03, .02), 0)
            else: p.tube([(0, 0, -.18), (0, 0, .16)], .016, 'metal', '#8fa3ad', t); p.lathe([(.03, 0), (.05, .02), (.05, .06), (.03, .08)], 'metal', '#8fa3ad', t @ at(z=.14))
    p.tube([(0, .20, 1.30), (0, .42, 1.30)], .03, 'metal', brass); [p.lathe([(.09, -.015), (.11, 0), (.09, .015)], 'metal', brass, at(s*.10, .44, 1.30, rx=pi/2)) for s in (-1, 1)]; return p
def windup():
    p = Piece('minion'); brass = '#d0974a'; p.ball((.22, .30, .22), 'metal', brass, at(0, .06, .27)); p.ball((.17, .20, .16), 'metal', '#e0b26a', at(0, -.22, .34)); p.tube([(0, -.38, .32), (0, -.46, .31)], [.06, .03], 'metal', brass); p.ball(.035, 'gem', '#b5452e', at(0, -.47, .32), level=2); eyes(p, .078, -.375, .42, .050, '#ffb02a', lid='#7a4e1c')
    for s in (-1, 1): p.lathe([(.001, -.015), (.12, -.02), (.13, 0), (.12, .02), (.001, .015)], 'metal', brass, at(s*.15, -.13, .54, rx=pi/2, rz=s*.3)); p.lathe([(.001, .022), (.085, .022)], 'shell', '#efe9df', at(s*.15, -.13, .54, rx=pi/2, rz=s*.3)); gear(p, at(s*.22, -.10, .12, rz=pi/2), .11, .05, '#8fa3ad', 9); gear(p, at(s*.22, .22, .12, rz=pi/2), .11, .05, '#8fa3ad', 9)
    p.tube([(0, .10, .45), (0, .10, .68)], .022, 'metal', '#8fa3ad'); [p.lathe([(.07, -.012), (.095, 0), (.07, .012)], 'metal', '#8fa3ad', at(s*.09, .10, .76, rx=pi/2)) for s in (-1, 1)]; p.tube([(0, .34, .26), (.10, .52, .30), (-.06, .62, .52), (.08, .60, .72)], .012, 'metal', '#8fa3ad'); return p

# ---------- 13. trial: Veyr the Unwriter ----------
def veyr():
    p = Piece('boss'); g = R(13); grey = lambda q: mix(rgb('#2b2a33'), rgb('#8b8794'), min(1, max(0, q.z/2.0 + noise.noise(q*2)*.25)))
    robe(p, [(.62, .0), (.52, .40), (.38, .95), (.31, 1.30), (.36, 1.52), (.15, 1.70)], grey, 7, .13); robe(p, [(.70, .02), (.60, .7), (.46, 1.3), (.40, 1.62), (.30, 1.78)], lambda q: mix(rgb('#1b1a22'), rgb('#4c4a58'), q.z*.5), 7, .15, at(0, .20, 0, s=(1.05, .75, 1)))
    p.box((.11, .04, .50), 'cloth', '#efece6', at(0, -.345, 1.30, rx=-.08), .01); [p.ball((.022, .014, .022), 'metal', '#d9b04a', at(.10, -.375 - .02*(1.4 - z), z), level=2) for z in (1.30, 1.10, .90)]
    p.tube([(0, -.02, 1.66), (0, -.03, 1.84)], [.07, .065], 'cloth', '#efece6'); p.ball((.175, .175, .235), 'shell', '#f1ede6', at(0, -.05, 2.00), level=4, vary=.03)      # a face with nothing written on it, except the eyes
    eyes(p, .068, -.208, 2.02, .034, '#ff3b4a', tilt=.28, slit=False); p.tube([(-.055, -.216, 1.90), (.02, -.224, 1.893), (.065, -.214, 1.905)], .005, 'ink', '#2b2a33')
    p.ball((.185, .17, .19), 'cloth', '#cfcbd6', at(0, .03, 2.06), level=4, vary=.05); [p.tube([(x, .10, 2.10), (x*1.15, .19, 1.92), (x*1.3, .22, 1.70)], [.05, .05, .015], 'cloth', '#cfcbd6', segs=10) for x in (-.14, -.09, -.04, .01, .06, .11, .15)]
    p.lathe([(.165, 2.15), (.18, 2.16), (.175, 2.21)], 'metal', '#d9b04a', at(0, -.02, 0)); spikes(p, 2.20, .17, 9, .28, 'metal', '#d9b04a', .028, .12, -.02, .3); crystal(p, at(0, -.20, 2.20), .035, .13, '#ff3b4a')
    arm(p, [(-.30, 0, 1.54), (-.54, -.14, 1.24), (-.38, -.42, 1.16)], [.11, .095, .075], 'velvet', grey); claw(p, (-.36, -.46, 1.17), (-.22, -.52, 1.22), .034, 'shell', '#f1ede6', '#2b2a33', .05); p.box((.46, .06, .58), 'matte', '#77737f', at(-.22, -.56, 1.16, ry=.12, rx=-.15), .01); p.box((.42, .02, .54), 'matte', '#f3ead4', at(-.20, -.595, 1.18, ry=.12, rx=-.15), .004); p.box((.18, .01, .05), 'ink', '#6f1f35', at(-.24, -.62, 1.34, ry=.12, rx=-.15), 0)
    arm(p, [(.32, 0, 1.54), (.60, -.08, 1.40), (.70, -.32, 1.64)], [.11, .09, .07], 'velvet', grey); claw(p, (.71, -.36, 1.67), (.70, -.46, 1.86), .034, 'shell', '#f1ede6', '#2b2a33', .05); quill(p, at(.74, -.50, 1.58, ry=.35, rx=.1), .92, '#17161d'); p.tube([(.74, -.50, 1.60), (.70, -.52, 1.48)], [.014, .002], 'metal', '#d9b04a')
    for i in range(110):      # his cloak is already being erased
        t = g.random()**1.4; a = g.uniform(-.8, .7); s = .075*(1 - t) + .012; p.box((s, s, s), 'velvet' if t < .5 else 'matte', mix_hex('#4c4a58', '#f6f3ee', min(1, t*1.3)), at(.50 + .85*t + .05*g.random(), .15 + .35*sin(a), .15 + 1.6*g.random()*(1 - .3*t) + .3*t, rx=a*t*2, rz=a*t*3), 0)
    for k in range(7): page(p, at(.55 + .20*(k % 4), -.35 + .12*k, .35 + .27*k, rx=g.uniform(-.7, .7), ry=g.uniform(-.9, .9), rz=g.uniform(-.6, .6)), lines=0 if k % 2 else 3)
    return p
def blank_():
    p = Piece('minion'); n = 12; v = [(x*.27*(1 - .10*t), -.06*cos(x*1.4) + .05*sin(t*5 + x), .14 + .74*t + .03*sin(x*4)*(1 - t)) for t in [i/n for i in range(n+1)] for x in [j/4 - 1 for j in range(9)]]; f = [(i*9+j, i*9+j+1, (i+1)*9+j+1, (i+1)*9+j) for i in range(n) for j in range(8)]; p.add(v, f, 'matte', lambda q: mix(rgb('#b9b2bf'), rgb('#fbf6ea'), q.z), vary=.05)
    p.add([(.13, -.075, .87), (.25, -.06, .87), (.25, -.055, .73), (.13, -.12, .74)], [(0, 3, 2)], 'matte', '#d9d0c4', smooth=False); eyes(p, .085, -.090, .60, .050, '#ff3b4a', slit=False); p.tube([(-.09, -.075, .44), (-.03, -.085, .47), (.03, -.085, .43), (.09, -.075, .46)], .010, 'ink', '#2b2a33')
    for s in (-1, 1): p.tube([(s*.25, -.03, .48), (s*.38, -.12, .44), (s*.42, -.20, .56)], [.030, .024, .008], 'ink', '#2b2a33'); p.tube([(s*.10, 0, .16), (s*.11, -.03, .02)], .018, 'ink', '#2b2a33')
    g = R(2); [p.box((.035,)*3, 'matte', '#fbf6ea', at(.28 + g.random()*.25, g.uniform(-.1, .1), .15 + g.random()*.4, rx=g.random()*3), 0) for _ in range(12)]; quill(p, at(-.42, -.20, .46, ry=-.3), .40, '#17161d'); return p

# ---------- 14. observatory: the Star Miser ----------
def star(p, m, r, colour, mat='glow'):
    """A flat star with five points that faces -Y."""
    ring = [(sin(TAU*k/10)*r*(1 if k % 2 == 0 else .45), 0, cos(TAU*k/10)*r*(1 if k % 2 == 0 else .45)) for k in range(10)]; v = ring + [(0, -r*.28, 0), (0, r*.28, 0)]
    p.add(v, [(k, (k+1) % 10, 10) for k in range(10)] + [((k+1) % 10, k, 11) for k in range(10)], mat, colour, m, False, 0)
def key(p, m, h, colour):
    """An old key that hangs from its ring."""
    p.lathe([(h*.13, -h*.03), (h*.20, 0), (h*.13, h*.03)], 'metal', colour, m @ at(rx=pi/2), 24); p.tube([(0, 0, -h*.17), (0, 0, -h)], h*.045, 'metal', colour, m); [p.box((h*.17, h*.05, h*.07), 'metal', colour, m @ at(h*.09, 0, -h*z), .004) for z in (.78, .94)]
def miser():
    p = Piece('boss'); g = R(14); gold = '#e6b04a'; night = lambda q: mix(rgb('#0f1536'), rgb('#3a4c96'), min(1, max(0, q.z/2.1 + noise.noise(q*2)*.2))); skin = lambda q: mix(rgb('#6f7fb0'), rgb('#c9d3ee'), q.z*.6 + .5)
    robe(p, [(.66, .0), (.60, .34), (.46, .86), (.38, 1.22), (.30, 1.46), (.12, 1.62)], night, 9, .12); p.lathe([(.445, 1.02), (.47, 1.06), (.445, 1.10)], 'metal', gold)
    robe(p, [(.60, 1.02), (.54, 1.30), (.40, 1.56), (.17, 1.74)], lambda q: mix(rgb('#5a2f6e'), rgb('#a067b0'), (q.z - 1)*1.2), 8, .10)      # a shawl over a bent back
    for _ in range(46): a = g.uniform(-2.8, -.34); z = g.uniform(.10, .96); r = .66 - .20*z + .035; star(p, at(cos(a)*r, sin(a)*r, z, rz=a + pi/2), g.uniform(.018, .042), g.choice(['#ffe08a', '#fff4d0', '#9fd0ff']))
    p.tube([(0, 0, 1.62), (0, -.13, 1.80)], [.08, .07], 'shell', skin); h = (0, -.20, 1.90); p.ball((.185, .185, .215), 'shell', skin, at(*h), level=4); p.tube([(0, -.36, 1.92), (0, -.50, 1.86), (0, -.50, 1.78)], [.045, .036, .010], 'shell', skin)      # a long nose
    p.ball((.09, .08, .06), 'shell', skin, at(0, -.32, 1.74)); p.tube([(-.07, -.375, 1.80), (0, -.40, 1.785), (.075, -.370, 1.815)], .008, 'ink', '#2a1838'); eye(p, (-.075, -.372, 1.955), .040, '#ffd257', tilt=.30, lid='#4a5688')
    for k, (y, r) in enumerate(((-.40, .085), (-.47, .070), (-.53, .056))): p.lathe([(r*.84, -.03), (r, -.02), (r, .02), (r*.84, .03)], 'metal', gold, at(.085, y, 1.955, rx=pi/2), 32)      # three lenses, one after another
    p.ball((.050, .012, .050), 'glow', '#8fe0ff', at(.085, -.555, 1.955), vary=0); p.ball((.016, .010, .016), 'ink', '#08050a', at(.085, -.572, 1.955), level=2)
    p.lathe([(.205, 2.00), (.225, 2.02), (.21, 2.05)], 'metal', gold, at(0, -.18, 0)); p.lathe([(.205, 2.03), (.17, 2.16), (.10, 2.32), (.045, 2.44), (.001, 2.50)], 'velvet', night, at(0, -.18, 0, rx=0)); star(p, at(0, -.20, 2.55), .10, '#ffe08a'); [star(p, at(sin(a)*.18, -.18 - cos(a)*.18, 2.14 + .04*(i % 2), rz=a), .032, '#fff4d0') for i, a in enumerate((-.9, -.3, .3, .9))]
    [p.tube([(s*.16, -.10, 1.98), (s*.23, -.12, 1.76), (s*.19, -.20, 1.56)], [.05, .045, .008], 'cloth', '#d9def0', segs=10) for s in (-1, 1)]
    arm(p, [(-.30, 0, 1.50), (-.56, -.14, 1.22), (-.46, -.44, 1.12)], [.12, .10, .075], 'velvet', night); claw(p, (-.45, -.48, 1.12), (-.34, -.60, 1.10), .032, 'shell', skin, '#241a3c', .05)      # hugs a jar full of stars
    j = at(-.20, -.60, .84); p.lathe([(.001, 0), (.19, 0), (.22, .05), (.22, .30), (.15, .40), (.15, .43)], 'glass', '#a8d8ff', j, 40); p.lathe([(.15, .42), (.175, .43), (.175, .49), (.001, .50)], 'metal', gold, j, 32); p.lathe([(.225, .015), (.24, .03), (.225, .045)], 'metal', gold, j, 40)
    for _ in range(26): a, r = g.uniform(0, TAU), g.uniform(0, .15); star(p, j @ at(cos(a)*r, sin(a)*r - .05, g.uniform(.05, .32), rz=g.uniform(-.5, .5), ry=g.random()*2), g.uniform(.035, .055), g.choice(['#ffd257', '#fff0b0', '#ffb84a']))
    arm(p, [(.32, 0, 1.52), (.62, -.10, 1.40), (.72, -.34, 1.62)], [.12, .10, .075], 'velvet', night); claw(p, (.72, -.38, 1.65), (.70, -.46, 1.86), .034, 'shell', skin, '#241a3c', .05); p.lathe([(.20, -.014), (.22, 0), (.20, .014)], 'metal', gold, at(.70, -.48, 1.70, rx=pi/2), 40)      # the ring with the twelve keys
    for i in range(12): a = pi + (i - 5.5)*.24; key(p, at(.70 + sin(a)*.21, -.49 - .012*(i % 3), 1.70 + cos(a)*.21, ry=-(a - pi)*.35), .26 + .09*(i % 3), ('#e6b04a', '#c9d2e0', '#d08a52')[i % 3])
    for i in range(9): a = -2.5 + i*.24; star(p, at(cos(a)*(.80 + .05*(i % 2)), sin(a)*.80, .06, rx=-.9, rz=a + pi/2), .075, g.choice(['#ffd257', '#fff0b0']))
    return p
def lens():
    p = Piece('minion'); brass = '#d8a24a'; m = at(0, 0, .56, rx=.10)      # a telescope that learned to walk
    p.lathe([(.001, -.22), (.10, -.22), (.12, -.20), (.12, -.02), (.15, 0), (.15, .20), (.19, .23), (.19, .32), (.165, .32), (.155, .28)], 'metal', brass, m @ at(0, .06, 0, rx=pi/2), 48); [p.lathe([(r, z), (r + .014, z + .012), (r, z + .024)], 'metal', '#f0cc78', m @ at(0, .06, 0, rx=pi/2), 48) for r, z in ((.12, -.12), (.15, .10), (.19, .27))]
    p.ball((.150, .05, .150), 'shell', '#f4f7ff', m @ at(0, -.22, 0), level=4, vary=0); p.ball((.075, .02, .075), 'glow', '#59c8ff', m @ at(.01, -.262, .005), level=3, vary=0); p.ball((.034, .014, .042), 'ink', '#08050a', m @ at(.01, -.284, .005), level=3); p.ball((.013, .008, .013), 'glow', '#ffffff', m @ at(.035, -.295, .035), level=2, vary=0)
    v = [(.172*cos(a)*q, -.25 - .03*(1 - q), .172*sin(a)*q) for q in (1, .55) for a in [pi*k/12 + .12 for k in range(12)]]; p.add(v, [(k, k+1, 13+k, 12+k) for k in range(11)], 'velvet', '#5a3f7a', m)      # a sleepy lid
    p.ball(.06, 'metal', '#8a94b0', at(0, .06, .40)); [p.tube([(0, .06, .40), (x, y, .20), (x*1.25, y*1.15 - .02, .02)], [.032, .026, .020], 'wood', '#7a4a30') or p.ball((.05, .07, .025), 'metal', brass, at(x*1.25, y*1.15 - .04, .025), level=2) for x, y in ((-.20, -.10), (.20, -.10), (0, .30))]
    g = R(5); [p.tube([(s*.14, 0, .56), (s*.30, -.06, .50), (s*.36, -.16, .60)], [.022, .018, .012], 'metal', '#8a94b0') for s in (-1, 1)]; [key(p, at(s*.37, -.18, .66, ry=s*.5), .26, c) for s, c in ((-1, '#e6b04a'), (1, '#c9d2e0'))]
    for _ in range(22): a = g.uniform(0, TAU); p.ball(g.uniform(.010, .026), 'cloth', '#b9b4c8', at(cos(a)*.10, g.uniform(-.1, .24), .705 - .05*abs(cos(a)) + g.uniform(-.01, .02)), level=2)      # the dust it never cleans
    return p

BOSS = [empress, jack, sexton, warden, tithe, serpent, admiral, general, argent, widow, regent, mechanist, veyr, miser]
MINION = [bud, sprite, bellkin, bat, purse, blot, crab, soldier, ghost, spiderling, crow, windup, blank_, lens]
