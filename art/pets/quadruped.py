"""Shared four-legged animal builder. Blender axes: -Y is forward, Z is up, feet stand on z=0.

The body is sculpted from overlapping volumes, fused, then painted with coat masks:
COLOR_0 = R patches, G light underside, B points (ears, mask, feet, tail), A stripes.
UV0     = U fur length, V shading. The browser turns these into any coat.
"""
import bpy, bmesh, math, os, random, sys
from mathutils import Vector, Matrix, Quaternion, noise

FPS = 24

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.render.fps = FPS

def material(name, color, rough=.7):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    return m

def mesh_object(name, verts, faces, mat=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    if mat: me.materials.append(mat)
    return o

class Sculpt:
    """Collects ellipsoids and tapered limbs, then fuses them into one skin."""
    def __init__(self, place=None): self.bm, self.place = bmesh.new(), place
    def ball(self, c, r, rot=(0, 0, 0)):
        r = (r,) * 3 if isinstance(r, (int, float)) else r
        if self.place: c = self.place(c)
        m = Matrix.Translation(c) @ Matrix.Rotation(rot[2], 4, 'Z') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X') @ Matrix.Diagonal((*r, 1))
        bmesh.ops.create_icosphere(self.bm, subdivisions=3, radius=1, matrix=m)
    def limb(self, pts):
        """pts: [(x, y, z, radius), ...]"""
        for a, b in zip(pts, pts[1:]):
            pa, pb = Vector(a[:3]), Vector(b[:3])
            n = max(2, int((pb - pa).length / (min(a[3], b[3]) * .3)))
            for i in range(n + 1):
                t = i / n
                self.ball(pa.lerp(pb, t), a[3] + (b[3] - a[3]) * t)
    def both(self, fn):
        for s in (1, -1): fn(s)
    def fuse(self, name, voxel=.02, smooth=6, target=9000):
        me = bpy.data.meshes.new(name); self.bm.to_mesh(me); self.bm.free()
        o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
        bpy.context.view_layer.objects.active = o; o.select_set(True)
        def apply(kind, **kw):
            m = o.modifiers.new(kind, kind)
            for k, v in kw.items(): setattr(m, k, v)
            bpy.ops.object.modifier_apply(modifier=m.name)
        apply('REMESH', mode='VOXEL', voxel_size=voxel)
        apply('SMOOTH', factor=.5, iterations=smooth)
        n = len(o.data.vertices)
        if n > target: apply('DECIMATE', ratio=target / n)
        o.data.validate()
        for p in o.data.polygons: p.use_smooth = True
        o.select_set(False)
        return o

def cap(name, center, radius, angle, mat, squash=(1, 1), yaw=0, pitch=0, segs=36, rings=8):
    """A crisp round piece of sphere surface facing forward: iris, pupil, eyelid."""
    v, f = [(0, -radius, 0)], []
    for r in range(1, rings + 1):
        a = angle * r / rings
        for s in range(segs):
            b = 2 * math.pi * s / segs
            x, z = math.sin(a) * math.cos(b) * squash[0], math.sin(a) * math.sin(b) * squash[1]
            v.append((x * radius, -radius * math.sqrt(max(0, 1 - x * x - z * z)) if a <= math.pi / 2 else -radius * math.cos(a), z * radius))
    for s in range(segs): f.append((0, 1 + (s + 1) % segs, 1 + s))
    for r in range(rings - 1):
        for s in range(segs):
            a, b = 1 + r * segs + s, 1 + r * segs + (s + 1) % segs
            f.append((a, b, b + segs, a + segs))
    m = Matrix.Translation(center) @ Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Rotation(pitch, 4, 'X')
    return mesh_object(name, [m @ Vector(p) for p in v], [tuple(reversed(q)) for q in f], mat)

def shine(name, center, radius, offset, size, mat, yaw=0):
    """A highlight lying on the eyeball, low enough for the eyelid to cover it."""
    d = Vector(offset).normalized()
    return cap(name, center, radius * 1.05, size / radius, mat, yaw=yaw + math.atan2(d.x, -d.y), pitch=-math.asin(d.z), segs=14, rings=2)

def ball_object(name, c, r, mat, rot=0):
    bm = bmesh.new()
    r = (r,) * 3 if isinstance(r, (int, float)) else r
    fine = max(r) > .035
    bmesh.ops.create_uvsphere(bm, u_segments=20 if fine else 8, v_segments=14 if fine else 5, radius=1,
        matrix=Matrix.Translation(c) @ Matrix.Rotation(rot, 4, 'X') @ Matrix.Diagonal((*r, 1)))
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    me.materials.append(mat)
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    return o

def ear(name, base, width, height, side, lean, yaw, mat, inner=False, rounded=.75):
    """A cupped leaf. The inner copy sits just in front of the outer skin."""
    U, V, v, f = 12, 12, [], []
    shrink = .72 if inner else 1
    layers = [0] if inner else [0, 1]
    for back in layers:
        for j in range(V + 1):
            t = j / V
            w = width * shrink * (1 - t ** 1.5) ** rounded * (1 + .18 * math.sin(math.pi * t))
            for i in range(U + 1):
                u = -1 + 2 * i / U
                cup = width * .5 * (u * u - .75) * (1 - t * .75)
                y = -cup * 1 + (.030 * (1 - u * u) * (1 - t) if back else 0) + (-.012 if inner else 0)
                v.append((u * w, y, (t * height * (.86 if inner else 1)) + (.015 if inner else 0)))
    n = (U + 1) * (V + 1)
    for k in range(len(layers)):
        for j in range(V):
            for i in range(U):
                a = k * n + j * (U + 1) + i
                q = (a, a + 1, a + U + 2, a + U + 1)
                f.append(q if k == 0 else tuple(reversed(q)))
    if len(layers) == 2:
        for j in range(V):
            for i in (0, U):
                a = j * (U + 1) + i; b = a + U + 1
                q = (a, b, b + n, a + n)
                f.append(q if i == 0 else tuple(reversed(q)))
    m = Matrix.Translation(base) @ Matrix.Rotation(yaw * side, 4, 'Z') @ Matrix.Rotation(lean * side, 4, 'Y')
    return mesh_object(name, [m @ Vector(p) for p in v], f, mat)

def whiskers(points, mat, fine=False):
    v, f = [], []
    if fine:       # one smooth droop, thinner towards the tip
        for start, end in points:
            a, b = Vector(start), Vector(end); o = len(v); N = 9
            for i in range(N):
                t = i / (N - 1); p = a.lerp(b, t) + Vector((0, -.018 * math.sin(math.pi * t * .8), .050 * math.sin(math.pi * t * .85))); w = .0030 * (1 - t) ** .7 + .0005
                for k in range(3): v.append(p + Vector((0, math.cos(k * 2.094) * w, math.sin(k * 2.094) * w)))
            for i in range(N - 1):
                for k in range(3): f.append((o + i*3 + k, o + i*3 + (k + 1) % 3, o + i*3 + 3 + (k + 1) % 3, o + i*3 + 3 + k))
        return mesh_object('whiskers', v, f, mat)
    for start, end in points:
        a, b = Vector(start), Vector(end)
        mid = a.lerp(b, .5) + Vector((0, 0, .025))
        pts = [a, a.lerp(mid, .6), mid, mid.lerp(b, .5), b]
        for i, p in enumerate(pts):
            w = .0042 * (1 - i / len(pts))
            for k in range(3):
                q = k * 2.094
                v.append(p + Vector((0, math.cos(q) * w, math.sin(q) * w)))
        o = len(v) - 15
        for i in range(4):
            for k in range(3):
                f.append((o + i * 3 + k, o + i * 3 + (k + 1) % 3, o + i * 3 + 3 + (k + 1) % 3, o + i * 3 + 3 + k))
    return mesh_object('whiskers', v, f, mat)

def smoothstep(a, b, x):
    t = max(0, min(1, (x - a) / (b - a))) if a != b else float(x > a)
    return t * t * (3 - 2 * t)

def paint(o, masks, fur):
    """masks(p, n) -> (patch, light, points, stripes); fur(p, n) -> (length, shade)"""
    me = o.data
    col = me.color_attributes.new('Coat', 'FLOAT_COLOR', 'POINT')
    uv = me.uv_layers.new(name='Fur')
    info = []
    for v in me.vertices:
        col.data[v.index].color = [max(0, min(1, c)) for c in masks(v.co, v.normal)]
        info.append(fur(v.co, v.normal))
    for l in me.loops: uv.data[l.index].uv = info[l.vertex_index]
    me.color_attributes.active_color = col
    me.color_attributes.render_color_index = 0

STAGES = []
def stage(name, who=None):
    """With STAGE_DIR set, renders the model as it is at this point, so every step of the construction can be judged."""
    STAGES.append(name); folder = os.environ.get('STAGE_DIR')
    if not folder: return
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'studio')); import lib
    sc = lib.renderer(420, 420, 24); had = set(bpy.data.objects); vs = [v.co for v in bpy.data.objects['body'].data.vertices]; k = max(max(v.z for v in vs)/1.35, (max(v.y for v in vs) - min(v.y for v in vs))/1.25 if who == 'mouse' or not who else 0)
    lib.world((.42, .46, .56), .55); lib.light('AREA', 'k1', (-3*k, -4*k, 4.5*k), 420*k*k, (1, .93, .84), 2.4*k, (0, 0, .5*k)); lib.light('AREA', 'k2', (4*k, -2.5*k, 2*k), 110*k*k, (.75, .84, 1), 3*k, (0, 0, .5*k)); c = lib.camera(70); lib.aim(c, (2.9*k, -3.7*k, 1.8*k), (0, .06*k, .6*k))
    hidden = [o for o in bpy.data.objects if o.name.startswith(('gear_', 'prop_')) and o.name != 'gear_-1' and not o.hide_render]
    for o in hidden: o.hide_render = True
    painted = [(o, o.data.materials[0]) for o in bpy.data.objects if who and o.type == 'MESH' and 'Coat' in o.data.attributes]
    for o, _ in painted: lib.under_material(who, o)
    lib.shot(os.path.join(folder, '%02d-%s.png' % (len(STAGES), name)))
    for o, m in painted: o.data.materials[0] = m; o.data.attributes.remove(o.data.attributes['under'])
    for o in hidden: o.hide_render = False
    for o in set(bpy.data.objects) - had: bpy.data.objects.remove(o)
