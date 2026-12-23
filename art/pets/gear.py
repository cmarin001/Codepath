"""Market pieces, fitted to whichever body is passed in. Object names are gear_<position in realm.js gear>.
Material 'tint' takes the item colour in the browser."""
import math
import bpy
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree
from quadruped import mesh_object, material, ball_object

class Fitter:
    def __init__(self, body, rig):
        self.rig, self.body = rig, body
        me = body.data
        self.tree = BVHTree.FromPolygons([v.co for v in me.vertices], [p.vertices[:] for p in me.polygons])
        self.kd = KDTree(len(me.vertices))
        for v in me.vertices: self.kd.insert(v.co, v.index)
        self.kd.balance()
        self.tint, self.metal = material('tint', (.9, .2, .2), .6), material('metal', (.95, .68, .22), .25)
        self.tint2 = material('trim', (.98, .93, .82), .7)
    def surface(self, center, direction, lift):
        hit = self.tree.ray_cast(center, direction, 2)[0]
        return (hit if hit else center + direction * .1) + direction * lift
    def ring(self, name, center, axis, width, lift, drop=None, mat=None, segs=48, start=0, rows=2):
        """Band around the body. drop(angle) hangs the lower edge; angle 0 is the front/top reference."""
        axis = Vector(axis).normalized()
        ref = Vector((0, -1, 0)); ref = (ref - axis * ref.dot(axis))
        if ref.length < .3: ref = Vector((0, 0, 1)) - axis * axis.z
        ref.normalize(); side = axis.cross(ref)
        v, f = [], []
        for r in range(rows + 1):
            for s in range(segs):
                a = 2 * math.pi * s / segs
                aa = a if a <= math.pi else a - 2 * math.pi
                length = width + (drop(aa) if drop else 0)
                d = (ref * math.cos(a) + side * math.sin(a)).normalized()
                c = Vector(center) - axis * (length * r / rows - width / 2)
                bulge = .006 * math.sin(math.pi * r / rows)
                v.append(self.surface(c, d, lift + bulge))
        for r in range(rows):
            for s in range(segs):
                a, b = r * segs + s, r * segs + (s + 1) % segs
                f.append((a, a + segs, b + segs, b))
        # relax ray noise so the cloth hangs smoothly
        for _ in range(14 if rows > 4 else 3):
            w = [p.copy() for p in v]
            for r in range(rows + 1):
                for s in range(segs):
                    v[r*segs+s] = w[r*segs+s] * .5 + (w[r*segs+(s+1) % segs] + w[r*segs+(s-1) % segs]) * .25
                    if rows > 4 and 0 < r < rows: v[r*segs+s] = v[r*segs+s] * .6 + (w[(r-1)*segs+s] + w[(r+1)*segs+s]) * .2
        o = mesh_object(name, v, f, mat or self.tint)
        m = o.modifiers.new('thick', 'SOLIDIFY'); m.thickness = .014; m.offset = 1
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.modifier_apply(modifier=m.name)
        return o
    def drape(self, o):
        """Copy bone weights from the nearest skin so cloth bends with the animal."""
        groups = {g.index: g.name for g in self.body.vertex_groups}
        for v in o.data.vertices:
            near = self.kd.find_n(v.co, 4)
            for _, i, d in near:
                for g in self.body.data.vertices[i].groups:
                    n = groups[g.group]
                    vg = o.vertex_groups.get(n) or o.vertex_groups.new(name=n)
                    vg.add([v.index], g.weight / 4, 'ADD')
        o.parent = self.rig.o
        o.modifiers.new('Armature', 'ARMATURE').object = self.rig.o
    def join(self, name, parts):
        bpy.ops.object.select_all(action='DESELECT')
        for p in parts: p.select_set(True)
        bpy.context.view_layer.objects.active = parts[0]
        bpy.ops.object.join(); parts[0].name = name
        return parts[0]

def slab(name, outline, y, depth, mat, at, scale=1, turn=0):
    """Flat charm facing forward: heart, star, bone."""
    n = len(outline); m = Matrix.Translation(at) @ Matrix.Rotation(turn, 4, 'X')
    v = [m @ Vector((x*scale, y + d, z*scale)) for d in (-depth/2, depth/2) for x, z in outline]
    f = [tuple(range(n)), tuple(reversed(range(n, 2*n)))] + [(i, i + n, (i+1) % n + n, (i+1) % n) for i in range(n)]
    o = mesh_object(name, v, f, mat)
    for p in o.data.polygons: p.use_smooth = False
    return o
