"""Long fur as an illustrator draws it: pointed locks that overlap and follow the body.
Each lock is a thin curved leaf. It borrows the direction of the skin below for its light, so thousands of them read as one soft shape."""
import math, random
import bpy
from mathutils import Vector, kdtree, noise

def grow(body, masks, fur, flow, count, mat, seed=4, scale=1, segments=3):
    """flow(point, normal) -> (direction, lift, length, width). Returns the mesh object and, for each vertex, the skin vertex it hangs from."""
    r = random.Random(seed); me = body.data; me.calc_loop_triangles(); co = [v.co.copy() for v in me.vertices]; no = [v.normal.copy() for v in me.vertices]
    tris, cum, total = [], [], 0
    for t in me.loop_triangles:
        a, b, c = t.vertices; mid = (co[a] + co[b] + co[c])/3; n = (no[a] + no[b] + no[c]).normalized(); _, _, long, wide = flow(mid, n)
        if long <= 0: continue
        total += t.area/max(.010, (long*wide*scale**2)**.5*.22); tris.append((a, b, c)); cum.append(total)
    spots = []
    for _ in range(count*3):
        a, b, c = r.choices(tris, cum_weights=cum)[0]; u, v = r.random(), r.random()
        if u + v > 1: u, v = 1-u, 1-v
        w = 1-u-v; p = co[a]*w + co[b]*u + co[c]*v; spots.append((p, (no[a]*w + no[b]*u + no[c]*v).normalized(), a))
    # Even spacing: of three candidates, keep the ones that are not crowded.
    kd = kdtree.KDTree(len(spots)); [kd.insert(s[0], i) for i, s in enumerate(spots)]; kd.balance(); out = set(); keep = []
    for i, (p, n, a) in enumerate(spots):
        if i in out: continue
        keep.append((p, n, a)); _, _, long, wide = flow(p, n)
        for _, j, _ in kd.find_range(p, wide*scale*.42): j > i and out.add(j)
        if len(keep) == count: break
    verts, faces, normals, coat, uv, roots, owner = [], [], [], [], [], [], []
    for p, n, a in keep:
        d, lift, long, wide = flow(p, n); d = Vector(d); d -= n*d.dot(n); 
        if d.length < 1e-4: continue
        d.normalize(); side = n.cross(d).normalized(); swing = noise.noise(p*7)*.55 + r.uniform(-.22, .22); d = (d + side*swing).normalized(); side = n.cross(d).normalized()
        L = long*scale*r.uniform(.72, 1.18); W = wide*scale*r.uniform(.75, 1.2); bend = r.uniform(-.16, .16) + .18*noise.noise(p*5 + Vector((9, 0, 0))); up = lift*r.uniform(.7, 1.3); m = masks(p, n); shade = fur(p, n)[1]; o = len(verts); tint = r.uniform(-.035, .035)
        for k in range(segments+1):
            t = k/segments; c = p - n*.006*scale + d*L*t*(1 - .10*t) + n*up*L*(t - .62*t*t) + side*bend*L*t*t; w = W*.5*math.sin(math.pi*(.20 + .80*t))**.8 if k < segments else 0
            for s in ((-1, 1) if k < segments else (0,)):
                verts.append(c + side*w*s + n*.10*w*(1 if s else 0)); normals.append((n + side*s*.16 + d*.10*t).normalized()); coat.append(m); roots.append(p); owner.append(a); uv.append((t, max(0, min(1, shade*(.80 + .24*t) + tint))))
        for k in range(segments-1): q = o + 2*k; faces.append((q, q+1, q+3, q+2))
        q = o + 2*(segments-1); faces.append((q, q+1, q+2))
    lm = bpy.data.meshes.new('locks'); lm.from_pydata(verts, [], faces); lm.materials.append(mat); lm.polygons.foreach_set('use_smooth', [True]*len(faces))
    if lm.polygons[0].normal.dot(normals[0]) < 0: lm.flip_normals()
    cl = lm.color_attributes.new('Coat', 'FLOAT_COLOR', 'POINT'); cl.data.foreach_set('color', [max(0, min(1, x)) for m in coat for x in m]); lm.color_attributes.active_color = cl
    ul = lm.uv_layers.new(name='Fur'); [setattr(ul.data[l.index], 'uv', uv[l.vertex_index]) for l in lm.loops]
    ra = lm.attributes.new('_ROOT', 'FLOAT_VECTOR', 'POINT'); ra.data.foreach_set('vector', [x for p in roots for x in (p.x, p.z, -p.y)])      # already in the axes of glTF
    lm.normals_split_custom_set_from_vertices(normals)
    ob = bpy.data.objects.new('locks', lm); bpy.context.collection.objects.link(ob); print('LOCKS', len(keep), 'triangles', len(faces)*2 - len(keep)); return ob, owner

def hang(ob, owner, body, rig):
    """Every lock moves with the point of the skin where it is rooted."""
    names = [g.name for g in body.vertex_groups]; groups = {}
    for i, a in enumerate(owner):
        for g in body.data.vertices[a].groups:
            if g.weight > .02: groups.setdefault(names[g.group], []).append((i, g.weight))
    for n, list_ in groups.items():
        vg = ob.vertex_groups.new(name=n); [vg.add([i], w, 'REPLACE') for i, w in list_]
    ob.parent = rig; ob.modifiers.new('Armature', 'ARMATURE').object = rig

def almond(name, centre, R, side, yaw, wide, up, down, tilt, skin, line, paint_skin):
    """Skin around an eye with an almond opening and a dark rim. The moving lid closes behind it."""
    from mathutils import Matrix
    from quadruped import mesh_object
    N = 40; rot = Matrix.Rotation(yaw, 3, 'Z'); rings = ((1.00, 1.055), (1.02, 1.125), (1.17, 1.140), (1.19, 1.125), (1.6, 1.10), (2.2, 1.02)); v, f = [], []
    for grow_, lift in rings:
        for k in range(N):
            b = 2*math.pi*k/N; c, s = math.cos(b), math.sin(b)
            x = wide*c; z = (up if s > 0 else down)*abs(s)**1.0*(1 if s > 0 else -1)*(1 - .22*abs(c)**3)
            x, z = x*grow_, z*grow_*(1 if grow_ < 1.3 else 1.15); inner = -side      # the outer corner sits higher
            z += tilt*x*side; a = min(2.0, math.hypot(x, z)); q = math.atan2(z, x)
            v.append(Vector(centre) + rot @ Vector((math.sin(a)*math.cos(q), -math.cos(a), math.sin(a)*math.sin(q)))*R*lift)
    M = len(rings)
    for i in range(M-1):
        for k in range(N): f.append((i*N+k, i*N+(k+1) % N, (i+1)*N+(k+1) % N, (i+1)*N+k))
    rim = mesh_object(name + 'Rim', v[:4*N], [q for q in f if max(q) < 4*N], line)
    lo = 3*N; cheek = mesh_object(name + 'Skin', v[lo:], [tuple(i - lo for i in q) for q in f if min(q) >= lo], skin); paint_skin(cheek)
    for o in (rim, cheek):
        bm_flip = o.data.polygons[0].normal.dot(o.data.vertices[0].co - Vector(centre)) < 0
        if bm_flip: o.data.flip_normals()
    return rim, cheek
