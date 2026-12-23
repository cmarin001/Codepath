"""The cozy house and the moonlit garden, as separate pieces that snap to one grid. One script, two levels of detail:
film (HI=1): more leaves, finer shapes, Cycles materials.   game: light meshes with the soft shadows baked into their colours.
blender -b --factory-startup -P kit.py -- <garden.glb> [review folder]"""
import bpy, bmesh, sys, os, math, random
from mathutils import Vector, Matrix, noise
from mathutils.bvhtree import BVHTree
HI = os.environ.get('HI') == '1'; CELL = 1.6
sin, cos, pi, TAU = math.sin, math.cos, math.pi, 2*math.pi
def rgb(h): return tuple((c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4) for c in (int(h[i:i+2], 16)/255 for i in (1, 3, 5)))
def mix(a, b, t): t = max(0, min(1, t)); return tuple(x + (y-x)*t for x, y in zip(a, b))
def at(x=0, y=0, z=0, rx=0, ry=0, rz=0, s=1): return Matrix.Translation((x, y, z)) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(rx, 4, 'X') @ (Matrix.Diagonal((*s, 1)) if isinstance(s, tuple) else Matrix.Scale(s, 4))
MATS = {'matte': (.9, 0), 'wood': (.62, 0), 'leaf': (.62, 0), 'glazed': (.22, 0), 'metal': (.35, .85), 'cloth': (1, 0), 'water': (.05, 0), 'glow': (.6, 0), 'glass': (.1, 0)}

class Piece:
    """Collects shapes, colours and materials, and becomes one object."""
    def __init__(self, name): self.name, self.v, self.c, self.f, self.m, self.s = name, [], [], [], [], []
    def add(self, verts, faces, mat, colour, m=Matrix(), smooth=True, vary=.10):
        o = len(self.v); flat = isinstance(colour, str); base = rgb(colour) if flat else None
        for p in verts:
            q = m @ Vector(p); c = base if flat else colour(Vector(p)); n = 1 + vary*(noise.noise(q*2.3 + Vector((3, 7, 1))) + .6*noise.noise(q*7))
            self.v.append(q); self.c.append(tuple(max(0, min(1, x*n)) for x in c))
        flip = m.to_3x3().determinant() < 0
        for f in faces: f = tuple(o+i for i in f); self.f.append(f[::-1] if flip else f); self.m.append(mat); self.s.append(smooth)
        return self
    def bm(self, make, mat, colour, m=Matrix(), smooth=True, vary=.10):
        b = bmesh.new(); make(b); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.verts.index_update(); self.add([v.co.copy() for v in b.verts], [tuple(v.index for v in f.verts) for f in b.faces], mat, colour, m, smooth, vary); b.free(); return self
    def box(self, size, mat, colour, m=Matrix(), round_=.03, cuts=0, wobble=0, vary=.10):
        def make(b):
            bmesh.ops.create_cube(b, size=1, matrix=Matrix.Diagonal((*size, 1)))
            if cuts: bmesh.ops.subdivide_edges(b, edges=b.edges[:], cuts=cuts, use_grid_fill=True)
            if round_: bmesh.ops.bevel(b, geom=[e for e in b.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > .5], offset=min(round_, min(size)*.45), segments=3 if HI else 2, profile=.5, affect='EDGES')
            if wobble:
                for v in b.verts: v.co += noise.noise_vector(v.co*2.1 + Vector((len(self.v), 0, 0)))*wobble
        return self.bm(make, mat, colour, m, True, vary)
    def ball(self, r, mat, colour, m=Matrix(), rough=0, freq=2, level=None, vary=.10):
        def make(b):
            bmesh.ops.create_icosphere(b, subdivisions=level or (4 if HI else 2), radius=1)
            for v in b.verts: v.co *= 1 + rough*noise.noise(v.co*freq + Vector((len(self.v)*.37, 1, 2)))
        return self.bm(make, mat, colour, m @ (Matrix.Diagonal((*r, 1)) if isinstance(r, tuple) else Matrix.Scale(r, 4)), True, vary)
    def lathe(self, profile, mat, colour, m=Matrix(), segs=None, vary=.05):
        n = segs or (48 if HI else 18); v, f = [], []
        for r, z in profile: v += [(r*cos(TAU*k/n), r*sin(TAU*k/n), z) for k in range(n)]
        for i in range(len(profile)-1): f += [(i*n+k, i*n+(k+1) % n, (i+1)*n+(k+1) % n, (i+1)*n+k) for k in range(n)]
        return self.add(v, f, mat, colour, m, True, vary)
    def tube(self, pts, radii, mat, colour, m=Matrix(), segs=None, ends=True, vary=.10):
        n = segs or (14 if HI else 7); pts = [Vector(p) for p in pts]; radii = list(radii) if isinstance(radii, (list, tuple)) else [radii]*len(pts); v, f = [], []; side = None
        if 2 < len(pts) < 12:      # bends become curves
            P, R, k = pts, radii, 5 if HI else 2; pts, radii = [], []
            for i in range(len(P)-1):
                a, b, c, d = P[max(i-1, 0)], P[i], P[i+1], P[min(i+2, len(P)-1)]
                for j in range(k): u = j/k; pts.append(.5*((2*b) + (c-a)*u + (2*a-5*b+4*c-d)*u*u + (3*b-a-3*c+d)*u**3)); radii.append(R[i] + (R[i+1]-R[i])*u)
            pts.append(P[-1]); radii.append(R[-1])
        for i, p in enumerate(pts):
            d = (pts[min(i+1, len(pts)-1)] - pts[max(i-1, 0)]).normalized(); side = (side - d*side.dot(d)).normalized() if side else d.orthogonal().normalized(); up = d.cross(side)
            v += [p + (side*cos(TAU*k/n) + up*sin(TAU*k/n))*radii[i] for k in range(n)]
        for i in range(len(pts)-1): f += [(i*n+k, i*n+(k+1) % n, (i+1)*n+(k+1) % n, (i+1)*n+k) for k in range(n)]
        if ends: f += [tuple(range(n))[::-1], tuple((len(pts)-1)*n+k for k in range(n))]
        return self.add(v, f, mat, colour, m, True, vary)
    def leaves(self, spots, size, colours, seed=1, droop=.35, long=1.5):
        """Folded leaves that stand out from a surface. spots: (point, normal)."""
        r = random.Random(seed)
        for p, n in spots:
            n = (n + Vector((r.uniform(-.6, .6), r.uniform(-.6, .6), r.uniform(-.3, .7)))).normalized(); t = n.orthogonal(); t.rotate(Matrix.Rotation(r.uniform(0, TAU), 3, n)); d = (t + n*r.uniform(.1, .7) - Vector((0, 0, droop))).normalized()
            w = d.cross(n).normalized(); k = size*r.uniform(.6, 1.25); c = mix(rgb(r.choice(colours)), rgb(r.choice(colours)), r.random())
            q = [p, p + d*k*long*.45 + w*k*.42 + n*k*.14, p + d*k*long, p + d*k*long*.45 - w*k*.42 + n*k*.14]; dark = mix(c, (0, 0, 0), .35); o = len(self.v)
            self.v += q; self.c += [dark, c, mix(c, (1, 1, .8), .12), c]; self.f += [(o, o+1, o+2), (o, o+2, o+3)]; self.m += ['leaf']*2; self.s += [False]*2
        return self
    def done(self):
        me = bpy.data.meshes.new(self.name); me.from_pydata(self.v, [], self.f); me.validate(); names = sorted(set(self.m)); [me.materials.append(surface(n)) for n in names]
        me.polygons.foreach_set('material_index', [names.index(x) for x in self.m]); me.polygons.foreach_set('use_smooth', self.s)
        a = me.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', [x for c in self.c for x in (*c, 1)]); me.color_attributes.active_color = a
        o = bpy.data.objects.new(self.name, me); bpy.context.collection.objects.link(o)
        try: me.set_sharp_from_angle(angle=math.radians(50))
        except Exception: pass
        return o

