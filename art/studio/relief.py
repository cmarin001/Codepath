"""The painted portrait as a character for Blender: a relief with depth and joints whose skin is the painting itself.
Seen from its own viewpoint it is the picture, pixel for pixel. The same places and movements as hosted/public/painting.js.
Check: blender -b --factory-startup -P relief.py -- <portrait.webp> <out folder>"""
import bpy, math, os, sys
import numpy as np
from mathutils import Matrix, Vector
HEAD, NECK, MUZZLE = (520, 245, 178, 172), (505, 400), (562, 300)
EYES = [dict(iris=(490.5, 227, 22.5, 20), x=459, step=13.6, up=(213, 205, 203, 206, 217, 250), low=(213, 239, 247.5, 249.5, 247, 251)),
        dict(iris=(602.5, 238.5, 18, 19.5), x=582, step=8.8, up=(256, 227, 219, 217, 221, 229), low=(257, 255, 258.5, 257.5, 250, 231))]
STILL = dict(yaw=0, pitch=0, roll=0, sink=0, breath=0, tail=0, left=0, right=0, sway=0, wind=0, pawL=0, pawR=0, gx=0, gy=0, shut=0, mood=0)
def ss(a, b, x): t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)
def bump(x, y, cx, cy, r): return np.exp(-(((x-cx)/r)**2 + ((y-cy)/r)**2))
def curve(v, k):
    v = np.array(v, float); i = np.clip(np.floor(k), 0, 4).astype(int); f = np.clip(k-i, 0, 1); a, b, c, d = v[np.maximum(i-1, 0)], v[i], v[i+1], v[np.minimum(i+2, 5)]
    return b + .5*f*(c-a + f*(2*a-5*b+4*c-d + f*(3*(b-c)+d-a)))

