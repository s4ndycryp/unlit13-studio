"""The Countdown in the Kitchen (@hideorscream). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "count1", "countdown_kitchen.mp4", "YOUR KITCHEN\n2:10 AM", "HIDE OR SCREAM?", "HIDE BESIDE IT", "SCREAM FOR HELP"
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM")
exec(open("kit/snd_head.py").read()); exec(open("kit/whisper.py").read())
HIT, TURN, SHUT, THREE_, TWO, BEHIND, SCREAM, LUNGE = END_[0] + .1, END_[5] + .45, at_(9, "shut") - .1, at_(11, "three"), at_(12, "two"), at_(13, "behind") - .05, at_(14, "scream") - .05, at_(15, "one") + .05   # same beats as Count.tsx
# the count: (time, number, seconds on screen, whisper level). It speeds up after the floorboard and stops at three
C6, G10 = np.linspace(T[6] + .1, T[7] - .5, 4), np.linspace(END_[10] + .1, T[11] - .75, 3)
COUNT = [(.05, 20, .85, 0), (.95, 19, .85, 0), (1.9, 18, max(.6, HIT - 1.95), 0), (at_(2, "hears"), 17, 1.2, .4), (at_(3, "zero"), 16, 1.2, .4), (END_[4] + .25, 15, .8, .6), (END_[4] + 1.15, 14, .8, .6)] + [(c, 13 - i, .5, .5) for i, c in enumerate(C6)] + [(T[7] + 1.2, 9, 1.0, .3), (END_[8] - .3, 8, .6, .3), (SHUT + 1.0, 7, 1.0, .4)] + [(c, 6 - i, .75, .6) for i, c in enumerate(G10)] + [(THREE_, 3, 1.5, .55), (TWO + .28, 2, 1.4, 1.25)]
EXTRA = [[round(float(a), 3), str(n), round(float(d), 2)] for a, n, d, _ in COUNT]
W_ = [p for i in range(4) for p in parts(whisper(f"{NAME}/count/voice/cb/{i:02d}_1.wav"))]; print("whispered numbers", len(W_), "of 20"); assert len(W_) == 20
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .05), (END_[4], T[5], .5), (END_[5] + .1, TURN, .03), (SHUT + .4, T[10], .45), (THREE_ + .3, T[12] - .1, .0), (TWO + .1, T[13], .05), (BEHIND - .35, BEHIND, .02), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
kit_ = curve((0, 1), (T[5] - .05, 1), (T[5], .5), (T[7] - .05, .6), (T[7], 0), (BT, 0)); room = curve((0, 0), (T[7] - .05, 0), (T[7], 1), (SHUT, 1), (SHUT + .4, .5), (BT, .5)); fear = curve((0, .5), (T[1], .35), (T[4], .6), (T[6], 1.0), (T[7], .7), (T[10], 1.0), (T[13], 1.1), (BT, 1.6))
under += (bed("fluoro", .010) * kit_ + bed("wind", .007) * room + bed("dread", .030) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def step_(at, g): add(at, snd("soft", 0, .5, .3), g); add(at + .015, thud(75, .16, 26), g * .5)
for a, n, _, g in COUNT:
    if g: add(a, W_[20 - n], g)
hook(HIT); [add(q, snd("soft", 0, .4, .3), .45) for q in (.62, 1.24, 1.9, 2.5)]
ends(T[1] + .1, snd("rev"), .22); add(T[1], snd("whooshslow"), .16); add(at_(1, "glass") - .2, snd("hitglass"), .4); add(at_(1, "glass") + .35, snd("drop1"), .35)
add(T[2], snd("whoosh"), .14); add(at_(2, "only") - .05, snd("bones", 0, .5, .2), .35)                                            # the head turns
add(T[3], snd("whooshslow"), .16); add(at_(3, "zero") + .35, snd("boom"), .4)
[step_(s, .32) for s in (at_(4, "one"), at_(4, "then") + .3, END_[4] + .75, END_[4] + 1.6)]                                         # GAP: you back away, it counts
add(T[5] + .1, snd("creak", 0, 1.8, .5), .8); add(TURN, snd("boom"), .6); add(TURN, snd("screech", 0, .7, .5), .26); add(TURN + .5, snd("bones", 0, .5, .2), .55)   # GAP: it heard you
[step_(s, g) for s, g in zip(np.arange(T[6] + .1, T[7] - .1, .385), np.linspace(.5, 1.0, 12))]; ends(T[7], snd("rise1"), .28)
add(T[7], snd("slam"), .35); add(at_(7, "already") - .1, snd("creak", .3, 1.2, .5), .45); add(T[8], snd("whooshslow"), .16); add(END_[8] - .1, snd("cloth", 0, .7, .3), .3)
add(T[9] + .2, snd("cloth", 0, 1.0, .3), .45); add(SHUT - .1, snd("creak", .2, .8, .3), .4); add(SHUT + .4, snd("soft"), .7); add(SHUT + .42, snd("click"), .4); beats(SHUT + .8, T[10], .35, .45)
u0 = T[10] + .7; [step_(u0 + k / 1.35 + .3, g) for k, g in zip(range(int((T[11] - u0) * 1.35) + 1), np.linspace(.35, 1.0, 9))]              # GAP: through the slit, it walks in
beats(THREE_ + .9, T[12], .5, .75); add(THREE_ + 1.5, snd("breath", 0, 1.0, .4), .22)                                                 # GAP: nothing but your heart
add(TWO + .9, snd("subdrop", 0, 1.6, .8), .28); beats(TWO + 1.0, T[13], .5, .6)
add(T[13], snd("cloth", 0, 1.0, .3), .3); ends(BEHIND - .3, snd("rise1"), .28); add(BEHIND, snd("slam"), .7); add(BEHIND, snd("metal"), .4); add(BEHIND, snd("screech", 0, 1.1, .6), .2); add(BEHIND + .05, snd("cloth", 0, .9, .3), .5)
beats(T[14], SCREAM, .35, .45); add(SCREAM, snd("whoosh"), .2); add(SCREAM + .7, snd("boom"), .5); add(SCREAM + .7, snd("screech", 0, .6, .4), .2)
add(T[15] - 2, snd("tick", 0, 4.4, .1), .2); ends(LUNGE - .4, snd("rise4"), .45)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
