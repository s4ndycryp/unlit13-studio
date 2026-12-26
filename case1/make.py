"""The Lost Suitcase. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "case1", "lost_suitcase.mp4", "MANCHESTER AIRPORT\n1:53 AM", "WHAT DO YOU DO?", "OPEN THE FIRST CASE", "SEND THEM BOTH BACK"
exec(open("kit/snd_head.py").read())
c4 = lambda x: x - .04; nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
LEAK, HIT, CLOCK, NOB, DAYS, WANT, G2, LINE, G3, NUM, SCAN, TYPE, G5, KEY, G6, PILOT, EVERY, G7, GO, G8, OPEN, EMPTY, G9, INK, G10, BACK, DASH, HALT, LUNGE = c4(at_(0, "suitcase")), END_[0] + .1, c4(at_(1, "it's")), c4(at_(1, "there's")), c4(at_(2, "three")), c4(at_(2, "nobody")), END_[2] + .35, c4(at_(3, "red")), END_[3] + .35, c4(at_(4, "every")), c4(at_(4, "so")), c4(nth(4, "so", 1)), END_[5] + .3, c4(at_(6, "i'm")), END_[6] + .3, c4(at_(7, "it's")), c4(at_(7, "every")), END_[7] + .35, c4(at_(8, "and")), END_[8] + .3, c4(at_(9, "it's")), c4(nth(9, "it's", 1)), END_[9] + .3, c4(nth(10, "the", 1)), END_[10] + .4, c4(at_(11, "b")), END_[11] - .1, c4(at_(12, "the")), c4(at_(12, "stopped"))   # same beats as Case.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[5], T[6], .35), (END_[7], T[8], .15), (END_[10], T[11], .3), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
belt = curve((0, .9), (T[1] - .1, .9), (T[1], .0), (T[2] - .05, 0), (T[2], 1.0), (G3, .8), (G3 + .3, 0), (GO - .02, 0), (GO + .3, 1.2), (T[9], 1.0), (T[11], .9), (HALT - .05, .9), (HALT + .1, 0), (BT, 0))     # the belt: on, off, on by itself, dead
fear = curve((0, .7), (T[1], .3), (T[3], .8), (T[4], .5), (T[6], .8), (T[7], 1.0), (T[9], 1.1), (T[10], 1.3), (BT, 1.6))
under += (bed("fluoro", .007) + bed("washer", .026) * belt + bed("dread", .03) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def beep(at, f, d, g): n = int(d * SR); add(at, np.sin(2 * np.pi * f * np.arange(n) / SR) * np.hanning(n), g)
hook(HIT); add(.1, snd("metal", 0, .5, .3), .3); add(LEAK, snd("boom"), .4); drip_(LEAK + .1, HIT, .4, .8)
ends(T[1] + .1, snd("rev"), .22); add(CLOCK, snd("tick", 0, 1.4, .2), .4); add(NOB, snd("breath", 0, .9, .3), .25)
beep(T[2], 520, .18, .10); add(DAYS, snd("whoosh"), .1); add(WANT, snd("cloth", 0, .6, .2), .25); drip_(WANT + .3, T[3], .55, .5)
add(T[3], snd("squish", 0, .8, .3), .4); add(LINE, snd("boom"), .45); beats(G3, T[4], .4, .5)
beep(SCAN + .25, 1480, .12, .13); add(SCAN, snd("whoosh"), .1); [add(TYPE + .1 + .1 * k, snd("click"), .32 + .08 * (k % 3)) for k in range(9)]
add(T[5], snd("boom"), .5); beep(T[5], 300, .3, .12); beats(G5, T[6], .45, .5)
add(T[6], snd("whooshslow"), .15); add(KEY, snd("metal", 0, .4, .25), .35); add(KEY, snd("boom"), .4); beats(G6, T[7], .45, .5)
add(T[7], snd("click"), .5); add(PILOT, snd("boom"), .55); add(PILOT, snd("screech", 0, .8, .5), .16); add(EVERY, snd("subdrop", 0, 1.8, .9), .4); beats(G7, T[8], .5, .55)                        # GAP: he is on every screen
add(T[8], snd("tick", 0, 1.2, .2), .5); add(T[8], snd("boom"), .35); add(GO, snd("power", 0, .7, .3), .5); [beep(GO + .1 + .7 * k, 520, .3, .13) for k in range(3)]; beats(G8, T[9], .5, .55)        # GAP: the belt starts alone
add(T[9], snd("cloth", 0, 1.0, .4), .45); add(OPEN, snd("creak", 0, .7, .3), .4); add(EMPTY, snd("subdrop", 0, 1.6, .8), .35); beats(G9, T[10], .5, .55)
add(T[10], snd("boom"), .55); add(INK, snd("squish", 0, .5, .2), .4); add(INK, snd("screech", 0, .8, .5), .15); drip_(INK + .4, G10, .5, .6); beats(G10, T[11], .55, .6)
add(T[11], snd("tick", 0, 7.0, .2), .2); add(BACK, snd("whoosh"), .15); add(DASH, snd("cloth", 0, .8, .3), .3); add(HALT, snd("slam"), .35); add(HALT, snd("power", 0, .7, .3), .4)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
