"""2D characters drawn as SVG, posed per frame, rasterised to transparent PNGs by headless Chromium."""
import math, sys, json
from playwright.sync_api import sync_playwright
W, H = 800, 1200
INK = "#2a1430"; SKIN = "#f2b48c"; SKIN2 = "#d98d6e"; HOOD = "#ffb21e"; HOOD2 = "#e07c12"; HAIR = "#4a1f3d"; HAIR2 = "#6d2f55"; PANT = "#2f5f9e"; PANT2 = "#24487a"; SHOE = "#e8476a"
def P(d, fill, sw=9, stroke=INK, extra=""): return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round" {extra}/>'
def E_(cx, cy, rx, ry, fill, sw=0, extra=""): return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{fill}" stroke="{INK}" stroke-width="{sw}" {extra}/>'
def limb(pts, w, col):
    d = "M " + " L ".join(f"{x:.1f} {y:.1f}" for x, y in pts)
    return P(d, "none", w + 18) + P(d, "none", w, col)
def face(cx, cy, o, side=False):
    eye, lx, ly, mouth, brow = o["eye"], o["lx"], o["ly"], o["mouth"], o["brow"]; s = ""
    xs = [cx + 78] if side else [cx - 92, cx + 92]
    for ex in xs:
        if eye < .12: s += P(f"M {ex-52} {cy} Q {ex} {cy+24} {ex+52} {cy}", "none", 12); continue
        ry = 70 * eye; s += E_(ex, cy, 58 if not side else 48, ry, "#fffdf6", 9)
        ir = o.get("iris", 27)
        s += E_(ex + lx * 22, cy + ly * 20, ir, min(ir * 1.12, ry - 4), "#3b7d6e", 6) + E_(ex + lx * 22, cy + ly * 20, ir * .5, min(ir * .6, ry - 8), "#140a18")
        s += E_(ex + lx * 22 - 10, cy + ly * 20 - 12, 9, 9, "#fff") + P(f"M {ex-62} {cy-ry*.55} Q {ex} {cy-ry-22} {ex+62} {cy-ry*.55}", "none", 13)
    for i, ex in enumerate(xs):
        inner = 1 if (i == 0 and not side) else -1; y = cy - 108 - 70 * (eye - 1) * .5
        s += P(f"M {ex-inner*44} {y+brow*20} Q {ex} {y-16} {ex+inner*44} {y-brow*26}", "none", 14, HAIR)
    for ex in xs: s += E_(ex, cy + 92, 40, 20, "#ff6f7d", 0, 'opacity=".45"')
    mx = cx + (88 if side else 0); my = cy + 128
    s += P(f"M {cx+(150 if side else -6)} {cy+48} q 20 22 -6 30", "none", 8)
    if mouth == "flat": s += P(f"M {mx-30} {my+4} q 30 -10 60 0", "none", 11)
    if mouth == "o": s += E_(mx, my + 10, 25, 32, "#5a1030", 9) + E_(mx, my + 28, 15, 9, "#ff6f8a")
    if mouth == "scream": s += E_(mx, my + 26, 48 if not side else 34, 64, "#4a0a24", 10) + P(f"M {mx-32} {my-18} q 32 16 64 0 l -4 14 q -28 10 -56 0 z", "#fff", 5) + E_(mx, my + 66, 26, 16, "#ff6f8a")
    if mouth == "wobble": s += P(f"M {mx-42} {my+14} q 14 -20 28 -4 t 28 0 t 28 -6", "none", 11)
    return s
