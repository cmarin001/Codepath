"""Twelve moments from the lives of the companions, two for each one. The page plays them as the short film of the tutor.
The left and the middle of the foreground stay free: the living painting of the animal stands there."""
from places import *
def chamber(w, d, h, wall, floor, beam='#4a2f20', back=None):
    p = Piece('room'); n = round(w/.7)
    [p.box((.68, d + 8, .1), 'wood', floor, at(-w/2 + .35 + .7*i, d/2 - 4, -.05), .012, 2, .01) for i in range(n)]
    p.box((w, .3, h), 'matte', back or wall, at(0, d + .15, h/2), .02, 3, .03); [p.box((.3, d + 8, h), 'matte', wall, at(s*w/2, d/2 - 4, h/2), .02, 3, .03) for s in (-1, 1)]; p.box((w, d + 8, .2), 'wood', beam, at(0, d/2 - 4, h), .02)
    [p.box((w, .26, .32), 'wood', beam, at(0, y, h - .2), .03) for y in range(-3, int(d) + 1, 3)]; return p.done()
def loaf(p, m, r, long=1): p.ball((r*long, r*.72, r*.55), 'shell', lambda q: mix(rgb('#8f4a1c'), rgb('#e8a855'), q.z/r + .45), m, .06, 3, 3); [p.tube([(x - r*.2, -r*.5, r*.40), (x + r*.2, r*.35, r*.42)], r*.05, 'matte', '#f7dcae', m, 6) for x in (-r*.4*long, 0, r*.4*long)]
def sky(n, box, seed, colour='#fff4cf', size=.05, y=48):
    p = Piece('orb stars'); g = R(seed); [p.ball(size*g.uniform(.5, 1.7), 'glow', colour, at(g.uniform(*box[0]), y, g.uniform(*box[1])), level=1, vary=0) for _ in range(n)]; return p.done()
def sea(low, high, z=-.3, near=-9):
    w = Piece('sea'); n = 100; v = [Vector((-50 + 100*i/n, near + 85*j/n, z + .16*noise.noise(Vector((i*.5, j*.7, 0))))) for j in range(n+1) for i in range(n+1)]; w.add(v, [(j*(n+1)+i, j*(n+1)+i+1, (j+1)*(n+1)+i+1, (j+1)*(n+1)+i) for j in range(n) for i in range(n)], 'water', lambda q: mix(rgb(low), rgb(high), noise.noise(q*.5) + .5)); return w.done()
def boat(p, m, sail='#f0e2c4', wood='#7a4a2c'):
    prof = [(-1.5, .5, .08), (-1, .16, .45), (0, .05, .58), (1, .16, .45), (1.65, .6, .06)]; n = 9; v = [(X, W*sin(pi*(i/(n-1) - .5)), z0 + (.8 - z0)*abs(2*i/(n-1) - 1)**1.6 + (.25 if abs(X) > 1.2 else 0)) for X, z0, W in prof for i in range(n)]
    p.add(v, [(a*n+i, a*n+i+1, (a+1)*n+i+1, (a+1)*n+i) for a in range(4) for i in range(n-1)], 'wood', wood, m); p.tube([(0, 0, .2), (0, 0, 2.9)], .045, 'wood', '#5a3d28', m); q = [(.08 + .3*sin(pi*t)*(1 - .3*u) + u*1.0*(1 - t), .12*sin(pi*t), .9 + 1.85*t) for t in [i/6 for i in range(7)] for u in (0, .5, 1)]; p.add(q, [(i*3+j, i*3+j+1, (i+1)*3+j+1, (i+1)*3+j) for i in range(6) for j in range(2)], 'cloth', sail, m); p.box((.05, .05, 1), 'wood', wood, m @ at(.6, 0, .9, ry=pi/2), .01)

