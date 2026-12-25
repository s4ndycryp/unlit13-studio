"""What If Every Plant Woke Up at Night. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "plant1", "plants_awake.mp4", "LEEDS GLASSHOUSE\n3:00 AM", "WHAT DO YOU DO?", "FREEZE FOR 20 SECONDS", "CUT IT"
exec(open("kit/snd_head.py").read())
HIT, AWAKE, TOUCH, OPEN, REACT, CUT, LUNGE = END_[0] + .1, at_(3, "and") - .1, at_(4, "brushes") + .25, at_(10, "biggest"), END_[11] + .45, at_(13, "b") - .1, at_(14, "leaning") + .45   # same beats as Plant.tsx
EXTRA = [[round(T[5] + .1, 3), "TOUCH 1 OF 2"]]
gate = np.ones(N)                                                # the leaves carry the room; when they stop there is nothing
for a, b, v in ((END_[0], T[1] - .1, .03), (TOUCH, T[5], .25), (END_[5], T[6], .3), (END_[7] - .05, T[8], .0), (END_[9], T[10], .15), (END_[10], T[11], .3), (END_[11], T[12], .12), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
rust = curve((0, .9), (T[1], .35), (T[3], .5), (AWAKE, 1.3), (T[5], .6), (T[6], 1.0), (END_[6], 1.9), (T[7] + .3, 1.5), (T[7] + .8, 0), (T[10], 0), (OPEN, .9), (T[11], .6), (T[14], 1.1), (BT, 1.4))
fear = curve((0, .5), (T[1], .35), (T[3], .7), (T[5], 1.0), (T[8], .7), (T[10], 1.2), (T[12], 1.2), (BT, 1.6))
under += (bed("bush", .024) * rust + bed("dread", .03) * fear + bed("wind", .008)) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def leaf_(at, g, d=.35): add(at, snd("pom", rng.uniform(.2, 2.5), d, .2), g)
hook(HIT); [(add(j, snd("boom"), .35), add(j, snd("squish", 0, .4, .2), .5), leaf_(j, .5)) for j in (.55, 1.15, 1.8)]; (add(2.46, snd('squish', 0, .5, .2), .7), add(2.48, snd('thump', 0, .4, .2), .6), add(3.0, snd('creak', 0, .7, .3), .4), add(3.0, snd('boom'), .35)); [leaf_(.25 + .09 * k, .22, .15) for k in range(12)]; add(HIT + .16, snd("squish", 0, .8, .3), .6)
ends(T[1] + .1, snd("rev"), .22)
add(at_(2, "one") + .05, snd("tick", 0, .12, .05), .5); add(at_(2, "two"), snd("tick", 0, .12, .05), .6); add(at_(2, "shuts"), snd("squish", 0, .5, .2), .7); add(at_(2, "shuts"), snd("thump", 0, .4, .2), .5)   # fly touches, trap snaps
add(T[3], snd("whooshslow"), .16); [leaf_(AWAKE + .15 + .13 * k, .4, .3) for k in range(9)]; add(AWAKE + .3, snd("creak", 0, 1.6, .5), .3); add(AWAKE, snd("subdrop", 0, 2.0, .9), .3)
add(T[4] + .1, snd("cloth", 0, .8, .3), .35); leaf_(TOUCH, .9, .4); beats(TOUCH + .5, T[5], .45, .5)                       # GAP: a leaf, then a heartbeat
add(T[5], snd("squish", 0, .7, .3), .5); add(T[5] + .1, snd("boom"), .45); add(T[5] + .1, snd("metal"), .2); beats(END_[5], T[6], .4, .45)
[leaf_(T[6] + .55 + .165 * k, .25 + .03 * k, .22) for k in range(14)]; ends(T[7] + .75, snd("rise1"), .2)                      # one flower at a time
beats(END_[7] + .5, T[8], .3, .55); add(END_[7] + .55, snd("breath", 0, .9, .3), .35)                                            # GAP: silence, one breath
add(at_(8, "watering"), snd("hitglass"), .22); add(at_(8, "dave's"), snd("metal", 0, .8, .5), .14)
d0 = at_(9, "but"); [add(s, snd("drop1", 2, .5, .2), .75) for s in np.arange(d0 + .3, T[10], .556)]                              # GAP: red drops
add(T[9], snd("whoosh"), .14); add(d0, snd("subdrop", 0, 2.4, .9), .32)
add(OPEN, snd("creak", 0, 2.2, .5), .42); add(OPEN + .2, snd("squish", 0, 1.2, .4), .35); beats(END_[10] + .1, T[11] - .5, .45, .5); ends(T[11] - .4, snd("rise2"), .24)           # GAP: it opens
add(T[11] - .33, snd("slam"), .7); add(T[11] - .33, snd("screech", 0, .8, .5), .32); add(T[11] - .33, snd("metal", 0, 1.2, .8), .36)
add(REACT, snd("breath", 0, 1.0, .3), .5); beats(REACT + .5, T[12], .45, .5)                                                   # GAP: my face
add(T[12] - .05, snd("whooshslow"), .16); add(T[12], snd("squish", 0, 1.0, .4), .25)
add(T[13], snd("tick", 0, 6.5, .2), .2); add(CUT + .15, snd("hitglass"), .3); add(CUT + .1, snd("whoosh"), .15)
add(T[14] - .1, snd("creak", 0, 1.6, .4), .45); ends(LUNGE - .35, snd("rise4"), .4)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36); add(LUNGE + .05, snd("squish", 0, .8, .3), .6)
exec(open("kit/snd_tail.py").read())
