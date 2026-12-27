"""The Breathing (@hideorscream). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "breath2", "the_breathing2.mp4", "YOUR BATHROOM\n1:00 AM", "HIDE OR SCREAM?", "HIDE AND WAIT", "SCREAM FOR HELP"
exec(open("kit/snd_head.py").read())
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM", vend=round(BT - 3.0, 3))
nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
HIT, HID, HEAR, IN1, YIN, OUT1, YOUT, LONG, GASP, NEAR, KNOW, DOOR, SHUT, GONE, ABOVE, SMELL, REV, TRICK, PASS, SCREAM, LUNGE = END_[0] + .03, at_(1, "behind"), at_(2, "but"), T[3], at_(3, "you"), nth(3, "it", 1), at_(3, "so"), at_(4, "waits"), at_(4, "gasp") - .12, at_(4, "gasp") + .48, T[5] - .45, at_(5, "but"), at_(5, "clicks"), at_(5, "so"), at_(6, "and"), at_(6, "it"), END_[6] + .1, nth(7, "it", 1), at_(8, "pass"), at_(8, "or"), END_[8] + .05   # same beats as Breath2.tsx
EXTRA = [[round(float(at_(2, "only")) - .05, 3), "ONLY BREATHE\nWHEN IT BREATHES", 2.0]]
from scipy.signal import butter, sosfilt
bp = lambda x, a, b, o=2: sosfilt(butter(o, [a, b], "band", fs=SR, output="sos"), x)
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .05), (LONG + .1, GASP - .03, .12), (END_[6], REV + .05, .03), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
fear = curve((0, .6), (T[1], .5), (T[3], .7), (GASP, 1.2), (GONE, .25), (SMELL, .8), (REV, 1.4), (BT, 1.6))
under += (bed("wind", .006) + bed("dread", .030) * fear + bed("fluoro", .006) * curve((0, 1), (SHUT, 1), (SHUT + .1, .3), (BT, .2))) * gate
_B = snd("breath")
def air(a, d, g, inhale=True, f0=1.0):  # its breath: slow, wet and far too big; in = rising, out = falling
    n = int(d * SR); u = np.arange(n) / n; x = rng.standard_normal(n); lo = bp(x, 180 * f0, 620 * f0); hi = bp(x, 900 * f0, 2600 * f0); w = u if inhale else 1 - u
    y = lo / np.abs(lo).max() * (1 - .5 * w) + .8 * hi / np.abs(hi).max() * w ** 1.3; fl = 1 + .35 * np.sin(2 * np.pi * (21 + 6 * w) * u * d); y *= fl * np.sin(np.pi * u ** (.7 if inhale else .45)) ** .8
    k = int(1.4 * SR); r = _B[:k]; r = np.interp(np.arange(n) * k / n, np.arange(k), r) * np.hanning(n) ** .5; y = y / np.abs(y).max() + .55 * bp(r, 120, 1500) / (np.abs(r).max() + 1e-9); add(a, y / np.abs(y).max(), g)
def mine(a, g, inhale=True): n = int(.8 * SR); u = np.arange(n) / n; x = bp(rng.standard_normal(n), 1100, 4200); add(a, x / np.abs(x).max() * np.sin(np.pi * u ** (.8 if inhale else .4)), g)
def beats(a, b, g0, g1, per=1.05): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, per)]
hook(HIT); air(.3, 1.2, .3); air(HIT - .75, .7, .5)
BRK = T[1] + .32; add(BRK - .02, snd("slam"), .4); add(BRK, thud(70, .4, 10), .6); add(T[1] + .1, snd("creak", 0, .8, .3), .3); add(T[1] + .5, snd("wetsteps", 0, 1.3, .4), .45); 
add(at_(1, "so"), snd("cloth", 0, .7, .3), .35); mine(HID + .1, .2)
add(T[2], snd("whooshslow"), .14); add(HEAR + .1, snd("bones", 0, .9, .3), .35); add(at_(2, "only") - .1, snd("boom"), .4)
for s in np.arange(T[1] + .8, SHUT, 1.62): add(s, snd("drip", 0, .3, .1), .2)
air(IN1 - .1, max(.7, YIN - IN1 + .1), .6); mine(YIN + .1, .3); air(OUT1 - .05, max(.7, YOUT - OUT1 + .1), .6, False); mine(YOUT + .1, .3, False)
beats(T[4], GASP, .45, .8, .7); ends(GASP, snd("rise2"), .3)
mine(GASP, .6); add(GASP, snd("boom"), .6); add(GASP + .05, snd("whoosh"), .25)
add(NEAR, snd("whoosh"), .3); add(NEAR + .05, snd("wetsteps", 0, .6, .2), .5); air(KNOW - .1, .7, .4); add(KNOW, snd("bones", 0, .9, .3), .4)
add(SHUT - .5, snd("creak", 0, .55, .1), .4); add(SHUT, snd("click"), .8); add(SHUT, thud(85, .3, 12), .7); add(SHUT + .2, snd("bones", 0, .9, .3), .16)   # a clue: something drags itself along the ceiling
mine(T[6] - .05, .4, False); add(T[6], snd("cloth", 0, .7, .3), .2); add(ABOVE, snd("subdrop", 0, 2.0, .9), .35); add(ABOVE + .1, snd("bones", 0, .9, .3), .3)
air(SMELL, max(.9, END_[6] - SMELL), .5, False, .8); ends(REV, snd("rise1"), .3)
add(REV, snd("slam"), .75); add(REV, snd("screech", 0, .9, .5), .36); add(REV + .02, snd("boom"), .5)
add(TRICK - .05, snd("bones", 0, .9, .3), .35); add(at_(7, "door") + .1, snd("click"), .5); add(at_(7, "door") + .1, thud(85, .3, 12), .4); add(at_(7, "so"), snd("whooshslow"), .14)
beats(T[8], LUNGE, .45, .7, .8); add(PASS, snd("cloth", 0, .7, .3), .25); add(SCREAM, snd("whoosh"), .2); add(SCREAM + .02, snd("metal"), .35)
air(SCREAM, max(.6, LUNGE - SCREAM - .05), .6, True, .9); ends(LUNGE - .1, snd("rise4"), .35)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
