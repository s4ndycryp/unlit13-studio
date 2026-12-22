# shad1 remake: the bathroom rendered directly in Cycles (no bake). Usage: python shad_bl.py <shot> <pose> <out.png> [res_y] [samples]
import sys, os, math
import bpy, mathutils
R = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(R, "bath.py")).read().split("# join, lightmap UVs")[0]
exec(src)
A = [a for a in sys.argv if a != "--"][-5:] if False else sys.argv[1:]
shot, pose, out = A[0], A[1], A[2]
RY = int(A[3]) if len(A) > 3 else 1920; SM = int(A[4]) if len(A) > 4 else 48
# better materials: glossy tiles, real mirror, dimmer warmer bulb pool, cooler fill
bpy.data.materials["mirror"].node_tree.nodes["Principled BSDF"].inputs["Metallic"].default_value = 1.0
bpy.data.materials["mirror"].node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.02
bpy.data.materials["tile"].node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.22
bpy.data.materials["floor"].node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.35
for o in bpy.data.objects:
    if o.type == "LIGHT" and o.data.type == "POINT": bulb = o; o.data.energy = 45; o.data.color = (1.0, 0.86, 0.7); o.data.shadow_soft_size = 0.012
    if o.type == "LIGHT" and o.data.type == "AREA": o.data.energy = 40
# the bulb itself: emissive glass, and the narrator's body (invisible to the camera, casts the shadow)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.045, location=B(0, 2.07, 0)); g = bpy.context.object
gm = bpy.data.materials.new("glow"); gm.use_nodes = True; nt = gm.node_tree; nt.nodes.remove(nt.nodes["Principled BSDF"]); e = nt.nodes.new("ShaderNodeEmission"); e.inputs[1].default_value = 30
nt.links.new(e.outputs[0], nt.nodes["Material Output"].inputs[0]); g.data.materials.append(gm); g.visible_shadow = False
sh = bpy.data.materials.new("sh")
def part(kind, c, r, h=0, rot=(0, 0, 0)):
    if kind == "s": bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=B(*c))
    else: bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=B(*c), rotation=rot)
    o = bpy.context.object; o.visible_camera = False; o.visible_glossy = False; o.data.materials.append(sh); return o
def limb(a, b, r):  # a capsule from a to b (three.js coords)
    A = mathutils.Vector(B(*a)); Bv = mathutils.Vector(B(*b)); d = Bv - A
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d.length, location=(A + Bv) / 2); o = bpy.context.object
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y"); o.visible_camera = False; o.visible_glossy = False
    part("s", b, r)
# figure: stands at the sink side, shadow thrown on the left wall (x -1.6). poses: idle, wave1, wave2, point, finger, tall, none
fx, fz = -1.12, -0.55; P = pose
def hand(w, d, spread=0.35, long=1.0):  # palm + four long fingers + thumb, fanning along direction d (unit, three.js)
    part("s", w, 0.045)
    for i, ang in enumerate((-1.5, -0.5, 0.5, 1.5)):
        a = ang * spread / 1.5; dz = d[2] * math.cos(a) - d[1] * math.sin(a) * 0 + math.sin(a) * 0.9 * (1 if d[1] > 0.5 else 1)
        tip = (w[0], w[1] + (d[1] * math.cos(a) + 0.0) * 0.16 * long, w[2] + (d[2] + math.sin(a)) * 0.08 * long + d[2] * 0.08 * long)
        limb(w, tip, 0.011)
    limb(w, (w[0], w[1] + 0.02, w[2] - 0.08), 0.013)
if P == "door2":  # two figures in the hall behind the door: their legs cut the strip of light under it; one has arms to the floor
    for o in bpy.data.objects:
        if o.type == "LIGHT" and o.data.type == "AREA": o.location = B(1.0, 0.2, 3.1); o.data.energy = 160; o.data.size = 0.15
    for cx, arm in ((0.78, 0), (1.18, 1)):
        limb((cx - 0.07, 0.0, 1.72), (cx - 0.07, 0.9, 1.72), 0.055); limb((cx + 0.07, 0.0, 1.72), (cx + 0.07, 0.9, 1.72), 0.055)
        if arm: limb((cx + 0.13, 1.3, 1.75), (cx + 0.15, 0.0, 1.68), 0.022); limb((cx - 0.13, 1.3, 1.75), (cx - 0.15, 0.0, 1.68), 0.022)
