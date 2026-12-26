"""The Breathing (@hideorscream). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "breath1", "the_breathing.mp4", "YOUR BATHROOM\n1:00 AM", "HIDE OR SCREAM?", "HOLD YOUR BREATH", "SCREAM FOR HELP"
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM")
exec(open("kit/snd_head.py").read())
nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
HIT, IN1, OUT1, STOP, SHUT, GONE, MOVE, UP, REV, SCREAM, SUCK, LUNGE = END_[0] + .1, T[3] + .15, T[4] + .15, at_(7, "stops"), at_(7, "clicks"), at_(7, "stops") + .3, T[9] - .25, at_(12, "what"), END_[12] + .15, at_(13, "scream") - .05, at_(14, "breathed") - .1, END_[14] + .05   # same beats as Breath.tsx
EXTRA = [[round(float(at_(2, "only")) - .05, 3), "ONLY BREATHE\nWHEN IT BREATHES", 2.2], [round(float(at_(5, "ten")), 3), "10 SECONDS", .9], [round(float(at_(5, "twenty")), 3), "20 SECONDS", 1.0]]
from scipy.signal import butter, sosfilt
bp = lambda x, a, b, o=2: sosfilt(butter(o, [a, b], "band", fs=SR, output="sos"), x)
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .05), (STOP + .1, SHUT - .05, .05), (END_[7], T[8], .1), (END_[9], T[10], .1), (END_[12], REV + .1, .02), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
fear = curve((0, .5), (T[1], .2), (T[3], .5), (T[6], 1.0), (T[8], .2), (T[9], .6), (T[12], 1.2), (BT, 1.6))
under += (bed("wind", .006) + bed("dread", .030) * fear + bed("fluoro", .006) * curve((0, 1), (SHUT, 1), (SHUT + .1, .3), (BT, .2))) * gate
_B = snd("breath")
def air(a, d, g, inhale=True, f0=1.0):  # its breath: slow, wet and far too big; in = rising, out = falling
    n = int(d * SR); u = np.arange(n) / n; x = rng.standard_normal(n); lo = bp(x, 180 * f0, 620 * f0); hi = bp(x, 900 * f0, 2600 * f0); w = u if inhale else 1 - u
    y = lo / np.abs(lo).max() * (1 - .5 * w) + .8 * hi / np.abs(hi).max() * w ** 1.3; fl = 1 + .35 * np.sin(2 * np.pi * (21 + 6 * w) * u * d); y *= fl * np.sin(np.pi * u ** (.7 if inhale else .45)) ** .8
    k = int(1.4 * SR); r = _B[:k]; r = np.interp(np.arange(n) * k / n, np.arange(k), r) * np.hanning(n) ** .5; y = y / np.abs(y).max() + .55 * bp(r, 120, 1500) / (np.abs(r).max() + 1e-9); add(a, y / np.abs(y).max(), g)
def mine(a, g, inhale=True): n = int(.8 * SR); u = np.arange(n) / n; x = bp(rng.standard_normal(n), 1100, 4200); add(a, x / np.abs(x).max() * np.sin(np.pi * u ** (.8 if inhale else .4)), g)
def beats(a, b, g0, g1, per=1.05): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, per)]
hook(HIT); air(.35, 1.3, .32); air(1.75, 1.1, .3, False); air(HIT - .75, .7, .5)
ends(T[1] + .1, snd("rev"), .22); add(T[1], snd("whooshslow"), .16); add(at_(1, "something") - .05, snd("creak", 0, 1.6, .5), .5); add(at_(1, "walked"), snd("wetsteps", 0, 1.3, .4), .45)
for s in np.arange(T[1] + .4, T[5], 1.11): add(s, snd("drip", 0, .3, .1), .2)
for s in np.arange(T[5] + .1, STOP, 1.82): add(s, snd("drip", 0, .3, .1), .32)
add(T[2], snd("whooshslow"), .14); add(at_(2, "only") - .1, snd("boom"), .4); air(T[2] - .2, 1.2, .16, False)
air(IN1, T[4] - IN1 - .1, .55); mine(at_(3, "so"), .16); ends(T[4], snd("rev"), .12)
air(OUT1, T[5] - OUT1 - .1, .55, False); mine(at_(4, "so"), .16, False)
air(at_(5, "ten") - .1, .9, .3); air(at_(5, "twenty") + .1, 1.1, .3, False); beats(T[5], STOP, .3, .7, .85); ends(STOP, snd("rise2"), .2)
add(SHUT - .5, snd("creak", 0, .55, .1), .4); add(SHUT, snd("click"), .8); add(SHUT, thud(85, .3, 12), .7); add(SHUT + .03, snd("fluoro", 0, .5, .3), .2)     # GAP: the door shuts, then nothing
mine(at_(8, "finally") + .25, .3, False); add(at_(8, "finally"), snd("cloth", 0, .7, .3), .22)
air(MOVE, 1.5, .1); air(E9 := END_[9] - .1, 1.2, .42); air(E9 + 1.1, .9, .4, False); beats(E9 + .2, T[10], .45, .55)                       # GAP: the curtain moves, and there it is again
for a, i, k in ((nth(10, "in", 0), True, 0), (nth(10, "out", 0), False, 0), (nth(10, "in", 1), True, 1), (nth(10, "out", 1), False, 1)): air(a - .05, .8, .42 + .08 * k, i)
add(nth(10, "in", 0) + .1, snd("bones", 0, .9, .3), .32); add(T[11], snd("whoosh"), .1); add(at_(11, "locked"), snd("click"), .5); add(at_(11, "closed"), snd("click"), .55)
add(T[12], snd("whooshslow"), .15); add(UP, snd("subdrop", 0, 2.0, .9), .35); air(UP + .1, 1.3, .22, True, .8); [add(UP + q, snd("bones", 0, .9, .3), .35) for q in (.1, .5)]
ends(REV + .3, snd("rise1"), .25); air(REV - .1, .85, .5, False, .8); add(REV + .1, snd("boom"), .5); add(REV + .75, snd("slam"), .7); add(REV + .75, snd("screech", 0, .9, .5), .34)   # GAP: it hangs behind you
add(at_(13, "until"), snd("cloth", 0, .7, .3), .25); add(SCREAM, snd("whoosh"), .2); add(SCREAM + .02, snd("metal"), .35)
add(T[14] - 1.5, snd("tick", 0, 4.4, .1), .18); air(SUCK, max(.8, LUNGE - SUCK - .05), .75, True, .9); ends(LUNGE - .1, snd("rise4"), .35)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
