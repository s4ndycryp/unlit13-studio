"""What If Your Mirror Showed 3 Seconds Ahead? Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "mir2", "mirror_ahead.mp4", "BRISTOL\n2:40 AM", "WHAT DO YOU DO?", "TURN AROUND", "SMASH IT"
exec(open("kit/snd_head.py").read())
d = lib("drone"); d = np.tile(d, int(N / len(d)) + 1)[:N]
ramp = np.interp(t, [0, T[1], T[4], T[9], T[11], T[15], T[17], BT], [1.0, .35, .6, 1.1, 1.5, 1.9, 2.2, 2.2])
hush = np.where((t > T[6]) & (t < T[7]), .15, 1.0)
sfx += .022 * ramp * d / (np.sqrt(np.mean(d ** 2)) + 1e-9) * hush
def scream(at, g):  # a thin, distant scream behind glass
    u = np.arange(int(1.1 * SR)) / SR; f = 900 + 500 * np.minimum(1, u * 4) + 40 * np.sin(2 * np.pi * 9 * u)
    add(at, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * 2.2) * np.minimum(1, u * 30), g)
def drip(at): add(at, thud(1500, .08, 70), .12)
def bang(at, g): add(at, thud(90, .5, 9), g); add(at, noise(.2, 6, 20), g * .4)
add(0, lib("whisper"), .3); scream(.05, .12); add(0, noise(.8, 30, 3), .5)
for s in np.arange(T[1] + .7, T[6], 1.35): drip(s)
add(T[3] + .3, lib("impact", 1), .12); add(T[4] + .3, noise(.5, 20, 7), .4); add(T[7] + .3, lib("riser"), .25)
for k in range(3): add(T[8] + 1.0 + k * .8, thud(180, .2, 18), .4)
add(T[9] + .4, lib("door"), .45); add(T[10] + .5, thud(1300, .1, 40), .5); add(T[11] + .5, lib("door"), .5)
add(T[11] + 2.0, lib("stinger"), .25); add(T[12] + 1.4, lib("stinger", 1), .3); bang(T[13] + .5, .8); bang(T[13] + 1.1, .5)
for s in np.arange(T[12], T[17], .8): add(s, thud(52, .18, 22), .45); add(s + .2, thud(48, .18, 22), .3)
add(T[15] + .2, lib("whisper"), .5); add(T[16], lib("riser"), .3)
add(T[17], lib("stinger"), .7); add(T[17], lib("impact"), .5); scream(T[17] + .1, .1)
exec(open("kit/snd_tail.py").read())