class Relief:
    def __init__(self, picture, sad=None, height=1, n=256):
        self.scale = height/768; self.skin = [self.read(p) for p in (picture, sad) if p]
        g = np.linspace(0, 768, n+1); x, y = np.meshgrid(g, g); self.x, self.y = x.ravel(), y.ravel(); i = (np.arange(n)[:, None]*(n+1) + np.arange(n)).ravel()
        me = bpy.data.meshes.new('painted'); me.from_pydata([(0, 0, 0)]*len(self.x), [], np.stack([i, i+n+1, i+n+2, i+1], 1).tolist()); me.polygons.foreach_set('use_smooth', [True]*n*n)
        uv = me.uv_layers.new(name='uv'); at = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', at); uv.data.foreach_set('uv', np.stack([self.x[at]/768, 1-self.y[at]/768], 1).ravel())
        self.image = bpy.data.images.new('painted', 768, 768, alpha=True); self.image.alpha_mode = 'STRAIGHT'
        m = bpy.data.materials.new('painted'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); N = t.nodes.new; tex, glow, clear, mix, end = N('ShaderNodeTexImage'), N('ShaderNodeEmission'), N('ShaderNodeBsdfTransparent'), N('ShaderNodeMixShader'), N('ShaderNodeOutputMaterial')
        tex.image = self.image; tex.extension = 'CLIP'; L = t.links.new; L(tex.outputs[0], glow.inputs[0]); L(tex.outputs[1], mix.inputs[0]); L(clear.outputs[0], mix.inputs[1]); L(glow.outputs[0], mix.inputs[2]); L(mix.outputs[0], end.inputs[0]); self.glow = glow
        me.materials.append(m); self.o = bpy.data.objects.new('painted', me); self.eye = Vector((0, 0, 4)); self.last = None
        # How far each part stands out of the paper.
        x, y = self.x, self.y; d = ((x-HEAD[0])/HEAD[2])**2 + ((y-HEAD[1])/HEAD[3])**2; self.dome = 92*np.sqrt(np.maximum(0, 1-d)) + 44*bump(x, y, *MUZZLE, 48) - 14
        self.depth = 70*bump(x, y, 200, 420, 190) + 80*bump(x, y, 540, 500, 170) + 110*bump(x, y, 200, 660, 150) + 130*bump(x, y, 640, 680, 110) + 55*bump(x, y, 500, 240, 200) + .5*np.maximum(0, self.dome)
        self.pose({**STILL})
    @staticmethod
    def read(path):
        im = bpy.data.images.load(os.path.abspath(path)); a = np.empty(768*768*4, 'f'); im.pixels.foreach_get(a); return a.reshape(768, 768, 4)[::-1].copy()
    def stand(self, foot, eye):
        """foot: the middle of the ground under him. eye: where the painter stood. Seen from there he is exactly the painting."""
        foot, eye = Vector(foot), Vector(eye); mid = foot + Vector((0, 0, .47*768*self.scale)); q = (eye - mid).to_track_quat('Z', 'Y'); self.o.matrix_world = Matrix.LocRotScale(mid, q, None); self.eye = Vector((0, 0, (eye-mid).length)); self.pose(self.now)
    def warp(self, v, time):
        x, y = self.x, self.y; X, Y = x.copy(), y.copy()
        Y -= v['breath']*(3*bump(x, y, 230, 400, 130) + 2.2*bump(x, y, 540, 520, 110)); X -= v['breath']*1.6*bump(x, y, 110, 430, 120)
        w = ss(60, 340, x)*ss(470+x*.28, 560+x*.28, y)*(1-ss(375, 425, x)); X += w*(v['tail']*.35 + v['sway']*np.sin(time*2.1-x*.012)); Y += w*(-v['tail'] + v['sway']*1.6*np.sin(time*2.1-x*.016))
        Y -= v['pawL']*bump(x, y, 602, 672, 62) + v['pawR']*bump(x, y, 708, 652, 58)
        hair = (1-ss(250, 330, x))*(1-ss(300, 560, y)) + bump(x, y, 330, 360, 60) + bump(x, y, 655, 370, 50); X += v['wind']*hair*np.sin(time*1.7+y*.035); Y += v['wind']*hair*.6*np.sin(time*1.3+x*.04)
        l = (1-ss(60, 195, y))*(1-ss(470, 520, x))*ss(330, 370, x); r = (1-ss(70, 185, y))*ss(565, 600, x); X += -l*v['left']*16 + r*v['right']*14; Y += l*abs(v['left'])*9 + r*abs(v['right'])*8
        w = ss(272, 350, x)*(1-ss(330, 505, y + np.maximum(0, x-560)*.15)); c, s = math.cos, math.sin
        hx = (X-HEAD[0])*c(v['yaw']) + self.dome*s(v['yaw']) + HEAD[0] - NECK[0]; hy = (Y-HEAD[1])*c(v['pitch']) + self.dome*s(v['pitch']) + HEAD[1] - NECK[1]
        a = v['roll']; tx, ty = c(a)*hx - s(a)*hy + NECK[0], s(a)*hx + c(a)*hy + NECK[1] + v['sink']; return X + (tx-X)*w, Y + (ty-Y)*w
    def pose(self, v, time=0):
        self.now = v = {**STILL, **v}; X, Y = self.warp(v, time); k = self.scale; far = self.eye.z; u = (far - self.depth*k)/far      # along the painter's line of sight, so depth never shows from there
        self.o.data.vertices.foreach_set('co', np.stack([(X-384)*k*u, (384-Y)*k*u, self.depth*k], 1).ravel()); self.o.data.update(); self.paint(v)
    def paint(self, v):
        key = tuple(round(v[n], 3) for n in ('gx', 'gy', 'shut', 'mood'))
        if key == self.last: return
        self.last = key; a = self.skin[0].copy()
        if v['gx'] or v['gy'] or v['shut'] > .01:
            for e in EYES:
                x0, x1, y0, y1 = int(e['x'])-6, int(e['x']+5*e['step'])+7, min(map(int, e['up']))-28, max(map(int, e['low']))+8; px, py = np.meshgrid(np.arange(x0, x1)+.5, np.arange(y0, y1)+.5)
                cx, cy, rx, ry = e['iris']; q = np.maximum(0, 1-((px-cx)/rx)**2-((py-cy)/ry)**2); sx, sy = px-v['gx']*q, py-v['gy']*q; line = 0*px; k = (px-e['x'])/e['step']
                if v['shut'] > .01:
                    s = v['shut']; up = curve(e['up'], k); low = np.maximum(up, curve(e['low'], k)); lid = up+(low-up)*s; ends = ss(0, .35, k)*(1-ss(4.65, 5, k)); top = up-24; to = up-6*float(ss(0, .15, s)); on = (k > 0) & (k < 5) & (py > top) & (py < lid)
                    sx, sy = np.where(on, px, sx), np.where(on, top+(py-top)*(to-top)/(lid-top), sy); line = np.where((k > 0) & (k < 5), (1-ss(1.2*ends, 2.6*ends+.4, abs(py-lid)))*float(ss(0, .12, s)), 0)
                i, j = np.floor(sx-.5).astype(int), np.floor(sy-.5).astype(int); f, g = (sx-.5-i)[..., None], (sy-.5-j)[..., None]; p = self.skin[0]
                c = (p[j, i]*(1-f)+p[j, i+1]*f)*(1-g) + (p[j+1, i]*(1-f)+p[j+1, i+1]*f)*g; c[..., :3] += (np.array((.29, .11, .08))-c[..., :3])*line[..., None]; a[y0:y1, x0:x1] = c
        if v['mood'] and len(self.skin) > 1:      # mixed with its own coverage, so no pale line appears between the two pictures
            b = self.skin[1]; m = v['mood']; al = a[..., 3:]*(1-m) + b[..., 3:]*m; a = np.concatenate([(a[..., :3]*a[..., 3:]*(1-m) + b[..., :3]*b[..., 3:]*m)/np.maximum(al, 1e-5), al], 2)
        self.image.pixels.foreach_set(a[::-1].astype('f').ravel()); self.image.update()

