TWO CHATS (user, 25 Dec): each TikTok has its own chat, slot and file. Read channels/unlit13.md or channels/hideorscream.md FIRST: where it differs from this file, it wins. This file = shared rules for making a video.
NEW OR REBUILT MACHINE: `bash bootstrap.sh` in the clone (links /home/user/shorts, builds the voice tools, ~2 min). Finish a render with kit/finish.sh.
SHARED REPO: `git pull --rebase` before you start and before every push; commit small. The repo is PUBLIC: no keys, upload URLs, private details or other channels' scripts.
SCRIPT CHECK (from research/TOP_ACCOUNTS.md): rule on screen by 10 s, one clock, one sound that stops, one planted object that pays off, two short choices in capitals. New picture every 2-3 s outside the big gaps.

START HERE: read the dashboard card "Notes for Claude" (source: dash/notes.csv) instead of old chat history. Add new standing rules to dash/notes.csv, then refresh the dashboard.

# Daily auto-post routine (unlit13) — rewritten 2026-12-13 (Windsor dropped; everything posts through Zernio)

POSTING (Zernio, free plan): key is a network secret on zernio.com; never write it to files.
- TikTok accountId 6b1f224b3328a9865e342c6f, YouTube accountId 6b1f2281d832c4ceeff53e1e.
- Upload: POST https://zernio.com/api/v1/media/presign {"filename","contentType":"video/mp4"} -> curl -X PUT the mp4 to uploadUrl -> use publicUrl.
- One POST /api/v1/posts per platform, with scheduledFor (UTC ISO) + timezone Europe/London:
  TikTok: content = TikTok caption, tiktokSettings {privacy_level PUBLIC_TO_EVERYONE, allow_comment/duet/stitch true, commercial_content_type none,
          content_preview_confirmed true, express_consent_given true, media_type video, auto_add_music false, video_made_with_ai false}.
  YouTube: title (<=100 chars, from POSTING file), content = description, tags, visibility public.
- Check: GET /api/v1/posts/<id> after the slot; if failed, POST /api/v1/posts/<id>/retry once, then tell the user.
- No GitHub hosting needed any more (unlit13-videos is only a backup).

SLOTS (user, 26 Dec: "post at least 3 times a day on each channel. 1 at 10 AM, 1 at 2 PM and 1 at 6:30PM"; replaces two a night):
- Each TikTok posts 3 DIFFERENT videos a day, UK time: 10:00, 14:00, 18:30. That is 3 a day per chat, 6 in all. Never the same video on both TikToks.
- YouTube is one shared channel: the @unlit13 videos go up at 10:00, 14:00, 18:30; the @hideorscream videos at 12:00, 16:00, 20:30, so two never land together.
- STOCK: each evening the whole of tomorrow (3 videos) must be finished and scheduled, plus 1 spare. A finished video always takes the next empty slot.
- Quality first: if a video isn't good in time, leave that slot empty and say so. Never post a broken, rushed or repeated one.
- IDEAS: when a list has fewer than 6 left, write 6 new ones in the same format (new villain and place each time).
- CHEAP: work the 3 as a batch: write 3 scripts at once, voice them at once, render one after another. Reuse sets, props and sounds between them; new villain, new hook, new twist each time.

DAILY RUN:
1. Post: every BUFFER.txt line dated today -> schedule on both platforms at its slot (above), then remove it from BUFFER.txt.
2. Make: until tomorrow's 3 slots and 1 spare are filled, make the next IDEAS.txt idea (top line) and add it to BUFFER.txt.
3. Dashboard: python3 scripts/dashdata.py, then refresh the dashboard (see DASHBOARD below).
4. Report to the user in a few lines: what was scheduled (titles + times), what was made, any failure. Send mp4 + cover only for new videos.

