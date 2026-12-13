# Daily auto-post routine (unlit13)
Accounts (Windsor.ai): youtube account 158893, tiktok_organic account _000t6w7nsbBSCend53x_FpK9EHwmZn8ov0L.
Public video host: github.com/s4ndycryp/unlit13-videos (commit the mp4, URL https://raw.githubusercontent.com/s4ndycryp/unlit13-videos/main/<file>.mp4).
Steps: take the first idea in IDEAS.txt (if empty, invent an original horror idea in the proven format: scare + words on frame 0, A/B dilemma end).
Make it like mom1 (copy the closest engine in src/videos/, free Qwen voices, 2K render in 3 chunks, audio, captions, hook, assemble with limiter),
review the stills + final contact sheet + whisper check, fix real problems.
Push the mp4 to unlit13-videos, upload to YouTube private with publish_at 18:30 Europe/London, schedule a one-off at 18:30 UK to post to TikTok
(create_video_post, caption with hashtags), pin nothing automatically (no API), update IDEAS.txt DONE + POSTING_<name>.txt, commit + push unlit13-studio.
Rules: over 60 s, no bells, no Part N banner, word-by-word captions, end card <= 5 s, villains scary, no copying other channels' characters.
If anything fails (render crash, upload refused), don't post a broken video: tell the user what failed.
Skip rule: if IDEAS.txt DONE already has a line dated today (a video made early and already scheduled for today), make nothing new; just check that day's posts went out.
Reuse: engines live in src/videos/<name>/ (ring1 = detailed night bedroom + landing + phone call screens; mom1 = flat + peephole; hide3 = old house).

2026-12-13 18:30: TikTok refused raw.githubusercontent.com URLs (not a verified domain) for both the 3AM Call and Don't Open the Door,
and Windsor's free plan allows 1 YouTube upload a day (resets midnight Pacific = 08:00 UK). The user posts TikTok by hand from the sent files.
Until Windsor answers support ticket 71871896 (verified upload location / FILE_UPLOAD for TikTok): skip the TikTok API call,
send the user the mp4 + TikTok caption to post by hand, and keep YouTube on Windsor (1 upload a day).

2026-12-13 look change (user chose it): captions, punch words and the A/B end card come from HyperFrames, not ASS/Remotion.
Each project needs <proj>/hf.json (words, hook, dur, vend, phone ranges, embeds, q/a/b); assemble runs
`python3 scripts/hf_overlay.py <proj> body` and `... hook` and overlays out/<proj>/ov_*.mov. Do not draw A/B chips in Short.tsx.
Keep captions at y 1180 (1080 scale) or higher: lower sits in TikTok/Shorts' button zone.

2026-12-13 tools added (setup script on the Default environment reinstalls them in every new session):
- Idea pick: if the network allows it, use last30days / social-media-skills (OpenShortForm) to check what horror shorts are trending
  this month before choosing from IDEAS.txt; otherwise pick from IDEAS.txt as before. Never copy another channel's characters.
- QA: watch-for-me can "watch" the finished mp4 (local speech-to-text + keyframes) as a second opinion on pacing and hook.
- Cover: follow frontend-design (one deliberate visual direction, real text only) for brand/cover*.html; screenshot it with
  agent-browser (AGENT_BROWSER_EXECUTABLE_PATH is set) and look before sending.
- Overlay styles: reelstyles-free kits are available for HyperFrames looks; keep the red-sweep captions unless the user asks.
- TikTok posting: rizamo / kreatix are installed but need the user's sign-in and may be paid; do not use until the user approves.
- grill-me: only when the user asks to stress-test a plan.

BUFFER (2026-12-13): finished, unposted videos wait in BUFFER.txt (one line: date to post | mp4 | POSTING file).
Daily run: if BUFFER.txt has a line for today, post that one (YouTube private + publish_at 18:30, TikTok pack to the user)
and make nothing new. If the buffer has fewer than 2 videos after that, make the next idea and add it to the buffer.

## TikTok via Zernio (2026-12-13, replaces posting TikTok by hand)
Free plan (2 accounts: TikTok @unlit13 + YouTube @unlit13-stories). Key is a network secret on zernio.com (proxy adds it; never put it in files).
- Accounts: GET https://zernio.com/api/v1/accounts. TikTok accountId 6b1f224b3328a9865e342c6f, YouTube 6b1f2281d832c4ceeff53e1e.
- Upload: POST /api/v1/media/presign {"filename","contentType":"video/mp4"} -> PUT the file to uploadUrl -> use publicUrl.
- Post: POST /api/v1/posts {content, platforms:[{platform:"tiktok",accountId}], mediaItems:[{type:"video",url}], scheduledFor (UTC ISO), tiktokSettings:{privacy_level:"PUBLIC_TO_EVERYONE", allow_comment/duet/stitch:true, commercial_content_type:"none", content_preview_confirmed:true, express_consent_given:true, media_type:"video", auto_add_music:false, video_made_with_ai:false}}.
- YouTube still goes through Windsor (1/day). Zernio can also post YouTube (title <=100, visibility public) if Windsor fails.
- Scheduled: The 3AM Call TikTok, post 6b1f2615e35550792cd63126, 2026-12-14 18:30 UK.