HEART = [(16*math.sin(t)**3/16, (13*math.cos(t) - 5*math.cos(2*t) - 2*math.cos(3*t) - math.cos(4*t))/16) for t in [2*math.pi*i/28 for i in range(28)]]
def star(n=5, inner=.45): return [((1 if i % 2 == 0 else inner)*math.sin(math.pi*i/n), (1 if i % 2 == 0 else inner)*math.cos(math.pi*i/n)) for i in range(2*n)]
def tube(name, pts, r, mat, k=8):
    v, f = [], []
    pts = [Vector(p) for p in pts]
    for i, p in enumerate(pts):
        d = (pts[min(i+1, len(pts)-1)] - pts[max(i-1, 0)]).normalized()
        a = d.cross(Vector((.3, .2, 1) if abs(d.z) < .9 else (1, 0, 0))).normalized(); b = d.cross(a)
        rr = r[i] if isinstance(r, (list, tuple)) else r
        for j in range(k): v.append(p + (a*math.cos(2*math.pi*j/k) + b*math.sin(2*math.pi*j/k))*rr)
    for i in range(len(pts)-1):
        for j in range(k): f.append((i*k+j, i*k+(j+1) % k, i*k+k+(j+1) % k, i*k+k+j))
    f += [tuple(reversed(range(k))), tuple(range(len(v)-k, len(v)))]
    return mesh_object(name, v, f, mat)

