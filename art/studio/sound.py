"""The score and the sounds of the film, made from nothing but numbers. No recording or library is used.   blender -b -P sound.py -- <out.wav>
The lullaby has six notes. Five of them sound again and again, and the sixth only when the learner has written a program."""
import numpy as np, json, os, sys, wave
R = 44100; here = os.path.dirname(os.path.abspath(__file__)); out = sys.argv[sys.argv.index('--')+1]; film = json.load(open(os.path.join(here, 'shots.json'), encoding='utf8')); g = np.random.default_rng(5)
total = sum(s['seconds'] for s in film['shots']); dry, wet = np.zeros((int(total*R) + 6*R, 2)), np.zeros((int(total*R) + 6*R, 2)); starts = {}; at = 0
for s in film['shots']: starts[s['id']] = at; at += s['seconds']
FIVE, LAST, WHEN = [67, 76, 74, 76, 71], 72, [.5, 1.02, 1.54, 2.06, 2.7]      # the same moments as in anime.js
T = lambda s: np.arange(int(s*R))/R
hz = lambda n: 440*2**((n-69)/12)
def put(x, when, vol=1, pan=0, room=.3):
    i = int(when*R); n = min(len(x), len(dry) - i); lr = np.stack([x[:n]*(1 - max(0, pan)), x[:n]*(1 + min(0, pan))], 1)*vol; dry[i:i+n] += lr; wet[i:i+n] += lr*room
def band(x, lo, hi): f = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1/R); return np.fft.irfft(f*np.exp(-(q/hi)**4)*(1 - np.exp(-(q/max(lo, 1))**4)), len(x))
def fade(x, a=.4, b=.4): x = x.copy(); i, j = min(len(x), int(a*R)), min(len(x), int(b*R)); x[:i] *= np.linspace(0, 1, i)**1.5; x[len(x)-j:] *= np.linspace(1, 0, j)**1.5; return x
noise = lambda s: g.normal(0, 1, int(s*R))
def top(x): return x/max(1e-9, np.abs(x).max())
def bell(n, s=2.6): f, t = hz(n), T(s); return (np.sin(2*np.pi*f*t)*np.exp(-t*2) + .30*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*5) + .10*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*10))*(1 - np.exp(-t*700))
def strings(n, s, bright=1400, a=.5, b=.8):
    t = T(s); x = 0
    for d in (-.09, -.04, .03, .08): f = hz(n + d); x = x + 2*((f*t + g.random() + .0022*np.sin(2*np.pi*5.1*t + g.random()*6)*f/60) % 1) - 1
    return fade(band(x, 60, bright), a, b)/4
def pluck(n, s=.9): f, t = hz(n), T(s); return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(4 + 2.5*k))/k for k in range(1, 7))*(1 - np.exp(-t*900))
def drum(f=62, s=1.1): t = T(s); return np.sin(2*np.pi*np.cumsum(f*(1 + 1.7*np.exp(-t*26)))/R)*np.exp(-t*5.2) + .35*band(noise(s), 100, 900)*np.exp(-t*30)
def chord(ns, when, s, vol, bright=1400, a=.6, b=1): [put(strings(n, s, bright, a, b), when, vol, .5*np.sin(k*2.1), .5) for k, n in enumerate(ns)]
def wind(s): return fade(top(band(noise(s), 90, 520))*(.6 + .4*np.sin(T(s)*.9)))
def crickets(s):
    t = T(s); x = np.zeros_like(t)
    for f, p, o in ((4350, .92, 0), (4720, 1.13, .4), (3980, 1.37, .7)): c = ((t + o) % p)/p; x += np.sin(2*np.pi*f*t)*(np.sin(2*np.pi*31*t) > .1)*np.exp(-((c - .2)/.11)**2)
    return fade(band(x, 2500, 7000))
