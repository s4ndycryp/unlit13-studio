"""python3 research/fs.py "query" [n]  search CC0 Freesound (HF mirror); prints id, seconds, title, tags. fs.py get <id> <out.wav> "query" downloads that hit."""
import sys, json, urllib.request as u, urllib.parse as p, subprocess as sp
def find(q, n=40):
    r = json.load(u.urlopen("https://datasets-server.huggingface.co/search?dataset=MoamenElSayed/freesound-commercial-50k&config=default&split=train&length=%d&query=%s" % (n, p.quote(q)), timeout=90))
    lic = r["features"][6]["type"]["names"]; return [x["row"] | {"lic": lic[x["row"]["license"]] if isinstance(x["row"]["license"], int) else x["row"]["license"]} for x in r["rows"]]
if __name__ == "__main__":
    if sys.argv[1] == "get":
        for x in find(sys.argv[4], 100):
            if str(x["freesound_id"]) == sys.argv[2] and x["lic"] == "CC0-1.0":
                open(sys.argv[3] + ".src", "wb").write(u.urlopen(x["audio"][0]["src"], timeout=60).read()); sp.run(["ffmpeg", "-v", "error", "-y", "-i", sys.argv[3] + ".src", "-t", "60", "-ar", "48000", sys.argv[3]], check=True); print("ok", x["title"]); break
        else: print("not found")
    else:
        h = [x for x in find(sys.argv[1], 60) if x["lic"] == "CC0-1.0"]; print("##", sys.argv[1])
        for x in h[:int(sys.argv[2]) if len(sys.argv) > 2 else 9]: print(" ", x["freesound_id"], x["title"][:60], "|", (x["description"] or "")[:80].replace("\n", " "))
