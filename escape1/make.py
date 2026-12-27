"""The Escape Room (30 s). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "escape1", "escape_room.mp4", "ESCAPE ROOM 2\n9:55 PM", "WHAT DO YOU DO?", "OPEN EVERY DOOR", "CUT THE LIGHTS"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3)}
c4 = lambda x: x - .04
ROOM, ISNT, HIT, CAMS, SICK, MASK, G2, G2B, FAKE, DESK, MINE, G3, LOCKS, RIGHT, G5, G5B, OPEN, CUT, WAIT, DOOR, LUNGE = c4(at_(0, "escape")), c4(at_(0, "isn't")), END_[0] + .1, c4(at_(1, "the")), c4(at_(1, "our")), c4(at_(2, "in")), END_[2] + .2, END_[2] + 1.1, c4(at_(3, "they")), c4(at_(3, "but")), c4(at_(3, "still")), END_[3] + .2, c4(at_(4, "locks")), c4(at_(5, "right")), END_[5] + .3, END_[5] + 1.5, c4(at_(6, "open")), c4(at_(6, "b")), END_[6] - .1, c4(at_(7, "my")), c4(at_(7, "locked"))   # same beats as Escape.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[2], T[3], .3), (END_[5], T[6], .2), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .8), (T[1], .4), (T[2], .8), (T[4], 1.0), (T[6], 1.2), (BT, 1.6))
under += (bed("fluoro", .008) + bed("dread", .032) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def ticks(a, b, g): [add(s, snd("click"), g * (1 if k % 2 else .7)) for k, s in enumerate(np.arange(a, b, .5))]    # the countdown
def beep(at, f, d, g): n = int(d * SR); add(at, np.sin(2 * np.pi * f * np.arange(n) / SR) * np.hanning(n), g)
hook(HIT); add(.05, snd("metal", 0, .6, .3), .45); add(ROOM, snd("boom"), .4); add(ISNT, snd("subdrop", 0, 1.0, .5), .35); ticks(.3, HIT - .2, .25)
ends(T[1] + .1, snd("rev"), .22); beep(CAMS, 900, .1, .1); add(SICK, snd("cloth", 0, .5, .2), .3); add(T[2], snd("whoosh"), .15); add(MASK, snd("boom"), .45); ticks(G2, T[3], .3); beats(G2, T[3], .45, .5)
[add(T[3] + .16 * k, snd("slap") if False else snd("click"), .34) for k in range(6)]; add(FAKE, snd("metal", 0, .5, .3), .35); add(DESK, snd("whoosh"), .15); add(MINE, snd("subdrop", 0, 1.4, .7), .45); add(MINE, snd("screech", 0, .6, .4), .14); beats(G3, T[4], .5, .5)
beep(T[4], 1200, .12, .12); add(LOCKS, snd("metal", 0, .7, .3), .55); add(LOCKS + .14, snd("slam"), .5); beep(LOCKS + .2, 300, .3, .12)
add(T[5], snd("creak", 0, .6, .3), .35); add(RIGHT, snd("boom"), .5); add(G5 + .7, snd("screech", 0, .7, .4), .14); add(G5 + .1, snd("breath", 0, 1.2, .4), .6); beats(G5B - .3, T[6], .55, .6)      # GAP: his breathing on the speaker
ticks(T[6], LUNGE - .3, .3); add(OPEN, snd("click"), .5); add(CUT, snd("whoosh"), .15); add(DOOR, snd("click"), .6); add(DOOR + .12, snd("metal", 0, .4, .2), .55)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
