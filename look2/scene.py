"""Night bedroom, built once; 2D character cards stand in it. blender python scene.py OUT frames|all [samples]"""
import bpy, sys, os, math, random, json
from mathutils import Vector
OUT, FR, SAMP = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 16
A = "/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad/anim"
NAMES = json.load(open("frames.json")); R = random.Random(4)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
def mat(col, rough=.7, emit=None, k=1.0):
    m = bpy.data.materials.new("m"); m.use_nodes = True; p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*col, 1); p.inputs["Roughness"].default_value = rough
    if emit: p.inputs["Emission Color"].default_value = (*emit, 1); p.inputs["Emission Strength"].default_value = k
    return m
def tex(n, scale, tint):
    m = mat((1, 1, 1)); nt = m.node_tree; p = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (scale,) * 3; nt.links.new(tc.outputs["Object"], mp.inputs[0])
    def img(s, data):
        t = nt.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(f"{A}/{n}_{s}.jpg"); t.projection = "BOX"
        if data: t.image.colorspace_settings.name = "Non-Color"
        nt.links.new(mp.outputs[0], t.inputs[0]); return t.outputs[0]
    mx = nt.nodes.new("ShaderNodeVectorMath"); mx.operation = "MULTIPLY"; nt.links.new(img("diff", False), mx.inputs[0]); mx.inputs[1].default_value = tint; nt.links.new(mx.outputs[0], p.inputs["Base Color"])
    bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Distance"].default_value = .012; nt.links.new(img("rough", True), bp.inputs["Height"]); nt.links.new(bp.outputs[0], p.inputs["Normal"])
    return m
def add(o, m, bev=0, smooth=False):
    o.data.materials.append(m)
    if bev: md = o.modifiers.new("b", "BEVEL"); md.width = bev; md.segments = 3
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
    return o
def box(c, d, m, bev=.012, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c); o = bpy.context.object; o.scale = d; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); o.rotation_euler = rot
    if parent: o.parent = parent
    return add(o, m, bev)
