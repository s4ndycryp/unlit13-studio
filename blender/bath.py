# Builds the shad1 bathroom in Blender, bakes its lighting into one texture, exports public/bake/bath.glb.
# Coordinates are written in three.js space (x, y up, z) relative to BATH and mapped to Blender (x, -z, y).
import bpy, sys, os
R = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(R, "..", "public", "bake")
SAMPLES = int(os.environ.get("BAKE_SAMPLES", "96")); RES = int(os.environ.get("BAKE_RES", "2048"))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = SAMPLES
B = lambda x, y, z: (x, -z, y)
def mat(name, col=None, img=None, scale=1.0, rough=0.6, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; p = nt.nodes["Principled BSDF"]
    p.inputs["Roughness"].default_value = rough; p.inputs["Metallic"].default_value = metal
    if img:
        t = nt.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(os.path.join(R, img)); t.projection = "BOX"; t.projection_blend = 0.05
        tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (scale,) * 3
        nt.links.new(tc.outputs["Object"], mp.inputs["Vector"]); nt.links.new(mp.outputs["Vector"], t.inputs["Vector"]); nt.links.new(t.outputs["Color"], p.inputs["Base Color"])
    else: p.inputs["Base Color"].default_value = (*col, 1)
    return m
s = lambda h: tuple((int(h[i:i + 2], 16) / 255) ** 2.2 for i in (1, 3, 5))
M = dict(tile=mat("tile", img="tile.png", scale=0.625), floor=mat("floor", img="floor.png", scale=0.83), ceil=mat("ceil", s("#c8c4bc")),
         white=mat("white", s("#f0f0ec"), rough=0.25), chrome=mat("chrome", s("#c0c4c8"), rough=0.2, metal=1.0), door=mat("door", s("#e8e2d4")),
         basin=mat("basin", s("#b8c0c8"), rough=0.2), cab=mat("cab", s("#e4e4e0")), mirror=mat("mirror", s("#7c8894"), rough=0.05),
         mug=mat("mug", s("#3a8ad8")), brush=mat("brush", s("#e74c3c")), towel=mat("towel", s("#8a5aa0"), rough=0.9), bmat=mat("bmat", s("#5a8a6a"), rough=0.9),
         flex=mat("flex", s("#202020")))
objs = []
def box(a, b, m, bev=0.008):
    lo = [min(a[i], b[i]) for i in range(3)]; hi = [max(a[i], b[i]) for i in range(3)]
    c = [(lo[i] + hi[i]) / 2 for i in range(3)]; d = [hi[i] - lo[i] for i in range(3)]
    bpy.ops.mesh.primitive_cube_add(size=1, location=B(*c)); o = bpy.context.object; o.scale = (d[0], d[2], d[1])
    bpy.ops.object.transform_apply(scale=True)
    if bev and min(d) > 3 * bev: bm = o.modifiers.new("b", "BEVEL"); bm.width = bev; bm.segments = 2; bpy.ops.object.modifier_apply(modifier="b")
    o.data.materials.append(M[m]); objs.append(o); return o
def cyl(c, r, h, m):
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=r, depth=h, location=B(c[0], c[1] + h / 2, c[2])); o = bpy.context.object
    o.data.materials.append(M[m]); objs.append(o)
