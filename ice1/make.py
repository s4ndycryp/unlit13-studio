"""Red Under the Ice. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "ice1", "red_ice.mp4", "CARDIFF ICE RINK\n1:00 AM", "WHAT DO YOU DO?", "STAY IN THE MACHINE", "RUN ACROSS THE ICE"
exec(open("kit/snd_head.py").read())
c4 = lambda x: x - .04; nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
REDS, HIT, CLOCK, HOME, SIZE, COS, EYES, ALL, DIDNT, INCH, NOTH, REFL, UP, PENG, NINES, HEAR, SLOW, BEH, CUTS, RUN, LUNGE = 1.35, END_[0] + .1, c4(at_(1, "it's")), c4(at_(1, "everyone's")), c4(at_(2, "size")), c4(at_(2, "and")), END_[3] + .35, c4(at_(4, "all")), c4(at_(4, "i")), c4(at_(5, "the")), c4(at_(5, "nothing")), c4(at_(6, "it's")), END_[7] + .15, c4(nth(8, "the", 1)), c4(at_(8, "and")), c4(at_(9, "so")), c4(at_(10, "slow")), c4(at_(10, "behind")), END_[10] + .45, c4(at_(11, "b")), c4(at_(12, "two"))   # same beats as Ice.tsx
OFF = T[9] + .6
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[6], T[7], .3), (END_[7], UP + .1, .05), (END_[9], T[10], .15), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
motor = curve((0, 1), (T[1] - .1, 1), (T[1], 1.3), (T[2], .4), (T[3] - .1, .4), (T[3], 1.1), (T[5], .8), (T[7], .5), (OFF, .7), (OFF + .5, 0), (BT, 0))   # the machine hums until I turn the key
fear = curve((0, .7), (T[1], .3), (T[3], .8), (T[5], .5), (T[6], .9), (T[8], 1.3), (T[10], 1.1), (BT, 1.6))
under += (bed("washer", .024) * motor + bed("wind", .010) * curve((0, .6), (OFF, .5), (OFF + .4, 1.4), (BT, 1.2)) + bed("dread", .03) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def blade(at, g): add(at, snd("icecrack", 0, .5, .25), g)
hook(HIT); add(.35, snd("icecrack", 0, .9, .4), .4); add(REDS, snd("boom"), .45); add(REDS, snd("whoosh"), .15); beats(REDS + .2, HIT, .35, .45)
ends(T[1] + .1, snd("rev"), .22); add(CLOCK, snd("click"), .5); add(HOME, snd("whoosh"), .12)
add(T[2], snd("cloth", 0, .7, .3), .3); add(SIZE, snd("metal", 0, .6, .3), .25); add(COS, snd("creak", 0, .9, .3), .32); add(COS, snd("subdrop", 0, 1.6, .8), .28); beats(COS + 1.2, T[3], .3, .4)
add(T[3] + .5, snd("squish", 0, .8, .3), .35); add(EYES, snd("breath", 0, .9, .3), .4)                                                                       # GAP: the ice turns pink
add(T[4], snd("whooshslow"), .15); add(ALL, snd("icecrack", 0, .8, .4), .35); add(DIDNT, snd("boom"), .4); beats(DIDNT + .5, T[5], .45, .5)
add(INCH, snd("icehit"), .5); add(NOTH, snd("subdrop", 0, 1.6, .8), .32); beats(END_[5], T[6], .4, .45)
add(T[6], snd("whoosh"), .12); add(REFL, snd("boom"), .55); add(REFL, snd("screech", 0, .8, .5), .15); beats(REFL + .4, T[7], .5, .55)                      # GAP: it is a reflection
add(UP, snd("boom"), .6); add(UP, snd("subdrop", 0, 1.8, .9), .4); [add(s, snd("drop1", 2, .5, .2), .55) for s in np.arange(UP + .5, PENG, .85)]
add(PENG, snd("bones", 0, .9, .3), .4); add(PENG, snd("boom"), .4); add(NINES, snd("metal", 0, .7, .3), .4); beats(END_[8], T[9], .5, .5)
add(T[9] + .45, snd("click"), .9); add(OFF, snd("power", 0, .7, .3), .45); add(HEAR, snd("breath", 0, .9, .3), .45); beats(END_[9], T[10], .45, .5)
add(T[10], snd("whooshslow"), .16); [blade(s, .3 + .05 * k) for k, s in enumerate(np.arange(SLOW + .1, T[11], (CUTS + 1.6 - SLOW) / 5.5))]; add(BEH + .25, snd("boom"), .45); beats(CUTS, T[11], .5, .55)     # GAP: skate cuts coming up behind
add(T[11], snd("tick", 0, 7.5, .2), .2); add(RUN, snd("whoosh"), .15); add(T[12] + .35, snd("boom"), .4); ends(LUNGE - .02, snd("rise1"), .34)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("icehit"), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
for s, g in ((c4(nth(5, "on", 1)), .1), (c4(at_(8, "right")), .16), (END_[8] + .35, .1), (END_[9] + .3, .14), (END_[11] - .1, .14)): add(s, snd("whoosh"), g)
exec(open("kit/snd_tail.py").read())
