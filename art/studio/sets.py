"""Review sheets for the kit: every piece from four sides, or a whole set. blender -b <kit.blend> -P sets.py -- <folder> [names…]"""
import bpy, sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *; from mathutils import Vector
import math
out, *names = sys.argv[sys.argv.index('--')+1:]; os.makedirs(out, exist_ok=True); sc = bpy.context.scene; allo = [o for o in bpy.data.objects if o.type == 'MESH']; names = names or [o.name for o in allo if o.name != 'room']
renderer(420, 420, 24); world((.45, .55, .75), .5)
for o in allo: o.hide_render = True
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, -.11)); g = bpy.context.object; m = bpy.data.materials.new('floor'); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.20, .22, .26, 1); g.data.materials.append(m)
key = bpy.data.objects.new('key', bpy.data.lights.new('key', 'SUN')); key.data.energy = 3.2; key.data.angle = .15; key.rotation_euler = (.75, -.35, .5); sc.collection.objects.link(key)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 50
for n in names:
    o = bpy.data.objects[n]; o.hide_render = False; b = [Vector(c) for c in o.bound_box]; lo, hi = Vector(map(min, *b)), Vector(map(max, *b)); c = (lo + hi)/2; r = (hi - lo).length/2
    for i, a in enumerate((-.5, .9, 2.6, 4.3)):
        cam.location = c + Vector((math.sin(a)*-1, -math.cos(a), .55)).normalized()*r*3.0; cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = os.path.join(out, f'{n}_{i}.png'); bpy.ops.render.render(write_still=True)
    o.hide_render = True
