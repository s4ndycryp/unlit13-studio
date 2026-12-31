"""Copy Two (30 s). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "key1", "copy_two.mp4", "THE STATION\nKEY STALL", "WHAT DO YOU DO?", "CUT A BAD KEY", "RUN HOME"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3)}
c4 = lambda x: x - .04
nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n] - .04
ITS, HOUSE, HIT, SEC, BRO, GOT, LAST, OPENS, HUND, EVERY, SIS, SAYS, UNL, CUT, B_, PULL, SHUT, LUNGE = c4(at_(0, "it's")), c4(at_(0, "house")), END_[0] + .1, c4(at_(1, "second")), nth(1, "his", 1), c4(at_(1, "got")), c4(at_(2, "last")), c4(at_(3, "he")), c4(at_(3, "a")), c4(at_(3, "every")), c4(at_(4, "it's")), c4(at_(4, "she")), c4(at_(4, "unlocking")), c4(at_(5, "cut")), c4(at_(5, "b")), c4(at_(6, "he's")), c4(at_(6, "shutter")), END_[6] - .02   # same beats as Key.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[3], T[4], .3), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .8), (T[1], .5), (LAST, .6), (T[3], .9), (T[4], 1.2), (BT, 1.6))
under += (bed("fluoro", .004) + bed("wind", .008) + bed("dread", .035) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .4, 1.05)]
def jin(s, g, d=.5, a=0): add(s, snd("jingle", a, d, .2), g)
hook(HIT, .5); jin(.05, .6, .9); jin(ITS, .5, .5, .3); add(HOUSE - .12, snd("whoosh"), .13)
ends(T[1] + .1, snd("rev"), .2); add(SEC, snd("click"), .5); add(BRO, snd("breath", 0, .6, .3), .2); add(GOT, snd("boom"), .45); add(GOT, snd("click"), .5)
add(T[2], snd("whoosh"), .12); add(LAST, snd("power", 0, .9, .3), .4); add(LAST, snd("subdrop", 0, 1.4, .7), .3); beats(LAST + .4, T[3], .4, .5)
add(OPENS, snd("cloth", 0, .8, .3), .6); jin(OPENS + .25, .7, 1.0); add(OPENS + .3, snd("boom"), .4); jin(HUND + .1, .45, .8, .2); jin(EVERY, .5, .9); add(EVERY, snd("screech", 0, .7, .5), .11); beats(HUND, T[4], .45, .55)
buzz = lambda s, d=.45: add(s, np.sign(np.sin(2 * np.pi * 150 * np.arange(int(d * SR)) / SR)) * np.convolve(rng.standard_normal(int(d * SR)), np.ones(30) / 30, "same") * np.minimum(1, np.arange(int(d * SR)) / 900) * np.linspace(1, .7, int(d * SR)), .35)
buzz(T[4] + .05); buzz(T[4] + .65); add(SAYS, snd("click"), .4); add(UNL, snd("boom"), .45); [add(UNL + q, snd("click"), .5) for q in (.15, .42, .6)]; jin(UNL + .1, .5, .7); beats(SAYS, T[5], .5, .6)
u = np.arange(int(max(.4, B_ - T[5]) * SR)) / SR; g = rng.standard_normal(len(u)); g = g - np.convolve(g, np.ones(9) / 9, "same"); add(T[5], g * (.6 + .4 * np.sign(np.sin(2 * np.pi * 26 * u))) * np.minimum(1, u * 12) * np.minimum(1, (u[-1] - u) * 9), .055)   # the wheel on the key
add(B_, snd("boom"), .4); add(c4(at_(5, "run")), snd("wetsteps", 0, .9, .3), .35); beats(B_ + .2, T[6], .5, .6)
[add(s, snd("metal", 0, .16, .08), .22) for s in np.arange(PULL, SHUT + .18, .075)]; add(SHUT + .2, snd("slam"), .5); add(SHUT + .2, snd("subdrop", 0, 1.0, .6), .4)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); jin(LUNGE, .6, .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