def girl(o):
    view, ph, br, lift = o["view"], o.get("ph", 0), o.get("br", 0), o.get("lift", 0)
    bob = -16 * abs(math.sin(ph * 2 * math.pi)) if o.get("walk") else 0
    s = ""; hy = 830 + bob; cx = 400
    if view == "side":
        def leg(p, far):
            a = math.sin(p * 2 * math.pi) * .48 if o.get("walk") else (.06 if far else -.05); k = max(0, math.cos(p * 2 * math.pi)) * .9 if o.get("walk") else 0
            kx, ky = cx + math.sin(a) * 150, hy + math.cos(a) * 150; fx, fy = kx + math.sin(a - k) * 150, ky + math.cos(a - k) * 150
            return limb([(cx, hy), (kx, ky), (fx, fy)], 62, PANT2 if far else PANT) + P(f"M {fx-34} {fy-18} q 70 -20 104 22 q 4 24 -20 24 l -80 0 q -18 -18 -4 -46 z", SHOE)
        def arm(p, far):
            a = math.sin(p * 2 * math.pi) * .5 if o.get("walk") else .05
            if not far and o.get("torch"): a = 1.15
            sx, sy = cx + 4, 640 + bob + br; ex, ey = sx + math.sin(a) * 105, sy + math.cos(a) * 105; hx, hy_ = ex + math.sin(a + .35) * 95, ey + math.cos(a + .35) * 95
            t = P(f"M {hx-10} {hy_-24} l 96 -10 l 26 -14 l 0 66 l -26 -12 l -96 -4 z", "#d4476e") if (not far and o.get("torch")) else ""
            return limb([(sx, sy), (ex, ey), (hx, hy_)], 56, HOOD2 if far else HOOD) + t + E_(hx, hy_, 30, 30, SKIN, 8)
        s += leg(ph + .5, True) + arm(ph, True) + leg(ph, False)
        s += P(f"M {cx-84} {605+bob+br} q 80 -55 160 0 q 34 120 40 262 q -120 36 -236 0 q -6 -150 36 -262 z", HOOD) + P(f"M {cx-100} {610+bob} q -80 30 -70 110 q 50 10 90 -40 z", HOOD2) + P(f"M {cx-60} {790+bob} q 60 -22 130 0", "none", 8)
        s += arm(ph + .5, False)
    else:
        for dx in (-62, 62):
            s += limb([(cx + dx * .8, 830), (cx + dx, 975), (cx + dx * 1.05, 1105)], 66, PANT) + P(f"M {cx+dx*1.05-52} 1096 q 52 -30 104 0 q 16 46 -20 48 l -64 0 q -36 -4 -20 -48 z", SHOE)
        s += P(f"M {cx-118} {610+br} q 118 -62 236 0 q 44 130 52 268 q -170 46 -340 0 q 8 -150 52 -268 z", HOOD) + P(f"M {cx-82} {785+br} q 82 -26 164 0 l 16 66 q -98 22 -196 0 z", HOOD2)
        s += P(f"M {cx} {628+br} l 0 120", "none", 8) + limb([(cx - 34, 612 + br), (cx - 42, 700 + br)], 10, "#fff6dc") + limb([(cx + 34, 612 + br), (cx + 44, 712 + br)], 10, "#fff6dc")
        up = o.get("arms", 0)
        for d in (-1, 1):
            sx, sy = cx + d * 112, 645 + br; ex, ey = sx + d * (48 + 40 * up), sy + 115 - 90 * up; hx, hy_ = ex + d * (6 - 90 * up), ey + 105 - 190 * up
            s += limb([(sx, sy), (ex, ey), (hx, hy_)], 58, HOOD) + E_(hx, hy_, 33, 33, SKIN, 8)
    # head: hair puffs, face, fringe
    hx, hyy = cx + (14 if view == "side" else 0) + o.get("tilt", 0) * .6, 395 + bob + br * 1.6
    g = ""
    if view == "side": g += E_(hx - 170, hyy - 190 - lift, 108, 104, HAIR, 9) + E_(hx + 40, hyy - 255 - lift * 1.4, 72, 70, HAIR, 9) + E_(hx - 48, hyy - 34, 232, 232, HAIR, 9)
    else: g += E_(hx - 205, hyy - 150 - lift, 112, 108, HAIR, 9) + E_(hx + 196, hyy - 205 - lift * 1.4, 84, 82, HAIR, 9) + E_(hx, hyy - 30, 248, 236, HAIR, 9)
    g += P(f"M {hx-196} {hyy-20} q -6 -190 196 -190 q 208 0 196 190 q -10 196 -196 200 q -186 -4 -196 -200 z" if view != "side" else f"M {hx-160} {hyy-30} q 0 -180 190 -180 q 170 0 170 180 q 0 195 -170 200 q -190 -5 -190 -200 z", SKIN)
    if view == "side": g += E_(hx - 122, hyy + 44, 26, 36, SKIN, 8) + P(f"M {hx-130} {hyy+32} q 20 8 4 28", "none", 6)
    g += face(hx + (30 if view == "side" else 0), hyy + 18, o, view == "side")
    g += P(f"M {hx-214} {hyy+8} q -30 -250 214 -262 q 240 6 214 262 q -34 -96 -76 -128 q -20 52 -96 62 q 30 -30 34 -70 q -74 82 -196 66 q -58 18 -94 70 z", HAIR)
    g += P(f"M {hx-130} {hyy-176} q 80 -44 176 -32", "none", 14, HAIR2)
    g += P(f"M {hx+128} {hyy-190-lift*.5} l 62 -30 l -6 62 z M {hx+128} {hyy-190-lift*.5} l -34 -50 l -22 52 z", "#35d0c0", 7)
    s += f'<g transform="rotate({o.get("tilt",0)*.12} {hx} {hyy+180})">{g}</g>'
    return s
