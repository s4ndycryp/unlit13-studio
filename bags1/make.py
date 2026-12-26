"""Seven Sleeping Bags (@hideorscream). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "bags1", "seven_sleeping_bags.mp4", "YOUR ATTIC\n3:00 AM", "HIDE OR SCREAM?", "HIDE IN WITH IT", "SCREAM FOR HELP"
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM")
exec(open("kit/snd_head.py").read())
HIT, ZIP, GRAB, ZIP2, ZIP3, GAP3, STOP, TORCH, REV, SCREAM, FOOT, LUNGE = END_[0] + .1, at_(3, "opens"), END_[4] + .35, T[6] + .15, at_(6, "and"), END_[6] + .1, END_[8] - .1, at_(9, "torch"), END_[12] + .15, at_(13, "scream") - .05, at_(14, "took") + .15, END_[14] + .05   # same beats as Bags.tsx
WAKE = STOP + 1.07
EXTRA = [[round(float(at_(2, "don't")) - .05, 3), "DON'T\nSIT UP", 2.0]]
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .05), (STOP, STOP + 1.0, .02), (END_[4], GRAB, .3), (END_[11], T[12], .15), (END_[12], REV + .1, .02), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
fear = curve((0, .5), (T[1], .2), (T[3], .5), (T[6], .8), (T[8], .5), (T[10], .8), (T[12], 1.2), (BT, 1.6))
under += (bed("wind", .010) + bed("dread", .030) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
_Z = snd("zip")
def zipp(a, d, g, f=1.0):  # the real slow pull, stretched over exactly the seconds the hand is seen pulling
    x = _Z[int(2.32 * SR):int(5.38 * SR)]; n = int(d * SR); k = max(.6, min(1.5, len(x) / n)) * f; y = np.interp(np.arange(n) * k, np.arange(len(x)), x, right=0); y[-800:] *= np.linspace(1, 0, 800); y[:400] *= np.linspace(0, 1, 400); add(a, y / (np.abs(y).max() + 1e-9), g); add(a + min(d, len(x) / SR / k), snd("click", 0, .2, .1), g * .5)
_S = snd("snore"); cut = [(0, 3.2), (3.2, 6.55), (6.55, 9.6)]
def snores(a, b, g, f=1.0):  # sleepers around the room, each with their own pitch, until they all stop
    r = np.random.default_rng(int(f * 100)); s = a
    while s < b - 1.2:
        q = cut[r.integers(3)]; x = _S[int(q[0] * SR):int(q[1] * SR)]; y = np.interp(np.arange(int(len(x) / f)) * f, np.arange(len(x)), x); m = int((b - s) * SR)
        if m < len(y): y = y[:m].copy(); y[-1200:] *= np.linspace(1, 0, 1200)
        under[int(s * SR):int(s * SR) + len(y)] += g * y[:max(0, N - int(s * SR))]; s += len(y) / SR + r.uniform(.1, .6)
snores(.9, HIT - .1, .10, .95); snores(T[1] + .2, STOP, .13, .95); snores(T[1] + 1.4, T[6], .08, 1.2); snores(at_(1, "everyone") - .3, T[2] + .4, .22, 1.05)
hook(HIT); add(at_(0, "there") + .05, snd("cloth", 0, .9, .3), .45); add(at_(0, "there") + .35, snd("bones", 0, .9, .3), .4)
ends(T[1] + .1, snd("rev"), .22); add(T[1], snd("whooshslow"), .16)
add(T[2], snd("whooshslow"), .14); add(at_(2, "don't") - .1, snd("boom"), .4); add(at_(2, "takes") - .35, snd("bones", 0, 1.0, .3), .45); add(at_(2, "takes") - .35, snd("cloth", 0, .9, .3), .3)
add(T[3], snd("whoosh"), .12); zipp(ZIP, T[4] - .1 - ZIP, .75)                                                                            # GAP: the first zip
add(T[4], snd("cloth", 0, 1.0, .3), .45); add(GRAB - .3, snd("whoosh"), .22); add(GRAB, snd("grab", 0, .5, .2), .7); add(GRAB, snd("slam"), .5); add(GRAB + .45, snd("cloth", 0, .7, .3), .6); add(GRAB + .55, snd("thump", 0, .8, .4), .45)   # GAP: gone
add(T[5], snd("power"), .25); add(T[5], snd("whooshslow"), .12)
zipp(ZIP2, ZIP3 - .12 - ZIP2, .7, 1.05); zipp(ZIP3, GAP3 - .05 - ZIP3, .8, 1.12); add(GAP3, snd("subdrop", 0, 1.8, .8), .35); add(GAP3 + .25, snd("bones", 0, 1.0, .3), .45)   # GAP: three empty bags
[add(s, snd("grab", 0, .4, .2), .3) for s in np.arange(T[7] + .1, T[8] - .4, .55)]; beats(T[7], T[8], .35, .5)
add(STOP, snd("power"), .2); beats(STOP + 1.0, T[9] + .2, .55, .65); ends(WAKE, snd("rise1"), .18); add(WAKE, snd("screech", 0, .8, .5), .3); add(WAKE, snd("boom"), .5)       # GAP: silence, then a friend's eyes are open
add(TORCH - .02, snd("click"), .6); add(at_(9, "count") - .3, snd("whooshslow"), .16)
add(T[10], snd("whoosh"), .12); add(at_(10, "name") - .04, snd("boom"), .45)
zipp(T[11] - .05, .5, .3, 1.3); add(T[11] + .1, snd("subdrop", 0, 2.0, .9), .4); beats(END_[11] + .1, T[12], .45, .5)
add(T[12], snd("whooshslow"), .15); ends(REV - .02, snd("rise1"), .25); add(REV + .28, snd("slam"), .7); add(REV + .28, snd("screech", 0, .9, .5), .34); add(REV + .7, snd("metal"), .45); beats(REV + .9, T[13], .5, .6)   # GAP: what is at the bottom of your bag
zipp(at_(13, "zip"), .7, .45, 1.2); add(SCREAM, snd("whoosh"), .2); add(SCREAM + .15, snd("bones", 0, 1.1, .3), .5); add(at_(13, "knows") - .04, snd("boom"), .5)
add(T[14] - 1.5, snd("tick", 0, 4.4, .1), .2); add(FOOT, snd("grab", 0, .5, .2), .8); add(FOOT, snd("slam"), .55); add(FOOT, snd("bones", 0, .7, .3), .4); ends(LUNGE - .3, snd("rise4"), .4)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
