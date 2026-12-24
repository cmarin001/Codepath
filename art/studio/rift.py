"""Six places of the broken future, for The Fractured Timeline. The left of the foreground stays free for the companion."""
from tales import *
NEON = ['#38e0ff', '#ff4fa8', '#8f6bff', '#ffb84a', '#4dffc3']
STEEL = ['#2b3350', '#353d5e', '#252b46', '#3f4668']
def block(p, g, x, y, w, d, h, lit=.5, tone=None):
    """One building: steps, ribs, rows of windows (many of them dark) and a coloured edge."""
    tone = tone or g.choice(STEEL); colour = g.choice(NEON); z = 0
    for k, (s, t) in enumerate(((1, .62), (.8, .26), (.55, .12))):
        p.box((w*s, d*s, h*t), 'metal', tone, at(x, y, z + h*t/2), .04)
        rows, cols = max(1, int(h*t/.62)), max(2, int(w*s/.42))
        for j in range(rows):
            for i in range(cols):
                if g.random() < lit: p.box((.20, .04, .26), 'glow', g.choice(['#ffd79a', '#9fe6ff', '#ffc46b', colour]), at(x - w*s/2 + (i + .5)*w*s/cols, y - d*s/2 - .02, z + .35 + j*.62), .005, vary=0)
        z += h*t; p.box((w*s*1.04, d*s*1.04, .09), 'glow' if g.random() < lit else 'metal', colour if g.random() < .8 else tone, at(x, y, z), .01, vary=0)
    if g.random() < .5: p.tube([(x, y, z), (x, y, z + h*.3)], .04, 'metal', '#59618a'); p.ball(.10, 'glow', '#ff4a5a', at(x, y, z + h*.3), level=2, vary=0)
def crack(p, a, b, y, r, colour, g, deep=0):
    """A tear in the sky: a broken line of light with branches."""
    pts = [Vector((a[0] + (b[0]-a[0])*t + g.uniform(-1, 1)*(0 < t < 1), y, a[1] + (b[1]-a[1])*t + g.uniform(-1, 1)*(0 < t < 1))) for t in [i/8 for i in range(9)]]
    p.tube(pts, [r*(1 - .8*abs(i/4 - 1)) for i in range(9)], 'glow', colour, segs=6, vary=0)
    if deep < 2: [crack(p, (q.x, q.z), (q.x + g.uniform(-5, 5), q.z + g.uniform(-5, 2)), y, r*.5, colour, g, deep + 1) for q in pts[2:7:2]]
def shard(p, g, m, r, colour):
    v = [(cos(TAU*i/5 + g.uniform(-.3, .3))*r*g.uniform(.6, 1), 0, sin(TAU*i/5)*r*g.uniform(.7, 1.3)) for i in range(5)]; p.add(v + [(a, .07, c) for a, _, c in v], [(4, 3, 2, 1, 0), (5, 6, 7, 8, 9)] + [(i, (i+1) % 5, (i+1) % 5 + 5, i + 5) for i in range(5)], 'gem', colour, m, False)
def screen(p, m, w, h, g, kind=0, colour=None):
    colour = colour or g.choice(NEON); p.box((w, .10, h), 'metal', '#1a2036', m, .03); p.box((w*.93, .03, h*.90), 'ink', '#0a1428', m @ at(0, -.06, 0), .01, vary=0)
    if kind == 0:      # a graph that jumps
        q = [(-w*.42 + w*.84*i/16, -.09, h*(-.25 + .10*sin(i) + (.42 if i in (11, 12) else 0) + g.uniform(-.04, .04))) for i in range(17)]; p.tube(q, .018, 'glow', colour, m, 6, vary=0)
    elif kind == 1: [p.box((w*g.uniform(.2, .75), .02, h*.05), 'glow', colour if g.random() < .8 else '#ff5a5a', m @ at(-w*.06, -.09, h*(.36 - .10*k)), 0, vary=0) for k in range(8)]
    elif kind == 2:      # a map of machines
        n = [(g.uniform(-.38, .38)*w, g.uniform(-.34, .34)*h) for _ in range(8)]; [p.tube([(a[0], -.085, a[1]), (b[0], -.085, b[1])], .009, 'glow', '#3a7fae', m, 4, vary=0) for a, b in zip(n, n[1:] + n[:1])]; [p.ball(.055, 'glow', '#ff5a5a' if k == 3 else colour, m @ at(a[0], -.10, a[1]), level=2, vary=0) for k, a in enumerate(n)]
    else: [p.box((w*.07, .02, h*g.uniform(.1, .65)), 'glow', colour, m @ at(w*(-.36 + .12*k), -.09, -h*.05), 0, vary=0) for k in range(7)]
