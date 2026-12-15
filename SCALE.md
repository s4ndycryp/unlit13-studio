> 15 Dec: the user set the target to 2 videos a night (18:30 + 21:00 UK). The 3-a-day ramp below is replaced.

# Scaling unlit13 to 3 videos a day (plan from 2026-12-13)

## Can the machine do it?
Per video on this 4-core / 15 GB container: voice ~20 min, 2K render ~50 min (3 chunks in parallel), overlay + assemble ~16 min = ~1.5 h.
3 a day = ~4.5 h of compute: fits. Voice and render can't overlap (memory). Posting: Zernio free plan, no daily cap seen yet.
The real limit is how much hand work (and tokens) each video needs, so the plan is to cut that every week.

## Ramp
| Week | Dates | Videos/day | Slots (UK) | Must be true to move up |
|---|---|---|---|---|
| 1 | 12-14 to 12-20 | 1 | 18:30 | every slot shipped, buffer >= 2, one-command assemble + post |
| 2 | 12-21 to 12-27 | 2 | 12:30, 18:30 | shot templates in use, a new video needs only a script + beat list |
| 3 | 12-28 on | 3 | 08:30, 13:30, 19:00 | batch-written ideas, per-video tokens < 1/3 of week 1 |

## Automation backlog (cheapest token wins first)
Week 1
- [x] scripts/zpost.py: upload + schedule TikTok and YouTube in one command.
- [ ] scripts/make_video.sh <proj>: voice -> fit -> whisper timeline -> 3-chunk render -> audio -> overlay -> hook -> assemble -> QA sheet. One command, one short log.
- [ ] hf.json + POSTING file generated from SCRIPT.txt (embeds = lines marked *, A/B from the last line).
Week 2
- [ ] Shot templates: a beats file (line number -> shot type: clock / wide / face CU / door gap / stairs / villain CU / two-shot)
      generates the CAMS and BEATS in story.ts, so a new story in an existing set needs no hand camera work.
- [ ] Two or three sets ready for rotation (bedroom+stairs, flat+peephole, old house) and 3-4 villains to pick from.
Week 3
- [ ] Write a week of ideas + scripts in one sitting (one call), straight into IDEAS.txt.
- [ ] Series: reuse one set and one villain across episodes (A/B winner decides the next part), so most of a video is already built.
- [x] Stats loop: pull last week's views from Zernio analytics and keep the formats that win.

## Token rules
- Short prompts and short logs; grep instead of reading whole files; one QA sheet per video.
- Each Sunday: note what cost the most this week and automate that next.
