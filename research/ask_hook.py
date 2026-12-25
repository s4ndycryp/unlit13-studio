"""python3 research/ask_hook.py <youtube id>   Gemini (free tier; key injected by the proxy) studies only a short's first 6 seconds -> research/creepy_hooks/<id>.md"""
import sys, json, urllib.request as u
vid = sys.argv[1]
Q = """Study ONLY the first 6 seconds of this animated horror short: the HOOK. Listen carefully to the sound. Concise markdown, timestamps to 0.1 s, say when unsure, invent nothing.
1. SOUND, each separate non-voice sound: start | length | what it is in sound-design words (boom, braam, riser, reversed cymbal, metal hit, violin screech, glass, record scratch, whoosh, sub drop, heartbeat, tape stop, camera shutter...) | pitch (low/mid/high, rising/falling) | attack (sudden/slow) | tail (dry/long reverb) | loudness against the voice.
2. The one signature hook sound: describe it so precisely that a sound designer could make an original one with the same feel.
3. Is there silence before or after it? When does the voice start, and at which moment does the voice stop for the sound?
4. PICTURE at 0.0, 0.5, 1, 2, 3, 4, 5 s: what is shown, how near the threat is, cuts, zooms, shakes, flashes, on-screen text (size, colour, place).
5. WORDS: the exact spoken words in the first 6 s, words per second, and which trick they use (question to the viewer, rule, danger already happening...).
6. Three rules for making a hook that feels the same without copying it."""
body = {"contents": [{"parts": [{"file_data": {"file_uri": f"https://www.youtube.com/watch?v={vid}"}, "video_metadata": {"start_offset": "0s", "end_offset": "7s"}}, {"text": Q}]}]}
for m in ("gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite"):
    try:
        r = u.urlopen(u.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent", json.dumps(body).encode(), {"Content-Type": "application/json", "x-goog-api-key": "dummy"}), timeout=50)
        t = "".join(p.get("text", "") for p in json.load(r)["candidates"][0]["content"]["parts"]); open(f"research/creepy_hooks/{vid}.md", "w").write(f"# {vid} ({m})\n{t}\n"); print(vid, m, len(t)); break
    except Exception as e: print(vid, m, e, getattr(e, "read", lambda: b"")()[:150])
