"""Makes the sound of the film from nothing but numbers. No recording or library is used.   blender -b -P sound.py -- <out.wav>"""
import numpy as np, json, os, sys, wave
R = 44100; here = os.path.dirname(os.path.abspath(__file__)); out = sys.argv[sys.argv.index('--')+1]; film = json.load(open(os.path.join(here, 'shots.json'), encoding='utf8')); g = np.random.default_rng(5)
total = sum(s['seconds'] for s in film['shots']); mix = np.zeros((int(total*R) + R, 2))
def put(x, at, vol=1, pan=0): i = int(at*R); n = min(len(x), len(mix) - i); mix[i:i+n, 0] += x[:n]*vol*(1 - max(0, pan)); mix[i:i+n, 1] += x[:n]*vol*(1 + min(0, pan))
time = lambda s: np.arange(int(s*R))/R
def band(x, lo, hi): f = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1/R); f *= np.exp(-(q/hi)**4) * (1 - np.exp(-(q/max(lo, 1))**4)); return np.fft.irfft(f, len(x))
def fade(x, a=.4, b=.4): n = len(x); e = np.ones(n); i, j = min(n, int(a*R)), min(n, int(b*R)); e[:i] = np.linspace(0, 1, i); e[n-j:] *= np.linspace(1, 0, j); return x*e
def bell(f, s=1.8): t = time(s); return (np.sin(2*np.pi*f*t)*np.exp(-t*2.6) + .35*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*6) + .12*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*11))*(1 - np.exp(-t*900))
def wind(s): x = band(g.normal(0, 1, int(s*R)), 90, 520); return fade(x/np.abs(x).max()*(.6 + .4*np.sin(time(s)*.9)))
def crickets(s):
    t = time(s); x = np.zeros_like(t)
    for f, p, o in ((4350, .92, 0), (4720, 1.13, .4), (3980, 1.37, .7)): c = ((t + o) % p)/p; x += np.sin(2*np.pi*f*t)*(np.sin(2*np.pi*31*t) > .1)*np.exp(-((c - .2)/.11)**2)
    return fade(band(x, 2500, 7000))
def fire(s):
    x = band(g.normal(0, 1, int(s*R)), 60, 340); x = .5*x/np.abs(x).max()
    for _ in range(int(s*9)): i = g.integers(0, len(x) - 900); n = g.integers(80, 700); x[i:i+n] += g.normal(0, 1, n)*np.exp(-np.arange(n)/n*7)*g.uniform(.15, .9)
    return fade(x, .15, .15)
def squeak(s): t = time(.34); f = 2900 + 1500*np.sin(np.pi*t/.17) ; return fade(np.sin(2*np.pi*np.cumsum(f)/R)*(np.sin(np.pi*t/.17)**2), .01, .03)
def steps(s, every, lo, hi, n):
    x = np.zeros(int(s*R) + 4000)
    for k in range(int(s/every)): i = int((k*every + g.uniform(0, every*.2))*R); m = g.normal(0, 1, n)*np.exp(-np.arange(n)/n*6); x[i:i+n] += m
    x = band(x, lo, hi); return x/np.abs(x).max()
def shot_sound(kind, s):
    if kind == 'wind': return wind(s), .10
    if kind == 'crickets': return crickets(s), .035
    if kind == 'fire': return fire(s), .13
    if kind == 'squeak': return squeak(s), .10
    if kind == 'patter': return steps(min(s, 1.6), .055, 900, 5200, 420), .11
    if kind == 'nibble': return steps(min(s, 1.8), .14, 1800, 7000, 900), .07
    if kind == 'paws': return steps(min(s, 1.3), .125, 70, 420, 2400), .30
    if kind == 'chime': return np.concatenate([bell(1318, .16), np.zeros(0)]) if s < .2 else sum_bells([1318, 1760, 2217], .13), .11
def sum_bells(notes, gap):
    x = np.zeros(int((len(notes)*gap + 2)*R))
    for k, f in enumerate(notes): b = bell(f); i = int(k*gap*R); x[i:i+len(b)] += b
    return x
at = 0
for S in film['shots']:
    for kind, when in S['sound']:
        if kind != 'music': x, v = shot_sound(kind, S['seconds'] - when); put(x, at + when, v, g.uniform(-.25, .25))
    at += S['seconds']
# A small music-box melody, original, in the pentatonic scale of A.
note = lambda n: 440*2**(n/12); tune = [0, 7, 4, 9, 7, 12, 9, 7, 4, 7, 2, 4, 0, 4, 7, 9, 12, 14, 12, 9, 7, 9, 4, 7, 2, 7, 4, 0]; bass = [-24, -20, -17, -22]; beat = total/(len(tune) + 2)
for k, n in enumerate(tune): put(bell(note(n)), .8 + k*beat, .085, .25*np.sin(k)); (k % 2 == 0) and put(bell(note(n - 12), 2.6), .8 + (k + .5)*beat, .045, -.3)
for k in range(int(total/(beat*4))): t = time(beat*4.4); put(fade(np.sin(2*np.pi*note(bass[k % 4])*t) + .4*np.sin(2*np.pi*note(bass[k % 4] + 7)*t), .8, 1.2), .8 + k*beat*4, .035)
mix = mix[:int(total*R)]; mix[-int(1.4*R):] *= np.linspace(1, 0, int(1.4*R))[:, None]; mix = np.tanh(mix*1.6/np.abs(mix).max()*.9)
with wave.open(out, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((mix*30000).astype('<i2').tobytes())
print('SOUND', out, round(total, 2), 's, peak', round(float(np.abs(mix).max()), 2))
