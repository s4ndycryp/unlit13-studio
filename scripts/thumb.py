"""Thumbnail for a finished video, same picture for both sites.
Usage: python3 scripts/thumb.py <proj> <second> "TOP LINE|RED LINE" <final.mp4> [brightness 1.0] [pixels to move the picture up] [--jpg]
<proj> can also be a finished mp4 or its url: then the dark base starts higher, to hide its captions.
Takes a clean frame (no captions) from out/<proj>/render.mp4, writes <final>_cover.jpg (YouTube thumbnail) and puts the same picture on the video's last 0.1 s,
so TikTok can use it as its cover without delaying the opening. zpost.py picks both up; Buffer: thumbnailOffset = the number printed here."""
import sys, os, subprocess as sp
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
proj, sec, text, mp4 = sys.argv[1:5]; br = float(sys.argv[5]) if len(sys.argv) > 5 and sys.argv[5][0] != "-" else 1.0
W, H = 1440, 2560; jpg = mp4[:-4] + "_cover.jpg"; fin = proj.endswith(".mp4"); src = proj if fin else f"out/{proj}/render.mp4"; raw = jpg[:-4] + "_raw.png"
up = int(sys.argv[6]) if len(sys.argv) > 6 and sys.argv[6][0] != "-" else 0; a, b = (1330, 200) if fin else (1350, 550)
sp.run(["ffmpeg", "-v", "error", "-y", "-ss", sec, "-i", src, "-frames:v", "1", "-vf", f"scale={W}:{H}:flags=lanczos,unsharp=5:5:0.5", raw], check=True)
im = ImageEnhance.Color(ImageEnhance.Contrast(ImageEnhance.Brightness(Image.open(raw).convert("RGB")).enhance(br)).enhance(1.1)).enhance(1.15)
if up: im.paste(im.crop((0, up, W, H)), (0, 0))
g = Image.new("L", (1, H)); [g.putpixel((0, y), int((255 if fin or up else 225) * min(1, max(0, (y - a) / b)))) for y in range(H)]; im.paste((6, 4, 10), (0, 0), g.resize((W, H)))   # dark base under the words
lines = text.upper().split("|"); assert len(lines) <= 3 and all(len(l) <= 14 for l in lines), "max 3 lines of 14 letters: it is read at 2 cm wide"
def font(t):
    s = 300
    while True:
        f = ImageFont.truetype("kit/fonts/Montserrat-900.ttf", s)
        if f.getlength(t) <= 1240: return f
        s -= 6
F = [font(l) for l in lines]; h = [int(f.size * .98) for f in F]; y = 2110 - sum(h)      # words end at 82 %, above TikTok's view count and inside the 3:4 profile crop
glow = Image.new("RGBA", (W, H)); d0 = ImageDraw.Draw(glow); d = ImageDraw.Draw(im); spots = []
for l, f, k in zip(lines, F, h): spots.append((l, f, y)); y += k
l, f, y = spots[-1]; d0.text((W / 2, y), l, font=f, fill=(255, 20, 30, 210), anchor="ma"); im.paste(glow, (0, 0), glow.filter(ImageFilter.GaussianBlur(45)))
for i, (l, f, y) in enumerate(spots): d.text((W / 2, y), l, font=f, fill=(255, 45, 45) if i == len(spots) - 1 else (255, 255, 255), stroke_width=16, stroke_fill=(8, 5, 12), anchor="ma")
im.save(jpg, quality=92); os.remove(raw)
if "--jpg" in sys.argv: sys.exit(print(jpg))      # picture only, for a video that is already live
dur = float(sp.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=duration", "-of", "csv=p=0", mp4], capture_output=True, text=True).stdout)
tmp = mp4[:-4] + "_t.mp4"
sp.run(["ffmpeg", "-v", "error", "-y", "-i", mp4, "-i", jpg, "-filter_complex", f"[1:v]scale={W}:{H}[c];[0:v][c]overlay=0:0:enable='gte(t,{dur - .11:.3f})',format=yuv420p[v]", "-map", "[v]", "-map", "0:a", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-c:a", "copy", "-movflags", "+faststart", tmp], check=True); os.replace(tmp, mp4)
print(jpg, "cover at", int((dur - .06) * 1000), "ms")