def dress(body, rig, neck, neck_axis, chest_y, chest_z, crown, crown_scale, reach, lift=.02, head=None, medallion=False):
    """neck/neck_axis: collar plane. crown: point between the ears. reach: toy spot in front of the paws."""
    F = Fitter(body, rig); tint, metal, trim = F.tint, F.metal, F.tint2
    skull = Fitter(head, rig) if head else F      # a bird's head is a separate piece on an upright body
    out = []
    front = Vector()
    if medallion:
        # Mango's own collar has no inventory slot or saved purchase.
        band = F.ring('ribbon', neck, neck_axis, .050, lift + .012)
        F.drape(band)
        edge = min((v.co for v in band.data.vertices if abs(v.co.x) < .02), key=lambda c: c.y + c.z*.5)
        center = Vector((0, edge.y-.038, edge.z-.114))
        gold = material('gold', (.99, .52, .06), .27)
        amber = material('amber', (.58, .22, .025), .4)
        parts = [ball_object('disc', center, (.046, .011, .052), gold),
                 tube('loop', [edge, center + Vector((0, 0, .045))], .010, gold)]
        parts.append(tube('leaf', [center + Vector((x, -.012, z)) for x,z in
                     [(0,-.024),(-.015,.002),(0,.024),(.015,.002),(0,-.024)]], .0035, amber))
        for radius, depth, width, mat in ((.043, -.009, .005, gold), (.033, -.011, .0025, amber)):
            ring = [center + Vector((radius*math.cos(a), depth, radius*1.12*math.sin(a))) for a in (i*math.pi/16 for i in range(33))]
            parts.append(tube('rim', ring, width, mat))
        for piece in parts: rig.attach(piece, 'chest')
        out.append(F.join('gear_-1', [band] + parts))
    # 6-8 collars
    charms = {
        6: lambda: [slab('c', HEART, 0, .02, metal, front + Vector((0, -.012, -.055)), .042, .2)],
        7: lambda: [ball_object('c', front + Vector((0, -.012, -.050)), .040, metal), ball_object('c2', front + Vector((0, -.045, -.066)), .011, material('dark', (0, 0, 0)))],
        8: lambda: [slab('c', [(0, 1), (.7, .35), (.7, -.35), (0, -1), (-.7, -.35), (-.7, .35)], 0, .026, tint, front + Vector((0, -.012, -.058)), .046, .2)]}
    for i, charm in charms.items():
        band = F.ring('band', neck, neck_axis, .048, lift); F.drape(band)
        tip = min((v.co for v in band.data.vertices if abs(v.co.x) < .03), key=lambda c: c.y + c.z*.5)
        front.xyz = (0, tip.y - .004, tip.z + .012)
        parts = charm()
        for p in parts: rig.attach(p, 'chest')
        out.append(F.join('gear_%d' % i, [band] + parts))
    # 9 is every bandana, tied at the back. The browser tints one shape per item.
    for i in (9,):
        cloth = F.ring('cloth', neck, neck_axis, .05, lift + .030, drop=lambda a: .23*max(0, 1 - abs(a)/1.0)**.85, rows=10, segs=64); F.drape(cloth)
        back = F.surface(Vector(neck), Vector((0, .75, .65)).normalized(), lift + .015)
        ties = [ball_object('k', back, .026, tint)] + [ball_object('t', back + Vector((s*.05, .012, -.012)), (.045, .012, .022), tint) for s in (1, -1)]
        for p in ties: rig.attach(p, 'chest')
        out.append(F.join('gear_%d' % i, [cloth] + ties))
    # 12 is every walking harness
    for i in (12,):
        rows = 10; v, f = [], []
        if head:
            girth = F.ring('girth', (0, chest_y, chest_z), (0, 0, 1), .05, lift)
            yoke = F.ring('yoke', neck, neck_axis, .045, lift)
            for r in range(rows + 1):
                z = neck[2] + (chest_z - neck[2])*r/rows
                for x in (.03, -.03): v.append(F.surface(Vector((x, chest_y, z)), Vector((0, -1, 0)), lift + .004))
            for r in range(rows): f.append((2*r, 2*r+1, 2*r+3, 2*r+2))
            strap = mesh_object('strap', v, f, tint)
            for o in (girth, yoke, strap): F.drape(o)
            pin = ball_object('r', v[-1] + Vector((.03, -.012, 0)), .024, metal); rig.attach(pin, 'chest')
            out.append(F.join('gear_%d' % i, [girth, yoke, strap, pin]))
            continue
        girth = F.ring('girth', (0, chest_y + .16, chest_z), (0, 1, 0), .055, lift)
        yoke = F.ring('yoke', (0, neck[1] + .055, neck[2] - .05), (0, neck_axis[1]*1.15, neck_axis[2]), .05, lift)
        a, b = neck[1] + .11, chest_y + .16
        for r in range(rows + 1):
            y = a + (b - a)*r/rows
            for x in (-.03, .03): v.append(F.surface(Vector((x, y, chest_z)), Vector((0, 0, 1)), lift + .004))
        for r in range(rows): f.append((2*r, 2*r+1, 2*r+3, 2*r+2))
        strap = mesh_object('strap', v, f, tint)
        for o in (girth, yoke, strap): F.drape(o)
        d = Vector((v[-1][0] - .03, b, v[-1][2] + .03))
        ring = tube('r', [d + Vector((0, .032*math.cos(t), .032*math.sin(t))) for t in [i_*math.pi/8 for i_ in range(17)]], .007, metal, 6); rig.attach(ring, 'chest')
        out.append(F.join('gear_%d' % i, [girth, yoke, strap, ring]))
    # 3 flower crown, 4 star beanie, 5 forest beret
    c, k = Vector(crown), crown_scale
    def top(x, y, up): return skull.surface(Vector((x, y, c.z - .15)), Vector((0, 0, 1)), up)
    loop = [top(c.x + k*.92*math.cos(t), c.y + k*.80*math.sin(t), .024) for t in [i_*2*math.pi/20 for i_ in range(21)]]
    parts = [tube('vine', loop, .011, material('leaf', (.22, .45, .18)), 6)]
    for n, p in enumerate(loop[:-1:2]):
        col = tint if n % 2 == 0 else trim
        for q in range(5): parts.append(ball_object('p', p + Vector((.022*math.cos(q*1.2566), .022*math.sin(q*1.2566), .012)), (.017, .017, .010), col))
        parts.append(ball_object('m', p + Vector((0, 0, .02)), .011, metal))
    for p in parts: rig.attach(p, 'head')
    out.append(F.join('gear_3', parts))
    parts = []
    dome, faces = [], []
    for r in range(9):
        q = r/8*math.pi/2
        for s in range(28):
            t = 2*math.pi*s/28
            base = top(c.x + k*math.cos(t)*math.cos(q), c.y + k*.9*math.sin(t)*math.cos(q), .014)
            dome.append(Vector((base.x, base.y, base.z + k*.85*math.sin(q))))
    for r in range(8):
        for s in range(28): faces.append((r*28+s, r*28+(s+1) % 28, r*28+28+(s+1) % 28, r*28+28+s))
    parts.append(mesh_object('dome', dome, faces, tint))
    parts.append(tube('cuff', [top(c.x + k*1.02*math.cos(t), c.y + k*.92*math.sin(t), .02) for t in [i_*2*math.pi/28 for i_ in range(29)]], .020, trim))
    peak = max(p.z for p in dome)
    parts.append(ball_object('pom', (c.x, c.y, peak + .02), .038, trim))
    parts.append(slab('s', star(), 0, .012, metal, (c.x, c.y - k*.86, c.z + k*.42), .032, .55))
    for p in parts: rig.attach(p, 'head')
    out.append(F.join('gear_4', parts))
    mid = top(c.x, c.y, .03)
    parts = [ball_object('disc', mid + Vector((.03, .01, .004)), (k*1.35, k*1.2, .042), tint, .12), ball_object('stem', mid + Vector((.03, .01, .052)), (.009, .009, .022), tint),
             tube('rim', [top(c.x + k*.85*math.cos(t), c.y + k*.75*math.sin(t), .014) for t in [i_*2*math.pi/20 for i_ in range(21)]], .015, tint)]
    for p in parts: rig.attach(p, 'head')
    out.append(F.join('gear_5', parts))
    # 14-19 toys, on the ground in front
    R = Vector(reach)
    def wind(center, r):
        ps = [ball_object('core', center, r*.95, tint)]
        for q in range(5):
            m = Matrix.Rotation(q*.75, 3, 'X') @ Matrix.Rotation(q*1.1, 3, 'Y')
            ps.append(tube('w', [center + m @ Vector((r*math.cos(t), r*math.sin(t), .012*(q-2))) for t in [i_*2*math.pi/20 for i_ in range(21)]], .009, trim if q % 2 else tint, 5))
        return ps
    bone = [(-1, .32), (-.8, .5), (-.6, .28), (.6, .28), (.8, .5), (1, .32), (.88, 0), (1, -.32), (.8, -.5), (.6, -.28), (-.6, -.28), (-.8, -.5), (-1, -.32), (-.88, 0)]
    toys = {
        14: lambda: [tube('rod', [R + Vector((.10, .10, .02)), R + Vector((.03, -.02, .30))], .008, trim, 6)] + [ball_object('f', R + Vector((.03 + .035*math.sin(q*1.3), -.03 - .01*q, .27 - .03*q)), (.016, .010, .06), tint if q % 2 else trim, .3*q) for q in range(5)],
        15: lambda: [ball_object('b', R + Vector((0, 0, .062)), .062, tint), tube('belt', [R + Vector((.063*math.cos(t), .063*math.sin(t), .062)) for t in [i_*2*math.pi/20 for i_ in range(21)]], .009, trim, 6), ball_object('j', R + Vector((0, -.055, .075)), .018, metal)],
        16: lambda: [tube('b', [R + Vector((-.16 + .08*q, 0, .035)) for q in range(5)], .030, tint)] + [tube('n', [R + Vector((x, 0, .035)), R + Vector((x + .012, 0, .035))], .036, trim) for x in (-.09, .0, .09)] + [ball_object('l', R + Vector((.10, .0, .09)), (.05, .008, .018), tint, .5)],
        17: lambda: [slab('b', bone, 0, .05, tint, R + Vector((0, 0, .065)), .125)],
        18: lambda: wind(R + Vector((0, 0, .075)), .075) + [tube('tail', [R + Vector((.02*q, .05 + .03*math.sin(q), .008)) for q in range(9)], .006, trim, 5)],
        19: lambda: [ball_object('m', R + Vector((0, 0, .042)), (.040, .075, .040), tint), ball_object('n', R + Vector((0, -.075, .038)), .010, material('pink', (.86, .36, .36)))] + [ball_object('e', R + Vector((s*.028, -.035, .082)), (.022, .008, .022), trim) for s in (1, -1)] + [tube('t', [R + Vector((.02*math.sin(q), .07 + .025*q, .02)) for q in range(6)], .006, trim, 5)]}
    for i, make in toys.items():
        parts = make()
        for p in parts: rig.attach(p, 'root')
        if len(parts) == 1:
            parts[0].name = 'gear_%d' % i
            out.append(parts[0])
        else: out.append(F.join('gear_%d' % i, parts))
    return out
