"""The Other Engineer (30 s). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "lift2", "lift_hatch.mp4", "NORTHGATE TOWER\n12:00 AM", "WHAT DO YOU DO?", "OPEN THE HATCH", "WAIT FOR THE DOORS"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3), "embeds": []}
def w(i, k, q=0): a = [x for y, x in L[i]["w"] if y == k]; return (a[q] if len(a) > q else T[i]) - .04
HIT, HUSH, LUNGE = END_[0] + .05, END_[4], w(7, "moved")   # beats: the PLAY list in Lift2.tsx
gate = np.ones(N)
for a, b, v in ((END_[0] - .05, HIT, .03), (HUSH, T[5], .3), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .8), (T[1], .5), (T[3], .8), (T[5], 1.1), (T[6], 1.2), (BT, 1.6))
KEEPS = w(3, "keeps")
motor = curve((0, .5), (T[3], .5), (T[3] + .4, .0), (KEEPS, 0), (KEEPS + .2, 1.0), (T[4], 1.1), (T[5], .8), (BT, 1.0))
under += (bed("fluoro", .008) + bed("washer", .022) * motor + bed("dread", .03) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def beep(at, f, d, g): n = int(d * SR); add(at, np.sin(2 * np.pi * f * np.arange(n) / SR) * np.hanning(n), g)
def hum(at, g):   # somebody humming a slow, wrong lullaby through a closed mouth
    for k, (f, d) in enumerate(((147, .42), (175, .42), (147, .42), (131, .5), (139, .7))):
        n = int((d + .12) * SR); u = np.arange(n) / SR; ph = 2 * np.pi * f * u + .5 * np.sin(2 * np.pi * 5.2 * u)
        add(at, (np.sin(ph) + .45 * np.sin(2 * ph) + .2 * np.sin(3 * ph)) * np.sin(np.pi * np.arange(n) / n) ** .6, g); at += d
hook(HIT); add(.05, snd("creak", 0, .7, .3), .35); drip_(.1, HIT, .4, .8); add(w(0, "roof"), snd("metal", 0, .5, .3), .4)
ends(T[1] + .1, snd("rev"), .22); add(w(1, "came"), snd("breath", 0, .8, .3), .25); add(w(1, "but"), snd("boom"), .5); add(w(1, "bag"), snd("cloth", 0, .5, .2), .35); drip_(w(1, "bag"), T[2], .4, .6)
drip_(T[2], w(2, "and"), .45, .6); add(w(2, "and"), snd("subdrop", 0, 1.4, .8), .35)
add(T[3] + .3, snd("click"), .6); add(T[3] + .34, snd("power", 0, .7, .3), .35); add(KEEPS, snd("metal", 0, .5, .3), .45); [beep(KEEPS + .1 + .5 * k, 880, .12, .1) for k in range(2)]
beep(T[4], 660, .16, .13); add(T[4], snd("boom"), .4); add(w(4, "past", 1), snd("subdrop", 0, 1.6, .8), .4); beep(w(4, "past", 1) + .4, 500, .2, .12)
beats(HUSH - .4, T[5], .5, .6); add(HUSH + .8, thud(58, .5, 3), .7); add(HUSH + 1.15, thud(54, .5, 3), .75)      # the one silence: two steps on the roof
add(T[5], snd("metal", 0, .4, .3), .35); add(w(5, "driving"), snd("boom"), .5); add(w(5, "and"), snd("creak", 0, 1.0, .4), .4); hum(w(5, "humming") + .1, .1)
add(T[6], snd("tick", 0, 5.0, .2), .2); add(T[6] + .1, snd("whoosh"), .15); add(w(6, "b"), snd("metal", 0, .4, .3), .25); drip_(T[6], T[7], .6, .5)
add(w(7, "hatch"), snd("creak", 0, .6, .2), .5); ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
