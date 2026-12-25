# Hook recipe (25 Dec; user: "use the same hooks/hook sound that they use, that's what is really good about their videos")
From the first 6 s of five Creepy Dilemmas shorts (notes beside this file, vidIQ + Gemini). Same structure and feel, our own words and our own sounds: never lift their audio.
1. Voice starts on frame one (0.05 s), over a deep bass hit. No intro, no silence.
2. First line talks to the viewer: "What do you do when ...?" (or "... your ..."), one sentence, under 3 s, and it gives away the threat's rule. About 11-13 words.
3. The picture shows the threat from frame one and proves the line while it is said.
4. A metal string sound rises under the question and ends exactly when the voice stops.
5. HIT 0.1 s after the last word: glitch + slam + bass drop, a hard cut to a much closer shot, 6 frames of glitch bars, camera shake.
6. The voice stays out for 0.6 s, then calm: time and place.
How: kit/snd_head.py hook(hit) for the sound, `hit: E[0] + 0.1` in the scene config for the flash and shake, a second shot S(hit, ...) for the cut. See snow1.
