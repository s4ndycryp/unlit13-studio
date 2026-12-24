"""The Night Bus That Knows Your Stop. Run from the repo root."""
NAME, OUT, STAMP, Q, A, B = "bus1", "night_bus.mp4", "N12 NIGHT BUS\n3:17 AM", "WHAT DO YOU DO?", "JUMP OFF", "STAY ON"
exec(open("kit/snd_head.py").read())
d = lib("drone"); d = np.tile(d, int(N / len(d)) + 1)[:N]
engine = np.convolve(rng.standard_normal(N), np.ones(400) / 400, "same"); engine = engine / engine.std() * (1 + .25 * np.sin(2 * np.pi * 11 * t))
ramp = np.interp(t, [0, T[1], T[3], T[8], T[12], T[16], BT], [1.0, .35, .6, 1.1, 1.5, 2.1, 2.2])
hush = np.where((t > T[5] + 1.4) & (t < T[6]), .15, 1.0)  # the bell stops: nothing
moving = np.where(((t > T[6]) & (t < T[8])) | ((t > T[14]) & (t < T[14] + 2)), .25, 1.0)
sfx += (.02 * ramp * d / (np.sqrt(np.mean(d ** 2)) + 1e-9) + .02 * engine * moving) * hush
def ding(at, g):  # stop button: a dull click and buzz (user rule: no bells)
    u = np.arange(int(.35 * SR)) / SR; add(at, np.tanh(3 * np.sin(2 * np.pi * 155 * u)) * np.minimum(1, u * 300) * np.minimum(1, (.35 - u) * 30), g * .6); add(at, noise(.04, 2, 80), g)
def hiss(at): add(at, noise(1.1, 4, 3), .22); add(at + .5, thud(70, .4, 9), .4)   # doors
add(0, lib("whisper"), .3); add(.05, noise(.8, 30, 3), .6); ding(.8, .22)
ding(T[3] + 1.4, .14); [ding(T[4] + s, .18 + .06 * k) for k, s in enumerate((0, .6, 1.2))]
hiss(T[6] + .2); hiss(T[14] + .1)
for k in range(9): add(T[7] + .5 + k * .3, noise(.14, 8, 40), .35 + .04 * k); add(T[7] + .5 + k * .3, thud(160, .1, 45), .15)
add(T[8], noise(2.6, 70, .9), .8); add(T[8] + .4, lib("impact", 1), .15); add(T[9] + .3, lib("stinger"), .3); add(T[9] + 1.6, lib("whisper"), .3)
for s in (T[10] + 1.1, T[10] + 1.4, T[10] + 1.7): add(s, thud(220, .16, 30), .6)
add(T[11] + 1.6, thud(880, .3, 9), .25); add(T[12] + 1.6, lib("stinger", 1), .3)
for s in np.arange(T[12], T[16], .8): add(s, thud(52, .18, 22), .45); add(s + .2, thud(48, .18, 22), .3)
add(T[13] + .4, lib("whisper"), .5); add(T[15], lib("riser"), .3)
add(T[16], lib("stinger"), .7); add(T[16], lib("impact"), .5); ding(T[16] + 1.3, .3)
exec(open("kit/snd_tail.py").read())
