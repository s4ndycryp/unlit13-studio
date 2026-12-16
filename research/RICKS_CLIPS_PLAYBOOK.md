# Rick's Clips techniques → unlit13 style (16 Dec 2026)

Source: Gemini analysis of 4 popular "make Rick's Clips with Claude" tutorials
(raw notes: rick_*.md in this folder; video ids in the file names). The style is
2D cartoon characters redrawn every frame on top of a procedural 3D world: the
same base as our engine. We take the techniques, not their characters or stories.

## What they do that we don't (ranked by impact on how good it looks)

| # | Technique | Ours now | Change |
|---|-----------|----------|--------|
| 1 | **Long moving takes**: ~1 cut per 20 s, camera moving ~67 % of frames, smooth paths, no sudden cuts | a cut or kick every 1.5–3 s | Hook (first 5 s) keeps fast kicks; the body uses 3–5 long takes, each a camera *journey* (push, track, orbit, crane) that reframes instead of cutting |
| 2 | **Wide lens close to the subject** (very wide FOV, camera near the characters) | FOV 34–54 from further away | FOV 60–75 close in: depth and a bigger-feeling world |
| 3 | **Real sun + shadows**: directional light, cast shadows on the ground, cloud shadows, low sun, long shadows, blue-tinted shade, light shafts, horizon haze, dust | flat card shading, little cast shadow | Turn on shadow maps; characters cast real shadows; one motivated key light per scene (moon, lamp, phone, streetlamp); god rays + dust motes in the beam |
| 4 | **Character lit by the scene**: white face fill, cel shadow on the side away from the key light, soft rim highlight; shadows from objects fall on clothes | fixed shading | Pass the key-light direction to the 2D drawing so the shadow side follows the light |
| 5 | **3D skeleton → 2D redraw every frame**: hips, chest, head, knees, elbows, hands, feet; no foot sliding; hands pinned to prop contact points | cards with walk cycles | Hands/feet snap to named contact points (door handle, bed edge, glass) |
| 6 | **Clothes on an invisible cylinder**: stripes, buttons, pockets slide toward the edge when the body turns; hats and hair redrawn to the head tilt | flat | Turning characters shift their details |
| 7 | **Expression changes over ~10 frames**: brows first, then mouth; eye-shape change hidden inside a blink | instant swaps | Blend function in toon.ts |
| 8 | **No idle wobble**: characters freeze once they land; no blinking while talking | some idle motion | Remove idle breathing; blinks only in pauses |
| 9 | **Rigged props**: doors, drawers, wheels, curtains as separate moving parts; detailed textures (cracks, stitching, dirt, bolts) | mostly static props | Every prop the story touches moves |
| 10 | **Validation gates before render** (~40 automatic checks): collision between characters and props, face timing, named objects visible, camera-moving % | eyeball stills | Add a check script: **no character mesh inside a prop** (fixes the alien-merged-with-bed bug), faces on screen when named, camera-moving ≥ 60 %, shot length, headroom |
| 11 | **film.json plan first**: every shot, camera path, action and sound written before rendering | story.ts by hand | Keep story.ts, but write the shot plan as a table first and check it |
| 12 | **Judge agent**: a separate agent compares frames with reference frames, scores, and lists fixes | me only | Fresh-eyes review of the contact sheet + final mp4 before every post |
| 13 | **SFX on the exact frame**, music under the voice | synthesised SFX | Keep frame-exact; make SFX more real (layered foley) |
| 14 | **Script**: a counter-intuitive fact as line 1, building to one twist; formats Real Story / What If / Why / How | horror first-person | Same hook rule; add non-horror Why/How/What-If videos |

## Order of work
1. Engine: shadows + key light + god rays/dust (3), long moving takes + wide lens (1, 2), no idle (8).
2. Collision/validation gate script (10) and judge-agent pass (12): run on every video.
3. Characters: light-linked shading (4), expression blends (7), contact points (5).
4. Clothes cylinder + hat/hair tilt (6), rigged props (9).
5. First test: one non-horror "Why/What if" short built with all of the above.

What we keep that they don't: horror stories, frame-0 scare + words, the red time/place stamp, word-by-word captions,
the A/B end card, and our own villains.

## Applied to The Neighbour (blink1), 16 Dec
- 24 cuts → 10 shots. Glides (30 f, smootherstep) only between framings that face the same way (wide → push in on him);
  a reverse onto the boy is still a cut, because a glide between opposite angles swings the lens across an empty wall.
- Lenses 46–60° and closer; moonbeam (crossed additive planes), the pane pattern on the floor, 46 drifting dust motes.
- Judge pass (fresh agent on the contact sheet) found: a sill bar running through the boy's chest and the man's waist
  (removed), a see-through "hologram" look (glass haze halved), BLINK across his chest (moved to the fog at his neck),
  no headroom (look point raised). Run this judge pass on every video before rendering.
