"""THE COUNTDOWN, episode 2, remade (@hideorscream, 28 Dec). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "count2b", "countdown_2b.mp4", "THE COUNTDOWN\n2:14 AM", "HIDE OR SCREAM?", "HIDE WITH MARA", "SCREAM FOR HELP"
exec(open("kit/snd_head.py").read())
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM", vend=round(BT - 3.0, 3))
CLOSE, MA, HIT, HUNT, EAR, NAME_, NEVER, STEAL, SNIFF, DOOR, HOW, HERE, OUT_, VOICE, SCREAM, LUNGE = at_(0, "over") - .05, at_(0, "isn't") - .05, END_[0] + .05, at_(1, "from") - .05, at_(1, "hunts") - .05, at_(2, "her") - .05, at_(3, "never") - .05, at_(3, "it") - .05, at_(4, "it") - .05, at_(5, "it's") - .05, at_(6, "how") - .05, at_(6, "in") - .05, at_(7, "outside") - .05, at_(7, "in") - .05, at_(8, "or") - .05, END_[8] + .05   # same beats as Count2b.tsx
EXTRA = [[round(float(END_[7] + .12), 3), "HOW LONG...", .9]]
# what you whispered, coming back from the thing outside, lower and with a hall round it
ir = rng.standard_normal(int(1.1 * SR)) * np.exp(-np.arange(int(1.1 * SR)) / SR * 5); ir = np.convolve(ir, np.ones(9) / 9, "same")
def far(x, wet=.5): n = len(x) + len(ir); r = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(ir, n), n); y = np.pad(x, (0, len(ir))) + wet * r / np.abs(r).max(); return y / np.abs(y).max()
def pitch(x, f): return np.interp(np.arange(int(len(x) / f)) * f, np.arange(len(x)), x)
_v = rd(f"{V}/body.wav"); hw = _v[int((at_(6, "how") - .02) * SR):int((at_(6, "have") - .01) * SR)].copy(); hw[-1500:] *= np.linspace(1, 0, 1500); hw /= np.abs(hw).max()
gate = np.ones(N)
for a, b, v in ((HIT + .3, T[1] - .05, .05), (END_[4], T[5], .1), (END_[6], T[7], .05), (END_[7], T[8], .1), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
under += (bed("wind", .007) + bed("dread", .030) * curve((0, .8), (T[1], .4), (T[2], .3), (STEAL, .9), (T[4], 1.1), (T[5], .3), (HOW, .8), (T[7], 1.1), (BT, 1.6))) * gate
def beats(a, b, g0, g1, per=.95): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, per)]
def step_(at, g): add(at, snd("soft", 0, .5, .3), g); add(at + .015, thud(75, .16, 26), g * .5); add(at + .03, snd("creak", .3, .4, .2), g * .3)
def sniffs(at, g): x = snd("breath", 0, .34, .1)[::-1]; add(at, x, g); add(at + .24, x, g * .8)
hook(HIT); sfx[:int(.5 * SR)] *= 1.4; add(0, snd("grab"), .9); add(.1, snd("cloth", 0, .6, .3), .6); add(.3, snd("bones", 0, .6, .2), .5); add(CLOSE, snd("whoosh"), .3); add(MA, snd("cloth", 0, .5, .2), .5); add(MA, snd("boom"), .4)
[step_(T[1] + k / 1.7 + .2, .5) for k in range(3) if T[1] + k / 1.7 + .2 < HUNT + .2]; add(HUNT, snd("whoosh"), .14); add(EAR, snd("bones", 0, .5, .2), .4); add(EAR, snd("boom"), .35)
add(T[2], snd("cloth", 0, .7, .3), .4); add(T[2], snd("whooshslow"), .14); add(NAME_, snd("subdrop", 0, 1.2, .8), .2)
add(NEVER, snd("grab"), .7); add(NEVER, snd("cloth", 0, .5, .2), .3); add(STEAL, snd("creak", 0, .7, .3), .5); add(STEAL + .1, snd("metal"), .3); add(STEAL + .12, snd("bones", 0, .8, .3), .4)
beats(T[4], SNIFF, .5, .7, .7); add(T[4], snd("cloth", 0, .4, .2), .25); [sniffs(s, .6) for s in np.arange(SNIFF + .1, T[5] - .4, .72)]; add(SNIFF + .1, snd("scratchwood", 0, 1.2, .4), .22)
add(T[5] + .1, snd("jingle", 0, 1.2, .4), .6); add(DOOR, snd("whoosh"), .12); add(DOOR + .08, snd("jingle", .3, .7, .3), .35)
add(T[6], snd("cloth", 0, .4, .2), .2); [step_(HOW + k / 1.6 + .2, .35) for k in range(3) if HOW + k / 1.6 + .2 < HERE - .15]; add(HERE - .08, snd("bones", 0, .5, .2), .55); add(HERE - .08, snd("boom"), .42); add(HERE - .05, snd("metal"), .26)   # it heard
beats(T[7], OUT_, .6, .7, .7); add(OUT_, snd("whoosh"), .18); add(OUT_, snd("creak", 0, .8, .3), .45); add(VOICE, snd("boom"), .42)
add(END_[7] + .12, far(pitch(hw, .8), .6), .95)                                                              # GAP: your own words, from outside
add(T[8], snd("grab"), .5); add(SCREAM, snd("whoosh"), .2); add(SCREAM + .02, snd("metal"), .32); add(BT - 3.0, snd("tick", 0, 2.4, .1), .16); ends(LUNGE - .1, snd("rise2"), .14)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
