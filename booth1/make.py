"""The Wedding Photo Booth (30 s). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "booth1", "photo_booth.mp4", "THE WEDDING\n10:20 PM", "WHAT DO YOU DO?", "PULL THE CURTAIN", "TAKE ONE MORE PHOTO"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3)}
c4 = lambda x: x - .04
BEHIND, EVERY, HIT, RUN, NOBODY, KNOWS, HES, FLOW, G2, G2B, SEC, NOFL, G3, GLOV, NOB, LOOK, G5, G5B, PULL, B_, WAIT, FLASH, LUNGE = c4(at_(0, "behind")), c4(at_(0, "every")), END_[0] + .1, c4(at_(1, "photo")), c4(at_(1, "nobody")), c4(at_(1, "knows")), c4(at_(2, "he's")), c4(at_(2, "holding")), END_[2] + .2, END_[2] + 1.1, c4(at_(3, "he's")), c4(at_(3, "no")), END_[3] + .1, c4(at_(4, "gloves")), c4(at_(5, "no")), c4(at_(5, "he's")), END_[5] + .3, END_[5] + 1.6, c4(at_(6, "pull")), c4(at_(6, "b")), END_[6] - .1, c4(at_(7, "the")), c4(at_(7, "off"))   # same beats as Booth.tsx
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .03), (END_[2], T[3], .3), (END_[5], T[6], .2), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .8), (T[1], .4), (T[2], .8), (T[4], 1.0), (T[6], 1.2), (BT, 1.6))
under += (bed("fluoro", .007) + bed("dread", .033) * fear) * gate
# the party next door: a slow waltz through the wall, gone after the second strip
for k, s in enumerate(np.arange(T[1], T[3] + 1.0, .46)):
    f = (196, 247, 294, 175, 220, 262)[(k // 3) % 2 * 3 + k % 3] / (1 if k % 3 else 2); n = int(.5 * SR); u = np.arange(n) / SR; add(s, (np.sin(2 * np.pi * f * u) + .3 * np.sin(4 * np.pi * f * u)) * np.exp(-u * 5) * np.minimum(1, u / .02), .05 if not END_[2] < s < T[3] else .02)
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def flash(at): n = int(.5 * SR); u = np.arange(n) / SR; add(at, snd("click"), .7); add(at + .02, np.sin(2 * np.pi * (2600 * u + 1500 * u * u)) * np.exp(-u * 7) * np.minimum(1, u / .03), .03)     # shutter and the bulb whining
def whirr(at): n = int(.5 * SR); u = np.arange(n) / SR; add(at, np.tanh(3 * np.sin(2 * np.pi * 62 * u)) * np.hanning(n), .05)      # the strip coming out
hook(HIT); flash(.02); add(BEHIND, snd("boom"), .45); add(EVERY, snd("subdrop", 0, 1.0, .5), .35)
ends(T[1] + .1, snd("rev"), .22); add(NOBODY, snd("cloth", 0, .5, .2), .25); add(KNOWS, snd("boom"), .35)
flash(T[2] - .12); whirr(T[2]); add(HES, snd("whoosh"), .12); add(FLOW, snd("boom"), .4); add(G2, snd("creak", 0, .6, .3), .35); beats(G2, T[3], .5, .55)
flash(T[3] - .12); whirr(T[3]); add(SEC, snd("slam"), .3); add(SEC, snd("screech", 0, .6, .4), .12); add(NOFL, snd("cloth", 0, .5, .2), .35); beats(G3, T[4], .5, .5)
add(T[4], snd("whoosh"), .15); add(GLOV, snd("squish", 0, .6, .3), .45); drip_(GLOV + .2, T[5], .4, .7)
flash(T[5] - .12); whirr(T[5]); add(NOB, snd("subdrop", 0, 1.6, .8), .45); add(LOOK, snd("boom"), .5); add(G5, snd("breath", 0, 1.2, .4), .6); beats(G5B - .3, T[6], .55, .6)    # GAP: only his breathing
add(T[6], snd("metal", 0, .5, .3), .3); add(PULL, snd("cloth", 0, .7, .3), .5); add(PULL + .1, snd("boom"), .4); add(B_, snd("whoosh"), .15); add(WAIT, snd("creak", 0, .5, .2), .3); flash(FLASH + .25)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
