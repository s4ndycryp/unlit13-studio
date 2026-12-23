"""Timeline: which drawing each character shows on each frame. Drawings change on twos (12 per second)."""
import math, json, os
from chars import render
N = 204; os.makedirs("c", exist_ok=True)
def ease(x): x = max(0, min(1, x)); return x * x * (3 - 2 * x)
def girl(f):
    o = dict(view="front", eye=1.0, lx=0, ly=0, mouth="flat", brow=.6, br=round(5 * math.sin(f / 24 * 4.2)), lift=0, tilt=0, arms=0, iris=27)
    if f % 58 in (30, 31): o["eye"] = .05
    if f < 36:    # close-up: eyes slide to the sound behind her
        o.update(eye=1.12 if f % 58 not in (30, 31) else .05, lx=0 if f < 14 else (-1 if f < 24 else 1), mouth="flat" if f < 24 else "o", iris=22)
    elif f < 96:  # sees the door move
        o.update(view="side", mouth="flat" if f < 70 else "o", brow=.8, torch=True, tilt=0 if f < 70 else -14)
    elif f < 132: # walks up to it
        o.update(view="side", walk=True, ph=round(((f - 96) / 22) % 1, 3), torch=True, mouth="wobble", br=0)
    elif f < 162: o.update(view="side", torch=True, eye=1.15, mouth="o", iris=18)
    else:         # the reaction
        k = ease((f - 166) / 6)
        o.update(eye=1.18, mouth="scream" if f >= 168 else "o", brow=1, lift=round(70 * k), arms=round(k, 2), iris=13, br=0, tilt=round(8 * math.sin(f * 1.7)) if 168 <= f < 186 else 0)
    return o
def thing(f):
    if f < 36:   return dict(reach=round(ease(f / 30) * .7, 2), grin=0, lid=0.0)
    if f < 96:   return dict(reach=0, grin=0, lid=round(ease((f - 66) / 8), 2), lx=1)
    if f < 132:  return dict(reach=round(.3 * ease((f - 110) / 20), 2), grin=0, lid=1, lx=1)
    if f < 162:  return dict(reach=round(ease((f - 134) / 18), 2), grin=round(ease((f - 142) / 14), 2), lid=1, lean=round(-30 * ease((f - 134) / 24)))
    return dict(reach=1, grin=1, lid=1, lx=0, lean=0)
if __name__ == "__main__":
    jobs, names = {}, {"g": [], "t": []}
    for f in range(N):
        for key, fn, kind in (("g", girl, "girl"), ("t", thing, "thing")):
            o = fn(f - f % 2); n = f"c/{key}{abs(hash(json.dumps(o, sort_keys=True))) % 10**12}.png"; jobs[n] = (kind, o); names[key].append(n)
    render(jobs); json.dump(names, open("frames.json", "w")); print(len(jobs), "drawings")