class Rig:
    def __init__(self, bones):
        """bones: {name: (head, tail, parent, deform)}"""
        arm = bpy.data.armatures.new('Rig')
        self.o = bpy.data.objects.new('Rig', arm)
        bpy.context.collection.objects.link(self.o)
        bpy.context.view_layer.objects.active = self.o
        bpy.ops.object.mode_set(mode='EDIT')
        for name, (h, t, parent, deform) in bones.items():
            b = arm.edit_bones.new(name)
            b.head, b.tail, b.use_deform = h, t, deform
            b.align_roll((0, 1, 0) if abs((Vector(t) - Vector(h)).normalized().y) < .9 else (0, 0, 1))
            if parent: b.parent = arm.edit_bones[parent]
        bpy.ops.object.mode_set(mode='OBJECT')
        self.rest = {b.name: b.matrix_local.to_3x3() for b in arm.bones}
        for p in self.o.pose.bones: p.rotation_mode = 'QUATERNION'
    def ik(self, bone, control, length=2):
        c = self.o.pose.bones[bone].constraints.new('IK')
        c.target, c.subtarget, c.chain_count, c.iterations = self.o, control, length, 60
        c.use_stretch = False
    def follow(self, bone, control):
        c = self.o.pose.bones[bone].constraints.new('COPY_ROTATION')
        c.target, c.subtarget = self.o, control
    def turn(self, name, x=0, y=0, z=0):
        """Rotate around the animal's own axes, whatever the bone roll. +x lowers the front."""
        r = self.rest[name]
        q = (Matrix.Rotation(z, 3, 'Z') @ Matrix.Rotation(y, 3, 'Y') @ Matrix.Rotation(x, 3, 'X'))
        self.o.pose.bones[name].rotation_quaternion = (r.inverted() @ q @ r).to_quaternion()
    def shift(self, name, v):
        self.o.pose.bones[name].location = self.rest[name].inverted() @ Vector(v)
    def attach(self, o, bone):
        g = o.vertex_groups.new(name=bone)
        g.add(range(len(o.data.vertices)), 1, 'REPLACE')
        o.parent = self.o
        o.modifiers.new('Armature', 'ARMATURE').object = self.o
    def skin(self, o):
        bpy.ops.object.select_all(action='DESELECT')
        o.select_set(True); self.o.select_set(True)
        bpy.context.view_layer.objects.active = self.o
        bpy.ops.object.parent_set(type='ARMATURE_AUTO')
        bare = sum(1 for v in o.data.vertices if not v.groups)
        assert not bare, f'{bare} vertices have no bone'
    def clip(self, name, seconds, pose, step=2):
        """pose(t) poses the rig for t in 0..1. Every control is keyed on every step."""
        o = self.o
        o.animation_data_create()
        act = bpy.data.actions.new(name); act.use_fake_user = True
        o.animation_data.action = act
        frames = step * round(seconds * FPS / step)      # the last key must land on the last frame or the loop jumps
        last = {}
        for f in range(0, frames + 1, step):
            for p in o.pose.bones:
                p.location = (0, 0, 0); p.rotation_quaternion = (1, 0, 0, 0); p.scale = (1, 1, 1)
            pose(f / frames)
            for p in o.pose.bones:
                q = p.rotation_quaternion
                if p.name in last and last[p.name].dot(q) < 0: p.rotation_quaternion = -q
                last[p.name] = p.rotation_quaternion.copy()
                p.keyframe_insert('rotation_quaternion', frame=f)
                p.keyframe_insert('location', frame=f)
        act.frame_range = (0, frames) if act.use_frame_range else act.frame_range
        track = o.animation_data.nla_tracks.new(); track.name = name
        s = track.strips.new(name, 0, act); s.name = name
        track.mute = True
        o.animation_data.action = None
        return act