def street(low='#1a2038', high='#333c60', road='#3c4468'): return land(low, high, .05, road, 2.6, flat=True)

def storm():
    g = R(21); street('#241c40', '#3f3266', '#4a3c74'); sky(160, ((-34, 34), (6, 30)), 3, size=.08, y=62); p = Piece('orb rift'); [crack(p, (g.uniform(-3, 3), 22), (x, z), 50, .22, '#8ff0ff', g) for x, z in ((-20, 24), (19, 26), (-14, 6), (17, 7))]; p.done()
    c = Piece('ring'); m = at(1.6, 12, 4.6)      # the gate of the Great Boss, broken at the top
    for i in range(34):
        a = TAU*i/34
        if not 1.2 < a < 1.75: c.box((.95, .8, .62), 'metal', '#8a6a3a' if i % 2 else '#5a4a6a', m @ at(cos(a)*4.4, 0, sin(a)*4.4, ry=-a + pi/2), .08); c.box((.55, .06, .10), 'glow', '#7fe8ff', m @ at(cos(a)*4.3, -.44, sin(a)*4.3, ry=-a + pi/2), .02, vary=0)
    [gear(c, m @ at(cos(a)*5.6, .3, sin(a)*5.6, rx=pi/2), r, .3, '#a8803f') for a, r in ((.4, 1.1), (2.6, 1.3), (3.9, .9), (5.6, 1.2))]; c.done()
    q = Piece('orb eye'); [q.tube([(1.6 + cos(TAU*i/60)*r, 12.4 + .12*r, 4.6 + sin(TAU*i/60)*r) for i in range(61)], .05 + .03*k, 'glow', ['#e8fbff', '#8fe6ff', '#6a9cff', '#9a6bff'][k % 4], vary=0) for k, r in enumerate((.5, 1.0, 1.6, 2.3, 3.0, 3.6))]; q.done()
    s = Piece('shards'); [shard(s, g, at(1.6 + cos(a)*r, 9 + g.uniform(-9, 3), 4.6 + sin(a)*r*.8, rz=g.uniform(-1, 1), rx=g.uniform(-1, 1)), g.uniform(.15, .62), g.choice(['#8fe6ff', '#c9a8ff', '#ffd0f0', '#bfffe8'])) for a, r in [(g.uniform(0, TAU), g.uniform(3.4, 8)) for _ in range(46)]]; s.done()
    [copy('col%d' % (k % 2), lambda k=k: (lambda z: (column(z, at(), .55, 6, '#6f648f', '#c9973f', broken=k % 2), z.done())[1])(Piece('col')), at(x*(6.8 + .4*k), 1 + 5*k, 0)) for x in (-1, 1) for k in range(4)]; lamps([(1.6, 9, 4.6)], '#8fe6ff', 900, 3); lamps([(-5, 2, 4), (6, 4, 5)], '#b48cff', 260, 2)
