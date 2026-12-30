"""THE COUNTDOWN, episode 5, the end (@hideorscream, 31 Dec). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "count5", "countdown_5.mp4", "", "", "", ""
exec(open("kit/snd_head.py").read())
CARD = dict(vend=None)   # no vote card: the last line is the question
HIT, NOHIDE, WHO, ELSE, LOUD, RUN, AWAY, C3, C2, C1, MARA, FREE, ROOM, BUT, EYES, LUNGE = at_(0, "you") - .02, at_(1, "so") - .05, at_(2, "whoever") - .05, at_(2, "everyone") - .05, at_(3, "and") - .05, at_(4, "then") - .05, at_(4, "away") - .05, at_(5, "three") - .03, at_(5, "two") - .03, at_(5, "one") - .03, at_(6, "walks") - .05, at_(6, "free") - .2, at_(7, "room") - .05, at_(7, "but") - .05, at_(9, "inside") - .05, END_[9] + .12   # same beats as Count5.tsx
EXTRA = []
gate = np.ones(N)
for a, b, v in ((HIT + .3, T[1] - .05, .05), (END_[2], T[3], .15), (END_[3], T[4], .1), (at_(4, "stop"), RUN, .0), (C3 - .2, C1 + .6, .15), (END_[8], T[9], .2), (END_[9], LUNGE, .0)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
under += (bed("wind", .008) + bed("dread", .030) * curve((0, .8), (T[1], .7), (T[3], 1.0), (C3, .8), (T[6] - .1, .5), (T[6], .0), (T[7], .1), (T[8], .7), (BT, 1.7))) * gate
bird = np.zeros(N)
for k, (s, f) in enumerate([(.1, 3100), (.32, 3500), (.62, 2900), (1.15, 3300), (1.35, 3700), (2.0, 3000), (2.22, 3400), (2.8, 3200)]):   # morning birds, made here
    u = np.arange(int(.13 * SR)) / SR; x = np.sin(2 * np.pi * np.cumsum(f + 500 * np.sin(2 * np.pi * 14 * u)) / SR) * np.sin(np.pi * u / .13) ** 2; add(T[6] + s, x, .05); add(T[6] + s + .17, x, .03)
def beats(a, b, g0, g1, per=.95): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, per)]
def step_(at, g): add(at, snd("soft", 0, .5, .3), g); add(at + .015, thud(70, .2, 20), g * .6)
st = (C3 - HIT) / 17; [add(HIT + k * st, snd("tick", 0, .3, .1), .34 + .01 * k) for k in range(1, 17)]
HOOK_HIT = HIT; hook(HIT); [step_(q, .95) for q in np.arange(.03, HIT - .15, .45)]; add(.1, snd("bones", 0, .6, .2), .3)
add(T[1], snd("whooshslow"), .14); [step_(T[1] + q, .8) for q in (.1, .65)]; add(NOHIDE, snd("grab"), .4); add(NOHIDE + .05, snd("bones", 0, .6, .2), .4)
add(T[2], snd("breath", 0, .6, .2), .35); beats(T[2] + .3, WHO, .5, .6); add(WHO, snd("cloth", 0, .3, .1), .3); add(ELSE, snd("boom"), .4); add(ELSE + .1, snd("bones", 0, .8, .2), .5)
add(T[3] + .5, snd("cloth", 0, .4, .1), .4); add(LOUD, snd("breath", 0, .4, .1), .3); beats(LOUD, T[4], .6, .75, .85)
[step_(q, .35 + .55 * (q - LOUD) / (T[4] - LOUD)) for q in np.arange(LOUD, T[4] - .1, .62)]; [step_(T[4] + q, 1.1) for q in (.02, .5)]; [step_(RUN + k * .19, max(.15, 1.15 - .12 * k)) for k in range(9) if RUN + k * .19 < AWAY + .5]; add(RUN, snd("whoosh"), .3); add(RUN + .1, snd("bones", 0, .6, .2), .4); add(AWAY + .5, snd("slam", 0, .5, .3), .22)
for c, g in ((C3, .45), (C2, .55), (C1, .7)): add(c, snd("tick", 0, .3, .1), .5); add(c, snd("boom"), g); add(c, snd("thump"), g)
add(C1 + .42, snd("jingle", 0, .8, .4), .12)
add(T[6], snd("whooshslow"), .14); add(T[6] + .15, snd("creak", .2, .7, .2), .3); [step_(MARA + q, .35) for q in (.05, .5, .95)]
add(T[7], snd("whoosh"), .1); [step_(T[7] + q, .4) for q in (.2, .6)]; add(ROOM, snd("whoosh"), .1); add(ROOM + .15, snd("cloth", 0, .5, .2), .3); add(BUT, snd("breath", 0, .6, .2), .3)
add(T[8] + .2, snd("creak", 0, 1.1, .3), .65); add(T[8], snd("boom"), .3); beats(T[9], LUNGE - .3, .6, .95, .8); add(EYES, snd("bones", 0, .6, .2), .5); add(EYES, snd("boom"), .4); add(EYES + .1, snd("breath", 0, .5, .2), .45); ends(LUNGE - .06, snd("rise2"), .14)
add(LUNGE, snd("slam"), .85); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
