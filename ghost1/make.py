"""The Ghost Train. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "ghost1", "ghost_train.mp4", "BLACKPOOL PIER\n11:00 PM", "WHAT DO YOU DO?", "SWITCH ON ALL THE LIGHTS", "LOCK MYSELF IN THE BOOTH"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3), "embeds": []}
def w(i, k, q=0): a = [x for y, x in L[i]["w"] if y == k]; return (a[q] if len(a) > q else T[i]) - .04
HIT, HUSH, LUNGE = END_[0] + .05, END_[4], w(7, "behind")   # beats: the PLAY list in Ghost.tsx
gate = np.ones(N)
for a, b, v in ((END_[0] - .05, HIT, .03), (HUSH, T[5], .3), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .8), (T[1], .5), (T[3], .8), (T[5], 1.1), (T[6], 1.2), (BT, 1.6))
GO, IN = w(3, "so"), T[4]
ride = curve((0, 0), (GO - .05, 0), (GO, 1.6), (IN, 1.2), (w(4, "him"), 0), (BT, 0))    # the car on its rails
under += (bed("wind", .016) + bed("washer", .035) * ride + bed("dread", .03) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def clack(a, b, g0, g1): [add(s, snd("metal", 0, .22, .15), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b, .34)]
hook(HIT); add(.2, snd("creak", 0, .9, .3), .35); add(w(0, "dummies"), snd("boom"), .45); drip_(w(0, "train"), HIT, .3, .75)
ends(T[1] + .1, snd("rev"), .22); add(T[1] + .1, snd("click"), .4)
for k in ("built", "nine", "dummies"): add(w(1, k), snd("creak", 0, .5, .2), .3)
add(w(1, "ten"), snd("boom"), .55); add(w(1, "ten"), snd("bones", 0, .7, .3), .35)
drip_(T[2] + .1, w(2, "so"), .4, .7); add(w(2, "moved"), snd("bones", 0, .4, .2), .4); add(w(2, "dummy"), snd("boom"), .45)
add(T[3], snd("whoosh"), .14); add(w(3, "he"), snd("breath", 0, .8, .3), .35); add(GO, snd("click"), .7); clack(GO + .2, T[4], .32, .16); clack(T[4], w(4, "him"), .16, .34)
add(w(4, "him"), snd("boom"), .55); add(w(4, "he"), snd("squish", 0, .6, .3), .4); drip_(w(4, "he") + .3, HUSH, .4, .6)
beats(HUSH, T[5], .5, .6); add(HUSH + .85, snd("power", 0, .7, .3), .4)      # the one silence: he looks up, and the lights drop
for k in ("dummies", "nine"): add(w(5, k), snd("creak", 0, .5, .2), .35)
add(w(5, "bleeding"), snd("boom"), .55); add(w(5, "gone"), snd("subdrop", 0, 1.6, .8), .4); [add(w(5, "bleeding") + .2 + .3 * k, snd("soft", 0, .4, .2), .3 + .06 * k) for k in range(4)]
add(T[6], snd("tick", 0, 5.0, .2), .2); add(T[6] + .1, snd("click"), .5); add(w(6, "b"), snd("whoosh"), .15); add(w(6, "booth"), thud(80, .4, 5), .5)
drip_(w(7, "something's"), LUNGE - .2, .3, .8); add(w(7, "something's"), snd("creak", 0, .5, .2), .35)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("bones", 0, .6, .3), .5); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
