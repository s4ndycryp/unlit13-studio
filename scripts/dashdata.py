"""Build dash/dash.json for the unlit13 progress dashboard from Zernio + the repo. Run: python3 scripts/dashdata.py"""
import csv, json, re, datetime as dt, urllib.request, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = R + "/dash"
API = "https://zernio.com/api/v1/"
def get(p): return json.load(urllib.request.urlopen(API + p, timeout=60))
now = dt.datetime.now(dt.timezone.utc); today = dt.date.today()
TITLES = {"mom": "Don't Open the Door", "3am": "The 3AM Call", "stair": "The Stairs That Weren't There Yesterday", "bedroom": "Every Room Is Your Bedroom"}
def title_of(p):
    t = (p.get("title") or p.get("content") or "").split("\n")[0]
    return re.sub(r"\s*#\S+", "", t).strip()[:70]
# ---------- posts ----------
A = get("analytics?limit=100"); posts = []
for p in A["posts"]:
    a = p.get("analytics") or {}
    for x in p["platforms"]:
        posts.append({"date": p["publishedAt"][:10], "platform": x["platform"].capitalize().replace("Youtube", "YouTube").replace("Tiktok", "TikTok"),
            "title": title_of(p), "status": "posted", "views": a.get("views") or 0, "likes": a.get("likes") or 0,
            "completion_pct": round(100 * (a.get("completionRate") or 0), 1), "length_s": round(a.get("videoDurationSeconds") or 0), "post_id": p["_id"] + "-" + x["platform"]})
S = get("posts?status=scheduled&limit=100")["posts"]
for p in S:
    for x in p["platforms"]:
        posts.append({"date": p["scheduledFor"][:10], "platform": x["platform"].capitalize().replace("Youtube", "YouTube").replace("Tiktok", "TikTok"),
            "title": title_of(p), "status": "scheduled", "views": None, "likes": None, "completion_pct": None, "length_s": None, "post_id": p["_id"] + "-" + x["platform"]})
# @hideorscream's TikTok is not in Zernio: its rows live in dash/hideorscream.csv (numbers from Buffer list_posts includeMetrics, or from the user). Own platform name, so they never count towards @unlit13's meters.
if os.path.exists(D + "/hideorscream.csv"):
    for h in csv.DictReader(open(D + "/hideorscream.csv")):
        posts.append({"date": h["date"], "platform": "TikTok Hide or Scream", "title": h["title"], "status": "posted", "views": int(h["views"]), "likes": int(h["likes"]), "completion_pct": None, "length_s": 62, "post_id": h["post_id"] + "-tiktok-hos"})
posts.sort(key=lambda r: (r["date"], r["platform"]), reverse=True)
# ---------- plan: ramp slots, filled by scheduled days then the idea queue ----------
sched = sorted({p["scheduledFor"][:10] for p in S})
ideas_txt = open(R + "/IDEAS.txt").read(); QL = [l for l in ideas_txt.split("## DONE")[0].splitlines() if l and not l.startswith("#")]
queue = [l.split(" | ")[0] for l in QL]
HOOK = {l.split(" | ")[0]: (re.search(r'HOOK: "([^"]+)"', l) or [None, ""])[1] for l in QL}
AB = {l.split(" | ")[0]: (re.search(r"A/B: (.+)$", l) or [None, ""])[1] for l in QL}
done = {}
for l in ideas_txt.split("## DONE")[1].splitlines():
    m = re.match(r"(\d{4}-\d\d-\d\d) \| ([^|]+)", l)
    if m: done[m[1]] = m[2].strip()
def week(d): return 1 if d <= dt.date(2026, 12, 20) else 2 if d <= dt.date(2026, 12, 27) else 3
SL = {1: ["18:30"], 2: ["12:30", "18:30"], 3: ["08:30", "13:30", "19:00"]}
plan = []; qi = 0; d = today
while d < today + dt.timedelta(14):
    for s in SL[week(d)]:
        k = d.isoformat()
        if k in sched and s == "18:30": plan.append({"date": k, "week": week(d), "slot_uk": s, "title": done.get(k, ""), "state": "scheduled"})
        elif qi < len(queue): plan.append({"date": k, "week": week(d), "slot_uk": s, "title": queue[qi], "state": "to make", "hook": HOOK.get(queue[qi], ""), "ab": AB.get(queue[qi], "")}); qi += 1
        else: plan.append({"date": k, "week": week(d), "slot_uk": s, "title": "", "state": "needs an idea"})
    d += dt.timedelta(1)