def ember_oven():
    g = R(1); chamber(13, 9, 6.6, '#8a4a34', '#9a6a44', back='#7a3f2e'); p = Piece('oven'); brick = lambda q: mix(rgb('#8f3f28'), rgb('#cf7a4e'), noise.noise(q*3) + .5)
    p.box((5.6, 2.6, 1.5), 'matte', brick, at(1.2, 7.4, .75), .06, 5, .05); p.ball((2.7, 1.7, 2.6), 'matte', brick, at(1.2, 7.8, 1.6), .05, 5, 4); p.box((1.5, 1.5, 4), 'matte', brick, at(1.2, 8.3, 5), .05, 4, .05)
    for i in range(15): a = pi*i/14; p.box((.50, .8, .38), 'matte', '#e0a070' if i % 2 else '#c07a50', at(1.2 + cos(a)*1.45, 6.1, 1.65 + sin(a)*1.45, ry=-a), .05)
    p.ball((1.3, .25, 1.3), 'ember', '#2a0f08', at(1.2, 6.15, 1.65)); p.ball((1.1, .1, .5), 'glow', '#ff7a1a', at(1.2, 5.95, 1.75), vary=0); [flame(p, at(1.2 + x, 5.75, 1.75 + .1*abs(x)), r) for x, r in ((-.75, .30), (-.3, .48), (.2, .56), (.65, .36))]; p.done()
    q = Piece('bread')
    for s in (-1, 1):
        for k in range(4): z = 1 + 1.15*k; q.box((2.6, .8, .10), 'wood', '#6b4028', at(s*4.9, 7.6, z), .02); [loaf(q, at(s*4.9 - .95 + .62*i, 7.45, z + .19, rz=g.uniform(-.4, .4)), .29, 1.1) for i in range(4)]
    q.box((3.6, 1.5, .18), 'wood', '#b07c4c', at(4.2, 1.6, 1.25), .04); [q.box((.2, .2, 1.2), 'wood', '#8a5a34', at(4.2 + a, 1.6 + b, .6), .02) for a in (-1.6, 1.6) for b in (-.6, .6)]; [loaf(q, at(3.1 + .75*i, 1.5 + .2*(i % 2), 1.52), .36, 1.15) for i in range(4)]; q.ball((.5, .4, .3), 'cloth', '#f6e8cc', at(3.5, .95, 1.5), .08)
    for x, y in ((-4.6, 2.6), (-3.7, 3.4), (-5.2, 3.8)): q.ball((.55, .5, .75), 'cloth', '#e8d6b0', at(x, y, .62), .10); q.lathe([(.12, 1.25), (.3, 1.5)], 'cloth', '#e8d6b0', at(x, y, 0))
    [q.lathe([(.001, 0), (.36, .02), (.40, .3)], 'metal', '#c9773a', at(-3.6 + .95*i, 6.6, 5.0 - .12*(i % 2), rx=pi)) or q.tube([(-3.6 + .95*i, 6.6, 5), (-3.6 + .95*i, 6.6, 6.2)], .02, 'metal', '#5a4a42') for i in range(4)]; q.done()
    lamps([(1.2, 4.6, 2.2)], '#ff8a3a', 620, 3); lamps([(-3, 1, 4.6), (4, 0, 4.4)], '#ffb870', 130)
def ember_cup():
    chamber(12, 6, 6, '#5a4a5c', '#7a5238', back='#4d4258'); p = Piece('table'); p.box((13, 7, .4), 'wood', '#8f5f3a', at(0, -3.4, .95), .06, 5, .02)
    p.box((3.4, .1, 3.4), 'glow', '#8fb4e8', at(-2.6, 5.95, 3.6), 0, vary=0); [p.box(d, 'wood', '#5a3a28', at(-2.6 + x, 5.85, 3.6 + z), .02) for d, x, z in (((3.8, .16, .2), 0, 1.75), ((3.8, .3, .24), 0, -1.75), ((.2, .16, 3.6), 1.8, 0), ((.2, .16, 3.6), -1.8, 0), ((.12, .12, 3.4), 0, 0), ((3.4, .12, .12), 0, 0))]
    m = at(1.0, -3.0, 1.16, s=1.05); p.lathe([(.001, .0), (.95, .02), (1.05, .10), (.55, .10), (.001, .09)], 'shell', '#e8dcc8', m, 64, .1); p.lathe([(.32, .10), (.36, .18), (.62, .42), (.76, .80), (.80, 1.12), (.765, 1.12), (.70, .80), (.55, .46), (.001, .30)], 'shell', '#f3e8d6', m, 64, .1); p.tube([(.76, 0, .92), (1.12, 0, .90), (1.10, 0, .50), (.66, 0, .46)], .07, 'shell', '#f3e8d6', m, 12); p.tube([(cos(-1.75)*.66, sin(-1.75)*.66, .46), (cos(-1.6)*.75, sin(-1.6)*.75, .66), (cos(-1.78)*.785, sin(-1.78)*.785, .82), (cos(-1.6)*.81, sin(-1.6)*.81, 1.1)], .013, 'ink', '#4a3428', m, 6)
    flame(p, m @ at(0, 0, .95), .42); loaf(p, at(3.0, -2.2, 1.45), .5, 1.15); p.box((2.0, 1.3, .05), 'cloth', '#b5503a', at(3.0, -2.2, 1.18, rz=.2), .02); p.done(); lamps([(1.2, -4.6, 3.4)], '#ff9a45', 190, 2); lamps([(-2.6, 4.6, 3.6)], '#8fb4ff', 160, 4)
