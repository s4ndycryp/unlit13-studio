"""The Shopping List (30 s). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "list1", "shopping_list.mp4", "THE LATE SHOP\n11:58 PM", "WHAT DO YOU DO?", "SERVE HIM", "RUN FOR THE STOCK ROOM"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3)}
c4 = lambda x: x - .04
ROPE, TAPE, BL, MEW, HIT, ASK, TILL, SAY, OUTB, SHAKE, PUTS, BADGE, ITS, WET, G3, MID, ONE, SERVE, B_, TICK, LUNGE = c4(at_(0, "rope")), c4(at_(0, "tape")), c4(at_(0, "bleach")), c4(at_(0, "me")), END_[0] + .1, c4(at_(1, "now")), c4(at_(1, "till")), T[2] + .7, c4(at_(2, "out")), c4(at_(3, "shakes")), c4(at_(3, "puts")), c4(at_(3, "badge")), c4(at_(3, "it's")), c4(at_(3, "still")), END_[3] + .12, c4(at_(4, "midnight")), c4(at_(4, "one")), c4(at_(5, "serve")), c4(at_(5, "b")), c4(at_(6, "ticked")), END_[6] - .02   # same beats as List.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[3], T[4], .3), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .8), (T[1], .4), (T[2], .7), (T[3], 1.0), (T[5], 1.3), (BT, 1.6))
under += (bed("fluoro", .012) + bed("dread", .033) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .4, 1.05)]
def pen(at, g=.5):      # a pen on paper: two quick scratches, the second longer
    x = np.r_[noise(.07, 3, 12), np.zeros(int(.02 * SR)), noise(.16, 2, 9)]; add(at, x / np.abs(x).max(), g)
def beep(at, f=1150, d=.11, g=.14): u = np.arange(int(d * SR)) / SR; add(at, np.sin(2 * np.pi * f * u) * np.minimum(1, u * 400) * np.minimum(1, (d - u) * 200), g)
hook(HIT, .4); [pen(x + .16, .12) for x in (ROPE, TAPE, BL)]; add(MEW + .2, snd("boom"), .16)
ends(T[1] + .1, snd("rev"), .2); [add(T[1] + .1 + i * .28, snd("soft", 0, .4, .2), .3) for i in range(3)]; add(ASK, snd("creak", 0, .6, .3), .25); [beep(TILL + i * .22) for i in range(3)]
add(T[2], snd("breath", 0, .7, .3), .3); add(SAY, snd("whoosh"), .13); add(OUTB, snd("creak", 0, 1.0, .4), .5); [add(s, snd("drop1", 2, .5, .2), .5) for s in np.arange(OUTB, T[3], .45)]
add(SHAKE, snd("cloth", 0, .5, .2), .4); add(PUTS, snd("whoosh"), .13); add(PUTS + .5, snd("click"), .6); add(PUTS + .5, snd("soft", 0, .5, .3), .5); add(ITS, snd("boom"), .5); add(WET, snd("squish", 0, .6, .3), .45); [add(s, snd("drop1", 2, .5, .2), .6) for s in np.arange(WET + .3, T[4] + .2, .4)]; add(G3, snd("subdrop", 0, 1.4, .7), .35)
add(T[4], snd("power", 0, .7, .3), .3); add(MID, snd("metal", 0, .5, .3), .4); beep(MID, 620, .3, .16); beats(MID + .4, T[5], .5, .6)
[add(s, snd("tick", 0, .5, .1), .4) for s in np.arange(T[4], LUNGE - .5, 1.0)]
add(T[5], snd("boom"), .35); add(SERVE, snd("whoosh"), .13); add(B_, snd("creak", 0, 1.0, .4), .5); beats(T[5] + .3, T[6], .5, .6)
add(T[6], snd("breath", 0, .7, .3), .35); pen(TICK + .28, .95); add(TICK + .4, snd("boom"), .5)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
