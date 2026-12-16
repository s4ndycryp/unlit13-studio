"""Build the horror SFX library: CC0 Freesound recordings from the HF dataset MoamenElSayed/freesound-commercial-50k.
Reads only the chosen row groups (fsgroups.json), keeps CC0 rows that match a horror category (fshits.json),
writes <cat>/<freesound_id>.flac (48 kHz, max 45 s) and catalog.json. Run with a venv that has pyarrow + huggingface_hub."""
import json, sys, os, subprocess, re
import pyarrow.parquet as pq
from huggingface_hub import HfFileSystem
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = sys.argv[1] if len(sys.argv) > 1 else HERE
hit = json.load(open(HERE + "/fshits.json")); groups = json.load(open(HERE + "/fsgroups.json"))
want = {}
for c, v in hit.items():
    for r in v: want.setdefault((r["shard"], r["group"], r["row"]), (c, r))
fs = HfFileSystem(); R = "datasets/MoamenElSayed/freesound-commercial-50k/data/"
cat = json.load(open(OUT + "/catalog.json")) if os.path.exists(OUT + "/catalog.json") else {}
for n, (s, g) in enumerate(groups):
    rows = [k for k in want if k[0] == s and k[1] == g]
    if all(str(want[k][1]["freesound_id"]) in cat for k in rows): continue
    pf = pq.ParquetFile(fs.open(f"{R}train-{s:05d}-of-00167.parquet"))
    au = pf.read_row_group(g, columns=["audio"]).column("audio").to_pylist()
    for k in rows:
        c, r = want[k]; fid = str(r["freesound_id"]); d = f"{OUT}/{c}"; os.makedirs(d, exist_ok=True)
        p = subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", "pipe:0", "-t", "45", "-ar", "48000", "-c:a", "flac", f"{d}/{fid}.flac"], input=au[k[2]]["bytes"])
        if p.returncode == 0:
            cat[fid] = {"cat": c, "file": f"{c}/{fid}.flac", "title": r["title"], "tags": r["tags"], "desc": r["description"][:200], "author": r["username"], "license": "CC0-1.0"}
    json.dump(cat, open(OUT + "/catalog.json", "w"), indent=0)
    print(n + 1, "/", len(groups), len(cat), flush=True)
