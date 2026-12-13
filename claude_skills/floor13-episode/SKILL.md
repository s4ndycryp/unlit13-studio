---
name: floor13-episode
description: Make the next part of the user's "Floor Thirteen" choose-your-path horror series (channel unlit13, TikTok + YouTube Shorts), from the winning vote to a checked 2K video with cover and posting notes. Use when the user says which choice won, asks for "part N", or asks to fix or remaster a Floor Thirteen part.
---

# Floor Thirteen episode workflow (v2, 2026-12-02)

Work in ponytail mode (`/root/.claude/skills/ponytail`): reuse the existing pipeline and code, make the smallest change that fully fixes each problem, and say what you skipped.

Project: `/home/user/shorts`. Story rules: `floor13_v2/STORY_BIBLE.md`. Past mistakes: `floor13_v2/RESEARCH_AND_AUDIT.md`.
Latest engine: `src/videos/floor13e/`. It holds the detailed street (shops, cars, trees, shelter, people, detailed bus), the detailed characters (thick limbs, hands, trainers, hoodie, doorman lapels and epaulettes) and stride-locked running.

## Steps
1. **Vote → script.**
   - Take the winning A/B branch from STORY_BIBLE.md, or write one that follows its three rules.
   - About 170 words. Use names (Danny, Mrs. Okafor, the doorman). One new idea and one answered question per part.
2. **Voice.**
   - ElevenLabs `eleven_v4`, VALF `lWIsRH3GhtePXZJ0ktqh`, 1 take (generations_count 1). The doorman is Bill `pqHfZKP75CvOlQylNhV4`.
   - Check the credits first (about 1.1 credits per character).
   - Word timings come from faster-whisper small.en in the scratchpad `tts` venv (pass it a numpy array).
3. **Copy the engine.** `cp -r src/videos/floor13e src/videos/floor13<x>`, rename the exports in Short.tsx, then register the composition in src/Root.tsx.
4. **Shot plan** in story.ts (SHOTS, CAMS, KICKS). Framing rules:
   - CU: the face fills 35–45 % of the frame height, with the eyes on the upper third.
   - MS: waist up. WS: the whole figure is at least 25 % of the height, plus the location.
   - Never frame half a wall or half a vehicle. A vehicle shot shows its front or its whole side.
   - The picture changes every 1.5–3 s: a cut, a push-in or a kick.
   - At most one insert (button, display, phone) per idea.
   - Walking or running: the path length must be realistic (walk about 1.4 m/s, run about 3 m/s), and the phase must come from `strideLock(path, t0, t, stepMetres)`. Side view uses `side: { run: true }`.
5. **Stills first.**
   - Command: `BROWSER=... COMP=<id> node scripts/bridge-stills.mjs out/<x>/x_ <frames> 0.5`.
   - Make one contact sheet and check it against the mistake list below before the full render.
6. **Render** 2K in 2–3 chunks: `--scale=1.3333333333333333 --crf=16 --concurrency=1 --timeout=240000 --gl=swangle`. It runs at about 6–18 s per frame.
7. **Audio.** Synthesize the score and SFX with numpy on fixed beat grids, with heartbeats counted back to the stinger. Duck the music under the voice and loudnorm to -14 LUFS.
8. **Assemble.**
   - Cold open, about 5–6 s:
     - the scariest moments in fast cuts, from frame 0
     - a voiced hook line
     - big word-by-word captions
   - Then a recap of at most 3 s (the one-line premise), then the part.
   - Captions: karaoke chunks of up to 3 words, the active word yellow.
   - The A/B choice stays on screen for at most 5 s and is animated. The whole video runs 62–68 s.
9. **QA.**
   - Run `python3 scripts/short_qa.py final.mp4 out/<x>/qa shots.json`.
   - Make a contact sheet at 1 frame per 3 s and check every row of the mistake list.
10. **Deliver.** Send the mp4, the cover (`brand/coverN.html` → jpg) and POSTING.txt (caption, title, pinned comment, cover time). Update memory.

## Mistake list: check every part
- Feet sliding or running on the spot (the stride is not locked to the path).
- Weird framing: a cropped face, half a wall, the subject tiny, an unreadable vehicle.
- An empty world: there must be signs, cars, people, light pools, something moving in the background.
- A static frame for more than 3 s, especially the end card.
- A slow start: something scary plus words on frame 0.
- Story logic: does a new viewer understand who, where and what's wrong within 5 s?
- Captions: big, high-contrast, never covering faces.
- Audio: the music sits on the beat grid and the voice is never masked.
