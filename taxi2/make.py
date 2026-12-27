"""The Last Passenger, part 2 (30 s). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "taxi2", "last_passenger_2.mp4", "GLASGOW TAXI\n3:58 AM", "WHAT DO YOU DO?", "DRIVE OFF FAST", "GET OUT AND RUN"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3), "embeds": []}
c4 = lambda x: x - .04
BRK, NOB, HIT, BACK, EMPT, FULL, KEYS, G2, MINE, WIFE, HOME, WHO, ROOF, G5, G5B, FAST, B_, WAIT, KNOCK, LUNGE = c4(at_(0, "brakes")), c4(at_(0, "nobody")), END_[0] + .1, c4(at_(1, "the")), c4(at_(1, "still")), c4(at_(2, "it's")), c4(at_(2, "house")), END_[2] + .2, c4(at_(3, "mine")), c4(at_(4, "it's")), c4(at_(5, "you're")), c4(at_(5, "but")), c4(at_(5, "on")), END_[5] + .45, END_[5] + 1.6, c4(at_(6, "drive")), c4(at_(6, "b")), END_[6] - .1, c4(at_(7, "he's")), c4(at_(7, "glass"))   # same beats as Taxi2.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[2], T[3], .3), (END_[5], T[6], .25), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .9), (T[1], .5), (T[2], .8), (T[4], 1.0), (T[6], 1.2), (BT, 1.6)); motor = curve((0, 1), (BRK, 1), (BRK + .5, .15), (BT, .12))    # the engine dies when I brake
under += (bed("washer", .03) * motor + bed("wind", .012) + bed("dread", .032) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def skid(at, d, g):    # four locked tyres on wet road: detuned squeals over a band of noise, falling as the cab slows
    n = int(d * SR); u = np.arange(n) / SR; x = sum(np.sin(2 * np.pi * np.cumsum(f * (1 - .28 * u / d) + 14 * np.sin(2 * np.pi * (23 + k) * u)) / SR) / (1 + k * .4) for k, f in enumerate((1130, 1187, 1705, 2260))); r = np.random.default_rng(3).normal(size=n); add(at, (x * .5 + np.diff(r, prepend=0) * .25) * np.minimum(1, u / .02) * np.exp(-u * 1.6), g)
def ring(at, n_=2):    # my phone buzzing on the dash
    for k in range(n_): m = int(.42 * SR); u = np.arange(m) / SR; add(at + k * .62, (np.tanh(4 * np.sin(2 * np.pi * 148 * u)) * .5 + .5 * np.sin(2 * np.pi * 880 * u) * (np.sin(2 * np.pi * 21 * u) > 0)) * np.hanning(m) ** .3, .055)
hook(HIT); skid(BRK - .1, 1.2, .07); add(BRK, snd("slam"), .5); add(NOB + .2, snd("boom"), .4); add(NOB + .2, snd("cloth", 0, .3, .1), .5); add(c4(at_(0, "glass")), snd("slam"), .35)
ends(T[1] + .1, snd("rev"), .22); add(T[1] + .05, snd("metal", 0, .4, .2), .35); add(T[1] + .6, snd("metal", 0, .3, .2), .22); add(BACK, snd("whoosh"), .15); add(EMPT, snd("creak", 0, .5, .3), .3)
add(T[2], snd("cloth", 0, .7, .3), .5); [add(FULL + .07 * k, snd("metal", 0, .22, .1), .32 - .02 * k) for k in range(9)]; add(KEYS, snd("boom"), .4); beats(G2, T[3], .5, .55); add(END_[2] + 1.15, snd("boom"), .5); add(END_[2] + 1.9, snd("screech", 0, .5, .3), .13); add(END_[2] + 2.1, thud(70, .5, 3), .6)     # keys spilling; he climbs past the back window
add(T[3], snd("metal", 0, .4, .2), .4); add(MINE, snd("subdrop", 0, 1.5, .8), .5); add(MINE, snd("screech", 0, .6, .4), .14)
ring(T[4] - .1, 3); add(WIFE, snd("breath", 0, .8, .3), .3)
add(HOME, snd("whooshslow"), .2); add(WHO, snd("subdrop", 0, 1.6, .8), .45); add(ROOF, snd("boom"), .55); drip_(ROOF, T[6], .55, .6); add(G5, snd("creak", 0, .8, .3), .5); add(G5, snd("screech", 0, .6, .4), .13); beats(G5B - .4, T[6], .55, .6)      # GAP: the roof creaks
add(G5B, thud(70, .5, 3), .7); add(T[6], snd("tick", 0, 4.0, .2), .2); add(FAST, snd("whoosh"), .15); add(B_, snd("click"), .5); add(B_ + .55, snd("subdrop", 0, 1.2, .6), .3); add(BACK + .25, snd("breath", 0, .7, .3), .22); add(WAIT, snd("creak", 0, .5, .2), .35)
[add(KNOCK + .33 * k, snd("tapglass"), .75) for k in range(3)]
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
