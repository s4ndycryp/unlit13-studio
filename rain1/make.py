"""What If It Never Stopped Raining. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "rain1", "rain_forever.mp4", "HULL, 3RD FLOOR\n3:10 AM", "WHAT DO YOU DO?", "OPEN THE WINDOW", "CLIMB TO THE ROOF"
exec(open("kit/snd_head.py").read())
HIT, REACT, TURN, LUNGE = END_[0] + .1, END_[9] + .25, at_(14, "handle"), at_(14, "turning") + .4   # same beats as Rain.tsx
KN = [END_[4] - .1 + q for q in (.3, .72, 1.14)]
gate = np.ones(N)                                                # the rain drops away in the big gaps and before each scare
for a, b, v in ((END_[0], T[1] - .1, .03), (KN[0] - .35, T[5], .12), (END_[5], T[6], .3), (END_[7], T[8], .35), (END_[9], T[10], .06), (END_[10], T[11], .1), (END_[12], T[13], .25), (LUNGE - .45, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
out = curve((0, .8), (T[1], 1.5), (T[2], .8), (at_(2, "two"), .9), (T[3], 1.0), (T[6], 1.3), (T[9], .7), (T[11], 1.1), (T[12], .6), (BT, .7))
fear = curve((0, .5), (T[1], .3), (T[4], .7), (T[7], .9), (T[9], 1.2), (T[11], 1.3), (T[13], 1.1), (BT, 1.6))
under += (bed("rain", .026) * out + bed("dread", .03) * fear) * gate
def drop_(at, g): add(at, snd("drop1", 2, .5, .2), g)
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def knock(at, g): add(at, snd("tapglass"), g); add(at, snd("thump", 0, .5, .3), g * .7)
hook(HIT); [(add(j, snd("boom"), .4), add(j, snd("whoosh"), .22)) for j in (.55, 1.15, 1.8)]; add(at_(0, "knocks"), snd("tapglass"), .5); add(HIT, snd("hitglass"), .5); add(HIT, snd("splash", 0, 1.0, .4), .4)
ends(T[1] + .1, snd("rev"), .22); add(at_(1, "gone"), snd("subdrop", 0, 2.2, .9), .3)
add(at_(2, "two") - .05, snd("whooshslow"), .2); add(at_(2, "two") + .5, snd("boom"), .4)                                  # thunder over the flats
[add(T[3] + s, snd("soft", 0, .6, .3), .35) for s in (.9, 1.75, 2.6) if T[3] + s < END_[3] + .4]                            # driftwood on the glass
[knock(k, g) for k, g in zip(KN, (1.0, 1.15, 1.4))]                                                                            # GAP: three knocks, nothing else
add(T[5] + .15, snd("squish", 1, 1.2, .3), .25); ends(T[6], snd("rev"), .28)                                                # sleeve wiping glass
add(T[6], snd("boom"), .55); add(T[6], snd("metal"), .3); beats(END_[6] - .1, T[7], .4, .45)                                # GAP: him, and a heartbeat
add(T[7] + .3, snd("subdrop", 0, 2.4, .9), .35); [drop_(s, .7) for s in (END_[7] + .25, END_[7] + .8)]                      # GAP: drops round his boots
add(at_(8, "running") - .35, snd("splash", .2, 2.4, 1.0), .3)
ends(T[9] - .02, snd("rise1"), .22); add(T[9], snd("screech", 0, .9, .6), .28); add(T[9], snd("boom"), .5)
add(REACT, snd("breath", 0, 1.0, .3), .5); beats(REACT + .5, T[10], .45, .5)                                                # GAP: his face, one breath
add(T[10], snd("whooshslow"), .14); ends(T[11], snd("rise2"), .28)                                                           # GAP: the camera flies out
add(T[11], snd("slam"), .75); add(T[11], snd("metal"), .55); add(T[11], snd("screech", 0, 1.3, .7), .36); [add(T[11] + .12 * i, snd("click"), .22) for i in range(1, 7)]
[drop_(s, g) for s, g in zip(np.arange(T[12] + .1, T[13], .42), np.linspace(.35, .85, 12))]; add(at_(12, "ceiling"), snd("creak", 0, 1.6, .5), .3); beats(END_[12] + .05, T[13], .45, .55)   # GAP: drips behind you
add(T[13], snd("whoosh"), .2); add(T[14], snd("tick", 0, 3.2, .1), .2)
add(TURN + .3, snd("creak", 0, 1.1, .3), .45); add(TURN + .35, snd("click"), .5); ends(LUNGE - .4, snd("rise4"), .4)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36); add(LUNGE + .03, snd("splash"), .5)
add(at_(2, "on") - .04, snd("boom"), .5); add(at_(2, "on") - .04, snd("metal"), .3)                                            # he was already there
exec(open("kit/snd_tail.py").read())