def moss_mountain():
    land('#e6dcd0', '#fff4e4', .12, '#f3e6d6', 1); hills(56, 7, '#d8a8a0', 4); p = Piece('mountain'); rock = lambda q: mix(rgb('#6a6070'), rgb('#b0a098'), noise.noise(q*.7) + .5); g = R(4); cx, cy = 1.6, 25
    for i in range(12):
        a = TAU*i/12 + .2; x, y = cx + cos(a)*6.4, cy + sin(a)*4.4; up = 1.4 if i % 3 == 0 else 0; k = .9*(1 if i % 2 else -1); p.tube([(x*1 , y, 5.6), (x + cos(a)*1.1 + k*.4, y - .3, 3.4 + up*.5), (x + cos(a)*.7 + k, y - .5, 1.3 + up), (x + cos(a)*.7 + k, y - .5, .2 + up)], [1.35, .95, .75, .85], 'matte', rock, segs=14, vary=.3); p.box((2.1, 2.2, .7), 'matte', rock, at(x + cos(a)*.7 + k, y - .8, .3 + up), .14, 4, .10)
    p.ball((9.2, 6.4, 2.4), 'matte', rock, at(cx, cy, 6.4), .30, 1.2); p.lathe([(8.4, 7.3), (8.7, 9.2), (8.2, 9.2), (8.0, 7.6)], 'matte', '#b8a894', at(cx, cy, 0, s=(1, .7, 1)), 48, .2)
    for _ in range(30): a, d = g.uniform(0, TAU), g.uniform(1, 6.6); gable(p, at(cx + cos(a)*d, cy + sin(a)*d*.62, 7.4 + 1.6*(1 - d/7), rz=g.uniform(-.4, .4)), 1.4, 1.3, g.uniform(1.5, 2.7), g.choice(['#e8cfa8', '#d9b890', '#c9a080']), g.choice(['#3f7a5a', '#4f8a5a', '#2f6a5a']), '#ffd070')
    tower(p, at(cx - 1.6, cy, 8.6), 1.0, 5.0, '#e8d6b4', '#2f6a5a', flag='#e8b84a'); p.done(); [copy('tree', tree, at(cx + x, cy + y, 8.0, s=.8, rz=x)) for x, y in ((-6, -2.6), (5.6, -2.6), (3, -3.6), (-3, -3.4), (7, 0), (-7.4, 0))]
    q = Piece('dust'); [q.ball(g.uniform(.5, 1.3), 'cloth', '#f6e6d4', at(cx + g.uniform(-9, 9), cy - g.uniform(4, 7), g.uniform(.1, .7)), .3, 2) for _ in range(26)]; q.done()
