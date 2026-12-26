"""The Drive-Through. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "drive1", "drive_through.mp4", "DERBY\n1:30 AM", "WHAT DO YOU DO?", "TURN ROUND", "CLIMB OUT OF THE WINDOW"
exec(open("kit/snd_head.py").read())
c4 = lambda x: x - .04; nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
CUST, SHUT, HIT, HALF, ONLY, ORDER, CLOSE, TOO, EYES, SHIRT, G3, HEADS, SO, OUTS, FRIEND, CAR, G5, NOB, PRINT, G6, GONE, G7, CUP, FOOT, G8, HAVE, STILL, G9, G9B, SETD, BEH, G10, TURN, B_, BAG, LUNGE = c4(at_(0, "customer")), c4(at_(0, "already")), END_[0] + .1, c4(at_(1, "it's")), c4(at_(1, "i'm")), c4(at_(2, "a")), c4(at_(2, "he")), c4(at_(2, "too")), c4(at_(3, "his")), c4(at_(3, "and")), END_[3] + .25, c4(at_(4, "these")), c4(at_(4, "so")), c4(at_(4, "right")), c4(at_(5, "for")), c4(at_(5, "the")), END_[5] + .3, c4(at_(6, "there's")), c4(at_(6, "just")), END_[6] + .25, c4(at_(7, "one")), END_[7] + .3, c4(at_(8, "you've")), c4(at_(8, "by")), END_[8] + .25, c4(nth(9, "i", 1)), c4(at_(9, "and")), END_[9] + .25, END_[9] + 1.0, c4(at_(10, "in")), c4(at_(10, "it's")), END_[10] + .3, c4(at_(11, "turn")), c4(at_(11, "b")), c4(at_(12, "your")), c4(at_(12, "ready"))   # same beats as Drive.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[5], T[6], .3), (END_[7], T[8], .2), (END_[8], T[9], .3), (END_[10], T[11], .15), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .7), (T[1], .3), (T[3], .7), (T[5], .8), (T[7], 1.0), (T[9], 1.2), (T[10], 1.4), (BT, 1.6))
hiss = curve((0, 0), (T[2] - .05, 0), (T[2], 1), (T[3], .6), (T[5], 1), (T[6], .5), (T[8], 1.0), (T[10], 1.0), (SETD, 1.0), (SETD + .05, 0), (BT, 0))     # the headset's hiss, cut dead when it comes off
_n = np.random.default_rng(5).normal(size=N); _n = _n - np.convolve(_n, np.ones(24) / 24, "same")
under += (bed("fluoro", .010) + bed("rain", .014) + bed("dread", .03) * fear + _n * .0035 * hiss) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def beep(at, f, d, g): n = int(d * SR); add(at, np.sin(2 * np.pi * f * np.arange(n) / SR) * np.hanning(n), g)
hook(HIT); add(.05, snd("screech", 0, .6, .4), .2); add(CUST, snd("boom"), .4); add(SHUT, snd("breath", 0, .7, .3), .4)
ends(T[1] + .1, snd("rev"), .22); add(HALF, snd("tick", 0, 1.1, .2), .4); add(ONLY, snd("whoosh"), .12)
[beep(T[2] + .05 + .16 * k, 1250, .11, .14) for k in range(2)]; add(CLOSE, snd("breath", 0, .9, .3), .35); add(TOO, snd("subdrop", 0, 1.2, .6), .3)
add(T[3], snd("whoosh"), .15); add(EYES, snd("boom"), .4); add(SHIRT, snd("squish", 0, .6, .3), .4); drip_(SHIRT + .3, T[4], .5, .5); beats(G3, T[4], .4, .5)
[beep(HEADS + .56 * k, 900 + 60 * k, .1, .08) for k in range(4)]; add(SO, snd("boom"), .4); beep(SO, 300, .3, .12); add(OUTS, snd("whooshslow"), .2)
beep(T[5] - .15, 1250, .11, .12); add(FRIEND, snd("whoosh"), .12); add(CAR, snd("boom"), .4); beats(G5, T[6], .45, .5)
add(T[6], snd("whooshslow"), .15); add(NOB, snd("tick", 0, .9, .2), .35); add(PRINT, snd("slam"), .35); add(PRINT, snd("screech", 0, .8, .5), .14); drip_(PRINT + .3, T[7], .45, .6); beats(G6, T[7], .5, .5)
add(T[7], snd("creak", 0, .8, .4), .45); add(GONE, snd("subdrop", 0, 1.6, .8), .4); add(GONE, snd("metal", 0, .5, .3), .3); beats(G7, T[8], .5, .55)      # GAP: the empty hanger swinging
beep(T[8] - .15, 1250, .11, .12); add(CUP + .3, snd("click"), .7); add(CUP + .5, snd("click"), .4); add(FOOT, snd("boom"), .4); beats(G8, T[9], .55, .6)
add(HAVE, snd("whoosh"), .12); [add(STILL + .11 * k, snd("click"), .2 * (1 - k / 14)) for k in range(12)]; add(G9, snd("boom"), .6); add(G9, snd("squish", 0, .6, .3), .4); add(G9B, snd("breath", 0, .8, .3), .4)      # it rolls to his boots
add(SETD, snd("click"), .6); add(BEH, snd("subdrop", 0, 1.6, .8), .45); add(BEH, snd("creak", 0, .6, .3), .35); add(G10 + .2, snd("breath", 0, 1.1, .4), .7)      # GAP: only his breathing
add(T[11], snd("tick", 0, 6.0, .2), .2); add(TURN, snd("boom"), .4); add(B_, snd("whoosh"), .15); add(T[12], snd("breath", 0, .6, .3), .35); beep(BAG, 1500, .3, .16); drip_(BAG + .1, LUNGE - .2, .25, .5)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
