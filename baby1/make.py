"""The Baby Monitor (@hideorscream). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "baby1", "baby_monitor.mp4", "YOUR BEDROOM\n2:00 AM", "HIDE OR SCREAM?", "HIDE ABOVE HER", "SCREAM FOR HELP"
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM")
exec(open("kit/snd_head.py").read())
HIT, BAR1, FEET, STOP, GONE, OFF, BREATH, UNDER, REV, SCREAM, ROCK, LUNGE = END_[0] + .1, at_(3, "lights"), at_(5, "right"), END_[6] - .1, END_[7] + .35, at_(8, "off"), END_[9] + .05, at_(11, "under"), END_[12] + .15, at_(13, "scream") - .05, at_(14, "rocking"), END_[14] + .05   # same beats as Baby.tsx
EXTRA = [[round(float(at_(2, "don't")) - .05, 3), "DON'T\nANSWER HER", 2.0]]
from scipy.signal import butter, sosfilt
bp = lambda x, a, b, o=2: sosfilt(butter(o, [a, b], "band", fs=SR, output="sos"), x)
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .05), (STOP, T[7], .03), (END_[7], GONE, .15), (END_[9], T[10], .1), (END_[12], REV + .1, .02), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
fear = curve((0, .5), (T[1], .2), (T[3], .5), (T[6], .8), (T[8], .5), (T[10], .7), (T[12], 1.2), (BT, 1.6))
hiss = bp(rng.standard_normal(N), 900, 5200); hiss /= np.abs(hiss).max()
on = curve((0, 1), (END_[0], 1), (END_[0] + .02, 0), (at_(1, "found") - .1, 0), (at_(1, "found"), .7), (T[2], .35), (STOP, .5), (STOP + .02, .12), (T[8], .12), (T[8] + .05, .6), (OFF, .6), (OFF + .02, 0), (UNDER - .3, 0), (UNDER, .45), (END_[12], .45), (END_[12] + .02, 0), (BT, 0))
under += (bed("wind", .006) + bed("dread", .030) * fear) * gate + .07 * hiss * on * (.8 + .2 * np.sign(np.sin(t * 23) * np.sin(t * 7.1)))   # the monitor's static
def hum(a, d, g, far=1.0, rate=1.0):  # she hums her own slow lullaby (our tune, made here): a closed-mouth voice, heard through a small speaker
    M = [(57, 1.5), (60, .5), (59, 1), (57, 1), (56, 1.5), (52, .5), (57, 2), (60, 1.5), (64, .5), (62, 1), (60, 1), (59, 1), (56, 1), (57, 2)]
    n = int(d * SR); f = np.zeros(n); am = np.zeros(n); i = 0; k = 0
    while i < n:
        m, l = M[k % len(M)]; q = int(l * .52 / rate * SR); j = min(n, i + q); u = np.arange(j - i) / q; f[i:j] = 440 * 2 ** ((m + 5 - 69) / 12); am[i:j] = np.minimum(1, u * 9) * np.minimum(1, (1 - u) * 7) ** .5; i = j; k += 1
    w = 2400; f = np.convolve(np.pad(f, w, "edge"), np.ones(w) / w, "same")[w:-w]; s = np.arange(n) / SR; ph = np.cumsum(f * (1 + .012 * np.sin(2 * np.pi * 5.3 * s) + .002 * rng.standard_normal(n))) / SR
    x = sum(a_ * np.sin(2 * np.pi * h * ph) for h, a_ in ((1, 1), (2, .5), (3, .22), (4, .1), (5, .05))) + .05 * bp(rng.standard_normal(n), 400, 1800); x = bp(x * am, 260, 2600) ; x = x + .35 * np.concatenate([np.zeros(3800), x[:-3800]]); e = np.minimum(1, np.minimum(s * 5, (d - s) * 60)); x *= e
    under[int(a * SR):int(a * SR) + n] += far * g * (x / np.abs(x).max())[:max(0, N - int(a * SR))]
hum(at_(4, "humming") - .5, STOP - at_(4, "humming") + .5, .17); hum(REV + 1.0, SCREAM - REV - 1.0, .15, rate=.9); hum(at_(1, "found"), T[2] - at_(1, "found"), .05)
_B = snd("breath")
def breath(a, g, f=.7):  # hers: slow, close, under the mattress
    x = _B[:int(2.2 * f * SR)]; y = np.interp(np.arange(int(len(x) / f)) * f, np.arange(len(x)), x) * np.hanning(int(len(x) / f)) ** .4; add(a, bp(y, 120, 2600) / (np.abs(y).max() + 1e-9), g)
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def beep(a, f, g=.3): u = np.arange(int(.16 * SR)) / SR; add(a, np.sin(2 * np.pi * f * u) * np.minimum(1, u * 200) * np.exp(-u * 14), g)
hook(HIT); ends(T[1] + .1, snd("rev"), .22); add(T[1], snd("whooshslow"), .16); add(at_(1, "never") - .05, snd("click"), .45)
add(T[2], snd("whooshslow"), .14); add(at_(2, "don't") - .1, snd("boom"), .4); add(at_(2, "she") - .05, snd("whoosh"), .12)
beep(BAR1, 660); add(BAR1, snd("boom"), .3); [beep(T[4] + q, 660 + 120 * i) for i, q in enumerate((0, .16))]; add(T[4], snd("boom"), .32); [add(T[4] + q, snd("creak", 0, .9, .3), .35) for q in (.5,)]
[beep(T[5] + q, 660 + 120 * i) for i, q in enumerate((0, .16, .32))]; add(T[5], snd("boom"), .4); [add(FEET + q, thud(70, .22, 16), .7) for q in (0, .32)]; add(FEET + .1, snd("creak", 0, 1.2, .4), .4); beats(END_[5], STOP, .35, .5)   # GAP: feet at the door
add(STOP + .02, thud(48, .5, 7), .4); beats(STOP + .5, T[8], .5, .55); add(at_(7, "door"), snd("creak", .3, 1.0, .4), .22); add(GONE, snd("whooshslow"), .3); add(GONE, snd("power"), .3)      # GAP: the light and the feet go
add(OFF - .02, snd("click"), .7); add(OFF, snd("power"), .2); add(at_(8, "pull"), snd("click"), .5); add(at_(8, "batteries"), snd("click", 0, .3, .1), .45)
[breath(q, g) for q, g in ((BREATH - .9, .5), (BREATH + .9, .7))]; add(at_(9, "breathing") - .05, snd("cloth", 0, .9, .3), .25)                               # GAP: only breathing
add(T[10], snd("cloth", 0, .8, .3), .35); add(at_(10, "mother") - .25, snd("whoosh"), .1); add([a for w, a in L[10]["w"] if w == "baby"][-1] - .25, snd("boom"), .4)
add(T[11], snd("whooshslow"), .2); add(UNDER - .1, snd("subdrop", 0, 2.0, .9), .4); beep(UNDER, 900, .25)
beats(T[12], END_[12], .4, .5); ends(REV - .02, snd("rise1"), .25); breath(REV - .6, .5); add(REV, snd("boom"), .6); add(REV + .7, snd("slam"), .7); add(REV + .7, snd("screech", 0, .9, .5), .34)   # GAP: her face
add(T[13], snd("cloth", 0, .8, .3), .3); add(SCREAM, snd("grab", 0, .5, .2), .7); add(SCREAM + .05, thud(80, .25, 14), .7); add(SCREAM + .3, snd("grab", 0, .5, .2), .7); add(SCREAM + .3, thud(80, .25, 14), .7); add(SCREAM + .5, snd("bones", 0, 1.1, .3), .4)
add(T[14] - 1.5, snd("tick", 0, 4.4, .1), .15); [add(ROCK + k * .604, snd("creak", 0, .6, .25), .5) for k in range(int((BT - ROCK) / .604))]; ends(LUNGE - .3, snd("rise4"), .4)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
