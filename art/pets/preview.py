"""Fast stills for judging anatomy and poses. Uses Mango's palette."""
import bpy, math, os
from mathutils import Vector

def coat_material(m, base, patch):
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Coat'
    s = nt.nodes.new('ShaderNodeSeparateColor'); mix = nt.nodes.new('ShaderNodeMixRGB')
    nt.links.new(a.outputs[0], s.inputs[0]); nt.links.new(s.outputs[0], mix.inputs[0])
    mix.inputs[1].default_value = (*base, 1); mix.inputs[2].default_value = (*patch, 1)
    nt.links.new(mix.outputs[0], b.inputs['Base Color'])

def sheet(rig, folder, name, clips):
    os.makedirs(folder, exist_ok=True)
    coat_material(bpy.data.materials['fur'], (.90, .84, .76), (.85, .30, .06))
    sc = bpy.context.scene
    sc.render.engine = 'BLENDER_WORKBENCH' if os.environ.get('FAST') else 'BLENDER_EEVEE'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (.55, .62, .75, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .7
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 3; sun.rotation_euler = (.75, .35, .5)
    bpy.context.collection.objects.link(sun)
    me = bpy.data.meshes.new('floor'); me.from_pydata([(-9,-9,0),(9,-9,0),(9,9,0),(-9,9,0)], [], [(0,1,2,3)])
    fl = bpy.data.objects.new('floor', me); bpy.context.collection.objects.link(fl)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); bpy.context.collection.objects.link(cam); sc.camera = cam
    cam.data.type = 'ORTHO'
    def shoot(file, direction, target=(0, .05, .66), scale=2.0, size=420):
        d = Vector(direction).normalized()
        cam.location = Vector(target) + d * 6; cam.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); cam.data.ortho_scale = scale
        sc.render.resolution_x = sc.render.resolution_y = size; sc.eevee.taa_render_samples = 8
        sc.render.filepath = os.path.join(folder, file); bpy.ops.render.render(write_still=True)
    def pose(clip, t):
        fn = next(c for c in clips if c[0] == clip)[2]
        for p in rig.o.pose.bones: p.location = (0,0,0); p.rotation_quaternion = (1,0,0,0)
        fn(t); bpy.context.view_layer.update()
    def wear(*ids):
        for o in bpy.data.objects:
            if o.name.startswith('gear_'): o.hide_render = int(o.name[5:]) not in ids
    wear()
    pose('idle', 0)
    shoot('a_side.png', (1, 0, .08)); shoot('a_front.png', (.25, -1, .12)); shoot('a_three.png', (.8, -.7, .3))
    shoot('a_face.png', (.35, -1, .05), (0, -.62, 1.02), .85)
    for c, t in (('walk', .1), ('walk', .6), ('run', .2), ('run', .7), ('crouch', .45), ('jump', .1), ('jump', .85), ('sit', 0), ('groom', .5), ('sleep', .2), ('type', .3), ('beg', .5), ('turn', .2), ('sad', .2), ('play', .5), ('scratch', .1), ('win', .25), ('bat', .1), ('stretch', .5)):
        pose(c, t); shoot(f'p_{c}_{int(t*100)}.png', (.95, -.45, .15), size=300)
    pose('idle', 0)
    for k, ids in enumerate(((3, 6), (4, 7), (5, 8), (9, 14), (12, 15), (16,), (17,), (18,), (19, 10))):
        wear(*ids); shoot(f'g_{k}.png', (.7, -.8, .3), (0, -.42, .62), 1.45, 300)
    pose('sit', 0); wear(9, 3); shoot('g_9.png', (.7, -.8, .2), (0, -.2, .6), 1.6, 300)
    pose('walk', .1); wear(12); shoot('g_a.png', (1, -.2, .3), (0, 0, .6), 1.8, 300)
    pose('sleep', .1); wear(6); shoot('g_b.png', (.95, -.45, .35), (0, 0, .3), 1.6, 300)
