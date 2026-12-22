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
# set dressing (nothing sits between the bulb and the left wall, so the shadow stays clean)
def nm(n, h, rough=0.5, metal=0.0): M[n] = mat(n, s_(h), rough=rough, metal=metal)
s_ = s
for n, h, r in (("amber", "#8a4a12", 0.15), ("teal", "#2f6f72", 0.3), ("pink", "#c9728a", 0.35), ("cream", "#d9cfb4", 0.4), ("wood", "#5a3a22", 0.6), ("dark", "#1a1a1a", 0.5), ("paper", "#e9e6de", 0.95)): nm(n, h, r)
def tube(a, b, r, m):
    A_ = mathutils.Vector(B(*a)); Z = mathutils.Vector(B(*b)); d_ = Z - A_
    bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=r, depth=d_.length, location=(A_ + Z) / 2); o = bpy.context.object
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d_.to_track_quat("Z", "Y"); o.data.materials.append(M[m])
box((0.5, 1.36, -1.5), (1.0, 1.385, -1.37), "wood")  # shelf with bottles
for x, h, r, m in ((0.57, 0.19, 0.032, "amber"), (0.66, 0.14, 0.04, "teal"), (0.76, 0.22, 0.028, "cream"), (0.85, 0.11, 0.035, "pink"), (0.93, 0.16, 0.026, "teal")):
    cyl((x, 1.385, -1.43), r, h, m); cyl((x, 1.385 + h, -1.43), r * 0.45, 0.03, "dark")
for y in (0.0,):  # skirting
    box((-1.6, y, -1.5), (-1.588, y + 0.09, 1.5), "white", 0.003); box((-1.6, y, -1.5), (1.6, y + 0.09, -1.488), "white", 0.003); box((1.588, y, -1.5), (1.6, y + 0.09, 1.5), "white", 0.003)
for a, b in (((-0.4, 1.95, -1.42), (0.4, 1.98, -1.39)), ((-0.4, 1.22, -1.42), (0.4, 1.25, -1.39)), ((-0.43, 1.22, -1.42), (-0.4, 1.98, -1.39)), ((0.4, 1.22, -1.42), (0.43, 1.98, -1.39))): box(a, b, "wood", 0.006)  # mirror frame
tube((-0.06, 0.8, -1.28), (-0.06, 0.45, -1.28), 0.022, "chrome"); tube((-0.06, 0.45, -1.28), (-0.06, 0.45, -1.5), 0.022, "chrome"); tube((0.2, 0.0, -1.46), (0.2, 0.8, -1.46), 0.012, "chrome")
for x in (-0.1, 0.1): cyl((x, 0.9, -1.42), 0.022, 0.045, "chrome"); box((x - 0.035, 0.945, -1.425), (x + 0.035, 0.957, -1.415), "chrome", 0); box((x - 0.005, 0.945, -1.455), (x + 0.005, 0.957, -1.385), "chrome", 0)
box((-0.3, 0.9, -1.2), (-0.2, 0.93, -1.13), "pink", 0.012); cyl((-0.33, 0.9, -1.38), 0.028, 0.15, "cream"); cyl((-0.33, 1.05, -1.38), 0.008, 0.05, "dark")
cyl((0.0, 0.903, -1.27), 0.022, 0.004, "dark")
for i in range(9): box((1.5, 0.14, -0.08 + i * 0.066), (1.56, 0.54, -0.04 + i * 0.066), "white", 0.012)  # radiator
tube((1.53, 0.17, -0.1), (1.53, 0.17, 0.54), 0.018, "white"); tube((1.53, 0.51, -0.1), (1.53, 0.51, 0.54), 0.018, "white"); tube((1.55, 0.0, 0.52), (1.55, 0.17, 0.52), 0.011, "chrome")
tube((1.6, 0.68, -0.72), (1.5, 0.68, -0.72), 0.008, "chrome"); tube((1.51, 0.68, -0.8), (1.51, 0.68, -0.66), 0.055, "paper")
box((1.04, 0.46, -1.3), (1.41, 0.475, -0.87), "white", 0.006); box((1.18, 0.75, -1.43), (1.27, 0.765, -1.36), "chrome", 0.004)
box((0.44, 1.14, 1.485), (0.52, 1.22, 1.5), "cream", 0.004); box((0.465, 1.165, 1.475), (0.495, 1.2, 1.487), "white", 0.003)
for i in range(6): box((-0.95, 2.485, -0.95 + i * 0.04), (-0.7, 2.5, -0.925 + i * 0.04), "cab", 0)
def grime(name, dark=0.55, sc_=2.2, bump=0.0):
    m = bpy.data.materials[name]; nt = m.node_tree; p = nt.nodes["Principled BSDF"]; inp = p.inputs["Base Color"]
    tc = nt.nodes.new("ShaderNodeTexCoord"); no = nt.nodes.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = sc_; no.inputs["Detail"].default_value = 9; no.inputs["Roughness"].default_value = 0.68
    nt.links.new(tc.outputs["Object"], no.inputs["Vector"]); r = nt.nodes.new("ShaderNodeMapRange"); r.inputs[1].default_value = 0.38; r.inputs[2].default_value = 0.62; r.inputs[3].default_value = dark; r.inputs[4].default_value = 1.0
    nt.links.new(no.outputs["Fac"], r.inputs[0]); mx = nt.nodes.new("ShaderNodeVectorMath"); mx.operation = "SCALE"; nt.links.new(r.outputs[0], mx.inputs["Scale"])
    if inp.is_linked: src_ = inp.links[0].from_socket; nt.links.new(src_, mx.inputs[0])
    else: mx.inputs[0].default_value = tuple(inp.default_value)[:3]; src_ = None
    nt.links.new(mx.outputs[0], inp)
    if bump:
        bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump; bp.inputs["Distance"].default_value = 0.006
        if src_: nt.links.new(src_, bp.inputs["Height"])
        else: nt.links.new(no.outputs["Fac"], bp.inputs["Height"])
        nt.links.new(bp.outputs["Normal"], p.inputs["Normal"])
