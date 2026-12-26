"""The Last Passenger. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "taxi1", "last_passenger.mp4", "GLASGOW TAXI\n3:50 AM", "WHAT DO YOU DO?", "KEEP DRIVING", "BRAKE AS HARD AS YOU CAN"
exec(open("kit/snd_head.py").read())
c4 = lambda x: x - .04; nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
HOOD, HIT, CLOCK, GETS, GRIP, DRIP, ISNT, LOCK, MOVING, CANT, STOP, MINE, SHE, NEVER, GRIN, EMPTY, DOORS, SEAT, GLASS, FING, BRAKE, BAGO, LUNGE = 1.25, END_[0] + .1, c4(at_(1, "it's")), c4(at_(1, "he")), c4(at_(2, "and")), c4(at_(2, "it's")), c4(at_(3, "it")), c4(at_(4, "a")), c4(at_(4, "while")), c4(at_(4, "so")), c4(at_(4, "not")), END_[7] + .35, c4(at_(8, "is")), c4(at_(8, "i")), END_[8] + .35, c4(nth(10, "the", 1)), c4(at_(10, "and")), END_[10] + .4, c4(at_(11, "and")), END_[11] + .35, c4(at_(12, "b")), c4(at_(13, "the")), c4(at_(13, "open"))   # same beats as Taxi.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[3], T[4], .5), (END_[7], T[8], .3), (END_[9], T[10], .06), (END_[10], T[11], .2), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
road = curve((0, .8), (T[1] - .1, .8), (T[1], .55), (T[2], .55), (T[4], .8), (T[7], .5), (T[9], .4), (T[12], .9), (BT, 1.1))
fear = curve((0, .7), (T[1], .3), (T[3], .8), (T[4], .5), (T[6], .8), (T[8], 1.2), (T[11], 1.1), (BT, 1.6))
under += (bed("wind", .020) * road + bed("washer", .012) * road + bed("dread", .03) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
hook(HIT); drip_(.1, HIT - .3, .48, .75); add(HOOD, snd("boom"), .4); add(HOOD, snd("whoosh"), .15)
ends(T[1] + .1, snd("rev"), .22); add(CLOCK, snd("click"), .4); add(GETS, snd("slam"), .28); add(GETS + .1, snd("subdrop", 0, 1.8, .9), .28); add(GETS + .2, snd("cloth", 0, .9, .3), .35)
drip_(GETS + .5, T[3] - .1, .75, .42); add(GRIP, snd("cloth", 0, .7, .3), .35); add(DRIP, snd("whoosh"), .12)
add(T[3], snd("whooshslow"), .15); add(ISNT, snd("boom"), .5); drip_(ISNT + .3, T[4], .5, .8); beats(ISNT + .4, T[4], .4, .5)                                  # GAP: it isn't water
add(LOCK, snd("click"), .9); add(LOCK + .03, snd("metal", 0, .5, .3), .2); add(MOVING, snd("whoosh"), .12); add(CANT, snd("boom"), .3); add(STOP, snd("whooshslow"), .15)
drip_(T[5] + .3, T[6], .75, .4); add(END_[5] + .2, snd("breath", 0, .9, .3), .35); add(T[6], snd("cloth", 0, .7, .3), .35); drip_(END_[6] + .1, T[7], .6, .6)
add(T[7], snd("boom"), .55); add(MINE, snd("screech", 0, .8, .5), .18); beats(MINE, T[8], .5, .55)                                                              # GAP: it's my house
add(T[8], snd("subdrop", 0, 1.8, .9), .4); add(T[8], snd("cloth", 0, .7, .3), .35); add(SHE, snd("whoosh"), .14); add(NEVER, snd("breath", 0, .9, .3), .4); add(GRIN, snd("bones", 0, .9, .3), .4); drip_(GRIN + .3, T[9], .5, .7)
add(T[9], snd("drop1", 2, .5, .2), .9); beats(END_[9] + .3, T[10], .3, .55)                                                                                    # GAP: the dripping has stopped
add(EMPTY, snd("boom"), .5); add(DOORS, snd("click"), .8); add(SEAT, snd("whooshslow"), .15); [add(SEAT + .2 + .55 * k, snd("tick", 0, .3, .1), .5 - .08 * k) for k in range(5)]; beats(SEAT + .3, T[11], .4, .5)
add(T[11], snd("click"), .5); add(GLASS + .1, snd("creak", 0, .9, .3), .4); add(GLASS + .6, snd("squish", 0, .5, .2), .4)
[add(FING + .45 + .16 * k, snd("tapglass"), .5) for k in range(4)]; add(FING + .45, snd("subdrop", 0, 1.6, .8), .35); beats(FING + 1.0, T[12], .5, .55)
add(T[12], snd("tick", 0, 7.5, .2), .2); add(BRAKE, snd("whoosh"), .15); add(BRAKE + .1, snd("metal", 0, .5, .3), .15)
add(T[13], snd("whooshslow"), .14); add(BAGO, snd("cloth", 0, .7, .3), .45); ends(LUNGE - .02, snd("rise1"), .34)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
for s, g in ((c4(at_(0, "and")), .12), (END_[3] + .75, .14), (c4(at_(5, "like")), .1), (END_[5] + .45, .12), (END_[9] + 1.0, .16), (END_[12] - .25, .12)): add(s, snd("whoosh"), g)
add(END_[9] + 1.0, snd("boom"), .45)
exec(open("kit/snd_tail.py").read())
