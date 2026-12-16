"""Real recorded SFX (CC0, sfxlib/) for the numpy sound scripts: load a library clip by Freesound id or kit path,
cut a piece of it, and match its level to the synthesized sound it replaces (peak for hits, RMS for beds)."""
import json, os, subprocess, numpy as np
LIB = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "sfxlib"); SR = 48000
_cat = None; _cache = {}
def path(key):
    global _cat
    if key.startswith("kit/"): return os.path.join(LIB, "kit/sounds", key[4:] + ".wav")
    _cat = _cat or json.load(open(os.path.join(LIB, "catalog.json"))); return os.path.join(LIB, _cat[key]["file"])
def load(key):
    if key not in _cache:
        p = path(key)
        if not os.path.exists(p):  # kit files may be .mp3/.ogg
            d = os.path.dirname(p); b = os.path.basename(p)[:-4]; p = os.path.join(d, next(f for f in os.listdir(d) if f.startswith(b + ".")))
        raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
        x = np.frombuffer(raw, np.float32).astype(np.float64); _cache[key] = x - x.mean()
    return _cache[key]
def cut(key, a=0.0, d=None, fi=0.005, fo=0.05):
    x = load(key); s = int(a * SR); x = x[s:] if d is None else x[s:s + int(d * SR)]
    x = x.copy(); n = len(x); i, o = min(n, int(fi * SR)), min(n, int(fo * SR))
    if i: x[:i] *= np.linspace(0, 1, i)
    if o: x[-o:] *= np.linspace(1, 0, o)
    return x
def onset(key, thr=0.5, after=0.0):
    """time of the first loud attack (envelope crosses thr of its max) after `after` seconds"""
    x = np.abs(load(key)); k = int(0.01 * SR); e = np.convolve(x, np.ones(k) / k, "same"); s = int(after * SR)
    return (s + int(np.argmax(e[s:] > thr * e[s:].max()))) / SR
def like(x, ref, how="peak"):
    """scale x to the level of the synthesized sound ref"""
    if how == "peak": return x * (np.max(np.abs(ref)) / (np.max(np.abs(x)) + 1e-12))
    r = lambda v: np.sqrt(np.mean(v ** 2)) + 1e-12
    return x * (r(ref) / r(x))
def loop(key, n, a=0.0, xf=0.3):
    """a bed of n samples from a recording, looped with crossfades"""
    src = cut(key, a, fi=0, fo=0); out = np.zeros(n); L = len(src); f = int(xf * SR); pos = 0
    while pos < n:
        seg = src.copy(); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
        m = min(L, n - pos); out[pos:pos + m] += seg[:m]; pos += L - f
    return out
