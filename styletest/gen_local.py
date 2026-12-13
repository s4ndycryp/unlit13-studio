"""Style test: dark illustrated look with SDXL-Turbo on CPU (free, local). Same style tail on every prompt."""
import torch, time, sys
from diffusers import AutoPipelineForText2Image
torch.set_num_threads(4)
STYLE = "dark horror graphic novel art, bold ink linework, painted, cinematic, deep black shadows, sickly green light, film grain"
P = {
 "s1": "a long narrow apartment hallway at night, all the doors hanging wide open showing dark rooms, flickering fluorescent ceiling lights, worn green carpet, red number 13 on the wall, empty, one-point perspective",
 "s2": "close-up portrait of a frightened young man, 24, messy dark hair, teal hoodie, sweat on his face, lit from below in a dark hallway, eyes wide",
 "s3": "an elderly Black woman with grey hair in a white headscarf and round glasses, purple cardigan, standing at the far end of a dark apartment hallway, with a fixed unnaturally wide grin and dead staring eyes, waving slowly, eerie, backlit in shadow",
 "s4": "extreme close-up of an elderly Black woman's face, white headscarf, round glasses reflecting light, impossibly wide smile, eyes completely still, deep shadows",
}
pipe = AutoPipelineForText2Image.from_pretrained("stabilityai/sdxl-turbo", torch_dtype=torch.bfloat16, variant="fp16")
for k in (sys.argv[1:] or P):
    t = time.time()
    for sd in (7, 21):
     img = pipe(prompt=f"{STYLE}. {P[k]}", num_inference_steps=4, guidance_scale=0.0, width=576, height=1024,
               generator=torch.Generator().manual_seed(sd)).images[0]
     img.save(f"{k}_{sd}.png"); print(k, round(time.time() - t, 1), flush=True)
print("GEN_DONE")
