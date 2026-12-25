"""The Wax Figure That Breathes. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "wax1", "wax_breathes.mp4", "BLACKPOOL WAX MUSEUM\n2:10 AM", "WHAT DO YOU DO?", "GET ON THE STAND", "COUNT THEM AGAIN"
exec(open("kit/snd_head.py").read())
HIT, THEY, HEADS, GO, CLICK, LOOK, DARK, FIND, BLINK, CROWD, BB, FACE, LUNGE = END_[0] + .1, at_(2, "they") - .05, at_(3, "madame") - .05, END_[4] - .1, T[5] + .1, at_(6, "somebody") - .1, END_[7] + .05, at_(8, "so") - .1, END_[8] + .55, at_(11, "breathe") - .15, at_(12, "b") - .1, at_(13, "one") - .1, at_(13, "face") + .1   # same beats as Wax.tsx
gate = np.ones(N)                                                # an old room tone; it dies when the breathing dies
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[5], T[6], .3), (DARK, T[8], .0), (END_[8], T[9], .25), (END_[10], CROWD, .1), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .6), (T[1], .35), (T[4], .8), (T[6], .6), (T[8], .9), (T[9], .7), (T[11], 1.1), (T[12], 1.0), (BT, 1.6))
under += (bed("dread", .03) * fear + bed("wind", .010) + bed("fluoro", .004)) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def step(at, g): add(at, snd("soft", 0, .4, .2), g)
def breath(at, g): add(at, snd("breath", 0, 1.1, .35), g)
hook(HIT); [(add(j, snd("boom"), .35), add(j, snd("click"), .4), step(j + .03, .4)) for j in (.55, 1.15, 1.8, 2.5)]
ends(T[1] + .1, snd("rev"), .22); [step(T[1] + .5 + .62 * k, .16) for k in range(5)]
add(THEY, snd("whoosh"), .12); add(HEADS, snd("whoosh"), .14); add(at_(3, "heads"), snd("metal", 0, 1.4, .8), .22); [add(at_(3, "heads") + .15 * k, snd("tick", 0, .12, .05), .3) for k in range(8)]   # the masks open their eyes
[add(GO + .32 * k, snd("click"), .5) for k in range(int((T[5] - GO) / .32))]; [step(GO + .32 * k + .1, .2 + .05 * k) for k in range(int((T[5] - GO) / .32))]; ends(T[5] - .05, snd("rise1"), .22)   # GAP: one click, one step
add(CLICK, snd("click"), .8); add(CLICK + .03, snd("boom"), .4); add(CLICK + .1, snd("subdrop", 0, 1.8, .9), .3); beats(END_[5] + .1, T[6], .4, .45); add(at_(5, "there") - .1, snd("whoosh"), .14); add(at_(10, "today's"), snd("boom"), .4)
for s in np.arange(LOOK - .9, T[7] - .5, 1.7): breath(s, .42)                                                                   # somebody, close
breath(END_[6] + .15, .6)
add(T[7] + .1, snd("breath", 0, .45, .1), .35); add(DARK + .1, snd("power", 0, .5, .3), .2); beats(DARK + .7, T[8], .25, .4)       # GAP: nothing at all
add(T[8], snd("whoosh"), .14); add(FIND, snd("whoosh"), .16); add(at_(8, "one"), snd("whoosh"), .18)
add(BLINK, snd("squish", 0, .16, .06), .6); add(BLINK + .34, snd("squish", 0, .12, .05), .5); add(BLINK + .75, snd("screech", 0, .7, .4), .22); add(BLINK + .75, snd("boom"), .5)   # GAP: she blinks, then smiles
[step(T[9] + .3 + .7 * k, .2) for k in range(4)]; add(END_[9] + .2, snd("click"), .5); add(END_[9] + .2, snd("subdrop", 0, 2.0, .9), .3)
add(at_(10, "name"), snd("metal", 0, 1.2, .8), .22); beats(END_[10] + .05, T[11], .45, .55)
ends(CROWD - .04, snd("rise2"), .3); add(CROWD, snd("slam"), .7); add(CROWD, snd("screech", 0, 1.1, .7), .32); [breath(CROWD + .25 + .05 * k, .3) for k in range(6)]; beats(CROWD + 1.3, T[12], .5, .55)
add(T[12], snd("tick", 0, 6.5, .2), .2); add(BB + .1, snd("click"), .5); add(BB, snd("whoosh"), .15)
add(T[13], snd("creak", 0, 1.2, .3), .25); add(FACE, snd("squish", 0, .9, .3), .5); [step(FACE + .1 + .45 * k, .35) for k in range(3)]; ends(LUNGE - .35, snd("rise4"), .4)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
