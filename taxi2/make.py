"""The Last Passenger, part 2 (30 s). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "taxi2", "last_passenger_2.mp4", "GLASGOW TAXI\n3:58 AM", "WHAT DO YOU DO?", "DRIVE OFF FAST", "RUN INSIDE TO HER"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3), "embeds": []}
c4 = lambda x: x - .04
w4 = lambda i, k: c4(at_(i, k))
OWN, HIT, DRIP, BLD, ASK, WP, SO, BRK, NOB, BACK, EMPT, BAG, FULL, ONE, BEEN, KEY, MINE, G2, G2C, HOME, SHE, WHO, ROOF, FAST, B_, HER, KNOCK, LUNGE = w4(0, "own"), END_[0] + .05, w4(1, "he's"), w4(1, "blood"), w4(1, "and"), w4(1, "my"), w4(2, "so"), w4(2, "braked"), w4(2, "nobody"), T[3], w4(3, "empty"), w4(3, "but"), w4(3, "full"), T[4], w4(4, "house"), w4(4, "and"), w4(4, "mine"), END_[4] + .1, END_[4] + .7, w4(5, "from"), w4(5, "she"), w4(5, "who's"), w4(5, "roof"), w4(6, "drive"), w4(6, "b"), w4(6, "to"), w4(7, "he's"), w4(7, "glass")   # same beats as Taxi2.tsx
gate = np.ones(N)
for a, b, v in ((END_[0] - .05, HIT, .03), (END_[4], T[5], .35), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .9), (T[1], .6), (T[3], .8), (T[5], 1.0), (T[6], 1.2), (BT, 1.6)); motor = curve((0, 1), (BRK, 1), (BRK + .5, .15), (BT, .12))    # the engine dies when I brake
under += (bed("washer", .03) * motor + bed("wind", .012) + bed("dread", .032) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def skid(at, d, g):    # four locked tyres on wet road: detuned squeals over a band of noise, falling as the cab slows
    n = int(d * SR); u = np.arange(n) / SR; x = sum(np.sin(2 * np.pi * np.cumsum(f * (1 - .28 * u / d) + 14 * np.sin(2 * np.pi * (23 + k) * u)) / SR) / (1 + k * .4) for k, f in enumerate((1130, 1187, 1705, 2260))); r = np.random.default_rng(3).normal(size=n); add(at, (x * .5 + np.diff(r, prepend=0) * .25) * np.minimum(1, u / .02) * np.exp(-u * 1.6), g)
def ring(at, n_=2):    # my phone buzzing on the dash
    for k in range(n_): m = int(.42 * SR); u = np.arange(m) / SR; add(at + k * .62, (np.tanh(4 * np.sin(2 * np.pi * 148 * u)) * .5 + .5 * np.sin(2 * np.pi * 880 * u) * (np.sin(2 * np.pi * 21 * u) > 0)) * np.hanning(m) ** .3, .055)
hook(HIT); add(OWN, snd("click"), .4); drip_(DRIP, ASK, .3, .6); add(BLD, snd("subdrop", 0, 1.2, .6), .3); add(ASK, snd("breath", 0, .8, .3), .5); add(WP, snd("click"), .4)
add(T[2], snd("click"), .5); skid(BRK - .1, 1.3, .07); add(BRK, snd("slam"), .5); add(NOB + .2, snd("boom"), .4); add(NOB + .2, snd("cloth", 0, .3, .1), .5); add(w4(2, "glass"), snd("slam"), .35)
add(BACK, snd("whoosh"), .15); add(BACK + .25, snd("breath", 0, .7, .3), .22); add(EMPT, snd("creak", 0, .5, .3), .3); add(BAG, snd("cloth", 0, .7, .3), .5); [add(FULL + .07 * k, snd("metal", 0, .22, .1), .32 - .02 * k) for k in range(9)]
[add(ONE + .3 * k, snd("metal", 0, .3, .1), .2) for k in range(3)]; add(BEEN, snd("cloth", 0, .5, .2), .3); add(KEY, snd("metal", 0, .4, .2), .4); add(MINE, snd("subdrop", 0, 1.5, .8), .5); add(MINE, snd("screech", 0, .6, .4), .14)
beats(G2 - .1, T[5] + .4, .5, .55); add(G2C, snd("boom"), .5); add(G2C + .55, snd("screech", 0, .5, .3), .13); add(G2C + .8, thud(70, .5, 3), .6)     # the one silence: he climbs past the back window
ring(T[5] - .1, 2); add(HOME, snd("whooshslow"), .2); add(SHE, snd("breath", 0, .8, .3), .3); add(WHO, snd("subdrop", 0, 1.6, .8), .45); add(ROOF, snd("boom"), .55); add(ROOF, snd("screech", 0, .6, .4), .13); drip_(WHO, T[6], .4, .5)
add(T[6] - .1, thud(70, .5, 3), .7); add(T[6], snd("tick", 0, 4.0, .2), .2); add(FAST, snd("whoosh"), .15); add(B_, snd("click"), .5); add(HER, snd("subdrop", 0, 1.2, .6), .35); add(T[7] - .1, snd("creak", 0, .5, .2), .35)
[add(KNOCK + .33 * k, snd("tapglass"), .75) for k in range(3)]
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