elif P != "none":
    tall = 1.3 if P in ("tall", "point", "finger") else 1.0
    def Y(y): return y * tall
    hd = part("s", (fx, Y(1.6), fz), 0.105); hd.scale = (1.0, 0.9, 1.18)
    limb((fx, Y(1.6) - 0.06, fz), (fx, Y(1.38), fz), 0.055)  # neck
    sh_ = part("s", (fx, Y(1.33), fz), 0.1); sh_.scale = (0.9, 2.0, 0.75)  # shoulders (wide along z)
    limb((fx, Y(1.3), fz), (fx, Y(0.92), fz), 0.15); limb((fx, Y(0.95), fz), (fx, Y(0.8), fz), 0.14)
    limb((fx, Y(0.85), fz - 0.09), (fx, 0.0, fz - 0.11), 0.06); limb((fx, Y(0.85), fz + 0.09), (fx, 0.0, fz + 0.11), 0.06)
    sz = fz + 0.19; S0 = (fx, Y(1.33), sz)
    limb((fx, Y(1.33), fz - 0.19), (fx + 0.1, Y(1.05), fz - 0.28), 0.04); limb((fx + 0.1, Y(1.05), fz - 0.28), (fx + 0.15, Y(1.3), fz - 0.12), 0.035)
    if P in ("idle", "tall", "light"): limb(S0, (fx, Y(1.05), sz + 0.03), 0.04); limb((fx, Y(1.05), sz + 0.03), (fx, Y(0.8), sz + 0.04), 0.035)
    elif P in ("wave1", "wave2"):
        e = (fx, Y(1.45), sz + 0.25); w = (fx, Y(1.78), sz + (0.38 if P == "wave1" else 0.2))
        limb(S0, e, 0.04); limb(e, w, 0.035); hand(w, (0, 0.9, 0.45 if P == "wave1" else -0.1), 0.5, 1.4)
    elif P == "point": e = (fx, Y(1.38), sz + 0.32); w = (fx, Y(1.4), sz + 0.62); limb(S0, e, 0.04); limb(e, w, 0.035); limb(w, (fx, Y(1.41), sz + 0.86), 0.013); part("s", w, 0.045)
    elif P == "finger": e = (fx, Y(1.42), sz + 0.22); w = (fx, Y(1.72), sz + 0.28); limb(S0, e, 0.04); limb(e, w, 0.035); part("s", w, 0.045); limb(w, (fx, Y(1.98), sz + 0.29), 0.013)
# camera: per-shot pos/look (three.js coords relative to the room) and vertical fov
CAM = {"wide": ((1.25, 1.55, 1.3), (-0.6, 1.1, -0.8), 58), "wall": ((0.7, 1.3, 1.1), (-1.58, 1.35, -0.45), 52), "wall2": ((0.2, 1.4, 0.6), (-1.58, 1.3, -0.75), 52),
       "bulb": ((0.6, 0.45, 0.8), (-1.58, 1.6, -0.75), 62), "drip": ((0.25, 1.1, -0.6), (0.1, 0.8, -1.35), 46), "door": ((0.4, 1.2, -0.2), (1.0, 0.9, 1.5), 50),
       "doorlow": ((0.8, 0.35, -0.6), (1.0, 0.0, 1.3), 58), "mirror": ((0.15, 1.6, -0.55), (0.0, 1.6, -1.45), 44), "top": ((0.9, 1.9, 0.1), (1.0, 0.0, 1.0), 62)}
pos, look, fov = CAM[shot]
if P == "light":
    for o in bpy.data.objects:
        if o.type == "LIGHT" and o.data.type == "POINT": o.data.energy = 110
if P == "tall":
    for o in bpy.data.objects:
        if o.type == "LIGHT" and o.data.type == "POINT": o.data.energy = 30
bpy.ops.object.camera_add(location=B(*pos)); cam = bpy.context.object; sc.camera = cam
d = mathutils.Vector(B(*look)) - mathutils.Vector(B(*pos)); cam.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
cam.data.sensor_fit = "VERTICAL"; cam.data.angle = math.radians(fov); cam.data.clip_start = 0.02
sc.render.resolution_y = RY; sc.render.resolution_x = RY * 9 // 16; sc.cycles.samples = SM; sc.cycles.use_denoising = True
sc.cycles.max_bounces = 6; sc.view_settings.view_transform = "AgX"
for lk in ("AgX - Punchy", "Punchy"):
    try: sc.view_settings.look = lk; break
    except Exception: pass
sc.view_settings.exposure = -0.9
sc.render.filepath = out; sc.render.image_settings.file_format = "PNG"
bpy.ops.render.render(write_still=True)
