"""Films the plates of shots.json (places and running animals for anime.js) with the same animals and pieces that the game uses.
blender -b <kit film.blend> -P film.py -- <characters folder> <frames folder> <plate id> [first frame] [step] [strands]
An existing frame is never rendered twice, so an interrupted film continues where it stopped."""
import sys, os; here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here)
from lib import *; import math, random
from mathutils import Quaternion, Matrix, noise
cast_dir, out, sid, first, step, strands = (sys.argv[sys.argv.index('--')+1:] + ['0', '1', '90000'][len(sys.argv[sys.argv.index('--')+1:])-3:])[:6]; first, step, strands = int(first), int(step), int(strands)
film = json.load(open(os.path.join(here, 'shots.json'), encoding='utf8')); S = next(s for s in film['plates'] if s['id'] == sid); FPS = film['fps']; os.makedirs(out, exist_ok=True)
smooth = lambda t: t*t*(3-2*t)
quick = float(os.environ.get('QUICK', 0)); sc = renderer(*(round(v*(quick or 1)) for v in film['size']), 20 if quick else 32); sc.render.fps = FPS; sc.cycles.max_bounces = 4; sc.cycles.adaptive_threshold = .05
try: sc.cycles.denoiser = 'OPTIX'
except TypeError: pass
if hasattr(sc.cycles, 'denoising_use_gpu'): sc.cycles.denoising_use_gpu = True
sc.view_settings.look = 'None'; sc.view_settings.view_transform = 'Khronos PBR Neutral'; sc.view_settings.exposure = S.get('exposure', .6 if S['scene'] == 'garden' else .15)      # keeps orange orange
kit = {o.name: o for o in bpy.data.objects if o.type == 'MESH'}
for o in kit.values(): o.hide_render = True

