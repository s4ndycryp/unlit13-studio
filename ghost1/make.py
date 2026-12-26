"""The Ghost Train. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "ghost1", "ghost_train.mp4", "BLACKPOOL PIER\n11:00 PM", "WHAT DO YOU DO?", "SWITCH ON ALL THE LIGHTS", "RIDE IT TO THE END"
exec(open("kit/snd_head.py").read())
c4 = lambda x: x - .04; nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
ROW, DRIP, HIT, CLOCK, HOME, PAINT, SELF, NEW, WRONG, POT, EYE, DARK, TWENTY, HES, LIGHT, G6, SEAT, WARM, G7, HOOK, GONE, G8, LISTEN, G9, WHO, BOSS, STILL, G10, RIDE, ROLL, GAP, LUNGE = c4(at_(0, "dummies")), c4(at_(0, "ghost")), END_[0] + .1, c4(at_(1, "it's")), c4(nth(1, "the", 1)), c4(at_(2, "i")), END_[2] - .35, c4(at_(3, "and")), c4(at_(3, "wrong")), c4(at_(4, "and")), END_[4] + .3, c4(at_(5, "your")), c4(at_(5, "to")), c4(at_(5, "he's")), c4(at_(6, "to")), END_[6] + .3, c4(at_(7, "with")), c4(at_(7, "and")), END_[7] + .35, c4(at_(8, "where")), c4(at_(8, "that's")), END_[8] + .3, c4(at_(9, "and")), END_[9] + .35, c4(at_(10, "somebody's")), c4(at_(10, "it's")), c4(at_(10, "he")), END_[10] + .4, c4(at_(11, "b")), END_[11] - .1, c4(at_(12, "now")), c4(at_(12, "only"))   # same beats as Ghost.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[4], T[5], .3), (END_[6] + .6, T[7], .3), (END_[9], T[10], .12), (END_[10], T[11], .3), (LUNGE - .25, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .7), (T[1], .3), (T[3], .7), (T[4], .9), (T[5], .5), (HES, 1), (T[7], .8), (T[9], 1.0), (T[10], 1.3), (BT, 1.6))
ride = curve((0, 0), (T[6] - .05, 0), (T[6], 1.6), (G6 + .8, .5), (T[7], 1.2), (SEAT, 0), (T[9] - .05, 0), (T[9] + .2, 1.6), (G9 + 1, .2), (T[10], 1.2), (BOSS, 0), (BT, 0))    # the car on its rails
under += (bed("wind", .016) + bed("washer", .035) * ride + bed("dread", .03) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def clack(a, b, g0, g1): [add(s, snd("metal", 0, .22, .15), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b, .34)]
hook(HIT); add(.2, snd("creak", 0, .9, .3), .35); add(ROW, snd("boom"), .45); add(DRIP, snd("whoosh"), .14); drip_(DRIP + .1, HIT, .4, .75)
ends(T[1] + .1, snd("rev"), .22); add(CLOCK, snd("tick", 0, 1.2, .2), .35); add(HOME, snd("whoosh"), .1)
for s in (T[2], PAINT, SELF): add(s, snd("creak", 0, .6, .2), .3); add(s, snd("whoosh"), .12)
add(T[3], snd("breath", 0, .9, .3), .3); add(NEW, snd("boom"), .55); add(NEW, snd("subdrop", 0, 1.8, .9), .35); add(WRONG, snd("bones", 0, .7, .3), .3); beats(END_[3], T[4], .4, .5)
drip_(T[4] + .1, POT, .5, .75); add(POT, snd("metal", 0, .5, .3), .22); add(EYE, snd("boom"), .5); add(EYE + .5, snd("bones", 0, .4, .2), .35); beats(EYE + .4, T[5], .5, .55)                    # GAP: one of the eyes is real
add(DARK, snd("power", 0, .7, .3), .3); add(HES, snd("boom"), .45); drip_(HES + .3, T[6], .5, .55)
add(T[6], snd("click"), .7); clack(T[6] + .2, G6 + .6, .32, .12); add(LIGHT, snd("whoosh"), .14); add(G6, snd("breath", 0, .9, .3), .35); clack(T[7] - .9, SEAT, .08, .34)                     # GAP: the car goes, and comes back
add(SEAT, snd("squish", 0, .7, .3), .45); add(WARM, snd("boom"), .4); drip_(WARM + .3, G7, .5, .6); beats(G7, T[8], .5, .5)
add(T[8], snd("whoosh"), .12); add(HOOK, snd("creak", 0, .6, .2), .25); add(GONE, snd("boom"), .55); add(GONE, snd("screech", 0, .8, .5), .16); beats(G8, T[9], .5, .55)
add(T[9], snd("click"), .85); clack(T[9] + .2, G9 + .8, .34, .05); add(LISTEN, snd("breath", 0, .9, .3), .35); clack(T[10] - .7, BOSS, .08, .34)                                             # GAP: listening
add(WHO, snd("subdrop", 0, 1.6, .8), .35); add(BOSS, snd("boom"), .55); add(STILL, snd("squish", 0, .6, .3), .35); drip_(STILL + .3, T[11], .5, .7); beats(G10, T[11], .55, .6)
add(T[11], snd("tick", 0, 7.0, .2), .2); add(RIDE, snd("whoosh"), .15); add(ROLL, snd("whooshslow"), .15); [add(ROLL + .2 + .3 * k, snd("soft", 0, .4, .2), .3 + .06 * k) for k in range(5)]
add(GAP, snd("creak", 0, .5, .2), .4); ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("bones", 0, .6, .3), .5); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
