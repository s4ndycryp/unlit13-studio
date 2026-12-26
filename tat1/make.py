"""The Tattoo Shop. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "tat1", "tattoo_list.mp4", "NEWCASTLE\n11:52 PM", "WHAT DO YOU DO?", "FINISH THE TATTOO", "SPELL IT WRONG"
exec(open("kit/snd_head.py").read())
c4 = lambda x: x - .04; nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
TATT, KILL, HIT, CLOCK, PAYS, LAST, WET, RED, FRESH, G3, INK, SO, WANTS, NEWS, G5, HAD, G6, HAND, G7, MORE, SMILE, G8, G8B, SAY, G9, WALL, MYN, G10, G10B, FIN, B_, WRONG, NEEDLE, LUNGE = c4(at_(0, "tattoo")), c4(at_(0, "kill")), END_[0] + .1, c4(at_(1, "it's")), c4(at_(1, "he")), c4(at_(2, "he")), c4(at_(2, "and")), c4(at_(2, "it")), c4(at_(3, "they")), END_[3] + .25, c4(at_(4, "tattoo")), c4(at_(4, "so")), c4(at_(4, "he")), c4(at_(5, "she's")), END_[5] + .3, c4(nth(6, "she", 1)), END_[6] + .3, c4(at_(7, "my")), END_[7] + .25, c4(at_(8, "more")), c4(at_(8, "and")), END_[8] + .2, END_[8] + 1.05, c4(at_(9, "he")), END_[9] + .3, c4(at_(10, "the")), c4(at_(10, "it's")), END_[10] + .25, END_[10] + 1.1, c4(at_(11, "finish")), c4(at_(11, "b")), c4(at_(11, "wrong")), c4(at_(12, "the")), c4(at_(12, "stopped"))   # same beats as Tat.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[6], T[7], .3), (END_[8], T[9], .2), (END_[9], T[10], .15), (END_[10], T[11], .25), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .7), (T[1], .3), (T[3], .7), (T[5], .8), (T[7], 1.0), (T[9], 1.2), (T[10], 1.4), (BT, 1.6))
def buzz(a, b, g):   # the tattoo machine: a hard 95 Hz rattle with its overtones, wobbling a little
    m = (t >= a) & (t < b); u = t[m] - a; f = 95 + 3 * np.sin(2 * np.pi * 1.7 * u); ph = 2 * np.pi * np.cumsum(f) / SR; x = np.tanh(2.2 * np.sin(ph)) * .6 + .35 * np.sin(3 * ph) + .22 * np.sin(5 * ph) + .1 * np.sin(11 * ph)
    e = np.minimum(1, np.minimum(u / .05, (b - a - u) / .03)).clip(0); add(a, x * e, g)
under += (bed("fluoro", .009) + bed("rain", .012) + bed("dread", .03) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
hook(HIT); buzz(.0, KILL, .10); add(TATT, snd("squish", 0, .5, .2), .35); add(KILL, snd("boom"), .5)
ends(T[1] + .1, snd("rev"), .22); add(CLOCK, snd("tick", 0, 1.3, .2), .4); add(PAYS + .1, snd("slam"), .3); add(PAYS + .14, snd("squish", 0, .5, .2), .4)
add(T[2], snd("whoosh"), .15); buzz(LAST, WET, .028); add(WET, snd("squish", 0, .7, .3), .4); drip_(WET + .2, RED, .4, .7); add(RED, snd("breath", 0, .9, .3), .3)
[add(T[3] + .25 * k, snd("click"), .2 + .02 * k) for k in range(8)]; add(FRESH, snd("boom"), .4); drip_(FRESH + .1, G3, .4, .6); beats(G3, T[4], .4, .5)
buzz(T[4], INK, .035); add(INK, snd("whoosh"), .12); buzz(INK + .1, SO, .022); drip_(SO, WANTS, .35, .4); add(WANTS, snd("boom"), .4)
add(T[5], snd("tick", 0, 1.0, .2), .3); add(NEWS, snd("power", 0, .6, .3), .35); add(NEWS, snd("boom"), .45); beats(G5, T[6], .45, .5)
add(T[6], snd("whoosh"), .12); add(HAD, snd("subdrop", 0, 1.6, .8), .4); beats(G6, T[7], .5, .55)          # GAP: just his face
buzz(T[7], G7, .045); add(HAND, snd("breath", 0, .9, .3), .35); drip_(HAND, T[8], .5, .6); add(G7, snd("subdrop", 0, 1.4, .7), .3)
add(T[8], snd("boom"), .4); add(SMILE, snd("creak", 0, .5, .3), .5); add(SMILE + .25, snd("screech", 0, .8, .5), .16); beats(G8, T[9], .5, .6); add(G8B, snd("power", 0, .7, .3), .35)
add(SAY, snd("subdrop", 0, 1.4, .7), .3); add(G9, snd("tick", 0, 1.5, .1), .5); beats(G9 + .3, T[10], .5, .5)       # GAP: only the clock
add(T[10], snd("cloth", 0, .7, .3), .45); add(WALL, snd("whoosh"), .15); add(MYN, snd("boom"), .55); add(MYN, snd("screech", 0, .8, .5), .15); beats(G10, T[11], .55, .6); add(G10B, snd("creak", 0, .6, .3), .35)
add(T[11], snd("tick", 0, 6.0, .2), .2); buzz(FIN, B_, .035); add(B_, snd("whoosh"), .15); drip_(B_ + .2, T[12], .5, .5); add(T[12], snd("breath", 0, .7, .3), .35); buzz(T[12], NEEDLE + .35, .05); add(NEEDLE + .36, snd("click"), .5)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