class Actor:
    """An animal moved by a list of places and a list of clips. Steps follow the distance, so the paws never slide."""
    def __init__(self, who, scale, thick, count):
        had = set(bpy.data.objects); gear = [o for o in had if o.name == 'gear_-1']
        with bpy.data.libraries.load(os.path.join(cast_dir, who + '.blend')) as (a, b): b.objects = a.objects
        self.parts = [o for o in bpy.data.objects if o not in had]; self.who = who
        for o in self.parts: bpy.context.collection.objects.link(o)
        self.rig = next(o for o in self.parts if o.type == 'ARMATURE'); self.rig.animation_data_clear(); self.rig.scale = (scale,)*3
        for o in self.parts:
            if o.name.startswith(('gear_', 'prop_')): o.hide_render = o.name != 'gear_-1'
        for g in gear: g.hide_render = True      # the other animal's collar must not flatten this coat
        if who != 'mouse': eyes(who)
        had = set(bpy.data.objects); self.keys = face(self.parts) if who != 'mouse' else {}; self.lashes = [o for o in bpy.data.objects if o not in had and o.name.startswith('lash')]
        self.furs = grow(who, [o for o in self.parts if o.type == 'MESH' and 'Coat' in o.data.attributes], count, thick)
        for g in gear: g.hide_render = False
        self.clips = {}; names = [n for n in json.load(open(os.path.join(cast_dir, 'clips.json')))[who]]; self.speed = json.load(open(os.path.join(cast_dir, 'clips.json')))[who]
        with bpy.data.libraries.load(os.path.join(cast_dir, who + '.blend')) as (a, b): b.actions = list(a.actions)
        for a in b.actions:
            name = a.name.split('.')[0]; curves = {}
            for c in a.layers[0].strips[0].channelbags[0].fcurves:
                bone, kind = c.data_path.split('"')[1], c.data_path.rsplit('.', 1)[1]; curves.setdefault((bone, kind), {})[c.array_index] = c
            self.clips[name] = (a.frame_range[1], curves)
        self.scale = scale
    def sample(self, clip, seconds, once):
        end, curves = self.clips[clip]; f = seconds*FPS; f = min(f, end) if once else f % end; pose = {}
        for (bone, kind), c in curves.items(): pose.setdefault(bone, {})[kind] = [c[i].evaluate(f) if i in c else 0 for i in range(4 if kind == 'rotation_quaternion' else 3)]
        return pose
    def place(self, t):
        k = self.act['at']
        for a, b in zip(k, k[1:]):
            if a[0] <= t <= b[0]: u = (t - a[0])/(b[0] - a[0]); return a[1] + (b[1]-a[1])*u, a[2] + (b[2]-a[2])*u
        return (k[0] if t < k[0][0] else k[-1])[1:3]
    def level(self, name, t, rest=0):
        """A value of the shot at a moment: [[second, value], ...]"""
        k = self.act.get(name)
        if k is None: return rest
        if not isinstance(k, list): return k
        a, b = next(((a, b) for a, b in zip(k, k[1:]) if a[0] <= t <= b[0]), ((k[0],)*2 if t < k[0][0] else (k[-1],)*2)); return a[1] + (b[1]-a[1])*smooth((t-a[0])/(b[0]-a[0])) if b[0] > a[0] else a[1]
    def gaze(self, t):
        """Turns the neck, the head and then the eyes towards what the animal is thinking about."""
        plan = self.act.get('look')
        if not plan: return
        def spot(w): return cast[w].rig.matrix_world @ cast[w].rig.pose.bones['head'].head if isinstance(w, str) and w in cast else cam.location if w == 'camera' else Vector(w) if w else None
        i = max((k for k, p in enumerate(plan) if p[0] <= t), default=None)
        if i is None: return
        now, was = spot(plan[i][1]), spot(plan[i-1][1]) if i else None; bones = self.rig.pose.bones
        for lead, names in ((0, (('neck', .30, .5), ('head', .75, .75))), (.12, (('eyeL', .8, .30), ('eyeR', .8, .30)))):
            u = smooth(min(1, (t - plan[i][0] + lead)/.42)) if i or plan[i][0] > 0 else 1
            goal = now if was is None or now is None else was.lerp(now, u); k = u if was is None else 1 - u if now is None else 1; goal = goal if goal is not None else was
            if goal is None: continue
            for name, share, most in names:
                b = bones.get(name)
                if b is None: continue
                M = self.rig.matrix_world @ b.matrix; front = (M.to_3x3() @ (b.bone.matrix_local.to_3x3().inverted() @ Vector((0, -1, 0)))).normalized(); q = front.rotation_difference((goal - M.translation).normalized()); q = Quaternion(q.axis, max(-most, min(most, q.angle*share))*k)
                b.matrix = self.rig.matrix_world.inverted() @ (Matrix.Translation(M.translation) @ q.to_matrix().to_4x4() @ Matrix.Translation(-M.translation) @ M); bpy.context.view_layer.update()
    def mood(self, t):
        """Blinks, pupils and mouth."""
        for name, rest in (('wide', .55), ('smile', .35), ('gape', 0)):
            for k in self.keys.get(name, []): k.value = max(0, min(1.2, self.level(name, t, rest)))
        closed = self.sample('sleep', 0, False) if 'sleep' in self.clips and self.lashes else None; asleep = next(c[1] for c in reversed(self.act['clips']) if c[0] <= t + 1e-6) == 'sleep'
        for S_ in 'LR' if closed else '':      # each eye may open on its own
            told = self.level('lids' + S_, t, self.level('lids', t, -1)); shut = told if told >= 0 else 1 if asleep else max([0] + [max(0, 1 - abs(t - at)/.11)**.6 for at in self.act.get('blink', [1.7, 4.4])])
            b = self.rig.pose.bones['lid' + S_]; b.rotation_quaternion = (Quaternion() if told >= 0 or asleep else b.rotation_quaternion).slerp(Quaternion(closed['lid' + S_]['rotation_quaternion']), shut)
            for o in self.lashes:
                if o.vertex_groups[0].name == 'lid' + S_: o.hide_render = shut < .8
        for S_, sign in (('L', 1), ('R', -1)):
            if 'ears' in self.act and 'ear' + S_ in self.rig.pose.bones: b = self.rig.pose.bones['ear' + S_]; b.rotation_quaternion = b.rotation_quaternion @ Quaternion((1, 0, 0), self.level('ears', t) + (.35*max(0, 1 - abs(t - self.act.get('twitch', -9))/.09) if S_ == 'L' else 0))
    def distance(self, a, b): n = max(1, int((b - a)*48)); q = [self.place(a + (b-a)*i/n) for i in range(n+1)]; return sum(math.dist(x, y) for x, y in zip(q, q[1:]))
    def heading(self, t):
        a, b = self.place(t - .10), self.place(t + .10); d = math.dist(a, b)
        return math.atan2(b[0]-a[0], -(b[1]-a[1])) if d > .012 else None
    def at(self, t):
        cl = self.act['clips']; i = max(k for k, c in enumerate(cl) if c[0] <= t + 1e-6)
        def pose(k, t):
            start, name = cl[k][0], cl[k][1]; once = name in ('wake', 'startle', 'pounce', 'jump', 'crouch', 'land')
            return self.sample(name, self.distance(start, t)/(self.speed[name]*self.scale) if self.speed.get(name) else t - start, once)
        p = pose(i, t)
        if i and t - cl[i][0] < .28:
            u = smooth((t - cl[i][0])/.28); q = pose(i-1, t)
            for b in p:
                p[b]['location'] = [x + (y-x)*u for x, y in zip(q[b]['location'], p[b]['location'])]; p[b]['rotation_quaternion'] = Quaternion(q[b]['rotation_quaternion']).slerp(Quaternion(p[b]['rotation_quaternion']), u)
        for b, v in p.items(): P = self.rig.pose.bones[b]; P.location = v['location']; P.rotation_quaternion = v['rotation_quaternion']
        x, y = self.place(t); self.rig.location = (x, y, self.act.get('lift', 0)); h = self.heading(t)
        if h is None:      # standing: keep the last direction, then turn to the one asked for
            back = [q for q in (t - .08*j for j in range(1, 80)) if q >= 0 and self.heading(q) is not None]; last = self.heading(back[0]) if back else None; want = self.act.get('turn', last or 0)
            if isinstance(want, list): p, q = next(((p, q) for p, q in zip(want, want[1:]) if t <= q[0]), (want[-1],)*2); want = p[1] + (q[1]-p[1])*smooth(max(0, min(1, (t - p[0])/max(.01, q[0] - p[0]))))
            h = want if last is None else last + math.remainder(want - last, 2*math.pi)*smooth(min(1, (t - back[0])/.5))
        self.rig.rotation_euler = (0, 0, h)
        self.mood(t); bpy.context.view_layer.update()
    def finish(self, t):
        self.gaze(t); [f.update() for f in self.furs]

