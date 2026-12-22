#!/usr/bin/env python3
"""unlit13 video pipeline: one command per step, or `all` for everything.

  python3 scripts/unlit.py new   <x> --prev <old>            copy last video's folders as a starting point
  python3 scripts/unlit.py voice <x>                         Kokoro bm_george -> body/hook wav + word timings
  python3 scripts/unlit.py stills <x> --comp C [--frames 60,300,...]   contact sheet out/<x>/sheet.jpg
  python3 scripts/unlit.py sound <x>                         audio mix + hook
  python3 scripts/unlit.py render <x> --comp C               2K render + assemble (blocks until done)
  python3 scripts/unlit.py qa    <x>                         length 61-63 s, ~-14 LUFS, QA sheet; stops if broken
  python3 scripts/unlit.py post  <x> --date 2026-12-23 --time 18:30 [--idea 16]   Zernio TT+YT, verified
  python3 scripts/unlit.py all   <x> --comp C --date ... --time ... [--idea N]   voice..post in one go

Creative parts stay by hand (Claude): voice/body.txt + hook.txt, src/videos/<x>/ world + shots,
audio event times, hook cuts, hf.json, POSTING_<x>.txt. The script refuses to post if QA fails.
The output mp4 name is read from out/<x>/assemble.sh; the posting copy from POSTING_<x>.txt.
"""
import argparse, json, os, re, shutil, subprocess, sys, glob

ROOT = "/home/user/shorts"
VENVS = os.environ.get("UNLIT_VENVS", "/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad")
KK, TTS, HF = f"{VENVS}/kk/bin/python", f"{VENVS}/tts/bin/python", f"{VENVS}/hf/bin/python"
BROWSER = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"
os.chdir(ROOT)


def sh(cmd, **kw):
    print("+", cmd if isinstance(cmd, str) else " ".join(cmd), flush=True)
    return subprocess.run(cmd, shell=isinstance(cmd, str), check=True, text=True, **kw)


def total_frames(x):
    return json.load(open(f"{x}/voice/starts.json"))["total_frames"]


def final_name(x):
    m = re.findall(r"movefaststart (\S+\.mp4)$", open(f"out/{x}/assemble.sh").read().replace("-movflags +faststart", "movefaststart"), re.M)
    return m[-1]


def new(a):
    p, x = a.prev, a.x
    shutil.copytree(f"src/videos/{p}", f"src/videos/{x}")
    for d in ("voice", "audio", "hook", "subs"):
        os.makedirs(f"{x}/{d}", exist_ok=True)
    for f in ("voice/words.py", "audio/make_audio.py", "hook/make_hook.py", "hf.json"):
        open(f"{x}/{f}", "w").write(open(f"{p}/{f}").read().replace(f"{p}/", f"{x}/").replace(f"out/{p}", f"out/{x}"))
    os.makedirs(f"out/{x}", exist_ok=True)
    open(f"out/{x}/assemble.sh", "w").write(open(f"out/{p}/assemble.sh").read().replace(p, x))
    print(f"Copied {p} -> {x}. Now write {x}/voice/body.txt + hook.txt, rename exports in src/videos/{x}/Short.tsx,"
          f" register it in src/Root.tsx, and set the mp4 name in out/{x}/assemble.sh.")


def voice(a):
    x = a.x
    for n in ("body", "hook"):
        sh([HF, "scripts/higgs_direct.py", f"{x}/voice/{n}.txt", f"{x}/voice/{n}.raw.wav"])
        if os.path.exists(f"{x}/voice/{n}.raw.json"):
            os.replace(f"{x}/voice/{n}.raw.json", f"{x}/voice/{n}.json")
        sh(["ffmpeg", "-v", "error", "-y", "-i", f"{x}/voice/{n}.raw.wav", "-ar", "48000", "-ac", "1", "-sample_fmt", "s16", f"{x}/voice/{n}.wav"])
    shutil.copy(f"{x}/voice/body.wav", f"{x}/voice/voice.wav")
    sh([TTS, f"{x}/voice/words.py"])
    d = json.load(open(f"{x}/voice/starts.json"))["dur"]
    print(f"body {d:.2f} s (want ~55-57 s so the final lands at 61-63 s)")


