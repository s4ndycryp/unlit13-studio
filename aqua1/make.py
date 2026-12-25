"""The Night Shift at the Aquarium. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "aqua1", "aquarium_night.mp4", "AQUARIUM NIGHT SHIFT\n2:50 AM", "WHAT DO YOU DO?", "FOLLOW THE WATER", "LOCK THE DOOR"
exec(open("kit/snd_head.py").read())
DIE, DROP, TAP, LUNGE = at_(12, "dies"), at_(12, "drops") - .05, L[13]["gaps"][0][0] + .25, at_(15, "tapping") + .15   # same beats as Aqua.tsx
gate = np.ones(N)                                                # the bed dies before every scare and in the big gaps
for a, b, v in ((END_[0], T[1] - .1, .03), (T[5] - .3, T[5], .04), (END_[5], T[6], .3), (END_[7], T[8], .4), (END_[9], T[10], .25), (END_[10], T[11], .02), (DIE + .5, DROP, .04), (END_[12], T[13], .25), (TAP - .3, TAP + 1.4, .02), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
hum = bed("fluoro", 1, 2); hum = np.convolve(hum, np.ones(20) / 20, "same"); hum /= hum.std()      # pumps behind the walls
tank = np.convolve(bed("bubbles", 1, 2), np.ones(14) / 14, "same"); tank /= tank.std()              # water heard through glass
inside = curve((0, 1), (T[2], 1.3), (T[3], .7), (T[6], .8), (T[7], 1.5), (T[8], .7), (T[12], .7), (BT, .6))
fear = curve((0, .5), (T[1], .3), (T[5], .7), (T[7], .8), (T[10], 1.0), (T[11], 1.3), (T[13], 1.0), (BT, 1.6))
under += (.013 * hum + .016 * tank * inside + bed("dread", .032) * fear) * gate
def drop_(at, g): add(at, snd("drop1", 2, .5, .2), g)
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
HIT = END_[0] + .1; hook(HIT); [(add(q, snd("tapglass"), .5), add(q, snd("squish", 1, .3, .15), .5)) for q in (.5, 1.1, 1.67)]; add(HIT, snd("hitglass"), .5)
ends(T[1] + .1, snd("rev"), .25); drop_(T[1] + 1.6, .4); drop_(T[1] + 2.9, .35)
add(T[2], snd("whooshslow"), .12); add(at_(2, "tap"), snd("tapglass"), .5)
add(T[3], snd("whooshslow"), .12); add(T[3] + .4, snd("squish", 1, 3.8, .4), .24); add(at_(3, "down"), snd("whoosh"), .2); add(at_(3, "down") + .35, snd("splash", 0, 1.2, .3), .4)
drop_(T[4] + 1.5, .35)
add(T[5], snd("boom"), .7); add(T[5], snd("screech", 0, .8, .5), .26); add(END_[5] + .1, snd("squish", 3, .9, .2), .55)     # GAP: a wet hand peels off glass
w = snd("wetsteps", 1, max(1.5, END_[6] - T[6] + .7), .3); add(T[6] + .2, w * np.linspace(.6, 1, len(w)), .5); add(T[6], snd("whooshslow"), .15)
add(T[7] + .1, snd("subdrop", 0, 2.4, .9), .4); add(END_[7] + .1, snd("bubbles", 3, 1.2, .4), .4)                           # GAP: the sharks, just water
add(T[8] + 1.0, snd("rev"), .2); [drop_(s, .75) for s in np.arange(END_[8] + .1, T[9], .6)]                                 # GAP: drips from above
beats(T[9], END_[9], .34, .4); [drop_(s, .85) for s in (END_[9] + .25, END_[9] + .85)]                                      # GAP: ...on her
add(T[10] + .2, snd("click"), .5); ends(T[11] - .3, snd("rise2"), .4)                                                       # GAP: silence, then
add(T[11], snd("slam"), .75); add(T[11], snd("metal"), .5); add(T[11], snd("screech", 0, .9, .6), .24); add(T[11] + .5, snd("bones", 0, 2.4, .5), .4); add(T[11] + 2.4, snd("squish", 2, 1.0, .3), .3)
add(DIE, snd("click"), .6); add(DIE + .02, snd("soft", 0, .5, .3), .3); add(DROP, snd("splash"), .85); add(DROP, snd("thump"), .6); add(DROP, snd("boom"), .4)
beats(END_[12] + .05, T[13], .45, .6)                                                                                       # GAP: it is behind her
[(add(TAP + d, snd("tapglass"), g), add(TAP + d, snd("thump"), g * .8), add(TAP + d, snd("squish", 1, .22, .1), g * .7)) for d, g in ((0, .85), (.5, 1.0), (1.0, 1.2))]   # GAP: three taps
beats(TAP + 1.7, LUNGE - .4, .42, .62); add(T[14], snd("tick", 0, 3.6, .1), .2); ends(LUNGE - .4, snd("rise4"), .45)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36); add(LUNGE + .05, snd("splash"), .5)
exec(open("kit/snd_tail.py").read())
