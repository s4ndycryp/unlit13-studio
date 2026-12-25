"""The Snowman That Moves When You Blink. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "snow1", "snowman_blink.mp4", "BACK GARDEN, LEEDS\n1:15 AM", "WHAT DO YOU DO?", "KEEP STARING", "RUN INSIDE"
exec(open("kit/snd_head.py").read())
E_ = [l["end"] for l in L]; HOP, FAR, B1, B2, LUNGE = T[0] + 1.72, T[2] + 2.42, E_[5] - .02, T[9] + .6, T[16] + 1.58   # same beats as Snow.tsx
gate = np.ones(N)
for a, b in ((HOP - .2, HOP), (B1 - .3, B1 + .16), (B2 - .25, B2 + .16), (T[13] - .3, T[13]), (LUNGE - .35, LUNGE)): gate[(t > a) & (t < b)] = .03
gate = np.convolve(gate, np.ones(960) / 960, "same")
gust = curve((0, .8), (T[7], .7), (T[8] - .1, .8), (T[8] + .6, 2.6), (T[9] - .2, 2.0), (T[10], .9), (T[12] - .1, .9), (T[12], .15), (T[13] - .05, .15), (T[13], 1.2), (BT, 1.4))
fear = curve((0, .5), (T[1], .3), (T[6], .6), (T[9], .9), (T[12], .7), (T[13], 1.3), (BT, 1.5))
under += (bed("wind", .03, 2) * gust + bed("dread", .03) * fear) * gate
def scrape(at, d, g): add(at, snd("icecrack", 1, d, .1), g); add(at, snd("cloth", .2, d, .2), g * .4)   # something heavy dragged over snow
def blink(at): add(at - .1, snd("whoosh"), .16); add(at, snd("deep"), .3)
add(0, snd("metal"), .75); add(0, snd("screech", 0, 1.0, .5), .26); add(.8, snd("icehit"), .5); scrape(1.15, .5, .5); add(HOP, snd("slam"), .7); add(HOP, snd("icecrack", 3, .8, .3), .5)
ends(T[1] + .1, snd("rev"), .25); add(T[1] + .5, snd("snowstep", .5, 2.2, .3), .3)
add(T[2], snd("whooshslow"), .12); add(FAR, snd("thump"), .55); scrape(FAR - .3, .8, .5)
add(T[3], snd("whooshslow"), .12); scrape(T[3] + 1.5, 2.2, .3)
add(T[4] + .1, snd("snowstep", 3, 1.4, .2), .5); [add(s, snd("heart", 0, 1.15, .1), .3) for s in (T[4] + 1.6, T[4] + 2.8)]
blink(B1); add(T[6], snd("boom"), .75); add(T[6], snd("screech", 0, .8, .5), .28); add(T[6] + 1.7, snd("creak", 0, 1.3, .3), .35)
[(add(T[7] + q, snd("tick", 0, .12, .05), .3), add(T[7] + q, snd("soft"), .22)) for q in (.9, 2.0, 3.3)]
add(T[8], snd("whoosh"), .3); add(T[8] + 1.2, snd("breath", 0, 2.4, .4), .3)
blink(B2); add(B2 + .16, snd("slam"), .7); add(B2 + .16, snd("screech", 0, .9, .5), .26); add(B2 + .5, snd("bones", 0, 1.8, .3), .5)
[add(T[10] + q, snd("icehit"), g) for q, g in ((.1, .6), (.9, .5), (1.5, .7))]; add(T[10] + .2, snd("icecrack", 5, 2.6, .5), .5); ends(T[10] + 3.6, snd("rise2"), .22)
add(T[11] + .1, snd("snowstep", 6, 1.6, .2), .5); [add(T[11] + 2.2 + q, snd("drop1", 2, .5, .2), .5) for q in (0, .55, 1.1, 1.6)]
[add(T[12] + q, snd("drop1", 2, .5, .2), .55) for q in (.1, .6, 1.2, 1.8)]; add(T[12] + .1, snd("subdrop", 0, 2.0, .8), .3); ends(T[13] - .3, snd("rise1"), .4)
add(T[13], snd("slam"), .75); add(T[13], snd("metal"), .5); add(T[13], snd("screech", 0, 1.3, .7), .38); add(T[13] + .5, snd("bones", 2, 1.2, .3), .35); add(T[13] + .2, snd("breath", 0, .8, .2), .35)
[add(s, snd("heart", 0, 1.15, .1), .42 + .02 * (s - T[14])) for s in np.arange(T[14], LUNGE - .6, 1.15)]
add(T[15], snd("tick", 0, 3.6, .1), .2); ends(LUNGE - .35, snd("rise4"), .45)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .72, .35), .36); add(LUNGE + .1, snd("icecrack", 0, .6, .3), .5)
exec(open("kit/snd_tail.py").read())