def ball(c, r, m, s=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=c, segments=24, ring_count=16); o = bpy.context.object; o.scale = s; return add(o, m, smooth=True)
def cyl(c, r, h, m, r2=None, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cone_add(vertices=28, radius1=r, radius2=r if r2 is None else r2, depth=h, location=c, rotation=rot); return add(bpy.context.object, m, .004)
floor = tex("wood_floor_worn", .55, (1.0, .72, .55)); wallm = tex("plaster_grey_04", .7, (.16, .42, .52)); stripe = tex("plaster_grey_04", .7, (.12, .32, .44))
wood = mat((.14, .055, .022), .45); wood2 = mat((.23, .10, .04), .5); cream = mat((.75, .66, .5), .5); red = mat((.42, .03, .045), .9); pink = mat((.7, .12, .18), .9)
teal = mat((.02, .26, .24), .8); yellow = mat((.8, .45, .03), .8); blue = mat((.035, .08, .35), .8); white = mat((.82, .8, .75), .8); brass = mat((.6, .4, .1), .25); dark = mat((.003, .002, .006), .9)
for m in (brass,): m.node_tree.nodes["Principled BSDF"].inputs["Metallic"].default_value = 1
# shell
box((0, 0, -.05), (6, 7, .1), floor, 0); box((-2.55, 0, 1.6), (.1, 7, 3.2), wallm, 0); box((2.55, 0, 1.6), (.1, 7, 3.2), wallm, 0); box((0, 0, 3.25), (6, 7, .1), cream, 0)
# back wall with a real window hole, moon beyond it
WX0, WX1, WZ0, WZ1 = -1.55, -.35, 1.05, 2.45
for c, d in (((( -2.6 + WX0) / 2, 3.05, 1.6), (WX0 + 2.6, .12, 3.2)), (((WX1 + 2.6) / 2, 3.05, 1.6), (2.6 - WX1, .12, 3.2)), (((WX0 + WX1) / 2, 3.05, WZ0 / 2), (WX1 - WX0, .12, WZ0)), (((WX0 + WX1) / 2, 3.05, (WZ1 + 3.2) / 2), (WX1 - WX0, .12, 3.2 - WZ1))): box(c, d, wallm, 0)
for x in (WX0, (WX0 + WX1) / 2, WX1): box((x, 3.0, (WZ0 + WZ1) / 2), (.055, .09, WZ1 - WZ0 + .06), cream)
for z in (WZ0, (WZ0 + WZ1) / 2, WZ1): box(((WX0 + WX1) / 2, 3.0, z), (WX1 - WX0 + .06, .09, .055), cream)
box(((WX0 + WX1) / 2, 2.93, WZ0 - .05), (1.42, .22, .06), cream)
moon = ball((-1.6, 8, 3.35), .42, mat((0, 0, 0), 1, (1, .93, .72), 5))
for i in range(90): ball((R.uniform(-4.5, 2), 9, R.uniform(.8, 6)), R.uniform(.008, .018), mat((0, 0, 0), 1, (.8, .85, 1), 6))
for i in range(14): box((-3.6 + i * .32, 7.5 + R.random(), R.uniform(.1, .7)), (.3, .3, R.uniform(.8, 2.0)), dark, 0)
def curtain(x0, x1):
    nu, nv = 40, 16; vs = [(x0 + (x1 - x0) * i / nu, 2.86 + .055 * math.sin(i / nu * 22), .55 + 2.15 * j / nv) for j in range(nv + 1) for i in range(nu + 1)]
    fs = [(j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i) for j in range(nv) for i in range(nu)]
    me = bpy.data.meshes.new("c"); me.from_pydata(vs, [], fs); o = bpy.data.objects.new("c", me); sc.collection.objects.link(o); add(o, red, smooth=True)
curtain(-1.92, -1.48); curtain(-.42, .02); cyl((-.95, 2.84, 2.74), .02, 2.2, brass, rot=(0, math.pi / 2, 0))
for x in [-2.5 + .34 * i for i in range(15)]:
    if not (WX0 - .12 < x < WX1 + .12) and not (.42 < x < 1.9): box((x, 2.985, 2.05), (.13, .006, 2.3), stripe, 0)
for y in (2.97,): box((0, y, .09), (5.1, .05, .18), cream)
box((-2.48, 0, .09), (.05, 7, .18), cream); box((2.48, 0, .09), (.05, 7, .18), cream)
# wardrobe: carcass open at the front, two hinged doors
X, Y = 1.16, 2.62
for c, d in (((X - .68, Y, 1.1), (.08, .66, 2.2)), ((X + .68, Y, 1.1), (.08, .66, 2.2)), ((X, Y, 2.24), (1.52, .72, .12)), ((X, Y, .08), (1.44, .66, .16)), ((X, Y + .3, 1.1), (1.36, .04, 2.2))): box(c, d, wood)
box((X, Y + .27, 1.14), (1.28, .02, 2.0), dark, 0); box((X, Y - .02, 2.34), (1.62, .8, .07), wood2)
doors = []
for side in (-1, 1):
    e = bpy.data.objects.new("hinge", None); sc.collection.objects.link(e); e.location = (X + side * .64, Y - .35, 0); doors.append(e)
    box((-side * .318, 0, 1.16), (.63, .05, 1.98), wood2, .012, parent=e)
    for z, h in ((1.66, .76), (.66, .86)): box((-side * .318, -.033, z), (.45, .02, h), wood, .02, parent=e)
    ball((0, 0, 0), .032, brass).parent = e; bpy.context.object if False else None
    k = sc.collection.objects[-1]
    e.children[-1].location = (-side * .57, -.07, 1.14)
# bed
box((-1.62, 1.35, .28), (1.35, 2.25, .26), wood); box((-1.62, 2.45, .72), (1.45, .12, 1.1), wood2, .04)
for x in (-2.3, -.94): cyl((x, 2.45, 1.32), .06, .1, brass); box((x, .25, .25), (.09, .09, .5), wood2)
box((-1.62, 1.35, .48), (1.28, 2.15, .18), white, .08)
def duvet():
    nu, nv = 60, 80; vs = []
    for j in range(nv + 1):
        for i in range(nu + 1):
            u, v = i / nu * 2 - 1, j / nv; x = -1.62 + .72 * u; y = .25 + 1.6 * v
            z = .6 + .045 * math.sin(u * 7 + v * 9) * math.sin(v * 13) - .3 * max(0, abs(u) - .86) / .14
            vs.append((x, y, z))
    fs = [(j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i) for j in range(nv) for i in range(nu)]
    me = bpy.data.meshes.new("d"); me.from_pydata(vs, [], fs); o = bpy.data.objects.new("d", me); sc.collection.objects.link(o); add(o, teal, smooth=True)
duvet(); box((-1.62, 1.88, .63), (1.4, .16, .05), white, .02); ball((-1.62, 2.14, .68), .3, pink, (1.7, .75, .42))
for i in range(36): ball((-1.62 + R.uniform(-.6, .6), R.uniform(.35, 1.7), .655), .028, yellow, (1, 1, .12))
def teddy(c, m):
    x, y, z = c; ball((x, y, z + .13), .13, m, (1, .9, 1.1)); ball((x, y - .01, z + .33), .105, m)
    for d in (-1, 1): ball((x + d * .08, y, z + .42), .042, m); ball((x + d * .14, y - .04, z + .15), .05, m, (1, 1, 1.6)); ball((x + d * .09, y - .1, z + .02), .056, m); ball((x + d * .035, y - .102, z + .35), .012, dark)
    ball((x, y - .1, z + .3), .038, cream)
teddy((-1.15, 2.02, .66), mat((.3, .14, .04), .95))
# nightstand, lamp, shelf, books, rug, posters, blocks, fairy lights
box((-.62, 2.66, .31), (.46, .42, .62), wood2); box((-.62, 2.44, .45), (.36, .02, .15), wood); ball((-.62, 2.42, .45), .02, brass)
cyl((-.62, 2.66, .67), .08, .05, brass); cyl((-.62, 2.66, .81), .018, .28, brass)
shade = mat((.9, .55, .2), .9, (1, .5, .14), 2.2); sh = cyl((-.62, 2.66, 1.02), .17, .22, shade, .11)
for z in (1.75, 2.18):
    box((2.34, 1.35, z), (.3, 1.3, .045), wood2); y = .8
    while y < 1.75:
        w = R.uniform(.045, .09); h = R.uniform(.2, .34); box((2.36, y, z + h / 2 + .022), (.2, w, h), [red, teal, yellow, blue, cream, pink][R.randrange(6)], .006); y += w + .008
    ball((2.34, 1.9, z + .12), .09, yellow)
for r, m, z in ((1.05, red, .006), (.86, cream, .009), (.66, teal, .012), (.4, yellow, .015)): cyl((.05, 1.05, z), r, .006, m)
for x, z, m in ((.18, 1.7, yellow), (.14, 2.3, pink)):
    box((x, 2.975, z), (.34, .015, .44), cream); box((x, 2.962, z), (.28, .01, .38), blue, 0); ball((x, 2.95, z + .04), .08, m, (1, .15, 1))
for i, (x, y) in enumerate(((.55, .5), (.7, .62), (-.55, .35), (.62, .53))):
    box((x, y, .065 + (.13 if i == 3 else 0)), (.13,) * 3, [red, blue, yellow, teal][i], .02, (0, 0, R.uniform(0, 1.5)))
pts = [(-2.45 + i * .2, 2.93, 2.92 - .09 * abs(math.sin(i * .8))) for i in range(25)]
for i, p in enumerate(pts): ball(p, .022, mat((0, 0, 0), 1, [(1, .3, .1), (1, .75, .15), (.2, .9, .8), (1, .2, .5)][i % 4], 7))
# ---- 2D cards
def card(h):
    w = h * 800 / 1200; me = bpy.data.meshes.new("q"); me.from_pydata([(-w / 2, 0, 0), (w / 2, 0, 0), (w / 2, 0, h), (-w / 2, 0, h)], [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new()
    for i, c in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))): uv.data[i].uv = c
    o = bpy.data.objects.new("card", me); sc.collection.objects.link(o)
    m = mat((0, 0, 0), 1); nt = m.node_tree; p = nt.nodes["Principled BSDF"]; t = nt.nodes.new("ShaderNodeTexImage"); t.extension = "CLIP"
    nt.links.new(t.outputs["Color"], p.inputs["Base Color"]); nt.links.new(t.outputs["Color"], p.inputs["Emission Color"]); nt.links.new(t.outputs["Alpha"], p.inputs["Alpha"])
    p.inputs["Specular IOR Level"].default_value = 0; o.data.materials.append(m); return o, t, p
