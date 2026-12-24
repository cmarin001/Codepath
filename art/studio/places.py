"""The fourteen places of MOTIFF, each a stage seen from its road, and the pieces its board is paved with.
A place is about 40 units deep: the road runs from the camera (y = -8) towards +Y. A tile fills one unit."""
from villains import *
G = {}      # pieces of the garden are built once and copied
def strokes(p, pts, r, colour): [p.tube([a, b], r, 'glow', colour, segs=8, vary=0) for a, b in zip(pts, pts[1:])]; [p.ball(r, 'glow', colour, at(*q), level=2, vary=0) for q in pts]
def copy(name, make, m):
    if name not in G: o = make(); G[name] = o; o.hide_render = True
    o = bpy.data.objects.new(name, G[name].data); bpy.context.collection.objects.link(o); o.matrix_world = m; return o
def land(low, high, rough=.35, road=None, wide=1.3, flat=False, seed=0):
    """Rolling ground with a worn road in the middle."""
    p = Piece('land'); nx, ny = 150, 130; v = []
    for j in range(ny+1):
        y = -9 + 60*(j/ny)**1.7
        for i in range(nx+1):
            u = 2*i/nx - 1; x = u*(9 + y*.9 + 9); away = min(1, max(0, (abs(x - 1.2*sin(y*.16)) - wide)/3)); v.append(Vector((x, y, 0 if flat else away*(rough*(1.5*noise.noise(Vector((x*.23, y*.23, seed))) + .4*noise.noise(Vector((x*.9, y*.9, seed)))) + away*max(0, abs(x) - 5)*.10))))
    f = [(j*(nx+1)+i, j*(nx+1)+i+1, (j+1)*(nx+1)+i+1, (j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]; a, b, c = rgb(low), rgb(high), rgb(road or high)
    def colour(q): t = noise.noise(q*.8)*.6 + .5; away = min(1, max(0, (abs(q.x - 1.2*sin(q.y*.16)) - wide + .5*noise.noise(q*1.6))/.5)); return mix(mix(c, tuple(k*.75 for k in c), noise.noise(q*2.5) + .4), mix(a, b, t), away)
    p.add(v, f, 'matte', colour); return p.done()
def orb(x, y, z, r, colour): p = Piece('orb'); p.ball(r, 'glow', colour, at(x, y, z), vary=0); return p.done()
def hills(y, tall, colour, seed, n=60, wide=60, jag=1):
    """A far line of hills, cut out like stage scenery."""
    p = Piece('hills'); v = []
    for i in range(n+1): x = (i/n - .5)*wide; v += [(x, y, -1), (x, y, tall*(.55 + .5*noise.noise(Vector((x*.12*jag, seed, 0))) + .22*noise.noise(Vector((x*.4*jag, seed, 3)))))]
    p.add(v, [(2*i, 2*i+2, 2*i+3, 2*i+1) for i in range(n)], 'matte', lambda q: mix(tuple(k*.6 for k in rgb(colour)), rgb(colour), q.z/tall)); return p.done()
def tower(p, m, r, h, wall, roof, lit='#ffc772', flag=None, windows=3, mat='matte'):
    p.lathe([(r*1.12, 0), (r, .15*r), (r*.94, h*.82), (r*1.12, h*.86), (r*1.14, h)], mat, wall, m, 24, .2); p.lathe([(r*1.3, h), (r*.7, h + r*1.3), (.01, h + r*2.9)], 'cloth', roof, m, 24, .2)
    for i in range(windows): p.box((r*.30, .06, r*.55), 'glow', lit, m @ Matrix.Rotation((i - 1)*.6, 4, 'Z') @ at(0, -r*1.0, h*(.35 + .2*(i % 3))), .02, vary=0)
    if flag: p.tube([(0, 0, h + r*2.8), (0, 0, h + r*4)], r*.05, 'metal', '#c9973f', m); p.add([(0, 0, h + r*4), (r*1.2, .1, h + r*3.75), (0, 0, h + r*3.4)], [(0, 1, 2)], 'cloth', flag, m, False)
def banner(p, m, w, h, colour, trim='#d8a53c'):
    n = 8; v = [(x*w/2, -.05*sin(t*6 + x), -h*t - (.12*h*(1 - abs(x)) if t == 1 else 0)) for t in [i/n for i in range(n+1)] for x in (-1, -.5, 0, .5, 1)]; p.add(v, [(i*5+j, i*5+j+1, (i+1)*5+j+1, (i+1)*5+j) for i in range(n) for j in range(4)], 'cloth', colour, m); p.tube([(-w*.6, 0, 0), (w*.6, 0, 0)], w*.05, 'metal', trim, m); p.ball((w*.2, .02, w*.2), 'metal', trim, m @ at(0, -.08, -h*.45), level=2)
def column(p, m, r, h, colour, trim=None, broken=0):
    n = 40; prof = [(r*1.4, 0), (r*1.4, r*.3), (r*1.1, r*.5)] + [(r, r*.6), (r*.88, h - r*.9)] + ([(r*1.1, h - r*.8), (r*1.4, h - r*.4), (r*1.45, h)] if not broken else [(r*.5, h - r*.3), (.01, h - r*.2)]); p.lathe(prof, 'matte', colour, m, n, .25)
    for k in range(12): a = TAU*k/12; p.tube([(cos(a)*r*.99, sin(a)*r*.99, r*.7), (cos(a)*r*.88, sin(a)*r*.88, h - r)], r*.06, 'matte', colour, m, 6)
    if trim: [p.lathe([(r*1.12, z), (r*1.2, z + r*.08), (r*1.12, z + r*.16)], 'metal', trim, m, n) for z in (r*.5, h - r*.95) if not broken or z < h/2]
def books(p, m, w, g, h=.42):
    x = -w/2
    while x < w/2 - .06:
        t = g.uniform(.045, .11); k = h*g.uniform(.7, 1); p.box((t*.92, .26, k), 'cloth', g.choice(['#8a2f2a', '#2f5a7a', '#3f6b4a', '#b5823a', '#5a3a6e', '#c9b48a', '#7a3a2a', '#24485a']), m @ at(x + t/2, 0, k/2, ry=g.uniform(-.06, .06)), .01); p.box((t*.95, .27, .015), 'metal', '#d8b060', m @ at(x + t/2, 0, k*.75), 0) if g.random() < .4 else None; x += t
def shelf(p, m, w, h, g):
    p.box((w, .10, h), 'wood', '#3a2015', m @ at(0, .2, h/2), .02)
    for s in (-1, 1): p.box((.12, .46, h + .2), 'wood', '#6b3f28', m @ at(s*w/2, 0, h/2), .03)
    n = int(h/.56)
    for k in range(n + 1): p.box((w, .44, .07), 'wood', '#6b3f28', m @ at(0, 0, k*h/n), .02); books(p, m @ at(0, -.04, k*h/n + .04), w - .2, g) if k < n else None
def gable(p, m, w, d, h, wall, roof, lit='#ffc772', g=None):
    p.box((w, d, h), 'matte', wall, m @ at(z=h/2), .02, 2, .02); r = h*.7; v = [(-w*.6, -d*.6, h), (w*.6, -d*.6, h), (w*.6, d*.6, h), (-w*.6, d*.6, h), (0, -d*.6, h + r), (0, d*.6, h + r)]; p.add(v, [(0, 4, 5, 3), (1, 2, 5, 4), (0, 1, 4), (2, 3, 5), (0, 3, 2, 1)], 'cloth', roof, m, False, .25)
    for x in (-w*.25, w*.25):
        for z in ((h*.35, h*.72) if h > 1.2 else (h*.5,)): p.box((w*.17, .05, h*.17), 'glow', lit, m @ at(x, -d*.5, z), .01, vary=0); p.box((w*.21, .04, h*.21), 'wood', '#5a3d28', m @ at(x, -d*.49, z), .01)
    p.box((w*.2, .06, h*.3), 'wood', '#6b4a34', m @ at(0, -d*.5, h*.15), .02); p.box((w*.13, w*.13, h*.6), 'matte', '#6a5a52', m @ at(w*.28, 0, h + r*.6), .02)
def lamps(spots, colour, power=60, r=1): [lib_light('POINT', 'lamp', at_, power, rgb(colour), .3*r) for at_ in spots]
def lib_light(*a): import lib; return lib.light(*a)
def many(n, g, xs, ys, clear=1.9):
    out = []
    while len(out) < n:
        x, y = g.uniform(*xs), g.uniform(*ys)
        if abs(x - 1.2*sin(y*.16)) > clear + y*.02: out.append((x, y))
    return out

def gardens():
    g = R(1); land('#3f7a3c', '#6fa850', .3, '#e2c793', 1.25); hills(46, 9, '#5a8f78', 2); hills(38, 6, '#4a8560', 5)
    c = Piece('castle'); [tower(c, at(x, 33, 1), r, h, '#efe0c8', '#5f7fc0', flag='#e0559a') for x, r, h in ((-4, 1.1, 6), (-1.6, 1.3, 8.4), (1.4, 1.2, 7), (4, 1, 5.4))]; c.box((10, 2, 4.4), 'matte', '#e6d4b8', at(0, 33.6, 2.6), .1); c.done()
    for s in (-1, 1):
        for k in range(9): copy('hedge%d' % (k % 2), lambda k=k: hedge('hedge', k, 9), at(s*(3.3 + .12*k), 1.2 + k*2.4, 0, s=1.1))
        for k in range(3): copy('tree', tree, at(s*(6.2 + k*2.2), 4 + k*7, 0, rz=k + s, s=1.35))
    for i, (x, y) in enumerate(many(150, g, (-7, 7), (-4.5, 16), 1.5)): copy(('daisy', 'bell', 'rose', 'grass')[i % 4], [lambda: flowers('daisy', 5, '#fff6ff', '#ffcf5a', 'daisy'), lambda: flowers('bell', 6, '#8fa8ff', '#d9ecff', 'bell'), lambda: flowers('rose', 8, '#f07fb4', '#ffe08a', 'daisy'), lambda: grass('grass', 3)][i % 4], at(x, y, 0, rz=i, s=g.uniform(.8, 1.3)))
    copy('arch', arch_, at(.35, 3.0, 0, s=2.0)); f = Piece('fountain'); f.lathe([(1.5, 0), (1.55, .5), (1.4, .5), (1.35, .3), (.01, .3)], 'matte', '#d8d0c4'); f.lathe([(1.36, .40), (.01, .42)], 'water', '#5fc0e0'); f.lathe([(.18, .3), (.14, 1.2), (.7, 1.4), (.72, 1.5), (.1, 1.45), (.1, 2.0), (.36, 2.1), (.01, 2.12)], 'matte', '#e2dace'); [f.tube([(0, 0, 2.2), (cos(a)*.4, sin(a)*.4, 2.35), (cos(a)*.68, sin(a)*.68, 1.5)], [.03, .03, .05], 'water', '#c8f0ff', segs=6) for a in [TAU*k/9 for k in range(9)]]; o = f.done(); o.location = (1.0, 12, 0)
    v = Piece('thorns'); [vine(v, [(s*8, -2 + k, -.2), (s*(5.4 - k*.3), -2.5 + k, 1.2), (s*(4.6 + k*.4), -2 + k, 3.0), (s*(6 + k*.2), -1.6 + k, 4.6 + .3*k)], .20, '#33502f', 26, '#ecc79a', k + 5) for s in (-1, 1) for k in range(3)]; v.done()
def forest():
    g = R(2); land('#1e3a2e', '#33563a', .5, '#8f8568', 1.1); hills(44, 12, '#5f9a90', 4, jag=2)
    t = Piece('trunks')
    for x, y in many(52, g, (-16, 16), (0, 34), 2.6): r = g.uniform(.28, .62); lean = g.uniform(-.9, .9); t.tube([(x, y, -.3), (x + .1, y, .8), (x + lean*.4, y, 4), (x + lean, y, 11)], [r*1.8, r, r*.8, r*.6], 'wood', lambda q: mix(rgb('#2c211d'), rgb('#6b5240'), noise.noise(Vector((q.x*4, q.y*4, q.z*.8))) + .45), segs=14, vary=.3); [t.tube([(x + lean*.4, y, 3 + k), (x + lean*.4 + s*1.2, y, 4 + k), (x + lean*.4 + s*2.1, y, 4.2 + k)], [r*.3, r*.2, .03], 'wood', '#4a3a30') for k, s in ((0, 1), (1.5, -1))]
    t.done(); c = Piece('crown'); [c.leaves([(Vector((x + g.gauss(0, 1.3), y + g.gauss(0, 1), z + g.gauss(0, .8))), Vector((g.gauss(0, 1), -1, g.gauss(0, 1)))) for _ in range(330)], .20, ['#3f6b4a', '#2c5040', '#b5652a', '#c98b3a', '#7a8a3a'], i) for i, (x, y, z) in enumerate([(g.uniform(-11, 11), g.uniform(1, 16), g.uniform(5, 8.5)) for _ in range(34)])]; c.done()
    b = Piece('briars'); [vine(b, [(s*7, y, -.2), (s*4.4, y - .5, 2.2 + .5*k), (s*2.2, y, 3.9 + .4*k), (s*.2, y + .3, 4.4 + .3*k)], .17, '#4a3a2a', 30, '#d9b48a', k*2 + (s > 0)) for k, y in enumerate((1.5, 7, 13)) for s in (-1, 1)]; [lamp(b, at(x, y, z), .22, '#ffb347') for x, y, z in ((-2.9, .5, 2.2), (3.1, 3, 2.5), (-2.5, 8, 2.6), (2.8, 12, 2.6))]; b.done(); lamps([(-2.9, .1, 2.2), (3.1, 2.6, 2.5), (-2.5, 7.6, 2.6)], '#ffb04a', 90)
    for i, (x, y) in enumerate(many(70, g, (-7, 7), (-4.5, 14), 1.4)): copy(('mush', 'grassf')[i % 3 > 0], mushroom if i % 3 == 0 else (lambda: grass('grass', 9)), at(x, y, 0, rz=i, s=g.uniform(1, 1.8)))
def valley():
    g = R(3); land('#b8823f', '#dcae5c', .5, '#f3dca4', 1.4); hills(48, 15, '#c98a5a', 3); hills(40, 10, '#b87444', 8); p = Piece('steps')
    for s in (-1, 1):      # terraces, one after another, all alike
        for k in range(9): y = 2 + k*3.4; [p.box((5, 3.2, 1.0), 'matte', lambda q: mix(rgb('#8f5a32'), rgb('#d9a05a'), q.z + .5), at(s*(5.6 + 1.5*j), y, .35 + j*.95), .10, 4, .16) for j in range(3)]; [p.box((.5, .5, .06), 'leaf', '#7a8f3a', at(s*(3.5 + 1.5*j), y + g.uniform(-1, 1), .9 + j*.95), .02) for j in range(3)]
        for k in range(6): m = at(s*(3.0 + .08*k), 1.0 + 4.6*k, 0); [p.box((.20, .20, 2.7), 'wood', '#7a4a2c', m @ at(q, 0, 1.35), .03) for q in (-.55, .55)]; p.box((1.6, .26, .20), 'wood', '#8f5a34', m @ at(0, 0, 2.75), .04); small_bell(p, m @ at(0, 0, 2.05), .40)
    p.done(); m = Piece('mills')
    for x, y, s in ((-9, 26, 1.6), (10, 30, 1.9), (3.6, 40, 1.6)): m.lathe([(1.1*s, 0), (.75*s, 3.2*s), (.85*s, 3.3*s), (.01, 4.2*s)], 'matte', '#f0dcb4', at(x, y, 1)); [m.box((.32*s, .05, 2.3*s), 'cloth', '#c9563a', at(x, y - 1.1*s, 1 + 3.2*s) @ Matrix.Rotation(TAU*k/4 + .5, 4, 'Y') @ at(z=1.3*s), .02) for k in range(4)]
    m.done(); [copy('wheat', lambda: blades(Piece('wheat'), 90, .42, .75, ['#e8c05a', '#d09a3a', '#f3d98a'], 4, .02).done(), at(x, y, 0, rz=x, s=g.uniform(.9, 1.4))) for x, y in many(110, g, (-6, 6), (-4.5, 13), 1.5)]
def caves():
    g = R(4); land('#23223c', '#3a3860', .5, '#8d86a3', 1.3); rock = lambda q: mix(rgb('#1d1c33'), rgb('#54507c'), noise.noise(q*.9) + .45); p = Piece('rock')
    for s in (-1, 1): [p.ball((3.2, 3, 4.5), 'matte', rock, at(s*(7.4 + .1*k), 1 + 4.5*k, 2.4), .45, 1.6) for k in range(7)]
    p.ball((22, 2, 9), 'matte', '#2a2a4c', at(0, 40, 4), .3, 2); [p.ball((4, 3, 1.8), 'matte', rock, at(x, y, 8.2), .5, 1.8) for x in (-8, -3, 2.5, 7.5) for y in (2, 9, 17)]
    for x, y in many(46, g, (-8, 8), (0, 28), 0): h = g.uniform(1, 3.8); p.tube([(x, y, 8), (x + .05, y, 8 - h*.5), (x, y, 8 - h)], [.45, .22, .02], 'matte', rock, segs=12)
    for x, y in many(30, g, (-7, 7), (-1, 26), 2.4): h = g.uniform(.5, 2.0); p.tube([(x, y, -.2), (x, y, h*.5), (x, y, h)], [.42, .2, .02], 'matte', rock, segs=12)
    p.done(); c = Piece('crystals'); glow_ = []
    for i, (x, y) in enumerate(many(26, g, (-6.5, 6.5), (-2.5, 24), 2.1)):
        colour = PRISM[i % 5]; [crystal(c, at(x + g.uniform(-.3, .3), y + g.uniform(-.2, .2), -.1, rx=g.uniform(-.4, .4), ry=g.uniform(-.5, .5)), g.uniform(.10, .24), g.uniform(.7, 2.1), colour) for _ in range(6)]
        if i < 11: glow_.append(((x*.86, y - .7, .9), colour))
    crystal(c, at(.6, 25, 0), 1.6, 7.5, '#6ff0e0', .3); c.done(); [lamps([q], col, 130) for q, col in glow_]; lamps([(.6, 22, 3)], '#7ffff0', 1500, 4); w = Piece('pool'); w.lathe([(2.4, .03), (.01, .04)], 'water', '#2f8f9a', at(-3.4, 5, 0, s=(1, 1.6, 1))); w.done()
def kingdom():
    g = R(5); land('#5f8a4a', '#86a85a', .3, '#e6d3ae', 1.5); hills(48, 10, '#8fa8cf', 1); p = Piece('castle')
    p.box((22, 1.5, 5), 'matte', '#c9c4cf', at(0, 26, 2.5), .1, 4, .05); [p.box((.9, 1.7, .9), 'matte', '#d6d1da', at(-10.4 + 1.6*k, 26, 5.3), .05) for k in range(14)]
    [tower(p, at(x, y, 0), r, h, '#d3cedb', '#3f62ad', flag='#e2574c') for x, y, r, h in ((-9, 25, 1.4, 8), (9, 25, 1.4, 8), (-3.3, 24.5, 1.1, 7), (3.7, 24.5, 1.1, 7), (-5.5, 32, 1.5, 12), (6, 32, 1.5, 11), (0, 34, 2, 15))]; p.box((3.4, .4, 4.2), 'wood', '#5a3d28', at(.2, 25.1, 2.1), .1); [p.box((3.5, .45, .16), 'metal', '#d8a53c', at(.2, 25.05, z), .02) for z in (.9, 2.1, 3.3)]; p.done()
    q = Piece('road')
    for s in (-1, 1):
        for k in range(7): x, y = s*(2.7 + .1*k), .8 + 3.3*k; column(q, at(x, y, 0), .22, 2.2, '#e9e2d6', '#d8a53c'); q.ball(.26, 'metal', '#f1c04a', at(x, y, 2.45)); banner(q, at(x + s*.95, y, 3.0), .9, 1.7, '#365a96' if k % 2 else '#b03440')
        for k, (x, y, w, h) in enumerate(((4.0, -1.6, 1.1, .9), (5.2, 2.2, 1.6, 1.4), (4.6, 7, 1.3, 1.1))):
            r_ = R(k + 3*(s > 0))
            for _ in range(320): a, d = r_.uniform(0, TAU), math.sqrt(r_.random()); q.lathe([(.001, 0), (.11, 0), (.11, .03), (.001, .03)], 'metal', r_.choice(['#f6cc5a', '#e3a937', '#ffdf80']), at(s*x + cos(a)*d*w, y + sin(a)*d*w*.8, max(.02, h*(1 - d)*r_.uniform(.7, 1)), rx=r_.uniform(-.7, .7), ry=r_.uniform(-.7, .7)), 12)
            q.box((.9, .6, .5), 'wood', '#6b3a22', at(s*(x + .8), y - .3, .25, rz=s*.4), .04); q.box((.95, .65, .08), 'metal', '#d8a53c', at(s*(x + .8), y - .3, .48, rz=s*.4), .02)
    q.done(); [copy('tree', tree, at(s*(8 + 2*k), 7 + 6*k, 0, rz=k, s=1.3)) for s in (-1, 1) for k in range(3)]; [copy('grass', lambda: grass('grass', 3), at(x, y, 0, rz=x)) for x, y in many(70, g, (-7, 7), (-4.5, 12), 1.7)]
def library():
    g = R(6); f = Piece('floor'); [f.box((1.45, 1.45, .1), 'matte', '#b98d5c' if (i + j) % 2 else '#8a5a3a', at(-9.75 + 1.5*i, -8 + 1.5*j, -.05), .01) for i in range(14) for j in range(30)]; f.box((2.6, 46, .02), 'cloth', '#8a2f2a', at(0, 14, .012), 0); [f.box((.12, 46, .03), 'metal', '#d8a53c', at(s*1.2, 14, .014), 0) for s in (-1, 1)]; f.done(); p = Piece('shelves')
    for s in (-1, 1):
        for k in range(-2, 8): m = at(s*(3.9 + .02*k), .4 + 3.9*k, 0, rz=-s*pi/2 + s*.12); shelf(p, m, 3.0, 5.4, g); column(p, at(s*3.4, 2.4 + 3.9*k, 0), .22, 6.2, '#7a4a30', '#d8a53c')
        p.box((9, .3, 7), 'wood', '#4a2b1c', at(s*8.4, 34, 3.5), .02)
    for k in range(8): y = 2.4 + 3.9*k; pts = [(cos(pi*i/14)*3.4, y, 6.2 + sin(pi*i/14)*2.1) for i in range(15)]; p.tube(pts, .17, 'wood', '#7a4a30'); 
    p.lathe([(2.6, 0), (2.6, .1)], 'glow', '#ffd9a0', at(0, 34, 5.4, rx=pi/2), 40, 0); [p.tube([(cos(a)*2.6, 33.8, 5.4 + sin(a)*2.6), (-cos(a)*2.6, 33.8, 5.4 - sin(a)*2.6)], .09, 'wood', '#4a2b1c') for a in [pi*k/5 for k in range(5)]]; p.ball((2.6, .1, 2.6), 'glow', '#ffcf8a', at(0, 34, 5.4), vary=0); p.done()
    q = Piece('things'); g2 = R(9)
    for s in (-1, 1):
        for x, y in ((2.2, -1.6), (2.4, 3.2), (2.3, 8)):
            z = 0
            for _ in range(7): h = g2.uniform(.08, .15); q.box((.62, .46, h), 'cloth', g2.choice(['#8a2f2a', '#2f5a7a', '#3f6b4a', '#b5823a', '#5a3a6e']), at(s*x, y, z + h/2, rz=g2.uniform(-.5, .5)), .015); z += h
            q.tube([(s*x, y, z), (s*x, y, z + .3)], .06, 'matte', '#f3ead4'); flame(q, at(s*x, y, z + .42), .09)
    for k in range(46): page(q, at(g2.uniform(-3, 3), g2.uniform(0, 22), g2.uniform(1.8, 6.5), rx=g2.uniform(-1, 1), ry=g2.uniform(-1, 1), rz=g2.uniform(-1, 1)), .34, .46)
    q.done(); lamps([(s*2.2, y - .3, 1.6) for s in (-1, 1) for y in (-1.6, 3.2, 8)], '#ffb060', 90); lamps([(0, y, 6.5) for y in (6, 14, 22, 30)], '#ffc080', 420, 3)
def guild():
    g = R(7); f = Piece('quay'); [f.box((7.6, .52, .16), 'wood', lambda q: mix(rgb('#7a5432'), rgb('#b98d5a'), noise.noise(q*2) + .5), at(g.uniform(-.1, .1), -8 + .56*j, -.08), .02, 2, .01) for j in range(64)]; f.done()
    w = Piece('sea'); n = 90; v = [Vector((-45 + 90*i/n, -9 + 80*j/n, -.9 + .12*noise.noise(Vector((i*.6, j*.6, 0))))) for j in range(n+1) for i in range(n+1)]; w.add(v, [(j*(n+1)+i, j*(n+1)+i+1, (j+1)*(n+1)+i+1, (j+1)*(n+1)+i) for j in range(n) for i in range(n)], 'water', lambda q: mix(rgb('#1f7a80'), rgb('#4fc0b0'), noise.noise(q*.5) + .5)); w.done(); hills(60, 9, '#8fc0b8', 6)
    p = Piece('stalls'); stripes = ['#c2452f', '#2f7a72', '#d99a2f', '#8a3a5a', '#3a6a9a']
    for s in (-1, 1):
        for k in range(6):
            m = at(s*3.5, 1.0 + 3.0*k, 0, rz=-s*.55); c = stripes[(k*2 + (s > 0)) % 5]; [p.box((.09, .09, 2.3), 'wood', '#6b4a34', m @ at(x, y, 1.15), .01) for x in (-1.05, 1.05) for y in (-.5, .5)]; p.box((2.2, .9, .8), 'wood', '#8a5f38', m @ at(0, -.1, .4), .02)
            for j in range(8): v = [(-1.2 + .3*j, -.95, 2.0), (-.9 + .3*j, -.95, 2.0), (-.9 + .3*j, .6, 2.7), (-1.2 + .3*j, .6, 2.7), (-1.05 + .3*j, -.97, 1.78)]; p.add(v, [(0, 1, 2, 3), (0, 4, 1)], 'cloth', c if j % 2 else '#f3e6cc', m, False)
            for j in range(9): p.ball(g.uniform(.09, .13), 'shell', g.choice(['#e0662e', '#e0b030', '#8fae3a', '#b03a4a', '#c98a4a']), m @ at(-.9 + .22*j, -.25 + .12*(j % 2), .88), level=2)
            p.ball(.13, 'glow', '#ffc25a', m @ at(-1.1, -.95, 1.6), level=2, vary=0); p.ball(.13, 'glow', '#ffc25a', m @ at(1.1, -.95, 1.6), level=2, vary=0)
    for x, y, h in ((-2.5, -2.6, .7), (-3.3, -2.2, .7), (-2.9, -2.4, 1.35), (2.7, -2.8, .8), (3.5, -2.4, .8)): p.box((.7, .7, .66), 'wood', '#a8743f', at(x, y, h - .33, rz=x), .03); [p.box((.74, .74, .07), 'wood', '#7a5232', at(x, y, h - .33 + z, rz=x), .01) for z in (-.28, .28)]
    p.done(); q = Piece('ships')
    for x, y, s in ((-9, 26, 1.5), (8.5, 30, 1.7), (1.5, 44, 1.6)):
        m = at(x, y, -.8, rz=.5*(-1 if x > 0 else 1), s=s); prof = [(-3, .9, .15), (-2, .35, .8), (0, .1, 1.05), (2, .35, .8), (3.3, 1.1, .1)]; n = 9; v = [(X, W*sin(pi*(i/(n-1) - .5)), z0 + (1.6 - z0)*abs(2*i/(n-1) - 1)**1.6 + (.5 if abs(X) > 2.5 else 0)) for X, z0, W in prof for i in range(n)]; q.add(v, [(a*n+i, a*n+i+1, (a+1)*n+i+1, (a+1)*n+i) for a in range(4) for i in range(n-1)], 'wood', '#7a4a2c', m)
        for X, H in ((-1.3, 4.4), (.7, 5.4)): q.tube([(X, 0, .5), (X, 0, H)], .07, 'wood', '#5a3d28', m); v = [(X + .5*sin(pi*t)*(1 - .3*abs(u)), u*1.4*(1 - .25*t), H*.35 + H*.55*t) for t in [i/6 for i in range(7)] for u in (-1, -.5, 0, .5, 1)]; q.add(v, [(i*5+j, i*5+j+1, (i+1)*5+j+1, (i+1)*5+j) for i in range(6) for j in range(4)], 'cloth', '#4fb49a' if X > 0 else '#f0e2c4', m)
    q.done()
def fortress():
    g = R(8); land('#5a626c', '#7d858e', .25, '#cfc8b8', 1.5); hills(50, 16, '#8fa3bf', 7, jag=2.2); p = Piece('walls'); stone = lambda q: mix(rgb('#59616e'), rgb('#9aa3b0'), noise.noise(q*1.4) + .5)
    for s in (-1, 1):
        for k in range(6): y = 1.5 + 4.2*k; p.box((1.4, 4.0, 3.6), 'matte', stone, at(s*5.0, y, 1.8), .05, 5, .08); [p.box((1.5, .8, .7), 'matte', stone, at(s*5.0, y - 1.5 + 1.5*j, 3.9), .04) for j in range(3)]; banner(p, at(s*4.22, y, 3.3, rz=-s*pi/2), 1.2, 2.2, '#26366e', '#d8a53c'); p.box((2.6, .05, .04), 'matte', '#454c58', at(s*4.28, y, 1.0, rz=pi/2), 0)
        for k in range(6): m = at(s*(2.6 + .05*k), -.6 + 3.6*k, 0, rz=-s*.5); p.box((.7, .7, .5), 'matte', stone, m @ at(z=.25), .05); [p.lathe([(.2, .5), (.24, .6), (.16, 1.2), (.28, 1.5), (.24, 1.65), (.12, 1.7)], 'gem', '#bfe0f8', m)]; p.lathe([(.16, 1.7), (.17, 1.95), (.01, 2.1)], 'gem', '#bfe0f8', m); p.box((.2, .04, .05), 'glow', '#5ac8ff', m @ at(0, -.15, 1.85), 0, vary=0); p.tube([(.38, -.1, .5), (.38, -.1, 2.7)], .025, 'metal', '#d8a53c', m); crystal(p, m @ at(.38, -.1, 2.6), .08, .5, '#dff4ff', .6, 4)
    p.box((16, 2, 6.5), 'matte', stone, at(0, 27, 3.2), .1, 6, .1); [p.box((1.1, 2.2, 1.1), 'matte', stone, at(-7.5 + 1.9*k, 27, 7), .05) for k in range(9)]; p.box((3, .4, 4), 'ink', '#1a2030', at(.4, 25.9, 2), .05); [p.box((.12, .2, 4), 'metal', '#8a929e', at(-1 + .4*k, 25.7, 2.6), .01) for k in range(8)]; p.done(); c = Piece('spires'); [crystal(c, at(x, y, 0), r, h, '#a8dcff', .35) for x, y, r, h in ((-6.5, 30, 1.2, 12), (7, 30, 1.2, 11), (0, 34, 2.0, 17), (-3.2, 33, .9, 10), (3.6, 33, 1, 12))]; c.done()
def temple():
    g = R(9); f = Piece('floor'); [f.box((1.95, 1.95, .1), 'matte', '#f2ecdd' if (i + j) % 2 else '#cfe0da', at(-3 + 2*i, -8 + 2*j, -.05), .01) for i in range(4) for j in range(24)]; f.done(); w = Piece('water'); [w.box((12, 60, .02), 'mirror', '#8fd0cc', at(s*10.2, 20, -.12), 0) for s in (-1, 1)]; w.done(); hills(56, 13, '#8fc8c4', 3); p = Piece('columns')
    for s in (-1, 1):
        for k in range(8): column(p, at(s*(3.6 + .02*k), .6 + 3.6*k, 0), .42, 5.6, '#f4eee0', '#2f9a90'); p.box((1.3, 3.7, .5), 'matte', '#efe7d4', at(s*3.65, .6 + 3.6*k, 5.85), .06)
        for k in range(5): lotus(p, at(s*(6.0 + g.uniform(-.7, 1.6)), .5 + 3*k, -.05, s=1.5))
    p.box((9, 2.4, .5), 'matte', '#f4eee0', at(0, 29.5, .25), .04); p.box((8, 2.2, .5), 'matte', '#efe7d4', at(0, 30, .75), .04); p.lathe([(2.75, -.15), (3.1, 0), (2.75, .15)], 'metal', '#e0c070', at(0, 30, 4.4, rx=pi/2), 64); p.ball((2.8, .08, 2.8), 'glow', lambda q: mix(rgb('#eafffa'), rgb('#7fe0d8'), q.length*.35), at(0, 30.1, 4.4), vary=0)
    for i in range(16): a = TAU*i/16; p.add([(-.15, 0, 3.3), (.15, 0, 3.3), (.02, 0, 4.4 if i % 2 else 3.95)], [(0, 1, 2)], 'metal', '#e0c070', at(0, 30, 4.4, ry=a), False)
    p.done(); q = Piece('shards'); [q.add([(-.2, 0, -.4), (.22, .02, -.3), (.12, 0, .5), (-.1, 0, .4)], [(0, 1, 2, 3)], 'mirror', '#eaf8f8', at(g.uniform(-3, 3), g.uniform(4, 26), g.uniform(2.4, 5.6), rx=g.uniform(-.6, .6), ry=g.uniform(-1, 1), rz=g.uniform(-1, 1)), False) for _ in range(26)]; q.done(); lamps([(0, 26, 4.4)], '#c8fff6', 1400, 4)
def lotus(p, m): p.lathe([(.55, .02), (.01, .03)], 'leaf', '#3f8f6a', m @ at(.25, 0, 0)); [petal(p, m @ at(cos(a)*.05, sin(a)*.05, .02, rz=a + pi/2) @ at(rx=.9 - .35*r_), .34, .11, '#ffb0d0', '#ffffff', -.2) for r_ in (0, 1) for a in [TAU*(j + r_*.5)/7 for j in range(7)]]; p.ball(.06, 'glow', '#ffe08a', m @ at(z=.12), level=2, vary=0)
def labyrinth():
    g = R(10); land('#43355c', '#5f4a80', .1, '#d3c6e0', 1.35); hills(52, 12, '#6b5a96', 5); p = Piece('walls'); stone = lambda q: mix(rgb('#43355a'), rgb('#8d76ae'), noise.noise(q*1.3) + .5); gold = '#ffc85a'
    def wall(x, y, w, d, h, rune=0):
        p.box((w, d, h), 'matte', stone, at(x, y, h/2), .06, 5, .06); p.box((w + .12, d + .12, .22), 'matte', '#a894c4', at(x, y, h), .05)
        if rune: r = .5; c = (x - math.copysign(w/2 + .02, x), y, h*.55) if rune == 1 else (x, y - d/2 - .02, h*.55); pts = [(-r, -r), (-r, r), (r, r), (r, -r), (-r*.45, -r), (-r*.45, r*.45), (r*.45, r*.45), (r*.45, -r*.45), (0, -r*.45), (0, 0)]; strokes(p, [(c[0], c[1] + a, c[2] + b) if rune == 1 else (c[0] + a, c[1], c[2] + b) for a, b in pts], .035, gold)
    for s in (-1, 1):
        for k in range(6): wall(s*(3.4 + (.7 if k % 2 else 0)), .6 + 4.6*k, .9, 3.4, 3.4, 1); wall(s*(6.6 + .4*k), 2.9 + 4.6*k, 4.8, .9, 3.0, 2)
    for x, y, w in ((-2.4, 24, 5), (3.6, 29, 6), (-5, 34, 9), (6, 38, 12)): wall(x, y, w, .9, 4.4, 2)
    [column(p, at(x, 22, 0), .4, 6, '#8d76ae', '#e0ad4a') for x in (-1.6, 2.6)]; p.box((5.6, 1, .6), 'matte', '#a894c4', at(.5, 22, 6.2), .05); p.done(); w = Piece('webs')
    for cx, cy, cz, r in ((-3.0, 1.2, 3.6, 1.8), (3.3, 5.0, 3.7, 2.0), (-2.9, 10, 3.6, 1.9), (.5, 21.6, 4.5, 2.0)):
        s = 1 if cx < 0 else -1; rays = [TAU*k/12 for k in range(12)]; [w.tube([(cx, cy, cz), (cx + cos(a)*r, cy, cz + sin(a)*r)], .012, 'glow', '#e8dcff', segs=4, vary=0) for a in rays]
        for q in (.25, .45, .65, .85): w.tube([(cx + cos(a)*r*q*(1 if i % 2 == 0 else .93), cy, cz + sin(a)*r*q*(1 if i % 2 == 0 else .93)) for i, a in enumerate([TAU*k/24 for k in range(25)])], .010, 'glow', '#e8dcff', segs=4, vary=0)
    w.done(); lamps([(s*2.2, .6 + 4.6*k, 1.9) for s in (-1, 1) for k in range(4)], '#ffb84a', 45); orb(7, 48, 13, 2.4, '#fff0c8')
def city():
    g = R(11); land('#4a3a3c', '#5f4a48', .05, '#d9cbb8', 1.5, flat=True); hills(56, 11, '#a0565a', 2); p = Piece('houses'); walls = ['#d9a27a', '#c98f6b', '#e0b890', '#b87a68', '#cfae98']; roofs = ['#8a3a42', '#a04a4f', '#5f3a4f', '#b5603a']
    for s in (-1, 1):
        for k in range(8): y = .8 + 2.9*k; gable(p, at(s*(4.0 + .1*k + g.uniform(0, .4)), y, 0, rz=-s*.42), 2.3, 2.3, g.uniform(2.6, 3.9), walls[(k + (s > 0)) % 5], roofs[k % 4], '#ffb84a'); gable(p, at(s*(7.4 + g.uniform(0, 1)), y + 1, 0, rz=-s*.3), 2.8, 2.6, g.uniform(4, 6), walls[(k + 2) % 5], roofs[(k + 1) % 4], '#ffb84a')
        for k in range(5): x, y = s*2.3, -.8 + 4*k; p.tube([(x, y, 0), (x, y, 2.3)], .05, 'metal', '#3a2b2c'); lamp(p, at(x, y, 2.5), .18, '#ffc25a')
    for x in range(-2, 3): gable(p, at(x*2.6 + .4, 33, 0), 2.4, 2.4, 3 + 1.4*(x % 2) + g.random(), walls[x % 5], roofs[x % 4], '#ffb84a')
    tower(p, at(-1.8, 36, 0), 1.3, 10, '#c98f6b', '#6a2f3a', '#ffb84a', '#ffb84a'); tower(p, at(4.4, 37, 0), 1.0, 8, '#b87a68', '#6a2f3a', '#ffb84a'); 
    for k in range(4): y = 4 + 6*k; p.tube([(-3.2, y, 4.0), (-1.5, y, 3.45), (0, y, 3.3), (1.5, y, 3.45), (3.2, y, 4.0)], .015, 'wood', '#3a2b2c'); [p.add([(x - .16, y, 3.36 + .07*x*x), (x + .16, y, 3.36 + .07*x*x), (x, y, 2.95 + .07*x*x)], [(0, 1, 2)], 'cloth', ['#f3d27a', '#e2574c', '#4d8a78'][i % 3], smooth=False) for i, x in enumerate([-2.4 + .6*j for j in range(9)])]
    p.done(); q = Piece('embers'); [q.ball(g.uniform(.02, .06), 'glow', '#ff8a2a', at(g.uniform(-6, 6), g.uniform(-3, 20), g.uniform(.6, 7)), level=1, vary=0) for _ in range(130)]; [flame(q, at(s*x, y, .5), .5) for s, x, y in ((-1, 5.6, 17), (1, 6.2, 9), (1, 4.8, 24))]; q.done(); lamps([(s*2.1, -.8 + 4*k, 2.4) for s in (-1, 1) for k in range(4)], '#ffb04a', 70); orb(-7, 50, 9, 3.2, '#ff9a5a')
def engine():
    g = R(12); f = Piece('floor'); [f.box((1.9, 1.9, .12), 'metal', '#5f8090' if (i + j) % 2 else '#4a6a7a', at(-11 + 2*i, -8 + 2*j, -.06), .03) for i in range(12) for j in range(26)]; f.box((2.4, 50, .03), 'matte', '#cfdadd', at(0, 16, .015), 0); [f.box((.10, 50, .08), 'metal', '#d0974a', at(s*1.2, 16, .04), .01) for s in (-1, 1)]; f.done(); p = Piece('gears'); tones = ['#d0974a', '#8fa3ad', '#b5703a', '#e0b26a', '#6f8f9e']
    for i, (x, y, z, r) in enumerate([(s*(4.4 + g.uniform(0, 2.4)), 1 + 2.7*k + g.uniform(-.6, .6), g.uniform(1.0, 5.4), g.uniform(.9, 2.0)) for s in (-1, 1) for k in range(10)]): gear(p, at(x, y, z, rz=g.uniform(-.25, .25) - math.copysign(.5, x), ry=g.random()), r, .35, tones[i % 5], int(9 + r*5)); p.lathe([(.001, -.3), (r*.16, -.3), (r*.16, .3), (.001, .3)], 'metal', '#3a4a54', at(x, y, z, rx=pi/2, rz=-math.copysign(.5, x)))
    for s in (-1, 1):
        for k in range(5): y = -.4 + 4.6*k; p.tube([(s*2.9, y, 0), (s*2.9, y, 3.4), (s*3.2, y, 4.0), (s*4.4, y, 4.2), (s*8, y, 4.2)], .16, 'metal', '#b5703a'); [p.lathe([(.18, -.06), (.24, 0), (.18, .06)], 'metal', '#e0b26a', at(s*2.9, y, z)) for z in (.4, 1.8, 3.2)]; p.lathe([(.001, -.1), (.42, -.1), (.46, 0), (.001, 0)], 'metal', '#d0974a', at(s*2.9, y - .28, 2.6, rx=pi/2)); p.lathe([(.40, .01), (.001, .012)], 'shell', '#f4efe4', at(s*2.9, y - .29, 2.6, rx=pi/2)); p.box((.03, .02, .30), 'ink', '#22323c', at(s*2.9, y - .32, 2.6, ry=.8*k) @ at(z=.13), 0)
    p.box((5, 3, 10), 'matte', '#3f6b7d', at(.2, 31, 5), .1, 4, .06); p.lathe([(.001, -.2), (2.0, -.2), (2.2, 0), (.001, 0)], 'metal', '#d0974a', at(.2, 29.4, 7.6, rx=pi/2), 64); p.ball((1.95, .06, 1.95), 'glow', '#fff0cf', at(.2, 29.2, 7.6), vary=0); [p.box((.10, .05, .34), 'ink', '#22323c', at(.2, 29.1, 7.6, ry=TAU*k/12) @ at(z=1.6), 0) for k in range(12)]; [p.box((.13, .06, h), 'ink', '#22323c', at(.2, 29.08, 7.6, ry=a) @ at(z=h/2), .01) for h, a in ((1.0, .9), (1.45, -.5))]; p.lathe([(2.6, 10), (1.2, 12.5), (.01, 15)], 'cloth', '#2a4d5e', at(.2, 31, 0), 4); p.done()
    q = Piece('steam'); [q.ball(g.uniform(.4, .9), 'cloth', '#dfeaec', at(s*g.uniform(3.4, 6), y, g.uniform(4.8, 6.6)), .3, 2) for s in (-1, 1) for y in (3, 9, 16, 22)]; q.done(); lamps([(s*2.2, 1 + 5*k, 3) for s in (-1, 1) for k in range(5)], '#ffb860', 80)
def trial():
    g = R(13); f = Piece('floor'); [f.box((1.95, 1.95, .1), 'matte', '#5a2a3a' if (i + j) % 2 else '#7c4452', at(-9 + 2*i, -8 + 2*j, -.05), .01) for i in range(10) for j in range(20) if g.random() > max(0, (j - 12)/16)]; f.box((2.3, 36, .02), 'cloth', '#c22f45', at(0, 10, .012), 0); [f.box((.10, 36, .03), 'metal', '#f0c45a', at(s*1.1, 10, .015), 0) for s in (-1, 1)]; f.done(); p = Piece('hall')
    for s in (-1, 1):
        for k in range(7): column(p, at(s*(3.6 + .02*k), .4 + 4*k, 0), .46, 6.4 if k < 4 else 6.4 - 1.3*(k - 3), '#b0707e', '#f0c45a', broken=k > 3); banner(p, at(s*4.6, 1.9 + 4*k, 5.4), 1.5, 3.2, '#5a1830', '#f0c45a') if k < 5 else None
    [p.box((.5, 40, 9), 'matte', '#6a2438', at(s*7.2, 12, 4.5), .02) for s in (-1, 1)]
    for k in range(5): p.box((6.4 - .8*k, 3.4 - .5*k, .34), 'matte', '#d9b8b0', at(0, 25 + .3*k, .17 + .34*k), .03)
    p.box((1.9, 1.3, .5), 'metal', '#e0b04a', at(0, 26.4, 2.4), .06); p.box((1.6, 1.0, .2), 'cloth', '#c22f45', at(0, 26.2, 2.7), .08); p.box((2.1, .35, 4.2), 'metal', '#e0b04a', at(0, 27.1, 4.3), .1); p.box((1.6, .1, 3.2), 'cloth', '#c22f45', at(0, 26.88, 4.4), .06); [p.box((.3, 1.2, 1), 'metal', '#e0b04a', at(s*1.05, 26.4, 3), .06) for s in (-1, 1)]; spikes(p, 6.3, .001, 1, 1.2, 'metal', '#f0c45a', .25, 0, 27.1); [p.tube([(s*.8, 27.1, 6.2), (s*1.0, 27.1, 7.0)], [.2, .01], 'metal', '#f0c45a') for s in (-1, 1)]; p.done()
    q = Piece('erased')      # behind the throne nothing has been written yet
    for _ in range(420): t = g.random()**.6; s = g.uniform(.1, .5)*(.4 + t); q.box((s, s, s), 'matte', mix_hex('#8a4a5a', '#fffaf0', t), at(g.uniform(-9, 9)*(1.2 - .4*t), 14 + 24*t, g.uniform(.2, 9.5), rx=g.random()*t, rz=g.random()*t), 0)
    for _ in range(40): page(q, at(g.uniform(-3.2, 3.2), g.uniform(2, 24), g.uniform(2.2, 6.6), rx=g.uniform(-1, 1), ry=g.uniform(-1, 1), rz=g.uniform(-1, 1)), .36, .48, 0 if g.random() < .6 else 5)
    q.done(); lamps([(s*2.4, 1 + 5*k, 3.4) for s in (-1, 1) for k in range(4)], '#ffb080', 90); lamps([(0, 34, 6)], '#fff6e8', 2600, 5)
def observatory():
    g = R(14); f = Piece('floor'); n = 72; f.box((40, 60, .1), 'matte', '#2a3468', at(0, 18, -.12), 0)
    for k, (a, b, c) in enumerate(((0, 1.2, '#e6b04a'), (1.2, 3.4, '#4a5a98'), (3.4, 3.6, '#e6b04a'), (3.6, 6.4, '#38478a'), (6.4, 6.7, '#e6b04a'), (6.7, 11, '#2f3c78'))):      # a floor drawn like a map of the sky
        v = [(cos(TAU*j/n)*r, 9 + sin(TAU*j/n)*r, 0) for r in (a, b) for j in range(n)]; f.add(v, [(j, (j+1) % n, n + (j+1) % n, n + j) for j in range(n)], 'metal' if c == '#e6b04a' else 'matte', c, at(z=.001*k), False)
    for i in range(12): a = TAU*i/12; [f.box((.05, 2.6, .012), 'metal', '#e6b04a', at(cos(a)*5, 9 + sin(a)*5, .012, rz=a - pi/2), 0)]; star(f, at(cos(a)*8.6, 9 + sin(a)*8.6, .03, rx=-pi/2), .42, '#ffe6a0')
    f.box((2.0, 14, .02), 'cloth', '#5a2f6e', at(0, -3.2, .02), 0); [f.box((.08, 14, .03), 'metal', '#e6b04a', at(s*.96, -3.2, .025), 0) for s in (-1, 1)]; f.done(); p = Piece('hall')
    for s in (-1, 1):      # twelve doors, and a key drawn on each
        for k in range(6):
            x, y = s*(5.2 + .75*min(k, 3) - .55*max(0, k - 3)), 1.2 + 3.1*k; m = at(x, y, 0, rz=-s*(1.15 - .13*k)); column(p, m @ at(-1.15, .1, 0), .20, 4.3, '#8f9ccc', '#e6b04a'); p.box((1.7, .30, 3.5), 'matte', '#46558f', m @ at(0, .25, 1.75), .04); p.box((1.15, .16, 2.5), 'wood', '#6b3f28', m @ at(0, .06, 1.25), .06)
            p.lathe([(.42, -.05), (.52, 0), (.42, .05)], 'metal', '#e6b04a', m @ at(0, .02, 3.0, rx=pi/2), 32); p.ball((.40, .05, .40), 'glow', '#ffc772' if k % 2 else '#9fd8ff', m @ at(0, .04, 3.0), vary=0); key(p, m @ at(0, -.10, 2.15), 1.1, '#f0c868'); p.box((2.6, .5, .3), 'matte', '#8f9ccc', m @ at(0, .2, 4.4), .04)
    for k in range(3): p.lathe([(3.4 - .7*k, .3*k), (3.4 - .7*k, .3*k + .28), (.01, .3*k + .3)], 'matte', '#7f8cc0', at(0, 13.5, 0), 64)
    p.lathe([(.9, .9), (.55, 1.2), (.45, 2.6), (.8, 2.9), (.01, 2.95)], 'metal', '#8a6a3a', at(0, 13.5, 0), 40); t = at(0, 13.5, 3.9, rx=.0) @ at(ry=.0) @ at(rx=-.0) @ at(ry=.62) @ at(rx=-.25)      # the great telescope looks through the open roof
    p.lathe([(.001, -2.6), (.34, -2.6), (.40, -2.4), (.40, -1.2), (.62, -1.1), (.62, 1.4), (.88, 1.6), (.88, 4.4), (1.02, 4.6), (1.02, 4.9), (.90, 4.9), (.86, 4.5)], 'metal', '#dba548', t, 56); [p.lathe([(r, z), (r + .09, z + .07), (r, z + .14)], 'metal', '#f6d58a', t, 56) for r, z in ((.40, -2.2), (.62, -.2), (.88, 2.2), (.88, 3.8), (1.02, 4.7))]; p.ball((.88, .88, .16), 'glow', '#a8e4ff', t @ at(z=4.75), vary=0)
    for r, a, b in ((.95, .2, 0), (1.05, 1.2, .5), (1.15, .7, -1.0)): p.lathe([(r, -.03), (r + .05, 0), (r, .03)], 'metal', '#f0c868', at(-3.1, 6.6, 2.6, rx=a, ry=b), 56)      # a sphere of rings
    p.ball(.34, 'glow', '#ffd257', at(-3.1, 6.6, 2.6), vary=0); p.lathe([(.6, 0), (.5, .15), (.12, .3), (.10, 1.4), (.2, 1.5)], 'metal', '#8a6a3a', at(-3.1, 6.6, 0), 32); p.box((1.7, 1.1, .12), 'wood', '#7a4a30', at(3.0, 5.4, 1.05), .03); [p.box((.12, .12, 1), 'wood', '#5a3420', at(3.0 + x*.7, 5.4 + y*.4, .5), .02) for x in (-1, 1) for y in (-1, 1)]
    for i in range(5): page(p, at(2.5 + .25*i, 5.2 + .1*(i % 2), 1.13 + .01*i, rx=-pi/2, rz=.3*i), .34, .46, 5)
    p.ball(.30, 'glazed', '#3f6fb0', at(3.55, 5.5, 1.50)); p.lathe([(.34, -.02), (.37, 0), (.34, .02)], 'metal', '#e6b04a', at(3.55, 5.5, 1.50, rx=1.2), 40)
    for i in range(15): a = pi*i/14; b = [.18 + .11*abs(i - 7)/7]*10; [p.tube([(cos(a)*12, 21 + 1.5*sin(a), -.2)] + [(cos(a)*12*c_, 21 + 1.5*sin(a), 4.2 + 9.5*s_) for c_, s_ in [(cos(u), sin(u)) for u in [pi/2*j/8*(.62 if 5 < i < 9 else 1) for j in range(9)]]], b, 'metal', '#5a6aa8')]      # ribs of the dome
    p.done(); q = Piece('orb')
    for _ in range(260): x, z = g.uniform(-26, 26), g.uniform(3.5, 19); star(q, at(x, 40, z, ry=g.random()), g.choice((.05, .07, .10, .17)), g.choice(['#ffffff', '#ffe6a0', '#a8d0ff']))
    for pts in ([(-9, 9), (-7.4, 11), (-5.2, 10.4), (-3.8, 12.4), (-1.6, 12)], [(4.8, 14), (6.8, 12.4), (9, 13.2), (10.4, 10.6), (7.6, 9.4), (6.8, 12.4)]): strokes(q, [(x, 39, z) for x, z in pts], .035, '#8fb8ff'); [star(q, at(x, 38.8, z), .34, '#fff0b8') for x, z in pts]
    q.done(); orb(11.5, 41, 15.5, 1.5, '#ffeec0'); lamps([(s*3.4, 1.5 + 3.4*k, 3.0) for s in (-1, 1) for k in range(5)], '#ffc080', 120); lamps([(0, 8, 6.5), (0, 20, 8)], '#9fb8ff', 700, 5); lamps([(0, -3, 4.5)], '#ffd8a8', 260, 3)
PLACE = [gardens, forest, valley, caves, kingdom, library, guild, fortress, temple, labyrinth, city, engine, trial, observatory]
# sky from the horizon up, how thick the air is, sun: direction, strength and colour, light of the sky
AIR = [(('#ffe9c0', '#a8d8f0', '#4f9ad8'), .5, (-.6, -.5, .8), 3.4, '#ffe6b8', .9), (('#b8d8c0', '#4f8f88', '#1f4a50'), .8, (.5, .5, .8), 2.2, '#d8ffd8', .7), (('#ffe9b8', '#b8d8dc', '#5f9fc8'), .45, (-.7, -.5, .6), 3.0, '#ffe0b0', .9), (('#3a5a80', '#26284a', '#14142a'), .55, (.2, .3, 1), .5, '#a0a8ff', .5), (('#ffe8d0', '#a8c4f0', '#5f86d0'), .5, (-.6, -.5, .7), 3.4, '#ffe9c8', .9),
 (('#ffd8a0', '#8a5030', '#3a2018'), .5, (0, .6, .7), .8, '#ffd0a0', .5), (('#ffe6b0', '#9fdcd0', '#3f9aa0'), .5, (.7, -.3, .6), 3.2, '#ffe0a8', .9), (('#dfe9f8', '#8fb0dc', '#4a6aa8'), .6, (-.5, -.4, .8), 2.8, '#eaf2ff', .9), (('#f8fff4', '#a8e4dc', '#5fb8c0'), .5, (-.7, -.2, .7), 2.3, '#ffe9c0', .55), (('#d8a8d0', '#6a4a96', '#2a1c4a'), .6, (.6, .4, .7), 1.6, '#d8c0ff', .7),
 (('#ffb070', '#c0506a', '#4a2a50'), .6, (-.6, .6, .35), 2.4, '#ffa060', .7), (('#ffe0b0', '#7ab0c0', '#2f6478'), .55, (.5, -.4, .8), 2.4, '#ffe0b0', .8), (('#fff8ec', '#e8a8a0', '#6a2a48'), .6, (0, .7, .7), 1.8, '#ffe8d0', .7), (('#6a70c0', '#2c3478', '#141a48'), .30, (-.4, -.5, .8), 1.3, '#c8d4ff', .75)]

# ---------- what the board is paved with ----------
def road(colour, seed, joint=None):
    """Two kinds of paving, light enough to read what lies on it."""
    p = Piece('road'); g = R(seed); p.box((1, 1, .06), 'matte', joint or mix_hex(colour, '#3a3028', .35), at(z=-.03), 0); cuts = [((-.25, -.25, .47, .47), (.25, -.25, .47, .47), (-.25, .25, .47, .47), (.25, .25, .47, .47)), ((-.16, -.27, .64, .43), (.33, -.27, .30, .43), (-.33, .22, .30, .50), (.17, .22, .64, .50))][seed % 2]
    for x, y, w, d in cuts: p.box((w, d, .07), 'matte', mix_hex(colour, g.choice(['#ffffff', '#6a5a48']), g.uniform(.02, .12)), at(x, y, .01), .025, 3, .008)
    return p
def plinth(p, colour, h=.18, mat='matte'): p.box((.98, .98, h), mat, colour, at(z=h/2), .04, 3, .012); return h
def blocks(n, k):
    """What stands where the companion cannot walk: three versions per world."""
    p = Piece('block'); g = R(n*7 + k); m = lambda *a, **b: at(*a, **b)
    if n == 1:
        p.box((.96, .96, .34), 'leaf', lambda q: mix(rgb('#14381f'), rgb('#3f8145'), q.z*2 + .5), at(z=.17), .10, 4, .03); p.leaves(scatter(p.v[:], p.f[:], 900, k, -.2), .062, ['#4f9a4c', '#3f8145', '#6fb85a', '#2f6b3a'], k, .1)
        for i in range((0, 5, 3)[k]): x, y = g.uniform(-.33, .33), g.uniform(-.33, .33); [p.ball((.062, .042, .018), 'matte', '#ffb3d0' if k == 1 else '#fff6ff', at(x, y, .40, rz=a) @ at(.055, 0, 0), level=2) for a in [TAU*j/5 for j in range(5)]]; p.ball(.03, 'matte', '#ffd873', at(x, y, .42), level=2)
    elif n == 2:
        p.ball((.50, .50, .24), 'leaf', lambda q: mix(rgb('#12241c'), rgb('#2c5040'), q.z + .5), at(z=.10), .15); p.leaves([(Vector((g.gauss(0, .24), g.gauss(0, .24), g.uniform(.15, .36))), Vector((g.gauss(0, .5), g.gauss(0, .5), 1))) for _ in range(420)], .080, [['#2f6b52', '#3f7f5a', '#24523f'], ['#b5652a', '#c98b3a', '#3f6b4a'], ['#3f7f5a', '#5a8f4a', '#24523f']][k], k, .1)
        if k == 2: [p.lathe([(.001, .50), (.13, .46), (.15, .40), (.05, .40), (.045, .2)], 'shell', '#c2402f', at(x, y, -.02)) for x, y in ((-.2, .1), (.18, -.14))]
        else: [vine(p, [(-.45, y, .1), (-.2, y + .1, .44), (.2, y - .1, .46), (.45, y, .1)], .035, '#5a4030', 8, '#e2bd8c', i + k) for i, y in enumerate((-.2, .18))]
    elif n == 3: [p.box((.98 - .20*j, .98 - .20*j, .15), 'matte', lambda q: mix(rgb('#a86a38'), rgb('#e0aa60'), noise.noise(q*4) + .5), at(z=.075 + .14*j, rz=.03*j), .04, 4, .025) for j in range(3)]; small_bell(p, at(0, -.02, .56), .17) if k == 1 else p.leaves([(Vector((g.gauss(0, .1), g.gauss(0, .1), .42)), Vector((g.gauss(0, .7), g.gauss(0, .7), 1))) for _ in range(60)], .12, ['#e8c05a', '#d09a3a', '#8f9a3a'], k) if k == 2 else None
    elif n == 4: p.ball((.52, .52, .24), 'matte', lambda q: mix(rgb('#23223c'), rgb('#5a5684'), noise.noise(q*3) + .5), at(z=.10), .30, 3); [crystal(p, at(g.uniform(-.24, .24), g.uniform(-.2, .24), .16, rx=g.uniform(-.4, .4), ry=g.uniform(-.5, .5)), g.uniform(.05, .10), g.uniform(.22, .46), [PRISM[0], PRISM[2], PRISM[1]][k]) for _ in range((7, 5, 9)[k])]
    elif n == 5: h = plinth(p, '#8fa0c4', .30); [p.box((.24, .24, .13), 'matte', '#aab8d6', at(x, y, h + .05), .03) for x in (-.36, 0, .36) for y in (-.36, 0, .36) if x or y]; (p.lathe([(.18, .28), (.20, .30), (.02, .66)], 'cloth', '#d8453f') if k == 1 else [p.lathe([(.001, 0), (.075, 0), (.075, .02), (.001, .02)], 'metal', '#f6cc5a', at(g.gauss(0, .09), g.gauss(0, .09), .30 + .012*i), 20) for i in range(16)] if k == 2 else p.box((.42, .42, .05), 'matte', '#7f90b6', at(z=.30), .02))
    elif n == 6: 
        p.box((.98, .98, .26), 'wood', '#6b3f28', at(z=.13), .03); [books(p, at(0, y, .20, rx=0), .86, g, .24) for y in ((-.30, 0, .30) if k == 0 else (.28,))]
        if k == 1: [p.box((.5, .38, .09), 'cloth', c, at(.05*(-1)**i, -.14, .31 + .09*i, rz=.3*(-1)**i), .012) for i, c in enumerate(('#8a2f2a', '#2f5a7a', '#b5823a'))]
        if k == 2: p.box((.62, .44, .03), 'matte', '#f3ead4', at(0, -.14, .30, rz=.2), .01); [p.box((.20, .010, .004), 'ink', '#4a3a30', at(-.13 + .26*(i % 2), -.28 + .07*(i//2), .318), 0) for i in range(8)]; quill(p, at(.16, -.10, .31, rx=.5, ry=.6), .34, '#c23a4a')
    elif n == 7:
        if k == 0: p.box((.92, .92, .42), 'wood', '#b07c46', at(z=.21), .02); [p.box((.96, .13, .44), 'wood', '#8a5a32', at(0, y, .22), .01) for y in (-.40, .40)]; [p.box((.13, .96, .45), 'wood', '#8a5a32', at(x, 0, .22), .01) for x in (-.40, .40)]; p.box((1.05, .11, .02), 'wood', '#8a5a32', at(0, 0, .435, rz=.78), .005)
        elif k == 1: [p.add([(-.5 + .125*j, -.5, .24), (-.375 + .125*j, -.5, .24), (-.375 + .125*j, 0, .46), (-.5 + .125*j, 0, .46), (-.375 + .125*j, .5, .24), (-.5 + .125*j, .5, .24)], [(0, 1, 2, 3), (3, 2, 4, 5)], 'cloth', '#c2452f' if j % 2 else '#f6ead0', smooth=False) for j in range(8)]; p.box((.94, .94, .22), 'wood', '#6b4a34', at(z=.11), .02)
        else: [p.lathe([(.18, 0), (.225, .2), (.18, .40), (.001, .40)], 'wood', '#a06a3a', at(x, y, 0), 20) or [p.lathe([(r, z), (r + .012, z + .02), (r, z + .04)], 'metal', '#4f8f84', at(x, y, 0), 20) for r, z in ((.205, .08), (.205, .29))] for x, y in ((-.25, -.24), (.25, -.24), (-.25, .24), (.25, .24))]
    elif n == 8: h = plinth(p, '#7d8794', .30); [p.box((.30, .20, .12), 'matte', '#98a2b0', at(x, y, h + .04), .02) for x in (-.33, 0, .33) for y in (-.38, .38)]; [crystal(p, at(x, y, .28, ry=x*1.4), .085, l, '#a8dcff') for x, y, l in ((0, 0, .46), (-.17, .06, .30), (.17, -.04, .32))] if k == 1 else (p.box((.40, .40, .06), 'metal', '#d8a53c', at(z=.32, rz=.785), .02), p.box((.30, .30, .07), 'cloth', '#33479a', at(z=.33, rz=.785), .02)) if k == 2 else None
    elif n == 9: h = plinth(p, '#4f9f98', .22); p.lathe([(.44, .22), (.42, .28), (.34, .30), (.32, .42), (.40, .46), (.001, .47)], 'matte', '#fbf5e8') if k == 0 else (p.lathe([(.42, .22), (.44, .34), (.36, .34), (.34, .28), (.001, .28)], 'matte', '#fbf5e8'), p.lathe([(.35, .315), (.001, .32)], 'water', '#4fc4bc'), lotus(p, at(0, 0, .33, s=.62))) if k == 1 else (p.lathe([(.30, .30), (.36, .33), (.30, .36)], 'metal', '#e0c070'), p.ball((.30, .30, .10), 'mirror', '#d8f4f4', at(z=.30)))
    elif n == 10:
        h = plinth(p, '#6f5a92', .34); p.box((.86, .86, .03), 'matte', '#8d76ae', at(z=.345), .02); a = .33; pts = [[(-a, -a), (-a, a), (a, a), (a, -a), (-a*.4, -a), (-a*.4, a*.4), (a*.4, a*.4), (a*.4, -a*.4)], [(-a, a), (a, a), (a, 0), (-a*.4, 0), (-a*.4, -a), (a, -a)], [(-a, -a), (a, -a), (a, a), (-a, a), (-a, -a*.3), (a*.3, -a*.3), (a*.3, a*.3)]][k]; strokes(p, [(x, y, .37) for x, y in pts], .032, '#ffc040')
    elif n == 11:
        c, r_ = (('#e0b088', '#a8434a'), ('#cf9a7a', '#7a3f58'), ('#ecc8a0', '#c0663a'))[k]; p.box((.92, .92, .20), 'matte', c, at(z=.10), .02); v = [(-.50, -.50, .18), (.50, -.50, .18), (.50, .50, .18), (-.50, .50, .18), (-.28, 0, .56), (.28, 0, .56)]; p.add(v, [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4)], 'cloth', r_, smooth=False, vary=.3); [p.box((.98 - .15*j, .03, .02), 'cloth', mix_hex(r_, '#2a1518', .4), at(0, -.44 + .11*j, .23 + .083*j, rx=.65), .005) for j in range(4)]; p.box((.14, .14, .34), 'matte', '#8a6a60', at(.22, .16, .50), .01); p.ball(.05, 'glow', '#ff8a2a', at(.22, .16, .68), level=2, vary=0); p.box((.14, .10, .14), 'glow', '#ffd070', at(-.14, -.28, .36), .01, vary=0)
    elif n == 12: plinth(p, '#3f6b7d', .20, 'metal'); [p.ball(.035, 'metal', '#8fa3ad', at(x, y, .21), level=2) for x in (-.40, .40) for y in (-.40, .40)]; [gear(p, at(x, y, z, rx=pi/2), r, .10, c, int(8 + r*16)) for x, y, z, r, c in (((0, 0, .30, .36, '#e0a850'),), ((-.16, .14, .28, .25, '#a8bcc6'), (.20, -.18, .33, .20, '#e0a850')), ((0, 0, .28, .38, '#a8bcc6'), (0, 0, .40, .18, '#c9703a')))[k]]
    elif n == 14:
        h = plinth(p, '#46558f', .20); p.lathe([(.44, h), (.46, h + .02), (.44, h + .04)], 'metal', '#e6b04a', segs=40)
        if k == 0: [p.lathe([(r, -.02), (r + .035, 0), (r, .02)], 'metal', '#f0c868', at(0, 0, .46, rx=a, ry=b), 40) for r, a, b in ((.22, .3, 0), (.245, 1.3, .5), (.27, .8, -1.0))]; p.ball(.10, 'glow', '#ffd257', at(0, 0, .46), vary=0); p.lathe([(.16, .2), (.05, .26), (.05, .34)], 'metal', '#8a6a3a')
        elif k == 1: t = at(0, 0, .50, rz=.7) @ at(rx=1.0); p.lathe([(.001, -.34), (.07, -.34), (.09, -.05), (.13, 0), (.13, .30), (.16, .33), (.16, .40), (.001, .38)], 'metal', '#dba548', t, 32); p.ball((.13, .13, .03), 'glow', '#a8e4ff', t @ at(z=.40), vary=0); [p.tube([(0, 0, .46), (cos(a)*.28, sin(a)*.28, .2)], .028, 'wood', '#7a4a30') for a in (.5, 2.6, 4.7)]
        else: p.lathe([(.001, .20), (.24, .20), (.27, .26), (.27, .54), (.18, .66), (.18, .70)], 'glazed', '#5f7ac8', segs=40); p.lathe([(.18, .69), (.21, .70), (.21, .75), (.001, .76)], 'metal', '#e6b04a', segs=32); [star(p, at(sin(a)*.275, -cos(a)*.275, z, rz=a), .075, '#ffe08a') for a, z in ((0, .42), (-.7, .34), (.7, .47), (1.4, .32), (-1.4, .46))]
    else:
        plinth(p, '#8a3a50', .22); p.box((.84, .84, .05), 'metal', '#e8bc54', at(z=.24), .02); p.box((.72, .72, .06), 'cloth', '#a8304a', at(z=.26), .05)
        if k == 1: p.lathe([(.20, .30), (.22, .33), (.21, .40)], 'metal', '#f3cc62'); spikes(p, .40, .20, 7, .16, 'metal', '#f3cc62', .035, .15)
        elif k == 2: [p.box((s,)*3, 'matte', c, at(g.uniform(-.26, .26), g.uniform(-.24, .24), .32 + .10*i, rz=g.random()), .008) for i, (s, c) in enumerate(((.20, '#fff6ea'), (.15, '#f0d8d0'), (.11, '#ffffff'), (.08, '#ffffff')))]
        else: crystal(p, at(0, 0, .26), .13, .30, '#ff5a78', .5)
    return p
PAVING = ['#ead9a8', '#b9b59a', '#f3dfae', '#a9a2c0', '#efdfc0', '#e0c79a', '#e8d2a4', '#d6d0c2', '#f4efe2', '#dcd2e8', '#e4d8c8', '#d5dfe2', '#f2e2cc', '#c9d2ea']
