"""The Man on Camera Six. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "cctv1", "camera_six.mp4", "DERBY CAR PARK\n2:50 AM", "WHAT DO YOU DO?", "KILL THE LIGHTS", "RUN FOR THE STAIRS"
exec(open("kit/snd_head.py").read())
HIT, FEED, LOOKS, OPS, PRESS, B6, B5, B4, DRAG, FEET, SLAP, GONE, RUN, RISE, LUNGE = END_[0] + .1, at_(2, "a") - .1, at_(3, "then") - .05, at_(5, "speak") - .05, at_(5, "press") + .25, at_(7, "black"), at_(7, "five"), at_(7, "four"), at_(8, "and") - .05, END_[9] + .35, at_(11, "just") - .1, at_(12, "they") - .05, at_(13, "b") - .1, at_(14, "he's") - .1, at_(14, "keys") + .05   # same beats as Cctv.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[3], T[4], .2), (END_[4], T[5], .25), (END_[6], T[7], .3), (END_[9], T[10], .0), (END_[11], T[12], .25), (LUNGE - .35, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
feed = curve((0, 1), (T[1] - .05, 1), (T[1], .35), (FEED - .05, .35), (FEED, 1), (T[5] - .05, 1), (T[5], .35), (T[8] - .05, .35), (T[8], 1), (T[9], .3), (BT, .4))
fear = curve((0, .6), (T[1], .35), (T[3], .8), (T[5], .5), (T[7], 1.0), (T[9], 1.2), (T[12], 1.0), (BT, 1.6))
under += (bed("fluoro", .010) * feed + bed("dread", .03) * fear + bed("wind", .006)) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def step(at, g): add(at, snd("soft", 0, .4, .2), g)
def drag_(at, d, g): add(at, snd("grab", 0, d, .2), g); add(at, snd("cloth", 0, d, .2), g * .6)
hook(HIT); [(add(j, snd("boom"), .35), step(j, .4)) for j in (.55, 1.15, 1.8, 2.5, 3.2) if j < HIT - .2]; add(1.15, snd("squish", 0, .3, .12), .55); add(HIT, snd("power", 0, .4, .2), .25)
ends(T[1] + .1, snd("rev"), .22); add(at_(2, "camera"), snd("click"), .3); add(FEED, snd("click"), .5); add(FEED, snd("subdrop", 0, 2.0, .9), .3)
add(T[3], snd("cloth", 0, 1.3, .4), .4); ends(LOOKS + .5, snd("rise1"), .22); add(LOOKS + .5, snd("boom"), .4); add(LOOKS + .5, snd("metal"), .14); beats(END_[3], T[4], .4, .5)      # GAP: he looks at me
[add(T[4] + .15 + .35 * k, snd("whoosh", 0, .3, .15), .1) for k in range(int((T[5] - T[4]) / .35))]; add(END_[4] + .1, snd("screech", 0, .9, .6), .14)                          # GAP: he waves
add(T[5], snd("whoosh"), .12); [add(T[5] + .35 + .22 * k, snd("tick", 0, .12, .05), .45) for k in range(3)]; [add(PRESS + q, snd("tick", 0, .12, .05), .7) for q in (0, .31)]
add(T[6] + .1, snd("breath", 0, .9, .3), .35); beats(END_[6] + .3, T[7], .45, .5)
[(add(b, snd("power", 0, .6, .3), .4), add(b, snd("click"), .7), add(b, snd("boom"), g)) for b, g in ((B6, .3), (B5, .4), (B4, .5))]                                                # screens die one by one
[(step(T[8] + .63 * k, .32), drag_(T[8] + .25 + .63 * k, .5, .24)) for k in range(int((T[9] + .1 - T[8]) / .63))]                                                                   # his steps and what he pulls
ends(T[9] + .5, snd("rev"), .2); beats(END_[9] + .1, FEET, .4, .4); add(FEET + .55, snd("boom"), .55); add(FEET + .55, snd("creak", 0, .9, .3), .3); beats(FEET + 1.0, T[10], .5, .55) # GAP: silence, then feet at the door
add(T[10], snd("whoosh"), .14); add(at_(10, "still"), snd("click"), .3)
add(SLAP, snd("slam"), .5); add(SLAP, snd("squish", 0, .5, .2), .7); add(SLAP, snd("screech", 0, .8, .5), .24); [add(s, snd("drop1", 2, .5, .2), .5) for s in np.arange(END_[11] + .3, T[12], .6)]; THERE = END_[11] + .36; add(THERE - .16, snd("power", 0, .3, .1), .45); add(THERE, snd("boom"), .6); add(THERE, snd("screech", 0, .7, .4), .3)
add(T[12] + .3, snd("cloth", 0, .6, .2), .3); add(GONE, snd("subdrop", 0, 2.0, .9), .32); beats(END_[12], T[13], .5, .55)
add(T[13], snd("tick", 0, 7, .2), .2); add(T[13] + .75, snd("click"), .7); add(RUN, snd("whoosh"), .16); [step(RUN + .3 * k, .25) for k in range(5)]
[add(RISE + .12 * k, snd("tapglass", 0, .1, .05), .22) for k in range(5)]; add(RISE, snd("creak", 0, .8, .3), .35); ends(LUNGE - .02, snd("rise1"), .34)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .7, .4), .36)
FLOOR, STARE, DIAL, EMPTY, DEADF, KNOB = at_(2, "someone") - .04, at_(5, "can't") - .04, [a for w, a in L[5]["w"] if w == "you"][1] - .04, END_[6] + .15, B4 + .55, at_(10, "right") - .04
add(FLOOR, snd("whoosh"), .13); add(FLOOR + .1, snd("drop1", 2, .5, .2), .4); add(STARE, snd("boom"), .4); add(STARE, snd("metal", 0, .8, .5), .16); add(DIAL, snd("click"), .3)
add(EMPTY, snd("click"), .5); add(EMPTY + .05, snd("subdrop", 0, 1.8, .9), .32); add(DEADF, snd("breath", 0, .8, .3), .35); add(KNOB + .45, snd("creak", 0, .9, .3), .5); add(KNOB + 1.1, snd("click"), .5)
exec(open("kit/snd_tail.py").read())
