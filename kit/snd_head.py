"""Shared sound helpers + final assembly. A video's make.py sets NAME, OUT, STAMP, Q, A, B, execs head, adds sounds, execs tail."""
import json, subprocess as sp, glob, wave, numpy as np, os
BROWSER_BIN = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"
os.environ.update(HYPERFRAMES_BROWSER_PATH=BROWSER_BIN, PRODUCER_HEADLESS_SHELL_PATH=BROWSER_BIN)
P, O, V, SR = NAME, f"out/{NAME}", f"{NAME}/voice", 48000; rng = np.random.default_rng(5)
def run(*a): sp.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def rd(p): return np.frombuffer(sp.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
L = json.load(open(f"{V}/body.json")); T = [l["start"] for l in L]; BT = round((L[-1]["end"] + 0.9) * 30) / 30; N = int(BT * SR); t = np.arange(N) / SR
def lib(cat, k=0): x = rd(sorted(glob.glob(f"sfxlib/{cat}/*.flac"))[k]); return x / (np.abs(x).max() + 1e-9)
sfx = np.zeros(N)
def add(at, x, g):
    i = int(at * SR)
    if 0 <= i < N: sfx[i:i + len(x)] += g * x[:N - i]
def noise(d, w, k): u = np.arange(int(d * SR)) / SR; return np.convolve(rng.standard_normal(len(u)), np.ones(w) / w, "same") * np.exp(-u * k) * np.minimum(1, u * 80)
def thud(f, d, k): u = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * (f - f * .4 * u / d) * u) * np.exp(-u * k) * np.minimum(1, u * 300)