MAKING A VIDEO (cheapest path first):
- Copy the closest engine (src/videos/<name>/; ring1/stairs1 = night bedroom + landing + stairs; mom1 = flat + peephole; hide3 = old house)
  and change only SCRIPT.txt, the timings, the camera keys that need it and the villain. Reuse sets; new sets only when the story needs one.
- Narrator (24 Dec, user: the Kokoro voice "sounds a bit weird"; likes the Chatterbox one on the night bus): Higgs Audio v2 panicked George first; when its free quota is used up, scripts/chatter_direct.py
  (Chatterbox copying those takes; ~40 s a line; needs a venv with chatterbox-tts) then scripts/voice_fit.py <proj> (whisper-checks, picks takes, fits pauses/tempo, writes body.wav + timings).
  Contact shots (a grab, a touch) are drawn as a frame sequence with finger() and grab() as in bus1/poses.py, never a flat hand card.
- SOUND (24 Dec, user rule): follow research/creepy_sound/RECIPE.md. Copy the sound block of bus1/make.py, not older make.py files (their lib() sounds are banned: one was a growling voice).
- Old narrator, last resort = Kokoro George v2 via scripts/kokoro_direct.py (from 17 Dec, user picked Voice 4; whole connected sentences per line, see the dashboard Voice note; example vanish1/voice/body.txt; whisper-check with faster-whisper on a raw f32 array), first person with a panicked opening (see dashboard "Viral format" note) (hole1/voice/gen_edge.py: whisper/panic per line, normal speed, needs host speech.platform.bing.com; Chatterbox gen_cb.py is the fallback), whisper check, 2K render in 3 chunks,
  audio, HyperFrames overlay (hf.json), hook, assemble with limiter.
- QA once: one 20-frame contact sheet + loudness. Fix real problems only.
Rules: LENGTH 61-63 s (user: 74 s too long, aim ~60; TikTok Creator Rewards only pays for videos OVER 1 minute, so never 60 s or less; script ~150 words), no bells, no Part N banner, word-by-word captions, end card <= 5 s, scary original villains, no copying other channels.
LOOK (24 Dec, user: old look "cheap and rubbish", style itself is good): every new video uses the upgraded kit. Set = src/videos/kit/Stage.tsx (pbr, painted/grime, halo, soft rounded boxes, shadow spots, corner shadows, dust). Characters = kit/draw.py hero()/pits()/teeth(). Copy bus1 or mir2 as the starting point; never flat one-colour surfaces, empty walls or cut-off arms/bodies.
If anything fails, don't post a broken video: tell the user.
WHAT IF videos (user 2026-12-14): keep the IDEAS.txt order. Every one gets its OWN world built in code: a new set (sky, sea, space,
city, ocean floor...), new palette and lighting, new props/creature - never reuse the bedroom look for them. Copy an engine only for
the pipeline plumbing; story.ts/world.ts sets are new each time.
TikTok 'made with AI' label: user said keep it OFF (zpost.py video_made_with_ai False). Don't ask again.

DASHBOARD (https://claude.ai/artifact/ThFicAbRRvxn85jRGQMnk2, type Data): every dataset (posts, plan, meters, weekly, backlog, asks, info, notes)
reads ONE file, dash/dash.json, built by scripts/dashdata.py (Zernio analytics + followers, IDEAS.txt, SCALE.md, dash/asks.csv).
Refresh = run the script, upload dash/dash.json with Artifact (url above, asset: true), then one ArtifactData batch that `update`s
each of the 8 datasets/<id> with source.url = the new /_blob/<id> and updated.at = dash.json's as_of (read each doc's version first).
Open questions for the user live in dash/asks.csv: remove a row once answered, add one when unsure (never block on it; use your pick).