def stills(a):
    x, fr = a.x, a.frames or ",".join(str(f) for f in range(60, total_frames(a.x), 120))
    for f in glob.glob(f"out/{x}/x_*.jpg"):
        os.remove(f)
    sh(f"BROWSER={BROWSER} COMP={a.comp} node scripts/bridge-stills.mjs out/{x}/x_ {fr} 0.5")
    from PIL import Image
    fs = sorted(glob.glob(f"out/{x}/x_*.jpg"), key=lambda s: int(re.findall(r"(\d+)\.jpg$", s)[0]))
    ims = [Image.open(f).resize((180, 320)) for f in fs]
    cols = 10; rows = (len(ims) + cols - 1) // cols
    S = Image.new("RGB", (180 * cols, 320 * rows))
    for i, im in enumerate(ims):
        S.paste(im, (180 * (i % cols), 320 * (i // cols)))
    S.save(f"out/{x}/sheet.jpg"); print(f"out/{x}/sheet.jpg")


def sound(a):
    sh(f"cd {a.x}/audio && python3 make_audio.py .")
    sh([TTS, f"{a.x}/hook/make_hook.py"])


def render(a):
    x = a.x
    shutil.rmtree(f"out/{x}/p", ignore_errors=True)
    with open(f"out/{x}/render.log", "w") as log:
        subprocess.run(["bash", "scripts/pieces.sh", a.comp, f"out/{x}", str(total_frames(x))], stdout=log, stderr=subprocess.STDOUT)
    if "FULL_DONE" not in open(f"out/{x}/render.log").read():
        sys.exit(f"render failed, see out/{x}/render.log")
    print("rendered", final_name(x))


def qa(a):
    x = a.x; mp4 = final_name(x)
    dur = float(subprocess.run(f"ffprobe -v error -show_entries format=duration -of csv=p=0 {mp4}", shell=True, capture_output=True, text=True).stdout)
    if 63.0 < dur < 64.0:
        sh(f"ffmpeg -v error -y -i {mp4} -t 63.0 -c:v libx264 -crf 15 -preset medium -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart _t.mp4 && mv _t.mp4 {mp4}")
        dur = 63.0
    wh = subprocess.run(f"ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 {mp4}", shell=True, capture_output=True, text=True).stdout.strip()
    e = subprocess.run(f"ffmpeg -i {mp4} -af ebur128 -f null -", shell=True, capture_output=True, text=True).stderr
    lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1])
    sh(f"ffmpeg -v error -y -i {mp4} -vf \"select='eq(n\\,0)+not(mod(n\\,120))',scale=144:256,tile=8x2\" -frames:v 1 out/{x}/qa.jpg")
    bad = [m for ok, m in [(61 <= dur <= 63.05, f"length {dur:.2f} s"), (wh == "1440,2560", f"size {wh}"), (-15.5 <= lufs <= -12.5, f"loudness {lufs} LUFS")] if not ok]
    print(f"{mp4}: {dur:.2f} s, {wh}, {lufs} LUFS, sheet out/{x}/qa.jpg")
    json.dump({"ok": not bad, "dur": dur, "lufs": lufs}, open(f"out/{x}/qa.json", "w"))
    if bad:
        sys.exit("QA FAILED (not posting): " + ", ".join(bad))


def post(a):
    x = a.x; mp4 = final_name(x)
    q = json.load(open(f"out/{x}/qa.json")) if os.path.exists(f"out/{x}/qa.json") else {}
    if not q.get("ok"):
        sys.exit("run qa first: never post a broken video")
    r = subprocess.run(["python3", "scripts/zpost.py", mp4, f"POSTING_{x}.txt", a.date, a.time], capture_output=True, text=True)
    print(r.stdout[-600:], r.stderr[-400:])
    ids = re.findall(r"(tiktok|youtube) ([0-9a-f]{24}) scheduled", r.stdout)
    if len(ids) != 2:
        sys.exit("posting failed")
    for plat, pid in ids:
        v = subprocess.run(f'curl -s https://zernio.com/api/v1/posts/{pid} -H "Authorization: Bearer x"', shell=True, capture_output=True, text=True).stdout
        d = json.loads(v); d = d.get("post", d)
        print(plat, pid, d.get("status"), d.get("scheduledFor"), len(d.get("mediaItems", [])), "media")
        if d.get("status") != "scheduled" or not d.get("mediaItems"):
            sys.exit(f"{plat} post did not verify")
    if a.idea:
        L = open("IDEAS.txt").read().split("\n")
        L[a.idea - 1] += f" | DONE {a.date} {a.time} TT {ids[0][1]} YT {ids[1][1]}"
        open("IDEAS.txt", "w").write("\n".join(L))
    for d in (f"out/{x}/p", f"out/{x}/r"):
        shutil.rmtree(d, ignore_errors=True)


def all_(a):
    for f in (voice, sound, render, qa, post):
        f(a)


ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument("step", choices=["new", "voice", "stills", "sound", "render", "qa", "post", "all"])
ap.add_argument("x", help="video folder name, e.g. moon2")
ap.add_argument("--prev"); ap.add_argument("--comp"); ap.add_argument("--frames")
ap.add_argument("--date"); ap.add_argument("--time"); ap.add_argument("--idea", type=int)
a = ap.parse_args()
{"new": new, "voice": voice, "stills": stills, "sound": sound, "render": render, "qa": qa, "post": post, "all": all_}[a.step](a)
