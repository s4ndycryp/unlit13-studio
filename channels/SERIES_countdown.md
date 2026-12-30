# THE COUNTDOWN: the continuing story that runs FIRST on @hideorscream (user, 26 Dec 22:11: "do the highest viewed one")
LENGTH: 28-32 s an episode (user, 27 Dec). Each night below holds more than fits: keep the HOOK, the RULE or the ONE strongest beat, the CLIFF and the last line, and drop the rest.
Episode 1 is already out (The Countdown in the Kitchen, count1, 572 views on 26 Dec, the most on the account). Four more: 28, 29, 30, 31 Dec, 18:30 TikTok (user posts it), 20:30 YouTube. SEVEN KNOCKS moves to 1-7 Jan, same slot.

RULES FOR EVERY EPISODE
- A stranger must understand it alone: most viewers won't have seen episode 1. The hook is tonight's scare; the past is ONE spoken sentence of 10 words or fewer, after the slam. No "Part N", no recap montage.
- HOOK 2 in AUTOPOST.md: first line 6-9 words, slam by 2.9 s, movement in frame 0. Place stamp: "THE COUNTDOWN / 2:14 AM" (the time moves on each night).
- Ends on the cliffhanger, HIDE or SCREAM (3 s), then one last spoken line that gives a reason to come back.
- Reuse the flat, the wardrobe, YOU and the kitchen thing from src/videos/count1. New drawings only for Mara (episode 2) and its new eyes (episode 4). Real sounds, no growls, as always.
- VOTES: if 3 or more people pick HIDE or SCREAM, thank them in the next caption. Never invent votes.

WHAT IS REALLY GOING ON (never explained in one go): it is playing hide and seek. The thing in the kitchen is the seeker. It is blind and only looks where it hears you. The one in the wardrobe who whispered "two" was never hunting you: she is hiding from it too. Mara lived in this flat before you.

2 | 28 Dec | HOOK "Something in your wardrobe just whispered: one." | A cold hand closes over your mouth, to keep you quiet. The seeker stands on the other side of the door, listening. It sniffs along the gap, and leaves. Mara lets go. She has a key to your flat round her neck. RULE: it can't take you while you're silent. | CLIFF: in the kitchen the count starts again, from twenty. This time it's in your voice. | LAST LINE: "Tomorrow, you find out how it learned it."
3 | 29 Dec | HOOK "It's counting again. This time, in your voice." | RULE: never hide in the same place twice. Mara lifts a floorboard; underneath are scratch marks, one for every night she has hidden, too many to count. It walks right over you. Dust falls, and you mustn't cough. It learns a voice from every sound you make. | CLIFF: your phone rings in the kitchen. It answers, as you: "Yes, Mum. Come round." | LAST LINE: "She only lives five minutes away."
4 | 30 Dec | HOOK "Your mum's at the door. It invited her." | She calls your name in the hall, and it turns towards her. You can stay silent and safe, or make a noise and bring it to you. You drop a saucepan. Mum runs. | CLIFF: it stops in front of you, and for the first time it opens its eyes. They're yours. | LAST LINE: "Tomorrow, it finishes counting."
5 | 31 Dec | HOOK "There's one way to win. You start counting." | Whoever counts is the seeker, and everyone else has to hide. So you close your eyes and count from twenty, out loud. Its footsteps run away from you. At zero the flat is silent, the sun comes up, and Mara walks out of the front door. You search every room and never find it. | END, no vote card: "You never found it. So it's still hiding. When did you last look inside your wardrobe?"

DOES IT WORK? Judge on 2 Jan: followers gained and views per episode against the single stories of the same days. If episodes 3 and 4 both get under half of episode 1's views, tell the user plainly before starting Seven Knocks.

MADE: episode 2 = count2 (countdown_2.mp4). In it YOU whispered to Mara ("how long have you been in here?"), so it learned your voice; the last line is "Tomorrow, you find out what it wants your voice for." So episode 3 opens on the voice and goes to the phone call. For 3-5: copy count2 (Count2.tsx, make.py, poses.py). The rooms are src/videos/kit/flat10.ts; Mara's cards are m_scare, m_calm, m_side, m_fear, m_sad, m_whisper; make.py already has the count in your voice.

MADE: episode 3 = count3 (countdown_3.mp4). Ends with Mum's message "On my way, love! x" and "She only lives five minutes away." So episode 4 opens with Mum at the door. New cards there: v_phone, v_phoneO, v_phoneG, y_ring, y_text, soleL, soleR; the space under the floor is in Count3.tsx.

MADE: episode 4 = count4 (countdown_4.mp4). Mum got away safely because you screamed "run!". It tore up the floor over you and Mara and opened its eyes for the first time; they are YOUR eyes, so now it can see. Episode 5 starts there: hiding and silence no longer work, so "There's one way to win. You start counting." It must work alone, so say in one line that it can see now. New cards: f_eye, f_eyeH, f_eyeO, v_eye (it with your eyes), u_look, u_call, u_shock, u_run (Mum), y_me, y_shock, y_scream (you, green eyes). The front hall and the torn floor are in Count4.tsx.

MADE: episode 5 = count5 (countdown_5.mp4), the end. THE SERIES IS FINISHED. The counter on screen runs 20 to 0; while you count it creeps up behind you, then runs to hide. No vote card. The morning hall is src/videos/kit/fronthall.ts.