def put(name, x, y, z=0, turn=0, s=1): o = bpy.data.objects.new(name, kit[name].data); o.location = (x, y, z); o.rotation_euler[2] = turn; o.scale = (s,)*3; bpy.context.collection.objects.link(o); return o
m_, _, b_ = nodes('bulb'); b_.inputs['Emission Color'].default_value = (1, .60, .22, 1); b_.inputs['Emission Strength'].default_value = 9; bpy.ops.mesh.primitive_uv_sphere_add(segments=10, ring_count=8, radius=.026); kit['_bulb'] = bpy.context.object; kit['_bulb'].data.materials.append(m_); kit['_bulb'].hide_render = True
moving = []
def garden():
    r = random.Random(7); C = 1.6; rows = film['garden']
    for y, row in enumerate(rows):
        for x, c in enumerate(row):
            p = (x*C, -y*C)
            if c == '#': put(r.choice(['hedgeA', 'hedgeA', 'hedgeB']), *p, 0, r.randrange(4)*math.pi/2)
            else: put(r.choice(['pathA', 'pathB']), *p, 0, r.randrange(4)*math.pi/2)
            if c == 'f': put('food', *p)
            if c == 'W': put('water', *p)
    put('arch', 3.2, .55); put('cottage', 4.2, 2.95); put('burrow', 7*C, -7.1*C, 0, math.pi); put('yarn', 5.75, -5.15, 0, 1, .8)
    for x, y, a in ((1.92, .95, 0), (5.35, -1.02, 2.2), (8.55, -2.6, 3.0), (3.75, -4.2, -.6), (2.62, -7.35, .4), (10.3, -8.6, 2.4), (8.05, .9, .4)):
        put('lantern', x, y, 0, a, .82); light('POINT', 'lamp', (x + math.cos(a)*.27, y + math.sin(a)*.27, 1.12), 42, (1, .55, .20), .07)
    inside = lambda x, y: -.9 < x < 13.7 and -10.4 < y < .9 or 1.4 < x < 7 and .9 <= y < 5.4
    n = 0
    while n < 5200:
        x, y = r.uniform(-9, 22), r.uniform(-19, 12)
        if inside(x, y): continue
        n += 1; k = r.random(); put('daisy' if k > .985 else 'bell' if k > .965 else r.choice(['grassA', 'grassB']), x, y, -.02, r.uniform(0, 6.3), r.uniform(.7, 1.5))
    for x, y in ((.35, 1.1), (1.0, 1.0), (6.4, 1.0), (7.1, 1.1), (7.6, .95), (4.75, -7.1), (2.1, 1.35)): put(r.choice(['daisy', 'bell', 'mushroom']), x, y, 0, r.uniform(0, 6), 1.15)
    for x, y, s in ((-6.5, 1.2, 1.25), (-5.4, -2, 1.1), (10.6, 4.6, 1.35), (14.8, 1.2, 1.15), (16.4, -4.6, 1.3), (-3.5, 13.5, 1.5), (6.5, 9.6, 1.6), (13.2, 9, 1.5), (-13, 6, 1.4), (-5, -9, 1.3), (17.5, -11, 1.4)): put('tree', x, y, -.05, r.uniform(0, 6), s)
    me = bpy.data.meshes.new('lawn'); me.from_pydata([(-60, -60, -.06), (60, -60, -.06), (60, 60, -.06), (-60, 60, -.06)], [], [(0, 1, 2, 3)]); g = bpy.data.objects.new('lawn', me); bpy.context.collection.objects.link(g); m, t, b = nodes('lawn'); q = t.nodes.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = 140; q.inputs['Detail'].default_value = 4; mp = t.nodes.new('ShaderNodeValToRGB'); mp.color_ramp.elements[0].color = (*srgb('#1d3a24'), 1); mp.color_ramp.elements[1].color = (*srgb('#46713c'), 1); t.links.new(q.outputs[0], mp.inputs[0]); t.links.new(mp.outputs[0], b.inputs['Base Color']); me.materials.append(m); b.inputs['Specular IOR Level'].default_value = 0; b.inputs['Roughness'].default_value = 1; far, _, fb = nodes('faraway'); fb.inputs['Base Color'].default_value = (.018, .045, .048, 1); fb.inputs['Specular IOR Level'].default_value = 0; fb.inputs['Roughness'].default_value = 1
    for i in range(26):      # far hills and woods close the horizon
        a = i/26*6.283; d = r.uniform(34, 46); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=1, location=(5 + math.cos(a)*d, -4 + math.sin(a)*d, -1)); o = bpy.context.object; o.scale = (r.uniform(8, 13), r.uniform(8, 13), r.uniform(4, 7.5)); bpy.ops.object.shade_smooth()
        for v in o.data.vertices: v.co *= 1 + .10*noise.noise(v.co*4) + .05*noise.noise(v.co*13)
        o.data.materials.append(far)
    for x, y, a, b in ((-.8, -.72, 2.3, -.72), (4.1, -.72, 5.6, -.72), (2.4, -2.45, 7.2, -2.45), (.9, 1.5, 2.6, 1.12), (3.85, 1.12, 6.9, 1.2)):      # strings of small lights
        n = max(4, int(math.dist((x, y), (a, b))/.24))
        for k in range(n+1): u = k/n; q = put('_bulb', x + (a-x)*u, y + (b-y)*u + r.uniform(-.05, .05), 1.26 + .07*math.sin(u*n*1.05) + r.uniform(-.02, .02)); q.visible_diffuse = q.visible_shadow = False
    bpy.ops.mesh.primitive_cube_add(size=1, location=(5, -4, 2.6)); fog = bpy.context.object; fog.scale = (46, 46, 5.4); m = bpy.data.materials.new('mist'); m.use_nodes = True; q = m.node_tree; q.nodes.clear(); v = q.nodes.new('ShaderNodeVolumeScatter'); v.inputs['Density'].default_value = S.get('mist', .016); v.inputs['Color'].default_value = (.62, .76, 1, 1); v.inputs['Anisotropy'].default_value = .45; q.links.new(v.outputs[0], q.nodes.new('ShaderNodeOutputMaterial').inputs['Volume']); fog.data.materials.append(m)
    w = world((.012, .028, .075), 1); t = w.node_tree; tc = t.nodes.new('ShaderNodeTexCoord'); v = t.nodes.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 130; rp = t.nodes.new('ShaderNodeMapRange'); rp.inputs['From Min'].default_value = .055; rp.inputs['From Max'].default_value = .02; rp.inputs['To Max'].default_value = 1.6; sep = t.nodes.new('ShaderNodeSeparateXYZ'); ramp = t.nodes.new('ShaderNodeValToRGB'); e = ramp.color_ramp.elements; e[0].position, e[0].color = 0, (.13, .15, .42, 1); e[1].position, e[1].color = .5, (.012, .022, .11, 1); add = t.nodes.new('ShaderNodeMix'); add.data_type = 'RGBA'; add.blend_type = 'ADD'; add.inputs[0].default_value = 1; L = t.links.new
    L(tc.outputs['Generated'], v.inputs['Vector']); L(v.outputs['Distance'], rp.inputs[0]); L(tc.outputs['Generated'], sep.inputs[0]); L(sep.outputs[2], ramp.inputs[0]); L(ramp.outputs[0], add.inputs[6]); L(rp.outputs[0], add.inputs[7]); L(add.outputs[2], t.nodes['Background'].inputs[0])
    light('SUN', 'moon', (0, 0, 20), 3.0, (.50, .66, 1), .03, (5, -9, 0)); bpy.data.objects['moon'].rotation_euler = (math.radians(48), 0, math.radians(-140))
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=3.4, location=(-31, 47, 17.5)); d = bpy.context.object; bpy.ops.object.shade_smooth(); m, t, b = nodes('moonface'); b.inputs['Base Color'].default_value = (0, 0, 0, 1); b.inputs['Emission Strength'].default_value = 3.2; q = t.nodes.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = 1.6; mp = t.nodes.new('ShaderNodeValToRGB'); mp.color_ramp.elements[0].position = .35; mp.color_ramp.elements[0].color = (.62, .70, .82, 1); mp.color_ramp.elements[1].position = .6; mp.color_ramp.elements[1].color = (1, .98, .90, 1); t.links.new(q.outputs[0], mp.inputs[0]); t.links.new(mp.outputs[0], b.inputs['Emission Color']); d.data.materials.append(m); d.visible_diffuse = d.visible_glossy = False
    light('AREA', 'window', (5.45, .9, 1.5), 45, (1, .60, .25), 1.0, (5.6, -3, 0)); light('AREA', 'door', (3.2, 1.05, .6), 26, (1, .58, .24), .6, (3.2, -3, 0))
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=.022); f = bpy.context.object; m, t, b = nodes('firefly'); b.inputs['Emission Color'].default_value = (.95, 1, .35, 1); b.inputs['Emission Strength'].default_value = 26; f.data.materials.append(m); f.hide_render = True
    for i in range(46):
        o = bpy.data.objects.new('fly', f.data); bpy.context.collection.objects.link(o); c = Vector((r.uniform(-1, 14), r.uniform(-11, 1.5), r.uniform(.5, 2.2))); ph = r.uniform(0, 9)
        moving.append(lambda t, o=o, c=c, ph=ph: (setattr(o, 'location', c + noise.noise_vector(Vector((ph, t*.22, ph*2)))*1.3), setattr(o, 'scale', (max(.05, .5 + .7*math.sin(t*1.7 + ph)),)*3)))