TOKENS (user, 26 Dec: "just use python scripts to automate the process to use less tokens while keeping video quality high"). Scripts do every step that needs no thinking; you spend tokens only on the story, the drawings, the shots and one look:
- `python3 scripts/auto.py status` = what went out, what is empty, wrong times. Use it instead of curl calls.
- `python3 scripts/auto.py voice <proj>` = all narrator takes, best-take pick, word timings.
- `python3 scripts/auto.py finish <proj> <Comp> <final.mp4>` = render, sound, captions, size/length/loudness checks, swipe check, one picture sheet. After a fix: `--redo 11-19,42-47` re-renders only those seconds.
- `python3 scripts/auto.py cover ...` = thumbnail. Then `python3 scripts/zpost.py ...` = post.
- Run voice and finish in the background and END THE TURN; never poll. Several videos: chain their commands with `;` in one background job.
- About 25 tool calls a video: 1 to read the rules, 1 script, 1 voice, 2-4 drawings and shots, 2 stills checks, 1 finish, 1 look, 1 fix, 1 cover, 1 post, 1 commit.
- A LONG CHAT IS THE BIGGEST COST: every call re-reads the whole conversation (a 700,000-token chat pays that each time). Everything needed is in the repo, so never re-read old chat, never print whole files (grep/sed the lines), one sheet instead of many pictures.
- Never save tokens on: the hook, the twist, the scare drawings, the one look at the sheet, the swipe fixes.

TOKEN BUDGET (user asked: get more efficient week by week):
- Don't re-read big files; grep the lines you need. Keep tool output short (tail/head). No long recaps.
- Each week, turn the step that cost the most into a script (see SCALE.md "automation backlog") so it runs as one command.

2026-12-13 look change (user chose it): captions, punch words and the A/B end card come from HyperFrames, not ASS/Remotion.
Each project needs <proj>/hf.json (words, hook, dur, vend, phone ranges, embeds, q/a/b); assemble runs
`python3 scripts/hf_overlay.py <proj> body` and `... hook` and overlays out/<proj>/ov_*.mov. Do not draw A/B chips in Short.tsx.
Keep captions at y 1180 (1080 scale) or higher: lower sits in TikTok/Shorts' button zone.

2026-12-13 tools added (setup script on the Default environment reinstalls them in every new session):
- Idea pick: if the network allows it, use last30days / social-media-skills (OpenShortForm) to check what horror shorts are trending
  this month before choosing from IDEAS.txt; otherwise pick from IDEAS.txt as before. Never copy another channel's characters.
- QA: watch-for-me can "watch" the finished mp4 (local speech-to-text + keyframes) as a second opinion on pacing and hook.
- 1AM SWIPE CHECK (user, 25 Dec: on every video, BEFORE the thumbnail step). Treat yourself as a 15-year-old scrolling at 1am who swipes at anything even slightly boring.
  1. While planning shots: a new picture on a word at least every ~3 s. Two or three `S(at(line, "word") - 0.04, ...)` cuts per long line, each SHOWING something new (face, hands, sign, the thing hiding in the back), never just the same shot nearer.
  2. After the final mp4: `python3 scripts/swipe.py <final.mp4>` lists every shot over 3 s and every nearly black stretch. Then LOOK at `out/swipe_<name>.jpg` (2 pictures a second, 8 s a row) and write down each second you would swipe: slow hook, dead air, same picture too long, empty or black picture, subject cut off.
  3. Fix the worst first, by adding cuts or a reveal, and check stills. Voice, captions and length stay the same, so delete only the `out/<proj>/cN.mp4` pieces that changed and run render.sh + make.py again. Repeat until nothing on the list is boring. Max 3 rounds.
  4. KEEP the deliberate silences: in a silence the picture must move or reveal something. A shot over 3 s is fine only if something new happens inside it (it lunges, the eyes light up, the end card).
- THUMBNAIL (user, 25 Dec: on every video, both sites). After the final mp4: `python3 scripts/thumb.py <proj> <second> "TOP LINE|RED LINE" <final.mp4> [brightness] [px up]`,
  then LOOK at `<final>_cover.jpg`: villain's whole face (eyes AND teeth) above the words, 3-5 words that ask a question or warn, readable at 2 cm wide. Bigger face = better.
  It also puts the picture on the last 0.1 s of the video, so run it ONCE, before posting (redo the picture alone with --jpg). zpost.py attaches it by itself and refuses to post without it.
  Buffer: use that same mp4 and thumbnailOffset = the "cover at" number it prints. Live YouTube video: scripts/ytthumb.py. A TikTok cover cannot be changed once live.
