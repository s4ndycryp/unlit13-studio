"""HE ROWS HALF A BOAT, the Draugen of Norway (@hideorscream, 31 Dec). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "draug1", "half_a_boat.mp4", "NORWAY, THE SEA\n1:40 AM", "HIDE OR SCREAM?", "HIDE: SAY NOTHING", "SCREAM TO WARN HIM"
exec(open("kit/snd_head.py").read())
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM", vend=round(BT - 3.0, 3))
NEAR, HIT, WEED, PAIR, CALLS, OVER, KEEP, GONE, THREE, SCREAM, LUNGE = at_(0, "threat") - .05, at_(0, "eight") + .04, at_(1, "with") - .05, at_(2, "rowing") - .05, at_(3, "and") - .05, at_(4, "him") - .3, at_(5, "keep") - .2, at_(5, "and") - .05, at_(6, "and") - .05, at_(7, "or") - .05, END_[7] + .05   # same beats as Draug1.tsx
THIRD = at_(6, "three") - .05
EXTRA = []
def lap(at, g, d=.55):  # one oar stroke: wood knock, then water
    add(at, snd("knock", 0, .2, .08), g * .5); add(at + .12, snd("wetsteps", .1, d, .25), g)
gate = np.ones(N)
for a, b, v in ((HIT + .3, T[1] - .05, .05), (END_[3], T[4], .12), (GONE - .05, T[6], .25), (END_[6], T[7], .06), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same"); swell = .6 + .4 * np.sin(2 * np.pi * .22 * t)
under += (bed("wind", .013) * swell + bed("rain", .006) * swell + bed("dread", .028) * curve((0, .8), (T[1], .5), (T[3], .9), (T[4], 1.1), (T[5], .7), (T[6], 1.2), (BT, 1.6))) * gate
def beats(a, b, g0, g1, per=.95): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, per)]
HOOK_HIT = HIT; hook(HIT); lap(.0, .6); lap(1.0, .55); add(.3, snd("creak", .2, .6, .2), .35); [add(NEAR + (HIT - NEAR) * i / 8, snd("click"), .12 + .04 * i) for i in range(1, 8)]; add(HIT + .05, snd("screech", 0, .5, .3), .22)
add(T[1], snd("whooshslow"), .14); lap(T[1] + .3, .4); lap(T[1] + 1.5, .4); add(WEED, snd("whoosh"), .15); [add(WEED + q, snd("drip", 0, .4, .1), .45) for q in (.15, .55, .95)]; add(WEED + .1, snd("squish", 0, .5, .2), .3)
add(T[2], snd("whoosh"), .1); [lap(s, .5) for s in np.arange(T[2] + .15, T[3] - .5, 1.2)]
add(T[3], snd("creak", .2, .8, .3), .5); lap(T[3] + .35, .55); add(CALLS, snd("grab"), .35); add(CALLS + .05, snd("breath", 0, .7, .3), .5); add(CALLS + .1, snd("boom"), .35); beats(CALLS + .5, T[4] + .3, .6, .7)
add(T[4], snd("whoosh"), .12); beats(T[4] + .5, OVER, .6, .75, .85); add(OVER, snd("splash"), .8); add(OVER, snd("thump"), .6); add(OVER + .1, snd("bubbles", 0, 1.4, .5), .45); add(OVER + .15, snd("creak", 0, .8, .3), .45)
add(T[5], snd("whoosh"), .12); beats(T[5], KEEP, .5, .6, .8); [lap(s, .5) for s in np.arange(KEEP, GONE - .4, .95)]; add(GONE, snd("whooshslow"), .22); add(GONE + .4, snd("drip", 0, .4, .1), .4)
add(T[6], snd("breath", 0, .6, .2), .35); lap(T[6] + .35, .5); add(THREE, snd("boom"), .35); beats(THREE, THIRD, .6, .8, .8); add(THIRD, snd("metal"), .3); add(THIRD, snd("grab"), .4); add(THIRD + .1, snd("squish", 0, .5, .2), .4); lap(END_[6] + .05, .55)
add(SCREAM, snd("whoosh"), .2); add(SCREAM + .02, snd("metal"), .32); add(BT - 3.0, snd("tick", 0, 2.4, .1), .16); ends(LUNGE - .1, snd("rise2"), .14)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .5); add(LUNGE, snd("splash", 0, .9, .4), .5); add(LUNGE, snd("screech", 0, .8, .4), .32)
exec(open("kit/snd_tail.py").read())
