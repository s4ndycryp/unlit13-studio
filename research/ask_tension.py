"""python3 research/ask_gemini.py <youtube id> <out.md>   Gemini (free tier; key injected by the proxy) listens to a video's SOUND."""
import sys, json, urllib.request as u, time
vid, out = sys.argv[1:3]
Q = """Study how this animated horror short RAISES TENSION and uses PAUSES. Watch and listen precisely. Concise markdown, every claim with a timestamp; say honestly when unsure, invent nothing.
1. PAUSES: table of every narrator silence of about 0.4 s or more: start time | length in seconds | the words just before | what is on screen and what sound fills it (or silence) | why it is there. Then the total silence, video length, and words per second while talking.
2. TENSION CURVE: give 0-10 tension for each 5 s, and name what raised it.
3. ESCALATION: list the steps by which the threat gets closer or worse. How long is the monster only hinted at, partly seen, fully seen?
4. PACE: how sentence length, speaking speed, voice volume, shot length and camera movement change from the start to the climax (numbers).
5. BIGGEST SCARE: second by second for the 4 s before and 2 s after it: voice, sound, picture.
6. RELEASE: any false calm or relief before a scare?
7. The 5 rules another creator should copy (technique only, not its story or characters)."""
body = {"contents": [{"parts": [{"file_data": {"file_uri": f"https://www.youtube.com/watch?v={vid}"}}, {"text": Q}]}]}
for m in ("gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite"):
    try:
        r = u.urlopen(u.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent", json.dumps(body).encode(), {"Content-Type": "application/json", "x-goog-api-key": "dummy"}), timeout=170)
        t = "".join(p.get("text", "") for p in json.load(r)["candidates"][0]["content"]["parts"]); open(out, "w").write(f"# {vid} ({m})\n{t}\n"); print(vid, m, len(t)); break
    except Exception as e: print(vid, m, e, getattr(e, "read", lambda: b"")()[:200])
