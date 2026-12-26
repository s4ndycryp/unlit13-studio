"""The Dog at the Door (@hideorscream). Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "dog1", "dog_at_the_door.mp4", "YOUR SOFA\n11:30 PM", "HIDE OR SCREAM?", "HIDE BESIDE IT", "SCREAM FOR HELP"
CARD = dict(sa="", sb="", cta="COMMENT HIDE OR SCREAM")
exec(open("kit/snd_head.py").read())
HIT, FEET, LOW, MID, TOP, STOP, JING, WAKE, SCREAM, LUNGE = END_[0] + .1, at_(0, "asleep") - .55, END_[3] + .1, END_[4] + .1, END_[5] + .1, at_(7, "stops") + .2, END_[10] + .12, END_[11] + .25, at_(12, "scream") - .05, at_(13, "said") + .05   # same beats as Dog.tsx
EXTRA = [[round(float(at_(2, "don't")) - .05, 3), "DON'T SAY\nHIS NAME", 2.0]]
gate = np.ones(N)
for a, b, v in ((END_[0], T[1] - .1, .05), (STOP, T[8], .12), (END_[9], T[10], .4), (END_[10], JING, .02), (END_[11], WAKE, .02), (LUNGE - .4, LUNGE, .04)): gate[(t > a) & (t < b)] = v
gate = np.convolve(gate, np.ones(2880) / 2880, "same")
crackle = np.zeros(N)
for a in np.cumsum(rng.exponential(.16, int(BT / .16) + 60)):   # the fire: little pops, never a loop
    i = int(a * SR)
    if i < N - 2400: k = rng.integers(200, 1400); crackle[i:i + k] += rng.uniform(.1, 1) ** 2 * rng.standard_normal(k) * np.exp(-np.arange(k) / (k * .18))
fear = curve((0, .5), (T[1], .2), (T[3], .5), (T[6], .9), (T[8], .5), (T[10], .9), (T[12], 1.2), (BT, 1.6))
under += (.05 * crackle * curve((0, .6), (T[1], 1), (JING, 1), (JING + .1, .4), (BT, .3)) + bed("wind", .007) + bed("dread", .030) * fear) * gate
def beats(a, b, g0, g1): [add(s, snd("heart", 0, 1.1, .1), g0 + (g1 - g0) * (s - a) / max(.1, b - a)) for s in np.arange(a, b - .5, 1.05)]
from scipy.signal import butter, sosfilt
_SW = snd("scratchwood")
def scratch(at, g, f=1.0, d=.42):  # the real recording, two strokes close together, plus the hollow of the door
    n = int(d * SR); r = .85 * f; a = int(rng.uniform(.75, 1.05) * SR); w = lambda o, q: np.interp(a + o + np.arange(n) * r * q, np.arange(len(_SW)), _SW); u = np.arange(n) / n
    x = (w(0, 1) + .6 * w(2200, .8)) * np.minimum(1, u * 14) * (1 - u) ** .7; x = x + 2.5 * sosfilt(butter(2, [110, 420], "band", fs=SR, output="sos"), x); add(at, x / np.abs(x).max(), g); add(at, thud(90, .2, 18), g * .45)
def jingle(at, g): add(at, snd("jingle", .35, 1.2, .5), g)
hook(HIT); [scratch(q, g) for q, g in ((.02, .42), (.62, .5), (1.24, .5))]; add(HIT + .02, snd("tapglass", 0, .6, .2), .5); scratch(HIT + .14, .5, .8, .5)
ends(T[1] + .1, snd("rev"), .22); add(T[1], snd("whooshslow"), .16); add(at_(1, "locked") - .1, snd("click"), .5)
add(T[2], snd("whooshslow"), .14); add(at_(2, "don't") - .1, snd("boom"), .4)
add(T[3], snd("whoosh"), .13); scratch(at_(3, "again") - .1, .4); [scratch(LOW + q, .75) for q in (0, .5, .85)]                       # GAP: low down
add(T[4], snd("whoosh"), .13); [scratch(MID + q, .8, 1.1) for q in (0, .5, .9)]; [add(MID + q, snd("click", 0, .2, .1), .35) for q in (.3, .75, 1.2)]   # GAP: at the handle
ends(TOP, snd("rise1"), .22); [scratch(TOP + q, .9, 1.25, .5) for q in (0, .45, .9)]; add(TOP, snd("subdrop", 0, 1.8, .8), .3)              # GAP: at the very top
add(T[6], snd("boom"), .45); add(T[6], snd("screech", 0, .7, .5), .2); [scratch(s, .3, 1.2) for s in np.arange(T[6] + .4, T[7] - .3, .8)]
add(T[7], snd("cloth", 0, 1.0, .3), .5); [scratch(s, .35, 1.2) for s in np.arange(T[7] + .5, STOP - .4, .7)]; beats(STOP + .3, T[8], .45, .6)     # GAP: it stops
add(T[8] + .2, snd("cloth", 0, .9, .3), .35); [add(s, snd("grab", 0, .5, .2), .22) for s in (T[8] + 1.0, T[8] + 1.9)]
add(T[9], snd("whoosh"), .13); add(at_(9, "collar"), snd("subdrop", 0, 2.0, .9), .35); beats(END_[9], T[10], .4, .5)
jingle(JING - .02, .6); add(JING, snd("boom"), .5); jingle(JING + .75, .5); add(JING, snd("power"), .22)                                       # GAP: his collar, outside
add(T[11], snd("whooshslow"), .16); ends(WAKE - .15, snd("rise1"), .28); add(WAKE, snd("slam"), .7); add(WAKE, snd("metal"), .5); add(WAKE, snd("screech", 0, 1.1, .6), .34); beats(WAKE + .5, T[12], .5, .6)   # GAP: its eyes open
add(T[12], snd("bones", 0, 1.1, .3), .5); add(T[12] + .1, snd("cloth", 0, .9, .3), .4); add(T[12] + 1.6, snd("squish", 1, .35, .1), .35)
add(SCREAM, snd("whoosh"), .2); add(SCREAM + .4, snd("tapglass", 0, .6, .2), .6); scratch(SCREAM + .55, .6, .8, .5); jingle(SCREAM + 1.1, .35)
add(T[13] - 1.5, snd("tick", 0, 4.4, .1), .2); ends(LUNGE - .4, snd("rise4"), .45)
add(LUNGE, snd("slam"), .8); add(LUNGE, snd("metal"), .55); add(LUNGE, snd("screech", 0, .8, .4), .36)
exec(open("kit/snd_tail.py").read())
