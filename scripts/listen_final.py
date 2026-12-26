"""Sound check of a finished video by ear (Gemini): transcript, unclear words, anything odd. Usage: listen_final.py <final.mp4> "<extra question about its special sounds>" """
import sys, subprocess as sp
f, q = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else ""); sys.argv = ["x"]; ns = {"__name__": "m"}; exec(open("research/listen.py").read(), ns)
sp.run(["ffmpeg", "-v", "error", "-y", "-i", f, "-vn", "-ac", "1", "-b:a", "96k", "out/_ear.mp3"], check=True)
print(ns["ask"]("A horror short with a narrator. Answer briefly. 1) Transcribe it with rough times. 2) Any narrator word masked, clipped, glitchy or mispronounced? 3) " + q + " 4) Anything annoying, too loud or odd (time)?", ["out/_ear.mp3"], 63))
