"""One Missing (30 s). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "tooth1", "one_missing.mp4", "THE NIGHT\nDENTIST", "WHAT DO YOU DO?", "FIT THE TEETH", "USE THE GAS"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3)}
c4 = lambda x: x - .04
TEE, BROU, HIT, WET, ONE, FIT, LOOK, THERE, NOW, SHOES, SAYS, MISS, NOW4, MOUTH, B_, GAS, GASB, EMPTY, LUNGE = c4(at_(0, "new")), c4(at_(0, "he's")), END_[0] + .1, c4(at_(1, "and")), c4(at_(2, "one")), c4(at_(2, "i")), c4(at_(3, "look")), c4(at_(3, "there")), c4(at_(3, "now")), c4(at_(3, "pairs")), c4(at_(4, "says")), c4(at_(4, "one")), c4(at_(4, "now")), c4(at_(4, "at")), c4(at_(5, "b")), c4(at_(5, "with")), c4(at_(6, "the")), c4(at_(6, "already")), END_[6] - .02   # same beats as Tooth.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[3], T[4], .3), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .8), (T[1], .5), (T[3], .8), (NOW, 1.1), (T[4], 1.1), (BT, 1.6))
under += (bed("fluoro", .006) + bed("dread", .035) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .4, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def rattle(s, d, g): [add(s + q, snd("hitglass", 0, .12, .06), g * (.6 + .4 * rng.random())) for q in np.arange(0, d, .07)]   # teeth against teeth
def chat(a, b, g): [add(s, snd("click", 0, .1, .05), g) for s in np.arange(a, b, .175)]
hook(HIT, .5); add(.05, snd("breath", 0, .7, .3), .4); add(TEE, snd("squish", 0, .4, .2), .35); rattle(BROU, .5, .3); add(BROU, snd("cloth", 0, .4, .2), .4)
ends(T[1] + .1, snd("rev"), .2); rattle(T[1] + .15, .5, .22); add(WET, snd("squish", 0, .6, .3), .5); drip_(WET + .15, T[2], .36, .6)
add(T[2], snd("whoosh"), .12); add(ONE, snd("hitglass"), .4); add(FIT, snd("click"), .5); add(FIT, snd("boom"), .4); beats(FIT, T[3], .4, .5)
add(LOOK + .3, snd("creak", 0, 1.0, .4), .4); add(NOW, snd("power", 0, .9, .3), .45); add(NOW, snd("subdrop", 0, 1.4, .7), .35); add(SHOES, snd("boom"), .45); add(SHOES, snd("squish", 0, .5, .3), .4); drip_(SHOES + .3, END_[3] + .2, .33, .5)
add(T[4], snd("creak", 0, .8, .3), .45); add(T[4] + .3, snd("cloth", 0, .6, .3), .4); add(MISS, snd("boom"), .5); add(MISS, snd("screech", 0, .7, .5), .13); add(NOW4, snd("breath", 0, 1.0, .4), .45); beats(SAYS, T[5], .5, .6)
chat(T[5] + .1, B_ - .1, .35); add(B_, snd("boom"), .4); add(GAS, snd("air", 0, .8, .3), .3); beats(B_ + .2, T[6], .5, .6)
add(GASB, snd("click"), .5); add(EMPTY, snd("air", 0, .5, .3), .25); add(EMPTY, snd("boom"), .55); beats(EMPTY - .3, LUNGE, .6, .7)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
