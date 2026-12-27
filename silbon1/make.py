"""THE WHISTLER, El Silbon of Venezuela (@hideorscream, 29 Dec). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "silbon1", "the_whistler.mp4", "A FARM, VENEZUELA\n1:07 AM", "HIDE OR SCREAM?", "HIDE FROM HIM", "SCREAM TO WAKE LUNA"
exec(open("kit/snd_head.py").read())
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM", vend=round(BT - 3.0, 3))
NEAR, HIT, NEARER, BAD, FAR, WHO, QUIET, DOGS, LOUD, LEAVE, STOP, SHUT, DROP, SACK, WAKE, HIDE, SHORT, SCREAM, LUNGE = at_(0, "threat") - .05, at_(0, "nine") + .04, at_(1, "quieter") - .05, T[2], at_(2, "they") - .05, at_(1, "and") - .05, at_(2, "quiet") - .05, at_(3, "but") - .05, at_(4, "and") - .05, at_(4, "gets") - .05, at_(5, "and") - .05, END_[5] - .1, at_(6, "drops") - .05, at_(6, "it's") - .05, at_(7, "and") - .05, at_(7, "hide") - .05, at_(7, "he's") - .05, at_(8, "or") - .05, END_[8] + .05   # same beats as Silbon1.tsx
EXTRA = []
def whistle(n0=0, n=7, per=.4, far=0.):  # his seven climbing notes (do to ti, as they tell it), lips and breath, sliding from note to note; far = echo over the plain
    semis = [0, 2, 4, 5, 7, 9, 11][n0:n0 + n]; m = int(n * per * SR); u = np.arange(m) / SR; k = np.minimum((u / per).astype(int), n - 1)
    f = 880 * 2 ** (np.array(semis)[k] / 12.); w = int(.09 * SR); f = np.convolve(np.pad(f, w, mode="edge"), np.ones(w) / w, "same")[w:-w]; f = f * (1 + .007 * np.sin(2 * np.pi * 5.2 * u))
    ph = 2 * np.pi * np.cumsum(f) / SR; air = np.convolve(rng.standard_normal(m), np.ones(6) / 6, "same"); q = (u % per) / per
    y = (np.sin(ph) + .06 * np.sin(2 * ph) + .16 * air * (.6 + .4 * np.sin(ph))) * (.55 + .45 * np.sin(np.pi * np.clip(q, 0, 1)) ** .5) * np.minimum(1, u * 12) * np.minimum(1, (u[-1] - u) * 8)
    out = np.zeros(m + int(1.2 * SR)); out[:m] += y * (1 - .35 * far)
    for d, g in ((.13, .3), (.29, .24), (.47, .17), (.71, .1), (1.0, .06)): i = int(d * SR); out[i:i + m] += y * g * far
    return out / np.abs(out).max()
def bark(at, g, f0=430):  # Luna: a hoarse woof, voice sliding down through an open mouth
    u = np.arange(int(.24 * SR)) / SR; ph = 2 * np.pi * np.cumsum(f0 * (1 + .35 * np.exp(-u * 60)) * (1 - 1.5 * u)) / SR
    x = sum(np.sin(j * ph + j) * np.exp(-((j * f0 - 900) / 700) ** 2) for j in range(1, 9)) + .9 * np.convolve(rng.standard_normal(len(u)), np.ones(9) / 9, "same")
    x = np.tanh(1.6 * x) * np.minimum(1, u * 160) * np.exp(-u * 13); add(at, x / np.abs(x).max(), g); add(at + .11, x / np.abs(x).max(), g * .16)
crickets = np.sin(2 * np.pi * 4300 * t) * np.clip(np.sin(2 * np.pi * 27 * t), 0, 1) * np.clip(4 * np.sin(2 * np.pi * 1.15 * t), 0, 1)
gate = np.ones(N)
for a, b, v in ((HIT + .3, T[1] - .05, .05), (STOP, SHUT, .4), (SHUT, DROP - .12, .03), (LUNGE - .3, LUNGE, .04)): gate[(t > a) & (t < b)] = v   # he shuts his mouth: everything stops
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
under += (bed("wind", .010) + .012 * crickets * curve((0, 1), (SHUT, 1), (SHUT + .1, 0), (BT, 0)) + bed("dread", .028) * curve((0, .8), (T[1], .4), (T[4], .5), (LEAVE, .1), (T[5], .7), (T[6], 1.2), (BT, 1.6))) * gate
def beats(a, b, g0, g1, per=.95): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, per)]
HOOK_HIT = HIT; hook(HIT); add(.0, whistle(0, 6, .2, .6), .28); [add(NEAR + (HIT - NEAR) * i / 9, snd("click"), .12 + .03 * i) for i in range(1, 9)]; add(NEARER, whistle(5, 2, .22), .14)
add(T[1], snd("cloth", 0, .7, .3), .35); add(T[1] + .1, snd("jingle", 0, .6, .2), .16); add(WHO, snd("whoosh"), .14); add(WHO + .1, whistle(0, 7, max(.16, (NEARER - WHO) / 8), .7), .3)
add(BAD, snd("grab"), .35); add(FAR, whistle(0, 7, max(.16, (QUIET - FAR) / 7), 1.0), .62); add(QUIET, snd("whoosh"), .1); add(QUIET + .05, whistle(0, 7, .28), .1); beats(QUIET, T[3], .4, .6)   # loud is far, quiet is close
add(T[3], snd("whooshslow"), .14); add(T[3] + .1, snd("bones", 0, .9, .3), .5); add(DOGS, snd("jingle", 0, .7, .3), .2); add(DOGS + .15, snd("cloth", 0, .5, .2), .2)
[bark(T[4] + q, g, f) for q, g, f in ((.02, .6, 430), (.36, .55, 460), (.86, .6, 420), (1.2, .5, 450)) if T[4] + q < LOUD]; add(LOUD, whistle(0, 7, max(.18, (LEAVE - LOUD) / 6), 1.0), .66); bark(LOUD + .5, .22, 440); add(LEAVE, snd("breath", 0, .8, .3), .3)
add(T[5], snd("whooshslow"), .14); add(T[5] + .12, snd("snore", 0, 1.1, .3), .28); add(STOP, whistle(0, 3, .2), .12); add(SHUT, snd("click"), .5); beats(SHUT + .1, DROP, .55, .8, .8)
add(DROP - .2, snd("whoosh"), .3); add(DROP, snd("thump"), .8); add(DROP, snd("bones", 0, 1.0, .4), .8); add(DROP, snd("boom"), .45); add(SACK, snd("whooshslow"), .16); add(SACK + .05, snd("creak", .2, .7, .3), .35)
add(T[7], snd("whoosh"), .14); add(WAKE, snd("snore", 0, .9, .3), .25); add(HIDE, snd("cloth", 0, .5, .2), .25); [add(q, snd("bones", 0, .16, .06), .55) for q in np.arange(HIDE + .3, SHORT - .1, .34)]; add(SHORT, snd("metal"), .35); add(SHORT, snd("boom"), .4); add(SHORT, snd("bones", 0, .4, .2), .5)
add(T[8], snd("grab"), .5); add(SCREAM, snd("whoosh"), .2); add(SCREAM + .02, snd("metal"), .3); add(BT - 3.0, snd("tick", 0, 2.4, .1), .16); ends(LUNGE - .1, snd("rise2"), .14)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
