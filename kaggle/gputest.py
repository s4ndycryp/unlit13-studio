# Kaggle GPU check: download Blender, time one 1440x2560 frame in Cycles (GPU) and Eevee.
import subprocess, time, os, urllib.request, tarfile
print(subprocess.run("nvidia-smi --query-gpu=name,memory.total --format=csv", shell=True, capture_output=True, text=True).stdout)
U = "https://download.blender.org/release/Blender4.2/blender-4.2.3-linux-x64.tar.xz"
t = time.time(); urllib.request.urlretrieve(U, "/tmp/b.tar.xz"); tarfile.open("/tmp/b.tar.xz").extractall("/tmp"); print("download", round(time.time() - t), "s")
B = "/tmp/blender-4.2.3-linux-x64/blender"
open("/tmp/t.py", "w").write('''
import bpy,time,sys
sc=bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
bpy.ops.mesh.primitive_plane_add(size=10)
for x in (-1,1): bpy.ops.mesh.primitive_monkey_add(location=(x,0,1)); bpy.ops.object.shade_smooth()
bpy.ops.object.light_add(type="AREA",location=(0,-2,3)); bpy.context.object.data.energy=400
bpy.ops.object.camera_add(location=(0,-6,2),rotation=(1.35,0,0)); sc.camera=bpy.context.object
sc.render.resolution_x,sc.render.resolution_y=1440,2560
eng=sys.argv[-1]; sc.render.engine=eng
if eng=="CYCLES":
    p=bpy.context.preferences.addons["cycles"].preferences; p.compute_device_type="OPTIX"; p.get_devices()
    for d in p.devices: d.use=True
    sc.cycles.device="GPU"; sc.cycles.samples=64; sc.cycles.use_denoising=True
sc.render.filepath="/kaggle/working/t_"+eng+".png"
for i in range(2):
    t=time.time(); bpy.ops.render.render(write_still=True); print("FRAME",eng,i,round(time.time()-t,2),"s")
''')
for eng in ("CYCLES", "BLENDER_EEVEE_NEXT"):
    r = subprocess.run([B, "-b", "-P", "/tmp/t.py", "--", eng], capture_output=True, text=True)
    print("\n".join(l for l in (r.stdout + r.stderr).splitlines() if "FRAME" in l or "rror" in l)[-800:])