girl, gtex, gbsdf = card(1.62); thing, ttex, tbsdf = card(2.25)
gbsdf.inputs["Emission Strength"].default_value = .22; tbsdf.inputs["Emission Strength"].default_value = .9
def L(kind, loc, e, col, size=.2, rot=None):
    l = bpy.data.lights.new("l", kind); l.energy = e; l.color = col
    if kind == "AREA": l.size = size
    else: l.shadow_soft_size = size
    o = bpy.data.objects.new("l", l); sc.collection.objects.link(o); o.location = loc
    if rot: o.rotation_euler = rot
    return o
def aim(o, at): o.rotation_euler = (Vector(at) - o.location).to_track_quat("-Z", "Y").to_euler()
lamp = L("POINT", (-.62, 2.6, 1.02), 40, (1, .48, .16), .09)
mo = L("SPOT", (-1.9, 5.6, 3.9), 1400, (.3, .5, 1), .12); mo.data.spot_size = .55; aim(mo, (.1, 1.4, .3))
fill = L("AREA", (.6, -1.6, 2.5), 22, (.35, .45, 1), 2.0); aim(fill, (0, 1.5, .8))
rim = L("AREA", (2.2, .9, 2.0), 14, (.9, .2, .55), .7); aim(rim, (.2, 1.4, .9))
inside = L("POINT", (X, Y - .02, 1.9), 0, (.55, .1, .9), .1)
torch = L("SPOT", (0, 0, 0), 0, (1, .93, .7), .02); torch.data.spot_size = .5; torch.data.spot_blend = .6
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes["Background"]; bg.inputs[0].default_value = (.006, .012, .05, 1)
cam = bpy.data.cameras.new("c"); c = bpy.data.objects.new("c", cam); sc.collection.objects.link(c); sc.camera = c; cam.dof.use_dof = True
def ease(x): x = max(0, min(1, x)); return x * x * (3 - 2 * x)
def lerp(a, b, k): return Vector(a).lerp(Vector(b), k)
sc.render.engine = "CYCLES"; sc.cycles.samples = SAMP; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4; sc.cycles.transparent_max_bounces = 8
sc.render.use_persistent_data = True; sc.render.resolution_x, sc.render.resolution_y = 720, 1280
sc.view_settings.view_transform = "Standard"; sc.view_settings.exposure = 0
for f in (range(len(NAMES["g"])) if FR == "all" else map(int, FR.split(","))):
    for tx, key in ((gtex, "g"), (ttex, "t")):
        n = os.path.abspath(NAMES[key][f]); tx.image = bpy.data.images.get(os.path.basename(n)) or bpy.data.images.load(n)
    open_ = .12 + .1 * ease(f / 30) if f < 36 else (.12 + .45 * ease((f - 46) / 30) if f < 132 else .57 + .43 * ease((f - 132) / 16))
    if f >= 162: open_ = 1.0
    doors[0].rotation_euler.z = -1.9 * open_; doors[1].rotation_euler.z = .25 * ease((f - 60) / 40)
    thing.location = (X - .12 - .1 * ease((f - 134) / 20), Y - .12 - .28 * ease((f - 134) / 20), .02)
    gx, gy, turn = -.15, .9, 0
    if f < 36: gx, gy = .02, .75
    elif f < 96: gx = -.55; gy = 1.05
    elif f < 162: gx = -.55 + .75 * ease((f - 96) / 38) if f < 134 else .2; gy = 1.05 + .55 * ease((f - 96) / 38) if f < 134 else 1.6
    else: gx, gy = -.1 - .12 * ease((f - 168) / 10), .8
    girl.location = (gx, gy, .02); girl.visible_shadow = True
    t = f / 24
    if f < 36:   k = ease(f / 36); pos, at, lens, fd = lerp((.0, -.62, 1.14), (.02, -.5, 1.13), k), Vector((.06, .75, 1.1)), 46, 1.36
    elif f < 96: k = ease((f - 36) / 60); pos, at, lens, fd = lerp((-.5, -3.0, 1.65), (-.1, -2.1, 1.35), k), lerp((.05, 1.8, 1.05), (.25, 1.9, 1.05), k), 34, 3.6
    elif f < 132: k = ease((f - 96) / 36); pos, at, lens, fd = lerp((-1.2, -1.15, 1.0), (-.25, -.85, 1.0), k), Vector((gx + .35, gy + .4, .85)), 36, 2.6
    elif f < 162: k = ease((f - 132) / 30); pos, at, lens, fd = lerp((.55, -.3, 1.35), (.75, .35, 1.45), k), Vector((X - .25, Y - .3, 1.35)), 46, 2.4
    else:        k = ease((f - 162) / 40); pos, at, lens, fd = lerp((-.16, -.9, 1.12), (-.2, -.62, 1.13), k), Vector((-.2, .8, 1.1)), 45, 1.55
    shake = .02 * math.sin(f * 2.9) * max(0, 1 - (f - 168) / 16) if f >= 168 else 0
    c.location = pos + Vector((shake, 0, shake * .6 + .004 * math.sin(t * 2))); aim(c, at); cam.lens = lens
    cam.dof.focus_distance = fd; cam.dof.aperture_fstop = 1.4 if f < 36 or f >= 162 else 2.4
    for o in (girl, thing): o.rotation_euler.z = math.atan2(-(c.location.x - o.location.x), -(o.location.y - c.location.y)) * .6 if False else 0
    side = 36 <= f < 162
    torch.data.energy = 130 if side else 0
    if side: torch.location = (gx + .34, gy - .07, .78); aim(torch, (X - .1, Y - .3, 1.15))
    # lamp stutters and dies for the scare; the wardrobe glows as it opens
    dead = f >= 176; flick = .25 if f in (50, 51, 54, 166, 167, 170, 171, 174) else 1
    lamp.data.energy = 0 if dead else 40 * flick; shade.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 0 if dead else 2.2 * flick
    gbsdf.inputs["Emission Strength"].default_value = .12 if dead else .24
    inside.data.energy = 25 * open_
    if dead: thing.location = (.36, 1.55, .02)   # it is behind her now
    sc.render.filepath = f"{OUT}/f{f:04d}.png"; bpy.ops.render.render(write_still=True); print("R", f, flush=True)
