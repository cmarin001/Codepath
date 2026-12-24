"""Renders how an animal moves (walk, run, crouch, jump, fall, land) with its full coat, seen three-quarter and facing right, painted.
blender -b <character.blend> -P strides.py -- <who> <folder> [pixels] [strands] [only: walk_03,run_01]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
who, folder, size, strands, only = (sys.argv[sys.argv.index('--')+1:] + ['', '', '600', '130000', ''][len(sys.argv[sys.argv.index('--')+1:]):])[:5]
os.makedirs(folder, exist_ok=True)
plan = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'strides.json'))); MOVES, LOOK = plan['moves'], plan['look'][who]
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
for o in bpy.data.objects:
    if o.name.startswith(('gear_', 'prop_')): o.hide_render = o.name != 'gear_-1'
def paint(who):
    """Strands that keep their hue in the shade, as paint does. Real hair turns orange into olive there. The sheen catches the window behind."""
    m = bpy.data.materials.new('paint_' + who); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); N, L = t.nodes.new, t.links.new
    def mix(k, a, b): n = N('ShaderNodeMixShader'); n.inputs[0].default_value = k; L(a, n.inputs[1]); L(b, n.inputs[2]); return n.outputs[0]
    a = N('ShaderNodeAttribute'); a.attribute_name = 'tint'; d = N('ShaderNodeBsdfDiffuse'); s = N('ShaderNodeBsdfTranslucent'); e = N('ShaderNodeEmission'); g = N('ShaderNodeBsdfHair'); g.component = 'Transmission'
    for n in (d, s, e): L(a.outputs['Color'], n.inputs[0])
    g.inputs[0].default_value = (1, .80, .50, 1); g.inputs['RoughnessU'].default_value = .35; g.inputs['RoughnessV'].default_value = .8; e.inputs[1].default_value = 1
    L(mix(.14, mix(.18, mix(.4, d.outputs[0], s.outputs[0]), g.outputs[0]), e.outputs[0]), N('ShaderNodeOutputMaterial').inputs[0]); return m
COATS[who] = (LOOK.get('coat', COATS[who][0]), *COATS[who][1:])
# The bodies were built with kitten legs. The grown animals of the portraits stand higher: everything below the elbow is stretched, and the ground stays where it is.
if LOOK['legs']:
    la = bpy.data.lattices.new('legs'); la.points_u, la.points_v, la.points_w = 2, 2, 21; la.interpolation_type_w = 'KEY_LINEAR'
    lo = bpy.data.objects.new('legs', la); lo.location = (0, 0, 1); lo.scale = (6, 6, 2); bpy.context.collection.objects.link(lo)
    for q in la.points:
        z = 1 + 2*q.co.z; u = min(1, max(0, z/.50)); q.co_deform.z = q.co.z + LOOK['legs']*u*u*(3 - 2*u)*.5
    for o in bpy.data.objects:
        if o.type == 'MESH': o.modifiers.new('legs', 'LATTICE').object = lo
for o in bpy.data.objects:      # dark ear tufts, like the painted owl's
    if who == 'vesper' and o.name.startswith('tuft'): o.data.attributes['Coat'].data.foreach_set('color', [1, 0, 0, .55]*len(o.data.vertices))
eyes(who); furs = grow(who, [o for o in bpy.data.objects if o.type == 'MESH' and 'Coat' in o.data.attributes], int(strands), .0021, paint(who), LOOK['plush'], 2.5)
sc = renderer(int(size), int(size), 40); sc.render.film_transparent = True; sc.render.image_settings.color_mode = 'RGBA'
sc.view_settings.look = 'None'; sc.view_settings.view_transform = 'Khronos PBR Neutral'; sc.view_settings.exposure = LOOK.get('light', .4)
# The light of the portraits: a golden window behind, a soft one in front, a little lilac in the shade.
world((.62, .54, .60), .8)
light('AREA', 'key', (-3.4, -3.2, 3.6), 300, (1, .94, .84), 2.6, (0, 0, .5)); light('AREA', 'rim', (1.6, 3.6, 2.6), 1500, (1, .72, .34), 1.0, (0, 0, .6))
cam = camera(70); d = Vector((-1, -.52, .16)).normalized(); target = Vector((0, .16, .74)); aim(cam, target + d*9, target); cam.data.type = 'ORTHO'; cam.data.ortho_scale = 2.3
# The painter's filter: edges stay and strands become strokes.
tree = bpy.data.node_groups.new('paint', 'CompositorNodeTree'); sc.compositing_node_group = tree; tree.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
layer, stroke, end = tree.nodes.new('CompositorNodeRLayers'), tree.nodes.new('CompositorNodeKuwahara'), tree.nodes.new('NodeGroupOutput')
stroke.inputs['Size'].default_value = int(size)/200; tree.links.new(layer.outputs['Image'], stroke.inputs['Image']); tree.links.new(stroke.outputs['Image'], end.inputs[0])
rig.animation_data_create()
for tr in rig.animation_data.nla_tracks: tr.mute = True
def show(clip, u):
    a = bpy.data.actions[clip]; rig.animation_data.action = a
    if a.slots: rig.animation_data.action_slot = a.slots[0]
    f = a.frame_range[1]*u; sc.frame_set(int(f), subframe=f % 1); bpy.context.view_layer.update()
n = -1
for clip, count in MOVES.items():
    for i in range(count):
        n += 1
        if only and '%s_%02d' % (clip, i) not in only.split(','): continue
        show(clip, i/count if clip in ('walk', 'run', 'fall') else (i + .5)/count)      # a cycle must not show its first moment twice
        for x in furs: x.update()
        shot(os.path.join(folder, '%02d.png' % n))