- Overlay styles: reelstyles-free kits are available for HyperFrames looks; keep the red-sweep captions unless the user asks.
- TikTok posting: rizamo / kreatix are installed but need the user's sign-in and may be paid; do not use until the user approves.
- grill-me: only when the user asks to stress-test a plan.

BUFFER: BUFFER.txt lines are "date | slot HH:MM | mp4 | POSTING file". Finished, unposted videos wait there.

WEEKLY CHANGES (adopted 2026-12-20, from the week 14-20 Dec stats):
- Hook line names ONE impossible thing plainly ("the sun went out", "there were no stairs yesterday"); these won on TikTok. Avoid vague mystery hooks.
- Watched-to-end is low (best 7.5%): keep the hook cold open at 3 s or less, with the first kick before 2 s of the body.

HOOK (user, 25 Dec): every video opens per research/creepy_hooks/RECIPE.md.
PAUSES AND TENSION (user, 25 Dec): follow research/creepy_tension/RULES.md for every script: ~145 words, 10-14 s of silence, 3-5 big gaps where the picture and one real sound act alone. New videos: write <proj>/voice/lines.txt, chatter_direct.py <proj>:1, then scripts/voice_new.py <proj>. Look at drawings with kit/cards.sh, render with kit/render.sh.

FIRST 2 SECONDS (25 Dec stats): about half the viewers leave by 2 s, target 65%+. Something new must visibly happen every ~0.6 s during the hook question (a print slaps on, he jumps closer, a head rises), never one still picture.

CAPTION ZONE: captions sit at 74-82% of the frame height. Keep faces, signs and plaques above 72%, checked in the stills.

POSTING (user, 25 Dec): offered a hand-posted TikTok for tonight's aquarium as part of a hand-posted vs automatic test; the user said "Keep it automatic". Post both platforms through zpost.py and don't ask again.

SECOND TIKTOK @hideorscream (live 25 Dec; name Hide or Scream, picture brand/avatar_b.png): a week's test beside @unlit13. SPLIT: times in SLOTS above; own videos = @unlit13 TikTok + YouTube (zpost.py); its videos = @hideorscream TikTok (Buffer) + YouTube (zpost.py ... <12:00|16:00|20:30> youtube). Never the same video on both TikToks. Lighthouse: 26 Dec 18:30, Buffer post 6b2ece1c20526577bb7befbd. Compare views and 2-second retention from 2 Jan.
BUFFER STEPS (connector tools mcp__Buffer__*, no API key): 1) upload_asset(organizationId 6b2ecc4783bf5bf96a63802c, file {name, exact size}), max 100 MB; 2) curl -sS --fail-with-body -X PUT --data-binary @file "<upload.url>" -> status ready; 3) create_post(channelId 6b2ecc7101be4a856cf9c523, schedulingType automatic, mode customScheduled, dueAt, text = TIKTOK CAPTION, assets [{video:{id,metadata:{thumbnailOffset:<cover ms from thumb.py>}}}], metadata {tiktok:{isAiGenerated:false}}); 4) next day get_post: status must be sent. Free plan: 10 scheduled posts at a time. Never write upload URLs to files.

COMPETITORS (vidIQ, 25 Dec): @cursed.cells 249K followers/49 videos, @sana.animations 177K/52, @nightmarespin 150K/39, @317amstoriess 148K/73, @fableloop 84K, @signalost0 78K. Each has ONE repeatable format named in the brand and bio (a daily spin, 3:17 AM, a wheel that saves or hunts). Studied 25 Dec: research/TOP_ACCOUNTS.md.