H = 2.5
box((-1.7, -0.1, -1.6), (1.7, 0, 3.2), "floor", 0); box((-1.7, H, -1.6), (1.7, H + 0.1, 1.6), "ceil", 0)
box((-1.7, 0, -1.6), (1.7, H, -1.5), "tile", 0); box((-1.7, 0, -1.5), (-1.6, H, 1.5), "tile", 0); box((1.6, 0, -1.5), (1.7, H, 1.5), "tile", 0)
box((-1.7, 0, 1.5), (0.6, H, 1.6), "tile", 0); box((1.4, 0, 1.5), (1.7, H, 1.6), "tile", 0); box((0.6, 2.05, 1.5), (1.4, H, 1.6), "tile", 0)
box((0.62, 0.025, 1.52), (1.38, 2.04, 1.57), "door"); cyl((0.72, 1.0, 1.49), 0.025, 0.04, "chrome")
for a, b in [((0.56, 0, 1.49), (0.62, 2.1, 1.6)), ((1.38, 0, 1.49), (1.44, 2.1, 1.6)), ((0.56, 2.04, 1.49), (1.44, 2.1, 1.6))]: box(a, b, "white")
box((-0.15, 0, -1.5), (0.15, 0.78, -1.3), "white"); box((-0.4, 0.78, -1.5), (0.4, 0.9, -1.05), "white", 0.02); box((-0.3, 0.86, -1.42), (0.3, 0.905, -1.12), "basin", 0)
cyl((0, 0.9, -1.42), 0.02, 0.14, "chrome"); box((-0.02, 1.02, -1.42), (0.02, 1.04, -1.3), "chrome", 0)
box((-0.4, 1.25, -1.5), (0.4, 1.95, -1.42), "cab"); box((-0.36, 1.29, -1.42), (0.36, 1.91, -1.41), "mirror", 0)
cyl((0.28, 0.905, -1.38), 0.035, 0.1, "mug"); box((0.27, 1.0, -1.39), (0.29, 1.12, -1.37), "brush", 0)
box((1.0, 0, -1.5), (1.45, 0.75, -1.3), "white", 0.02); box((1.03, 0, -1.3), (1.42, 0.42, -0.85), "white", 0.03); box((1.02, 0.42, -1.32), (1.43, 0.46, -0.83), "white", 0.01)
box((1.58, 1.1, -0.2), (1.6, 1.13, 0.6), "chrome", 0); box((1.55, 0.6, -0.1), (1.58, 1.12, 0.5), "towel")
box((-0.4, 0, -0.95), (0.6, 0.015, -0.35), "bmat", 0); box((-0.005, 2.1, -0.005), (0.005, H, 0.005), "flex", 0)
# lights: the bare bulb, and the warm hall light behind the door gap
bpy.ops.object.light_add(type="POINT", location=B(0, 2.0, 0)); L = bpy.context.object.data; L.energy = 60; L.shadow_soft_size = 0.04; L.color = (0.9, 0.92, 1.0)
bpy.ops.object.light_add(type="AREA", location=B(1.0, 0.02, 1.75), rotation=(1.5708, 0, 0)); L = bpy.context.object.data; L.energy = 25; L.size = 0.8; L.color = (1.0, 0.75, 0.45)
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[1].default_value = 0.0
# join, lightmap UVs, bake diffuse (direct + indirect, with colour)
bpy.ops.object.select_all(action="DESELECT")
for o in objs: o.select_set(True)
bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); J = bpy.context.object; J.name = "bath"
uv = J.data.uv_layers.new(name="bake"); J.data.uv_layers.active = uv
bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.004); bpy.ops.object.mode_set(mode="OBJECT")
import numpy as np
def bake(passes):
    im = bpy.data.images.new("b" + passes, RES, RES, float_buffer=True, alpha=True); im.generated_color = (0, 0, 0, 0)
    for m in J.data.materials:
        n = m.node_tree.nodes.new("ShaderNodeTexImage"); n.image = im; m.node_tree.nodes.active = n
    bk = sc.render.bake; bk.use_pass_direct = bk.use_pass_indirect = True; bk.use_pass_color = passes == "lc"; bk.margin = 8
    if passes == "c": bk.use_pass_direct = bk.use_pass_indirect = False; bk.use_pass_color = True
    bpy.ops.object.bake(type="DIFFUSE")
    return np.array(im.pixels[:], dtype=np.float32).reshape(RES, RES, 4)
light = bake("l"); col = bake("c")
# light is soft: smooth it inside each UV island only (normalised blur against the coverage mask), keep the colour sharp
def blur(a, r):
    k = np.exp(-0.5 * (np.arange(-3 * r, 3 * r + 1) / r) ** 2); k /= k.sum()
    for ax in (0, 1): a = np.apply_along_axis(lambda v: np.convolve(v, k, "same"), ax, a)
    return a
mask = (light[..., 3] > 0.5).astype(np.float32); R0 = max(1.5, RES / 512)
lb = np.stack([blur(light[..., i] * mask, R0) for i in range(3)], -1) / np.maximum(blur(mask, R0), 1e-4)[..., None]
EXP = float(os.environ.get("BAKE_EXP", "1.0")); v = lb * col[..., :3] * EXP; v = v / (1 + 0.35 * v)
px = np.concatenate([np.clip(v, 0, 1), np.ones((RES, RES, 1), np.float32)], -1).ravel()
out = bpy.data.images.new("bath_lm", RES, RES); out.pixels.foreach_set(px); out.filepath_raw = os.path.join(OUT, "bath.png"); out.file_format = "PNG"; out.save()
for m in list(J.data.materials): pass
J.data.materials.clear(); fm = bpy.data.materials.new("baked"); fm.use_nodes = True; t = fm.node_tree.nodes.new("ShaderNodeTexImage"); t.image = out
fm.node_tree.links.new(t.outputs["Color"], fm.node_tree.nodes["Principled BSDF"].inputs["Base Color"]); J.data.materials.append(fm)
while len(J.data.uv_layers) > 1: J.data.uv_layers.remove([u for u in J.data.uv_layers if u.name != "bake"][0])
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "bath.glb"), use_selection=True, export_image_format="NONE", export_materials="EXPORT")
print("BAKED", os.path.join(OUT, "bath.glb"))