def moss_orchard():
    g = R(5); land('#4f8a45', '#86b85a', .15, '#d9c08c', 1.5); hills(48, 9, '#6fa88a', 3)
    for s in (-1, 1):
        for k in range(6): m = at(s*(4.6 + .3*k), 1.6 + 4.2*k, 0, rz=k*1.7 + s, s=1.25); copy('tree', tree, m)
    p = Piece('apples')
    for s in (-1, 1):
        for k in range(4): [p.ball(.13, 'shell', '#d8342a', at(s*(4.6 + .3*k) + g.uniform(-1.2, 1.2), 1.6 + 4.2*k - 1.75, 4.1 + g.uniform(-.7, .8)), level=2) for _ in range(16)]
    for s in (-1, 1): column(p, at(.6 + s*2.6, 19, 0), .55, 5.4, '#c9b89c')
    p.box((7.6, 1.2, .9), 'matte', '#d6c6a8', at(.6, 19, 5.8), .08); [p.box((9, 1, 4.2), 'matte', '#c9b89c', at(.6 + s*7.6, 19.4, 2.1), .08, 4, .06) for s in (-1, 1)]
    m = at(2.35, -.6, .02, rz=-.45, ry=.18, s=1.1)       # his father's helmet, with the seed packets
    p.lathe([(.62, 0), (.68, .25), (.66, .62), (.50, .98), (.24, 1.16), (.001, 1.2)], 'metal', '#7a9aa0', m, 48, .1); p.box((.78, .30, .13), 'ink', '#10181c', m @ at(0, -.58, .60), .04); [p.box((.10, .10, .9), 'metal', '#d8b060', m @ at(0, -.66, .42, rx=-.08), .02)]; p.lathe([(.64, .02), (.71, .06), (.64, .12)], 'metal', '#d8b060', m, 48)
    for i in range(9): x, y = 1.3 + .36*(i % 5) + g.uniform(-.1, .1), -2.2 + .40*(i//5) + g.uniform(-.1, .1); p.box((.26, .04, .34), 'cloth', '#efe0bc', at(x, y, .10, rx=-1.2, rz=g.uniform(-.9, .9)), .01); p.ball((.06, .02, .07), 'cloth', ['#d8342a', '#5f9a45', '#e8b03a'][i % 3], at(x, y - .02, .14), level=2)
    p.done(); [copy(('daisy', 'grass')[i % 2], [lambda: flowers('daisy', 5, '#fff6ff', '#ffcf5a', 'daisy'), lambda: grass('grass', 3)][i % 2], at(x, y, 0, rz=i)) for i, (x, y) in enumerate(many(90, g, (-7, 7), (-4.5, 14), 1.8))]
def vesper_archive():
    g = R(6); chamber(13, 9, 9, '#3f3560', '#6a4a3a', '#2f2440', '#352c58'); p = Piece('archive'); [shelf(p, at(s*5.4, 1.2 + 3.1*k, 0, rz=-s*pi/2 + s*.12), 3.0, 6.2, g) for s in (-1, 1) for k in range(-1, 3)]
    p.lathe([(3.3, -.2), (3.75, 0), (3.3, .25)], 'metal', '#d8a53c', at(-.2, 8.9, 4.9, rx=pi/2), 72); p.ball((3.4, .05, 3.4), 'glow', lambda q: mix(rgb('#17265e'), rgb('#3f5fb0'), .5 - q.z*.12), at(-.2, 8.95, 4.9), vary=0); [p.box((.10, .16, 6.8), 'metal', '#d8a53c', at(-.2, 8.75, 4.9, ry=a), .01) for a in (0, pi/3, -pi/3)]
    for _ in range(230):
        a, d = g.uniform(0, TAU), 3.1*math.sqrt(g.random()); x, z = -.2 + cos(a)*d, 4.9 + sin(a)*d
        if math.hypot(x - 1.2, z - 5.9) > 1.0: p.ball(g.choice([.03, .045, .08]), 'glow', '#fff4c8', at(x, 8.7, z), level=1, vary=0)        # one patch of the sky stays empty
    p.box((3.4, 1.5, .16), 'wood', '#7a4a30', at(3.6, 1.6, 1.5), .04); [p.box((.8, 1.3, 1.4), 'wood', '#5f3826', at(3.6 + s*1.2, 1.6, .7), .03) for s in (-1, 1)]; p.box((1.3, .9, .10), 'matte', '#f3ead4', at(3.2, 1.3, 1.66), .02); quill(p, at(3.9, 1.3, 1.66, ry=.5), .8, '#8a6a4a'); p.tube([(4.8, 1.8, 1.6), (4.8, 1.8, 2.5), (4.4, 1.6, 2.9)], .05, 'metal', '#d8a53c'); p.lathe([(.42, -.2), (.16, .15), (.05, .2)], 'cloth', '#3f8a6a', at(4.35, 1.55, 2.95)); p.ball(.13, 'glow', '#ffd98a', at(4.35, 1.5, 2.75), vary=0)
    m = at(-3.3, 6.2, 2.6, rx=-.55, rz=-.35); p.lathe([(.22, -1.3), (.24, 0), (.34, .1), (.36, 1.5), (.42, 1.6)], 'metal', '#c9973f', m @ at(rx=.0), 32); [p.tube([(-3.3, 6.2, 2.4), (-3.3 + cos(a)*1.1, 6.2 + sin(a)*1.1, 0)], .06, 'wood', '#6b3f28') for a in (0, 2.1, 4.2)]; p.done(); lamps([(4.2, 1.0, 2.6)], '#ffc070', 160); lamps([(-.2, 6.6, 5)], '#7f9aff', 420, 4); lamps([(0, -3, 6)], '#a080e0', 160, 3)
def vesper_atlas():
    g = R(7); chamber(12, 6, 6, '#2f2850', '#5a3a2c', back='#2a2448'); p = Piece('atlas'); p.box((13, 7, .4), 'wood', '#6b4030', at(0, -3.4, .95), .06, 5, .02); m = at(.75, -2.5, 1.35, rx=.42, rz=-.06)
    for s in (-1, 1):
        n = 14; v = [(s*1.9*i/n, y, .28*sin(pi*min(1, 1.15*i/n + .02))**.6 + .05) for i in range(n+1) for y in (-1.35, 1.35)]; p.add(v, [(2*i, 2*i+2, 2*i+3, 2*i+1) for i in range(n)], 'matte', '#f6ead0', m); p.box((1.95, 2.9, .10), 'cloth', '#33307a', m @ at(s*1.0, 0, 0), .03)
        for i in range(24):
            x, y = s*g.uniform(.3, 1.7), g.uniform(-1.15, 1.15)
            if x < .7 or y < -.1: p.ball((.045, .045, .02), 'metal', '#d8a53c', m @ at(x, y, .28*sin(pi*min(1, 1.15*abs(x)/1.9 + .02))**.6 + .07), level=1)
    for _ in range(34): a, d = g.uniform(0, TAU), .62*g.random(); p.ball((g.uniform(.08, .30), g.uniform(.08, .26), .05), 'ink', '#0c0e26', m @ at(1.25 + cos(a)*d, .55 + sin(a)*d, .30), level=2)
    [p.tube([(1.25 + cos(a)*.5, .55 + sin(a)*.5, .32), (1.25 + cos(a)*.9, .55 + sin(a)*.8, .34), (1.25 + cos(a + .3)*1.2, .55 + sin(a + .3)*1.05, .24)], [.07, .04, .008], 'ink', '#0c0e26', m, 8) for a in [TAU*k/9 for k in range(9)]]
    p.tube([(4.0, -1.0, 1.2), (4.0, -1.0, 3.0), (3.4, -1.3, 3.5)], .07, 'metal', '#d8a53c'); p.lathe([(.62, -.3), (.24, .2), (.07, .28)], 'cloth', '#3f8a6a', at(3.3, -1.4, 3.5)); p.ball(.2, 'glow', '#ffd98a', at(3.3, -1.5, 3.2), vary=0); p.box((2.8, .1, 2.8), 'glow', '#22336f', at(-3, 5.95, 3.8), 0, vary=0); [p.ball(.05, 'glow', '#fff4c8', at(-3 + g.uniform(-1.2, 1.2), 5.8, 3.8 + g.uniform(-1.2, 1.2)), level=1, vary=0) for _ in range(24)]; [p.box((.12, .16, 3), 'wood', '#4a3040', at(-3 + x, 5.8, 3.8), .02) for x in (-1.45, 0, 1.45)]; [p.box((3, .16, .12), 'wood', '#4a3040', at(-3, 5.8, 3.8 + z), .02) for z in (-1.45, 0, 1.45)]; p.done(); lamps([(2.6, -3.0, 3.4)], '#ffc070', 260, 2); lamps([(-3, 4, 4)], '#6f8aff', 200, 4)
def nova_harbour():
    sea('#12305a', '#2f6a9a'); hills(62, 6, '#24386a', 2); sky(150, ((-34, 34), (7, 26)), 3, size=.09, y=60); orb(-5.5, 55, 15, 3.6, '#fff2cf'); f = Piece('pier'); g = R(3); [f.box((4.4, .5, .16), 'wood', lambda q: mix(rgb('#4f3c34'), rgb('#8a6a52'), noise.noise(q*2) + .5), at(2.4 + g.uniform(-.1, .1), -8 + .55*j, .1), .02, 2, .01) for j in range(48)]; [f.tube([(x, y, -1), (x, y, .75)], .16, 'wood', '#4a3830') for x in (.2, 4.6) for y in range(-4, 18, 4)]
    [lamp(f, at(x, y, 1.15), .2, '#ffc25a') for x in (.2, 4.6) for y in range(-4, 18, 4)]; f.done(); p = Piece('port'); p.ball((7, 5, 1.6), 'matte', '#4a4a6a', at(11, 15, -.3), .3, 2); gable(p, at(8.2, 11.5, .7, rz=-.35), 4.2, 3.4, 3.4, '#d9c4a0', '#3a5a8a', '#ffc772'); p.box((1.6, .1, .8), 'cloth', '#3a5a8a', at(7.0, 9.9, 3.2, rz=-.35), .02); page(p, at(7.0, 9.8, 3.2, rz=-.35), .7, .45, 0); gable(p, at(12.5, 14, .7, rz=-.3), 3.6, 3, 3, '#c9b090', '#7a4a5a', '#ffc772')
    p.ball((3.4, 3, 1.6), 'matte', '#4f4a66', at(-8, 24, -.2), .35, 2); m = at(-8, 24, .8); p.lathe([(1.2, 0), (.85, 6.4), (1.1, 6.5), (1.1, 6.8), (.6, 6.8)], 'matte', '#f3ead8', m, 40); [p.lathe([(1.2 - .055*z, z), (1.17 - .055*z, z + .9)], 'matte', '#c9503f', m @ at(s=(1.02, 1.02, 1)), 40) for z in (1.0, 3.0, 5.0)]; p.ball((.62, .62, .7), 'glow', '#ffe9a0', m @ at(z=7.4), vary=0); p.lathe([(.95, 8.0), (.01, 9.0)], 'cloth', '#c9503f', m)
    boat(p, at(-3.6, 5.5, -.35, rz=.5, s=1.5)); boat(p, at(-2.4, 14, -.35, rz=-.3, s=1.5), '#e8a85a'); boat(p, at(-6.2, 11, -.35, rz=.2, s=1.4), '#8fc0c8'); p.done(); lamps([(2.4, y, 1.7) for y in (-4, 0, 4, 8)], '#ffb860', 60); lamps([(-8, 22, 8)], '#ffe0a0', 900, 3)
def nova_wave():
    sea('#174a78', '#7fc8e0'); sky(170, ((-34, 34), (6, 28)), 8, size=.10, y=60); g = R(2)
    for s in (-1, 1):      # the moon in two halves
        n, k = 40, 14; v, f = [], []
        for i in range(n+1):
            a = pi*i/n
            for j in range(k+1): u = j/k; edge = .45*sin(a*9)*.28; v.append((s*(sin(a)*4.4*u + edge*(1 - u)) , 0, cos(a)*4.4))
        f = [(i*(k+1)+j, i*(k+1)+j+1, (i+1)*(k+1)+j+1, (i+1)*(k+1)+j) for i in range(n) for j in range(k)]; p = Piece('orb moon'); p.add(v, f, 'glow', '#fff2cf', at(-3 + s*.75, 54, 14 + s*.5, ry=s*.10)); p.done()
    w = Piece('orb wave'); n, k = 70, 22; v = []
    for i in range(n+1):
        x = -15 + 32*i/n; h = 5.4*(.6 + .4*sin(i*.09)) + .5*noise.noise(Vector((x*.6, 0, 0)))
        for j in range(k+1): t = j/k; a = t*3.9; v.append((x + .3*noise.noise(Vector((x, t*3, 2))), 15 - 3.0*sin(a*.80)*t*1.2 - t*1.4, -.4 + h*sin(min(a, 2.9)*.62)**1.1 - max(0, t - .74)*5.2 + .18*noise.noise(Vector((x*1.6, t*7, 5)))))
    w.add(v, [(i*(k+1)+j, i*(k+1)+j+1, (i+1)*(k+1)+j+1, (i+1)*(k+1)+j) for i in range(n) for j in range(k)], 'gem', lambda q: mix(mix(rgb('#0f5a8a'), rgb('#59b8dc'), q.z/4.5), rgb('#f2fdff'), max(0, (q.z - 3.6)/1.6) + .25*noise.noise(q*1.6))); [w.ball(g.uniform(.02, .08), 'glow', '#f2fdff', at(g.uniform(-13, 15), 11 + g.uniform(-1, 1.6), g.uniform(3.2, 5.6)), level=2) for _ in range(120)]; w.done()
    p = Piece('ferry'); m = at(3.8, 9.0, .5, rz=.25, ry=-.26, s=2.1); boat(p, m, '#e8a85a'); [p.ball((.12, .11, .16), 'glow', '#ffd98a', m @ at(-1 + .38*i, -.05, .95), level=2, vary=0) for i in range(6)]; [crystal(p, at(x, y, -.4, rx=g.uniform(-.4, .4), ry=g.uniform(-.4, .4)), g.uniform(.2, .5), g.uniform(.6, 1.9), '#c8f2ff', .5, 5) for x, y in many(30, g, (-9, 9), (-2, 12), 2.4)]; p.done(); lamps([(3.8, 6.5, 3)], '#ffc870', 260, 2); lamps([(-3, 8, 9)], '#bfe4ff', 900, 5)
def mango_river():
    g = R(8); sea('#10284a', '#2f5f8a', -.25); hills(52, 8, '#26365f', 6); sky(150, ((-34, 34), (8, 28)), 5, size=.09, y=60); orb(6.5, 55, 17, 2.8, '#fff2cf'); p = Piece('banks')
    for s in (-1, 1): [p.ball((3.4, 3, 1.0), 'leaf', lambda q: mix(rgb('#16302e'), rgb('#2f5a48'), noise.noise(q) + .5), at(s*(7.6 + .2*k), -1 + 4.4*k, -.35), .3, 1.5) for k in range(8)]
    for _ in range(11): x = g.uniform(-20, 20); gable(p, at(x, 36 + g.uniform(-2, 2), .4), 3, 2.4, g.uniform(2.6, 4.6), '#5a5478', '#3a2f55', '#ffc772')
    tower(p, at(-4, 39, .4), 1.2, 7.5, '#665e86', '#3a2f55', '#ffc772'); p.done(); [copy('reeds%d' % (k % 2), lambda k=k: blades(Piece('reeds%d' % k), 60, .5, 1.7, ['#3f6a4a', '#5a7f52', '#8a8a52'], k, .03).done(), at(s*(5.4 + g.uniform(-.6, 1.2)), -2 + 1.3*k, -.3, rz=k, s=g.uniform(1, 1.5))) for s in (-1, 1) for k in range(14)]
    b = Piece('basket'); m = at(1.9, .6, -.24, rz=.2, s=1.35)      # the blanket that carries his name
    for k in range(7): r = .62 + .06*k; b.tube([(cos(TAU*i/40)*r*(1.35 + .03*sin(i*pi)), sin(TAU*i/40)*r, .08 + .085*k) for i in range(41)], .055, 'wood', '#b5824a' if k % 2 else '#8f6236', m, 8)
    b.lathe([(.001, .1), (.85, .12)], 'wood', '#6b4a2c', m @ at(s=(1.3, 1, 1)), 32); b.ball((1.05, .74, .34), 'cloth', '#7fb0e0', m @ at(0, 0, .55), .12, 3, 4); b.ball((.34, .30, .26), 'cloth', '#cfe4f8', m @ at(-.5, -.1, .80), .06); v = [(-.35 + .10*i + .55*j*.12, -.80 - .02*j, .62 - .16*j) for j in range(5) for i in range(9)]; b.add(v, [(j*9+i, j*9+i+1, (j+1)*9+i+1, (j+1)*9+i) for j in range(4) for i in range(8)], 'cloth', '#7fb0e0', m); [b.box((.05, .02, .10), 'glow', '#fff2cf', m @ at(-.18 + .13*i, -.86, .40), .01, vary=0) for i in range(5)]; b.done()
    q = Piece('fireflies'); [q.ball(.045, 'glow', '#ffe08a', at(g.uniform(-6, 6), g.uniform(-2, 14), g.uniform(.3, 3)), level=1, vary=0) for _ in range(50)]; q.done(); lamps([(1.6, -1.6, 2.4)], '#ffd9a0', 130); lamps([(5, 14, 14)], '#a8c4ff', 2400, 5)
def mango_table():
    g = R(9); land('#4a3f4c', '#6a5a5c', .03, '#c9b090', 3.4, flat=True); hills(56, 10, '#4a4a80', 3); sky(110, ((-34, 34), (12, 28)), 9, size=.09, y=60); p = Piece('square'); walls = ['#d9a27a', '#c98f6b', '#e0b890', '#b87a68']; roofs = ['#8a3a42', '#3f5a7a', '#5f3a4f', '#b5603a']
    for s in (-1, 1): [gable(p, at(s*(6.4 + .2*k), 2 + 3.4*k, 0, rz=-s*.5), 3, 2.6, g.uniform(2.8, 4), walls[(k + (s > 0)) % 4], roofs[k % 4]) for k in range(5)]
    [gable(p, at(x, 22, 0), 3.2, 2.6, 3.2 + g.random(), walls[i % 4], roofs[(i + 1) % 4]) for i, x in enumerate((-5, -1.6, 1.8, 5.2))]
    p.box((3.0, 10, .18), 'wood', '#a87444', at(1.2, 5.6, 1.4), .04); [p.box((.2, .2, 1.4), 'wood', '#7a5030', at(1.2 + s*1.3, y, .7), .02) for s in (-1, 1) for y in (1, 5.6, 10)]; [p.box((.8, 9, .12), 'wood', '#8f6038', at(1.2 + s*2.3, 5.6, .8), .03) for s in (-1, 1)]
    for k in range(6): y = 1.4 + 1.6*k; loaf(p, at(1.2 + .5*(-1)**k, y, 1.65), .34, 1.2); [p.lathe([(.001, 0), (.12, .01), (.24, .16), (.22, .16), (.11, .04), (.001, .03)], 'shell', '#7fa8c0' if (k + s) % 2 else '#f0e0c0', at(1.2 + s*1.05, y, 1.5), 28) for s in (-1, 1)]; p.tube([(1.2, y + .7, 1.5), (1.2, y + .7, 1.75)], .05, 'matte', '#f3ead4'); flame(p, at(1.2, y + .7, 1.86), .08)
    for k in range(5): y = 1 + 3.6*k; [lamp(p, at(-4.4 + 1.8*i, y, 4.5 - .5*(1 - (i/2.5 - 1)**2)), .20, ['#ffc25a', '#ff9a5a', '#ffe08a'][i % 3]) for i in range(6)]; p.tube([(-5.4 + 11*t, y, 5.1 - 1.0*sin(pi*t)) for t in [i/16 for i in range(17)]], .014, 'wood', '#3a2b2c', segs=5)
    m = at(3.55, .4, .75, rx=-.25, ry=.2, rz=-.25, s=1.1); p.ball((.52, .13, .50), 'wood', '#c9783a', m); p.ball((.40, .13, .40), 'wood', '#c9783a', m @ at(0, 0, .62)); p.lathe([(.17, 0), (.001, .01)], 'ink', '#20120c', m @ at(0, -.135, .35, rx=pi/2), 28); p.box((.11, .07, 1.3), 'wood', '#5a3420', m @ at(0, -.05, 1.5), .02); p.box((.20, .07, .32), 'wood', '#5a3420', m @ at(0, -.05, 2.25), .02); [p.tube([(-.035 + .014*i, -.15, 0), (-.035 + .014*i, -.11, 2.2)], .004, 'metal', '#f3e6c0', m, 4) for i in range(6)]; p.done()
    lamps([(x, y, 3.6) for x in (-2, 3) for y in (0, 5, 10, 16)], '#ffb45a', 130)
def limon_bus():
    g = R(10); sea('#1c2c40', '#3f5a74', .02); hills(50, 8, '#2f3a52', 5); p = Piece('street'); [gable(p, at(s*(6.6 + .4*k), 3 + 4*k, 0, rz=-s*.3), 3.4, 3, g.uniform(3, 5), '#59566e', '#33304a', '#ffb060' if k % 2 else '#2a2c40') for s in (-1, 1) for k in range(5)]
    for x, y in ((-3.6, 1.0), (4.9, 6.5), (-3.8, 12)): p.tube([(x, y, 0), (x, y, 4.4), (x - math.copysign(.8, x), y, 4.7)], .06, 'metal', '#2a2c3a'); p.ball((.24, .24, .16), 'glow', '#ffd08a', at(x - math.copysign(.9, x), y, 4.55), vary=0)
    m = at(1.7, 7.6, .32, rz=-.38, s=1.25); p.box((2.6, 6.6, 2.3), 'shell', '#e8b03a', m @ at(0, 0, 1.75), .22, 3, .01); p.box((2.66, 6.66, .18), 'matte', '#2a2430', m @ at(0, 0, 1.2), .04); p.box((2.2, .12, 1.05), 'glow', '#ffe2a0', m @ at(0, -3.32, 2.15), .05, vary=0); [p.box((.12, .86, .86), 'glow', '#ffe2a0', m @ at(s*1.31, -2.5 + 1.05*k, 2.15), .04, vary=0) for s in (-1, 1) for k in range(6)]; [p.ball((.20, .06, .20), 'glow', '#ff5a4a', m @ at(s*.95, -3.35, .95), level=2, vary=0) for s in (-1, 1)]; [p.lathe([(.001, -.2), (.55, -.2), (.55, .2), (.001, .2)], 'ink', '#15161e', m @ at(s*1.2, y, .5, ry=pi/2), 28) for s in (-1, 1) for y in (-2, 2)]
    for x in (-.55, .45): p.ball((.24, .10, .26), 'cloth', '#7a5a58', m @ at(x, -3.42, 1.85), level=3); [p.tube([(x + s*.14, -3.42, 2.05), (x + s*.17, -3.42, 2.25)], [.08, .01], 'cloth', '#7a5a58', m) for s in (-1, 1)]      # small ears behind the glass
    p.done(); r = Piece('rain'); [r.tube([(x, y, z), (x - .06, y, z - .55)], .008, 'glow', '#a8c4e0', segs=4, vary=0) for x, y, z in [(g.uniform(-9, 9), g.uniform(-4, 18), g.uniform(.6, 9)) for _ in range(420)]]; r.done(); lamps([(-2.8, 1, 4.2), (4, 6.5, 4.2), (-3, 12, 4.2)], '#ffc070', 220); lamps([(.6, 3.0, 2.6)], '#ffd890', 160, 2)
def limon_refuge():
    g = R(11); land('#4a6a5a', '#7a9a72', .12, '#cbb79a', 1.7); hills(50, 10, '#c98f9a', 7); p = Piece('refuge'); m = at(1.4, 12, 0); p.box((9.4, 5, 3.6), 'matte', '#f0ddbc', m @ at(z=1.8), .05, 4, .03); v = [(-5.4, -3.1, 3.6), (5.4, -3.1, 3.6), (5.4, 3.1, 3.6), (-5.4, 3.1, 3.6), (-4, 0, 6.6), (4, 0, 6.6)]; p.add(v, [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4)], 'cloth', '#a8563f', m, False, .25); [p.box((10.2 - .32*j, .05, .05), 'cloth', '#7a3a30', m @ at(0, -3.02 + .38*j, 3.72 + .37*j), .01) for j in range(8)]
    for x in (-3.4, -1.9, 2.0, 3.5): p.box((1.0, .08, 1.3), 'glow', '#ffcf7a', m @ at(x, -2.53, 2.0), .02, vary=0); p.box((1.2, .12, .12), 'wood', '#6b4632', m @ at(x, -2.55, 1.3), .02); p.box((.07, .12, 1.3), 'wood', '#6b4632', m @ at(x, -2.57, 2.0), .01); p.box((1.0, .12, .07), 'wood', '#6b4632', m @ at(x, -2.57, 2.0), .01)
    p.box((1.3, .14, 2.3), 'wood', '#3f7a70', m @ at(0, -2.55, 1.35), .04); [p.box((2.2 + .5*k, .6, .2), 'matte', '#c9b8a0', m @ at(0, -2.8 - .5*k, .32 - .2*k + .1), .03) for k in range(2)]; p.tube([(1.0, -2.6, 3.0), (1.0, -3.2, 3.0)], .04, 'metal', '#3a2b2c', m); lamp(p, m @ at(1.0, -3.2, 2.6), .34, '#ffc25a'); p.box((1.0, 1.0, 2.4), 'matte', '#a8705a', m @ at(-3, .6, 6.2), .05)
    for s in (-1, 1): p.box((.5, .5, 2.4), 'matte', '#b8a08a', at(1.1 + s*2.3, 3.4, 1.2), .06, 4, .04); [p.box((.10, .08, 1.5), 'wood', '#e8dcc4', at(1.1 + s*(2.9 + .42*j), 3.4, .8), .02) for j in range(14)]; p.box((5.8, .07, .10), 'wood', '#e8dcc4', at(1.1 + s*5.5, 3.45, 1.15), .01)
    b = at(2.75, -.7, 0, s=1.1); [p.tube([(cos(TAU*i/36)*(.50 + .05*k)*1.3, sin(TAU*i/36)*(.50 + .05*k), .07 + .085*k) for i in range(37)], .055, 'wood', '#b5824a' if k % 2 else '#8f6236', b, 8) for k in range(6)]; p.ball((.72, .52, .26), 'cloth', '#d8604a', b @ at(z=.46), .12, 3, 4); p.ball((.24, .22, .21), 'cloth', '#4a4452', b @ at(-.1, -.12, .74), .04); [p.tube([(-.1 + s*.12, -.12, .88), (-.1 + s*.17, -.12, 1.05)], [.075, .008], 'cloth', '#4a4452', b) for s in (-1, 1)]; [p.ball((.05, .03, .055), 'glow', '#ffe08a', b @ at(-.1 + s*.09, -.33, .77), level=2, vary=0) for s in (-1, 1)]; p.done()
    [copy('tree', tree, at(x, y, 0, rz=x, s=1.3)) for x, y in ((-7, 9), (9.5, 10), (-9, 17), (11, 18))]; [copy(('grass', 'daisy')[i % 3 == 0], [lambda: grass('grass', 3), lambda: flowers('daisy', 5, '#fff6ff', '#ffcf5a', 'daisy')][i % 3 == 0], at(x, y, 0, rz=i)) for i, (x, y) in enumerate(many(80, g, (-7, 7), (-4.5, 9), 1.9))]; lamps([(2.4, 8.2, 2.7)], '#ffb450', 330, 2); lamps([(-1, 8.4, 2), (4.5, 8.4, 2)], '#ffc070', 130)