POSTING METHOD vs VIEWS (measured 26 Dec): @hideorscream by hand: 572, 532 (6.5 h old), 186 (80 min old). The same two videos through Buffer: 0 and 0. @unlit13 by hand to 13 Dec: median 213 (the last two only ~100). Through Zernio since 14 Dec: median 79, best 140, though more viewers now finish (about 9-12% on the latest, 3% before). So the posting route, or @unlit13 itself, holds reach back more than the videos do. Not proven: the accounts differ. Read @hideorscream's live counts free: curl https://www.tiktok.com/embed/@hideorscream and look for playCount.

CAPTIONS (26 Dec, both TikToks; replaces the fixed opening 'Storytelling video: what do you do when...' and the fixed 5 hashtags): write each one like a person would, a different sentence shape every time, first person or plain statement, then the A/B or HIDE/SCREAM question. 3 hashtags: one or two search words (horrorstorytelling, storytelling, scarystories, horrorstory, horrifyingstories, rotated) + one about this story. Never reuse the last caption's shape or hashtag set. No disguise tricks, fake engagement, bought views or comment bots, ever.
HONEST READING (26 Dec): @unlit13's drop (200-500 to ~100) began on 12-13 Dec, BEFORE Zernio posting began on 14 Dec, so automation did not start it. Zernio's own study puts the API penalty at about 11% for small accounts. Views on @unlit13 do not follow finish rate (correlation about 0): the account itself is the main suspect. 13 of its 17 followers came during Floor 13 parts 1-5.

