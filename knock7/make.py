"""SEVEN KNOCKS, night one (@hideorscream). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "knock7", "seven_knocks_7.mp4", "SEVEN KNOCKS\n7 LEFT", "HIDE OR SCREAM?", "HIDE IN THE COATS", "SCREAM FOR HELP"
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM")
exec(open("kit/snd_head.py").read())
HIT, N1, N2, N3, N4, N5, N6, TURN, SEEN, FLAP, GONE, NEAR, SCREAM, WAIT, LUNGE = END_[0] + .1, at_(3, "one"), at_(3, "two"), at_(3, "three"), at_(5, "four"), at_(5, "five"), at_(5, "six"), at_(6, "turn"), END_[6] + .55, at_(9, "letterbox"), at_(11, "gone"), END_[12] + .35, at_(13, "scream") - .05, END_[14] + .1, END_[15] + .05   # same beats as Knock.tsx
EXTRA = [[round(float(at_(2, "never")) - .05, 3), "NEVER OPEN ON\nTHE LAST KNOCK", 2.3]] + [[round(float(a), 3), n, .7] for a, n in ((N1, "1"), (N2, "2"), (N3, "3"), (N4, "4"), (N5, "5"), (N6, "6"))]
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .05), (N3 + .3, T[4], .3), (N6 + .4, T[6], .03), (END_[6], SEEN, .05), (END_[7], T[8], .3), (END_[11], T[12], .15), (END_[12], NEAR, .02), (WAIT, T[15], .02), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
fear = curve((0, .6), (T[1], .2), (T[3], .5), (T[6], .8), (T[8], 1.0), (T[10], .6), (T[12], 1.2), (BT, 1.6))
under += (bed("wind", .006) + bed("dread", .030) * fear + bed("rain", .012) * curve((0, .5), (T[10] - .05, .5), (T[10], 1.6), (T[12] - .05, 1.6), (T[12], .5), (BT, .4))) * gate
_KN = snd("knock"); ir = rng.standard_normal(int(.9 * SR)) * np.exp(-np.arange(int(.9 * SR)) / SR * 6); ir = np.convolve(ir, np.ones(7) / 7, "same")
def knock(a, g, k=0):  # the real knock, a little deeper, with the hollow of the hall behind it; then nothing
    x = _KN[int(k % 3 * .7 * SR):int((k % 3 * .7 + .66) * SR)]; f = .86; x = np.interp(np.arange(int(len(x) / f)) * f, np.arange(len(x)), x); n = len(x) + len(ir); r = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(ir, n), n); y = np.pad(x / np.abs(x).max(), (0, len(ir))) + .22 * r / np.abs(r).max(); add(a, y / np.abs(y).max(), g); add(a, thud(66, .3, 12), g * .8)
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
hook(HIT); [knock(.3 * k, .95, k) for k in range(7)]
ends(T[1] + .1, snd("rev"), .22); add(T[1], snd("whooshslow"), .16); add(at_(1, "locked") - .05, snd("click"), .6)
add(T[2], snd("whooshslow"), .14); add(at_(2, "never") - .1, snd("boom"), .4); add(at_(2, "last") - .05, snd("bones", 0, .9, .3), .35)
[knock(a, .95 + .02 * k, k) for k, a in enumerate((N1, N2, N3, N4, N5, N6))]; add(N2 + .05, snd("creak", 0, .5, .2), .25); beats(N3 + .4, T[4], .4, .45)
add(T[4], snd("whoosh"), .12); add(T[4] + .1, snd("click"), .3); beats(N6 + .5, T[6], .55, .65)                                      # GAP: six, and then silence
add(T[6], snd("whoosh"), .12); add(TURN, snd("whoosh"), .2); add(TURN + .3, snd("fluoro", 0, .5, .2), .3); ends(SEEN, snd("rise1"), .22); add(SEEN, snd("slam"), .7); add(SEEN, snd("screech", 0, .8, .5), .32); add(SEEN, snd("metal"), .4)      # GAP: he is inside
add(T[7], snd("subdrop", 0, 2.0, .9), .4); beats(END_[7], T[8], .5, .55); add(T[8], snd("creak", 0, 1.8, .5), .3); add(at_(8, "old") - .1, snd("boom"), .45)
add(at_(9, "keyhole"), snd("click"), .45); add(FLAP - .05, snd("creak", .5, .8, .3), .4); add(FLAP + .1, snd("click"), .5); add(FLAP + .2, snd("breath", 0, 1.2, .4), .4); add(at_(9, "number") - .15, snd("boom"), .4); add(at_(9, "twelve"), snd("metal"), .3)
add(T[10], snd("whooshslow"), .15); add(at_(11, "door") - .3, snd("whoosh"), .12); add(GONE, snd("boom"), .45); add(at_(11, "bricks") - .4, snd("scratchwood", 0, .7, .3), .35); beats(END_[11], T[12], .45, .5)      # GAP: chalk on the bricks: 14
[add(T[12] + q, thud(60, .3, 10), .45) for q in (.3, 1.0, 1.7) if T[12] + q < NEAR - .3]; ends(NEAR, snd("rise1"), .25); add(NEAR, snd("slam"), .7); add(NEAR, snd("screech", 0, .9, .5), .34); add(NEAR + .3, snd("breath", 0, 1.3, .4), .45)      # GAP: at the coats
add(T[13], snd("cloth", 0, .8, .3), .35); add(at_(13, "one") - .35, snd("bones", 0, .9, .3), .35); add(SCREAM, snd("creak", 0, .7, .3), .45); add(SCREAM + .1, snd("metal"), .35)
add(T[14], snd("boom"), .4); beats(WAIT, T[15] + .2, .6, .75); add(WAIT, snd("tick", 0, 3.4, .1), .2); ends(LUNGE - .02, snd("rise2"), .3)
knock(LUNGE, 1.0, 1); add(LUNGE, snd("slam"), .7); add(LUNGE, snd("screech", 0, .8, .4), .34)
exec(open("kit/snd_tail.py").read())