NIGHT = lambda a, b, c: ((a, b, c), .35, (.4, -.6, .8), .55, '#a8c0ff', .55)
ROOM = (('#8a7480', '#6a5a78', '#4a4266'), 0, (-.3, -.8, .9), .5, '#ffe0c0', 1.5)
# who, how it is built and its air, as in places.AIR
TALE = {'ember': [(ember_oven, ROOM), (ember_cup, ROOM)], 'moss': [(moss_mountain, (('#ffe0b8', '#e8b0a8', '#7f8fc0'), .35, (-.8, -.5, .5), 3.0, '#ffd8a8', .9)), (moss_orchard, (('#ffe9c0', '#a8d8f0', '#4f9ad8'), .5, (-.6, -.5, .7), 3.3, '#ffe6b0', .9))],
 'vesper': [(vesper_archive, ROOM), (vesper_atlas, ROOM)], 'nova': [(nova_harbour, NIGHT('#5a6aa0', '#26386f', '#0f1a40')), (nova_wave, NIGHT('#4f7ab0', '#223a78', '#0c1638'))],
 'mango': [(mango_river, NIGHT('#4a5a90', '#22305f', '#0e1636')), (mango_table, NIGHT('#6a5a90', '#33346a', '#141a40'))], 'limon': [(limon_bus, NIGHT('#4a5672', '#2a3450', '#161c30')), (limon_refuge, (('#ffd0a8', '#e8a0a8', '#6a78b0'), .45, (-.8, .1, .5), 2.0, '#ffc8a0', .8))]}
