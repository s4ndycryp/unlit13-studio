"""SHE WHO STEPS, the Pisadeira of Brazil (@hideorscream, 30 Dec). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "pisa1", "she_who_steps.mp4", "SAO PAULO, BRAZIL\n3:12 AM", "HIDE OR SCREAM?", "HIDE: PLAY DEAD", "SCREAM TO WAKE HER"
exec(open("kit/snd_head.py").read())
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM", vend=round(BT - 3.0, 3))
NEAR, HIT, EAT, BACKS, ONB, STEPS, LAND, MOVE, HEAVY, SIS, NAILS, SCREAM, LUNGE = at_(0, "threat") - .05, at_(0, "seven") + .04, at_(1, "and") - .05, at_(2, "and") - .05, at_(3, "and") - .05, at_(4, "and") - .05, at_(4, "steps") + .05, at_(5, "but") - .05, at_(5, "and") - .05, at_(6, "if") - .05, at_(7, "those") - .05, at_(8, "or") - .05, END_[8] + .05   # same beats as Pisa1.tsx
EXTRA = []
def cackle(at, g, n=7, f0=520):  # a shrill, dry laugh: short "ha"s sliding down
    for k in range(n):
        u = np.arange(int(.13 * SR)) / SR; f = f0 * (1.25 - .06 * k) * (1 + .3 * np.exp(-u * 40) - .9 * u); ph = 2 * np.pi * np.cumsum(f) / SR
        x = sum(np.sin(j * ph + j) * np.exp(-((j * f0 - 1700) / 1100) ** 2) for j in range(1, 10)) + .5 * np.convolve(rng.standard_normal(len(u)), np.ones(5) / 5, "same")
        x = np.tanh(1.5 * x) * np.minimum(1, u * 120) * np.exp(-u * 17); add(at + k * .135, x / np.abs(x).max(), g * (1 - .07 * k)); add(at + k * .135 + .09, x / np.abs(x).max(), g * .16)
crickets = np.sin(2 * np.pi * 4100 * t) * np.clip(np.sin(2 * np.pi * 24 * t), 0, 1) * np.clip(4 * np.sin(2 * np.pi * .95 * t), 0, 1)
gate = np.ones(N)
for a, b, v in ((HIT + .3, T[1] - .05, .05), (END_[3], T[4], .15), (LAND - .25, LAND, .04), (END_[4], T[5], .1), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
under += (bed("wind", .008) + .010 * crickets * curve((0, 1), (LAND - .3, 1), (LAND, 0), (BT, 0)) + bed("dread", .028) * curve((0, .8), (T[1], .4), (T[4], .7), (T[5], 1.1), (BT, 1.6))) * gate
def beats(a, b, g0, g1, per=.95): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, per)]
HOOK_HIT = HIT; hook(HIT); add(0, snd("scratchwood", .2, .3, .1), .4); add(.4, snd("creak", .2, .5, .2), .35); [add(NEAR + (HIT - NEAR) * i / 7, snd("click"), .12 + .04 * i) for i in range(1, 7)]; cackle(HIT + .28, .2)
add(T[1], snd("whooshslow"), .14); [add(T[1] + q, snd("scratchwood", .2, .2, .06), .25) for q in (.5, .8, 1.1)]; add(EAT, snd("whoosh"), .16); add(EAT + .15, snd("creak", .2, .8, .3), .4)
add(T[2], snd("metal", 0, .25, .1), .12); add(T[2] + .1, snd("click"), .3); add(BACKS, snd("cloth", 0, .6, .3), .35); add(BACKS + .1, snd("snore", 0, 1.1, .3), .26)
add(T[3], snd("click"), .3); add(T[3] + .3, snd("click"), .25); add(ONB, snd("cloth", 0, .5, .2), .3); add(ONB + .1, snd("snore", 0, 1.0, .3), .26)
add(T[4] + .08, snd("scratchwood", .1, .7, .1), .55); add(T[4] + .1, snd("creak", 0, .8, .2), .4); add(STEPS, snd("whoosh"), .3); add(LAND, snd("thump"), .9); add(LAND, snd("boom"), .5); add(LAND, snd("grab"), .4); add(LAND + .05, snd("creak", .2, .8, .3), .4)
add(T[5], snd("breath", 0, .6, .2), .4); beats(T[5], T[6], .5, .85, .8); add(MOVE, snd("cloth", 0, .4, .2), .3); add(HEAVY, snd("creak", 0, 1.1, .3), .55); add(HEAVY, snd("boom"), .3)
add(T[6], snd("whoosh"), .12); beats(T[6], NAILS, .5, .7, .9); add(SIS, snd("whooshslow"), .14); add(SIS + .1, snd("snore", 0, 1.1, .3), .24); add(T[7], snd("snore", 0, 1.2, .3), .3)
add(NAILS, snd("grab"), .45); add(NAILS + .05, snd("bones", 0, .8, .3), .5); add(NAILS + .4, snd("click"), .3); add(NAILS + .55, snd("click"), .3)
add(T[8], snd("breath", 0, .4, .1), .3); add(SCREAM, snd("whoosh"), .2); add(SCREAM + .02, snd("metal"), .3); add(BT - 3.0, snd("tick", 0, 2.4, .1), .16); ends(LUNGE - .1, snd("rise2"), .14)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .5); cackle(LUNGE + .1, .26)
exec(open("kit/snd_tail.py").read())
