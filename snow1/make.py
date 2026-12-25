"""The Snowman That Moves When You Blink. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "snow1", "snowman_blink.mp4", "BACK GARDEN, LEEDS\n1:15 AM", "WHAT DO YOU DO?", "KEEP STARING", "RUN INSIDE"
exec(open("kit/snd_head.py").read())
HOP, FAR, B1, B2 = END_[0] + .1, at_(2, "now"), END_[5] + .05, at_(9, "again") + .35; OPEN2 = max(B2 + .1, at_(9, "now") - .2); LUNGE = at_(16, "blink") + .05   # same beats as Snow.tsx
gate = np.ones(N)                                                # the bed dies before every scare and in the big gaps
for a, b, v in ((HOP - .12, HOP + .5, .03), (END_[4] - .1, B1 - .1, .3), (B1 - .1, T[6], .03), (B2 - .2, OPEN2, .05), (END_[10], T[11], .35), (END_[11], T[12], .25), (END_[12], T[13], .02), (LUNGE - .4, LUNGE, .03)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
gust = curve((0, .8), (T[7], .7), (END_[8] - .4, .8), (END_[8] + .2, 2.6), (T[9] - .1, 2.0), (T[10], .9), (T[12] - .1, .9), (T[12], .15), (T[13] - .05, .15), (T[13], 1.2), (BT, 1.4))
fear = curve((0, .5), (T[1], .3), (T[6], .6), (T[9], .9), (T[12], .7), (T[13], 1.3), (BT, 1.6))
under += (bed("wind", .03, 2) * gust + bed("dread", .03) * fear) * gate
def scrape(at, d, g): add(at, snd("icecrack", 1, d, .1), g); add(at, snd("cloth", .2, d, .2), g * .4)   # something heavy dragged over snow
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
hook(HOP); scrape(at_(0, "moves") - .05, .5, .55); add(HOP, snd("icecrack", 3, .8, .3), .4)
ends(T[1] + .1, snd("rev"), .25); add(T[1] + .5, snd("snowstep", .5, 2.2, .3), .3)
add(T[2], snd("whooshslow"), .12); add(FAR, snd("thump"), .55); scrape(FAR - .3, .8, .5)
add(T[3], snd("whooshslow"), .12); scrape(T[3] + 1.3, 2.0, .35)
add(T[4] + .1, snd("snowstep", 3, 1.4, .2), .5); beats(END_[4] + .05, T[5] + .3, .4, .6)          # GAP: the stare, only his heart
add(B1 - .1, snd("whoosh"), .16); steps = np.linspace(B1 + .2, T[6] - .45, 3)
[add(s, snd("snowstep", q, .42, .12), g) for s, q, g in zip(steps, (.5, 1.6, 3.0), (.55, .8, 1.1))]   # GAP: eyes shut, three crunches, each closer
add(T[6], snd("boom"), .75); add(T[6], snd("screech", 0, .8, .5), .28); add(at_(6, "tilted"), snd("creak", 0, 1.2, .3), .4)
[add(T[7] + q, snd("soft"), .22) for q in (.7, 1.5)]
beats(T[8] + .2, END_[8], .35, .5); add(END_[8] + .1, snd("breath", 0, 1.3, .3), .4)                  # GAP: wind in his open eyes
add(B2, snd("whoosh"), .16); add(OPEN2, snd("slam"), .7); add(OPEN2, snd("screech", 0, .9, .5), .26); add(at_(9, "not"), snd("bones", 0, 1.6, .3), .5)
[add(T[10] + q, snd("icehit"), g) for q, g in ((.1, .6), (.9, .5), (1.5, .7))]; add(T[10] + .2, snd("icecrack", 5, 2.2, .5), .5); add(END_[10] + .1, snd("breath", 0, 1.1, .3), .6); add(END_[10] + .4, snd("icehit"), .5)   # GAP: it breathes
add(T[11] + .1, snd("snowstep", 6, 1.6, .2), .5); [add(s, snd("drop1", 2, .5, .2), .75) for s in np.arange(END_[11] + .05, T[12], .52)]   # GAP: drips behind him
add(T[12] + .1, snd("subdrop", 0, 2.0, .8), .3); ends(T[13] - .3, snd("rise1"), .4)
add(T[13], snd("slam"), .75); add(T[13], snd("metal"), .5); add(T[13], snd("screech", 0, 1.3, .7), .38); add(END_[13] + .1, snd("breath", 0, .8, .2), .55); add(END_[13] + .1, snd("bones", 2, .8, .2), .35)
beats(T[14], LUNGE - .4, .42, .62); add(T[15], snd("tick", 0, 3.6, .1), .2); ends(LUNGE - .35, snd("rise4"), .45)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .72, .35), .36); add(LUNGE + .1, snd("icecrack", 0, .6, .3), .5)
exec(open("kit/snd_tail.py").read())
