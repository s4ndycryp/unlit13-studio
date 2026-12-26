"""Louder opening on a FINISHED video (new videos get it from kit/snd_head + snd_tail). Usage: python3 scripts/hookboost.py <proj> <in.mp4> <out.mp4>   Picture untouched; the hit time comes from the project's body.json."""
import sys, json
proj, src, dst = sys.argv[1:4]; NAME = proj; code = open("kit/snd_head.py").read()
exec(code); hit = END_[0] + .1; x = rd(src); N = len(x); t = np.arange(N) / SR; sfx = np.zeros(N)
hook(hit); sfx[int((hit + 2.0) * SR):] = 0; g = 1 + .45 * (t < .7) + .45 * ((t > hit - .05) & (t < hit + .8)) + .2 * ((t >= .7) & (t <= hit - .05)); g = np.convolve(np.pad(g, 480, "edge"), np.ones(961) / 961, "valid")[:N]
head = (t < .45) | (t > hit - .02); y = x * g + .4 * sfx * np.where(head, 1, .35)
w = f"out/{proj}_hk.f32"; y.astype(np.float32).tofile(w)
run("-i", src, "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", w, "-map", "0:v:0", "-map", "1:a", "-c:v", "copy", "-af", "alimiter=limit=0.8:level=false,aresample=48000", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", dst); os.remove(w); print(dst, "hit at", round(hit, 2))
