"""Shared tools of the studio: renderer, strand fur, cameras, staged building."""
import bpy, math, os, sys, time, json
import numpy as np
from mathutils import Vector, Matrix

def srgb(h):
    """Page colours are written as #rrggbb. Blender wants linear light."""
    c = np.array([int(h[i:i+2], 16) for i in (1, 3, 5)]) / 255
    return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)

# The same coats the browser uses (natural and plush in pal3d.js).
COATS = {'mango': (['#ffbe80', '#ee793c', '#fffaf4', '#ff9a52', '#a6391b'], (.88, 1, 0, .82), .116),
         'limon': (['#ff9540', '#ea6418', '#ffe3bd', '#df7a26', '#a43609'], (.88, 1, 0, .94), .108),
         'nova': (['#aaaec0', '#777b8e', '#faf4f1', '#777b8e', '#3f4051'], (.85, 1, 0, .88), .102),
         'ember': (['#ee6d1f', '#c2480f', '#fdebd0', '#2c2024', '#2c2024'], (.85, 1, 1, 0), .092),
         'moss': (['#f7d6ac', '#f7d6ac', '#f7d6ac', '#2c2325', '#2c2325'], (0, 0, 1, 0), .080),
         'vesper': (['#c07a35', '#84441c', '#f6dcae', '#6a3215', '#6e3516'], (.9, 1, 1, .85), .042),
         'mouse': (['#a08a7a', '#7c675a', '#f6e9dc', '#6b564b', '#5c483f'], (.85, 1, 0, .25), .050)}

def coat_rgb(who, mask):
    """mask: n x 4 (patches, underside, points, stripes) -> n x 3 linear colours."""
    cols, k, _ = COATS[who]; c = [srgb(h) for h in cols]; m = [mask[:, i:i+1] for i in range(4)]
    out = np.repeat(c[0][None], len(mask), 0)
    for target, w in ((c[1], m[0]*k[0]), (c[3], m[2]*k[2]), (c[4], m[3]*k[3]*(1 - m[1])), (c[2], m[1]*k[1])): out = out + (target - out) * w
    return out

def renderer(width, height, samples=64, engine='CYCLES'):
    sc = bpy.context.scene; sc.render.engine = engine
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = width, height, 100
    if engine == 'CYCLES':
        p = bpy.context.preferences.addons['cycles'].preferences; device = 'CPU'
        for kind in ('OPTIX', 'CUDA', 'HIP', 'METAL', 'ONEAPI'):
            try: p.compute_device_type = kind
            except TypeError: continue
            p.get_devices()
            if any(d.type == kind for d in p.devices):
                for d in p.devices: d.use = d.type == kind
                device = 'GPU'; break
        c = sc.cycles; c.device, c.samples, c.use_denoising, c.use_adaptive_sampling, c.adaptive_threshold = device, samples, True, True, .02
        c.max_bounces, c.transparent_max_bounces, c.sample_clamp_indirect = 6, 12, 4
        sc.render.use_persistent_data = True
        print('RENDER DEVICE', device, p.compute_device_type)
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
    return sc

def nodes(name):
    """A material and helpers to wire it: returns (material, tree, principled)."""
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name); m.use_nodes = True
    return m, m.node_tree, m.node_tree.nodes['Principled BSDF']

def fur_material(who):
    m = bpy.data.materials.new('strand_' + who); m.use_nodes = True; t = m.node_tree; t.nodes.clear()
    a = t.nodes.new('ShaderNodeAttribute'); a.attribute_name = 'tint'
    h = t.nodes.new('ShaderNodeBsdfHairPrincipled'); h.parametrization = 'COLOR'; h.inputs['Roughness'].default_value = .42; h.inputs['Radial Roughness'].default_value = .55
    if 'Random Roughness' in h.inputs: h.inputs['Random Roughness'].default_value = .2
    o = t.nodes.new('ShaderNodeOutputMaterial'); t.links.new(a.outputs['Color'], h.inputs['Color']); t.links.new(h.outputs[0], o.inputs['Surface'])
    return m

