"""THE COUNTDOWN, episode 3, remade (@hideorscream, 29 Dec). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "count3b", "countdown_3b.mp4", "THE COUNTDOWN\n2:31 AM", "HIDE OR SCREAM?", "STAY HIDDEN", "SCREAM TO WARN MUM"
exec(open("kit/snd_head.py").read())
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM", vend=round(BT - 3.0, 3))
TALK, HIT, HEAR, COPY, YEARS, SILENT, DUST, HOLD, PHONE, PICK, SAYS, COME, GRIN, FIND, STAY, WALKS, SCREAM, LUNGE = at_(0, "talking") - .05, END_[0] + .05, at_(1, "by") - .05, at_(1, "copies") - .05, at_(2, "survived") - .05, at_(2, "by") - .05, at_(3, "dust") - .05, at_(4, "but") - .05, at_(5, "phone") - .05, at_(5, "so") - .05, at_(6, "it") - .05, at_(6, "come") - .05, END_[6] + .08, at_(7, "it") - .05, at_(7, "stay") - .05, at_(7, "she") - .05, at_(8, "scream") - .05, END_[8] + .05   # same beats as Count3b.tsx
EXTRA = []
gate = np.ones(N)
for a, b, v in ((HIT + .3, T[1] - .05, .05), (END_[3], T[4], .1), (END_[4], T[5], .1), (END_[5], T[6], .2), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
under += (bed("wind", .007) + bed("dread", .030) * curve((0, .8), (T[1], .5), (T[2], .3), (T[3], 1.0), (T[5], .5), (T[6], .8), (T[7], 1.2), (BT, 1.6))) * gate
def beats(a, b, g0, g1, per=.95): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, per)]
def step_(at, g): add(at, snd("soft", 0, .5, .3), g); add(at + .015, thud(70, .2, 20), g * .6); add(at + .03, snd("creak", .3, .5, .2), g * .4)
def ring(at, g, n=2):  # your phone, buzzing on the worktop
    for k in range(n):
        for j, fr in enumerate((784, 988, 784, 988, 1175)): u = np.arange(int(.2 * SR)) / SR; add(at + k * 1.15 + j * .13, (np.sin(2 * np.pi * fr * u) + .3 * np.sin(4 * np.pi * fr * u)) * np.exp(-u * 13) * np.minimum(1, u * 400), g)
        u = np.arange(int(.7 * SR)) / SR; add(at + k * 1.15, np.sign(np.sin(2 * np.pi * 148 * u)) * np.sin(2 * np.pi * 27 * u) ** 2 * np.minimum(1, (.7 - u) * 20), g * .16)
HOOK_HIT = HIT; hook(HIT); sfx[:int(.5 * SR)] *= 1.4; add(0, snd("grab"), .8); add(.15, snd("bones", 0, .6, .2), .5); add(TALK, snd("whoosh"), .3); add(TALK, snd("boom"), .4)
add(HEAR, snd("whoosh"), .14); add(HEAR + .05, snd("bones", 0, .6, .2), .45); add(COPY, snd("boom"), .35)
add(T[2], snd("whooshslow"), .14); add(T[2], snd("cloth", 0, .7, .3), .4); [add(YEARS + q, snd("scratchwood", .2, .22, .06), .35) for q in (.1, .4, .7)]; add(SILENT, snd("cloth", 0, .5, .2), .35)
[step_(T[3] + k / 1.9 + .1, g) for k, g in zip(range(4), (.7, .85, 1.0, 1.1)) if T[3] + k / 1.9 + .1 < DUST]; [add(DUST + q, noise(.6, 3, 7), .09) for q in (.05, .5)]; beats(END_[3] + .02, T[4], .6, .7)   # it stops above you
add(T[4], snd("breath", 0, .3, .1), .3); add(HOLD - .05, snd("grab"), .5); add(HOLD, snd("creak", .2, .9, .3), .4); add(HOLD + .5, snd("bones", 0, .9, .3), .45)
add(T[5], snd("whoosh"), .12); ring(T[5] + .05, .30, 1); ring(PHONE, .45, 1); [step_(PICK + k / 1.6 + .1, .6) for k in range(2)]; add(END_[5] + .1, snd("click"), .5)
add(T[6], snd("whooshslow"), .14); add(SAYS, snd("whoosh"), .1); add(COME, snd("boom"), .35); add(GRIN, snd("metal"), .35); add(GRIN, snd("bones", 0, .6, .2), .45); add(GRIN, snd("boom"), .35)
add(T[7], snd("cloth", 0, .5, .3), .3); add(FIND, snd("whoosh"), .18); add(FIND + .05, snd("screech", 0, .5, .3), .2); add(STAY, snd("tick", 0, 2.0, .1), .2); add(WALKS, snd("boom"), .4)
add(T[8], snd("grab"), .5); add(SCREAM, snd("whoosh"), .2); add(SCREAM + .02, snd("metal"), .32); add(BT - 3.0, snd("tick", 0, 2.4, .1), .16); ends(LUNGE - .1, snd("rise2"), .14)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
