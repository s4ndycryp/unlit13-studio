"""The Launderette. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "wash1", "launderette.mp4", "BRADFORD LAUNDERETTE\n2:20 AM", "WHAT DO YOU DO?", "OPEN THE MACHINE", "LEAVE THROUGH THE BACK"
exec(open("kit/snd_head.py").read())
c4 = lambda x: x - .04; nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
HIT, ONE, OUTS, LEAK, TOWEL, POL, GLOW, POSTER, OFF, SPR, LIT, FROM, NINE, CHAIR, BEHIND, TURN, TAP, BADGE, TORN, BACK, GONE, LUNGE = END_[0] + .1, c4(at_(1, "one")), c4(at_(2, "and")), c4(at_(3, "and")), c4(at_(4, "blood")), c4(at_(4, "police")), c4(at_(4, "and")), c4(at_(5, "when")), c4(at_(6, "lights")) + .15, c4(at_(6, "spray")), END_[6] + .15, c4(at_(7, "from")), c4(at_(7, "machine")), c4(nth(8, "then", 1)), c4(at_(9, "right")), END_[9] + .3, c4(at_(10, "something")), c4(nth(11, "it's", 1)), END_[11] + .45, c4(at_(12, "b")), c4(at_(13, "and")), c4(at_(13, "there"))   # same beats as Wash.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[3], T[4], .35), (LIT, T[7], .3), (END_[8], T[9], .25), (END_[9], T[10], .1), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
drum = curve((0, 1.3), (T[1] - .1, 1.2), (T[1], .8), (OUTS, .8), (OUTS + .1, .4), (T[3], .5), (T[3] + .1, 1.4), (T[4], .7), (T[6], .6), (T[9], .4), (T[10], 1.2), (TAP, .8), (T[11], .25), (T[12], .1), (BT, 0))   # the drum turns, then runs down and stops
fear = curve((0, .6), (T[1], .3), (T[3], .8), (T[4], .5), (T[6], .9), (T[9], 1.2), (T[11], 1.1), (BT, 1.6))
under += (bed("washer", .030) * drum + bed("dread", .03) * fear + bed("fluoro", .006) * curve((0, 1), (OFF, 1), (OFF + .05, 0), (T[10] - .05, 0), (T[10], .8), (BT, .8))) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def step(at, g): add(at, snd("soft", 0, .4, .2), g)
def drip_(at, g): add(at, snd("drop1", 2, .5, .2), g)
hook(HIT); [(add(j, snd("boom"), .35), add(j, snd("squish", 0, .4, .2), .45)) for j in (.55, 1.15, 1.8)]; add(2.5, snd("tapglass"), .8); add(2.5, snd("boom"), .4)
ends(T[1] + .1, snd("rev"), .22); add(ONE, snd("whoosh"), .13); add(ONE + .1, snd("subdrop", 0, 1.8, .9), .25); add(T[2] + .2, snd("cloth", 0, .9, .3), .35); add(OUTS, snd("creak", 0, .7, .3), .22); [step(OUTS + .1 + .45 * k, .22) for k in range(3)]
add(T[3] + .3, snd("squish", 0, 1.0, .4), .4); add(LEAK, snd("whoosh"), .13); [drip_(s, .7) for s in np.arange(LEAK + .35, T[4], .55)]                                    # GAP: it leaks out under the door
add(TOWEL, snd("cloth", 0, .5, .2), .22); [add(POL + .35 + .38 * k, snd("spray", 0, .26, .1), .3) for k in range(3)]; add(GLOW + .25, snd("whooshslow"), .2); add(GLOW + .3, snd("boom"), .35)
add(T[5], snd("click"), .3); add(POSTER, snd("boom"), .4); add(POSTER, snd("metal", 0, .9, .5), .14)
add(OFF, snd("click"), .85); add(OFF + .02, snd("power", 0, .7, .3), .35); [add(SPR + .1 + .4 * k, snd("spray", 0, .28, .1), .42) for k in range(max(2, int((LIT - SPR) / .4)))]
[step(LIT + .1 + .5 * k, .32 + .03 * k) for k in range(int((T[8] - LIT) / .5))]; beats(LIT + .3, T[7], .35, .4)                                                                   # GAP: one print, one step
[step(T[8] + .2 * k, .32) for k in range(8)]; add(T[8], snd("cloth", 0, .8, .3), .3); [step(CHAIR + .24 * k, .4) for k in range(6)]
add(BEHIND + .25, snd("boom"), .45); add(BEHIND + .6, snd("boom"), .55); beats(BEHIND + 1.0, TURN, .45, .5); add(TURN, snd("breath", 0, .9, .3), .5); beats(TURN + .4, T[10], .5, .55)            # GAP: I turn round
add(T[10], snd("click"), .6); add(T[10], snd("creak", 0, 1.4, .5), .22); [add(TAP + .42 * k, snd("tapglass"), .8 - .1 * k) for k in range(4)]
add(BADGE, snd("boom"), .5); add(BADGE, snd("screech", 0, .8, .5), .2); add(TORN, snd("cloth", 0, .5, .2), .4); add(TORN, snd("subdrop", 0, 1.6, .8), .32); beats(TORN + .3, T[12], .5, .55)
add(T[12], snd("tick", 0, 7.5, .2), .2); add(BACK, snd("whoosh"), .15); add(BACK + .1, snd("cloth", 0, 1.0, .3), .35)
add(T[13], snd("whooshslow"), .14); add(GONE, snd("creak", 0, .7, .3), .3); ends(LUNGE - .02, snd("rise1"), .34)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