def pack(path):
    """Normals, weights, colours and uv in one or two bytes instead of four. Half the download, no visible change."""
    import json, struct
    import numpy as np
    raw = open(path, 'rb').read(); n = struct.unpack('<I', raw[12:16])[0]; g = json.loads(raw[20:20+n]); data = raw[28+n:]; wide = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}
    views = [data[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']] for v in g['bufferViews']]; done = set()
    for m in g['meshes']:
        for p in m['primitives']:
            for name, i in p['attributes'].items():
                a = g['accessors'][i]; kind = {'NORMAL': (5120, 'b', 127), 'WEIGHTS_0': (5121, 'B', 255), 'COLOR_0': (5121, 'B', 255), 'TEXCOORD_0': (5123, '<H', 65535)}.get(name)
                if not kind or i in done: continue
                done.add(i); v = g['bufferViews'][a['bufferView']]; assert not v.get('byteStride') and not a.get('byteOffset'), 'expected one tight view per attribute'
                k = wide[a['type']]; q = np.frombuffer(views[a['bufferView']], '<f4' if a['componentType'] == 5126 else '<u2').reshape(-1, k).astype('f8') / (1 if a['componentType'] == 5126 else 65535)
                if name == 'TEXCOORD_0' and (q.min() < 0 or q.max() > 1): continue
                q = np.rint(q * kind[2])
                if name == 'WEIGHTS_0': q[np.arange(len(q)), q.argmax(1)] += 255 - q.sum(1)      # still adds up to one
                out = q.astype(kind[1])
                if name == 'NORMAL': out = np.pad(out, ((0, 0), (0, 1))); v['byteStride'] = 4
                views[a['bufferView']] = out.tobytes(); a['componentType'] = kind[0]; a['normalized'] = True; a.pop('min', 0); a.pop('max', 0)
    body = b''
    for v, d in zip(g['bufferViews'], views): body += bytes(-len(body) % 4); v['byteOffset'] = len(body); v['byteLength'] = len(d); body += d
    body += bytes(-len(body) % 4); g['buffers'] = [{'byteLength': len(body)}]
    for key in ('extensionsUsed', 'extensionsRequired'): g[key] = sorted({*g.get(key, []), 'KHR_mesh_quantization'})
    head = json.dumps(g, separators=(',', ':')).encode(); head += b' ' * (-len(head) % 4)
    with open(path, 'wb') as f: f.write(struct.pack('<4sIIII', b'glTF', 2, 28 + len(head) + len(body), len(head), 0x4E4F534A) + head + struct.pack('<II', len(body), 0x004E4942) + body)
def export(path, step=2):
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True,
        export_animation_mode='NLA_TRACKS', export_force_sampling=True, export_def_bones=True,
        export_frame_step=step, export_vertex_color='ACTIVE', export_yup=True, export_skins=True,
        export_optimize_animation_size=True, export_attributes=True, export_materials='EXPORT', export_apply=False)
