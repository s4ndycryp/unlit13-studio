"""Eleven Coats (30 s). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "coat1", "eleven_coats.mp4", "NEW YEAR'S EVE\nCLOAKROOM", "WHAT DO YOU DO?", "GIVE HIM THE COAT", "SAY IT'S LOST"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3)}
c4 = lambda x: x - .04
COATS, HIS, HIT, WET, ONE, PARTY, MUS, WHERE, SAYS, NEED, LEFT, GIRL, HID, SHAK, ATME, GIVE, B_, TKT, LUNGE = c4(at_(0, "coats")), c4(at_(0, "none")), END_[0] + .1, c4(at_(1, "wet")), c4(at_(1, "he")), c4(at_(2, "at")), c4(at_(2, "but")), c4(at_(3, "where")), c4(at_(3, "he")), c4(at_(3, "needing")), c4(at_(4, "left")), c4(at_(4, "a")), c4(at_(4, "hiding")), c4(at_(4, "she's")), c4(at_(4, "at")), c4(at_(5, "give")), c4(at_(5, "b")), c4(at_(6, "her")), END_[6] - .02   # same beats as Coat.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[3], T[4], .3), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .8), (T[1], .5), (MUS, .5), (T[3], 1.0), (T[4], 1.2), (BT, 1.6))
under += (bed("fluoro", .005) + bed("dread", .035) * fear) * gate
# the party's last tune, a slow music box that runs down and dies on "the music stopped"
s, gap = T[1] + .3, .3
for i in range(40):
    if s > MUS: break
    f = (523, 659, 784, 659, 587, 698, 880, 698)[i % 8] * (1 - .16 * max(0, (s - T[2]) / max(.1, MUS - T[2]))); u = np.arange(int(.7 * SR)) / SR; add(s, (np.sin(2 * np.pi * f * u) + .35 * np.sin(2 * np.pi * f * 3 * u) * np.exp(-u * 9)) * np.exp(-u * 5) * np.minimum(1, u * 300), .05); gap *= 1.035; s += gap
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .4, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
hook(HIT); add(.05, snd("cloth", 0, .7, .3), .6); add(COATS, snd("cloth", 0, .5, .2), .5); add(COATS, snd("soft", 0, .5, .3), .5); add(HIS, snd("boom"), .45)
ends(T[1] + .1, snd("rev"), .2); add(WET, snd("squish", 0, .6, .3), .5); drip_(WET + .2, T[2], .42, .55); add(ONE, snd("boom"), .4); add(ONE, snd("click"), .5)
add(PARTY, snd("whoosh"), .13); add(MUS, snd("power", 0, .9, .3), .5); add(MUS, snd("subdrop", 0, 1.4, .7), .35); beats(MUS + .5, T[3], .45, .5)
add(WHERE, snd("breath", 0, .7, .3), .25); add(SAYS, snd("creak", 0, .7, .3), .4); add(NEED, snd("boom"), .5); add(NEED, snd("screech", 0, .7, .5), .13); beats(END_[3], T[4], .55, .6)
add(T[4], snd("whoosh"), .13); add(LEFT, snd("metal", 0, .4, .3), .2); add(GIRL, snd("cloth", 0, .6, .3), .5); add(HID, snd("breath", 0, 1.1, .4), .45); [add(s, snd("cloth", 0, .3, .15), .3) for s in np.arange(SHAK, ATME, .3)]; add(ATME, snd("boom"), .35); beats(T[4] + .4, T[5], .45, .55)
add(GIVE, snd("cloth", 0, .7, .3), .5); add(B_, snd("boom"), .4); beats(T[5] + .3, T[6], .5, .6)
add(TKT, snd("boom"), .55); add(TKT, snd("squish", 0, .5, .3), .4); drip_(TKT + .3, LUNGE - .3, .35, .6)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
