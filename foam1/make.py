"""The Car Wash (30 s). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "foam1", "car_wash.mp4", "CAR WASH, BAY 1\n11:44 PM", "WHAT DO YOU DO?", "STOP THE BRUSHES", "LET IT FINISH"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3), "embeds": []}
def w(i, k, q=0): a = [x for y, x in L[i]["w"] if y == k]; return (a[q] if len(a) > q else T[i]) - .04
HIT, HUSH, LUNGE = END_[0] + .05, END_[4], w(7, "stopped")   # beats: the PLAY list in Foam.tsx
gate = np.ones(N)
for a, b, v in ((END_[0] - .05, HIT, .03), (HUSH, T[5], .3), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .8), (T[1], .5), (T[3], .8), (T[5], 1.1), (T[6], 1.2), (BT, 1.6))
BR = w(7, "brushes")
wash = curve((0, 1), (T[1], .5), (T[4], .9), (T[6], .7), (BR + .1, .8), (BR + .3, 0), (BT, 0))    # the brushes: they stop dead at the end
under += (bed("washer", .03) * wash + bed("rain", .012) * wash + bed("dread", .032) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
hook(HIT); add(.05, snd("squish", 0, .6, .3), .4); add(w(0, "my"), snd("whoosh"), .15); add(w(0, "three"), snd("slam"), .35); add(w(0, "three"), snd("boom"), .45); drip_(w(0, "three") + .1, HIT, .35, .7)
ends(T[1] + .1, snd("rev"), .22); add(w(1, "night"), snd("whooshslow"), .2); add(w(1, "camera"), snd("click"), .5); add(w(1, "foam"), snd("cloth", 0, .7, .3), .3)
add(w(2, "turns"), snd("squish", 0, .7, .3), .45); add(w(2, "turns"), snd("subdrop", 0, 1.4, .7), .4); add(w(2, "but"), snd("whoosh"), .15)
add(T[3], snd("breath", 0, .8, .3), .3); add(w(3, "there's"), snd("boom"), .55); add(w(3, "there's") + .05, snd("creak", 0, .6, .3), .3); add(w(3, "brushes"), snd("cloth", 0, .7, .3), .4)
add(T[4], snd("whoosh"), .25); add(w(4, "but"), snd("click"), .5); add(w(4, "customer's"), snd("slam"), .3); drip_(w(4, "customer's"), HUSH, .4, .55); add(w(4, "him"), snd("subdrop", 0, 1.4, .8), .4)
beats(HUSH, T[5], .5, .6); [add(HUSH + .95 + .15 * k, snd("squish", 0, .25, .1), .35 + .03 * k) for k in range(5)]      # the one silence: wet steps, coming here
[add(w(5, "wet") + .2 * k, snd("drop1", 2, .4, .2), .5) for k in range(4)]; add(w(5, "booth"), thud(60, .5, 3), .7); add(w(5, "booth") + .35, thud(55, .5, 3), .7)
add(T[6], snd("tick", 0, 4.0, .2), .2); add(T[6] + .1, snd("click"), .6); add(w(6, "b"), snd("whoosh"), .15); add(w(7, "choose"), snd("creak", 0, .5, .2), .3); add(BR + .1, snd("power", 0, .7, .3), .6)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
