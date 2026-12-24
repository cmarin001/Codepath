"""Paints the villains, the places and the board tiles of the fourteen worlds.
blender -b --factory-startup -P worlds.py -- <boss|minion|place|tiles|tale|rift> <folder> <worlds 1,2,3, names for tale and rift, or all> [scale]"""
import sys, os; os.environ['HI'] = '1'; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from places import *
import lib, numpy as np
what, folder, which, scale = (sys.argv[sys.argv.index('--')+1:] + ['1'])[:4]; scale = float(scale); folder = os.path.abspath(folder); os.makedirs(folder, exist_ok=True)
# Colours of the light behind each villain and of its place: rim, fill.
MOOD = [('#ffb0d0', '#8fd0a0'), ('#ffb060', '#6f9a90'), ('#ffb45a', '#a08a90'), ('#6ff0e0', '#8a7ae0'), ('#ffd060', '#7a8ad0'), ('#ffb070', '#7a80ff'), ('#ffc060', '#50c0b0'), ('#ffd8a0', '#70a8f0'), ('#fff0c8', '#60d0c4'), ('#ffc860', '#a070e0'), ('#ff8040', '#907080'), ('#ffb860', '#60b0d0'), ('#ff9aa0', '#b0a0d0'), ('#ffd070', '#7090ff')]
def painter(sc, size):
    """Edges stay, small detail becomes brush strokes."""
    tree = bpy.data.node_groups.new('paint', 'CompositorNodeTree'); sc.compositing_node_group = tree; tree.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    a, b, c = tree.nodes.new('CompositorNodeRLayers'), tree.nodes.new('CompositorNodeKuwahara'), tree.nodes.new('NodeGroupOutput'); b.inputs['Size'].default_value = size; tree.links.new(a.outputs['Image'], b.inputs['Image']); tree.links.new(b.outputs['Image'], c.inputs[0])
def fresh():
    G.clear()
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    for block in (bpy.data.meshes, bpy.data.lights, bpy.data.cameras, bpy.data.worlds):
        for x in list(block): block.remove(x)
def finish():
    """Materials that kit.py does not have."""
    for name, change in (('gem', {'Transmission Weight': .25, 'Coat Weight': 1, 'Emission Strength': .25}), ('shell', {'Coat Weight': .4, 'Subsurface Weight': .1}), ('velvet', {'Sheen Weight': .8}), ('ink', {'Coat Weight': 1}), ('glow', {'Emission Strength': 1.0}), ('mirror', {'Emission Strength': .45})):
        m = bpy.data.materials.get(name)
        if not m: continue
        b = m.node_tree.nodes['Principled BSDF']
        for k, v in change.items(): b.inputs[k].default_value = v
        if name in ('gem', 'mirror'): m.node_tree.links.new(next(n for n in m.node_tree.nodes if n.type == 'VERTEX_COLOR').outputs[0], b.inputs['Emission Color'])
def begin(w, h, samples=48, clear=True):
    sc = lib.renderer(round(w*scale), round(h*scale), samples); sc.render.film_transparent = clear; sc.render.image_settings.color_mode = 'RGBA' if clear else 'RGB'; sc.view_settings.look = 'None'; sc.view_settings.view_transform = 'Khronos PBR Neutral'; sc.view_settings.exposure = .3; return sc