def surface(name):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; N, L = t.nodes.new, t.links.new; rough, metal = MATS[name]
    b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; c = N('ShaderNodeVertexColor'); c.layer_name = 'Color'
    if not HI: L(c.outputs[0], b.inputs['Base Color'])
    else:       # the film adds grain and small relief that the game does not carry
        x = N('ShaderNodeTexCoord'); g = N('ShaderNodeTexNoise'); mp = N('ShaderNodeMapping'); L(x.outputs['Object'], mp.inputs[0]); L(mp.outputs[0], g.inputs['Vector'])
        scale, amount, relief = {'matte': (9, .22, .35), 'wood': (7, .5, .4), 'cloth': (60, .3, .6), 'leaf': (18, .25, .1), 'glazed': (3, .06, .02), 'metal': (14, .2, .06)}.get(name, (5, 0, 0)); g.inputs['Scale'].default_value = scale; g.inputs['Detail'].default_value = 6
        if name == 'wood': mp.inputs['Scale'].default_value = (.35, 5, 5)
        mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; rp = N('ShaderNodeMapRange'); rp.inputs['From Min'].default_value = .25; rp.inputs['From Max'].default_value = .75; rp.inputs['To Min'].default_value = 1 - amount; rp.inputs['To Max'].default_value = 1 + amount*.4
        L(g.outputs['Fac'], rp.inputs[0]); L(c.outputs[0], mx.inputs[6]); L(rp.outputs[0], mx.inputs[7]); L(mx.outputs[2], b.inputs['Base Color'])
        if relief: bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value = relief; bp.inputs['Distance'].default_value = .02; L(g.outputs['Fac'], bp.inputs['Height']); L(bp.outputs[0], b.inputs['Normal'])
        if name == 'leaf': b.inputs['Transmission Weight'].default_value = 0; b.inputs['Subsurface Weight'].default_value = .15
        if name == 'cloth': b.inputs['Sheen Weight'].default_value = .5
    if name == 'water': b.inputs['Alpha'].default_value = 1
    if name == 'glow': L(c.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 5 if HI else 1
    if name == 'glass' and HI: b.inputs['Transmission Weight'].default_value = 1
    return m

def scatter(o_verts, o_faces, count, seed=1, up=-1):
    """Random points with normals over a set of faces."""
    r = random.Random(seed); tris = [(o_verts[f[0]], o_verts[f[i]], o_verts[f[i+1]]) for f in o_faces for i in range(1, len(f)-1)]; cum, s = [], 0
    keep = []
    for a, b, c in tris:
        n = (b-a).cross(c-a); k = n.length
        if k and (n/k).z > up: s += k; cum.append(s); keep.append((a, b, c, n/k))
    out = []
    for _ in range(count):
        a, b, c, n = r.choices(keep, cum_weights=cum)[0]; u, v = r.random(), r.random()
        if u+v > 1: u, v = 1-u, 1-v
        out.append((a + (b-a)*u + (c-a)*v, n))
    return out
GREENS = ['#2f6b3a', '#3f8145', '#27583a', '#5a9a4c']; more = lambda low, hi: hi if HI else low

# ---------- garden ----------
def hedge(name, seed, blooms=0):
    p = Piece(name); H = 1.15 + .1*(seed % 2); p.box((CELL*.98, CELL*.98, H), 'leaf', lambda q: mix(rgb('#0f2a1c'), rgb('#2a5230'), q.z/H + .5), at(z=H/2), .16, 5, .05)
    spots = scatter(p.v, p.f, more(620, 5200), seed, -.2); p.leaves(spots, more(.150, .062), GREENS, seed, .15)
    for i, (q, n) in enumerate(scatter(p.v[:200], [f for f in p.f if max(f) < 200], blooms, seed+9, .1)):
        for k in range(5): a = TAU*k/5; p.ball((.052, .034, .014), 'matte', '#f4f0ff', at(*(q + n*.10), rz=a) @ at(.045, 0, 0, ry=-.4), 0, level=more(1, 2))
        p.ball(.020, 'matte', '#ffd873', at(*(q + n*.115)), level=1)
    return p.done()
def path(name, seed):
    """Worn stones with moss between them. The tile stays inside its cell."""
    p = Piece(name); r = random.Random(seed); p.box((CELL, CELL, .10), 'matte', lambda q: mix(rgb('#3a4a30'), rgb('#4e6238'), noise.noise(q*3)+.5), at(z=-.052), 0, more(4, 12), .012)
    slots = [(-.42, -.42, .36), (.38, -.45, .33), (-.02, .02, .34), (-.50, .30, .27), (.50, .20, .29), (.08, .56, .28), (-.30, .70, .13), (.66, .66, .13), (.70, -.12, .10), (-.72, -.05, .10)]
    for x, y, s in slots:
        n = more(9, 26); ring = [s*(1 + .16*noise.noise(Vector((cos(TAU*k/n)*1.3, sin(TAU*k/n)*1.3, seed*3+x*9)))) for k in range(n)]; tint = mix(rgb('#9c9489'), rgb('#7f8791'), r.random()); v, f = [], []
        for q, z in ((1, -.02), (1.0, .022), (.92, .040), (.5, .046)): v += [Vector((cos(TAU*k/n)*ring[k]*q, sin(TAU*k/n)*ring[k]*q, z + .008*noise.noise(Vector((k, q*9, seed))))) for k in range(n)]
        for i in range(3): f += [(i*n+k, i*n+(k+1) % n, (i+1)*n+(k+1) % n, (i+1)*n+k) for k in range(n)]
        f.append(tuple(3*n+k for k in range(n))); p.add(v, f, 'matte', lambda q, t=tint: t, at(x*.97, y*.97, 0, rz=r.uniform(-.3, .3)), True, .16)
    return p.done()
def blades(p, count, spread, tall, colours, seed, wide=.022):
    r = random.Random(seed)
    for _ in range(count):
        a, d = r.uniform(0, TAU), spread*math.sqrt(r.random()); b = Vector((cos(a)*d, sin(a)*d, 0)); h = tall*r.uniform(.5, 1.1); lean = Vector((cos(a), sin(a), 0))*h*r.uniform(.15, .65); side = Vector((-sin(a), cos(a), 0)).lerp(Vector((r.uniform(-1, 1), r.uniform(-1, 1), 0)), .5).normalized()*wide*r.uniform(.7, 1.2); c = rgb(r.choice(colours)); dark = mix(c, (0, 0, 0), .55); o = len(p.v); m = b + lean*.30 + Vector((0, 0, h*.6))
        p.v += [b - side, b + side, m + side*.75, m - side*.75, b + lean + Vector((0, 0, h*.98))]; p.c += [dark, dark, c, c, mix(c, (1, 1, .7), .25)]; p.f += [(o, o+1, o+2, o+3), (o+3, o+2, o+4)]; p.m += ['leaf']*2; p.s += [True]*2
    return p
def grass(name, seed): return blades(Piece(name), more(26, 90), .42, .30, ['#4d8a45', '#3b7440', '#6aa04c', '#2f6440'], seed, more(.026, .012)).done()
def flowers(name, seed, petal, heart, kind):
    p = blades(Piece(name), more(8, 26), .26, .26, GREENS, seed, more(.03, .016)); r = random.Random(seed)
    for i in range(5):
        a, d = TAU*i/5 + r.random(), .10 + .16*r.random(); x, y, h = cos(a)*d, sin(a)*d, r.uniform(.30, .56); top = Vector((x*1.5, y*1.5, h)); p.tube([(x, y, 0), (x*1.2, y*1.2, h*.6), top], .011, 'leaf', '#4b7d3f', segs=more(4, 8))
        if kind == 'daisy':
            tilt = at(*top, rx=r.uniform(-.5, .5), ry=r.uniform(-.5, .5))
            for k in range(7): p.ball((.062, .030, .010), 'matte', petal, tilt @ at(rz=TAU*k/7) @ at(.068, 0, .006, ry=-.25), level=more(1, 3), vary=.05)
            p.ball((.034, .034, .022), 'matte', heart, tilt, level=more(1, 3))
        else:
            for k in range(3): q = at(x*1.5 + .05*cos(k*2.1), y*1.5 + .05*sin(k*2.1), h - .075*k); p.lathe([(.004, .06), (.030, .052), (.040, .022), (.044, -.008), (.060, -.030)], 'matte', petal, q @ at(rx=.3*sin(k*2.1), ry=.3*cos(k*2.1)), more(7, 20)); p.ball(.010, 'glow', heart, q @ at(z=-.022), level=1)
    return p.done()
def mushroom():
    p = Piece('mushroom')
    for x, y, s, l in ((0, 0, 1, .06), (.20, .06, .66, -.10), (-.13, .15, .48, .12)):
        m = at(x, y, 0, ry=l, s=s); p.lathe([(.06, 0), (.048, .08), (.042, .20), (.045, .24)], 'matte', '#efe3cc', m); p.lathe([(.05, .215), (.13, .212), (.175, .225), (.170, .262), (.125, .325), (.055, .358), (.001, .365)], 'glazed', '#c8553d', m)
        for k in range(7): a, q = TAU*k/7 + x*9, .5 + .5*(k % 2); p.ball((.024, .024, .014), 'matte', '#fff2dd', m @ at(cos(a)*.125*q, sin(a)*.125*q, .340 + .014*(1-q) - .030*(q > .9), rx=-sin(a)*.6*q, ry=cos(a)*.6*q), level=1)
    return p.done()
def lantern():
    p = Piece('lantern'); wood = '#5d4030'; p.tube([(0, 0, 0), (.015, 0, .55), (-.01, 0, 1.15), (0, 0, 1.62)], [.062, .046, .042, .036], 'wood', wood); p.tube([(0, 0, 1.52), (.10, 0, 1.64), (.24, 0, 1.66), (.33, 0, 1.60)], [.030, .026, .022, .018], 'wood', wood)
    for x, y in ((.09, .02), (-.07, .07), (-.03, -.09)): p.ball((.09, .08, .06), 'matte', '#7d7f80', at(x, y, .02), .25)
    m = at(.33, 0, 1.12); p.tube([(0, 0, .48), (0, 0, .37)], .008, 'metal', '#6d5a3a', m); p.lathe([(.002, .40), (.05, .37), (.115, .315), (.125, .300), (.100, .295)], 'metal', '#5a4a34', m); p.lathe([(.105, .02), (.115, 0), (.09, -.025), (.002, -.03)], 'metal', '#5a4a34', m)
    for k in range(4): a = TAU*k/4 + pi/4; p.tube([(cos(a)*.10, sin(a)*.10, .01), (cos(a)*.11, sin(a)*.11, .15), (cos(a)*.10, sin(a)*.10, .30)], .009, 'metal', '#5a4a34', m, 5)
    p.lathe([(.002, .02), (.060, .03), (.078, .10), (.074, .20), (.050, .27), (.002, .285)], 'glow', '#ffc46b', m, vary=0); return p.done()
def bowl(p, colour, m=Matrix(), s=1): return p.lathe([(.001, 0), (.25*s, 0), (.30*s, .02), (.34*s, .09), (.345*s, .15), (.325*s, .165), (.300*s, .145), (.285*s, .075), (.20*s, .045), (.001, .04)], 'glazed', colour, m)
def food():
    p = Piece('food'); bowl(p, '#3f73b8'); r = random.Random(4)
    for k in range(more(34, 90)): a, d = r.uniform(0, TAU), .25*math.sqrt(r.random()); p.ball((.046, .046, .030), 'matte', r.choice(['#c98645', '#b06d35', '#dba05a']), at(cos(a)*d, sin(a)*d, .115 + .06*(1 - d/.25) + r.uniform(0, .02), rx=r.random()*2, ry=r.random()*2), level=more(1, 2))
    p.ball((.10, .035, .05), 'matte', '#e8b98a', at(.02, -.02, .215, rx=.5, rz=.5), level=more(2, 3)); p.add([(0, 0, 0), (.09, .05, 0), (.07, 0, .01), (.09, -.05, 0)], [(0, 1, 2), (0, 2, 3), (2, 1, 0), (3, 2, 0)], 'matte', '#e8b98a', at(.10, .024, .215, rx=.9, rz=.5)); return p.done()
def water():
    """A low stone basin fed by a leaf spout."""
    p = Piece('water'); p.lathe([(.001, 0), (.46, 0), (.52, .04), (.545, .14), (.55, .24), (.53, .275), (.47, .275), (.445, .235), (.43, .20)], 'matte', '#8f949c', vary=.22); p.lathe([(.001, .215), (.44, .215)], 'water', '#5fa8d6', vary=0)
    for k in range(9): a = TAU*k/9 + .3; p.ball((.13, .10, .075), 'matte', mix_hex('#7d828a', '#a09a92', (k*7 % 9)/9), at(cos(a)*.55, sin(a)*.55, .03, rz=a), .3)
    p.tube([(-.05, .56, 0), (-.03, .54, .30), (0, .50, .52), (0, .40, .60), (0, .30, .57)], [.055, .045, .04, .032, .026], 'wood', '#6d7a42'); p.tube([(0, .29, .56), (0, .22, .44), (0, .20, .215)], [.016, .018, .024], 'water', '#a9d8f2', ends=False, vary=0); return p.done()
def mix_hex(a, b, t): return '#%02x%02x%02x' % tuple(round(int(a[i:i+2], 16)*(1-t) + int(b[i:i+2], 16)*t) for i in (1, 3, 5))
def yarn():
    p = Piece('yarn'); R = .27; p.ball(R*.93, 'cloth', '#b83f4e', at(z=R), level=more(3, 4)); r = random.Random(3)
    for k in range(more(20, 120)):
        ax = Vector((r.gauss(0, 1), r.gauss(0, 1), r.gauss(0, 1))).normalized(); u = ax.orthogonal().normalized(); w = ax.cross(u); n = more(18, 48); off = r.uniform(-.5, .5)*R; q = math.sqrt(R*R - off*off)
        p.tube([Vector((0, 0, R)) + ax*off + (u*cos(TAU*i/n) + w*sin(TAU*i/n))*q for i in range(n+1)], more(.024, .017), 'cloth', r.choice(['#d8505f', '#c9434f', '#e8707a']), segs=more(4, 8), ends=False)
    p.tube([(.10, -.20, .05), (.22, -.32, .016), (.40, -.30, .014), (.50, -.42, .014), (.66, -.40, .014)], more(.018, .012), 'cloth', '#d8505f'); return p.done()
def puddle():
    p = Piece('puddle'); n = more(26, 64); ring = [.60*(1 + .22*noise.noise(Vector((cos(TAU*k/n)*1.4, sin(TAU*k/n)*1.4, 5)))) for k in range(n)]
    def disc(q, z, mat, c): p.add([(0, 0, z)] + [(cos(TAU*k/n)*ring[k]*q, sin(TAU*k/n)*ring[k]*q, z) for k in range(n)], [(0, 1+k, 1+(k+1) % n) for k in range(n)], mat, c, vary=.05)
    disc(1.16, .050, 'matte', '#4a3d30'); disc(1.0, .058, 'water', '#3f7fb8'); r = random.Random(2)
    for k in range(9): a = TAU*k/9 + r.random()*.4; q = ring[int(a/TAU*n) % n]*1.12; p.ball((r.uniform(.06, .11), r.uniform(.05, .09), .05), 'matte', mix_hex('#757b84', '#9a948c', r.random()), at(cos(a)*q, sin(a)*q, .05, rz=a), .3)
    return p.done()
def burrow():
    """The mouse lives in an old stump: round door, step, a small lit window."""
    p = Piece('burrow'); n = more(24, 72); v, f = [], []; prof = [(.80, 0), (.66, .10), (.585, .28), (.55, .55), (.545, .80), (.56, .96), (.50, 1.0), (.0, .985)]
    for i, (r, z) in enumerate(prof): v += [Vector((cos(TAU*k/n), sin(TAU*k/n), 0))*r*(1 + (.20*(1 - z) + .07)*noise.noise(Vector((cos(TAU*k/n)*2.6, sin(TAU*k/n)*2.6, z*.6)))) + Vector((0, 0, z + (.09*noise.noise(Vector((k*.5, 0, 3))) if i > 3 and r else 0))) for k in range(n)]
    for i in range(len(prof)-1): f += [(i*n+k, i*n+(k+1) % n, (i+1)*n+(k+1) % n, (i+1)*n+k) for k in range(n)]
    p.add(v, f, 'wood', lambda q: rgb('#c49a6a') if q.z > .93 and q.xy.length < .5 else mix(rgb('#4c3626'), rgb('#7a5a3e'), noise.noise(Vector((math.atan2(q.y, q.x)*9, q.z*1.3, 0)))+.5), vary=.2)
    for q in (.42, .30, .18, .08): p.tube([(cos(TAU*k/20)*q, sin(TAU*k/20)*q, 1.005) for k in range(21)], .008, 'wood', '#8d6741', ends=False, segs=4)
    arch = lambda s, y, z0=0: [(-.17*s, y, z0), (-.17*s, y, .20)] + [(-cos(pi*k/10)*.17*s, y, .20 + sin(pi*k/10)*.17*s) for k in range(1, 10)] + [(.17*s, y, .20), (.17*s, y, z0)]
    p.box((.52, .30, .50), 'wood', '#5a4230', at(0, -.62, .22), .12, 3, .03)
    a = arch(1.0, -.785, .03); p.add([(0, -.785, .18)] + a, [(0, i, i+1) for i in range(1, len(a))] + [(0, len(a), 1)], 'glow', lambda q: mix(rgb('#ffb964'), rgb('#7a3f16'), q.z*2.0), vary=0); p.tube(arch(1.12, -.78), .036, 'wood', '#a87849')
    p.tube([(-.26, -.86, .02), (0, -.95, .02), (.26, -.86, .02)], .05, 'matte', '#8a8c8e')
    p.lathe([(.001, 0), (.075, 0)], 'glow', '#ffcf7d', at(.30, -.515, .62, rx=pi/2, rz=.52), 12, 0); p.lathe([(.070, -.012), (.095, .015), (.070, .035)], 'wood', '#a87849', at(.30, -.52, .62, rx=pi/2, rz=.52), 12)
    p.leaves([(q, nn) for q, nn in scatter(p.v[:n*8], p.f[:n*7], more(60, 420), 8, .1) if q.y > -.2 or q.z > .9], more(.10, .05), GREENS+['#7aa35a'], 8); m = at(-.50, -.78, 0, s=.8); p.lathe([(.05, 0), (.04, .12), (.04, .18)], 'matte', '#efe3cc', m); p.lathe([(.04, .16), (.12, .165), (.13, .19), (.08, .25), (.001, .27)], 'glazed', '#c8553d', m); return p.done()
def tree():
    p = Piece('tree'); bark = lambda q: mix(rgb('#4a3427'), rgb('#7b5b44'), noise.noise(Vector((q.x*6, q.y*6, q.z*1.2)))+.5); p.tube([(0, 0, -.1), (.03, 0, .35), (.12, .04, 1.1), (.02, .02, 2.0), (-.10, 0, 2.9), (-.05, 0, 3.7)], [.42, .29, .22, .19, .15, .08], 'wood', bark, segs=more(12, 28), vary=.25)
    for a in (0, 1.4, 2.7, 4.2, 5.3): p.tube([(cos(a)*.18, sin(a)*.18, .30), (cos(a)*.42, sin(a)*.42, .08), (cos(a+.2)*.80, sin(a+.2)*.80, -.03)], [.13, .085, .03], 'wood', bark)
    tops = [(0, 0, 4.15, 1.05), (.95, .25, 3.45, .82), (-.95, .15, 3.35, .85), (.10, .90, 3.30, .80), (.15, -.85, 3.35, .78), (.55, .55, 4.05, .7)]
    for x, y, z, _ in tops[1:5]: p.tube([(0, 0, 2.1), (x*.5, y*.5, 2.65), (x*.9, y*.9, z)], [.12, .08, .04], 'wood', bark)
    for i, (x, y, z, r) in enumerate(tops): s = len(p.v), len(p.f); p.ball((r*.86, r*.86, r*.72), 'leaf', lambda q: mix(rgb('#12301f'), rgb('#356b3c'), q.z*.5+.5), at(x, y, z), .35, 1.7, more(2, 4)); p.leaves(scatter(p.v[:], p.f[s[1]:], more(300, 3600), i+20, -.7), more(.21, .085), GREENS, i)
    return p.done()
def arch_():
    p = Piece('arch'); pts = [(-.66, 0, 0), (-.68, 0, .9), (-.62, 0, 1.6), (-.36, 0, 2.05), (0, 0, 2.20), (.36, 0, 2.05), (.62, 0, 1.6), (.68, 0, .9), (.66, 0, 0)]
    for y in (-.13, .13): p.tube([(x, y, z) for x, _, z in pts], .042, 'wood', '#7a5a40')
    for x, _, z in pts[1:-1]: p.tube([(x, -.17, z), (x, .17, z)], .022, 'wood', '#8d6a4c')
    v = [(Vector((x, random.Random(i*7+j).uniform(-.18, .18), z)), Vector((x*.7, 0, z-1.2)).normalized()) for i in range(len(pts)-1) for j in range(more(16, 110)) for t in [random.Random(i*31+j).random()] for x, z in [(pts[i][0]*(1-t) + pts[i+1][0]*t, pts[i][2]*(1-t) + pts[i+1][2]*t)] if z > .35]
    p.leaves(v, more(.13, .07), GREENS, 3); r = random.Random(5)
    for k in range(more(9, 13)):
        x, z = r.uniform(-.6, .6), 0; z = 2.12 - x*x*1.2
        for j in range(5): p.ball(.045*(1 - j*.13), 'matte', mix_hex('#b9a3f0', '#8d76d8', j/5), at(x + r.uniform(-.02, .02), r.uniform(-.15, .15) if not j else -.1, z - .06*j), level=more(1, 3))
    return p.done()
# ---------- the house ----------
def timber(p, a, b, w=.12, colour='#6b4a34'):
    a, b = Vector(a), Vector(b); d = b - a; p.box((w, w, d.length), 'wood', colour, Matrix.Translation((a+b)/2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4(), .02, 2, .012)
def window(p, m, w=1.0, h=1.0, glow='#ffc772', depth=.10):
    p.box((w, .02, h), 'glow', lambda q: mix(rgb(glow), rgb('#e8863a'), .5 - q.z/h), m, 0, 3, 0, 0)
    for x in (-w/2, 0, w/2): p.box((.07, depth, h + .07), 'wood', '#f0e2c8', m @ at(x), .015)
    for z in (-h/2, 0, h/2): p.box((w + .07, depth, .07), 'wood', '#f0e2c8', m @ at(z=z), .015)
def cottage():
    """Cat-sized: the door is a little taller than Mango. Front is -Y."""
    p = Piece('cottage'); W, D, H = 5.0, 3.4, 2.5; wall = lambda q: mix(rgb('#e9d6b4'), rgb('#f6ead0'), noise.noise(q*1.1)+.5); p.box((W, D, H), 'matte', wall, at(z=H/2 + .15), .06, 8, .03)
    for k in range(34):
        a = k/34*2*(W + D); x, y = (a - W/2, -D/2) if a < W else (W/2, a - W - D/2) if a < W + D else (W/2 - (a - W - D), D/2) if a < 2*W + D else (-W/2, D/2 - (a - 2*W - D))
        if not (y < 0 and -1.8 < x < -.2): p.ball((.30, .22, .20), 'matte', mix_hex('#7d828a', '#a59c90', (k*5 % 7)/7), at(x, y, .12, rz=k), .3)
    v = [(-W/2 - .02, -D/2, H + .1), (W/2 + .02, -D/2, H + .1), (0, -D/2, H + 1.9)]; v += [(x, -y, z) for x, y, z in v]; p.add(v, [(0, 1, 2), (5, 4, 3)], 'matte', wall, smooth=False)      # gables
    for s in (-1, 1):      # rows of rounded shingles on a slightly sagging roof
        rows, cols = more(9, 14), more(11, 20); L = math.hypot(W/2 + .45, 2.05); ang = math.atan2(2.05, W/2 + .45)
        for i in range(rows):
            for j in range(cols):
                u = (i + .5)/rows; y = ((j + .5*(i % 2))/cols - .5)*(D + .9); sag = -.09*sin(pi*(y/(D+.9) + .5))*sin(pi*u); x = s*(W/2 + .45)*(1 - u); z = H - .12 + 2.13*u + sag; r = random.Random(i*99 + j + s)
                p.box((L/rows*1.55, (D + .9)/cols*.96, .07), 'matte', r.choice(['#8f4a3a', '#a35a42', '#7e4236', '#9a5140', '#6f4238']), at(x, y, z, ry=s*ang + r.uniform(-.03, .03), rz=r.uniform(-.03, .03)), more(0, .05), 0, 0, .15)
    p.tube([(0, -D/2 - .47, H + 1.99), (0, 0, H + 1.93), (0, D/2 + .47, H + 1.99)], .10, 'matte', '#7a4034'); p.box((.62, .62, 1.7), 'matte', lambda q: mix(rgb('#9a6a58'), rgb('#7c5a50'), noise.noise(q*5)+.5), at(1.35, .5, H + 1.55), .05, 5, .03); p.box((.80, .80, .14), 'matte', '#6f6a68', at(1.35, .5, H + 2.42), .04)
    y = -D/2 - .03
    for x in (-W/2, W/2): timber(p, (x, y, .2), (x, y, H + .1), .17)
    timber(p, (-W/2, y, H + .08), (W/2, y, H + .08), .17); timber(p, (0, y, H + .1), (0, y, H + 1.7), .13)
    for s in (-1, 1): timber(p, (s*W/2, y, H - .10), (0, y, H + 1.72), .15); timber(p, (s*1.05, y, H + .15), (0, y, H + .95), .10)
    dx = -1.0; arc = [(-.62, 0), (-.62, 1.35)] + [(-cos(pi*k/12)*.62, 1.35 + sin(pi*k/12)*.55) for k in range(1, 12)] + [(.62, 1.35), (.62, 0)]      # round-topped door with a cat door in it
    p.tube([(dx + x, y - .03, z + .15) for x, z in arc], .10, 'matte', '#8b8782', segs=more(6, 12)); n = len(arc); p.add([(dx, y - .02, .9)] + [(dx + x, y - .02, z + .15) for x, z in arc], [(0, i, i+1) for i in range(1, n)] + [(0, n, 1)], 'wood', '#3f6f6a', vary=.2)
    for i in range(-2, 3): p.box((.215, .05, 1.42 + .36*(1 - (i/2.6)**2)), 'wood', mix_hex('#4b827b', '#3c6b66', (i % 2)*.7), at(dx + i*.236, y - .05, .15 + (1.42 + .36*(1 - (i/2.6)**2))/2), .02, 0, 0, .15)
    hole = [(-.34, 0), (-.34, .50)] + [(-cos(pi*k/10)*.34, .50 + sin(pi*k/10)*.34) for k in range(1, 10)] + [(.34, .50), (.34, 0)]
    p.add([(dx, y - .085, .4)] + [(dx + x, y - .085, z + .16) for x, z in hole], [(0, i, i+1) for i in range(1, len(hole))] + [(0, len(hole), 1)], 'glow', lambda q: mix(rgb('#ffb861'), rgb('#8a4a1c'), q.z*.9), vary=0); p.tube([(dx + x, y - .09, z + .15) for x, z in hole], .040, 'wood', '#c79a62'); p.ball(.05, 'metal', '#d9a94a', at(dx + .47, y - .11, 1.02))
    window(p, at(1.25, y, 1.42), 1.15, 1.0); p.box((1.45, .34, .22), 'wood', '#7a5238', at(1.25, y - .20, .78), .03); r = random.Random(6)
    p.leaves([(Vector((1.25 + r.uniform(-.66, .66), y - .2 + r.uniform(-.12, .12), .92)), Vector((0, -.3, 1))) for _ in range(more(50, 260))], more(.12, .07), GREENS, 7)
    for k in range(more(12, 26)): q = at(1.25 + r.uniform(-.62, .62), y - .22 + r.uniform(-.14, .10), .99 + r.uniform(0, .16)); p.ball((.052, .052, .038), 'matte', r.choice(['#e8617a', '#f7d2dc', '#f0a03c']), q, .3, 4, more(1, 3))
    window(p, at(0, y - .02, H + .62), .5, .5); p.box((1.7, .9, .13), 'matte', '#8f8f90', at(dx, y - .55, .07), .05, 3, .03)
    ivy = [(Vector((W/2 - abs(r.gauss(0, .5)), y - .03, r.uniform(.2, 2.6))), Vector((0, -1, .1))) for _ in range(more(150, 1300))]; p.leaves([(q, n) for q, n in ivy if not (.55 < q.x < 1.95 and .8 < q.z < 2.05)], more(.14, .075), GREENS, 9, .6); return p.done()
def room():
    """The set for the opening: a fire, a round rug, a basket, books and a window to the garden. Seen from -Y."""
    p = Piece('room'); W, D, H = 8.0, 6.0, 4.2; r = random.Random(12)
    for j in range(16):
        x = -W/2 + (j + .5)*W/16; cut = r.uniform(-1.6, 1.6)
        for a, b in ((-D/2, cut), (cut, D/2)): p.box((W/16 - .012, b - a - .012, .08), 'wood', mix_hex('#8a5c3c', '#a9764c', r.random()), at(x, (a+b)/2, -.04), .012, 0, 0, .15)
    wall = lambda q: mix(rgb('#d9b98c'), rgb('#e8cfa6'), noise.noise(q*.9)+.5); wx, wz, ww, wh = 1.95, 2.05, 1.5, 1.6
    for sx, sz, x, z in ((W/2 + wx - ww/2, H, (-W/2 + wx - ww/2)/2, H/2), (W/2 - wx - ww/2, H, (W/2 + wx + ww/2)/2, H/2), (ww, H - wz - wh/2, wx, (H + wz + wh/2)/2), (ww, wz - wh/2, wx, (wz - wh/2)/2)): p.box((sx, .16, sz), 'matte', wall, at(x, D/2 + .08, z), 0, 3)
    p.box((.16, D, H), 'matte', wall, at(-W/2 - .08, 0, H/2), 0, 4); p.box((.16, D, H), 'matte', wall, at(W/2 + .08, 0, H/2), 0, 4); p.box((W, .10, .30), 'wood', '#70492f', at(0, D/2 - .04, .15), .02); p.box((.10, D, .30), 'wood', '#70492f', at(-W/2 + .04, 0, .15), .02)
    for x in (-3.0, -1.0, 1.0, 3.0): timber(p, (x, -D/2, H - .1), (x, D/2, H - .1), .26, '#5f402c')
    p.box((W + .3, D + .3, .1), 'matte', '#c8a878', at(z=H + .1), 0)
    for x in (wx - ww/2, wx, wx + ww/2): p.box((.09, .14, wh + .09), 'wood', '#f2e6cf', at(x, D/2, wz), .015)
    for z in (wz - wh/2, wz + .1, wz + wh/2): p.box((ww + .09, .14, .09), 'wood', '#f2e6cf', at(wx, D/2, z), .015)
    p.box((ww + .5, .42, .08), 'wood', '#8f6242', at(wx, D/2 - .16, wz - wh/2 - .06), .02)
    for s in (-1, 1):      # curtains
        n = more(26, 80); rows = more(8, 24); v = [Vector((wx + s*(ww/2 + .30 - .34*(k/n)*(1 - .55*sin(pi*min(1, i/rows*1.15)))), D/2 - .20 + .055*sin(k/n*TAU*4.5), wz + wh/2 + .28 - i/rows*(wh + .75))) for i in range(rows+1) for k in range(n+1)]; p.add(v, [(i*(n+1)+k, i*(n+1)+k+1, (i+1)*(n+1)+k+1, (i+1)*(n+1)+k) for i in range(rows) for k in range(n)], 'cloth', '#3f6d74')
    p.tube([(wx - 1.35, D/2 - .2, wz + wh/2 + .30), (wx + 1.35, D/2 - .2, wz + wh/2 + .30)], .035, 'wood', '#5f402c')
    fx, fy = -1.35, D/2 - .28      # fireplace of river stones
    for x, zz, w, h in ((-.87, .73, .56, 1.46), (.87, .73, .56, 1.46), (0, 1.71, 2.30, .50)): p.box((w, .30, h), 'matte', '#6f6255', at(fx + x, fy - .09, zz), .02, 3, .01)      # mortar
    z = 0
    for row in range(9):      # cut stones in rows, with an arch over the fire
        hh = r.uniform(.19, .24); x = -1.17
        while x < 1.12:
            w = min(r.uniform(.24, .46), 1.17 - x); mid = x + w/2; x += w
            if abs(mid) < .56 + w/2 and z < .62 or abs(mid) < .86 and math.hypot(mid, max(0, z + hh/2 - .62)) < .84 and z + hh/2 > .40: continue
            p.box((w - .012, .40 + r.uniform(-.03, .04), hh - .012), 'matte', mix_hex(r.choice(['#8d857b', '#a39a8c', '#77777c', '#9a8672']), '#b8ab98', r.random()*.6), at(fx + mid, fy - .10, z + hh/2, ry=r.uniform(-.02, .02)), .045, 3, .022)
        z += hh
    for k in range(9): a = pi*(k + .5)/9; p.box((.215, .46, .235), 'matte', mix_hex('#a08b74', '#c2b199', r.random()), at(fx + cos(a)*.70, fy - .13, .62 + sin(a)*.70, ry=pi/2 - a), .04, 3, .014)
    p.box((2.35, .42, 1.95), 'matte', '#5c5a5a', at(fx, fy + .12, .97), .04); p.box((1.30, .10, 1.10), 'matte', '#17100d', at(fx, fy - .13, .56), .02); p.box((2.75, .62, .14), 'wood', '#7a5036', at(fx, fy - .12, 2.02), .03, 3, .01); p.box((1.7, D/2 - 2.0, .07), 'matte', '#75767a', at(fx, fy - .52, .035), .03, 3, .02); p.box((1.3, .55, 2.2), 'matte', wall, at(fx, fy + .1, 3.15), .03, 3)
    for x, z, a in ((-.16, .15, .12), (.18, .15, -.10), (.02, .29, .3)): p.tube([(fx + x - .42, fy - .36, z), (fx + x + .42, fy - .30 + a*.3, z + a*.3)], .085, 'wood', '#5a3a26')
    p.ball((.30, .14, .05), 'glow', '#ff7a2a', at(fx, fy - .34, .10), .4, vary=.3)
    for x, z, h, c in ((1.08, 2.09, .24, '#7f9bb0'),): p.lathe([(.001, 0), (.09, 0), (.13, h*.35), (.10, h*.75), (.055, h*.9), (.075, h)], 'glazed', c, at(fx + x, fy - .15, z))
    for x, h in ((-.90, .20), (-.67, .30), (.83, .16)): p.lathe([(.001, 0), (.085, 0), (.09, .02), (.05, .03), (.046, h), (.001, h - .01)], 'glazed', '#f3e3c4', at(fx + x, D/2 - .53, 2.09))
    p.leaves([(Vector((fx + u*2.6 - 1.3, fy - .44 + r.gauss(0, .03), 2.05 - .20*abs(sin(u*pi*3)) + r.gauss(0, .035))), Vector((0, -1, r.uniform(-.3, .6)))) for u in [r.random() for _ in range(more(90, 620))]], more(.12, .062), GREENS, 8, .5)
    p.box((.52, .05, .62), 'wood', '#8d6741', at(fx, fy - .17, 2.46, rx=-.12), .02); p.box((.42, .02, .52), 'matte', lambda q: mix(rgb('#6fa3c8'), rgb('#7fae6a'), .5 - q.z*3), at(fx, fy - .20, 2.46, rx=-.12), 0, 6); p.ball((.075, .02, .09), 'matte', '#e88a3e', at(fx, fy - .225, 2.43, rx=-.12), 0)
    rx_, ry_ = -1.25, .15      # braided rug
    for i in range(more(12, 12)):
        q = .12 + i*.125; n = more(40, 110); c = ['#b8505a', '#e4c79a', '#4f7f86', '#d98c4a'][i % 4]; p.tube([(rx_ + cos(TAU*k/n)*q*1.15, ry_ + sin(TAU*k/n)*q*.86, .025 + .006*sin(k*2.4)) for k in range(n+1)], .062, 'cloth', c, ends=False, segs=more(5, 10))
    bx, by = -1.30, .55      # wicker basket with a cushion
    for i in range(6): q = .80 + .035*i; n = more(36, 96); p.tube([(bx + cos(TAU*k/n)*q, by + sin(TAU*k/n)*q*.80, .07 + i*.052 - (.17*max(0, -sin(TAU*k/n))**3*(i/5)) + .010*sin(k*3.14 + i*3.14)) for k in range(n+1)], .042, 'wood', mix_hex('#b98a52', '#d0a468', i % 2), ends=False, segs=more(5, 9))
    p.ball((.78, .62, .17), 'cloth', '#6f8fb5', at(bx, by, .14), .10, 1.5, more(3, 5))
    sx = 3.35      # bookcase
    for z in (.10, .95, 1.80, 2.65): p.box((1.15, .50, .07), 'wood', '#7a5036', at(sx, D/2 - .28, z), .01)
    for x in (-.58, .58): p.box((.07, .50, 2.65), 'wood', '#7a5036', at(sx + x, D/2 - .28, 1.36), .01)
    for z in (.14, .99, 1.84):
        x = -.50
        while x < .40: w, h = r.uniform(.06, .12), r.uniform(.42, .66); p.box((w, .32, h), 'cloth', r.choice(['#8f3f45', '#3f6d74', '#c79a4a', '#4a5a86', '#6d7a42', '#d8c4a0']), at(sx + x + w/2, D/2 - .30, z + h/2, ry=0 if r.random() < .85 else .10), .012); x += w + .008
    p.lathe([(.001, 0), (.10, 0), (.14, .16), (.15, .20)], 'glazed', '#c9744a', at(sx, D/2 - .28, 2.69)); p.leaves([(Vector((sx + r.gauss(0, .10), D/2 - .28 + r.gauss(0, .08), 2.92 + r.random()*.2)), Vector((r.uniform(-1, 1), r.uniform(-1, 1), .8))) for _ in range(more(40, 160))], more(.17, .11), GREENS, 4, .6)
    ax, ay = 2.05, .75      # armchair
    m = at(ax, ay, 0, rz=-.55); col = '#4f7f78'; p.box((1.45, 1.25, .42), 'cloth', col, m @ at(z=.42), .16, 3, .02); p.box((1.45, .36, 1.35), 'cloth', col, m @ at(0, .52, 1.08, rx=-.14), .16, 3, .02); p.box((1.02, .95, .22), 'cloth', '#6d9c92', m @ at(0, -.10, .70), .10, 3, .02)
    for s in (-1, 1): p.box((.30, 1.20, .62), 'cloth', col, m @ at(s*.66, -.02, .72), .14, 3, .02); [p.tube([(s*.55, y, .24), (s*.58, y*1.05, 0)], [.05, .035], 'wood', '#5f402c', m) for y in (-.48, .48)]
    p.box((.62, .20, .50), 'cloth', '#d98c4a', m @ at(.12, .24, 1.02, rx=-.35, ry=.2), .12, 3, .03)
    # cat door in the left wall, where the story leaves the house
    m = at(-W/2 + .02, -1.15, 0, rz=pi/2); p.box((1.5, .07, 2.5), 'wood', '#4b827b', m @ at(z=1.25), .03, 3); [p.box((.03, .02, 2.45), 'wood', '#3a625d', m @ at(x, -.04, 1.25), 0) for x in (-.45, -.15, .15, .45)]
    hole = [(-.40, .02), (-.40, .62)] + [(-cos(pi*k/12)*.40, .62 + sin(pi*k/12)*.40) for k in range(1, 12)] + [(.40, .62), (.40, .02)]; p.add([(0, -.05, .5)] + [(x, -.05, z) for x, z in hole], [(0, i, i+1) for i in range(1, len(hole))] + [(0, len(hole), 1)], 'glow', lambda q: rgb('#0d1a38'), m, vary=.1); p.tube([(x, -.06, z) for x, z in hole], .05, 'wood', '#c79a62', m)
    for x in (-.85, .85): p.box((.16, .12, 2.7), 'wood', '#70492f', m @ at(x, -.02, 1.35), .02)
    p.box((1.9, .12, .18), 'wood', '#70492f', m @ at(0, -.02, 2.72), .02); return p.done()

def build():
    [hedge('hedgeA', 1), hedge('hedgeB', 2, more(5, 9)), path('pathA', 1), path('pathB', 2), grass('grassA', 3), grass('grassB', 4), flowers('daisy', 5, '#f6f2ff', '#ffcf5a', 'daisy'), flowers('bell', 6, '#7f9bf0', '#d9ecff', 'bell'), mushroom(), lantern(), food(), water(), yarn(), puddle(), burrow(), tree(), arch_(), cottage()]
    if HI: room()      # the inside of the house is only seen in the film
def soften():
    """Bakes how open each point is to the sky into its colour, so the game needs no extra light for soft contact shadows."""
    r = random.Random(1); rays = [Vector((r.gauss(0, 1), r.gauss(0, 1), r.gauss(0, 1))).normalized() for _ in range(40)]
    for o in [o for o in bpy.data.objects if o.type == 'MESH']:
        me = o.data; tree_ = BVHTree.FromPolygons([v.co for v in me.vertices], [p.vertices for p in me.polygons]); a = me.color_attributes['Color']; glow = {i for p in me.polygons if me.materials[p.material_index].name in ('glow', 'water') for i in p.vertices}
        reach = .9 if o.name not in ('cottage', 'room', 'tree') else 1.6
        for v in me.vertices:
            if v.index in glow: continue
            hit = 0; n = 0
            for d in rays:
                if d.dot(v.normal) < 0: d = -d
                w = d.dot(v.normal); n += w; q = v.co + v.normal*.012; h = tree_.ray_cast(q, d, reach)[3]; g = q.z/-d.z if d.z < 0 else None; near = min([x for x in (h, g if g is not None and g < reach else None) if x is not None], default=None)
                if near is not None: hit += w*(1 - near/reach)
            k = 1 - .78*(hit/max(n, .01)); c = a.data[v.index].color; a.data[v.index].color = (c[0]*k, c[1]*k, c[2]*k, 1)
if __name__ == '__main__':
    args = sys.argv[sys.argv.index('--')+1:]; bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(); build()
    if not HI: soften()
    if os.environ.get('BLEND'): bpy.ops.wm.save_as_mainfile(filepath=os.environ['BLEND'], compress=True)
    if args[0] != '-':
        for o in bpy.data.objects: o.select_set(True)
        bpy.ops.export_scene.gltf(filepath=args[0], export_format='GLB', use_selection=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_yup=True, export_animations=False)
    for o in bpy.data.objects: print('PIECE', o.name, sum(len(p.vertices)-2 for p in o.data.polygons), 'triangles')
