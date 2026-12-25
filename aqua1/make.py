"""The Night Shift at the Aquarium. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "aqua1", "aquarium_night.mp4", "AQUARIUM NIGHT SHIFT\n2:50 AM", "WHAT DO YOU DO?", "FOLLOW THE WATER", "LOCK THE DOOR"
exec(open("kit/snd_head.py").read())
DIE, DROP, TAP, LUNGE = T[12] + .55, T[12] + 2.45, T[13] + 1.4, T[15] + 1.62   # same beats as Aqua.tsx
gate = np.ones(N)
for a, b in ((T[5] - .3, T[5]), (T[11] - .35, T[11]), (DIE + .4, DROP), (TAP - .5, TAP + 1.3), (LUNGE - .4, LUNGE)): gate[(t > a) & (t < b)] = .04
gate = np.convolve(gate, np.ones(960) / 960, "same")
hum = bed("fluoro", 1, 2); hum = np.convolve(hum, np.ones(20) / 20, "same"); hum /= hum.std()      # pumps behind the walls
tank = np.convolve(bed("bubbles", 1, 2), np.ones(14) / 14, "same"); tank /= tank.std()              # water heard through glass
inside = curve((0, 1), (T[2], 1.3), (T[3], .7), (T[6], .8), (T[7], 1.5), (T[8], .7), (T[12], .7), (BT, .6))
fear = curve((0, .5), (T[1], .3), (T[5], .7), (T[7], .8), (T[10], 1.0), (T[11], 1.3), (T[13], 1.0), (BT, 1.5))
under += (.013 * hum + .016 * tank * inside + bed("dread", .032) * fear) * gate
def drop_(at, g): add(at, snd("drop1", 2, .5, .2), g)
add(0, snd("metal"), .75); add(0, snd("screech", 0, 1.0, .5), .26); add(1.15, snd("squish", 1, .7, .2), .6); drop_(2.3, .5); add(3.0, snd("hitglass"), .55); add(3.0, snd("soft"), .4)
ends(T[1] + .1, snd("rev"), .25); drop_(T[1] + 1.6, .4); drop_(T[1] + 2.9, .35)
add(T[2], snd("whooshslow"), .12); add(T[2] + 3.55, snd("tapglass"), .45)
add(T[3], snd("whooshslow"), .12); add(T[3] + .4, snd("squish", 1, 4.4, .4) * .9, .26); add(T[3] + 5.25, snd("splash", 0, 1.2, .3), .4); add(T[3] + 5.1, snd("whoosh"), .2)
drop_(T[4] + 1.5, .35)
add(T[5], snd("boom"), .7); add(T[5], snd("screech", 0, .8, .5), .26); add(T[5] + 1.2, snd("squish", 3, .8, .2), .4)
w = snd("wetsteps", 1, 2.8, .3); add(T[6] + .3, w * np.linspace(1, .5, len(w)), .45); add(T[6], snd("whooshslow"), .15)
add(T[7] + .1, snd("subdrop", 0, 2.4, .9), .4); add(T[7] + 1.4, snd("bubbles", 3, 1.8, .5), .3)
add(T[8] + 1.0, snd("rev"), .2); [drop_(s, .5) for s in np.arange(T[8] + 1.5, T[10], .92)]
[add(s, snd("heart", 0, 1.15, .1), .34) for s in (T[9], T[9] + 1.2)]
add(T[10] + .35, snd("click"), .5); ends(T[11] - .35, snd("rise2"), .42)
add(T[11], snd("slam"), .75); add(T[11], snd("metal"), .5); add(T[11], snd("screech", 0, 1.3, .7), .38); add(T[11] + .5, snd("bones", 0, 2.4, .5), .4); add(T[11] + 2.6, snd("squish", 2, 1.2, .3), .3)
add(DIE, snd("power"), .6); add(DROP, snd("splash"), .8); add(DROP, snd("thump"), .6); add(DROP, snd("boom"), .4); add(DROP + .45, snd("breath", 0, 1.0, .3), .35)
[(add(TAP + d, snd("tapglass"), .55), add(TAP + d, snd("thump"), .4), add(TAP + d, snd("squish", 1, .22, .1), .4)) for d in (0, .42, .84)]
[add(s, snd("heart", 0, 1.15, .1), .42 + .02 * (s - T[13])) for s in np.arange(TAP + 1.6, LUNGE - .6, 1.12)]
add(T[14], snd("tick", 0, 3.6, .1), .2); ends(LUNGE - .4, snd("rise4"), .45)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36); add(LUNGE + .05, snd("splash"), .5)
exec(open("kit/snd_tail.py").read())