# ---------- followers, history, windows ----------
F = {a["platform"]: a["currentFollowers"] for a in get("accounts/follower-stats")["accounts"]}
hist_p = D + "/history.csv"; hist = list(csv.DictReader(open(hist_p))) if os.path.exists(hist_p) else []
hist = [h for h in hist if h["date"] != today.isoformat()]
for plat, key in (("TikTok", "tiktok"), ("YouTube", "youtube")):
    hist.append({"date": today.isoformat(), "platform": plat, "followers": F.get(key, 0), "views_total": sum(p["views"] or 0 for p in posts if p["platform"] == plat)})
with open(hist_p, "w") as f: w = csv.DictWriter(f, fieldnames=["date", "platform", "followers", "views_total"]); w.writeheader(); w.writerows(hist)
def views(plat, days): c = (today - dt.timedelta(days)).isoformat(); return sum(p["views"] or 0 for p in posts if p["platform"] == plat and p["status"] == "posted" and p["date"] > c)
def uploads(plat, days): c = (today - dt.timedelta(days)).isoformat(); return sum(1 for p in posts if p["platform"] == plat and p["status"] == "posted" and p["date"] > c)
meters = [
 {"id": "tt-f", "program": "TikTok Creator Rewards", "metric": "Followers", "current": F.get("tiktok", 0), "target": 10000, "window": "now"},
 {"id": "tt-v", "program": "TikTok Creator Rewards", "metric": "Views, last 30 days", "current": views("TikTok", 30), "target": 100000, "window": "30 days"},
 {"id": "yt-s", "program": "YouTube Partner Program", "metric": "Subscribers", "current": F.get("youtube", 0), "target": 1000, "window": "now"},
 {"id": "yt-v", "program": "YouTube Partner Program", "metric": "Shorts views, last 90 days", "current": views("YouTube", 90), "target": 10000000, "window": "90 days"},
 {"id": "yte-s", "program": "YouTube early tier (fan funding)", "metric": "Subscribers", "current": F.get("youtube", 0), "target": 500, "window": "now"},
 {"id": "yte-v", "program": "YouTube early tier (fan funding)", "metric": "Shorts views, last 90 days", "current": views("YouTube", 90), "target": 3000000, "window": "90 days"},
 {"id": "yte-u", "program": "YouTube early tier (fan funding)", "metric": "Uploads, last 90 days", "current": uploads("YouTube", 90), "target": 3, "window": "90 days"},
]
for m in meters: m["pct"] = round(min(100, 100 * m["current"] / m["target"]), 2)
weekly = {}
for p in posts:
    if p["status"] != "posted": continue
    d0 = dt.date.fromisoformat(p["date"]); wk = (d0 - dt.timedelta(d0.weekday())).isoformat()
    r = weekly.setdefault((wk, p["platform"]), {"week_start": wk, "platform": p["platform"], "views": 0, "posts": 0}); r["views"] += p["views"]; r["posts"] += 1
backlog = []
wk = None
for l in open(R + "/SCALE.md").read().split("## Automation backlog")[1].split("## Token")[0].splitlines():
    m = re.match(r"Week (\d)", l)
    if m: wk = int(m[1])
    m = re.match(r"- \[( |x)\] (.*)", l)
    if m:
        it = re.sub(r"^scripts/\S+( <\w+>)?: ", "", m[2]).split(". ")[0].split(" (")[0].rstrip(".")
        backlog.append({"week": wk, "item": it[0].upper() + it[1:], "done": "yes" if m[1] == "x" else "no"})
asks = list(csv.DictReader(open(D + "/asks.csv")))
notes = list(csv.DictReader(open(D + "/notes.csv")))
out = {"as_of": now.strftime("%Y-%m-%dT%H:%M:%SZ"), "posts": posts, "plan": plan, "meters": meters, "weekly": sorted(weekly.values(), key=lambda r: r["week_start"]),
       "history": hist, "backlog": backlog, "asks": asks, "notes": notes}
json.dump(out, open(D + "/dash.json", "w"), indent=0)
print("dash.json", out["as_of"], {k: len(v) for k, v in out.items() if isinstance(v, list)})
