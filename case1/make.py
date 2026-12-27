"""The Lost Suitcase. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "case1", "lost_suitcase.mp4", "MANCHESTER AIRPORT\n1:53 AM", "WHAT DO YOU DO?", "GRAB MY KEY AND RUN", "HIDE BEHIND THE BAGS"
exec(open("kit/snd_head.py").read())
CARD = {"vend": round(BT - 3.0, 3), "embeds": []}
def w(i, k, q=0): a = [x for y, x in L[i]["w"] if y == k]; return (a[q] if len(a) > q else T[i]) - .04
HIT, HUSH, LUNGE = END_[0] + .05, END_[5], w(8, "here")   # beats: the PLAY list in Case.tsx
gate = np.ones(N)
for a, b, v in ((END_[0] - .05, HIT, .03), (HUSH, T[6], .3), (LUNGE - .22, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(1920) / 1920, "same")
fear = curve((0, .8), (T[1], .5), (T[3], .8), (T[5], 1.1), (T[6], 1.2), (BT, 1.6))
GO = w(5, "and")
belt = curve((0, .9), (w(1, "every") - .05, .3), (w(1, "every"), 1), (T[2], .5), (GO - .02, .0), (GO + .3, .9), (HUSH, .6), (T[7], .7), (w(8, "pilot's") - .02, .8), (w(8, "pilot's") + .1, 0), (BT, 0))     # the belt
under += (bed("fluoro", .007) + bed("washer", .026) * belt + bed("dread", .03) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
def drip_(a, b, gap, g): [add(s, snd("drop1", 2, .5, .2), g) for s in np.arange(a, b, gap)]
def beep(at, f, d, g): n = int(d * SR); add(at, np.sin(2 * np.pi * f * np.arange(n) / SR) * np.hanning(n), g)
hook(HIT); add(.1, snd("metal", 0, .5, .3), .3); drip_(.3, HIT, .35, .8); add(w(0, "nobody's"), snd("boom"), .35)
ends(T[1] + .1, snd("rev"), .22); add(w(1, "airport"), snd("breath", 0, .9, .3), .25); beep(w(1, "every"), 520, .18, .10); add(w(1, "case"), snd("cloth", 0, .6, .2), .3); drip_(w(1, "case"), T[2], .4, .5)
add(T[2], snd("jingle", 0, .7, .2), .4); add(w(2, "so"), snd("whoosh"), .1); [add(w(2, "check") + .09 * k, snd("click"), .2) for k in range(6)]
add(T[3], snd("click"), .5); add(T[3], snd("boom"), .55); add(T[3], snd("screech", 0, .8, .5), .16); [beep(w(3, "every") + .3 * k, 700, .08, .1) for k in range(3)]; add(w(3, "puts"), snd("soft", 0, .5, .2), .5)
add(T[4], snd("whoosh"), .12); beep(T[4] + .3, 1480, .12, .13); add(w(4, "never"), snd("boom"), .5); beep(w(4, "never"), 300, .3, .12); drip_(w(4, "never"), T[5], .45, .5)
add(T[5], snd("tick", 0, .8, .2), .5); add(GO, snd("power", 0, .7, .3), .5); [beep(GO + .1 + .5 * k, 520, .25, .13) for k in range(2)]; add(w(5, "second"), snd("cloth", 0, .7, .3), .45); add(w(5, "an"), snd("creak", 0, .6, .3), .45); add(w(5, "empty"), snd("subdrop", 0, 1.4, .8), .4)
beats(HUSH, T[6], .5, .6); add(HUSH + .85, snd("whooshslow"), .15)      # the one silence: the empty case is waiting for somebody
add(T[6], snd("cloth", 0, .4, .2), .3); add(w(6, "name"), snd("boom"), .6); add(w(6, "name"), snd("screech", 0, .8, .5), .15)
add(T[7], snd("tick", 0, 5.0, .2), .2); add(T[7] + .1, snd("jingle", 0, .7, .2), .45); add(w(7, "b"), snd("whoosh"), .15); add(w(7, "hide"), snd("cloth", 0, .8, .3), .35)
add(w(8, "pilot's"), snd("slam"), .35); add(w(8, "pilot's"), snd("power", 0, .5, .3), .4)
ends(LUNGE - .02, snd("rise1"), .34); add(LUNGE, snd("slam"), .8); add(LUNGE, snd("breath", 0, .9, .3), .6); add(LUNGE, thud(52, .9, 3), .8); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
