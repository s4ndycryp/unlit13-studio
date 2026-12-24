"""python3 research/ask_gemini.py <youtube id> <out.md>   Gemini (free tier; key injected by the proxy) listens to a video's SOUND."""
import sys, json, urllib.request as u, time
vid, out = sys.argv[1:3]
Q = """Listen closely to the SOUND DESIGN of this animated horror short (ignore story quality). Write concise markdown:
1. HOOK 0-4 s: every sound with its timestamp (m:ss.s), what it is acoustically (pitch, attack, length, tail), loudness against the voice, and what picture event it hits.
2. BED: what plays under the voice (music? instrument, tempo, key/mood, drone, room tone, weather), when it changes, stops or goes silent, loudness against voice.
3. TIMELINE: table of every effect after the hook: time | sound | picture event | loudness (quiet/equal/louder than voice).
4. SCARE/REVEAL: exact build before the scare (silence length, riser, heartbeat), what layers the hit has, its tail.
5. TRANSITIONS and TEXT: whooshes, pops, ticks, on-screen choice timer sounds, ending.
6. Count effects per 10 s. Say honestly when unsure; do not invent sounds."""
body = {"contents": [{"parts": [{"file_data": {"file_uri": f"https://www.youtube.com/watch?v={vid}"}}, {"text": Q}]}]}
for m in ("gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite"):
    try:
        r = u.urlopen(u.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent", json.dumps(body).encode(), {"Content-Type": "application/json", "x-goog-api-key": "dummy"}), timeout=170)
        t = "".join(p.get("text", "") for p in json.load(r)["candidates"][0]["content"]["parts"]); open(out, "w").write(f"# {vid} ({m})\n{t}\n"); print(vid, m, len(t)); break
    except Exception as e: print(vid, m, e, getattr(e, "read", lambda: b"")()[:200])
