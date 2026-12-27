"""THE COUNTDOWN, episode 2 (@hideorscream). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "count2", "countdown_2.mp4", "THE COUNTDOWN\n2:14 AM", "HIDE OR SCREAM?", "HIDE WITH MARA", "SCREAM FOR HELP"
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM")
exec(open("kit/snd_head.py").read()); exec(open("kit/whisper.py").read())
HIT, THING, CLOSE, MA, PULL, QUIET, EAR, TAKE, LETGO, NAME_, HID, DOOR, HOW, NEVER, OFF, SCREAM, LUNGE = END_[0] + .1, at_(1, "hide") - .05, at_(0, "over") - .05, at_(0, "isn't") - .05, END_[2] + .12, at_(3, "keeping") - .1, at_(4, "listening") - .05, at_(6, "take") - .35, at_(9, "lets"), at_(9, "her") - .05, at_(9, "she's") - .05, at_(10, "it") - .05, at_(11, "how") - .05, at_(12, "you") - .05, END_[14] + .75, at_(15, "scream") - .05, END_[17] + .05; WH = HIT + .32   # same beats as Count2.tsx
# the count in YOUR voice: the storyteller's own takes, sent down the hall
NUM = [p for p in (lambda x: parts(x, .09, .05))(np.concatenate([rd("count1/count/voice/cb/00_1.wav"), np.zeros(9600)]))]; print("numbers", len(NUM)); assert len(NUM) == 5
ir = rng.standard_normal(int(1.1 * SR)) * np.exp(-np.arange(int(1.1 * SR)) / SR * 5); ir = np.convolve(ir, np.ones(9) / 9, "same")
def far(x, wet=.5): n = len(x) + len(ir); r = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(ir, n), n); y = np.pad(x, (0, len(ir))) + wet * r / np.abs(r).max(); return y / np.abs(y).max()
C20, C19, C18 = END_[13] + .3, END_[14] + .35, END_[14] + 1.1
EXTRA = [[round(float(a), 3), s, d] for a, s, d in ((WH, "ONE", .7), (C20, "20", .8), (C19, "19", .7), (C18, "18", .75), (at_(6, "silent") - .4, "STAY SILENT", 1.3))]
WONE = parts(whisper("count1/count/voice/cb/03_1.wav"))[-1]
gate = np.ones(N)
for a, b, v in ((HIT + .25, T[1] - .1, .05), (END_[4], T[5], .05), (END_[6], T[7], .4), (END_[7], T[8], .02), (END_[12], T[13], .05), (END_[14], T[15] - .1, .15), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
kit_ = curve((0, 0), (THING - .05, 0), (THING, 1), (T[2] - .05, 1), (T[2], 0), (T[13] - .05, 0), (T[13], 1), (T[15] - .05, 1), (T[15], 0), (BT, 0)); fear = curve((0, .8), (T[1], .3), (T[4], .9), (T[7], 1.1), (T[9], .3), (T[12], .6), (T[13], .9), (BT, 1.6))
under += (bed("fluoro", .010) * kit_ + bed("wind", .006) + bed("dread", .030) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def step_(at, g): add(at, snd("soft", 0, .5, .3), g); add(at + .015, thud(75, .16, 26), g * .5); add(at + .03, snd("creak", .3, .4, .2), g * .3)
def sniffs(at, g): x = snd("breath", 0, .34, .1)[::-1]; add(at, x, g); add(at + .24, x, g * .8)
hook(HIT); add(WH, WONE, .7); add(0, snd("grab"), .9); add(.1, snd("cloth", 0, .6, .3), .6); add(.3, snd("bones", 0, .6, .2), .5); add(CLOSE, snd("whoosh"), .3); add(MA, snd("cloth", 0, .5, .2), .5); add(MA, snd("boom"), .4)
ends(T[1] + .1, snd("rev"), .22); add(T[1], snd("whooshslow"), .16); add(at_(1, "climbed"), snd("creak", 0, .8, .3), .35); add(THING, snd("boom"), .4)
add(T[2], snd("whooshslow"), .14); [step_(T[2] + q, .35) for q in (.3, 1.0)]; add(PULL, snd("grab"), .8); add(PULL, snd("slam", 0, .8, .5), .5); add(PULL, snd("screech", 0, .5, .3), .18)
add(T[3], snd("cloth", 0, .8, .3), .3); add(QUIET, snd("whoosh"), .1); beats(END_[3], T[4], .45, .5)
add(T[4], snd("whoosh"), .13); add(EAR, snd("bones", 0, .5, .2), .4); add(EAR, snd("boom"), .3); beats(END_[4] + .1, T[5], .6, .7)                                  # GAP: it listens; only your heart
[sniffs(s, .6) for s in np.arange(T[5] + .1, T[6] - .5, .72)]; add(T[5] + .2, snd("scratchwood", 0, 1.6, .4), .25)
add(T[6], snd("whoosh"), .1); ends(TAKE, snd("rise1"), .22); add(TAKE, snd("creak", 0, .9, .3), .55); add(TAKE + .1, snd("metal"), .3); add(TAKE + .15, snd("bones", 0, .9, .3), .4)
add(T[7], snd("cloth", 0, .5, .3), .2); beats(END_[7] + .1, T[8], .7, .85)                                                                               # GAP: not one breath
[step_(T[8] + k / 1.5 + .25, g) for k, g in zip(range(5), (.7, .6, .48, .36, .25)) if T[8] + k / 1.5 < T[9]]
add(LETGO, snd("cloth", 0, .8, .3), .45); add(NAME_, snd("whooshslow"), .12); add(HID, snd("subdrop", 0, 1.4, .8), .2)
add(T[10] + .1, snd("jingle", 0, 1.2, .4), .6); add(DOOR, snd("whoosh"), .12); add(DOOR + .1, snd("jingle", .3, .7, .3), .35); add(END_[10] - .3, snd("click"), .5)
add(HOW, snd("whooshslow"), .15); add(T[12] + .3, snd("boom"), .5); add(T[12] + .3, snd("screech", 0, .6, .4), .2); add(NEVER, snd("cloth", 0, .5, .2), .3); beats(END_[12] + .1, T[13], .6, .6)
add(T[13], snd("whooshslow"), .16); add(C20, far(NUM[0], .9), .55)                                                                                    # GAP: twenty
add(T[14], snd("boom"), .35); add(C19, far(NUM[1]), .9); add(C18, far(NUM[2]), .95); ends(OFF, snd("rise1"), .22); add(OFF, snd("slam"), .65); add(OFF, snd("bones", 0, .8, .3), .5); add(OFF, snd("metal"), .35)   # GAP: your own voice counts, and it uncovers its face
add(T[15], snd("cloth", 0, .5, .3), .25); add(SCREAM, snd("whoosh"), .2); [step_(SCREAM + q, .5 + .1 * k) for k, q in enumerate(np.arange(.1, T[16] - SCREAM - .1, .385))]
add(T[16], snd("boom"), .4); add(END_[16] + .1, snd("tick", 0, 3.4, .1), .2); beats(END_[16] + .1, T[17] + .2, .6, .75); ends(LUNGE - .02, snd("rise2"), .3)
add(LUNGE, snd("slam"), .85); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