def over(plate, cat, path):
    """Lays the painted pass over the rendered set. Both are finished pictures, so the set's exposure never touches the painting."""
    a, b = [bpy.data.images.load(p, check_existing=False) for p in (plate, cat)]; n = a.size[0]*a.size[1]*4; p, q = np.empty(n, 'f'), np.empty(n, 'f'); a.pixels.foreach_get(p); b.pixels.foreach_get(q); p, q = p.reshape(-1, 4), q.reshape(-1, 4)
    p[:, :3] = p[:, :3]*(1-q[:, 3:]) + q[:, :3]*q[:, 3:]; a.pixels.foreach_set(p.ravel()); a.filepath_raw = path; a.file_format = 'PNG'; a.save(); [bpy.data.images.remove(i) for i in (a, b)]
def stage(relief, cam, size, samples=16):
    """A scene of its own for the painted pass: no lamps, no tone curve, clear background."""
    sc = bpy.data.scenes.new('painted'); sc.collection.objects.link(relief.o); sc.collection.objects.link(cam) if cam.name not in sc.collection.objects else None; sc.camera = cam; sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = False; sc.cycles.use_adaptive_sampling = False
    sc.render.resolution_x, sc.render.resolution_y = size; sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; sc.view_settings.exposure = 0; sc.view_settings.gamma = 1; sc.render.dither_intensity = 0; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.cycles.transparent_max_bounces = 16
    return sc
def snap(sc, path): sc.render.filepath = path; bpy.ops.render.render(write_still=True, scene=sc.name)

if __name__ == '__main__' and '--' in sys.argv and sys.argv[sys.argv.index('--')-1].endswith('relief.py'):
    source, out = sys.argv[sys.argv.index('--')+1:][:2]; os.makedirs(out, exist_ok=True); r = Relief(source, height=1); cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); r.stand((0, 0, 0), (0, -4, 1.1)); d = r.eye.z; cam.matrix_world = r.o.matrix_world @ Matrix.Translation((0, 0, d)); cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = 2*math.atan(.5/d)
    sc = stage(r, cam, (768, 768), 1); sc.cycles.pixel_filter_type = 'BOX'; sc.cycles.filter_width = .01; snap(sc, os.path.join(out, 'front.png')); a, b = r.skin[0], Relief.read(os.path.join(out, 'front.png')); solid = a[..., 3] > .99; assert solid.sum() > 1e5; e = np.rint(abs(a-b)[solid][:, :3]*255)
    print('PAINTING pixels', int(solid.sum()), 'identical', '%.2f%%' % (100*(e.max(1) == 0).mean()), 'within 2 of 255', '%.2f%%' % (100*(e.max(1) <= 2).mean()), 'mean difference', '%.3f' % e.mean())
    if 'quick' in sys.argv: sys.exit()
    sc.cycles.samples = 24; sc.cycles.filter_width = 1.5
    for i, (turn, v) in enumerate([(-.30, {}), (.30, {}), (.12, dict(yaw=.26, gx=4, shut=.25)), (0, dict(shut=1, pitch=.15, sink=16, roll=.07))]):
        cam.matrix_world = r.o.matrix_world @ Matrix.Rotation(turn, 4, 'Y') @ Matrix.Translation((0, 0, d)); r.pose(v); snap(sc, os.path.join(out, 'side%d.png' % i))
