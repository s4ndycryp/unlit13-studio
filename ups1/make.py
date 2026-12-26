"""The Voice Upstairs (@hideorscream). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "ups1", "voice_upstairs.mp4", "YOUR HALL\n12:00 AM", "HIDE OR SCREAM?", "HIDE YOUR FACE", "SCREAM FOR HELP"
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM")
exec(open("kit/snd_head.py").read())
nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
HIT, S9, S12, STOP, FOG, TURN, REV, SCREAM, HAND, LUNGE = END_[0] + .1, at_(5, "nine"), at_(6, "twelve"), END_[7] - .1, END_[9] + .1, T[11], END_[12] + .15, at_(13, "scream") - .05, at_(14, "hand") - .1, END_[14] + .05   # same beats as Ups.tsx
LAND = [at_(3, "creaks"), nth(3, "another", 0), nth(3, "another", 1)] + [T[4] + .25 + .7 * k for k in range(5)] + [S9, at_(6, "ten"), at_(6, "eleven"), S12]
EXTRA = [[round(float(at_(2, "never")) - .05, 3), "NEVER ANSWER\nYOURSELF", 2.0]] + [[round(float(a), 3), n, .75] for a, n in ((S9, "9"), (LAND[9], "10"), (LAND[10], "11"), (S12, "12"))]
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .05), (STOP, T[8], .02), (END_[8], T[9], .3), (END_[10], T[11], .1), (END_[12], REV + .1, .02), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
fear = curve((0, .5), (T[1], .2), (T[3], .5), (T[6], .9), (T[8], .5), (T[10], .9), (T[12], 1.2), (BT, 1.6))
under += (bed("wind", .009) + bed("dread", .030) * fear) * gate
for s in np.arange(.4, STOP, 1.0): add(s, snd("tick", 0, .12, .04), .07)   # the hall clock, which stops too
_v = rd(f"{V}/body.wav"); _v = _v / np.abs(_v).max(); ir = rng.standard_normal(int(1.5 * SR)) * np.exp(-np.arange(int(1.5 * SR)) / SR * 3.6); ir = np.convolve(ir, np.ones(5) / 5, "same")
def upstairs(a, b, g, dry=0.0):  # the same words again from the top of a big empty stairwell: it really is your voice
    x = _v[int(a * SR):int(b * SR)]; n = len(x) + len(ir); y = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(ir, n), n); y /= np.abs(y).max() + 1e-9; add(a + .06, y, g)
wend = lambda i, k: next((q for w, q in L[i]["w"] if q > at_(i, k) + .01), END_[i])
upstairs(T[0], wend(0, "hide") + .5, .5); [upstairs(a, b, .42) for a, b in ((S9, END_[5]), (T[6], END_[6]), (at_(10, "thirteen"), END_[10]))]
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def step(a, k):  # a bare wet foot on carpet over old wood, a little nearer each time
    g = .3 + .045 * k; add(a, thud(78, .2, 17), g * 1.3); add(a, snd("squish", k % 3 * .5, .3, .1), g * .55); add(a + .04, snd("creak", (k % 4) * .35, .75, .3), g * .95)
hook(HIT); add(at_(0, "you") - .05, snd("whoosh"), .1); ends(T[1] + .1, snd("rev"), .22); add(T[1], snd("whooshslow"), .16)
add(T[2], snd("whooshslow"), .14); add(at_(2, "never") - .1, snd("boom"), .4); ends(T[3] - .1, snd("rise1"), .16)
[step(a, k) for k, a in enumerate(LAND)]; add(S9, snd("boom"), .3); add(LAND[9], snd("boom"), .32); add(LAND[10], snd("boom"), .36); add(S12, snd("boom"), .45); ends(S12, snd("rise2"), .22)
add(STOP, snd("power"), .3); beats(STOP + .35, T[8], .5, .6)                                                     # GAP: it stops, one stair above you
add(T[8], snd("whooshslow"), .15); beats(END_[8], T[9], .4, .45)
[add(s, snd("creak", .2, .5, .2), .16) for s in (T[9] + .3, T[9] + 1.1)]; add(at_(9, "mirror") - .55, snd("hitglass", 0, .5, .2), .4)
add(FOG, snd("breath", 0, 1.3, .4), .5); add(at_(10, "thirteen") - .05, snd("boom"), .5); add(at_(10, "thirteen"), snd("screech", 0, .6, .4), .16); beats(END_[10], T[11], .5, .55)   # GAP: right behind you
add(TURN, snd("whoosh"), .2); add(at_(11, "mouth") - .3, snd("subdrop", 0, 1.6, .8), .32)
ends(REV - .02, snd("rise1"), .25); add(REV, snd("boom"), .5); add(REV + .75, snd("slam"), .7); add(REV + .75, snd("screech", 0, .9, .5), .34); add(REV + .75, snd("bones", 0, .8, .3), .35)   # GAP: its mouth moves; yours doesn't
add(SCREAM, snd("whoosh"), .2); add(SCREAM + .05, snd("metal"), .4); beats(T[13], SCREAM, .4, .5)
add(T[14] - 1.5, snd("tick", 0, 4.4, .1), .2); add(HAND, snd("glass", 0, 1.4, .5), .8); add(HAND, snd("slam"), .5); ends(LUNGE - .3, snd("rise4"), .4)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