def under_material(who, o):
    """Skin beneath the strands: the same pattern, a little darker."""
    me = o.data; n = len(me.vertices); mask = np.empty(n*4, 'f'); me.attributes['Coat'].data.foreach_get('color', mask)
    rgb = coat_rgb(who, mask.reshape(-1, 4)); rgb = rgb * np.where(rgb[:, 2:] > .5, .97, .74); col = me.attributes.new('under', 'FLOAT_COLOR', 'POINT')
    col.data.foreach_set('color', np.c_[rgb, np.ones(n)].astype('f').ravel())
    m, t, b = nodes('skin_' + who)
    if not any(x.type == 'ATTRIBUTE' for x in t.nodes):
        a = t.nodes.new('ShaderNodeAttribute'); a.attribute_name = 'under'; t.links.new(a.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .9
    me.materials[0] = m

class Fur:
    """Strands grown from a skinned mesh. Roots keep their place on the skin, so the coat follows every pose without swimming."""
    STEPS = 6
    def __init__(self, o, who, count, seed=1, mat=None, thick=.0021, short=0, plush=1, face=0):
        rng = np.random.default_rng(seed); me = o.data; self.o = o; me.calc_loop_triangles()
        nt = len(me.loop_triangles); tri = np.empty(nt*3, 'i'); me.loop_triangles.foreach_get('vertices', tri); tri = tri.reshape(-1, 3)
        loops = np.empty(nt*3, 'i'); me.loop_triangles.foreach_get('loops', loops); loops = loops.reshape(-1, 3)
        co = np.empty(len(me.vertices)*3, 'f'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
        uv = np.empty(len(me.loops)*2, 'f'); me.uv_layers['Fur'].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
        if short: uv[:, 0] = short
        mask = np.empty(len(me.vertices)*4, 'f'); me.attributes['Coat'].data.foreach_get('color', mask); mask = mask.reshape(-1, 4)
        p = co[tri]; area = np.linalg.norm(np.cross(p[:, 1]-p[:, 0], p[:, 2]-p[:, 0]), axis=1); area *= (uv[loops, 0].mean(1) > .02)
        area *= 1 + face*np.clip((.45 - uv[loops, 0].mean(1))/.2, 0, 1)      # short hair needs more strands to hide the skin
        pick = rng.choice(nt, count, p=area/area.sum()); b = rng.random((count, 2)); f = b.sum(1) > 1; b[f] = 1 - b[f]; w = np.c_[1 - b.sum(1), b]
        self.tri, self.w = tri[pick], w.astype('f'); length = (uv[loops[pick], 0] * w).sum(1); shade = (uv[loops[pick], 1] * w).sum(1)
        root = (p[pick] * w[..., None]).sum(1); self.rest = self.frames(co)
        nrm = np.empty(len(me.vertices)*3, 'f'); me.vertices.foreach_get('normal', nrm); nrm = nrm.reshape(-1, 3); nrm = -nrm if short and ((co - co.mean(0))*nrm).sum() < 0 else nrm; normal = (nrm[self.tri] * w[..., None]).sum(1); normal /= np.linalg.norm(normal, axis=1)[:, None]
        # Neighbouring hairs lean together into locks: each follows the nearest of a few guides.
        fine = 26 * max(1, (.7/co[:, 2].max())**.8); cell = np.floor(root * fine + .35*np.sin(root[:, [1, 2, 0]] * fine * 1.54)); key = (cell * [73856093, 19349663, 83492791]).sum(1).astype('i8'); _, lock = np.unique(key, return_inverse=True)
        lean = rng.normal(0, .20, (lock.max()+1, 3))[lock] + rng.normal(0, .07, (count, 3)); tall = (.74 + .26*rng.random(lock.max()+1))[lock] * (.72 + .28*rng.random(count))
        centre = np.zeros((lock.max()+1, 3)); np.add.at(centre, lock, root); centre = (centre / np.bincount(lock)[:, None])[lock]
        for c in bpy.data.objects:
            if c.type == 'MESH' and c.name.startswith('gear_') and not c.hide_render:
                q = np.empty(len(c.data.vertices)*3, 'f'); c.data.vertices.foreach_get('co', q); q = q.reshape(-1, 3)[::3]
                near = np.concatenate([np.sqrt(((part[:, None] - q[None])**2).sum(2).min(1)) for part in np.array_split(root, max(1, count // 4000))]); length = length * (.18 + .82*np.clip((near - .045)/.05, 0, 1))
        s = np.linspace(0, 1, self.STEPS)[None, :, None]; L = (np.maximum(length, .03) * COATS[who][2] * plush * 1.12 * tall)[:, None, None]
        comb = np.array([0, .42, -.62])
        shape = (normal[:, None] + (comb + lean)[:, None] * s**1.5) * s * L + (centre - root)[:, None] * .55 * s**2 * np.minimum(1, L/.05)
        self.local = np.einsum('nij,nsj->nsi', np.linalg.inv(self.rest), shape).astype('f')      # offsets in the skin's own frame
        rgb = coat_rgb(who, (mask[self.tri] * w[..., None]).sum(1)) * (.80 + .20*shade)[:, None] * (.86 + .28*rng.random(count))[:, None]
        cu = bpy.data.hair_curves.new('fur_' + o.name); cu.add_curves([self.STEPS]*count); self.cu = cu
        t = cu.attributes.new('tint', 'FLOAT_COLOR', 'CURVE'); t.data.foreach_set('color', np.c_[np.clip(np.where(rgb > .55, rgb*1.12, rgb), 0, .97), np.ones(count)].astype('f').ravel())
        r = (thick * (1 - .86*np.linspace(0, 1, self.STEPS)**1.4)); (cu.attributes.get('radius') or cu.attributes.new('radius', 'FLOAT', 'POINT')).data.foreach_set('value', np.tile(r, count).astype('f'))
        cu.materials.append(mat or fur_material(who)); self.h = bpy.data.objects.new('fur_' + o.name, cu); bpy.context.collection.objects.link(self.h); self.update()
    def frames(self, co):
        a, b, c = (co[self.tri[:, i]] for i in range(3)); x = b - a; x /= np.linalg.norm(x, axis=1)[:, None] + 1e-12
        n = np.cross(x, c - a); n /= np.linalg.norm(n, axis=1)[:, None] + 1e-12; return np.stack([x, np.cross(n, x), n], 2)
    def update(self):
        e = self.o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = e.to_mesh(); co = np.empty(len(me.vertices)*3, 'f'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); e.to_mesh_clear()
        pos = (co[self.tri] * self.w[..., None]).sum(1)[:, None] + np.einsum('nij,nsj->nsi', self.frames(co), self.local)
        self.cu.attributes['position'].data.foreach_set('vector', pos.astype('f').ravel()); self.cu.update_tag(); self.h.matrix_world = self.o.matrix_world

def grow(who, objects, count, thick=.0021, mat=None, plush=1, face=0):
    """Fur for every painted part, shared out by how much hair it can hold."""
    mat = mat or fur_material(who); out = []
    for o in objects:
        big = o.name.startswith('body'); lid = o.name.startswith('lid')      # velvet in the colour of the cheek, so a closed eye looks like the rest of the face
        if lid: o.data.attributes['Coat'].data.foreach_set('color', np.tile([.7, 0, 0, 0], len(o.data.vertices)).astype('f'))
        under_material(who, o)
        tuft = o.name.startswith('tuft')
        if not lid and not tuft and max(q.uv[0] for q in o.data.uv_layers['Fur'].data) < .02: continue      # wing feathers and scales are not hairy
        out.append(Fur(o, who, count if big else count // (2 if o.name == 'headSkin' else 9 if lid else 26), seed=len(out)+1, mat=mat, thick=thick*(.6 if lid else 1), short=.05 if lid else .9 if tuft else 0, plush=plush, face=face))
    return out

IRIS = {'nova': ('#4a1d06', '#c47a22', '#ffce57'), 'ember': ('#451a0a', '#b8641c', '#ffae3b'), 'moss': ('#1e0e0a', '#5f3318', '#c2773b'), 'vesper': ('#5a2806', '#cf8a20', '#ffd958'),
        'mango': ('#0d3a2a', '#3f9a58', '#c6ed84'), 'limon': ('#052f27', '#1f9d68', '#57efae'), 'mouse': ('#0a0605', '#1c100c', '#4a2a1c')}
def eyes(who, pupil=1):
    """Depth for the eye: dark rim, fibres, light low in the iris and a wet surface. pupil widens the slit in the dark."""
    m, t, b = nodes('iris'); N = t.nodes.new; L = t.links.new
    c = N('ShaderNodeTexCoord'); s = N('ShaderNodeSeparateXYZ'); L(c.outputs['Generated'], s.inputs[0])
    def op(kind, a, bb):
        n = N('ShaderNodeMath'); n.operation = kind
        for i, v in ((0, a), (1, bb)):
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: L(v, n.inputs[i])
        return n.outputs[0]
    x, z = op('SUBTRACT', s.outputs[0], .5), op('SUBTRACT', s.outputs[2], .5); far = op('MULTIPLY', op('SQRT', op('ADD', op('MULTIPLY', x, x), op('MULTIPLY', z, z)), 0), 2)
    fibre = N('ShaderNodeTexNoise'); fibre.noise_dimensions = '2D'; fibre.inputs['Scale'].default_value = 9; v = N('ShaderNodeCombineXYZ'); L(op('MULTIPLY', op('ARCTAN2', z, x), 2.2), v.inputs[0]); L(op('MULTIPLY', far, .35), v.inputs[1]); L(v.outputs[0], fibre.inputs['Vector'])
    ramp = N('ShaderNodeValToRGB'); e = ramp.color_ramp.elements; dark, mid, glow = (tuple(srgb(h)) + (1,) for h in IRIS[who])
    e[0].position, e[0].color = .0, glow; e[1].position, e[1].color = 1, dark; q = e.new(.45); q.color = mid; q = e.new(.80); q.color = tuple(k*.75 for k in mid[:3]) + (1,)
    L(op('ADD', op('ADD', far, op('MULTIPLY', z, .55)), op('MULTIPLY', op('SUBTRACT', fibre.outputs[0], .5), .55)), ramp.inputs[0]); L(ramp.outputs[0], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .30; b.inputs['Coat Weight'].default_value = 1; b.inputs['Coat Roughness'].default_value = .03
    if pupil != 1:
        for o in bpy.data.objects:
            if o.name.startswith('pupil') and o.type == 'MESH':
                cx = sum(q.co.x for q in o.data.vertices)/len(o.data.vertices)
                for q in o.data.vertices: q.co.x = cx + (q.co.x - cx)*pupil
    for name in ('tint',):
        if name in bpy.data.materials: bpy.data.materials[name].node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*srgb('#215ab0'), 1); bpy.data.materials[name].node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = .82
    for name in ('pink', 'coral', 'cream'):
        if name in bpy.data.materials: g = bpy.data.materials[name].node_tree.nodes['Principled BSDF']; g.inputs['Subsurface Weight'].default_value = .25; g.inputs['Subsurface Radius'].default_value = (.05, .02, .01)

def face(parts):
    """Controls that only the film needs: pupils that open in the dark, lashes, a smile and an open mouth.
    Returns {name: [shape keys]}. Each one goes from 0 to 1."""
    keys = {}; dark = bpy.data.materials['dark']; get = lambda s: [o for o in parts if o.type == 'MESH' and o.name.startswith(s)]
    def key(o, name, change):
        if not o.data.shape_keys: o.shape_key_add(name='Basis')
        k = o.shape_key_add(name=name, from_mix=False); [setattr(k.data[i], 'co', change(v.co.copy())) for i, v in enumerate(o.data.vertices)]; k.value = 0; keys.setdefault(name, []).append(k)
    def like(o, name, verts, faces, mat):      # a new piece that hangs from the same bone
        me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.materials.append(mat); n = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(n); me.polygons.foreach_set('use_smooth', [True]*len(faces))
        n.vertex_groups.new(name=o.vertex_groups[0].name).add(range(len(verts)), 1, 'REPLACE'); n.parent = o.parent; n.modifiers.new('Armature', 'ARMATURE').object = o.modifiers[0].object; return n
    for p in get('pupil'):
        ball = min(get('eyeDark'), key=lambda e: (e.data.vertices[0].co - p.data.vertices[0].co).length); c = sum((v.co for v in ball.data.vertices), Vector())/len(ball.data.vertices)
        mid = sum((v.co - c for v in p.data.vertices), Vector()).normalized(); side = mid.cross(Vector((0, 0, 1))).normalized()
        def wide(v, c=c, side=side): d = v - c; r = d.length; return c + (d + side*d.dot(side)*1.15).normalized()*r
        key(p, 'wide', wide)
    for l in get('lid'):      # wide enough to close from every side, with a dark line that shows when it is shut
        ball = min(get('eyeDark'), key=lambda e: (sum((v.co for v in e.data.vertices), Vector())/len(e.data.vertices) - sum((v.co for v in l.data.vertices), Vector())/len(l.data.vertices)).length); c = sum((v.co for v in ball.data.vertices), Vector())/len(ball.data.vertices); pole = (l.data.vertices[0].co - c).normalized()
        for v in l.data.vertices:
            d = v.co - c; a = pole.angle(d)
            if a > .01: v.co = c + Matrix.Rotation(a*.15, 3, pole.cross(d).normalized()) @ d
        arc = [l.data.vertices[1 + 4*24 + k % 24].co.copy() for k in range(12, 25)]; n = len(arc); v, f = [], []      # the lower half of one ring: a resting smile of an eye
        for k in range(n):
            t = (arc[min(n-1, k+1)] - arc[max(0, k-1)]).normalized(); a = (arc[k] - c).normalized(); b = t.cross(a); thick = .0085*(.35 + .65*math.sin(math.pi*k/(n-1))); v += [arc[k] + a*.019 + a*thick*math.cos(q*1.0472) + b*thick*math.sin(q*1.0472) for q in range(6)]
        for k in range(n-1): f += [(k*6+q, k*6+(q+1) % 6, (k+1)*6+(q+1) % 6, (k+1)*6+q) for q in range(6)]
        like(l, 'lash', v, f, dark)
    for m in get('mouth'):
        w = max(abs(v.co.x) for v in m.data.vertices)
        def smile(v, w=w): u = (abs(v.x)/w)**2; v.x *= 1.30; v.z += .80*w*u; v.y += .34*w*u; return v
        key(m, 'smile', smile)
    for m in get('philtrum'):
        low = min((v.co for v in m.data.vertices), key=lambda c: c.z).copy(); low.x = 0
        for name, size, off, colour in (('gape', (.024, .010, .021), (0, .005, -.012), (.07, .008, .012)), ('gapeTongue', (.015, .008, .009), (0, .001, -.024), (.86, .25, .27))):
            bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=1); b = bpy.context.object; at = low + Vector(off); full = [Vector((v.co.x*size[0], v.co.y*size[1], v.co.z*size[2])) + at for v in b.data.vertices]; faces = [tuple(q.vertices) for q in b.data.polygons]; bpy.data.objects.remove(b)
            mt, _, bs = nodes(name); bs.inputs['Base Color'].default_value = (*colour, 1); o = like(m, name, full, faces, mt); o.shape_key_add(name='Basis'); shut = low + Vector((0, .016, -.004))
            for i, d in enumerate(o.data.shape_keys.key_blocks[0].data): d.co = shut
            k = o.shape_key_add(name='gape', from_mix=False)
            for i, q in enumerate(full): k.data[i].co = q
            k.value = 0; keys.setdefault('gape', []).append(k)
    return keys

def flames(at, width, tall, count=7):
    """Fire painted on thin sheets: a rising noise bends each tongue, pale at the heart and red at the edge. Returns the function that moves it."""
    m = bpy.data.materials.new('fire'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); N, L = t.nodes.new, t.links.new
    def op(kind, *v):
        n = N('ShaderNodeMath'); n.operation = kind
        for i, x in enumerate(v): (setattr(n.inputs[i], 'default_value', x) if isinstance(x, (int, float)) else L(x, n.inputs[i]))
        return n.outputs[0]
    c = N('ShaderNodeTexCoord'); s = N('ShaderNodeSeparateXYZ'); L(c.outputs['Object'], s.inputs[0]); x, z = s.outputs[0], s.outputs[2]; info = N('ShaderNodeObjectInfo'); clock = N('ShaderNodeValue'); clock.name = 'clock'
    def turbulence(fx, fz, speed, detail):
        v = N('ShaderNodeCombineXYZ'); L(op('MULTIPLY', x, fx), v.inputs[0]); L(op('SUBTRACT', op('MULTIPLY', z, fz), op('MULTIPLY', clock.outputs[0], speed)), v.inputs[2]); L(op('MULTIPLY', info.outputs['Random'], 50), v.inputs[1])
        n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1; n.inputs['Detail'].default_value = detail; L(v.outputs[0], n.inputs['Vector']); return op('SUBTRACT', n.outputs[0], .5)
    bend = op('MULTIPLY', op('MULTIPLY', turbulence(1.1, 1.7, 1.5, 1), z), 2.3); lick = op('MULTIPLY', turbulence(3.2, 2.6, 2.7, 3), op('ADD', .25, op('MULTIPLY', z, .9)))
    body = op('MULTIPLY', .62, op('POWER', op('MAXIMUM', op('SUBTRACT', 1, z), 0), .75)); foot = op('MINIMUM', 1, op('ADD', .45, op('MULTIPLY', z, 3)))
    d = op('ADD', op('SUBTRACT', op('MULTIPLY', body, foot), op('ABSOLUTE', op('ADD', x, bend))), lick)
    ramp = N('ShaderNodeValToRGB'); e = ramp.color_ramp.elements; e[0].position, e[0].color = 0, (.85, .10, .004, 1); e[1].position, e[1].color = 1, (1, .80, .34, 1); q = e.new(.30); q.color = (1, .17, .008, 1); q = e.new(.62); q.color = (1, .44, .05, 1)
    L(op('MULTIPLY', d, op('SUBTRACT', 2.1, z)), ramp.inputs[0]); em = N('ShaderNodeEmission'); L(ramp.outputs[0], em.inputs[0]); L(op('ADD', .7, op('MULTIPLY', op('MAXIMUM', d, 0), 6)), em.inputs[1])
    clear = N('ShaderNodeBsdfTransparent'); mix = N('ShaderNodeMixShader'); L(op('MINIMUM', 1, op('MAXIMUM', 0, op('MULTIPLY', op('SUBTRACT', d, .02), 6))), mix.inputs[0]); L(clear.outputs[0], mix.inputs[1]); L(em.outputs[0], mix.inputs[2]); o_ = N('ShaderNodeOutputMaterial'); L(mix.outputs[0], o_.inputs[0])
    for i in range(count):
        me = bpy.data.meshes.new('flame'); me.from_pydata([(-1, 0, 0), (1, 0, 0), (1, 0, 1.15), (-1, 0, 1.15)], [], [(0, 1, 2, 3)]); me.materials.append(m); o = bpy.data.objects.new('flame', me); bpy.context.collection.objects.link(o); u = i/(count-1)*2 - 1 if count > 1 else 0
        o.location = (at[0] + u*width*.5, at[1] + .035*(i % 3), at[2]); k = 1 - .45*abs(u); o.scale = (width*.36, 1, tall*k*(1 if i % 2 else .78)); o.visible_shadow = False; o.visible_diffuse = False
    return lambda time_: setattr(clock.outputs[0], 'default_value', time_)

def light(kind, name, at, energy, color=(1, 1, 1), size=1, aim=None):
    d = bpy.data.lights.new(name, kind); d.energy, d.color = energy, color
    if kind == 'AREA': d.size = size
    elif kind == 'SUN': d.angle = size
    else: d.shadow_soft_size = size
    o = bpy.data.objects.new(name, d); o.location = at; bpy.context.collection.objects.link(o)
    if aim is not None: o.rotation_euler = (Vector(aim) - Vector(at)).to_track_quat('-Z', 'Y').to_euler()
    return o

def camera(lens=50):
    o = bpy.data.objects.new('camera', bpy.data.cameras.new('camera')); o.data.lens = lens; bpy.context.collection.objects.link(o); bpy.context.scene.camera = o; return o
def aim(cam, at, target): cam.location = at; cam.rotation_euler = (Vector(target) - Vector(at)).to_track_quat('-Z', 'Y').to_euler()

def world(color, strength=1):
    w = bpy.data.worlds.new('sky'); bpy.context.scene.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (*color, 1); b.inputs[1].default_value = strength; return w

def shot(path):
    t = time.time(); bpy.context.scene.render.filepath = path; bpy.ops.render.render(write_still=True); print('SHOT %s %.1fs' % (os.path.basename(path), time.time() - t), flush=True)
