"""python3 research/listen.py "<question>" a.wav b.flac ...  Gemini listens to audio files (first 12 s each) and answers. Use before ANY sound goes in a video."""
import sys, json, base64, subprocess as sp, urllib.request as u, os
def ask(q, files, sec=12, models=("gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.7-flash", "gemini-3.5-flash", "gemini-3.5-flash-lite")):
    parts = []
    for f in files:
        a = sp.run(["ffmpeg", "-v", "error", "-i", f, "-t", str(sec), "-ac", "1", "-ar", "24000", "-b:a", "64k", "-f", "mp3", "-"], capture_output=True).stdout
        parts += [{"text": f"FILE {os.path.basename(f)}:"}, {"inline_data": {"mime_type": "audio/mp3", "data": base64.b64encode(a).decode()}}]
    b = json.dumps({"contents": [{"parts": parts + [{"text": q}]}]}).encode()
    for m in models:
        try:
            r = u.urlopen(u.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent", b, {"Content-Type": "application/json", "x-goog-api-key": "dummy"}), timeout=100)
            return m + "\n" + "".join(p.get("text", "") for p in json.load(r)["candidates"][0]["content"]["parts"])
        except Exception as e: err = e
    return f"failed {err}"
if __name__ == "__main__": print(ask(sys.argv[1], sys.argv[2:]))
