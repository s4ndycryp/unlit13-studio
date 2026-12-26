# usage: bash scripts/stills_sheet.sh <Comp> <proj> <tag> <frames,comma> [cols=6]  -> out/<proj>/sheet_<tag>.jpg, one picture to look at
export TMPDIR=${UNLIT_S:-/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad} BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
COMP=$1 JOBS=${JOBS:-3} node scripts/bridge-stills.mjs out/$2/$3_ $4 0.33 > out/$2/stills.log 2>&1; grep -i "error" out/$2/stills.log | head -5
python3 - $2 $3 $4 ${5:-6} <<'P'
import sys, os
from PIL import Image, ImageDraw
p, t, f, c = sys.argv[1:]; f = f.split(","); c = int(c); im = [(k, Image.open(f"out/{p}/{t}_{k}.jpg").resize((300, 533))) for k in f if os.path.exists(f"out/{p}/{t}_{k}.jpg")]
W = Image.new("RGB", (c * 304, -(-len(im) // c) * 537))
for i, (k, x) in enumerate(im): ImageDraw.Draw(x).text((6, 6), f"{k} {int(k)/30:.1f}s", fill="yellow", stroke_width=2, stroke_fill="black"); W.paste(x, (i % c * 304, i // c * 537))
W.save(f"out/{p}/sheet_{t}.jpg", quality=85); print(len(im), "stills")
P
