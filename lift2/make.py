"""The Other Engineer (30-second test). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "lift2", "lift_hatch.mp4", "NORTHGATE TOWER\n12:00 AM", "WHAT DO YOU DO?", "OPEN THE HATCH", "WAIT FOR THE DOORS"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3)}   # short video: the A/B card stays 3 s
c4 = lambda x: x - .04; nth = lambda i, k, n: [a for w, a in L[i]["w"] if w == k][n]
ROOF, HIT, MID, ALONE, G1, G2, G2B, KEEPS, G3, PAST, RIGHT, G5, G5B, HATCH, DOORS, WAIT, MOVES, LUNGE = c4(at_(0, "roof")), END_[0] + .1, c4(at_(1, "it's")), c4(at_(1, "and")), END_[1] + .2, END_[2] + .25, END_[2] + 1.6, c4(at_(3, "it")), END_[3] + .15, c4(nth(4, "past", 1)), c4(at_(5, "right")), END_[5] + .3, END_[5] + 1.7, c4(at_(6, "open")), c4(at_(6, "b")), END_[6] - .15, c4(at_(7, "the")), c4(at_(7, "moved"))   # same beats as Lift2.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[2], T[3], .3), (END_[5], T[6], .25), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
motor = curve((0, .5), (T[3], .5), (T[3] + .4, .0), (KEEPS, 0), (KEEPS + .2, 1.0), (T[4], 1.1), (T[5], .8), (BT, 1.0)); fear = curve((0, .8), (T[1], .4), (T[2], .8), (T[4], 1.0), (T[6], 1.2), (BT, 1.6))
under += (bed("fluoro", .008) + bed("washer", .022) * motor + bed("dread", .03) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def beep(at, f, d, g): n = int(d * SR); add(at, np.sin(2 * np.pi * f * np.arange(n) / SR) * np.hanning(n), g)
def hum(at, g):   # somebody humming a slow, wrong lullaby through a closed mouth
    for k, (f, d) in enumerate(((147, .42), (175, .42), (147, .42), (131, .5), (139, .7))):
        n = int((d + .12) * SR); u = np.arange(n) / SR; ph = 2 * np.pi * f * u + .5 * np.sin(2 * np.pi * 5.2 * u)
        add(at, (np.sin(ph) + .45 * np.sin(2 * ph) + .2 * np.sin(3 * ph)) * np.sin(np.pi * np.arange(n) / n) ** .6, g); at += d
hook(HIT); add(.05, snd("creak", 0, .7, .3), .35); drip_(.1, HIT, .4, .8); add(ROOF, snd("metal", 0, .5, .3), .4)
ends(T[1] + .1, snd("rev"), .22); add(MID, snd("tick", 0, 1.0, .2), .4); add(ALONE, snd("breath", 0, .8, .3), .25)
add(G1, snd("boom"), .5); add(G1, snd("cloth", 0, .5, .2), .3); drip_(G1 + .3, T[2], .5, .6); beats(G2, T[3], .45, .55); drip_(G2 + .5, T[3], .7, .6)
add(T[3] + .3, snd("click"), .6); add(T[3] + .34, snd("power", 0, .7, .3), .35); add(KEEPS, snd("metal", 0, .5, .3), .45); [beep(KEEPS + .1 + .66 * k, 880, .12, .1) for k in range(3)]; beats(G3, T[4], .5, .55)
beep(T[4], 660, .16, .13); add(T[4], snd("boom"), .4); add(PAST, snd("subdrop", 0, 1.6, .8), .4); add(PAST, snd("screech", 0, .8, .5), .12); beep(PAST + .7, 500, .2, .12)
hum(T[5] - .55, .05); add(RIGHT, snd("metal", 0, .4, .3), .35); drip_(RIGHT, G5, .45, .7); hum(G5 - .05, .11); add(G5 + .2, snd("creak", 0, 1.0, .4), .5); beats(G5B - .2, T[6], .55, .6)   # GAP: only the humming, and the hatch sliding
add(T[6], snd("tick", 0, 5.0, .2), .2); add(HATCH, snd("whoosh"), .15); add(DOORS, snd("whoosh"), .15); add(DOORS, snd("metal", 0, .4, .3), .25); beep(WAIT, 500, .2, .12); add(MOVES, snd("creak", 0, .6, .2), .5)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