def thing(o):
    """the wardrobe thing: a tall ink-black shape, lamp eyes, too many teeth, long fingers"""
    reach, grin, lean = o.get("reach", 0), o.get("grin", 0), o.get("lean", 0)
    s = P(f"M 250 1190 C 210 900 190 640 {250+lean} 470 C {150+lean} 300 {230+lean} 90 {400+lean} 80 C {580+lean} 90 {650+lean} 300 {550+lean} 470 C 600 660 590 900 560 1190 z", "#0a0514", 10, "#3a1560")
    for i, (x, y) in enumerate(((330, 270), (478, 252))):
        s += E_(x + lean, y, 56, 42 * o.get("lid", 1), "#ffe04a") + E_(x + lean + o.get("lx", 0) * 16, y, 9, 34 * o.get("lid", 1), "#120008")
    if grin > 0:
        gh = 40 + 80 * grin
        s += P(f"M {282+lean} 360 Q {405+lean} {360+gh*1.7} {530+lean} 344 Q {405+lean} {360+gh*.5} {282+lean} 360 z", "#5c0626", 7, "#c01850")
        for i in range(13):
            t = i / 12; x = 288 + lean + 236 * t; yt = (1 - t) ** 2 * 360 + 2 * t * (1 - t) * (360 + gh * .5) + t * t * 344; yb = (1 - t) ** 2 * 360 + 2 * t * (1 - t) * (360 + gh * 1.7) + t * t * 344
            s += P(f"M {x-9} {yt} l 9 {min(34,(yb-yt)*.6)+4} l 9 -{min(34,(yb-yt)*.6)+4} z", "#fff3d8", 3)
            if i % 2: s += P(f"M {x-8} {yb} l 8 -{(yb-yt)*.4} l 8 {(yb-yt)*.4} z", "#fff3d8", 3)
    hx, hy = 240 - 190 * reach, 700 - 60 * reach
    s += limb([(300, 560), (170 - 60 * reach, 640), (hx, hy)], 34, "#0a0514")
    for k, a in enumerate((-1.1, -.55, 0, .5)):
        ex, ey = hx - math.cos(a) * 95, hy + math.sin(a) * 95; fx, fy = ex - math.cos(a + .7) * 80, ey + math.sin(a + .7) * 80
        s += P(f"M {hx} {hy} Q {ex} {ey-18} {ex} {ey} Q {ex-30} {ey} {fx} {fy}", "none", 24, "#3a1560") + P(f"M {hx} {hy} Q {ex} {ey-18} {ex} {ey} Q {ex-30} {ey} {fx} {fy}", "none", 13, "#0a0514")
    return s
def render(jobs):  # jobs: {path: (kind, opts)}
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell")
        pg = b.new_page(viewport={"width": W, "height": H})
        for path, (kind, o) in jobs.items():
            body = girl(o) if kind == "girl" else thing(o)
            pg.set_content(f'<body style="margin:0"><svg width="{W}" height="{H}" viewBox="0 0 {W} {H}">{body}</svg></body>')
            pg.screenshot(path=path, omit_background=True)
        b.close()
