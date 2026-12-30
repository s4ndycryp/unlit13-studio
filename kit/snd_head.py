"""Shared sound helpers + final assembly. A video's make.py sets NAME, OUT, STAMP, Q, A, B, execs head, adds sounds, execs tail."""
import json, subprocess as sp, glob, wave, numpy as np, os
BROWSER_BIN = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"
os.environ.update(HYPERFRAMES_BROWSER_PATH=BROWSER_BIN, PRODUCER_HEADLESS_SHELL_PATH=BROWSER_BIN)
P, O, V, SR = NAME, f"out/{NAME}", f"{NAME}/voice", 48000; rng = np.random.default_rng(5)
def run(*a): sp.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def rd(p): return np.frombuffer(sp.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
L = json.load(open(f"{V}/body.json")); T = [l["start"] for l in L]; END_ = [l["end"] for l in L]; at_ = lambda i, k: next((a for w, a in L[i].get("w", []) if w == k), T[i]); BT = round((L[-1]["end"] + 0.9) * 30) / 30; N = int(BT * SR); t = np.arange(N) / SR
def lib(cat, k=0): raise SystemExit("lib() is banned (24 Dec): it picked sounds blind and put a growling voice under every story. Use snd('name') from SND below; check new ones with research/listen.py")
sfx = np.zeros(N)
def add(at, x, g):
    i = int(at * SR)
    if 0 <= i < N: sfx[i:i + len(x)] += g * x[:N - i]
# every sound here was listened to one by one (24 Dec). Recipe from Creepy Dilemmas: research/creepy_sound/RECIPE.md
_K, _H = "sfxlib/kit/sounds/", "sfxlib/horror/"
SND = dict(washer=_H+"washer.flac", spray=_H+"spray.flac", bush=_H+"leaves_bush.flac", pom=_H+"leaves_pom.flac", wind=_H+"wind2.flac", snowstep=_H+"snowstep.flac", icecrack=_H+"icecrack.flac", icehit=_H+"icehit.flac", drip=_H+"drip.flac", drop1=_H+"drop1.flac", bubbles=_H+"bubbles.flac", splash=_H+"splash.flac", tapglass=_H+"tapglass.flac", squish=_H+"squish.flac", bones=_H+"bones.flac",
  knock=_H+"knock.flac",   # real slow knocks on a wooden house door: three single hits, at 0, 0.7 and 1.4 s
  zip=_H+"zip.flac",   # two slow zip pulls: 0-2.2 s and 2.3-5.4 s
  snore=_H+"snore.flac",   # made by us: three snores with the breath out between them
  jingle=_H+"jingle.flac",   # real keys: works as a collar tag
  scratchwood=_H+"scratchwood.flac",   # real fingernails on hard wood
  metal=_K+"cinematic-hits/cinematic-metal-massive.wav", slam=_K+"cinematic-hits/cinematic-slam-massive.wav", boom=_K+"booms-and-bass/boom-hit-strong.wav", subdrop=_K+"booms-and-bass/bass-sub-drop-long.wav",
  screech=_H+"horror_hit.flac", rise1=_K+"risers-and-fallers/riser-1s-strong.wav", rise2=_K+"risers-and-fallers/riser-2s-strong.wav", rise4=_K+"risers-and-fallers/riser-4s-soft.wav", rev=_K+"reverse-whooshes/reverse-whoosh-medium-strong.wav",
  whoosh=_K+"whooshes/whoosh-fast-medium.wav", whooshslow=_K+"whooshes/whoosh-slow-soft.wav", click=_K+"mechanical/mechanical-switch-heavy.wav", power=_H+"power_fail.flac", fluoro=_H+"fluoro.flac",
  air=_H+"bus_air.flac", brake=_H+"bus_leaves.flac", tram=_H+"tram.flac", rain=_H+"rain_window.flac", dread=("sfxlib/drone/435147.flac"), chime="sfxlib/drone/16594.flac", creak="sfxlib/creak/487045.flac", heart="sfxlib/heartbeat/488827.flac",
  wetsteps=_H+"squelch_steps.flac", breath=_H+"hard_breath.flac", cloth=_H+"cloth4.flac", grab=_K+"foley/foley-fabric-slide.wav", glass=_H+"glass_break.flac", hitglass=_K+"foley/foley-glass-touch.wav", thump=_K+"impacts/impact-heavy-hard.wav", soft=_K+"impacts/impact-deep-soft.wav", deep=_K+"impacts/impact-deep-hard.wav", tick=_K+"time/time-clock.wav")
def snd(name, a=0, d=None, fade=.05):
    x = rd(SND[name]).copy(); x = x[int(a * SR):][: int(d * SR) if d else None]; k = max(1, min(len(x), int(fade * SR))); x[-k:] *= np.linspace(1, 0, k); x[:96] *= np.linspace(0, 1, 96); return x / (np.abs(x).max() + 1e-9)
def ends(at, x, g): add(at - len(x) / SR, x, g)  # a riser that finishes exactly on the hit
def bed(name, rms, a=0):  # seamless loop of a place sound at a fixed level
    x = snd(name, a, None, 1.0); k = SR; y = np.zeros(N + len(x)); i = 0; x[:k] *= np.linspace(0, 1, k)
    while i < N: y[i:i + len(x)] += x; i += len(x) - k
    return rms * y[:N] / (np.sqrt(np.mean(y[:N] ** 2)) + 1e-9)
def curve(*p): return np.interp(t, [q[0] for q in p], [q[1] for q in p])
under = np.zeros(N)  # beds: ducked hard under the voice; hits (sfx) are ducked only a little
def noise(d, w, k): u = np.arange(int(d * SR)) / SR; return np.convolve(rng.standard_normal(len(u)), np.ones(w) / w, "same") * np.exp(-u * k) * np.minimum(1, u * 80)
def thud(f, d, k): u = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * (f - f * .4 * u / d) * u) * np.exp(-u * k) * np.minimum(1, u * 300)
def hook(hit, rise=1.0):   # rise < 1 = a quieter string under the question, when the last word is hard to hear
    """Opening sound modelled on Creepy Dilemmas (research/creepy_hooks), made from our own library: bass hit under the first word, a metal string rising under the question, then the voice stops and a glitch + slam + bass drop lands on the cut."""
    global HOOK_HIT; HOOK_HIT = hit   # snd_tail lifts everything up to here (user, 26 Dec: louder start)
    add(0, thud(58, 1.0, 3.2), .9); add(0, snd("boom"), .8); add(0, snd("slam", 0, .9, .5), .8); add(0, snd("metal"), .5); add(0, snd("screech", 0, .45, .3), .4)
    r = snd("screech", 0, 1.5, .7)[::-1]; ends(hit, r * np.linspace(0, 1, len(r)) ** 1.6, .5 * rise); ends(hit, snd("rise2"), .4 * rise)
    g = snd("metal", 0, .42, .05); m = np.arange(len(g)) / SR; g = np.round(g * 7) / 7 * (np.sin(2 * np.pi * 23 * m) > -.2); g += .5 * np.sign(np.sin(2 * np.pi * (900 - 1500 * m) * m)) * (np.sin(2 * np.pi * 31 * m) > .5) * np.exp(-m * 9)   # digital stutter
    add(hit, g / np.abs(g).max(), .55); add(hit, snd("slam"), .85); add(hit, snd("subdrop", 0, 1.6, .9), .6); add(hit + .02, snd("screech", 0, .6, .3), .34)