def city():
    g = R(22); street(); sky(90, ((-36, 36), (14, 32)), 7, size=.07, y=66); p = Piece('orb tear'); crack(p, (-24, 30), (20, 14), 60, .26, '#ff7ad0', g); crack(p, (8, 31), (-10, 13), 61, .20, '#8fe6ff', g); p.done()
    f = Piece('far'); [block(f, g, x, g.uniform(34, 46), g.uniform(2.4, 4), 3, g.uniform(6, 17), .30) for x in range(-30, 31, 4)]; f.done(); b = Piece('near')
    for s in (-1, 1):
        for k in range(6): block(b, g, s*(8.0 + .7*k + g.uniform(0, 1)), 3 + 4.6*k, 3.4, 3, g.uniform(5, 11), .42 if (k + s) % 3 else .06)
    b.done(); r = Piece('bridge'); r.box((26, 1.2, .3), 'metal', '#39415f', at(0, 21, 5.4), .05); r.box((26, .06, .08), 'glow', '#38e0ff', at(0, 20.36, 5.5), 0, vary=0); [r.box((1.9, .9, .7), 'shell', '#c9d4f0', at(x, 20.8, 5.95), .2) for x in (-6, -3.9, 7)]; r.done()
    w = Piece('wreck'); m = at(4.3, 3.2, .55, rz=.7, rx=.12, ry=-.16); w.box((2.0, 3.2, .7), 'shell', '#7a86b8', m, .25); w.box((1.5, 1.5, .6), 'ink', '#0c1226', m @ at(0, .2, .55), .22); [w.ball((.2, .08, .1), 'glow', '#ff5a5a', m @ at(s*.7, -1.6, .1), level=2, vary=0) for s in (-1, 1)]
    for k in range(26): w.box((g.uniform(.15, .7), g.uniform(.15, .6), g.uniform(.1, .4)), 'matte', g.choice(['#4a5070', '#5c6285', '#363c58']), at(g.choice([-1, 1])*g.uniform(3, 6.4), g.uniform(-3, 14), .12, rz=g.uniform(0, 3), rx=g.uniform(-.4, .4)), .04, 3, .05)
    for x, y, c in ((-3.7, 4, '#38e0ff'), (3.9, 9, '#ff4fa8'), (-4.0, 14, '#ffb84a')): w.tube([(x, y, 0), (x, y, 3.6), (x - math.copysign(.9, x), y, 4)], .06, 'metal', '#4b5375'); w.box((.8, .14, .1), 'glow', c, at(x - math.copysign(1.1, x), y, 4), .02, vary=0)
    for x, z, c in ((-7.0, 3.6, '#ff4fa8'), (7.1, 4.4, '#38e0ff')): screen(w, at(x, 2.0, z, rz=-math.copysign(.5, x)), 1.7, 2.4, g, 1, c)
    w.done(); lamps([(-2.6, 4, 3.6)], '#38e0ff', 260, 2); lamps([(2.8, 9, 3.6)], '#ff4fa8', 300, 2); lamps([(-3, 14, 3.6), (4.4, 1, 2.2)], '#ffb84a', 160, 2)
def command():
    g = R(23); chamber(15, 11, 7, '#2a3254', '#39415f', '#1d243f', '#232a48'); p = Piece('wall'); [screen(p, at(-5.0 + 2.55*i, 10.6, 5.3 - 1.75*j), 2.35, 1.55, g, (i + j) % 4) for i in range(5) for j in range(2)]
    [screen(p, at(s*6.6, 5.6 + 2.6*k, 3.8, rz=-s*1.15), 2.1, 1.5, g, k + 1) for s in (-1, 1) for k in range(2)]; [p.box((13, .05, .07), 'glow', '#38e0ff', at(0, 10.7, z), 0, vary=0) for z in (.25, 6.5)]; p.done()
    d = Piece('desks')
    for x, y, a in ((4.2, 3.2, -.35), (-3.9, 6.2, .3), (4.4, 7.4, -.2)):
        m = at(x, y, 0, rz=a); d.box((3.0, 1.2, .14), 'metal', '#56608c', m @ at(z=1.15), .05); [d.box((.16, 1.0, 1.1), 'metal', '#3a4266', m @ at(s*1.3, 0, .55), .03) for s in (-1, 1)]; [screen(d, m @ at(-.72 + 1.45*k, .2, 1.85, rz=.16 - .32*k), 1.25, .85, g, k + 1) for k in range(2)]; [d.box((.09, .07, .02), 'glow', '#9fe6ff', m @ at(-.6 + .12*i, -.35 + .1*j, 1.24), 0, vary=0) for i in range(10) for j in range(2)]
    d.done(); h = Piece('table'); m = at(.6, 6.4, 0); h.lathe([(1.5, 0), (1.2, .25), (1.1, .9), (1.8, 1.1), (1.8, 1.25), (.01, 1.25)], 'metal', '#4a5480', m, 48); h.lathe([(1.62, 1.27), (1.70, 1.27), (1.70, 1.30), (1.62, 1.30)], 'glow', '#38e0ff', m, 48)
    [h.box((.16, .16, z), 'glow', '#8fe6ff' if (i, j) != (1, 0) else '#ff5a6a', m @ at(-.9 + .42*i, -.65 + .42*j, 1.3 + z/2), .01, vary=0) for i in range(5) for j in range(4) for z in [g.uniform(.15, 1.0)]]; [h.tube([(cos(TAU*i/40)*r, sin(TAU*i/40)*r, 1.5 + .5*k) for i in range(41)], .012, 'glow', '#38e0ff', m, 4, vary=0) for k, r in enumerate((1.5, 1.3, 1.0))]; h.done()
    lamps([(.6, 5.4, 2.6)], '#5fd8ff', 300, 2); lamps([(-3, 1, 5.4), (4, 2, 5.4)], '#ffcf9a', 220, 2); lamps([(-5, 9, 3), (5.6, 9, 3)], '#a88cff', 180, 2)