def stage(build, air_, out):
    """Builds a place, lets the far things take the colour of the air, lights it and takes the picture."""
    fresh(); build(); finish(); (horizon, middle, top), thick, way, power, colour, sky = air_; air = np.array(rgb(horizon))*.8 + np.array(rgb(middle))*.2
    for o in list(bpy.data.objects):      # far things take the colour of the air
        if o.type != 'MESH' or o.name.startswith('orb') or o.hide_render: continue
        if o.data.users > 1: o.data = o.data.copy()
        me = o.data; k = len(me.vertices); co = np.empty(k*3, 'f'); me.vertices.foreach_get('co', co); y = (np.c_[co.reshape(-1, 3), np.ones(k)] @ np.array(o.matrix_world).T)[:, 1]; a = me.color_attributes['Color']; c = np.empty(k*4, 'f'); a.data.foreach_get('color', c); c = c.reshape(-1, 4); f = (np.clip((y - 5)/44, 0, 1)**.8*thick*1.25)[:, None]; c[:, :3] = c[:, :3]*(1 - f) + air*f; a.data.foreach_set('color', c.ravel())
    w = lib.world((1, 1, 1), sky); t = w.node_tree; N, L = t.nodes.new, t.links.new; c = N('ShaderNodeTexCoord'); s = N('ShaderNodeSeparateXYZ'); r = N('ShaderNodeValToRGB'); L(c.outputs['Generated'], s.inputs[0]); L(s.outputs[2], r.inputs[0]); L(r.outputs[0], t.nodes['Background'].inputs[0]); e = r.color_ramp.elements; e[0].position, e[0].color = .02, (*rgb(horizon), 1); e[1].position, e[1].color = .60, (*rgb(top), 1); q = e.new(.20); q.color = (*rgb(middle), 1)
    lib.light('SUN', 'sun', tuple(20*v for v in way), power, rgb(colour), .04, (0, 6, 0)); cam = lib.camera(27); lib.aim(cam, (0, -8.4, 2.0), (0, 10, 3.0)); lib.shot(out)
numbers = range(1, 15) if which == 'all' else [] if what in ('tale', 'rift') else [int(x) for x in which.split(',')]
if what in ('boss', 'minion'):
    big = what == 'boss'; sc = begin(*((760, 760) if big else (440, 440))); painter(sc, (3.4 if big else 2.4)*scale)
    for n in numbers:
        fresh(); (BOSS if big else MINION)[n-1]().done(); finish(); rim, fill = (rgb(c) for c in MOOD[n-1]); k = 1 if big else .45
        lib.world((.40, .38, .48), .55); lib.light('AREA', 'key', (-2.4*k, -3.6*k, 3.6*k), 260*k*k, (1, .93, .82), 2*k, (0, 0, 1.2*k)); lib.light('AREA', 'fill', (3.4*k, -2.6*k, 1.4*k), 90*k*k, fill, 2.4*k, (0, 0, 1*k)); [lib.light('AREA', 'rim', (s*2.2*k, 2.6*k, 3.0*k), 420*k*k, rim, .8*k, (0, 0, 1.4*k)) for s in (-1, 1)]
        cam = lib.camera(80); t = Vector((0, 0, 1.30 if big else .50)); lib.aim(cam, t + Vector((-.22, -1, .10)).normalized()*9, t); cam.data.type = 'ORTHO'; cam.data.ortho_scale = 2.95 if big else 1.32; lib.shot(os.path.join(folder, '%s-%02d.png' % (what, n)))

elif what in ('place', 'tale'):
    from tales import TALE
    sc = begin(1600, 560 if what == 'place' else 900, 48, False); painter(sc, 3.2*scale); sc.view_settings.exposure = .15
    if what == 'place': [stage(PLACE[n-1], AIR[n-1], os.path.join(folder, 'place-%02d.png' % n)) for n in numbers]
    else: [stage(*t, os.path.join(folder, 'tale-%s-%d.png' % (who, k + 1))) for who in (TALE if which == 'all' else which.split(',')) for k, t in enumerate(TALE[who])]
elif what == 'rift':
    from rift import RIFT
    sc = begin(1600, 900, 48, False); painter(sc, 3.2*scale); sc.view_settings.exposure = .95
    [stage(*RIFT[k], os.path.join(folder, 'rift-%s.png' % k)) for k in (RIFT if which == 'all' else which.split(','))]
elif what == 'tiles':
    sc = begin(200, 200, 40); painter(sc, 1.4*scale)
    for n in numbers:
        for k in range(5):
            fresh(); (blocks(n, k) if k < 3 else road(PAVING[n-1], k)).done(); finish(); lib.world((.75, .74, .82), .8); lib.light('SUN', 'sun', (-3, -2, 5), 3.0, (1, .94, .82), .12, (0, 0, 0)); cam = lib.camera(80); cam.data.type = 'ORTHO'
            up = .60 if k < 3 else 0; lib.aim(cam, (0, -9*sin(up), 9*cos(up)) if up else (0, -.0001, 9), (0, 0, 0)); cam.location += Vector((0, 0, .13 if k < 3 else 0)); cam.data.ortho_scale = 1.06 if k < 3 else .99; lib.shot(os.path.join(folder, 'tile-%02d-%d.png' % (n, k)))
