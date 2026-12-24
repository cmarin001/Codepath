"""Cats, fox and panda share one skeleton and one set of movements. Each species brings its own body and markings.
blender -b --factory-startup -P mammals.py -- <name> <out.glb> [preview dir]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from quadruped import *

args = sys.argv[sys.argv.index('--') + 1:]
NAME, OUT = args[0], args[1]
PREVIEW = args[2] if len(args) > 2 else None
reset()

class Cat:
    """A fluffy kitten: short legs, compact body, big head."""
    eyes, pupil, drop, long = (.78, .36, .05), (.50, .80), .11, .84      # drop: leg shortening, long: body length
    girth, leg, paw = (1, 1), 1, 1.22
    H, HS, skull = (0, -.53, .93), 1.20, 1
    eye, eye_r = (.094, -.168, .020), .058
    ear, ear_at = (.108, .205, .40, .72), (.128, .015, .165)              # width, height, lean, roundness
    tufts, whiskers, tongue = True, True, True
    nose, nose_r, nose_mat = (0, -.252, -.030), (.024, .018, .016), ('pink', (.86, .36, .36))
    tail = [(0, .56, .68), (0, .74, .72), (0, .90, .84), (0, .98, 1.02), (0, .97, 1.20)]     # raised in a soft curve
    tail_r = [.066, .112, .142, .136, .050]
    # (lift, sideways) of the four tail bones when resting, and how much the general tail poses apply
    sit_tail = ((-.55, .55), (-.35, .55), (-.30, .55), (-.15, .45))
    loaf_tail = ((-.62, .7), (-.42, .75), (-.32, .75), (-.1, .7))
    sleep_tail = ((-.75, -.55), (-.45, -.75), (-.30, -.75), (-.1, -.7))
    beg_tail, tail_k, beg_lift = .06, 1, 0
    five = (-.20, .90)              # where the high-five paw goes
    lid = (.5, 0, .6, 0)
    blaze, sock, tip = 1, 1, 1      # white markings
    extra, fine, painted = (), False, False
class Mango(Cat):
    """Long-haired ginger tabby with the pale blaze and green eyes of the portrait."""
    eyes, pupil = (.17, .67, .24), (.60, .39)
    eye, eye_r = (.094, -.168, .024), .056
    ear = (.112, .231, .31, .80)
    fine = True                      # closer to the portrait: modelled nose, soft whiskers and ear hair, clear toes
    nose_mat, tongue = ('coral', (.91, .26, .19)), False
    tail_r = [.078, .125, .158, .138, .030]
    paw, tip, leg = 1.28, 0, 1.18
    painted = True                   # the grown cat of the portrait: long locks, a real muzzle, almond eyes
    drop, long, girth = .05, .86, (1.14, 1.08)
    H, HS = (0, -.55, .985), 1.24
    eye, eye_r = (.083, -.158, .022), .047
    pupil = (.56, .30)
    ear, ear_at = (.104, .235, .30, .90), (.108, .015, .128)
    tail_r = [.070, .110, .130, .118, .034]
class Limon(Cat):
    """Copper tabby with emerald eyes, a honey ruff and striped ginger paws."""
    eyes, pupil = (.035, .65, .29), (.59, .43)
    fine = True
    ear, tongue = (.107, .221, .31, .80), False
    nose_mat = ('coral', (.88, .20, .14))
    tail_r = [.074, .126, .158, .149, .060]
    blaze, tip = 0, 0
class Nova(Cat):
    eyes, blaze, tip = (.90, .62, .06), 0, 0
    ear = (.106, .225, .36, .78)
class Fox(Cat):
    eyes, pupil, drop, long = (.80, .42, .05), (.46, .66), .070, .92
    paw, H, HS, skull = 1.08, (0, -.585, .975), 1.10, .93
    eye, eye_r = (.088, -.166, .030), .050
    ear, ear_at = (.105, .270, .30, .86), (.122, .015, .150)
    tongue = False
    nose, nose_r, nose_mat = (0, -.372, -.052), (.026, .022, .020), ('dark', (.018, .012, .02))
    tail = [(0, .55, .66), (0, .74, .67), (0, .95, .65), (0, 1.15, .64), (0, 1.36, .69)]      # a long brush, carried level
    tail_r = [.058, .118, .168, .160, .030]
    sit_tail = ((.34, .50), (.02, .65), (-.02, .65), (-.05, .55))
    loaf_tail = ((-.22, .7), (.05, .75), (.08, .75), (.05, .7))
    sleep_tail = ((-.24, -.55), (.04, -.75), (.08, -.75), (.05, -.7))
    beg_tail, tail_k = 1.12, .30
    lid = (.5, 0, 0, 0)
    extra = ('sniff', 'dig')
class Panda(Cat):
    eyes, pupil, drop, long = (.20, .09, .03), (.62, 1), .13, .84
    girth, leg, paw = (1.30, 1.16), 1.42, 1.42
    H, HS, skull = (0, -.53, .93), 1.30, 1.04
    eye, eye_r = (.092, -.176, .016), .043
    ear, ear_at = (.082, .112, .62, .50), (.158, .035, .128)
    tufts, whiskers, tongue = False, False, False
    nose, nose_r, nose_mat = (0, -.258, -.034), (.036, .022, .021), ('dark', (.018, .012, .02))
    tail = [(0, .56, .60), (0, .63, .60), (0, .68, .59), (0, .72, .58), (0, .75, .57)]
    tail_r = [.065, .080, .085, .075, .050]
    sit_tail = loaf_tail = sleep_tail = ((0, 0),) * 4
    beg_tail, tail_k, beg_lift, five = 0, .2, .085, (-.36, 1.16)
    lid = (0, 0, 1, 0)
    extra = ('munch', 'roll')
A = {'mango': Mango, 'limon': Limon, 'nova': Nova, 'ember': Fox, 'moss': Panda}[NAME]

HS, DROP = A.HS, A.drop
SQUEEZE = 1 - DROP / .4
def K(p):
    x, y, z = p
    return Vector((x, y * A.long, z if z < .10 else .10 + (z - .10) * SQUEEZE if z < .5 else z - DROP))
def unK(p):
    return Vector((p.x, p.y / A.long, p.z if p.z < .10 else .10 + (p.z - .10) / SQUEEZE if p.z < .5 - DROP else p.z + DROP))

# ---------- body ----------
s = Sculpt(K)
def trunk(c, r): s.ball(c, (r[0] * A.girth[0], r[1], r[2] * A.girth[1]))
trunk((0, .36, .60), (.205, .25, .215))          # haunch mass
trunk((0, .10, .585), (.195, .30, .195))         # belly
trunk((0, -.24, .60), (.19, .24, .225))          # ribcage
trunk((0, -.38, .64), (.155, .17, .20))          # chest
H = Vector(A.H)
s.limb([(0, -.34, .70, .165), (0, -.46, .82, .15), (0, -.52, .92, .14)])  # neck
s.ball((0, -.44, .72), (.200, .175, .20), (.3, 0, 0))   # ruff
if A.painted: s.ball((0, -.45, .765), (.215, .165, .20), (.35, 0, 0)); s.ball((0, -.47, .66), (.185, .15, .18), (.3, 0, 0))      # the big soft ruff
if A in (Mango, Limon) and not A.painted:
    s.ball((0, -.425, .675), (.238, .188, .24), (.3, 0, 0))
    for side in (-1, 1):
        for j in range(3):
            s.limb([(side*.145, -.45, .76-j*.055, .089),
                    (side*(.275-.018*j), -.445, .66-j*.072, .012)])
for i in range(-3, 4):                                 # locks of the bib
    a = i / 3
    if A.tufts and not A.painted: s.limb([(a*.14, -.52 + .10*a*a, .76, .078), (a*.165, -.62 + .16*a*a, .61 + .05*abs(a), .052), (a*.155, -.645 + .18*a*a, .49 + .08*abs(a), .012)])
PAW, L = A.paw, A.leg
def front(x):
    s.limb([(x*.135, -.36, .60, .105*L), (x*.135, -.33, .40, .072*L), (x*.13, -.37, .20, .056*L), (x*.13, -.375, .08, .056*L)])
    s.ball((x*.13, -.415, .05), (.068*PAW, .092*PAW, .052*PAW))
    for t in (-.036, 0, .036): s.ball((x*.13 + t*PAW, -.494, .036), (.024*PAW, .034*PAW, .032*PAW))
def hind(x):
    s.ball((x*.135, .38, .52), (.10*L, .175, .20), (-.25, 0, 0))
    s.limb([(x*.15, .32, .42, .10*L), (x*.15, .30, .34, .078*L), (x*.15, .44, .22, .052*L), (x*.15, .47, .19, .046*L), (x*.15, .41, .07, .05*L)])
    s.ball((x*.15, .355, .048), (.066*PAW, .10*PAW, .05*PAW))
    for t in (-.034, 0, .034): s.ball((x*.15 + t*PAW, .269, .034), (.023*PAW, .034*PAW, .031*PAW))
s.both(front); s.both(hind)
s.limb([(*p, r) for p, r in zip(A.tail, A.tail_r)])
TAIL = [K(p) for p in A.tail]
s.place = None
# head: broad skull, soft cheeks, then the muzzle of the species
def h(x, y, z): return (H.x + x*HS, H.y + y*HS, H.z + z*HS)
def big(*r): return tuple(v*HS for v in r)
if A.painted:      # a wedge: round behind, narrowing to a long soft muzzle
    s.ball(h(0, .02, .035), big(.202, .195, .168)); s.ball(h(0, -.06, .055), big(.150, .150, .120)); s.ball(h(0, -.05, -.030), big(.165, .150, .125))
else: s.ball(h(0, .01, .03), big(.225*A.skull, .205, .195*A.skull))
if not A.painted: s.ball(h(0, -.07, .00), big(.20*A.skull, .17, .165*A.skull))
def painted_face(x):
    s.ball(h(x*.122, -.040, -.050), big(.092, .115, .085), (0, 0, x*.3))        # cheekbone
    s.ball(h(x*.036, -.232, -.066), big(.050, .062, .042), (0, 0, x*.25))       # whisker pad
    s.ball(h(x*.080, -.120, .092), big(.062, .052, .030), (0, 0, x*.3))         # brow
def face(x):
    if A.painted: return painted_face(x)
    s.ball(h(x*.125, -.03, -.055), big(.115, .13, .10))   # cheek
    if A.tufts:
        for z0, x1, z1 in ((-.02, .300, -.035), (-.06, .295, -.105), (-.10, .245, -.165)):   # cheek tufts
            s.limb([(*h(x*.15, .01, z0), .075), (*h(x*(x1 + .15)/2, .02, (z0 + z1)/2 - .005), .046), (*h(x*x1, .035, z1), .008)])
    if A is Fox:
        s.limb([(*h(x*.045, -.16, -.060), .078), (*h(x*.024, -.32, -.080), .046)])      # long jaw
    elif A.fine: s.ball(h(x*.043, -.214, -.072), big(.060, .060, .046), (0, 0, x*.25))      # fuller whisker pad
    else: s.ball(h(x*.040, -.205, -.070), big(.062, .058, .050))   # whisker pad
    if A is Panda: s.ball(h(x*.13, -.05, -.05), big(.125, .125, .115))
    if A.fine: s.ball(h(x*.092, -.098, .104), big(.074, .066, .040))      # a high, soft brow leaves the eye round
    else: s.ball(h(x*.09, -.115, .085), big(.075, .07, .045))      # brow
s.both(face)
if A is Fox: s.limb([(*h(0, -.15, -.010), .085), (*h(0, -.25, -.040), .058), (*h(0, -.345, -.058), .036)])
else:
    if A.painted: s.limb([(*h(0, -.10, .062), .070*HS), (*h(0, -.185, .012), .052*HS), (*h(0, -.245, -.026), .040*HS)]); s.ball(h(0, -.205, -.106), big(.044, .055, .032)); s.ball(h(0, -.13, -.085), big(.085, .10, .055))
    else:
        s.ball(h(0, -.165, -.015), big(.052, .085, .055))            # bridge
        s.ball(h(0, -.175, -.108), big(.050, .055, .034))            # chin
body = s.fuse('body', voxel=.015 if A.painted else .017, smooth=7 if A.painted else 9, target=9000 if A.painted else 11000)

stage('anatomy')
# ---------- coat masks ----------
def n3(p, k, o=0): return noise.noise(Vector((p.x*k + o, p.y*k - o, p.z*k + 2*o)))
def canon(p):
    """Markings are written for one reference animal, with its head at (0, -.70, 1.08)."""
    q = unK(p)
    return Vector((0, -.70, 1.08)) + (p - H) / HS if q.y < -.36 and q.z > .80 else q
def kitten(p, n):
    """Tabby over cream, with a white blaze, muzzle, bib, belly and socks."""
    q = canon(p); ax = abs(q.x); w = n3(q, 6)*.03 + n3(q, 17)*.012
    head = float(unK(p).y < -.36 and unK(p).z > .80)
    tail = smoothstep(.57, .64, q.y) * smoothstep(.60, .66, q.z)
    # white: narrow blaze that opens into the muzzle and joins the bib
    blaze = smoothstep(.0, -.022, ax + w*.6 - (.022 + .125*smoothstep(1.125, 1.02, q.z))) * smoothstep(1.215, 1.17, q.z + w) * smoothstep(-.76, -.82, q.y)
    if not A.blaze: blaze *= smoothstep(1.075, 1.04, q.z)
    chin = smoothstep(1.02, .985, q.z + w) * smoothstep(-.70, -.76, q.y)
    white = max(blaze, chin) if head else 0
    bib = smoothstep(-.33, -.41, q.y + w) * smoothstep(.44, .52, q.z) * smoothstep(.215, .16, ax + w)
    socks = smoothstep(.27*A.sock, .22*A.sock, q.z + w*1.4) if q.y < 0 else smoothstep(.15*A.sock, .11*A.sock, q.z + w)
    belly = smoothstep(-.35, -.75, n.z) * smoothstep(.62, .54, q.z)
    tip = A.tip * tail * smoothstep(1.06, 1.13, q.z + w)
    white = max(white, 0 if head else max(bib, socks, belly * (1 - tail)), tip)
    # deeper saddle, crown and cheeks over the cream
    deep = max((smoothstep(1.13, 1.19, q.z + w) + .8*smoothstep(.15, .20, ax + w)) if head else 0, (1 - head) * smoothstep(.62, .76, q.z + w), .55*tail)
    # tabby: three crown strokes, cheek stripes, flank bars, leg and tail rings
    if head:
        crown = smoothstep(.45, .85, .5 + .5*math.cos(ax*88 + w*20)) * smoothstep(1.16, 1.20, q.z) * smoothstep(.13, .10, ax)
        cheek = smoothstep(.50, .85, .5 + .5*math.sin(q.z*62 + ax*26 + w*20)) * smoothstep(.155, .185, ax) * smoothstep(1.13, 1.10, q.z)
        st = max(crown, cheek)
    elif tail > .5: st = smoothstep(.35, .7, .5 + .5*math.sin((q.y*.7 + q.z)*27 + w*16))
    elif q.z < .46: st = smoothstep(.4, .75, .5 + .5*math.sin(q.z*44 + w*30))
    else: st = smoothstep(.42, .76, .5 + .5*math.sin(q.y*23 + w*36 + math.sin(q.z*8)*1.3)) * smoothstep(.46, .54, q.z)
    if A is Limon:
        # gold all the way down: only the chin and a breath of the ruff are cream
        white = .72 * chin * smoothstep(.115, .065, ax + w) if head else .10 * bib
        if head:
            for at, k in ((1.060, .34), (1.015, .22)): st = max(st, smoothstep(.020, .007, abs(q.z - at - k*(ax-.16) + w*.4)) * smoothstep(.108, .145, ax))
            st = max(st, smoothstep(.015, .005, abs(ax - .078 - .16*(q.z - 1.16))) * smoothstep(1.12, 1.15, q.z))
        elif tail < .5:
            st = min(1, st * 1.25); st = max(st, .8 * smoothstep(.55, .85, .5 + .5*math.sin(q.z*52 + ax*16 + w*34)) * smoothstep(-.30, -.38, q.y) * smoothstep(.05, .11, ax) * smoothstep(.50, .56, q.z))
    if A is Mango:
        if head:
            ridge = .004 + .030*smoothstep(1.235, 1.15, q.z) + .098*smoothstep(1.105, 1.03, q.z)      # a flame that opens into the muzzle
            nose_white = smoothstep(.010, -.010, ax + w*.30 - ridge) * smoothstep(1.25, 1.21, q.z+w) * smoothstep(-.75, -.83, q.y)
            cheeks = smoothstep(1.04, .998, q.z + w*.6) * smoothstep(-.59, -.72, q.y)
            white = max(white, nose_white, cheeks)
            deep = max(deep, .95*smoothstep(.085, .145, ax))
            # the M of a tabby: two strokes beside the blaze and one over each eye, and a line drawn back from the eye
            st = max(st, smoothstep(.017, .006, abs(ax - .052 - .10*(q.z - 1.16))) * smoothstep(1.12, 1.15, q.z), smoothstep(.015, .005, abs(ax - .100 - .22*(q.z - 1.16))) * smoothstep(1.14, 1.17, q.z))
            st = max(st, smoothstep(.021, .006, abs(q.z - 1.04 - .34*(ax-.16) + w*.3)) * smoothstep(.116, .16, ax))
        else:
            white = max(white, smoothstep(-.27, -.39, q.y+w) * smoothstep(.4, .50, q.z))
            st = min(1, st * 1.15) if tail < .5 else st * .8
    # points: face mask, legs and tail, only shown by coats such as Siamese
    mask = head * smoothstep(.20, .10, math.sqrt(ax**2 + (q.z - 1.035)**2 + max(0, q.y + .86)**2))
    return deep, white, max(tail, mask, (1 - head) * smoothstep(.34, .16, q.z)), st
def fox(p, n):
    """Orange with a darker back, white cheeks, bib and brush tip, black stockings."""
    q = canon(p); ax = abs(q.x); w = n3(q, 6)*.03 + n3(q, 17)*.012
    u = unK(p); head = float(u.y < -.36 and u.z > .80)
    tail = smoothstep(.60, .68, u.y) * smoothstep(.36, .42, u.z)
    if head:
        y, z = q.y + .70, q.z - 1.08
        edge = -.082 + .34*max(0, ax - .035) - .10*smoothstep(.20, .30, ax)
        white = smoothstep(.012, -.016, z + w*.6 - edge) * smoothstep(.10, .04, y)
        return .9*smoothstep(.03, .14, z + w), white, 0, 0
    bib = smoothstep(-.33, -.41, q.y + w) * smoothstep(.40, .50, q.z) * smoothstep(.20, .145, ax + w)
    belly = smoothstep(-.35, -.75, n.z) * smoothstep(.62, .54, q.z) * smoothstep(.34, .40, q.z)
    tip = smoothstep(1.10, 1.17, u.y + w)
    black = (1 - tail) * (smoothstep(.36, .27, q.z + w*1.6) if q.y < 0 else smoothstep(.27, .19, q.z + w*1.4))
    return max((1 - tail)*smoothstep(.62, .78, q.z + w), .6*tail*smoothstep(.98, 1.10, u.y + w)), max(bib, belly*(1 - tail), tip), black, 0
def panda(p, n):
    """White, with black limbs, shoulder band, ears and tilted eye patches."""
    q = canon(p); w = n3(q, 5)*.030 + n3(q, 15)*.010
    u = unK(p)
    if u.y < -.36 and u.z > .80:
        dx, dz = abs(q.x) - .102, q.z - 1.08 - .000
        a, b = dx*.80 + dz*.60, dz*.80 - dx*.60          # leaning outwards and down
        return 0, 0, smoothstep(1.10, .88, math.sqrt((a/.056)**2 + (b/.080)**2) + w*1.5) * smoothstep(-.74, -.80, q.y), 0
    band = smoothstep(-.13, -.19, u.y + w) * smoothstep(.215, .24, (p - H).length / HS)      # the nape stays white
    legs = smoothstep(.50, .42, u.z + w) * smoothstep(.10, .17, u.y) * smoothstep(.62, .56, u.y)
    under = smoothstep(.07, .10, abs(u.x)) if u.z > .32 else 1
    return 0, 0, max(band, legs * under), 0
masks = {Fox: fox, Panda: panda}.get(A, kitten)
def fur(p, n):
    nose = smoothstep(.13, .05, (p - Vector(h(0, A.nose[1] + .032, A.nose[2] - .005))).length / HS)
    eyes = min((p - Vector(h(sx * A.eye[0], A.eye[1] - .032, A.eye[2]))).length / HS for sx in (1, -1))
    side, low = abs(p.x - H.x) / HS, (p.z - H.z) / HS
    p = unK(p)
    head = smoothstep(-.36, -.46, p.y) * smoothstep(.78, .86, p.z)
    tail = smoothstep(.57, .68, p.y) * smoothstep(.60, .66, p.z)
    if A is Fox: tail = smoothstep(.57, .68, p.y) * smoothstep(.36, .42, p.z)
    ruff = smoothstep(-.34, -.48, p.y) * smoothstep(.50, .60, p.z) * (1 - head)
    paw = smoothstep(.20, .05, p.z)
    face_ = head * smoothstep(-.62, -.76, p.y)
    cheek = head * smoothstep(.12, .19, side) * smoothstep(.02, -.06, low)
    length = .58 + .42 * tail + .55 * ruff + .22 * cheek - .34 * paw - .36 * face_
    if A in (Mango, Limon): length += .24 * cheek + .24 * ruff + .16 * tail
    if A is Fox: length -= .30 * smoothstep(.34, .22, p.z) + .30 * head * smoothstep(-.17, -.24, (p.y * A.long - H.y) / HS)      # slim legs and muzzle
    if A.fine: length -= .16 * paw      # short hair, so the toes read
    length *= (1 - nose) * (smoothstep(.054, .088, eyes) if A.fine else smoothstep(.052, .115, eyes))
    shade = .62 + .38 * smoothstep(-1, .5, n.z)
    if p.z < .5 and abs(p.x) < .09: shade *= .88
    if A is Limon: length = max(length, .15 * head * (1 - smoothstep(.03, .05, .06 - eyes)))      # no bare muzzle under a coloured face
    return max(0, min(1, length)), shade
fur_mat = material('fur', (1, 1, 1), .85)
body.data.materials.append(fur_mat)
if A.painted:
    import locks
    def masks(p, n):
        """Peach, with broad rust strokes that taper along the coat, and white where the portrait has it."""
        q = canon(p); ax = abs(q.x); w = n3(q, 5)*.045 + n3(q, 13)*.016; u = unK(p); head = u.y < -.36 and (p - H).length < .30*HS
        if head:
            x, y, z = ((p - H)/HS); a = abs(x)
            blaze = smoothstep(.012, -.012, a + w*.25 - (.012 + .020*smoothstep(.13, .05, z) + .075*smoothstep(.02, -.045, z)))*smoothstep(.175, .135, z)
            low = smoothstep(.018, -.018, z + w*.35 + .030 - .10*max(0, a - .10))*smoothstep(.06, -.04, y)
            white = max(blaze*smoothstep(.02, -.05, y), low, smoothstep(-.070, -.105, z + w*.4)*smoothstep(.35, -.05, n.y))
            deep = .40*smoothstep(.05, .16, z) + .30*smoothstep(.10, .18, a)
            st = smoothstep(.015, .005, abs(a - .042 - .16*(z - .09)) + w*.05)*smoothstep(.075, .10, z)*smoothstep(.215, .17, z)
            st = max(st, smoothstep(.016, .005, abs(a - .084 - .30*(z - .10)) + w*.05)*smoothstep(.085, .11, z))
            for at, k, thick in ((.000, .30, .024), (-.050, .16, .019)): st = max(st, smoothstep(thick, thick*.35, abs(z - at - k*(a - .15) + w*.35))*smoothstep(.105, .135, a))
            return deep, white, 0, st*(1 - low*.6)
        tail = smoothstep(.57, .64, q.y)*smoothstep(.60, .66, q.z)
        bib = smoothstep(.50, .05, n.y)*smoothstep(-.20, -.32, q.y + w)*smoothstep(.40, .50, q.z)*smoothstep(.31, .23, ax + w*1.2)
        socks = smoothstep(.36, .28, q.z + w*1.4) if q.y < 0 else smoothstep(.17, .12, q.z + w)
        belly = smoothstep(-.35, -.75, n.z)*smoothstep(.62, .54, q.z); white = max(bib, socks, belly*(1 - tail))
        run = q.y*1.0 + q.z*(.8 if tail > .5 else .45); st = smoothstep(.10, .45, math.sin(run*23 + w*30 + 2.2*n3(q, 2.1, 7)))
        return .10 + .45*smoothstep(.60, .78, q.z + w), white, 0, st*smoothstep(.30, .40, q.z)
paint(body, masks, fur)
if A.painted:
    MUZZLE = Vector(h(0, -.27, -.03)); spine_ = [Vector(p) for p in TAIL]
    def flow(p, n):
        """Which way the hair lies, how much it stands, how long and how wide a lock is."""
        q = (p - H)/HS; u = unK(p)
        if q.length < .30 and u.y < -.34 and not (q.z < -.105 and q.y > -.17):
            face_ = (p - MUZZLE).length/HS; eye_ = min((p - Vector(h(sx*A.eye[0], A.eye[1], A.eye[2]))).length/HS for sx in (1, -1)); cheek_ = smoothstep(.10, .17, abs(q.x))*smoothstep(.03, -.05, q.z); d = (p - MUZZLE).normalized() + Vector((0, .25, -.75*cheek_ + (.35 if q.z > .06 else 0)))
            back = smoothstep(-.02, .10, q.y); long = .032 + .035*smoothstep(.10, .24, face_) + .135*cheek_ + .075*back
            return (d, .10 + .30*cheek_ + .14*back, 0 if face_ < .075 or eye_ < .066 else long, .014 + .010*smoothstep(.12, .25, face_) + .012*cheek_)
        if u.y > .52 and u.z > .55:      # the plume
            i = min(range(4), key=lambda k: ((spine_[k] + spine_[k+1])/2 - p).length); d = (spine_[i+1] - spine_[i]).normalized(); return d*1.0 + n*.05, .55, .27, .044
        if u.z < .16: return Vector((0, .3, -1)), .08, .030, .018
        if u.z < .44 and (u.y < -.2 or u.y > .2): return Vector((0, .35, -1)), .14, .070 + .08*smoothstep(.22, .42, u.z), .032
        ruff_ = smoothstep(-.16, -.36, u.y)*smoothstep(.42, .55, u.z)
        if n.z < -.5: return Vector((0, .5, -.8)), .22, .085, .034
        return Vector((p.x*.9*ruff_, 1 - 1.25*ruff_, -.45 - 1.0*ruff_)), .24 + .20*ruff_, .155 + .115*ruff_, .036 + .010*ruff_
    coat_locks, lock_owner = locks.grow(body, masks, fur, flow, 4200, material('locks', (1, 1, 1), .85))

if NAME in ('mango', 'limon'): stage('coat', NAME)
# ---------- face pieces ----------
pink, dark = material('pink', (.86, .36, .36)), material('dark', (.018, .012, .02), .25)
white, iris = material('shine', (1, 1, 1), .1), material('iris', A.eyes, .15)
rigid = []
ex, ey, ez = A.eye
for x, side in ((1, 'L'), (-1, 'R')):
    c, yaw = h(x*ex, ey, ez), x * .34
    R = A.eye_r * HS; k = A.eye_r / .058 * HS
    rigid += [(ball_object('eyeDark' + side, c, R, dark), 'eye' + side),
              (cap('iris' + side, c, R * 1.012, .99 if A in (Mango, Limon) else .80, iris, yaw=yaw), 'eye' + side),
              (cap('pupil' + side, c, R * 1.028, A.pupil[0], dark, (A.pupil[1], 1), yaw=yaw), 'eye' + side)]
    rigid.append((shine('shineA' + side, c, R, (.019, -.0545, .025), .0135 * k, white, yaw), 'eye' + side))
    rigid.append((shine('shineB' + side, c, R, (-.016, -.058, -.018), .0068 * k, white, yaw), 'eye' + side))
    if A.painted:
        rim, skin_ = locks.almond('eye' + side, c, R, x, yaw, 1.02, .74, .54, .14, fur_mat, material('liner', (.10, .035, .030), .5), lambda o: paint(o, masks, fur)); rigid += [(rim, 'head'), (skin_, 'head')]
    lid = cap('lid' + side, c, R * (1.085 if A.painted else 1.09), 1.42 if A.painted else 1.26 if A.fine else 1.45, fur_mat, yaw=yaw, pitch=-2.25, segs=24)
    paint(lid, lambda p, n: (.2, 0, 0, 0) if A.painted else A.lid, lambda p, n: (0, .96 if A.painted else .82))
    rigid.append((lid, 'lid' + side))
    base = h(x*A.ear_at[0], *A.ear_at[1:])
    EW, EH, LEAN, ROUND = A.ear[0]*HS, A.ear[1]*HS, A.ear[2], A.ear[3]
    outer = ear('ear' + side, base, EW, EH, x, LEAN, .32, fur_mat, rounded=ROUND)
    # A fox shows orange from the front and black behind.
    paint(outer, (lambda p, n: (1, 0, max(smoothstep(-.1, .3, n.y), smoothstep(.70, .85, (p.z - base[2]) / EH)), 0)) if A is Fox else lambda p, n: (1, 0, 1, .15), lambda p, n: (.22, .9))
    rigid += [(outer, 'ear' + side), (ear('earIn' + side, base, EW, EH, x, LEAN, .32, dark if A is Panda else pink, True, ROUND), 'ear' + side)]
    if A.painted:      # hair along the back and the edge of the ear
        up_ = Matrix.Rotation(LEAN*x, 3, 'Y') @ Vector((0, .10, 1))
        ear_locks, _ = locks.grow(outer, lambda p, n: (.45, 0, 0, .35*smoothstep(.75, .95, (p.z - base[2])/EH)), lambda p, n: (.3, .95), lambda p, n: (up_ + Vector((p.x - base[0], 0, 0))*2, .07, .070 if n.y > -.2 else 0, .020), 130, coat_locks.data.materials[0], seed=5+x)
        ear_locks.name = 'earLocks' + side; rigid.append((ear_locks, 'ear' + side))
    if A.tufts:      # long pale hairs filling the ear
        v, f = [], []
        turn_ = Matrix.Rotation(.32*x, 3, 'Z') @ Matrix.Rotation(LEAN*x, 3, 'Y')
        if A.fine:
            pick = random.Random(7)
            for i in range(46):       # thin curved hairs from the inner edge
                u = pick.uniform(-1, 1); o = len(v); lean_ = pick.uniform(-.035, .012); tall = pick.uniform(.07, .150)*(1 - .35*abs(u))
                foot_ = Vector((u*.080, -.030 + .012*u*u, pick.uniform(-.005, .02))); w_ = pick.uniform(.0028, .0046)
                for k in range(5):
                    t = k/4; c_ = foot_ + Vector((lean_*t*2 - u*.035*t*t, -.030*math.sin(t*2.4), tall*t - .018*t*t))
                    for d_ in (-1, 1): v.append(Vector(base) + turn_ @ ((c_ + Vector((d_*w_*(1 - .9*t), 0, 0))) * HS))
                f += [(o+2*k, o+2*k+1, o+2*k+3, o+2*k+2) for k in range(4)]
        for i in range(0 if A.fine else 9):
            u = (i - 4) / 4; o = len(v)
            foot_, end = Vector((u*.075, -.030, .0)), Vector((u*.050 - .030, -.055 - .012*(i % 2), .125 - .05*abs(u) + .02*(i % 3)))
            for q in (foot_ + Vector((-.016, 0, 0)), foot_ + Vector((.016, 0, 0)), foot_.lerp(end, .55) + Vector((-.010, -.010, 0)), foot_.lerp(end, .55) + Vector((.010, -.010, 0)), end):
                v.append(Vector(base) + turn_ @ (q * HS))
            # The cream material is double-sided. Reversed duplicates break glTF mesh validation.
            f += [(o, o+1, o+3, o+2), (o+2, o+3, o+4)]
        rigid.append((mesh_object('tuft' + side, v, f, material('cream', (.96, .86, .72), .9)), 'ear' + side))
nose = ball_object('nose', h(*A.nose), big(*A.nose_r), material(A.nose_mat[0], A.nose_mat[1]))
if A.fine:       # wide on top, pointed below, with two nostrils
    c0 = Vector(h(0, -.262, -.030))
    if A.painted: c0.y = min(c0.y, body.ray_cast(Vector((0, -3, c0.z)), Vector((0, 1, 0)))[1].y + .006); 
    bpy.data.objects.remove(nose); nose = ball_object('nose', c0, (.036*HS, .020*HS, .022*HS), material(A.nose_mat[0], A.nose_mat[1]))
    for q in nose.data.vertices:
        d = (q.co - c0) / HS; low_ = smoothstep(.006, -.022, d.z); q.co.x = d.x*HS*(1 - .72*low_); q.co.z += -.004*HS*low_ + .004*HS*smoothstep(.012, .034, abs(d.x)); q.co.y += .010*HS*smoothstep(.014, .036, abs(d.x))
    for x in (1, -1): rigid.append((ball_object('nostril%d' % x, (x*.0165*HS, c0.y - .0145*HS, c0.z - .0035*HS), big(.0062, .0040, .0036), dark, .2), 'head'))
    v = []; f = []
    for i in range(6):
        t = i/5
        for d_ in (-1, 1): v.append(Vector((d_*.0022*HS, c0.y - (.0175 - .010*t)*HS, c0.z - (.022 + .026*t)*HS)))
    f = [(2*i, 2*i+1, 2*i+3, 2*i+2) for i in range(5)]; rigid.append((mesh_object('philtrum', v, f, dark), 'head'))
if A.tongue: rigid.append((ball_object('tongue', h(0, -.236, -.103), big(.014, .016, .013), pink, .3), 'head'))
rigid.append((nose, 'head'))
for x in (1, -1):
    pts = [Vector(h(x*t*.045, A.nose[1] - .010 + t*t*.022, A.nose[2] - .048 - .017*math.sin(t*math.pi))) for t in [i/8 for i in range(9)]]
    if A.fine: pts = [Vector(h(x*t*.062, -.2705 + .040*t*t, -.078 - .017*math.sin(t*math.pi*.95) + .034*t*t)) for t in [i/8 for i in range(9)]]
    if A is Fox: pts = [Vector(h(x*(.006 + t*.050), -.352 + t*.150, -.098 + .012*t*t)) for t in [i/8 for i in range(9)]]
    if A.painted:      # the line of a smile, laid on the muzzle itself
        pts = []
        for i in range(9):
            t = i/8; q = Vector(h(x*t*.044, -.6, -.082 - .014*math.sin(t*math.pi*.9) + .016*t*t)); hit, at, *_ = body.ray_cast(q, Vector((0, 1, 0))); pts.append(at + Vector((0, -.001, 0)))
    v, f = [], []
    for p in pts:
        for k in range(5): v.append(p + Vector((0, math.cos(k*1.257)*.0042, math.sin(k*1.257)*.0042)))
    for i in range(8):
        for k in range(5): f.append((i*5+k, i*5+(k+1)%5, i*5+5+(k+1)%5, i*5+5+k))
    rigid.append((mesh_object('mouth%d' % x, v, f, dark), 'head'))
fwd = A.nose[1] + .252
if A.fine: rigid.append((whiskers([(h(x*(.066 + .010*i), -.255 + .010*i, -.060 - (i % 3)*.013), h(x*(.33 - .025*(i // 3)), -.20 + .03*(i % 3), .015 - i*.026)) for x in (1, -1) for i in range(5)] + [(h(x*.075, -.196, .092), h(x*(.13 + .03*i), -.22, .20 - .02*i)) for x in (1, -1) for i in range(2)], white, True), 'head'))
elif A.whiskers: rigid.append((whiskers([(h(x*(.07 + fwd*.25), -.22 + fwd*.7, -.055 - i*.014), h(x*.33, -.17 + fwd*.5 + i*.02, -.015 - i*.05)) for x in (1, -1) for i in range(3)], dark if A is Fox else white), 'head'))

if NAME in ('mango', 'limon'): stage('face', NAME)
# ---------- skeleton ----------
bones = {
 'root': ((0, 0, 0), (0, 0, .15), None, False),
 'hips': ((0, .30, .62), (0, .50, .64), 'root', True),
 'spine': ((0, .30, .62), (0, .02, .62), 'hips', True),
 'chest': ((0, .02, .62), (0, -.36, .66), 'spine', True),
 'neck': ((0, -.34, .70), (0, -.50, .89), 'chest', True),
 'head': ((0, -.50, .89), (0, -.83, .98), 'neck', True)}
for i in range(4): bones['tail%d' % (i+1)] = (TAIL[i], TAIL[i+1], 'tail%d' % i if i else 'hips', True)
KEEP = set(k for k in bones if k.startswith('tail'))
for x, S in ((1, 'L'), (-1, 'R')):
    bones['ear'+S] = (h(x*A.ear_at[0], *A.ear_at[1:]), h(x*.19, .015, .36), 'head', True)
    c = h(x*ex, ey, ez)
    bones['eye'+S] = (c, (c[0], c[1]-.1, c[2]), 'head', True)
    bones['lid'+S] = (c, (c[0], c[1]-.1, c[2]), 'head', True)
    bones['arm'+S] = ((x*.135, -.36, .60), (x*.133, -.325, .37), 'chest', True)
    bones['fore'+S] = ((x*.133, -.325, .37), (x*.13, -.375, .11), 'arm'+S, True)
    bones['paw'+S] = ((x*.13, -.375, .11), (x*.13, -.47, .035), 'fore'+S, True)
    bones['thigh'+S] = ((x*.135, .38, .60), (x*.15, .285, .355), 'hips', True)
    bones['shin'+S] = ((x*.15, .285, .355), (x*.15, .47, .195), 'thigh'+S, True)
    bones['foot'+S] = ((x*.15, .47, .195), (x*.15, .39, .045), 'shin'+S, True)
    bones['pawCtl'+S] = (*bones['paw'+S][:2], 'root', False)
    bones['footCtl'+S] = (*bones['foot'+S][:2], 'root', False)
for k, (a, b, parent, deform) in list(bones.items()):
    if k[:3] not in ('ear', 'eye', 'lid') and k not in KEEP: bones[k] = (tuple(K(a)), tuple(K(b)), parent, deform)
rig = Rig(bones)
for o, _ in rigid: o.select_set(False)
FACE = [b for b in bones if b[:3] in ('ear', 'eye', 'lid')]
for b in FACE: rig.o.data.bones[b].use_deform = False    # keep skin weights off face controls
rig.skin(body)
if A.painted: locks.hang(coat_locks, lock_owner, body, rig.o)
for b in FACE: rig.o.data.bones[b].use_deform = True
for o, b in rigid: rig.attach(o, b)
for S in 'LR':
    rig.ik('fore'+S, 'pawCtl'+S); rig.follow('paw'+S, 'pawCtl'+S)
    rig.ik('shin'+S, 'footCtl'+S); rig.follow('foot'+S, 'footCtl'+S)

import gear
gear.dress(body, rig, K((0, -.455, .815)), (0, -.55, .84), K((0, -.36, .62)).y, K((0, -.36, .62)).z, h(0, -.01, .215), .115*HS, K((0, -.80, 0)), .040, medallion=A is Mango)

if NAME in ('mango', 'limon'): stage('rig-and-gear', NAME)
# ---------- movement ----------
sin, cos, pi, TAU = math.sin, math.cos, math.pi, 2 * math.pi
def plant(kind, S, x=0, y=0, z=0, pitch=0):
    """Put the sole at an offset from rest. Pitch rolls the foot over its toes."""
    name = {'f': 'paw', 'h': 'foot'}[kind]
    if z > .2: z *= SQUEEZE * 1.1034      # shorter legs reach lower
    head, tail = Vector(bones[name+S][0]), Vector(bones[name+S][1])
    arm_ = Matrix.Rotation(pitch, 3, 'X') @ (head - tail)
    rig.turn(name + 'Ctl' + S, x=pitch)
    rig.shift(name + 'Ctl' + S, Vector((x, y, z)) + tail + arm_ - head)
def tail(base=0, curl=0, sway=0, t=0, k=1, lag=.7):
    for i in range(4): rig.turn('tail%d' % (i+1), x=(base if i == 0 else curl)*A.tail_k, z=sway * sin(TAU*t*k - i*lag))
def lids(a):
    for S, x in (('L', 1), ('R', -1)):
        rig.turn('lid'+S, x=a * (1.36 if A.painted else 2.25))
        # It comes down over the upper rim and stops on the lower one, which stays as the dark line of a closed eye.
        if A.painted: rig.shift('lid'+S, Vector((x*sin(.34), -cos(.34), 0)) * .13*A.eye_r*HS*smoothstep(0, .3, a))
def ears(a=0, flick=0):
    rig.turn('earL', x=a + flick, y=abs(a)*.6); rig.turn('earR', x=a, y=-abs(a)*.6)
def blink(t, at=.5, w=.022): return max(0, 1 - abs(t - at) / w)
def look(x=0, z=0, y=0): rig.turn('neck', x=x*.4, z=z*.4); rig.turn('head', x=x*.6, z=z*.6, y=y)
def breathe(t, k=1, a=1): rig.turn('chest', x=.012*a*sin(TAU*t*k))
def stand_feet():
    for S in 'LR': plant('f', S); plant('h', S)

def idle(t):
    stand_feet(); breathe(t, 2)
    rig.shift('hips', (.012*sin(TAU*t), 0, -.008 + .005*sin(TAU*2*t)))
    look(.05*sin(TAU*t), .28*sin(TAU*t) * abs(sin(pi*t)), .05*sin(TAU*t))
    tail(.05, .03, .16, t); lids(max(blink(t, .3), blink(t, .72))); ears(flick=.35*blink(t, .55, .03))
def gait(t, phase, stride, lift, duty):
    """Foot path: planted and moving straight back, then lifted forward."""
    u = (t + phase) % 1
    if u < duty: return -stride/2 + stride*u/duty, 0, .55*smoothstep(.72*duty, duty, u)
    v = (u - duty) / (1 - duty)
    e = v*v*(3-2*v)
    return stride/2 - stride*e, lift*sin(pi*v), .55*(1-smoothstep(0, .35, v)) - .30*sin(pi*v)
def walk(t):
    for kind, S, ph in (('h', 'L', 0), ('f', 'L', .25), ('h', 'R', .5), ('f', 'R', .75)):
        y, z, p = gait(t, ph, .34, .085, .64); plant(kind, S, 0, y, z, p)
    rig.shift('hips', (.016*sin(TAU*t), 0, -.022 + .010*cos(TAU*2*t)))
    rig.turn('hips', z=.055*sin(TAU*t), y=.035*cos(TAU*t)); rig.turn('spine', z=-.06*sin(TAU*t)); rig.turn('chest', z=-.03*sin(TAU*t), y=-.03*cos(TAU*t), x=.015*sin(TAU*2*t))
    look(.05 + .025*sin(TAU*2*t + .6), .03*sin(TAU*t)); tail(-.05, .04, .12, t); lids(.04)
def run(t):
    for kind, S, ph in (('h', 'L', 0), ('h', 'R', .10), ('f', 'L', .46), ('f', 'R', .58)):
        y, z, p = gait(t, ph, .54, .15, .34); plant(kind, S, 0, y, z, p*1.2)
    c = sin(TAU*t)
    rig.shift('hips', (0, 0, -.045 + .050*sin(TAU*t + 1.2)))
    rig.turn('hips', x=.16*c); rig.turn('spine', x=-.24*c); rig.turn('chest', x=-.08*c); look(.10 + .16*c)
    tail(-.75, .10, .05, t); ears(-.3)
def crouch_pose(a, wiggle=0):
    stand_feet()
    rig.shift('hips', (.02*wiggle, .035*a, -.15*a)); rig.turn('hips', z=.09*wiggle)
    rig.turn('spine', x=.10*a); rig.turn('chest', x=.04*a); look(-.20*a); tail(-.7*a, .06, .22*a, .25 + wiggle*.1); ears(.12*a)
def crouch(t):
    crouch_pose(smoothstep(0, .4, t), sin(TAU*3*t) * smoothstep(.35, .5, t) * smoothstep(1, .85, t))
def air_pose(a):
    """a: -1 rising and stretched, 1 reaching down to land"""
    up = max(0, -a); dn = max(0, a)
    for S in 'LR':
        plant('f', S, 0, -.20*up - .15*dn, .20*up + .02*dn, -.7*up - .1*dn)
        plant('h', S, 0, .26*up - .10*dn, .10*up + .16*dn, .9*up + .1*dn)
    rig.turn('hips', x=-.20*up + .22*dn); rig.turn('spine', x=-.05*up - .10*dn); look(.12*up + .18*dn)
    tail(-.55*up + .15*dn, .10, .08, .2); ears(-.25)
def jump(t): air_pose(-cos(pi*smoothstep(.05, .95, t)))
def fall(t):
    air_pose(.75 + .1*sin(TAU*t)); tail(.25, -.05, .3, t)
def land(t):
    a = smoothstep(0, .18, t) * smoothstep(1, .35, t)
    crouch_pose(a); rig.turn('hips', x=.10*a*(1-t)); lids(.35*a)
def sit_pose(t=0):
    rig.shift('hips', (0, -.075, -.385 + DROP)); rig.turn('hips', x=-.42); rig.turn('spine', x=-.06); rig.turn('chest', x=-.02)
    rig.turn('neck', x=.27); rig.turn('head', x=.21)
    for S, x in (('L', 1), ('R', -1)):
        plant('f', S, 0, .01, 0); plant('h', S, x*(.075), -.155, .078, 1.02)
    for i, (rx, rz) in enumerate(A.sit_tail): rig.turn('tail%d' % (i+1), x=rx, z=rz)
def sit(t):
    sit_pose(); rig.turn('chest', x=-.02 + .014*sin(TAU*2*t))
    rig.turn('head', x=.21 + .04*sin(TAU*t), z=.30*sin(TAU*t)*abs(sin(pi*t)), y=.06*sin(TAU*t))
    rig.turn('tail4', x=A.sit_tail[3][0], z=A.sit_tail[3][1] + .30*sin(TAU*2*t)); lids(max(blink(t, .28), blink(t, .66))); ears(flick=.3*blink(t, .5, .03))
def groom(t):
    sit_pose(); k = smoothstep(0, .12, t) * smoothstep(1, .88, t); lick = sin(TAU*5*t)
    plant('f', 'L', -.03*k, -.05*k + .065, .56*k + .025*lick*k, -.9*k)
    rig.turn('neck', x=.40 + .10*k); rig.turn('head', x=.30 + .22*k + .10*lick*k, z=.18*k, y=.12*k); lids(.72*k)
def loaf_pose(t):
    rig.shift('hips', (0, .03, -.375 + DROP)); rig.turn('spine', x=.01)
    for S, x in (('L', 1), ('R', -1)):
        plant('f', S, -x*.03, -.03, .01, .1); plant('h', S, x*.045, -.17, .052, 1.15)
    for i, (rx, rz) in enumerate(A.loaf_tail): rig.turn('tail%d' % (i+1), x=rx, z=rz)
def lounge(t):
    """The pose of the portrait: lying down, front paws ahead, head high, the plume round the side."""
    b = sin(TAU*2*t); rig.shift('hips', (0, .05, -.385 + DROP)); rig.turn('hips', x=-.05); rig.turn('spine', x=-.08); rig.turn('chest', x=-.10 + .012*b)
    for S, x in (('L', 1), ('R', -1)): plant('f', S, x*.01, -.17, 0); plant('h', S, x*.07, -.13, 0, .06)
    rig.turn('neck', x=.10); rig.turn('head', x=.10 + .03*sin(TAU*t), z=.26*sin(TAU*t)*abs(sin(pi*t)), y=.05*sin(TAU*t))
    for i, (rx, rz) in enumerate(((-.98, .85), (-.10, 1.0), (.02, 1.0), (.05, .8))): rig.turn('tail%d' % (i+1), x=rx, z=rz + (.22*sin(TAU*2*t) if i == 3 else 0))
    lids(max(blink(t, .31), blink(t, .74))); ears(flick=.3*blink(t, .55, .03))
def sleep(t):
    """Curled on one side: spine bends round, tail wraps to the nose."""
    b = sin(TAU*t)
    rig.shift('hips', (.10, .02, -.37 + DROP)); rig.turn('hips', z=-.35, y=.18); rig.turn('spine', z=.62, x=.012*b); rig.turn('chest', z=.70, x=.03 + .015*b)
    rig.turn('neck', z=.45, x=.12); rig.turn('head', z=.35, x=.05, y=.12)
    for S, x in (('L', 1), ('R', -1)):
        plant('f', S, .24 - x*.04, .12, .015, .1); plant('h', S, .20 - x*.03, -.20, .050, 1.0)
    for i, (rx, rz) in enumerate(A.sleep_tail): rig.turn('tail%d' % (i+1), x=rx, z=rz)
    lids(1); ears(.10)
def type_(t):
    loaf_pose(t); breathe(t, 2); rig.turn('neck', x=.22); rig.turn('head', x=-.02 + .07*sin(TAU*2*t), z=.12*sin(TAU*t)); lids(blink(t, .5))
def think(t):
    sit_pose(); rig.turn('head', x=.18, z=.18, y=.30*sin(pi*t)); lids(blink(t, .4, .05)); rig.turn('tail4', z=.45 + .3*sin(TAU*t))
def sad(t):
    sit_pose(); rig.turn('chest', x=.05 + .02*sin(TAU*t)); rig.turn('neck', x=.50 if A.painted else .68); rig.turn('head', x=(.32 if A.painted else .46) + .03*sin(TAU*t)); lids(.46 + .5*blink(t, .5, .06)); ears(.55)
def win(t):
    hop = abs(sin(TAU*t)); a = 1 - hop
    for S in 'LR': plant('f', S, 0, -.03*hop, .29*hop, -.3*hop); plant('h', S, 0, .03*hop, .20*hop, .4*hop)
    rig.shift('hips', (0, 0, .22*hop - .10*a)); rig.turn('hips', x=-.10*hop, z=.12*sin(TAU*t)); look(-.15*hop); tail(.10, .02, .35, t, 2); lids(.12)
def play(t):
    """High five: paw up beside the face, a push to the glass, a happy squint."""
    sit_pose(); k = smoothstep(0, .2, t) * smoothstep(1, .82, t); hit = smoothstep(.34, .44, t) * smoothstep(.66, .52, t)
    plant('f', 'R', A.five[0]*k, -.13*k - .12*hit + .01, (A.five[1] + .06*hit)*k, -1.35*k)
    rig.turn('chest', y=.10*k); rig.turn('head', x=.20 - .06*k, y=-.16*k, z=.10*k); lids(.55*hit); ears(.12*hit)
def turn(t):
    """One full circle after the tail. The browser turns the body, the paws step round with it."""
    for kind, S, ph in (('f', 'L', 0), ('h', 'R', .1), ('f', 'R', .5), ('h', 'L', .6)):
        a, z, p = gait(4*t, ph, .18, .06, .60); plant(kind, S, -a if kind == 'f' else a*.62, 0, z)
    rig.shift('hips', (0, 0, -.035 + .012*sin(TAU*8*t))); rig.turn('hips', y=-.05); rig.turn('spine', z=.26); rig.turn('chest', z=.22)
    look(.06, .60, .08); ears(.1)
    for i in range(4): rig.turn('tail%d' % (i+1), x=-.12, z=-.30 + .08*sin(TAU*4*t - i))
def beg(t):
    """Sitting tall on the two back paws, front paws folded, looking around."""
    k = smoothstep(0, .14, t) * smoothstep(1, .87, t); q = 1 - k; bob = sin(TAU*3*t)
    sit_pose(); rig.shift('hips', (0, -.075, -.385 + DROP + (A.beg_lift + .09)*k))
    base = (-.42, -.06, .27, .21, A.sit_tail[0][0])
    rig.turn('hips', x=base[0]*q - 1.08*k, y=.03*sin(TAU*t)*k); rig.turn('spine', x=base[1]*q - .14*k); rig.turn('chest', x=-.04 + .02*bob*k)
    rig.turn('neck', x=base[2]*q + .58*k); rig.turn('head', x=base[3]*q + (.62 + .04*bob)*k, z=.34*sin(TAU*t)*k, y=.10*sin(TAU*2*t)*k)
    for S, x in (('L', 1), ('R', -1)): plant('f', S, -x*.035*k, .01*q + .17*k, (.62 + .025*sin(TAU*3*t + x))*k, .95*k)
    rig.turn('tail1', x=base[4]*q + A.beg_tail*k, z=A.sit_tail[0][1] + .15*sin(TAU*2*t)*k); lids(max(blink(t, .35), blink(t, .7)))
def bat(t):
    k = max(0, sin(TAU*2*t)) ** .7; stand_feet()
    rig.shift('hips', (0, .04, -.10)); rig.turn('spine', x=.10); plant('f', 'R', .05*sin(TAU*2*t), -.20*k, .16*k, -.6*k)
    look(.35, -.14*sin(TAU*2*t)); tail(-.2, .1, .4, t, 2); ears(-.1)
def scratch(t):
    a = sin(TAU*3*t)
    for S in 'LR': plant('h', S, 0, -.02)
    rig.shift('hips', (0, .02, -.10)); rig.turn('hips', x=-.62); rig.turn('spine', x=-.22); rig.turn('chest', x=-.05); look(.32)
    plant('f', 'L', 0, -.10, .47 + .08*a, -1.0); plant('f', 'R', 0, -.10, .47 - .08*a, -1.0); tail(.5, .08, .2, t)
def piano(t):
    sit_pose(); a, b = max(0, sin(TAU*4*t)), max(0, -sin(TAU*4*t))
    plant('f', 'L', 0, -.12, .26 + .07*a, -.5); plant('f', 'R', 0, -.12, .26 + .07*b, -.5)
    rig.turn('head', x=.34 + .06*sin(TAU*2*t), y=.10*sin(TAU*t)); lids(.35)
def stretch(t):
    k = smoothstep(0, .3, t) * smoothstep(1, .72, t)
    for S in 'LR': plant('f', S, 0, -.20*k, 0, 0); plant('h', S)
    rig.shift('hips', (0, .05*k, .02*k)); rig.turn('hips', x=.36*k); rig.turn('spine', x=.12*k); rig.turn('chest', x=-.05*k); look(-.60*k); tail(.35*k, .05, .1, t); lids(.9*k)

def sniff(t):
    """Nose to the ground, following a trail."""
    k = smoothstep(0, .12, t) * smoothstep(1, .88, t); q = sin(TAU*9*t)
    stand_feet(); rig.shift('hips', (.03*sin(TAU*t)*k, -.02*k, -.05*k)); rig.turn('hips', x=.10*k); rig.turn('spine', x=.16*k); rig.turn('chest', x=.14*k)
    for S in 'LR': plant('f', S, 0, -.10*k, 0)
    rig.turn('neck', x=.50*k, z=.24*sin(TAU*2*t)*k); rig.turn('head', x=(-.12 + .035*q)*k, z=.18*sin(TAU*2*t)*k); tail(0, 0, .18, t, 2); ears(-.12*k)
def dig(t):
    """Front paws take turns throwing earth back."""
    k = smoothstep(0, .12, t) * smoothstep(1, .88, t)
    for S in 'LR': plant('h', S)
    rig.shift('hips', (0, .02*k, .01*k)); rig.turn('hips', x=.20*k); rig.turn('spine', x=.16*k); rig.turn('chest', x=.05*k)
    for S, ph in (('L', 0), ('R', .5)):
        u = 4*t + ph; plant('f', S, 0, (-.16 + .10*cos(TAU*u))*k, (.055 + .055*sin(TAU*u))*k, -.5*k)
    rig.turn('neck', x=.42*k); rig.turn('head', x=(.12 + .06*sin(TAU*8*t))*k); tail(.4, .1, .35, t, 2); ears(-.1*k)
def munch(t):
    """Sitting with a bamboo stem held in both paws."""
    sit_pose(); c = sin(TAU*4*t)
    rig.shift('hips', (0, -.02, -.335 + DROP)); rig.turn('hips', x=-.80); rig.turn('spine', x=.02); rig.turn('chest', x=.10)
    for S, x in (('L', 1), ('R', -1)):
        plant('h', S, x*.13, -.36, .10, 1.75); plant('f', S, -x*(.03 if S == 'L' else .07), .02, .93 if S == 'L' else .80, -1.1)
    rig.turn('neck', x=.42); rig.turn('head', x=.34 + .045*c, z=.10*sin(TAU*t)); lids(max(.18, blink(t, .6)))
def roll(t):
    """Tucked in, one full turn over the back."""
    loaf_pose(t); c = .315; a = TAU*smoothstep(.10, .90, t) + .16*sin(TAU*t); over = (1 - cos(a))/2      # 1 when upside down
    rig.turn('root', y=a); rig.shift('root', (-c*sin(a), 0, c - c*cos(a) - .10*over)); rig.turn('chest', x=.25*over); rig.turn('neck', x=.10 + 1.0*over); rig.turn('head', x=-.70*over); lids(.6*over)

# ---------- the adventure: one pose can also melt into another
def keep(): return {p.name: (p.location.copy(), p.rotation_quaternion.copy()) for p in rig.o.pose.bones}
def rest():
    for p in rig.o.pose.bones: p.location = (0, 0, 0); p.rotation_quaternion = (1, 0, 0, 0)
def melt(first, second, k):
    rest(); first(); a = keep(); rest(); second(); b = keep()
    for p in rig.o.pose.bones: p.location = a[p.name][0].lerp(b[p.name][0], k); p.rotation_quaternion = a[p.name][1].slerp(b[p.name][1], k)
def sneak(t):
    """Belly low, one careful paw at a time, eyes on the prey."""
    for kind, S, ph in (('h', 'L', 0), ('f', 'L', .25), ('h', 'R', .5), ('f', 'R', .75)):
        y, z, p = gait(t, ph, .26, .060, .74); plant(kind, S, 0, y, z, p*.8)
    rig.shift('hips', (.010*sin(TAU*t), .02, -.125 + .006*cos(TAU*2*t))); rig.turn('hips', z=.05*sin(TAU*t), x=.03); rig.turn('spine', z=-.05*sin(TAU*t), x=.05)
    rig.turn('chest', y=-.05*cos(TAU*t), x=.04); rig.turn('neck', x=.26); rig.turn('head', x=-.30, z=.03*sin(TAU*t)); tail(-.75, .05, .10, t); ears(-.16); lids(.10)
def pounce(t):
    """Wind up, one clean arc, both front paws down together."""
    wind = smoothstep(0, .16, t) * smoothstep(.34, .26, t); fly = smoothstep(.28, .40, t) * smoothstep(.82, .70, t); u = max(0, min(1, (t - .28)/.48)); arc = 4*u*(1-u)
    down = smoothstep(.74, .80, t) * smoothstep(1, .86, t); a = max(wind, .8*down)
    crouch_pose(a, sin(TAU*9*t)*wind*.8)
    for S in 'LR':
        plant('f', S, 0, (-.12*fly)*(1 - .3*u), .36*arc*(1 - .15*u) + .30*fly*(1 - u)**2, -.6*fly*(1 - u)); plant('h', S, 0, .20*fly*(1 - u) - .10*fly*u, .34*arc, .7*fly*(1 - u))
    rig.shift('hips', (0, .035*a, -.15*a + .38*arc)); rig.turn('hips', x=(-.30 + .60*u)*fly); rig.turn('spine', x=.10*a - .06*fly); look(-.20*a + (.30 - .30*u)*fly); tail(-.7*a - .4*fly, .06, .1, t); ears(-.2*fly + .12*a)
def climb(t):
    """Upright against a wall. The page moves the body up."""
    rig.turn('root', x=-1.36); rig.shift('root', (0, .30, .72))
    for kind, S, ph in (('h', 'L', 0), ('f', 'R', .08), ('h', 'R', .5), ('f', 'L', .58)):
        y, z, p = gait(t, ph, .30, .055, .62); plant(kind, S, 0, y, z, p*.5)
    rig.shift('hips', (.02*sin(TAU*t), 0, -.03)); rig.turn('hips', z=.10*sin(TAU*t)); rig.turn('spine', z=-.12*sin(TAU*t)); rig.turn('neck', x=.55); rig.turn('head', x=.30, z=.06*sin(TAU*t)); tail(-.5, .05, .22, t); ears(-.1)
def head_down(k, dip=0, bow=1):
    stand_feet(); rig.shift('hips', (0, .05*k, -.055*k)); rig.turn('hips', x=.13*k*bow); rig.turn('spine', x=.12*k); rig.turn('chest', x=.20*k)
    for S, x in (('L', 1), ('R', -1)): plant('f', S, x*.03*k, -.03*k)
    rig.turn('neck', x=.50*k); rig.turn('head', x=(-.34 + dip)*k)
def eat(t):
    """Small bites, a chew with the head a little up."""
    bite = max(0, sin(TAU*2*t)); head_down(1, -.12*(1 - bite) + .05*sin(TAU*8*t)*(1 - bite)); tail(-.05, .05, .14, t); ears(.06); lids(.30)
def drink(t):
    """Quick laps, eyes half closed."""
    head_down(1, .035*sin(TAU*8*t)); tail(-.10, .04, .10, t); lids(max(.35, blink(t, .6, .06))); ears(.04)
def wake(t):
    """From curled asleep: an ear, an eye, the head, and then sitting up."""
    k = smoothstep(.42, .92, t); melt(lambda: sleep(.2), lambda: sit_pose(), k); rig.o.pose.bones['hips'].location += rig.rest['hips'].inverted() @ Vector((0, 0, .07*sin(pi*k)))
    up = smoothstep(.16, .40, t) * (1 - k)
    if up: rig.turn('neck', x=-.30*up + .12*(1-up), z=.45*(1 - .5*up)); rig.turn('head', x=-.05*up, z=.35*(1 - .7*up), y=.12*(1 - up))
    lids(max(1 - smoothstep(.10, .26, t), blink(t, .36, .035), blink(t, .55, .03))); ears(.10*(1 - up), .5*blink(t, .08, .04) + .4*blink(t, .16, .03))
def greet(t):
    """A slow bow with a squint: how cats say that they come in peace."""
    k = smoothstep(0, .25, t) * smoothstep(1, .78, t); head_down(.55*k, -.25*k, .6); rig.turn('head', x=-.12*k, y=.22*k*sin(TAU*t)); tail(.18, .06, .30, t, 2); lids(max(.62*k, blink(t, .9))); ears(.05)

CLIPS = [('idle', 6, idle), ('walk', 1, walk), ('run', .5, run), ('crouch', .8, crouch), ('jump', .7, jump), ('fall', .8, fall), ('land', .6, land),
 ('sit', 6, sit), ('groom', 4, groom), ('sleep', 4, sleep), ('type', 2, type_), ('think', 2.5, think), ('sad', 4, sad), ('win', 1.2, win),
 ('play', 2, play), ('bat', 1.6, bat), ('scratch', 1.4, scratch), ('piano', 2, piano), ('stretch', 3, stretch), ('turn', 1.6, turn), ('beg', 4, beg)]
if A in (Mango, Limon): CLIPS += [('sneak', 1.6, sneak), ('pounce', 1, pounce), ('climb', 1.2, climb), ('eat', 2, eat), ('drink', 2, drink), ('sniff', 3, sniff), ('wake', 3.6, wake), ('greet', 2, greet)]
if A.painted: CLIPS.append(('lounge', 6, lounge))
CLIPS += [c for c in (('sniff', 3, sniff), ('dig', 2, dig), ('munch', 2, munch), ('roll', 2.4, roll)) if c[0] in A.extra]
if 'munch' in A.extra: # The stem is placed in the munching pose, then carried back to rest with the head.
    munch(.25); bpy.context.view_layer.update()
    moved = rig.o.pose.bones['head'].matrix @ rig.o.data.bones['head'].matrix_local.inverted()
    mouth_ = moved @ Vector(h(0, -.285, -.085))
    stem = [gear.tube('stem', [mouth_ + Vector((.055*q, -.012*abs(q), .075*q)) for q in (-3, -2, -1, 0, .6)], .021, material('bamboo', (.30, .52, .12)), 8)]
    for q in (-2, -.6): stem.append(gear.tube('knot', [mouth_ + Vector((.055*(q+d), -.012*abs(q), .075*(q+d))) for d in (-.08, .08)], .027, material('bamboo2', (.45, .65, .20)), 8))
    for q in (-1.4, -2.4): stem.append(ball_object('leaf', mouth_ + Vector((.055*q + .06, -.02, .075*q)), (.065, .006, .018), material('bamboo', (.30, .52, .12)), .4))
    for o in stem:
        for v in o.data.vertices: v.co = moved.inverted() @ v.co
        o.name = 'prop_munch_%d' % stem.index(o); rig.attach(o, 'head')
    for p in rig.o.pose.bones: p.location = (0, 0, 0); p.rotation_quaternion = (1, 0, 0, 0)
if PREVIEW:
    import preview
    preview.sheet(rig, PREVIEW, NAME, CLIPS)
else:
    if NAME in ('mango', 'limon'): sit(0); stage('pose', NAME)
    if os.environ.get('ONLY'): CLIPS = [c for c in CLIPS if c[0] in os.environ['ONLY'].split(',')]      # a quick build to look at the shape
    for name, sec, fn in CLIPS: rig.clip(name, sec, fn, 1 if sec <= .8 else 2)
    if os.environ.get('BLEND'): bpy.ops.wm.save_as_mainfile(filepath=os.environ['BLEND'], compress=True)      # the editable source
    export(OUT)
    if A.painted: pack(OUT)
    print('EXPORTED', OUT, os.path.getsize(OUT), 'verts', sum(len(o.data.vertices) for o in bpy.data.objects if o.type == 'MESH'))
