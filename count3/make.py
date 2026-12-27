"""THE COUNTDOWN, episode 3 (@hideorscream). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "count3", "countdown_3.mp4", "THE COUNTDOWN\n2:31 AM", "HIDE OR SCREAM?", "KEEP HIDING", "SCREAM FOR HELP"
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM")
exec(open("kit/snd_head.py").read()); exec(open("kit/whisper.py").read())
CUT1, CUT2, HIT, NEVER, CLIMB, ONEFOR, COUGH, STOP, POKE, HELLO, AGAIN, PHONE, ANSWER, COME, GRIN, SCREAM, LUNGE = .5, 1.08, END_[0] + .1, at_(2, "never") - .05, at_(3, "both") - .1, at_(4, "one") - .05, at_(7, "and") - .05, at_(8, "stops") - .05, END_[8] + .45, at_(9, "hello") - .05, at_(9, "then") - .05, at_(11, "phone") - .05, at_(12, "answer") - .05, at_(13, "come") - .05, END_[13] + .3, at_(14, "scream") - .05, END_[16] + .05   # same beats as Count3.tsx
C11 = HIT + .3
EXTRA = [[.05, "14", .4], [.52, "13", .5], [1.1, "12", .7], [round(float(C11), 3), "11", .7], [round(float(HELLO), 3), "HELLO", .8], [round(float(at_(9, "better")) - .1, 3), "HELLO", .9]]
ir = rng.standard_normal(int(1.1 * SR)) * np.exp(-np.arange(int(1.1 * SR)) / SR * 5); ir = np.convolve(ir, np.ones(9) / 9, "same")
def far(x, wet=.5): n = len(x) + len(ir); r = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(ir, n), n); y = np.pad(x, (0, len(ir))) + wet * r / np.abs(r).max(); return y / np.abs(y).max()
def pitch(x, f): return np.interp(np.arange(int(len(x) / f)) * f, np.arange(len(x)), x)
_v = rd(f"{V}/body.wav"); h0 = at_(9, "hello"); hel = _v[int((h0 - .03) * SR):int((h0 + .5) * SR)].copy(); hel[-2400:] *= np.linspace(1, 0, 2400); hel /= np.abs(hel).max()   # the storyteller's own hello
def ring(at, g, n=2):  # your phone, buzzing on the worktop
    for k in range(n):
        for j, fr in enumerate((784, 988, 784, 988, 1175)): u = np.arange(int(.2 * SR)) / SR; add(at + k * 1.15 + j * .13, (np.sin(2 * np.pi * fr * u) + .3 * np.sin(4 * np.pi * fr * u)) * np.exp(-u * 13) * np.minimum(1, u * 400), g)
        u = np.arange(int(.7 * SR)) / SR; add(at + k * 1.15, np.sign(np.sin(2 * np.pi * 148 * u)) * np.sin(2 * np.pi * 27 * u) ** 2 * np.minimum(1, (.7 - u) * 20), g * .16)
gate = np.ones(N)
for a, b, v in ((HIT + .25, T[1] - .1, .05), (END_[5], T[6], .4), (END_[7], T[8], .3), (END_[8], POKE, .02), (END_[10], T[11], .02), (END_[13], T[14], .2), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
fear = curve((0, .8), (T[1], .3), (CLIMB, .5), (T[6], 1.0), (T[8], 1.2), (T[11], .5), (T[13], 1.0), (BT, 1.6)); kit_ = curve((0, 0), (T[11] - .05, 0), (T[11], 1), (T[12] - .05, 1), (T[12], 0), (T[13] - .05, 0), (T[13], 1), (T[14] - .05, 1), (T[14], 0), (T[15] - .05, 0), (T[15], 1), (BT, 1))
under += (bed("fluoro", .010) * kit_ + bed("wind", .006) + bed("dread", .030) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def step_(at, g): add(at, snd("soft", 0, .5, .3), g); add(at + .015, thud(70, .2, 20), g * .6); add(at + .03, snd("creak", .3, .5, .2), g * .4)
hook(HIT); add(C11, far(parts(np.concatenate([rd("count1/count/voice/cb/01_1.wav"), np.zeros(9600)]))[-1]), .85); add(0, snd("grab"), .9); add(.05, snd("scratchwood", 0, .4, .1), .6); add(.2, snd("bones", 0, .5, .2), .5); add(CUT1, snd("whoosh"), .3); add(CUT1, snd("boom"), .4); add(CUT2, snd("cloth", 0, .7, .3), .4); add(CUT2, snd("whoosh"), .25)
ends(T[1] + .1, snd("rev"), .22); add(T[1], snd("whooshslow"), .16); add(at_(1, "wardrobe") - .1, snd("creak", 0, .7, .3), .3)
[add(T[2] + q, snd("scratchwood", .1 * k, .5, .2), .22) for k, q in enumerate((.1, .7, 1.4))]; add(NEVER, snd("boom"), .4); add(NEVER, snd("whoosh"), .12)
add(T[3] + .4, snd("creak", 0, 1.3, .4), .7); add(CLIMB, snd("cloth", 0, .9, .3), .45); add(END_[3] + .05, snd("soft"), .6); add(END_[3] + .08, snd("click"), .35)
add(T[4], snd("whooshslow"), .15); [add(ONEFOR + q, snd("scratchwood", .2, .22, .06), .35) for q in (.1, .4, .7, 1.0)]; add(T[5], snd("subdrop", 0, 1.6, .9), .3); beats(END_[5] + .1, T[6], .4, .5)
[step_(T[6] + k / 1.25 + .3, g) for k, g in zip(range(12), np.linspace(.6, 1.1, 12)) if T[6] + k / 1.25 + .3 < T[8]]                     # GAP: over your head
[add(T[7] + q, noise(.6, 3, 7), .10) for q in (.05, .5)]; add(COUGH, snd("cloth", 0, .5, .2), .35); add(COUGH + .05, snd("breath", 0, .3, .1), .25)
add(STOP, snd("soft"), .7); beats(END_[8] + .02, POKE - .1, .7, .7); add(POKE, snd("creak", .2, .9, .3), .5); ends(POKE, snd("rise1"), .22); add(POKE, snd("screech", 0, .7, .4), .28); add(POKE + .05, snd("bones", 0, .9, .3), .5)   # GAP: fingers come through the gap
add(T[9], snd("whoosh"), .12); add(END_[9] + .02, far(pitch(hel, .8), .4), .9); add(HELLO, snd("boom"), .3); add(at_(9, "better") - .3, snd("bones", 0, .5, .2), .35)
add(T[10], snd("cloth", 0, .5, .2), .3); beats(END_[10] + .05, T[11] - .1, .6, .6); add(T[10] + 1.0, far(hel, .3), .0)
ring(T[11] - .15, .5, 2); add(T[11], snd("whoosh"), .1); add(PHONE, snd("boom"), .3)
[step_(T[12] + k / 1.5 + .2, g) for k, g in zip(range(5), (.9, .75, .6, .45, .3)) if T[12] + k / 1.5 + .2 < T[13]]; ring(T[12] + .1, .16, 1); add(T[13] - .1, snd("click"), .5)
add(T[13], snd("whooshslow"), .14); add(at_(13, "says") - .05, snd("whoosh"), .12); add(COME, snd("boom"), .35); add(GRIN, snd("slam"), .55); add(GRIN, snd("metal"), .35); add(GRIN, snd("bones", 0, .8, .3), .4)   # GAP: it smiles
add(T[14], snd("cloth", 0, .5, .3), .25); add(SCREAM, snd("whoosh"), .2); add(SCREAM + .9, snd("screech", 0, .6, .4), .26); add(SCREAM + .9, snd("bones", 0, .8, .3), .45); add(SCREAM + .92, snd("boom"), .4)
add(T[15], snd("boom"), .4); add(END_[15] + .1, snd("tick", 0, 3.4, .1), .2); beats(END_[15] + .1, T[16] + .2, .6, .75); add(T[16] - .05, snd("click"), .4); ring(T[16] + .02, .0, 1); ends(LUNGE - .02, snd("rise2"), .3)
add(LUNGE, snd("slam"), .85); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
