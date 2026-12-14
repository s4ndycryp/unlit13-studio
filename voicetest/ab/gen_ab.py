# Voice A/B: same 4 lines, B = Chatterbox cloning a real human reader, C = Kokoro, D = edge-tts (if reachable)
import sys, os, torch, soundfile as sf, numpy as np
O = "/home/user/shorts/voicetest/ab"; REF = "/home/user/shorts/voicetest/ref/human_ref.wav"
L = {"hook": "You're falling. To you, it takes a second. To everyone watching, you never land.",
     "l03": "The station radios you. Their voices sound deeper. Slower.",
     "l04": "Real fact: to someone watching, you would slow down, turn red and fade at the edge forever.",
     "l13": "You took so long."}
which = sys.argv[1]
if which == "B":
    from chatterbox.tts import ChatterboxTTS
    torch.set_num_threads(4); m = ChatterboxTTS.from_pretrained(device="cpu")
    for k, t in L.items():
        torch.manual_seed(3); w = m.generate(t, audio_prompt_path=REF, exaggeration=0.85 if k == "l13" else 0.5, cfg_weight=0.5)
        sf.write(f"{O}/B_{k}.wav", w.squeeze(0).numpy(), m.sr); print("B", k, flush=True)
if which == "C":
    from kokoro import KPipeline
    p = KPipeline(lang_code="b")  # British English
    for k, t in L.items():
        a = np.concatenate([np.asarray(x[2]) for x in p(t, voice="bm_george", speed=0.95)]); sf.write(f"{O}/C_{k}.wav", a, 24000); print("C", k, flush=True)
if which == "D":
    import asyncio, certifi; certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
    import edge_tts
    async def go():
        for k, t in L.items(): await edge_tts.Communicate(t, "en-GB-RyanNeural", rate="-5%", proxy=os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")).save(f"{O}/D_{k}.mp3"); print("D", k, flush=True)
    asyncio.run(go())
print("DONE", which)