def fire(s):
    x = .5*top(band(noise(s), 60, 340))
    for _ in range(int(s*9)): n = g.integers(80, 700); i = g.integers(0, len(x) - 900); x[i:i+n] += g.normal(0, 1, n)*np.exp(-np.arange(n)/n*7)*g.uniform(.15, .9)
    return fade(x, .3, .4)
def steps(s, every, lo, hi, n):
    x = np.zeros(int(s*R) + 4000)
    for k in range(int(s/every)): i = int((k*every + g.uniform(0, every*.2))*R); x[i:i+n] += g.normal(0, 1, n)*np.exp(-np.arange(n)/n*6)
    return top(band(x, lo, hi))
def sweep(s, lo, hi, up=True):      # air that rises or falls
    n = 24; x = noise(s); t = T(s)/s; t = t if up else 1 - t; return top(sum(band(x, lo*(hi/lo)**(k/n), lo*(hi/lo)**((k+2)/n))*np.exp(-((t - k/n)*9)**2) for k in range(n)))
def sound(kind, t, s):
    if kind == 'dawn': chord([48, 55, 60, 64, 67, 74], t, s, .10, 1700, 1.6, 1.2)
    elif kind == 'write': put(fade(top(band(noise(3.3), 3000, 9000))*(.5 + .5*np.sin(T(3.3)*21)), .3, .6), t, .035, 0, .6); [put(bell(n, 2.2), t + k*.24, .035, .7*np.sin(k*1.3), .8) for k, n in enumerate([79, 84, 86, 91, 88, 84, 86, 79, 91, 96, 88, 91])]
    elif kind == 'dread': chord([36, 37, 43, 48], t, s, .15, 520, 1.4, .6); chord([60, 61], t + 1, s - 1, .05, 900, 1.8, .5)
    elif kind == 'ink': put(sweep(1.4, 200, 5000, False), t, .20, 0, .5)
    elif kind == 'hit': put(drum(), t, .75, 0, .6); put(fade(band(noise(.9), 700, 7000), .001, .85), t, .06, 0, .9)
    elif kind == 'lamps': [put(pluck(n, .5), t + k*.145, .10, .8*np.sin(k*2), .7) for k, n in enumerate([76, 74, 71, 69, 67, 64, 62, 59, 57, 55, 52, 48])]
    elif kind == 'wind': put(wind(s + .4), t, .09)
    elif kind == 'crickets': put(crickets(s), t, .028)
    elif kind == 'fire': put(fire(s), t, .11)
    elif kind == 'song': [(put(bell(n), t + w, .24, .15*np.sin(k), .6), put(bell(n - 12), t + w, .07, 0, .6)) for k, (n, w) in enumerate(zip(FIVE, WHEN))]; put(strings(55, 3.0, 700, 1.2, .25), t, .07, 0, .4); put(strings(50, 1.1, 700, .3, .12), t + 2.4, .07, 0, .4)
    elif kind == 'tap': x = T(.16); put(np.sin(2*np.pi*520*x)*np.exp(-x*46) + .5*np.sin(2*np.pi*1130*x)*np.exp(-x*80), t, .34, -.2, .8)
    elif kind == 'shine': [put(bell(n, 2), t + k*.07, .06, .5*np.sin(k*2), .9) for k, n in enumerate([84, 88, 91, 96])]
    elif kind == 'rise': put(sweep(.72, 300, 7000), t, .16, 0, .4); put(strings(62, .72, 2400, .6, .02), t, .16)
    elif kind == 'whoosh': put(fade(sweep(.7, 300, 6000), .02, .5), t, .20, .3, .3)
    elif kind == 'patter': put(steps(min(s, 1.7), .055, 900, 5200, 420), t, .06, .3)
    elif kind == 'drums':
        for k in range(int(s/.1875)):
            w = t + k*.1875; (k % 8 in (0, 3, 6)) and put(drum(70 if k % 8 else 56, .7), w, .42, 0, .35); put(fade(band(noise(.06), 4000, 11000), .001, .05), w, .035 if k % 2 else .06, .3)
            put(strings([45, 45, 52, 45, 48, 45, 52, 50][k % 8], .17, 1800, .01, .06), w, .20, -.3, .2); k % 4 == 0 and put(strings([69, 72, 76, 74, 72, 76, 79, 77][k//4 % 8], .74, 2600, .04, .2), w, .13, .3, .5)
    elif kind == 'panels': [(put(drum(76, .6), t + w, .40, 0, .4), put(bell(n), t + w, .26, k*.35 - .7, .7), put(strings(n - 12, 5.4 - w - t + starts['six'], 1500, .03, .4), t + w, .055, .7 - k*.35, .5)) for k, (n, w) in enumerate(zip(FIVE, [q - .5 for q in WHEN]))]
    elif kind == 'pad': chord([53, 57, 60, 64], t, 4.2, .085, 1100, .8, 1); chord([55, 59, 62, 65], t + 3.9, s - 3.9, .095, 1500, .9, .15); [put(bell(n, 2), t + 1 + k*.8, .045, .4*np.sin(k), .8) for k, n in enumerate([72, 76, 79, 77, 74, 71, 74])]
    elif kind == 'type': n = 45; [put(fade(band(noise(.03), 1500, 6500), .001, .025), t + 2.3*k/n + g.uniform(0, .015), g.uniform(.05, .10), .2) for k in range(n)]
    elif kind == 'key': x = T(.14); put(np.sin(2*np.pi*190*x)*np.exp(-x*40) + .4*band(noise(.14), 900, 5000)*np.exp(-x*70), t, .5, 0, .4)
    elif kind == 'sixth':
        put(bell(LAST, 4), t, .36, 0, .8); put(bell(LAST + 12, 4), t, .15, 0, .9); put(drum(52, 1.6), t, .6, 0, .7); chord([36, 48, 55, 60, 64, 67, 72], t, 4.6, .13, 2600, .05, 1.4)
        tune = [(1.6, 67), (2.1, 76), (2.6, 74), (3.1, 76), (3.7, 71), (4.4, 72)]; [(put(bell(n + 12), t + w, .15, .2, .8), put(strings(n, .9 if k < 5 else 3.4, 3000, .08, .5), t + w, .20, -.15, .6)) for k, (w, n) in enumerate(tune)]
        chord([41, 53, 57, 60, 65], t + 2.0, 1.4, .10, 2000, .3, .5); chord([43, 55, 59, 62, 65], t + 3.1, 1.5, .11, 2200, .3, .4); chord([36, 48, 55, 60, 64, 67, 76], t + 4.4, s - 4.6, .13, 2400, .15, 2.2); put(drum(52, 1.4), t + 4.4, .45, 0, .7)
for S in film['shots']:
    for kind, when in S['sound']: sound(kind, starts[S['id']] + when, S['seconds'] - when)
n = int(2.8*R); hall = g.normal(0, 1, (n, 2))*np.exp(-np.arange(n)/R*2.6)[:, None]; size = len(wet) + n
for c in (0, 1): dry[:, c] += .030*np.fft.irfft(np.fft.rfft(wet[:, c], size)*np.fft.rfft(band(hall[:, c], 180, 5200), size), size)[:len(dry)]
i = int((starts['fire'] + .35 + WHEN[4] + .75)*R); j = int((starts['fire'] + 5.2)*R); hush = np.ones(len(dry)); hush[i:j] = .30; dry *= np.convolve(np.pad(hush, 1500, mode='edge'), np.ones(3001)/3001, 'valid')[:, None]      # the silence where the sixth note should be
mix = dry[:int(total*R)]; mix[-int(.9*R):] *= np.linspace(1, 0, int(.9*R))[:, None]; mix = np.tanh(mix*1.5/np.percentile(np.abs(mix), 99.9)*.75); mix *= .88/np.abs(mix).max()
with wave.open(out, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((mix*32000).astype('<i2').tobytes())
print('SOUND', out, round(total, 2), 's, peak', round(float(np.abs(mix).max()), 2))
