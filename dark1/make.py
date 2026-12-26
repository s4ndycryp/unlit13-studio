"""The Darkroom. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "dark1", "darkroom.mp4", "LEEDS FILM LAB\n11:56 PM", "WHAT DO YOU DO?", "KEEP THE RED LIGHT ON", "RUN FOR THE DOOR"
exec(open("kit/snd_head.py").read())
c4 = lambda x: x - .04; nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
SHOW, LAST, HIT, MID, ROLL, TWELVE, NONAME, P2, BED, EYES, PAPER, WORK, BULB, G5, G6, LOOK, SHUT, BOLT, ITSME, G8, IN, G9, HEAR, G10, RUN, DYING, LUNGE = c4(at_(0, "show")), c4(at_(0, "and")), END_[0] + .1, c4(at_(1, "it's")), c4(at_(1, "somebody")), c4(at_(1, "twelve")), c4(at_(1, "no")), c4(nth(2, "photo", 1)), c4(at_(3, "and")), END_[3] + .35, c4(at_(4, "black")), c4(at_(4, "so")), c4(at_(4, "with")), END_[5] + .3, END_[6] + .3, c4(at_(7, "i")), c4(nth(7, "it's", 1)), c4(nth(7, "i", 1)), c4(at_(8, "it's")), END_[8] + .35, c4(at_(9, "inside")), END_[9] + .35, c4(at_(10, "opening")), END_[10] + .4, c4(at_(11, "b")), END_[11] - .1, c4(at_(12, "dying"))   # same beats as Dark.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[3], T[4], .4), (END_[8], T[9], .1), (END_[9], T[10], .25), (END_[10], T[11], .3), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .7), (T[1], .3), (T[3], .8), (T[4], .5), (T[5], .8), (T[8], 1.1), (T[10], 1.3), (BT, 1.6))
under += (bed("fluoro", .007) * curve((0, 1), (T[8], 1), (BT, 1.6)) + bed("dread", .03) * fear + bed("wind", .006)) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def snap(at, g): add(at, snd("click"), g); add(at + .05, snd("metal", 0, .25, .2), g * .35)     # a camera shutter
hook(HIT); drip_(.15, SHOW, .5, .6); snap(SHOW, .8); snap(LAST, .9); add(LAST, snd("boom"), .45)
ends(T[1] + .1, snd("rev"), .22); add(MID, snd("tick", 0, 1.4, .2), .4); add(ROLL, snd("metal", 0, .5, .3), .22); add(TWELVE, snd("whooshslow"), .16); add(NONAME, snd("cloth", 0, .5, .2), .4)
snap(T[2], .8); snap(P2, .8); snap(T[3], .9); add(BED, snd("boom"), .5); add(BED, snd("squish", 0, .6, .3), .35); beats(EYES, T[4], .4, .5)
add(PAPER, snd("squish", 0, .5, .2), .22); drip_(PAPER + .3, WORK, .6, .4); add(WORK, snd("whoosh"), .1); add(BULB, snd("power", 0, .7, .3), .22)
snap(T[5], .9); beats(G5, T[6], .4, .5); snap(T[6], .95); add(T[6], snd("boom"), .4); beats(G6, T[7], .45, .5)                                                  # GAPS: each photo is nearer
snap(T[7], 1); add(T[7], snd("subdrop", 0, 1.6, .8), .3); add(LOOK, snd("whoosh"), .16); add(LOOK + .05, snd("breath", 0, .9, .3), .4); add(SHUT, snd("click"), .5); add(BOLT, snd("metal", 0, .6, .3), .35)
drip_(T[8] + .1, ITSME, .5, .6); add(ITSME, snd("boom"), .6); add(ITSME, snd("screech", 0, .8, .5), .18); beats(G8, T[9], .5, .55)                               # GAP: the last photo is me
add(T[9], snd("whooshslow"), .16); add(IN, snd("subdrop", 0, 1.8, .9), .4); add(IN + .1, snd("bones", 0, .5, .2), .22); add(G9, snd("squish", 0, .8, .3), .4); drip_(G9 + .3, T[10], .45, .5)
add(T[10], snd("breath", 0, .9, .3), .4); add(HEAR, snd("creak", 0, 1.6, .5), .6); add(G10, snd("boom"), .5); add(G10, snd("bones", 0, .7, .3), .3); beats(G10 + .2, T[11], .5, .55)     # GAP: the cupboard opens
add(T[11], snd("tick", 0, 7.5, .2), .2); add(RUN, snd("whoosh"), .15); [add(DYING + .15 + .33 * k, snd("click"), .3 + .1 * (k % 2)) for k in range(int((LUNGE - DYING) / .33))]; add(DYING, snd("power", 0, .7, .3), .3)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("click"), .9); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
snap(END_[2] - .3, .85); add(END_[7] + .35, snd("whoosh"), .12)
exec(open("kit/snd_tail.py").read())
