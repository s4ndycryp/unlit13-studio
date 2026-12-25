"""The Lighthouse That Signals Back. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "light1", "lighthouse_signal.mp4", "LIGHTHOUSE, SCOTLAND\n3:40 AM", "WHAT DO YOU DO?", "TURN THE LAMP", "JUMP AND SWIM"
exec(open("kit/snd_head.py").read())
HIT, COVER, FLASH, REPLY, GONE, OPEN, LUNGE, LIT = END_[0] + .1, at_(4, "cover"), at_(4, "back") - .05, END_[4] + .12, at_(5, "out") + .1, at_(10, "opens") - .1, at_(14, "top") + .15, END_[3] - .15   # same beats as Light.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (REPLY - .15, REPLY, .05), (GONE, T[6], .08), (END_[6], T[7], .3), (END_[7], T[8], .3), (END_[9], T[10], .25), (END_[10], T[11], .15), (END_[11], T[12], .1), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
sw = np.convolve(rng.standard_normal(N), np.ones(26) / 26, "same"); sw *= .55 + .45 * np.sin(2 * np.pi * t / 6.5) * np.sin(2 * np.pi * t / 4.1 + 1); sw /= sw.std()      # sea washing on rock
outd = curve((0, 1), (T[3] - .05, 1), (T[3], .25), (T[4] - .05, .25), (T[4], .8), (T[7], 1.3), (T[10] - .05, 1.1), (T[10], .3), (T[12], .6), (T[13], .25), (BT, .3))
fear = curve((0, .5), (T[1], .3), (T[4], .5), (T[6], .8), (T[8], 1.1), (T[11], 1.1), (T[13], 1.0), (BT, 1.6))
under += (.017 * sw * outd + bed("wind", .014) * outd + bed("dread", .031) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def step_(at, g): add(at, snd("soft", 0, .5, .3), g); add(at + .02, snd("wetsteps", 1.0, .3, .15), g * .6)
hook(HIT); add(HIT, snd("splash"), .55); [add(q, snd("click"), .2) for q in (0.02, .62, 1.24)]; [add(q, snd('splash', 0, .5, .3), .3) for q in (.62, 1.24, 1.9)]
ends(T[1] + .1, snd("rev"), .22); add(T[1], snd("whooshslow"), .16)
add(T[2], snd("whooshslow"), .16); add(END_[2] - .9, snd("bubbles", 2, 1.6, .5), .35)
add(T[3], snd("whoosh"), .15); ends(LIT, snd("rev"), .3); add(LIT, snd("click"), .5); add(LIT, snd("boom"), .45)                 # their eyes light up
add(COVER, snd("cloth", 0, 1.0, .3), .4); add(FLASH, snd("click"), .55); add(FLASH + .45, snd("click"), .45)
add(REPLY, snd("boom"), .7); add(REPLY, snd("screech", 0, .9, .6), .26); add(REPLY, snd("rise1"), .16)                             # GAP: the whole sea answers
add(GONE, snd("click"), .5); add(GONE, snd("subdrop", 0, 2.0, .8), .4); beats(GONE + .5, T[6], .4, .5)                                                            # GAP: dark and quiet
add(at_(6, "one") - .05, snd("click"), .45); add(at_(6, "one"), snd("subdrop", 0, 2.4, .9), .32); add(END_[6] + .1, snd("bubbles", 2, 1.0, .4), .4)
add(T[7] + .1, snd("creak", 0, 2.0, .5), .32); add(at_(7, "down"), snd("click"), .5); ends(T[8], snd("rise1"), .3)                  # GAP: the lamp swings down
add(T[8], snd("slam"), .7); add(T[8], snd("metal"), .5); add(T[8], snd("screech", 0, 1.2, .7), .32)
[add(s, snd("squish", 1, .35, .1), .42) for s in np.arange(T[8] + .7, T[9], .62)]
add(T[9] - .02, snd("boom"), .45); beats(END_[9] + .02, T[10], .45, .5)
add(T[10] + .1, snd("click"), .5); add(OPEN, snd("creak", 0, 2.0, .6), .55); add(OPEN + .1, snd("metal"), .22); [add(OPEN + 1.0 + .22 * i, snd("wetsteps", 1.0, .25, .1), .3) for i in range(5)]
for s, g in zip(np.arange(T[11] + .2, T[12] - .15, .56), np.linspace(.4, .95, 12)): step_(s, g)                                     # GAP: footsteps, closer
add(at_(12, "four"), snd("boom"), .5); add(at_(12, "four"), snd("screech", 0, .8, .5), .22); add(END_[12] + .05, snd("breath", 0, .8, .2), .45)
beats(T[13], T[14], .3, .4); [step_(s, .5) for s in np.arange(T[13] + .4, T[14], .95)]
add(T[14], snd("tick", 0, 3.2, .1), .2); ends(LUNGE - .4, snd("rise4"), .45)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
add(at_(10, "i") - .05, snd("boom"), .5); add(at_(10, "i") - .05, snd("metal"), .3)                                              # one of them is in the doorway
exec(open("kit/snd_tail.py").read())
