"""Door Twenty-Six (@hideorscream, 28 Dec). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "advent1", "door_twenty_six.mp4", "DOOR 26", "HIDE OR SCREAM?", "KEEP HIDING", "SCREAM FOR HELP"
exec(open("kit/snd_head.py").read())
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM", vend=round(BT - 3.0, 3))
HIT, CUT1, CUT2, BLINK, D29, FACE, NOW, INS, REV, SCREAM, CLIMB, LUNGE = END_[0] + .1, T[0] + .5, T[0] + 1.2, END_[5] + .4, at_(6, "door") - .1, at_(6, "face") - .05, at_(6, "right") - .05, at_(7, "inside") - .05, END_[7] + .2, at_(8, "scream") - .05, at_(8, "climbs") - .05, END_[8] + .05   # same beats as Advent.tsx
GRIN = REV + .55
EXTRA = [[round(float(T[3]), 3), "DOOR 27", 1.0], [round(float(T[4]), 3), "DOOR 28", 1.0], [round(float(D29), 3), "DOOR 29", 1.0]]   # the clock
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .05), (END_[5] + .05, T[6], .06), (END_[6], T[7], .08), (END_[7], GRIN, .03), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
under += (bed("wind", .008) + bed("dread", .030) * curve((0, .6), (T[1], .25), (T[3], .7), (T[5], 1.0), (T[7], 1.1), (BT, 1.6))) * gate
def paper(a, g=.5): add(a, snd("grab", 0, .3, .1), g); add(a + .12, snd("cloth", 0, .35, .15), g * .6); add(a + .2, snd("creak", 0, .35, .12), g * .55)   # a cardboard door pulled open
def rustle(a, d, g): add(a, snd("pom", .2, d, d * .4), g)   # needles moving
def beats(a, b, g0, g1, per=.95): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, per)]
hook(HIT); paper(.02, .5); add(CUT1, snd("cloth", 0, .5, .2), .4); add(CUT1 + .3, snd("cloth", 0, .4, .2), .35); rustle(CUT2, .8, .4); rustle(HIT, 1.0, .4)
add(at_(1, "living") - .05, snd("whooshslow"), .16)
paper(T[1] + .47, .55); paper(T[3] + .05, .6); add(at_(3, "hiding") - .05, snd("whoosh"), .14); add(at_(3, "hiding"), snd("cloth", 0, .5, .2), .25)
paper(T[4] + .05, .65); add(at_(4, "something") - .05, snd("boom"), .4); add(at_(4, "something"), snd("subdrop", 0, 1.4, .8), .3)
add(T[2], snd("cloth", 0, .5, .2), .3); add(T[2] + .02, thud(80, .4, 9), .6); add(at_(2, "it") - .1, snd("creak", 0, .5, .2), .35)
beats(T[5], END_[5] + .2, .3, .5); add(at_(5, "nobody's") - .05, snd("whooshslow"), .14)
add(BLINK, snd("hitglass"), .5); add(BLINK + .02, snd("subdrop", 0, 1.2, .8), .32); rustle(BLINK + .1, .6, .3); add(BLINK + .76, snd("hitglass"), .38)   # GAP: two baubles blink
add(T[6], snd("whoosh"), .1); ends(D29 + .05, snd("rev"), .15); paper(D29 + .05, .7); add(FACE, snd("boom"), .42); add(NOW, snd("metal"), .26); beats(NOW, T[7], .5, .7, .8)
add(T[7], snd("whooshslow"), .14); add(INS + .35, snd("hitglass"), .5); rustle(INS + .4, .8, .3)
rustle(REV - .05, .9, .7); add(REV, snd("bones", 0, .9, .3), .5); ends(GRIN, snd("rise1"), .22); add(GRIN, snd("slam"), .75); add(GRIN, snd("screech", 0, .9, .5), .34)   # GAP: the branches part
add(at_(8, "watching") - .05, snd("hitglass"), .3); add(SCREAM, snd("whoosh"), .2); add(SCREAM + .02, snd("metal"), .32)
add(CLIMB - .55, snd("bones", 0, .5, .2), .3); rustle(CLIMB, .8, .12); add(BT - 3.0, snd("tick", 0, 2.4, .1), .16); ends(LUNGE - .1, snd("rise2"), .14)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