def house():
    kit['room'].hide_render = False; S.get('bowl', True) and put('food', .52, -.35, 0, .4); put('yarn', 2.2, -1.0, 0, 2.2, .8)
    world((.05, .10, .26), .55); light('AREA', 'moon', (2.6, 5.8, 4.2), 420, (.50, .68, 1), 1.5, (.9, 0, 0)); light('POINT', 'lamp', (2.9, 1.9, 3.3), 42, (1, .70, .40), .35); light('AREA', 'fill', (.6, -5.4, 4), 42, (1, .78, .58), 4, (-.5, 0, .5)); light('AREA', 'dusk', (-4.4, -1.15, .7), 26, (.45, .62, 1), .7, (-1, -1.1, 0))
    fire = light('POINT', 'fire', (-1.35, 1.95, .55), 150, (1, .42, .13), .22); moving.append(flames((-1.35, 2.30, .20), .95, .78))
    for x, z in ((-2.25, 2.30), (-2.02, 2.40), (-.52, 2.26)): moving.append(flames((x, 2.47, z), .07, .13, 1)); light('POINT', 'candle', (x, 2.36, z + .10), 3.2, (1, .55, .2), .03)
    m, t, b = nodes('spark'); b.inputs['Emission Color'].default_value = (1, .38, .06, 1); b.inputs['Emission Strength'].default_value = 14; bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=.006); f = bpy.context.object; f.data.materials.append(m); f.hide_render = True
    for i in range(14):
        o = bpy.data.objects.new('spark', f.data); bpy.context.collection.objects.link(o); o.visible_diffuse = False
        def rise(t, o=o, i=i): u = (t*.55 + i*.618) % 1; o.location = (-1.35 + .55*math.sin(i*4.1) + .10*math.sin(t*3 + i), 2.22 + .1*math.cos(i), .35 + u*1.05); o.scale = (1.2*(1 - u),)*3
        moving.append(rise)
    moving.append(lambda t: setattr(fire.data, 'energy', 150*(1 + .22*noise.noise(Vector((t*4, 0, 0))) + .10*noise.noise(Vector((t*11, 3, 0))))))
