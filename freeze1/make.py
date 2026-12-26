"""The Freezer Lorry. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "freeze1", "freezer_lorry.mp4", "DOVER LORRY PARK\n3:00 AM", "WHAT DO YOU DO?", "OPEN THE DOORS", "LOCK THEM AND DRIVE"
exec(open("kit/snd_head.py").read())
c4 = lambda x: x - .04; nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
INS, FULL, HIT, CLOCK, RUN, NOD, WARM, G2, UP, G3, K3, FROM, G4, INH, LOCK, OUTD, G5, QUIET, G6, HAND, G7, RED, HEAR, G9, BREATH, G10, DRIVE, DASH, LUNGE = c4(at_(0, "inside")), c4(at_(0, "full")), END_[0] + .1, c4(at_(1, "it's")), c4(at_(1, "one")), c4(at_(1, "and")), c4(at_(2, "it's")), END_[2] + .3, c4(nth(3, "the", 1)), END_[3] + .35, c4(at_(4, "three")), c4(at_(4, "from")), END_[4] + .3, c4(at_(5, "walkin")), c4(at_(5, "so")), c4(at_(5, "he")), END_[5] + .3, c4(at_(6, "and")), END_[6] + .3, c4(at_(7, "right")), END_[7] + .3, c4(at_(8, "it's")), c4(nth(9, "i", 1)), END_[9] + .3, c4(at_(10, "and")), END_[10] + .4, c4(at_(11, "b")), END_[11] - .1, c4(at_(12, "turning"))   # same beats as Freeze.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[4], T[5], .35), (QUIET, T[7], .12), (END_[7], T[8], .3), (END_[10], T[11], .2), (LUNGE - .25, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .7), (T[1], .3), (T[3], .7), (T[4], .9), (T[5], .5), (T[7], 1.1), (T[8], .9), (T[10], 1.3), (BT, 1.6))
motor = curve((0, .9), (T[1] - .1, .9), (T[1], 1.0), (T[2], .6), (T[4], .5), (T[8], .35), (T[10], .1), (BT, .1))    # the freezer motor, slowly giving up
under += (bed("wind", .015) + bed("washer", .018) * motor + bed("dread", .03) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def knock(at, g): add(at, thud(74, .32, 9), g); add(at, snd("metal", 0, .3, .2), g * .55)
hook(HIT); [knock(.1 + d, .85) for d in (.12, .62, 1.12)]; [knock(INS + d, .9) for d in (0, .5)]; add(FULL, snd("boom"), .5); add(FULL, snd("creak", 0, .8, .3), .3)
ends(T[1] + .1, snd("rev"), .22); add(CLOCK, snd("whoosh"), .1); add(RUN, snd("whooshslow"), .14); add(NOD, snd("breath", 0, .9, .3), .25)
add(T[2], snd("cloth", 0, .7, .3), .35); add(WARM, snd("boom"), .35); beats(G2, T[3], .3, .4)
add(T[3], snd("whoosh"), .1); [add(UP + .39 * k, snd("click"), .35) for k in range(6)]; beats(G3, T[4], .4, .5)
[knock(K3 + .1 + d, 1.0) for d in (0, .42, .84)]; add(FROM, snd("subdrop", 0, 1.8, .9), .4); add(FROM, snd("bones", 0, .6, .3), .25); beats(G4, T[5], .5, .55)                      # GAP: three knocks
add(INH, snd("whoosh"), .1); add(LOCK, snd("click"), .45); add(OUTD, snd("boom"), .5)
[knock(T[6] + .25 + d, .45) for d in (0, .4, .8)]; add(QUIET, snd("breath", 0, .9, .3), .35); beats(G6, T[7], .45, .55)                                                       # GAP: it goes quiet
[knock(T[7] + .35 + d, 1.05) for d in (0, .36, .72, 1.08)]; add(HAND, snd("squish", 0, .5, .2), .4); add(HAND, snd("screech", 0, .8, .5), .16); beats(G7, T[8], .55, .6)
add(T[8], snd("icecrack", 0, .7, .3), .35); drip_(T[8] + .3, T[9], .55, .7); add(RED, snd("boom"), .45)
def ring(at, g): [add(at + .055 * k, np.sin(2 * np.pi * (880 if k % 2 else 1174) * np.arange(int(.05 * SR)) / SR) * np.hanning(int(.05 * SR)), g) for k in range(10)]
[ring(T[9] + .15 + .95 * k, .10 if T[9] + .15 + .95 * k < HEAR else .16) for k in range(int((T[10] - T[9] - .1) / .95) + 1)]; beats(G9, T[10], .4, .5)                      # GAP: it is ringing in there
add(T[10] + .25, snd("click"), .7); add(BREATH, snd("breath", 0, 1.6, .4), .85); add(BREATH, snd("subdrop", 0, 1.8, .9), .4); add(G10, snd("breath", 0, 1.4, .4), .5); beats(G10, T[11], .55, .6)
add(T[11], snd("tick", 0, 7.0, .2), .2); add(DRIVE, snd("whoosh"), .15); add(DASH, snd("whooshslow"), .12); drip_(DASH + .1, T[12], .45, .5)
add(T[12] + .5, snd("creak", 0, 1.0, .3), .55); add(T[12] + .5, snd("metal", 0, .7, .3), .3); ends(LUNGE - .02, snd("rise1"), .34)
add(LUNGE, snd("slam"), .85); add(LUNGE, snd("metal"), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
