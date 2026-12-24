"""The Night Bus That Knows Your Stop. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "bus1", "night_bus.mp4", "N12 NIGHT BUS\n3:17 AM", "WHAT DO YOU DO?", "JUMP OFF", "STAY ON"
exec(open("kit/snd_head.py").read())
R, F, G = T[9], T[12] + 1.6, T[14] + 2.75   # face reveal, reflection reveal, the clench
gate = np.ones(N)                            # dead-silent gaps right before each scare
for a, b in ((T[5] + 1.45, T[6]), (R - .35, R), (F - .4, F), (T[16] - .3, T[16])): gate[(t > a) & (t < b)] = .03
gate = np.convolve(gate, np.ones(960) / 960, "same")
road = np.convolve(bed("tram", 1), np.ones(28) / 28, "same"); road /= road.std()   # wheels and engine, dulled as heard from inside
run_ = curve((0, 1), (T[6] - .3, 1), (T[6] + .4, .12), (T[8], .12), (T[8] + 1, .8), (T[14], .8), (T[14] + .4, .1), (T[15], .15), (BT, .15))
wet = curve((0, .5), (T[6], .5), (T[6] + .5, 1.5), (T[8], 1.2), (T[9], .6), (T[14], .6), (T[14] + .5, 1.4), (BT, 1.2))
fear = curve((0, .5), (T[1], .3), (T[3], .5), (T[8], .8), (T[10], 1.1), (T[12], 1.2), (T[13], .5), (T[14], 1.1), (T[16], 1.5), (BT, 1.5))
under += (.034 * road * run_ + bed("rain", .02) * wet + bed("dread", .032) * fear) * gate
# hook: the hit lands on frame one, then the button, then the brakes
add(0, snd("metal"), .75); add(0, snd("screech", 0, 1.1, .5), .28); add(.75, snd("click"), .7); add(1.75, snd("brake"), .45)
ends(T[1] + .1, snd("rev"), .25); add(T[2], snd("whooshslow"), .12)
for k, s in enumerate((T[3] + 1.4, T[4], T[4] + .6, T[4] + 1.2)): add(s, snd("click"), .45 + .1 * k); add(s, snd("soft"), .18 + .06 * k)
add(T[5] + 1.4, snd("power"), .3)                                                   # the ringing stops
add(T[6] + .1, snd("air"), .5); add(T[6] + .25, snd("brake"), .5); add(T[6] + 1.1, snd("thump"), .18)
w = np.convolve(snd("wetsteps", 1, 3.3, .3), np.ones(12) / 12, "same") * 1.3; [add(T[7] + .5 + s, snd("soft"), .14 + .05 * s) for s in np.arange(.1, 3.2, .62)]; add(T[7] + .5, w * np.linspace(.45, 1, len(w)), .55)  # footprints come closer
add(T[8] + .1, snd("creak", 0, 3.0, .4), .4); [add(T[8] + .5 + .75 * k, snd("soft"), .35 + .1 * k) for k in range(4)]; ends(R - .35, snd("rise2"), .4)
add(R, snd("screech", 0, .8, .5), .3); add(R, snd("slam"), .7); ends(R + 2.45, snd("rev"), .35); add(R + 2.45, snd("metal"), .4)
add(T[10], snd("breath", 0, 1.1, .2), .3); [(add(T[10] + s, snd("thump"), .8), add(T[10] + s, snd("deep"), .45), add(T[10] + s, snd("hitglass"), .7)) for s in (1.1, 1.4, 1.7)]
add(T[11], snd("whoosh"), .2); add(T[11] + 1.55, snd("click"), .5); add(T[11] + 1.6, snd("fluoro", .2, 1.6, .5), .25)
add(T[12] - .1, snd("power"), .55); ends(F - .4, snd("rise1"), .4); add(F, snd("boom"), .75); add(F, snd("screech", 0, 1.6, .8), .4); add(F + .15, snd("breath", 0, .7, .2), .4)
for s in np.arange(T[13], T[16] - .4, 1.18): add(s, snd("heart", 0, 1.15, .1), .42 + .02 * (s - T[13]))
add(T[14] + .05, snd("air"), .4); add(T[14] + .15, snd("brake"), .4); add(T[14] + .7, snd("cloth", .3, 1.9, .4), .3)   # fingers slide down the coat
add(G, snd("cloth", 0, .6, .15), .8); add(G, snd("grab"), .6); add(G, snd("deep"), .6); add(G + .2, snd("whoosh"), .3); add(G, snd("screech", 0, .9, .5), .22)
add(T[15], snd("tick", 0, 3.6, .1), .22); ends(T[16] - .3, snd("rise4"), .45)
add(T[16], snd("slam"), .8); add(T[16], snd("metal"), .5); add(T[16], snd("screech", 0, .7, .4), .32); add(T[16] + 1.3, snd("click"), .6)
exec(open("kit/snd_tail.py").read())