HOOK 2 (user, 26 Dec: "better hooks with louder sounds at the start"; wins over older hook lines, both channels):
- SHORTER: first line 6-9 words, finished by 2.8 s, so the slam lands by 2.9 s. Ours took 3.0-4.3 s and half the viewers leave by 2 s. Say the impossible thing, not the setting: "Your passenger is dripping wet. It isn't raining." A question is fine if it is this short; "What do you do when" costs a second, so use it rarely.
- MOVING: something frightening already moves in frame 0 and changes again by 1.0 s and at the slam. Never a still room.
- LOUDER: built in. hook(hit) adds a slam and a scream on frame 0 and snd_tail lifts the opening after loudness levelling. `python3 scripts/hookloud.py <mp4>` must say OK (first half second at least 2 dB over the video's average); auto.py finish prints it. Louder than this only distorts.
- Finished video with the old quiet opening: `python3 scripts/hookboost.py <proj> <in.mp4> <out.mp4>`, picture untouched.
- HOOK SHAPE THAT REPLACED A WEAK ONE (user, 27 Dec: "make the hook better", Countdown 2): the first version was one sad face for 2.9 s. Now: the threat TOUCHES the viewer in frame 0 (a hand over your mouth) with the monster's teeth in the same frame, teeth close-up at 0.4 s, eyes between the coats at 1.0 s, slam and scream at 2.0 s, then a whispered word in the silence. Copy that shape: 3 shots before the slam, never one held face.

LENGTH 30 (user, 27 Dec: "Make all new ones 30s"; both channels; wins over every 61-63 s and ~145-word line in this repo):
- WORD COUNT CHANGED the same evening: 75-90 words and one silence. See MAKE SENSE, NOT EMPTY at the end of this file.
- Every video is 28-32 s, finished ones too (user, 27 Dec: "make all the videos 30 seconds long"). Nothing longer is ever scheduled. A finished long one is cut with `scripts/cut30.py` (whole spoken lines, in order; check every join, the hook's slam and the caption text). Never speed the narrator up.
- About 65 words in all. Hook of 6-9 words with the slam at about 2 s; one line of place or past; ONE turn; the cliffhanger or twist; HIDE/SCREAM or A/B card of 3 s or less. 2 silent gaps, about 4-5 s of silence in all. A new shot at least every 2 s.
- One idea per video. If it needs explaining, it is two videos (or two episodes).
- `scripts/auto.py voice <proj>` is now 30 s by default; add `long` for 61-63 s. Same drawings, sound, thumbnail and checks as before.
- Creator Rewards needs videos over 1 minute AND 10,000 followers. Bring long ones back when the account is near 10,000.

WEEK OF 21-27 DEC (stats check): no "What If" in YouTube titles; plain titles that name the odd thing did better (see the medians in the 27 Dec report). TikTok finish rate rose with the killer stories and new hooks, so keep both and change only the length this coming week.

GROWTH RULES (27 Dec, from research the user asked for; wins over older lines about slots, stock and hashtags):
- Before every script, read FIRST SIX SECONDS (the section after this one) and run scripts/retain.py. Then MAKE SENSE, NOT EMPTY (the last section).
- 2 videos a day per channel, 14:00 and 18:30 UK TikTok. Buffer's study of 11.4M posts: more posts a week raise the chance of one breaking out, but the usual views per post stay flat; nothing found that says 3 a day beats 2, and the user wants less usage. A weak video is worse than an empty slot.
- Automatic posting is not what holds views back: Zernio's 55.9M-post study (they sell posting) finds about 11% fewer views for accounts under 1,000 followers, not zero. Our own best post since 11 Dec (Last Passenger, 225 views in 5 hours) went out automatically.
- Hashtags: up to 5, all about the story or horror storytelling (Buffer, 9.5M posts: about +18% reach at 5). Vary them.
- Plots, places, villains and ENDINGS must really differ: YouTube won't pay for templated, mass-produced videos with the same situation and outcome. Keep gore implied: TikTok can keep graphic fictional violence off For You.
- Do more of what did best: look at `python3 scripts/ttlive.py unlit13` and `... hideorscream` before choosing the next ideas, and say in one line what the best one did.
- LENGTH stays 30 s (user). Honest note: brand-account data shows longer videos (60-90 s) getting more views, so the 5 January check decides.
- Never: bought views, comment bots, fake votes, the same video on both TikToks.
- USAGE: the chat's length is the cost. .claude/settings.json compacts chats (window 400,000; 200,000 made a chat fail on 27 Dec, because the tools and rules alone nearly fill it: never go that low). One batch a day, about 25 calls a video, no messages between chats unless something is broken.

FIRST SIX SECONDS (27 Dec, from our own retention curves, 28 @unlit13 videos since 14 Dec; adds to HOOK 2, both channels):
- The loss: 49% are left at 2 s, 33% at 4 s, 23% at 6 s, 16% at 10 s, then it's nearly flat to the end. So the first 6 seconds decide the watch time; polish those before anything else.
- WHAT HELD (Last Passenger 49% at 4 s, Man on Camera Six 47%): a concrete situation you can picture at once, a person or thing that is plainly WRONG in the picture, and a second shot that adds a NEW fact (it isn't raining; he waves at you).
- WHAT LOST THEM (20-27% at 4 s): one big face held still, or a puzzling abstract line, and then a wide place shot or a time-and-place title card at 3-5 s. Two of the worst drops from 4 to 6 s came right there. So: no place card or establishing shot before 7 s. Place and time go in the picture (a sign, a clock) or in half a line later.
- BEAT PLAN: 0-2 s the impossible thing, already moving, words on screen. 2-4 s a new shot and a second fact that makes it worse. 4-6 s the RULE or the choice, so there's a reason to stay ("quiet means close"). 6-8 s the first time the rule is tested.
- ENDING: cut on the twist, no summing up. Where it fits, let the last picture lead back into the first one, so a second watch makes sense.
- COMMENTS AND SHARES are our weakest numbers: 6 comments and 3 shares from 2,442 views. TikTok says finishing, sharing and commenting all feed its score. End on a choice people can argue about, where both answers look wrong, or something small to spot; never beg, never fake it.
- CAPTIONS: first line = a second hook that adds something the video doesn't say (never the same words as the opening line), under 90 characters; then one easy question; then up to 5 fitting hashtags. For a legend, its name and country in plain words, because people search for it.
- HONEST LIMIT: on @unlit13, views don't follow watch time yet (rank correlation about 0.2; everything sits between 49 and 225). Better watch time is necessary, not a promise. TikTok's own page doesn't describe fixed test stages, so don't quote "200-view jail" as fact.
- LEARN: before writing, run `python3 scripts/retain.py`. If a video beats the average at 4 s by 10 points, reuse its opening SHAPE (not its story); if it falls 10 below, name the reason here in one line. Judge 5 or more videos, never one.

WHAT WORKS AND WHY (29 Dec, user: "learn from what videos do well and why"; 37 @unlit13 TikToks since 14 Dec, 8 on @hideorscream, and the first 6 s of nine videos side by side; both channels). Replaces HONEST LIMIT above for newer videos: since 24 Dec views DO follow how many still watch at 6 s (rank correlation 0.9 over 17 videos; finishing the video 0.57).
- BEST: Kill-list Tattoo 353 views in 6 h (43% at 6 s, 30% finish, our record for both), Last Passenger 235 (39%), Dead Driver at the drive-through 211 (36%). WEAKEST of the same week: Freezer Lorry 49 (17%), Photo on the Roll 58 (27%), Launderette 61 (26%), Lift 64 (28%).
- WHY 1, AN UNFINISHED COUNT ON SCREEN: ten names crossed out and one left; a threat meter climbing to 9. The eye waits for it to finish. Give the first 6 s something you can read or count that isn't done yet (a list, a meter, a number going down), and let the story finish it.
- WHY 2, A WRONG PERSON WHO WANTS SOMETHING FROM YOU: all three best have a customer face to face. The weak ones have an object or a noise (a lorry, a photo, a bag, a drip) and nobody to be afraid of yet.
- WHY 3, THE SECOND LINE STAYS ON HIM: "He's got eleven names down his back. He wants the last one crossed out." The weak ones show a monster's face at 2-3 s and then start again with a wide shot and "I guard this lorry park", "I fix lifts". The scare is spent and the story restarts, so people leave. Never introduce the narrator or the place in line 2; say the job inside a later line.
- NOT THE REASON: "What if" or "What do you do when" openings (they're in both groups), more blood, or the clip being darker or brighter.
- @hideorscream, average seconds watched (Buffer list_posts with includeMetrics, averageTimeWatched; views there sat at 533-577 whatever people did, so judge by SECONDS, not views): El Silbon with the threat card 10.1 of 32 s, against Breathing 5.0, Door 26 4.1, Voice Upstairs 3.4 (all about 30 s). The 62 s ones: Dog at the Door 12.4, Seven Bags 9.9, Countdown 2 9.0, Countdown 1 8.2. So the card doubled the watching, but on only 85 viewers. Pisadeira with the card: 6.3 of 32 s on 76 viewers, so better than the plain 30 s ones but not double; Countdown 3: 6.6 s and 7 shares. Not proven yet, read the Draugen too. Dog and Bags open on two plain facts that can't both be true (the dog outside, the dog on your feet; six people, seven bags).
- TEST BEFORE VOICING, write the answers in NOTES: what is unfinished on screen at 0-6 s? Who wants what from you? Is line 2 still about the thing in line 1? One "no" = rewrite the opening.

CHAT SWAP (user, 27 Dec: "when you're using too much usage, just swap to a new chat and delete the old one by giving the new chat a note to just continue on where we're from"):
- When: at the end of a run or task, get_session shows used_tokens over 280,000, or the chat has gone through about a week of runs. Never in the middle of a video.
- How: 1) commit and push everything, and bring HANDOFF.md up to date (it is public: no keys, links with tokens or private details); 2) create_session with the same title, source_url of this repo, main, outcome_branch main, and a prompt that says: git pull --rebase, bash bootstrap.sh, read HANDOFF.md and the channel file, carry on; 3) make the same scheduled tasks for the new chat, then turn the old ones off (never both on); 4) archive the old chat, only when it is idle, has nothing unpushed and no finished video that exists only there. Archiving is the "delete" we have; it can be undone. 5) Tell the user in one line.
- A new chat starts from an old copy of the repo, so the compaction setting only loads after a restart: once its first turn is over, archive and unarchive it once. get_session must then show source "settings" and a threshold of about 300,000. If a chat says autocompact is thrashing, the window is too small.

