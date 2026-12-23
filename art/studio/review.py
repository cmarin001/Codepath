"""Renders a character for judging: the four views, the face, and chosen moments of its movements.
blender -b <character.blend> -P review.py -- <who> <folder> [views|poses|all] [strands]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
who, folder, what, strands = (sys.argv[sys.argv.index('--')+1:] + ['views', '70000'])[:4] if len(sys.argv[sys.argv.index('--')+1:]) == 2 else (sys.argv[sys.argv.index('--')+1:] + ['70000'])[:4]
os.makedirs(folder, exist_ok=True)
rig = bpy.data.objects['Rig']; K = 1 if who != 'mouse' else .30
for o in bpy.data.objects:
    if o.name.startswith(('gear_', 'prop_')): o.hide_render = o.name != 'gear_-1'
painted = [o for o in bpy.data.objects if o.type == 'MESH' and 'Coat' in o.data.attributes]
eyes(who); furs = grow(who, painted, int(strands), .0021 * (1 if K == 1 else .45))
fast = what == 'poses'; sc = renderer(*((400, 400, 20) if fast else (640, 640, 64))); sc.render.fps = 24; world((.42, .46, .56), .55)
light('AREA', 'key', (-3*K, -4*K, 4.5*K), 420*K*K, (1, .93, .84), 2.4*K, (0, 0, .5*K)); light('AREA', 'fill', (4*K, -2.5*K, 2*K), 110*K*K, (.75, .84, 1), 3*K, (0, 0, .5*K)); light('AREA', 'rim', (1.5*K, 4*K, 3.4*K), 420*K*K, (1, .86, .66), 1.6*K, (0, 0, .6*K))
me = bpy.data.meshes.new('floor'); me.from_pydata([(-9, -9, 0), (9, -9, 0), (9, 9, 0), (-9, 9, 0)], [], [(0, 1, 2, 3)]); fl = bpy.data.objects.new('floor', me); bpy.context.collection.objects.link(fl)
m, t, b = nodes('floor'); b.inputs['Base Color'].default_value = (.24, .25, .29, 1); b.inputs['Roughness'].default_value = .8; me.materials.append(m)
cam = camera(70)
def pose(clip, u):
    rig.animation_data_create()
    for tr in rig.animation_data.nla_tracks: tr.mute = True
    a = bpy.data.actions[clip]; rig.animation_data.action = a
    if hasattr(rig.animation_data, 'action_slot') and a.slots: rig.animation_data.action_slot = a.slots[0]
    f = a.frame_range[1] * u; sc.frame_set(int(f), subframe=f % 1)
    for x in furs: x.update()
def view(name, d, target, far): d = Vector(d).normalized(); aim(cam, Vector(target)*K + d*far*K, Vector(target)*K); shot(os.path.join(folder, name + '.png'))
if what in ('views', 'all'):
    pose('idle', 0); mid = (0, .06, .60)
    for name, d in (('1front', (0, -1, .10)), ('2side', (1, 0, .10)), ('3rear', (0, 1, .16)), ('4three', (.8, -1, .32))): view(name, d, mid, 4.9)
    view('5face', (.28, -1, .06), (0, -.5, .92), 2.3)
if what in ('poses', 'all'):
    for clip, us in json.loads(os.environ.get('POSES', '{}')).items():
        for u in us: pose(clip, u); view('p_%s_%02d' % (clip, u*100), (.95, -.6, .22), (0, 0, .55), 5.6)
