"""Door Twenty-Six, told properly (@hideorscream, 28 Dec). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "advent2", "door_twenty_six2.mp4", "ONE RULE", "HIDE OR SCREAM?", "KEEP HIDING", "SCREAM FOR HELP"
exec(open("kit/snd_head.py").read())
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM", vend=round(BT - 3.0, 3))
nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
HIT, CUT1, CUT2, RULE, SEE, REAL, BY, D28, YOU2, SLAM, SHOCK, LOOK, BLINK, D29, FACE, INS, REV, SCREAM = END_[0] + .03, T[0] + .5, T[0] + 1.2, T[1] + .3, at_(2, "that's"), at_(2, "right") - .05, at_(3, "something's") - .05, at_(4, "but") - .05, nth(4, "you", 1), at_(5, "slam") - .05, at_(5, "shut") + .2, at_(6, "you") - .05, at_(6, "with") - .05, at_(7, "last") - .05, at_(7, "face") - .2, at_(7, "from") - .05, END_[7] + .05, at_(8, "or") - .05   # same beats as Advent2.tsx
GRIN, CLIMB, LUNGE = REV + .35, SCREAM + .55, END_[8] + .05
EXTRA = [[round(float(T[2]), 3), "DOOR 26", 1.0], [round(float(T[3]), 3), "DOOR 27", 1.0], [round(float(D28), 3), "DOOR 28", 1.0], [round(float(D29), 3), "DOOR 29", 1.0]]
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .05, .05), (SHOCK, T[6], .08), (END_[6], T[7], .06), (END_[7], GRIN, .03), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
under += (bed("wind", .008) + bed("dread", .030) * curve((0, .6), (T[1], .25), (T[3], .8), (T[5], 1.1), (T[6], .5), (T[7], 1.1), (BT, 1.6))) * gate
def paper(a, g=.5): add(a, snd("grab", 0, .3, .1), g); add(a + .12, snd("cloth", 0, .35, .15), g * .6); add(a + .2, snd("creak", 0, .35, .12), g * .55)   # a cardboard door pulled open
def rustle(a, d, g): add(a, snd("pom", .2, d, d * .4), g)   # needles moving
def beats(a, b, g0, g1, per=.95): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, per)]
hook(HIT); sfx[:int(.5 * SR)] *= 1.4; paper(.02, .5); add(CUT1, snd("cloth", 0, .5, .2), .4); add(CUT1 + .3, snd("cloth", 0, .4, .2), .35); rustle(CUT2, .8, .4); rustle(HIT, 1.0, .4)
add(RULE, snd("cloth", 0, .5, .2), .3); add(at_(1, "never") - .03, snd("boom"), .4); add(at_(1, "door") - .05, snd("bones", 0, .7, .2), .45); add(at_(1, "door") - .05, snd("whoosh"), .15)   # the claw, out of the door it opened
paper(T[2] - .05, .6); add(REAL, snd("whooshslow"), .16)
paper(T[3], .6); add(BY, snd("boom"), .42); add(BY, snd("subdrop", 0, 1.4, .8), .3)
add(T[4], snd("whoosh"), .16); add(T[4] + .05, snd("cloth", 0, .5, .2), .3); paper(D28, .65); add(YOU2, snd("metal"), .26)
beats(T[5], SLAM, .5, .7, .7); add(T[5], snd("hitglass"), .3); add(SLAM + .28, snd("slam"), .6); add(SLAM + .28, thud(90, .3, 11), .7); add(SLAM - .1, snd("whoosh"), .25)
paper(T[6] + .05, .5); add(LOOK, snd("whooshslow"), .15); beats(LOOK, T[7], .4, .65, .85)
add(BLINK + .32, snd("hitglass"), .5); add(BLINK + .34, snd("subdrop", 0, 1.2, .8), .32); rustle(BLINK + .4, .6, .35)   # GAP: two baubles open their eyes
paper(D29, .7); add(FACE, snd("boom"), .42); add(INS, snd("metal"), .28); rustle(INS + .1, .8, .4)
rustle(REV - .05, .9, .7); add(REV, snd("bones", 0, .9, .3), .5); ends(GRIN, snd("rise1"), .22); add(GRIN, snd("slam"), .75); add(GRIN, snd("screech", 0, .9, .5), .34)   # GAP: the branches part
add(SCREAM, snd("whoosh"), .2); add(SCREAM + .02, snd("metal"), .32); rustle(CLIMB, .7, .15); add(BT - 3.0, snd("tick", 0, 2.4, .1), .16); ends(LUNGE - .1, snd("rise2"), .14)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
