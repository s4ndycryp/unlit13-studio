"""How loud the opening is. Usage: python3 scripts/hookloud.py <mp4>...  Prints dB RMS per half second for 0-4 s, the whole-video level, and OK/WEAK against the HOOK LOUDNESS rule in AUTOPOST.md."""
import sys, subprocess as sp, numpy as np
SR = 24000; db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-6)
for f in sys.argv[1:]:
    x = np.frombuffer(sp.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, "float32")
    w = [db(x[int(i * SR / 2):int((i + 1) * SR / 2)]) for i in range(8)]; a = db(x); q = SR // 20
    hit = [db(x[i:i + q]) for i in range(0, 3 * SR, q)]; k = int(np.argmax(hit)); body = np.percentile([db(x[i:i + q]) for i in range(3 * SR, len(x) - q, q)], 99)
    ok = w[0] >= a + 2 and max(hit) >= body - .5
    print(f"{f:28s} all {a:5.1f} | 0-4 s: {' '.join(f'{v:5.1f}' for v in w)} | loudest hit {max(hit):5.1f} at {k / 20:.2f} s, body's loudest {body:5.1f} | {'OK' if ok else 'WEAK'}")