def blank(): world((.05, .07, .16), .5); sc.render.film_transparent = True; sc.render.image_settings.color_mode = 'RGBA'      # one animal alone, to be placed in a drawn scene
{'garden': garden, 'room': house, 'blank': blank}[S['scene']]()
for x, y, z, power, colour, size, tx, ty, tz in S.get('lights', []): light('AREA', 'extra', (x, y, z), power, colour, size, (tx, ty, tz))
cast = {}
for who, scale, thick, count in (('mango', 1, .0021, strands), ('mouse', 1.15, .0010, strands*2//3)):
    if who in S: cast[who] = Actor(who, scale, thick, count); cast[who].act = S[who]
painted = None
if 'painted' in S:      # Mango as his own portrait. The set is rendered first, with his shadow, and the painting is laid over it.
    import relief; P = S['painted']; art = lambda n: os.path.join(here, '..', '..', 'hosted', 'public', n); painted = relief.Relief(art('pet-mango.webp'), art('pet-mango-sad.webp'), P.get('height', 1)); painted.stand(P['at'], P['eye']); side = painted.o.matrix_world.to_3x3() @ Vector((1, 0, 0)); h = P.get('height', 1)
    for u, up, r in ((-.24, .20, (.27, .25, .20)), (.12, .22, (.24, .22, .22)), (.10, .62, (.19, .17, .19)), (.30, .06, (.20, .22, .06)), (-.25, .10, (.25, .24, .10))):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=h, location=Vector(P['at']) + side*u*h + Vector((0, .04, up*h))); o = bpy.context.object; o.scale = r; o.rotation_euler[2] = math.atan2(side.y, side.x); o.visible_camera = False; m, t, b = nodes('hidden'); b.inputs['Base Color'].default_value = (.8, .36, .14, 1); o.data.materials.append(m)
    m = bpy.data.materials.new('contact'); m.use_nodes = True; q = m.node_tree; q.nodes.clear(); N = q.nodes.new; tc, gr, rp, cl, dk, mx, en = [N('ShaderNode' + n) for n in ('TexCoord', 'TexGradient', 'MapRange', 'BsdfTransparent', 'BsdfDiffuse', 'MixShader', 'OutputMaterial')]
    gr.gradient_type = 'SPHERICAL'; dk.inputs[0].default_value = (.012, .006, .010, 1); rp.interpolation_type = 'SMOOTHSTEP'; rp.inputs['From Max'].default_value = .85; rp.inputs['To Max'].default_value = .74
    for a, b in ((tc.outputs['Object'], gr.inputs[0]), (gr.outputs[1], rp.inputs[0]), (rp.outputs[0], mx.inputs[0]), (cl.outputs[0], mx.inputs[1]), (dk.outputs[0], mx.inputs[2]), (mx.outputs[0], en.inputs[0])): q.links.new(a, b)
    bpy.ops.mesh.primitive_plane_add(size=2, location=Vector(P['at']) + Vector((0, .02, .012))); o = bpy.context.object; o.scale = (.70*h, .30*h, 1); o.rotation_euler[2] = math.atan2(side.y, side.x); o.data.materials.append(m)      # where he touches the ground
    def keyed(t):
        v = {'breath': math.sin(t*P.get('pace', 2.1)), 'wind': 1.3, 'sway': 4}
        for n, k in P['keys'].items():
            a, b = next(((a, b) for a, b in zip(k, k[1:]) if a[0] <= t <= b[0]), (k[-1] if t > k[-1][0] else k[0],)*2); v[n] = a[1] + (b[1]-a[1])*(smooth((t-a[0])/(b[0]-a[0])) if b[0] > a[0] else 0)
        for c in P.get('blink', []): v['shut'] = max(v.get('shut', 0), 1 - abs(t-c)/.11)
        for c, e in P.get('flick', []):
            if 0 <= t-c < .4: v[e] = v.get(e, 0) + math.sin((t-c)/.4*math.pi*3)*(1-(t-c)/.4)*.8
        v['tail'] = v.get('tail', 0) + 9*math.sin(t*.9) + 5*math.sin(t*2.1); return v
crumb = None
if S.get('mouse', {}).get('holds'):      # a crumb between his paws, until he lets go
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=.034); crumb = bpy.context.object; bpy.ops.object.shade_smooth(); m, t, b = nodes('crumb'); b.inputs['Base Color'].default_value = (.80, .42, .12, 1); crumb.data.materials.append(m)
    for v in crumb.data.vertices: v.co *= 1 + .35*noise.noise(v.co*60)
    def carry(t):
        a, b = S['mouse']['holds']; c = cast['mouse'].rig; paws = lambda: sum((c.matrix_world @ c.pose.bones['paw' + s].tail for s in 'LR'), Vector())/2
        crumb.hide_render = t < a
        if t > b and not hasattr(carry, 'last'): cast['mouse'].at(b); bpy.context.view_layer.update(); carry.last = paws(); cast['mouse'].at(t); cast['mouse'].finish(t)      # when a film continues after the fall
        if t <= b: crumb.location = paws() + Vector((0, 0, .012)); carry.last = crumb.location.copy()
        else: d = t - b; crumb.location = carry.last + Vector((.10*d, -.12*d, 0)); crumb.location.z = max(.03, carry.last.z - 4*d*d)
