"""Measures the movements of an animal instead of trusting the eye. Writes a JSON report and fails when a limit is passed.
blender -b <character.blend> -P audit.py -- <report.json>"""
import bpy, sys, json, math
from mathutils import Vector
out = sys.argv[sys.argv.index('--')+1]; rig = bpy.data.objects['Rig']; sc = bpy.context.scene; body = bpy.data.objects['body']
size = max(v.co.z for v in body.data.vertices)      # limits are shares of the animal's height
once = {'crouch', 'jump', 'land', 'pounce', 'wake'}; air = {'jump', 'fall', 'win', 'pounce', 'climb', 'roll', 'beg', 'startle'}; seated = {'sit', 'groom', 'piano', 'play', 'sad', 'think', 'wake', 'beg'}      # soft haunches spread on the ground
gaits = {'walk', 'run', 'sneak', 'scurry'}
rig.animation_data_create()
for t in rig.animation_data.nla_tracks: t.mute = True
P = rig.pose.bones; report, bad = {}, []
feet = [('fore'+S, 'pawCtl'+S, 'paw'+S, 'arm'+S) for S in 'LR'] + [('shin'+S, 'footCtl'+S, 'foot'+S, 'thigh'+S) for S in 'LR']
for a in sorted(bpy.data.actions, key=lambda a: a.name):
    rig.animation_data.action = a
    if a.slots: rig.animation_data.action_slot = a.slots[0]
    end = a.frame_range[1]; n = 24; rows = []
    for i in range(n+1):
        f = end*i/n; sc.frame_set(int(f), subframe=f % 1); e = body.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = e.to_mesh()
        low = min(v.co.z for v in me.vertices); e.to_mesh_clear()
        rows.append(dict(low=low, sole=[P[k].tail.copy() for _, _, k, _ in feet], reach=max([0] + [(P[lower].tail - P[ctl].head).length for lower, ctl, _, _ in feet if P[ctl].tail.z < .05*size]),
            bend=[math.degrees((P[up].head - P[up].tail).angle(P[lower].tail - P[lower].head)) for lower, _, _, up in feet], pose={p.name: p.matrix.to_quaternion() for p in P if p.bone.use_deform}))
    r = dict(seconds=round(end/sc.render.fps, 2), deepest=round(min(q['low'] for q in rows)/size, 3), highest_low=round(max(q['low'] for q in rows)/size, 3), reach_gap=round(max(q['reach'] for q in rows)/size, 3),
        joint_min=round(min(min(q['bend']) for q in rows)), joint_max=round(max(max(q['bend']) for q in rows)))
    if a.name not in once: r['loop_jump_deg'] = round(max(math.degrees(2*math.acos(min(1, abs(rows[0]['pose'][k].dot(rows[-1]['pose'][k]))))) for k in rows[0]['pose']), 2)
    if a.name in gaits:      # a planted paw must move straight back at one speed, the speed of the body
        v = []
        for k in range(4):
            floor = min(q['sole'][k].z for q in rows)
            for p, q in zip(rows, rows[1:]):
                if max(p['sole'][k].z, q['sole'][k].z) < floor + .006*size and q['sole'][k].y > p['sole'][k].y: v.append((q['sole'][k].y - p['sole'][k].y) * n / (end/sc.render.fps))
        v.sort(); mid = v[len(v)//2]; r['speed'] = round(mid, 3); r['slide'] = round(sum(abs(x - mid) for x in v)/len(v)/mid, 3)
    report[a.name] = r
    for k, ok in (('sinks into the floor', a.name == 'climb' or r['deepest'] > (-.12 if a.name in seated else -.055)), ('floats', a.name in air or r['highest_low'] < .03), ('a planted paw misses its mark', r['reach_gap'] < .07), ('a joint folds through itself', r['joint_min'] > 12), ('the loop jumps', r.get('loop_jump_deg', 0) < 2.5), ('paws slide', r.get('slide', 0) < (.16 if a.name == 'scurry' else .12))):
        if not ok: bad.append(a.name + ': ' + k)
json.dump(dict(height=round(size, 3), clips=report, problems=bad), open(out, 'w'), indent=1)
print('AUDIT', len(report), 'clips'); [print('PROBLEM', b, report[b.split(':')[0]]) for b in bad]
