# Floor Thirteen: research and audit (2026-12-02)

## What the top animated horror shorts do (research + what we measured on Creepy Dilemmas earlier)
1. **Frame 1 is the scariest moment.** No logo, no fade. The scariest image plus a spoken line plus big text, all at once.
2. **One clear question.** "Would you get on the bus?" or "My own number texted me." The viewer understands the situation in under 3 s.
3. **The picture changes every 1.5–3 s:** a new angle, a zoom punch or a cut. A static frame longer than 3 s loses people. Our end cards were static for about 15 s.
4. **Proper 2D animation.**
   - Flat-colour vector characters: a clear silhouette, a dark outline, one shadow tone.
   - Hands, shoes and clothes with folds; expressive eyes and eyebrows.
   - Side-on staging for action (running, walking), so the motion reads instantly.
5. **Feet stick to the ground.** In a run, the ground scrolls at exactly the speed of the planted foot. No sliding, no running on the spot.
6. **The world feels lived in.**
   - Layered parallax backgrounds: sky, skyline, buildings, street, foreground.
   - Shop signs, posters, parked cars, trees, bins, wires and background people.
   - Light pools, flicker, fog, grain, vignette.
7. **Simple story logic.** Every part is "situation → twist → choice", and the recap is one sentence.
8. **The choice lands fast, then the video ends.** A/B on screen for about 4–5 s, which helps loops and rewatches. Sometimes a teaser frame comes after.
9. **FULL STORY compilations** do ~10x the likes of single episodes (Creepy Dilemmas).

## Mistakes found in our Parts 1–4 (watched as contact sheets, 1 frame / 3 s)
| # | Problem | Where | Fix in v2 |
|---|---|---|---|
| 1 | He "runs on the spot": the legs cycle but the ground doesn't move with them | P4 run | IK legs with planted feet; ground scroll speed = stride × cadence |
| 2 | The bus is a white box with a black rectangle for a door | P1, P4 | Detailed bus: windscreen, mirrors, wheels with arches, route sign "13", lit interior, folding doors |
| 3 | Streets are repeating boxes with the same window texture; no people | P1, P4 | Varied buildings (brick, shops, awnings, neon, fire escapes), cars, trees, pedestrians, cat |
| 4 | Characters are a ball head on a stick body: no hands, no feet detail, no clothes | all | New rigged characters: hair, ears, neck, jacket/uniform, hands, shoes, cel shading |
| 5 | Odd framings: half-wall shots, faces cropped at the eyes, the subject too small | P1–P4 | A shot list from a framing table: CU (face 40% of the frame), MS, WS; subject always on thirds |
| 6 | Too many shots of the button panel / 13 display (6 in P1) | P1, P2 | Max 1 insert per idea |
| 7 | End card static for 10–15 s | P1–P4 | Choice ≤ 5 s, animated (pulse, push-in) |
| 8 | Captions small and grey (P2, P3) | P2, P3 | Big word-by-word captions (done in P4) |
| 9 | The story is hard to follow (P2: daylight but 2:00 on the phone; the mailbox name swap is unclear) | P2 | Story bible with three rules, a one-line recap every part |
| 10 | Slow start: the recap took 7 s before anything new happened | P4 | Cold open first, recap ≤ 3 s |
| 11 | 3D render via software GL took 6–18 s per frame, so we couldn't iterate or check enough | all | 2D SVG pipeline: < 0.5 s per frame, so every shot gets checked |
