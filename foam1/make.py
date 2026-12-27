"""The Car Wash (30 s). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "foam1", "car_wash.mp4", "CAR WASH, BAY 1\n11:44 PM", "WHAT DO YOU DO?", "STOP THE BRUSHES", "LET IT FINISH"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3)}
c4 = lambda x: x - .04
DROVE, ONLY, HIT, LATE, ALONE, CAMR, NOTH, G2, G2B, RED, SOAP, G3, WHEN, FOOT, LEAD, G5, G5B, STOP, B_, WAIT, BR, LUNGE = c4(at_(0, "drove")), c4(at_(0, "only")), END_[0] + .1, c4(at_(1, "it's")), c4(at_(1, "and")), c4(at_(2, "the")), c4(at_(2, "nothing")), END_[2] + .2, END_[2] + 1.3, c4(at_(3, "turns")), c4(at_(3, "our")), END_[3] + .1, c4(at_(4, "when")), c4(at_(5, "and")) + .02, c4(at_(5, "right")), END_[5] + .25, END_[5] + 1.6, c4(at_(6, "stop")), c4(at_(6, "b")), END_[6] - .1, c4(at_(7, "the")), c4(at_(7, "stopped"))   # same beats as Foam.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[2], T[3], .4), (END_[5], T[6], .3), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .8), (T[1], .4), (T[2], .8), (T[4], 1.0), (T[6], 1.2), (BT, 1.6)); wash = curve((0, 1), (T[1], .5), (T[4], .8), (T[6], .7), (BR + .1, .8), (BR + .3, 0), (BT, 0))    # the brushes: they stop dead at the end
under += (bed("washer", .03) * wash + bed("rain", .012) * wash + bed("dread", .032) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
hook(HIT); add(.05, snd("squish", 0, .6, .3), .4); add(DROVE, snd("whoosh"), .15); add(ONLY, snd("slam"), .35); add(ONLY, snd("boom"), .45); drip_(ONLY + .1, HIT, .35, .7)
ends(T[1] + .1, snd("rev"), .22); add(LATE, snd("tick", 0, 1.1, .2), .4); add(ALONE, snd("whooshslow"), .2); add(CAMR, snd("click"), .4); add(NOTH, snd("cloth", 0, .7, .3), .25)
add(G2, snd("boom"), .5); add(G2 + .05, snd("creak", 0, .6, .3), .3); beats(G2, T[3], .5, .55)      # GAP: headlights in the foam
add(RED, snd("squish", 0, .7, .3), .45); add(RED, snd("subdrop", 0, 1.4, .7), .4); add(SOAP, snd("whoosh"), .15); beats(G3, T[4], .5, .5)
add(T[4], snd("cloth", 0, .7, .3), .4); add(WHEN, snd("whoosh"), .25); add(WHEN, snd("metal", 0, .5, .3), .25)
[add(FOOT + .09 * k, snd("squish", 0, .25, .1), .3 + .02 * k) for k in range(7)]; add(LEAD, snd("whooshslow"), .15); [add(LEAD + .1 * k, snd("drop1", 2, .4, .2), .5) for k in range(5)]
add(G5 + .35, thud(60, .5, 3), .7); add(G5 + .7, thud(55, .5, 3), .7); add(G5B, snd("breath", 0, .9, .3), .45); beats(G5B, T[6], .55, .6)    # GAP: two boots behind the door
add(T[6], snd("tick", 0, 4.0, .2), .2); add(STOP, snd("click"), .6); add(B_, snd("whoosh"), .15); add(WAIT, snd("creak", 0, .5, .2), .3); add(BR + .1, snd("power", 0, .7, .3), .6)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