def watch():
    g = R(24); land('#1d2a44', '#34486a', .35, '#4d5a80', 1.6); hills(56, 9, '#2f3a68', 8); sky(120, ((-36, 36), (10, 30)), 9, size=.08, y=64); f = Piece('far'); [block(f, g, x, g.uniform(38, 46), 2.6, 2, g.uniform(3, 9), .35) for x in range(-28, 29, 4)]; f.done()
    p = Piece('watch'); m = at(1.8, 15, 0); p.lathe([(3.0, 0), (2.5, .5), (1.7, 2.5), (1.35, 7), (1.6, 8.4), (2.7, 9.2), (2.8, 10.6), (2.2, 11.2), (.01, 11.4)], 'metal', '#5a6696', m, 40, .1); p.lathe([(2.74, 9.5), (2.84, 9.6), (2.84, 10.2), (2.78, 10.3)], 'glow', '#ffb84a', m, 40)
    [p.box((.34, .12, 7), 'metal', '#39446f', m @ Matrix.Rotation(TAU*k/8, 4, 'Z') @ at(0, -1.62, 4, rx=.08), .03) for k in range(8)]; p.tube([(0, 0, 11), (0, 0, 15)], .08, 'metal', '#8a94c0', m); [p.tube([(cos(TAU*i/28)*r, sin(TAU*i/28)*r, z) for i in range(29)], .035, 'metal', '#8a94c0', m, 6) for r, z in ((.9, 12.3), (.6, 13.2), (.35, 14.1))]; p.ball(.26, 'glow', '#ff4a5a', m @ at(z=15.1), vary=0)
    p.lathe([(.01, 0), (.8, .18), (1.5, .7), (1.46, .74), (.76, .26), (.01, .08)], 'shell', '#c9d4f0', m @ at(-2.6, -1.4, 7.4, ry=-.7, rx=.9), 36); p.box((1.1, .2, 2.0), 'ink', '#0c1226', m @ at(0, -2.45, 1.1, rx=-.18), .06); p.box((1.3, .1, .1), 'glow', '#38e0ff', m @ at(0, -2.5, 2.2), .02, vary=0); p.done()
    w = Piece('walls'); [w.box((2.6, .5, 1.7), 'metal', '#3f4a74', at(s*(3.6 + 2.8*k), 8.2 + .5*k, .85, rz=-s*.12), .06) for s in (-1, 1) for k in range(4)]; [w.box((2.4, .06, .07), 'glow', '#38e0ff' if (k + s) % 3 else '#ff4a5a', at(s*(3.6 + 2.8*k), 7.92 + .5*k, 1.55, rz=-s*.12), 0, vary=0) for s in (-1, 1) for k in range(4)]; w.done()
    [copy('stone%d' % (k % 3), lambda k=k: (lambda z: (z.ball((.6, .5, .38), 'matte', '#46527a', at(z=.1), .2, 3, 3), z.done())[1])(Piece('stone')), at(x, y, 0, rz=k, s=g.uniform(.4, 1.2))) for k, (x, y) in enumerate(many(26, g, (-7, 7), (-4, 12), 2))]; lamps([(1.8, 11, 9)], '#ffb84a', 700, 2); lamps([(1.8, 11.4, 2.2), (-4, 5, 2.5)], '#38e0ff', 260, 2); lamps([(1.8, 12, 15)], '#ff4a5a', 500)
