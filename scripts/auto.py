"""One command for every step that needs no thinking (user, 26 Dec: python scripts do the work, few tokens, high quality). Prints a short report only.
  python3 scripts/auto.py voice  <proj> [seeds, default 1,2] [long]    (30 s video; long = 61-63 s) narrator takes + best-take pick + word timings
  python3 scripts/auto.py finish <proj> <Comp> <final.mp4> [--redo 11-19,42-47]   render (only the seconds in --redo if given), sound, captions, all checks, one picture to look at
  python3 scripts/auto.py cover  <proj> <second> "TOP|RED" <final.mp4> [brightness] [px up]   thumbnail; once per final
  python3 scripts/auto.py status                                        what is scheduled, failed or empty, today and tomorrow
Run voice/finish with run_in_background and do nothing until they end."""
import sys, os, re, json, glob, subprocess as sp, datetime as dt, urllib.request, zoneinfo
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
S = os.environ.get("UNLIT_S", "/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad"); TTS, CB = f"{S}/tts/bin/python", f"{S}/cb/bin/python"
def run(name, *a):
    log = f"out/{name}.log"; os.makedirs("out", exist_ok=True)
    with open(log, "w") as f: r = sp.run([str(x) for x in a], stdout=f, stderr=sp.STDOUT)
    if r.returncode: print(f"FAILED {name}: " + " | ".join(open(log).read().strip().splitlines()[-4:])[-700:]); sys.exit(1)
    return open(log).read()
def probe(f):
    d = json.loads(sp.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", f], capture_output=True, text=True).stdout)
    v = next(s for s in d["streams"] if s["codec_type"] == "video"); return v["width"], v["height"], float(d["format"]["duration"]), any(s["codec_type"] == "audio" for s in d["streams"])
def voice(p, *o):
    seeds = next((x for x in o if x not in ("short", "long")), "1,2"); end = [] if "long" in o else ["28.5"]  # 30 s is the normal length (user, 27 Dec)
    n = len([l for l in open(f"{p}/voice/lines.txt") if l.strip()]); run(p + "_takes", CB, "scripts/chatter_direct.py", *[f"{p}:{s}" for s in seeds.split(",")])
    os.makedirs(f"src/videos/{p}", exist_ok=True)
    print("\n".join(run(p + "_fit", TTS, *(["scripts/voice_new.py", p, *end])).strip().splitlines()[-n - 3:])[-1500:])
def finish(p, comp, mp4, *o):
    lines = json.load(open(f"src/videos/{p}/lines.json")); src = max(glob.glob(f"src/videos/{p}/*") + glob.glob(f"public/{p}/*"), key=os.path.getmtime)
    m = re.search(r'_FRAMES\s*=\s*(\d+)', "".join(open(f).read() for f in glob.glob(f"src/videos/{p}/*.tsx"))); N = int(m[1]) if m else round(max(l["end"] for l in lines) * 30 + 27)
    ch = glob.glob(f"out/{p}/c[0-9]*.mp4")
    if "--redo" in o:
        for r in o[o.index("--redo") + 1].split(","):
            a, b = [int(float(x) * 30) for x in r.split("-")]
            for c in ch:
                k = int(re.search(r"c(\d+)\.mp4", c)[1])
                if k < b and k + 150 > a and os.path.exists(c): os.remove(c)
    elif ch and os.path.getmtime(src) > min(map(os.path.getmtime, ch)):   # something changed and nobody said where: all of it
        for c in ch: os.remove(c)
    if len(glob.glob(f"out/{p}/c[0-9]*.mp4")) * 150 < N or not os.path.exists(f"out/{p}/render.mp4"): run(p + "_render", "bash", "kit/render.sh", p, comp, N, 4)
    run(p + "_make", TTS, f"{p}/make.py"); w, h, d, au = probe(mp4); bad = []
    if (w, h) != (1440, 2560): bad.append(f"size {w}x{h}")
    if not (61 <= d <= 63.1 or 28 <= d <= 32): bad.append(f"length {d:.1f}")
    if not au: bad.append("no sound")
    e = sp.run(["ffmpeg", "-hide_banner", "-i", mp4, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr.split("Summary")[-1]
    lufs, pk = float(re.search(r"I:\s+(-?[\d.]+)", e)[1]), float(re.search(r"Peak:\s+(-?[\d.]+)", e)[1])
    if not -16.5 <= lufs <= -12.5: bad.append(f"loudness {lufs}")
    if pk > -.2: bad.append(f"peak {pk}")
    s = os.path.getsize(mp4) / 1048576
    if s > 100: bad.append(f"{s:.0f} MB, over Buffer's 100")
    print(f"{mp4}: {d:.1f} s, {s:.0f} MB, {lufs} LUFS, peak {pk}. " + ("PROBLEMS: " + ", ".join(bad) if bad else "All checks passed."))
    print(run(p + "_hookloud", "python3", "scripts/hookloud.py", mp4).strip())
    if lines[0]["end"] > 2.8: print(f"SLOW HOOK: the first line ends at {lines[0]['end']:.1f} s; the slam must land by 2.9 s (AUTOPOST.md, HOOK 2)")
    print(run(p + "_swipe", "python3", "scripts/swipe.py", mp4).strip()); print(f"LOOK ONCE at out/swipe_{os.path.basename(mp4)[:-4]}.jpg, then fix with --redo, or run cover.")
def cover(*a): print(run("cover", "python3", "scripts/thumb.py", *a).strip()[-300:]); print("LOOK ONCE at " + a[3][:-4] + "_cover.jpg")
def status():
    L = zoneinfo.ZoneInfo("Europe/London"); now = dt.datetime.now(L); Q = []
    for st in ("scheduled", "published", "failed"): Q += json.load(urllib.request.urlopen(f"https://zernio.com/api/v1/posts?status={st}&limit=50"))["posts"]
    T = {}
    for q in Q:
        if q.get("scheduledFor"):
            w = dt.datetime.fromisoformat(q["scheduledFor"].replace("Z", "+00:00")).astimezone(L)
            for x in q["platforms"]: T.setdefault((w.date(), x["platform"], w.strftime("%H:%M")), []).append((x.get("status") or q["status"], q["_id"], (q.get("title") or q["content"])[:44]))
    for day in (now.date(), now.date() + dt.timedelta(1)):
        print(day)
        for ch, pl, hs in (("unlit13 TikTok ", "tiktok", ("10:00", "14:00", "18:30")), ("unlit13 YouTube", "youtube", ("10:00", "14:00", "18:30")), ("HideOrScream YT", "youtube", ("16:00", "20:30"))):
            for h in hs:
                r = T.get((day, pl, h)); print(f"  {ch} {h}  " + ("; ".join(" ".join(x) for x in r) if r else "EMPTY"))
    good = {("tiktok", h) for h in ("10:00", "14:00", "18:30")} | {("youtube", h) for h in ("10:00", "14:00", "18:30", "12:00", "16:00", "20:30")}
    for (d, pl, h), r in sorted(T.items(), key=str):
        if d >= now.date() and (pl, h) not in good: print(f"  WRONG TIME {d} {pl} {h}  " + "; ".join(" ".join(x) for x in r))
    print("  @hideorscream TikTok goes through Buffer at 14:00 and 18:30 (27 Dec): check it with Buffer list_posts and scripts/ttlive.py.")
if __name__ == "__main__":
    c = sys.argv[1:] or [""]
    if c[0] not in ("voice", "finish", "cover", "status"): sys.exit(__doc__)
    globals()[c[0]](*c[1:])