grime("tile", 0.62, 1.7, 0.8); grime("floor", 0.55, 2.5, 0.8); grime("ceil", 0.6, 1.2, 0.25); grime("door", 0.7, 3.0, 0.15); grime("white", 0.8, 5.0); grime("towel", 0.6, 60, 0.6); grime("bmat", 0.4, 45, 1.0)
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
    for k in range(26):  # ragged hair, ears
        a_ = k * 2.39996; u = (k + 0.5) / 26; rr = 0.1 * math.sin(math.acos(1 - u * 1.25))
        part("s", (fx + rr * math.cos(a_), Y(1.6) + 0.125 * (1 - u * 1.25) + 0.004 * (k % 3), fz + rr * math.sin(a_)), 0.022 + 0.008 * (k % 3 == 0))
    for dz_ in (-0.1, 0.1): part("s", (fx, Y(1.59), fz + dz_), 0.022)
    for dz_ in (-0.11, 0.11): limb((fx - 0.04, 0.03, fz + dz_), (fx + 0.11, 0.03, fz + dz_), 0.045)
    limb((fx, Y(1.6) - 0.06, fz), (fx, Y(1.38), fz), 0.055)  # neck
    sh_ = part("s", (fx, Y(1.33), fz), 0.1); sh_.scale = (0.9, 2.0, 0.75)  # shoulders (wide along z)
    limb((fx, Y(1.3), fz), (fx, Y(0.92), fz), 0.15); limb((fx, Y(0.95), fz), (fx, Y(0.8), fz), 0.14)
    limb((fx, Y(0.85), fz - 0.09), (fx, 0.0, fz - 0.11), 0.06); limb((fx, Y(0.85), fz + 0.09), (fx, 0.0, fz + 0.11), 0.06)
    sz = fz + 0.19; S0 = (fx, Y(1.33), sz)
    limb((fx, Y(1.33), fz - 0.19), (fx + 0.1, Y(1.05), fz - 0.28), 0.04); limb((fx + 0.1, Y(1.05), fz - 0.28), (fx + 0.15, Y(1.3), fz - 0.12), 0.035)
    if P in ("idle", "tall", "light"): limb(S0, (fx, Y(1.05), sz + 0.03), 0.04); limb((fx, Y(1.05), sz + 0.03), (fx, Y(0.8), sz + 0.04), 0.035)
    elif P in ("wave1", "wave2", "wave3"):
        e = (fx, Y(1.45), sz + 0.25); w = (fx, Y(1.78), sz + {"wave1": 0.38, "wave2": 0.2, "wave3": 0.29}[P])
        limb(S0, e, 0.04); limb(e, w, 0.035); hand(w, (0, 0.9, {"wave1": 0.45, "wave2": -0.1, "wave3": 0.18}[P]), 0.5, 1.4)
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