def mind():
    g = R(25); chamber(15, 12, 8, '#3a3560', '#4a4674', '#262347', '#2c2850'); p = Piece('mind'); m = at(1.4, 8, 3.7); p.ball(1.5, 'gem', '#7a6bff', m, .1, 2); p.ball((.9, .3, .9), 'glow', '#c9f6ff', m @ at(0, -1.38, 0), vary=0); p.ball((.42, .16, .42), 'ink', '#140c2c', m @ at(0, -1.62, 0), vary=0)
    [p.tube([m @ Vector((cos(TAU*i/60)*r, sin(TAU*i/60)*r*cos(t), sin(TAU*i/60)*r*sin(t))) for i in range(61)], .05, 'metal', '#c9a45a', segs=8) for r, t in ((2.2, .4), (2.5, 1.2), (2.8, 2.2))]; p.lathe([(2.2, 0), (1.8, .3), (1.0, .5), (.7, 1.3), (1.1, 1.6), (.01, 1.6)], 'metal', '#5a5590', at(1.4, 8, 0), 40)
    for k in range(9): a = TAU*k/9; p.tube([m @ Vector((cos(a)*1.6, .2, sin(a)*1.6)), m @ Vector((cos(a)*3.4, 1.6, sin(a)*3.0)), (1.4 + cos(a)*5.2, 11.6, 3.9 + sin(a)*3.6)], .07, 'glow' if k % 2 else 'metal', ['#8f6bff', '#38e0ff', '#ff4fa8'][k % 3], segs=8, vary=0)
    for x, y in ((-5.4, 5), (-5.0, 9), (5.8, 4.4), (6.0, 8.6)): t = at(x, y, 0); p.lathe([(.9, 0), (.9, .5), (.7, .55), (.7, .6)], 'metal', '#565f8c', t, 32); p.lathe([(.7, .6), (.7, 3.2)], 'mirror', '#4f7fae', t, 32); p.lathe([(.9, 3.2), (.9, 3.6), (.01, 3.7)], 'metal', '#565f8c', t, 32); [p.ball(g.uniform(.05, .14), 'glow', '#4dffc3', t @ at(g.uniform(-.4, .4), -.72, g.uniform(.8, 3)), level=2, vary=0) for _ in range(9)]
    p.done(); s = Piece('panels'); [screen(s, at(x, 11.9, z), 1.8, 1.2, g, k % 4) for k, (x, z) in enumerate(((-5.6, 5.4), (-3.4, 5.9), (6, 5.6), (-5.6, 3.8)))]; s.done(); lamps([(1.4, 5, 4)], '#b9a8ff', 420, 2); lamps([(-4.6, 4, 2.5), (5, 3.6, 2.5)], '#4dffc3', 160, 2); lamps([(0, 0, 6)], '#ffcfa0', 240, 2)
def vault():
    g = R(26); chamber(13, 30, 6.4, '#26304e', '#2f3858', '#1b2240', '#1f2744'); p = Piece('racks')
    for s in (-1, 1):
        for k in range(8):
            y = 1 + 3.2*k; on = (k + s) % 4 != 0; p.box((1.7, 2.3, 4.4), 'metal', '#343d62', at(s*4.7, y, 2.2), .06)
            for j in range(9): p.box((.05, 2.0, .34), 'ink', '#0c1226', at(s*3.84, y, .5 + .45*j), .01, vary=0); [p.box((.04, .09, .07), 'glow', g.choice(['#4dffc3', '#38e0ff', '#ffb84a']) if on else '#ff4a5a', at(s*3.80, y - .85 + .22*i, .5 + .45*j), 0, vary=0) for i in range(8) if g.random() < (.6 if on else .15)]
    [p.tube([(x, -4, 5.9), (x + .3*sin(x), 10, 5.6), (x, 28, 5.9)], .09, 'cloth', c) for x, c in ((-2.4, '#38608a'), (-2.0, '#7a3a6a'), (2.1, '#8a6a3a'), (2.5, '#38608a'))]; p.box((.10, 32, .03), 'glow', '#38e0ff', at(-3.2, 11, .02), 0, vary=0); p.box((.10, 32, .03), 'glow', '#38e0ff', at(3.2, 11, .02), 0, vary=0)
    p.lathe([(2.6, 0), (2.6, .4), (2.1, .5), (2.1, .3), (.01, .3)], 'metal', '#7a84b0', at(0, 26.4, 3, rx=pi/2), 48); p.lathe([(1.2, .5), (1.3, .5), (1.3, .54), (1.2, .54)], 'glow', '#ffb84a', at(0, 26.4, 3, rx=pi/2), 48); [p.tube([(0, 25.8, 3), (cos(a)*1.7, 25.8, 3 + sin(a)*1.7)], .12, 'metal', '#c9a45a') for a in (.5, .5 + TAU/3, .5 + 2*TAU/3)]; p.done()
    lamps([(0, y, 5) for y in (1, 8, 15, 22)], '#8fc8ff', 190, 2); lamps([(-2, -1, 2.4)], '#ffcfa0', 120, 2)
ROOM_ = (('#4a5688', '#38406c', '#262c52'), .10, (-.3, -.8, .9), .35, '#c0d0ff', 1.25)
RIFT = {'storm': (storm, NIGHT('#6a4a9a', '#33246a', '#120d32')), 'city': (city, NIGHT('#7a4a92', '#33306e', '#0f1234')), 'command': (command, ROOM_), 'watch': (watch, NIGHT('#5a6ab0', '#2a3474', '#0e1438')), 'mind': (mind, ROOM_), 'vault': (vault, ROOM_)}