LOOK 2 (27 Dec, from taxi part 2; use in every new video):
- `rim: ["#6b3510", "#1b3d78"]` in the scene's cfg gives characters a warm and a cool edge light (kit/Stage.tsx); with it `grade: { ky: [0, 0.09, 0.26, 0.56, 0.83, 0.95, 1], sat: [1.0, 1.14, 1.12] }` for brighter faces.
- Put a halo BEHIND a lit sign or a villain, never in front: in front it washes out the words. Light halos on phones and screens stay at 0.1 or less.
- Walls get real bricks (each its own colour), not lines. A still object in a shot should twitch. Hide one small thing to spot (eyes in a window, a second figure).
- Thumbnail: take the upright close-up of the face, not an upside-down or side one the words would cover.
- Change the video of a post that is still scheduled: `python3 scripts/swapvid.py <mp4> <id> <id>` (time, text and settings stay).
- voice/body.wav is not on GitHub (*.wav is ignored), so a new machine can redraw a video but not remix its sound. Same voice timing? Reuse the finished video's sound and add to it: see taxi2/remix.py.

MAKE SENSE, NOT EMPTY (user, 27 Dec, after watching that day's three videos: "make the videos make more sense. They seem a bit like just empty almost"; both channels; wins over LENGTH 30's word count and any older line that disagrees; length stays 28-32 s):
- WHAT WAS WRONG: the 30 s cuts kept the scares and dropped the links. Last Photo: we never hear who "me" is, and "he" turns up with no introduction. The Breathing: the rule is given but never used, and about 12 of 29 seconds show an empty bathroom or a closed door. Taxi 2: opens on "you chose B" for people who never saw part 1, and nobody says who he is or why he has keys.
- WORDS: 75-90, not 65. At most ONE silence of about 1.5 s, before the turn. The rest is story.
- FIVE THINGS a stranger must know by the end, each in plain words or an unmissable picture: 1) who I am and what I'm doing here (by 6 s, in half a line: "I drive a night taxi"); 2) what the thing is or does (one clear fact); 3) the rule or what it wants; 4) what I did about it, and that it went wrong; 5) why the ending follows from 1-4.
- LINKS: every line must join to the one before with "so", "but" or "because" (said or felt). If two lines only join with "and then", rewrite. Never "he", "it" or "the bag" before we know who or what that is. One mystery per video: anything not explained by the end and not the cliffhanger comes out.
- SERIES: part 2 and later must work alone. First 6 s: the danger now plus one line of what happened ("A man with no face got in my taxi, and he wants my address"). "You chose B" may come after that, never before.
- PICTURES: every shot shows what the line says, with somebody or something DOING something in it. No bare wall, closed door, empty room or flat colour as the main thing for more than 1.5 s in a row, or 3 s in the whole video. An empty place is allowed once, when emptiness IS the scare, and something in it must move.
- FILL THE FRAME: front, middle and back in every wide shot (something near the lens, the subject, a lived-in background), at least 5 things that belong there and tell us about the person or the danger. Under captions too. Sound the same: room tone plus one real sound per shot.
- TEST before voicing: read only the script and write one sentence: "X is ..., but ..., so ...". Can't? Rewrite. TEST before posting: a contact sheet with one frame a second, sound off. Say what is happening in each frame; count the empty ones (3 at most). Write both results in the video's POSTING text.
