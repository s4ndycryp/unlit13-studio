"""THE COUNTDOWN, episode 4 (@hideorscream, 30 Dec). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "count4", "countdown_4.mp4", "THE COUNTDOWN\n2:36 AM", "HIDE OR SCREAM?", "HIDE, DON'T MOVE", "SCREAM IN ITS FACE"
exec(open("kit/snd_head.py").read())
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM", vend=round(BT - 3.0, 3))
IT, HIT, HUNT, VOICE, CALL, HERE, SO, RUN, BUT, KNOWS, FIRST, OPEN, ITS, SEE, SCREAM, LUNGE = at_(0, "door") - .02, at_(0, "her") - .02, at_(1, "hunts") - .12, at_(1, "and") - .05, at_(2, "when") - .05, at_(3, "in") - .05, at_(4, "so") - .05, at_(4, "run") - .03, at_(5, "but") - .05, at_(5, "where") - .05, at_(6, "and") - .05, at_(6, "opens") - .05, at_(7, "eyes") - .05, at_(7, "so") - .05, at_(8, "or") - .05, END_[8] + .05   # same beats as Count4.tsx
EXTRA = []
gate = np.ones(N)
for a, b, v in ((HIT + .3, T[1] - .05, .05), (END_[3], T[4], .1), (END_[5], T[6], .1), (OPEN - .2, OPEN, .1), (END_[6] + .1, T[7], .04), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
under += (bed("wind", .008) + bed("dread", .030) * curve((0, .8), (T[1], .5), (T[3], .8), (T[5], .6), (T[6], 1.2), (T[7], 1.0), (BT, 1.6))) * gate
def beats(a, b, g0, g1, per=.95): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, per)]
def step_(at, g): add(at, snd("soft", 0, .5, .3), g); add(at + .015, thud(70, .2, 20), g * .6)
HOOK_HIT = HIT; hook(HIT); [add(q, snd("thump", 0, .25, .1), .75) for q in (.02, .24, .46)]; add(IT, snd("creak", .2, .8, .2), .5); add(IT, snd("whoosh"), .2); add(HIT + .05, snd("bones", 0, .6, .2), .4)
add(T[1], snd("whooshslow"), .14); add(HUNT, snd("bones", 0, .6, .2), .45); add(VOICE, snd("boom"), .35); add(VOICE, snd("whoosh"), .14)
add(T[2], snd("cloth", 0, .7, .3), .4); add(T[2] + .1, snd("breath", 0, .6, .2), .3); add(CALL, snd("whoosh"), .14); step_(CALL + .3, .6); step_(CALL + .75, .6)
add(T[3], snd("whooshslow"), .14); add(T[3] + .05, snd("bones", 0, .6, .2), .4); add(HERE, snd("creak", .2, .7, .2), .45); step_(HERE + .25, .8); step_(HERE + .65, .9); beats(END_[3] - .2, T[4] + .1, .6, .7)
beats(T[4], SO, .6, .8, .8); add(SO, snd("breath", 0, .4, .1), .45); add(RUN, snd("slam"), .5); add(RUN, snd("metal"), .3); add(RUN, snd("boom"), .4)
[step_(T[5] + .05 + k * .21, .9 - .08 * k) for k in range(6) if T[5] + .05 + k * .21 < BUT + .2]; add(BUT, snd("grab"), .45); add(BUT + .1, snd("bones", 0, .7, .2), .5); [step_(KNOWS + q, 1.1) for q in (.0, .4)]
add(T[6], snd("slam"), .6); [add(T[6] + q, snd("creak", 0, .5, .1), .7) for q in (.02, .3)]; [add(T[6] + q, snd("thump"), .7) for q in (.12, .28, .5)]; add(T[6] + .1, snd("scratchwood", 0, .7, .2), .6)
add(FIRST, snd("whooshslow"), .16); beats(FIRST, OPEN, .6, .9, .8); add(OPEN, snd("grab"), .6); add(OPEN + .02, snd("cloth", 0, .3, .1), .5); add(OPEN + .15, snd("boom"), .5)
add(T[7], snd("whoosh"), .14); add(ITS, snd("slam"), .45); add(ITS, snd("metal"), .35); add(SEE, snd("bones", 0, .8, .2), .45); add(SEE + .3, snd("screech", 0, .5, .3), .22)
add(T[8], snd("grab"), .5); add(SCREAM, snd("whoosh"), .2); add(SCREAM + .02, snd("metal"), .32); add(BT - 3.0, snd("tick", 0, 2.4, .1), .16); ends(LUNGE - .1, snd("rise2"), .14)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
