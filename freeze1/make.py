"""The Freezer Lorry. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "freeze1", "freezer_lorry.mp4", "DOVER LORRY PARK\n3:00 AM", "WHAT DO YOU DO?", "OPEN THE DOORS", "LOCK THEM AND RUN"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3), "embeds": []}
def w(i, k, q=0): a = [x for y, x in L[i]["w"] if y == k]; return (a[q] if len(a) > q else T[i]) - .04
HIT, HUSH, LUNGE = END_[0] + .05, END_[4], w(7, "turning")   # beats: the PLAY list in Freeze.tsx
gate = np.ones(N)
for a, b, v in ((END_[0] - .05, HIT, .03), (HUSH, T[5], .3), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .8), (T[1], .5), (T[3], .8), (T[5], 1.1), (T[6], 1.2), (BT, 1.6))
motor = curve((0, .9), (T[1], 1), (T[3], .6), (T[4], .2), (HUSH, .05), (BT, .1))    # the freezer motor, slowly giving up
under += (bed("wind", .015) + bed("washer", .018) * motor + bed("dread", .03) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def knock(at, g): add(at, thud(74, .32, 9), g); add(at, snd("metal", 0, .3, .2), g * .55)
def ring(at, g): [add(at + .055 * k, np.sin(2 * np.pi * (880 if k % 2 else 1174) * np.arange(int(.05 * SR)) / SR) * np.hanning(int(.05 * SR)), g) for k in range(10)]
hook(HIT); [knock(.1 + d, .85) for d in (.12, .55, .98)]; [knock(w(0, "inside") + d, .8) for d in (0, .45)]; add(w(0, "full"), snd("creak", 0, .8, .3), .3)
ends(T[1] + .1, snd("rev"), .22); add(w(1, "night"), snd("breath", 0, .9, .3), .25); add(w(1, "driver's"), snd("cloth", 0, .7, .3), .35); add(w(1, "missing"), snd("boom"), .35); [knock(w(1, "locked") + d, .75) for d in (0, .4)]
add(T[2], snd("whoosh"), .1); add(w(2, "open"), snd("click"), .5); add(w(2, "he"), snd("boom"), .5)
add(T[3], snd("click"), .4); [ring(T[3] + .5 + .8 * k, .10 if T[3] + .5 + .8 * k < w(3, "it") else .16) for k in range(int(max(0, w(3, "and") - T[3] - .9) / .8) + 1)]; add(w(3, "and") + .1, snd("click"), .75)
add(T[4], snd("breath", 0, 1.6, .4), .85); add(T[4], snd("subdrop", 0, 1.4, .8), .35); add(w(4, "ice"), snd("icecrack", 0, .7, .3), .35); drip_(w(4, "ice"), HUSH, .35, .7); add(w(4, "red"), snd("boom"), .45)
beats(HUSH, T[5], .5, .6); add(HUSH + .5, snd("breath", 0, 1.0, .4), .4)      # the one silence: red water runs out
add(T[5], snd("boom"), .35); [knock(w(5, "but") + d, 1.05) for d in (0, .36, .72, 1.08)]; add(w(5, "knocking"), snd("subdrop", 0, 1.6, .8), .4)
add(T[6], snd("tick", 0, 5.0, .2), .2); add(T[6] + .1, snd("creak", 0, .8, .3), .35); add(w(6, "b"), snd("whoosh"), .15); add(w(6, "lock"), snd("click"), .6)
add(w(7, "handle's"), snd("creak", 0, .7, .3), .55); add(w(7, "handle's"), snd("metal", 0, .5, .3), .3)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .85); add(LUNGE, snd("metal"), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