cam = camera(35); cam.data.dof.use_dof = True; cam.data.dof.aperture_fstop = S.get('fstop', 2.2 if S['scene'] == 'room' else 3.2)
if painted: page = relief.stage(painted, cam, (sc.render.resolution_x, sc.render.resolution_y))
frames = round(S['seconds']*FPS)
for f in range(first, frames, step):
    path = os.path.join(out, '%s_%04d.png' % (sid, f))
    if os.path.exists(path) and os.path.getsize(path) > 1000: continue
    t = f/FPS; [m(t) for m in moving]; [a.at(t) for a in cast.values()]
    k = S['camera']; a, b = next(((a, b) for a, b in zip(k, k[1:]) if a[0] <= t <= b[0]), (k[-1], k[-1])); u = smooth((t - a[0])/(b[0] - a[0])) if b[0] > a[0] else 0
    at = Vector(a[1]).lerp(Vector(b[1]), u); to = Vector(a[2]).lerp(Vector(b[2]), u); aim(cam, at, to); cam.data.lens = a[3] + (b[3]-a[3])*u; bpy.context.view_layer.update(); [q.finish(t) for q in cast.values()]; crumb and carry(t)
    look = S.get('focus', 'target'); spot = to if look == 'target' else cast[look].rig.matrix_world @ cast[look].rig.pose.bones['head'].head; cam.data.dof.focus_distance = (spot - at).length
    if quick: print('HEADS', {n: tuple(round(v, 2) for v in a.rig.matrix_world @ a.rig.pose.bones['head'].tail) for n, a in cast.items()})
    if painted: cam.data.dof.focus_distance = (painted.o.matrix_world.translation - at).length
    shot(path)
    if painted: cam.data.dof.use_dof = False; painted.pose(keyed(t), t); relief.snap(page, path[:-4] + '.cat.png'); cam.data.dof.use_dof = True; relief.over(path, path[:-4] + '.cat.png', path); os.remove(path[:-4] + '.cat.png')
