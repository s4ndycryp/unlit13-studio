"""The drained ocean: one scene, many shots. blender python ocean_bl.py OUTDIR shot[,shot] [samples]"""
import bpy, sys, os, math, random
from mathutils import Vector, Euler, noise
OUT = sys.argv[1]; SHOTS = sys.argv[2].split(","); SAMP = int(sys.argv[3]) if len(sys.argv) > 3 else 32
A = os.environ.get("ASSETS", "/tmp/claude-0/-home-user/13c9564c-8f32-523f-b9d0-418e718be64f/scratchpad/anim")
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; R = random.Random(7)
FOG = (.11, .15, .19)
def mat(n, col, rough=.8, emit=None, k=1.0, fog=True, bump=0, bscale=2.0, col2=None, cscale=.3):
    m = bpy.data.materials.new(n); m.use_nodes = True; nt = m.node_tree; p = nt.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*col, 1); p.inputs["Roughness"].default_value = rough
    if emit: p.inputs["Emission Color"].default_value = (*emit, 1); p.inputs["Emission Strength"].default_value = k
    geo = nt.nodes.new("ShaderNodeNewGeometry")
    def nz(scale):
        t = nt.nodes.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = scale; t.inputs["Detail"].default_value = 9
        nt.links.new(geo.outputs["Position"], t.inputs["Vector"]); return t.outputs["Fac"]
    if col2:
        r = nt.nodes.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .42; r.color_ramp.elements[1].position = .6
        r.color_ramp.elements[0].color = (*col, 1); r.color_ramp.elements[1].color = (*col2, 1)
        nt.links.new(nz(cscale), r.inputs["Fac"]); nt.links.new(r.outputs[0], p.inputs["Base Color"])
    if bump:
        b = nt.nodes.new("ShaderNodeBump"); b.inputs["Strength"].default_value = 1; b.inputs["Distance"].default_value = bump
        nt.links.new(nz(bscale), b.inputs["Height"]); nt.links.new(b.outputs["Normal"], p.inputs["Normal"])
    if fog:  # distance haze, far cheaper than a volume
        cd = nt.nodes.new("ShaderNodeCameraData"); mr = nt.nodes.new("ShaderNodeMapRange")
        for s, v in (("From Min", 15), ("From Max", 420), ("To Min", 0), ("To Max", .93)): mr.inputs[s].default_value = v
        nt.links.new(cd.outputs["View Distance"], mr.inputs["Value"])
        em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Color"].default_value = (*FOG, 1)
        mx = nt.nodes.new("ShaderNodeMixShader"); nt.links.new(mr.outputs["Result"], mx.inputs[0])
        nt.links.new(p.outputs[0], mx.inputs[1]); nt.links.new(em.outputs[0], mx.inputs[2])
        nt.links.new(mx.outputs[0], nt.nodes["Material Output"].inputs["Surface"])
    return m
sand = mat("sand", (.30, .22, .13), .95, col2=(.20, .15, .09), cscale=.9, bump=.05, bscale=5)
rock = mat("rock", (.055, .045, .038), .85, col2=(.13, .105, .08), cscale=.12, bump=.7, bscale=.45)
bed = mat("bed", (.035, .045, .042), .6, col2=(.10, .095, .07), cscale=.04, bump=1.2, bscale=.12)
hullm = mat("hull", (.09, .03, .018), .6, col2=(.035, .022, .02), cscale=1.2)
hull2 = mat("hull2", (.02, .045, .06), .6, col2=(.06, .04, .025), cscale=1.0)
pale = mat("pale", (.45, .40, .36), .35, col2=(.22, .17, .17), cscale=1.4, bump=.12, bscale=3)
wood = mat("wood", (.16, .09, .045), .7, col2=(.08, .045, .025), cscale=4)
white = mat("white", (.55, .55, .52), .6); blue = mat("blue", (.03, .12, .22), .6); black = mat("black", (.004, .004, .004), .25)
kelp = mat("kelp", (.02, .045, .012), .45)
def obj(name, me, m):
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o)
    if m: o.data.materials.append(m)
    return o
def grid(name, nu, nv, f, m, smooth=False):
    vs = [f(i / nu, j / nv) for j in range(nv + 1) for i in range(nu + 1)]
    fs = [(j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i) for j in range(nv) for i in range(nu)]
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update()
    for p in me.polygons: p.use_smooth = smooth
    return obj(name, me, m)
def box(c, d, m, rot=(0, 0, 0), bev=.03, parent=None):
    x, y, z = [v / 2 for v in d]
    vs = [(i * x, j * y, k * z) for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)]
    fs = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    me = bpy.data.meshes.new("b"); me.from_pydata(vs, [], fs); me.update(); o = obj("b", me, m); o.location = c; o.rotation_euler = rot
    if bev: md = o.modifiers.new("b", "BEVEL"); md.width = bev; md.segments = 2
    if parent: o.parent = parent
    return o
def sphere(c, r, m, sca=(1, 1, 1), sub=4):
    import bmesh
    me = bpy.data.meshes.new("s"); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    o = obj("s", me, m); o.location = c; o.scale = sca; return o
def tube(pts, rad, m, taper=None):
    cu = bpy.data.curves.new("t", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = rad; cu.bevel_resolution = 6; cu.use_fill_caps = True
    sp = cu.splines.new("BEZIER"); sp.bezier_points.add(len(pts) - 1)
    for i, (p, bp) in enumerate(zip(pts, sp.bezier_points)):
        bp.co = p; bp.handle_left_type = bp.handle_right_type = "AUTO"
        if taper: bp.radius = taper[i]
    return obj("t", cu, m)
def light(kind, loc, e, col, size=.3, rot=None, spot=None):
    L = bpy.data.lights.new("l", kind); L.energy = e; L.color = col
    if kind == "SPOT": L.spot_size = spot or .3; L.spot_blend = .5
    if kind == "SUN": L.angle = .02
    else: L.shadow_soft_size = size
    o = bpy.data.objects.new("l", L); sc.collection.objects.link(o); o.location = loc
    if rot: o.rotation_euler = rot
    return o
# ---- land: beach top (y<0), cliff face at y=0 falling to -90, seabed beyond
def edge(x): return 1.6 * noise.noise((x * .11, 0, 0)) + .5 * noise.noise((x * .45, 3, 0))
def fbm(v, o=5): return noise.fractal(v, 1, 2, o)
grid("beach", 300, 120, lambda u, v: (-60 + 120 * u, -40 + (40 + edge(-60 + 120 * u)) * v,
     .07 * fbm(((-60 + 120 * u) * .5, v * 20, 0)) - .5 * v ** 12), sand, True)
def cliff(u, v):
    x = -90 + 180 * u; z = -90 * v ** 1.15 - .5
    d = 3.5 * fbm((x * .09, z * .05, 1)) + 1.2 * fbm((x * .4, z * .5, 2)) + v * v * 9
    return (x, edge(x) - .15 + d * min(1, v * 9) + .0 * u, z)
grid("cliff", 500, 300, cliff, rock)
grid("bed", 300, 300, lambda u, v: (-600 + 1200 * u, -5 + 900 * v ** 1.6,
     -90 + 7 * fbm(((-600 + 1200 * u) * .018, v * 14, 4)) + 26 * max(0, fbm(((-600 + 1200 * u) * .006, v * 4, 9)))), bed, True)
for i in range(260):  # rubble and pebbles
    x, y = R.uniform(-14, 14), R.uniform(-16, -.5); sphere((x, y, .03), R.uniform(.02, .09), rock, (1, R.uniform(.6, 1.4), .5), 1)
for i in range(60):  # weed hanging over the lip
    x = R.uniform(-18, 18); y = edge(x) + .1; l = R.uniform(.6, 3.5)
    tube([(x, y - .3, -.3), (x + R.uniform(-.2, .2), y + .35, -1), (x + R.uniform(-.4, .4), y + .5, -1 - l)], .045, kelp, [1, .7, .1])
def ship(loc, s, rot, m, lamp=False):
    root = bpy.data.objects.new("ship", None); sc.collection.objects.link(root); root.location = loc; root.rotation_euler = rot; root.scale = (s,) * 3
    def hull(u, v):
        x = -10 + 20 * u; w = 2.6 * (1 - max(0, (x - 4) / 6) ** 2) * (1 - .25 * max(0, (-x - 7) / 3)); a = math.pi * v
        return (x, -w * math.cos(a), -2.6 * math.sin(a) ** .7)
    h = grid("h", 40, 20, hull, m, True); h.parent = root
    box((0, 0, .05), (17, 4.4, .2), wood, parent=root); box((-5, 0, 1.3), (4, 3, 2.4), white, parent=root); box((-5, 0, 3), (2.6, 2.4, 1), m, parent=root)
    for x in (1, 5):
        box((x, 0, 4), (.25, .25, 8), wood, parent=root); box((x, 0, 6), (.15, 3.5, .15), wood, parent=root)
    for i in range(5): box((-6.6 + i * .9, -1.52, 1.5), (.45, .06, .45), black, parent=root)
ship((-13, 58, -82), 1.1, (.55, .08, 1.9), hullm); ship((17, 85, -86), 1.4, (-.75, -.12, .4), hull2); ship((-48, 140, -84), 1.8, (.9, .2, 2.6), hull2)
ship((40, 190, -80), 1.6, (.4, -.3, 1.2), hullm); ship((4, 38, -85), .8, (-.4, .1, 2.9), hull2)
# ---- beach hut (on the sand, door facing the sea)
HX, HY = -3.2, -9.0
for i in range(12):
    c = white if i % 2 else blue; x = HX - 1.2 + .2 * i + .1
    box((x, HY - 1.2, 1.2), (.2, .08, 2.4), c)
    if abs(x - HX) > .55: box((x, HY + 1.2, 1.2), (.2, .08, 2.4), c)
    for sx in (-1.25, 1.25): box((HX + sx, HY - 1.2 + .2 * i + .1, 1.2), (.08, .2, 2.4), c)
box((HX, HY + 1.2, 2.3), (1.15, .1, .25), white); box((HX, HY, .04), (2.5, 2.5, .08), wood)
for sx, ry in ((-.72, -.55), (.72, .55)): box((HX + sx, HY, 2.75), (1.65, 2.8, .1), hull2, (0, ry, 0))
box((HX + .98, HY + 1.62, 1.1), (.07, .9, 2.1), blue, (0, 0, -.45)); box((HX + .9, HY + 2.0, 1.05), (.1, .06, .1), wood)
# ---- people (rigged mannequin fused into one skin, dressed in pyjamas)
def people():
    bpy.ops.import_scene.gltf(filepath=A + "/Xbot.glb")
    ar = [o for o in sc.objects if o.type == "ARMATURE"][0]
    for o in list(sc.objects):
        if o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
    parts = [o for o in sc.objects if o.type == "MESH" and o.name.startswith("Beta")]
    ar.data.pose_position = "REST"; bpy.context.view_layer.update(); bpy.ops.object.select_all(action="DESELECT")
    for o in parts: o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); src = parts[0]
    sk = src.copy(); sk.data = src.data.copy(); sc.collection.objects.link(sk); sk.modifiers.clear()
    bpy.ops.object.select_all(action="DESELECT"); sk.select_set(True); bpy.context.view_layer.objects.active = sk
    sk.data.remesh_voxel_size = .016 / sk.matrix_world.to_scale().x; bpy.ops.object.voxel_remesh()
    md = sk.modifiers.new("s", "SMOOTH"); md.iterations = 8; md.factor = .6; bpy.ops.object.modifier_apply(modifier="s")
    sk.vertex_groups.clear()
    for g in src.vertex_groups: sk.vertex_groups.new(name=g.name)
    dt = sk.modifiers.new("dt", "DATA_TRANSFER"); dt.object = src; dt.use_vert_data = True; dt.data_types_verts = {"VGROUP_WEIGHTS"}
    dt.vert_mapping = "POLYINTERP_NEAREST"; dt.layers_vgroup_select_src = "ALL"; dt.layers_vgroup_select_dst = "NAME"; bpy.ops.object.modifier_apply(modifier="dt")
    for p in sk.data.polygons: p.use_smooth = True
    bpy.data.objects.remove(src)
    skin = mat("skin", (.35, .19, .13), .6); hair = mat("hair", (.03, .018, .01), .7)
    pj = [mat("pj%d" % i, c, .9, col2=tuple(v * .55 for v in c), cscale=9) for i, c in enumerate([(.25, .05, .07), (.05, .1, .25), (.09, .18, .1), (.3, .22, .1), (.18, .1, .22)])]
    ad = ar.animation_data_create()
    for t in list(ad.nla_tracks): ad.nla_tracks.remove(t)
    ar.data.pose_position = "POSE"
    walk = bpy.data.actions["walk"]; ad.action = walk
    if walk.slots: ad.action_slot = walk.slots[0]
    out = []
    spots = [(.9, -2.6), (-1.8, -1.6), (3.4, -1.1), (-4.6, -2.8), (6.2, -3.6), (-7, -.9), (8.6, -1.4), (2.0, -6.0)]
    for n, (x, y) in enumerate(spots):
        sc.frame_set((n * 5 + 2) % 23); bpy.context.view_layer.update()
        rig = ar.copy(); rig.data = ar.data.copy(); rig.animation_data_clear(); sc.collection.objects.link(rig)
        for a_, b_ in zip(ar.pose.bones, rig.pose.bones): b_.matrix_basis = a_.matrix_basis.copy()
        me = sk.copy(); me.data = sk.data.copy(); sc.collection.objects.link(me); me.parent = rig
        am = me.modifiers.new("a", "ARMATURE"); am.object = rig
        me.data.materials.clear()
        for m_ in (pj[n % 5], skin, hair): me.data.materials.append(m_)
        hi = max(v.co.z for v in me.data.vertices) if False else None
        gi = {g.index: g.name for g in me.vertex_groups}
        for poly in me.data.polygons:
            w = me.data.vertices[poly.vertices[0]].groups
            nm = gi[max(w, key=lambda g: g.weight).group] if w else ""
            if "Head" in nm: poly.material_index = 2 if (rig.matrix_world.to_3x3() @ poly.normal).y > -.2 else 1
            elif "Hand" in nm or "Foot" in nm or "Toe" in nm or "Neck" in nm: poly.material_index = 1
        rig.location = ar.location + Vector((x, y, 0)); rig.rotation_euler.z = ar.rotation_euler.z + math.pi  # face the sea (+y)
        rig.scale = ar.scale * R.uniform(.93, 1.05)
        out.append((rig, me))
    bpy.data.objects.remove(sk); bpy.data.objects.remove(ar)
    return out
P = people()
# ---- the thing: a long pale neck up the cliff, a lure, a head with one great eye
def lure(pos, r=.35, e=900):
    b = sphere(pos, r * .7, mat("lure", (0, 0, 0), .5, (1, .72, .3), 25, fog=False)); b.visible_shadow = False
    return [b, light("POINT", (pos[0], pos[1] - r * 2, pos[2]), e, (1, .65, .28), r)]
def group(objs): return objs
far = group(lure((-12.5, 55, -74), .55, 6000))
mid = group(lure((2.5, 13, -34), .5, 2500))
climb = [tube([(6, 40, -92), (5, 16, -62), (-3, 11, -40), (1, 8, -22), (0, 7, -10)], 2.4, pale, [1.8, 1.4, 1.1, .7, .35]),
         tube([(0, 7, -10), (-1.5, 6.5, -5), (-.4, 4.5, -3.2)], .28, pale, [1, .6, .25])] + lure((-.4, 4.4, -3.3), .42, 1500)
for k, (z, x) in enumerate([(-52, -9), (-40, 4), (-28, -6), (-20, 8)]):  # long fingers gripping the rock
    for f in range(4):
        dx = (f - 1.5) * 1.3
        climb.append(tube([(x * .4 + 1, 13, z - 2), (x + dx, 8, z + 1), (x + dx * 1.7, edge(x) + 4.5 * (-z / 60), z + 4), (x + dx * 2, edge(x) + 1.0 + 4 * (-z / 60), z + 2.2)], .42, pale, [1.3, .9, .7, .15]))
# the eye: huge, over the edge
EC = Vector((.3, 17, 3.0))
head = [sphere(EC + Vector((0, 6.4, -1.5)), 8.6, pale, (1.15, .85, 1.05), 6), sphere(EC, 3.3, mat("sclera", (.55, .42, .22), .2, (.5, .33, .1), .35, col2=(.3, .12, .07), cscale=1.2), sub=6)]
head += [sphere(EC + Vector((0, -2.95, 0)), 1.45, mat("iris", (.5, .2, .02), .15, (1, .42, .03), 2.2, fog=False), (1, .3, 1), 5),
         sphere(EC + Vector((0, -3.34, 0)), 1.0, black, (.2, .25, 1.15), 5), sphere(EC + Vector((-.55, -3.55, .55)), .16, mat("glint", (1, 1, 1), .1, (1, 1, 1), 6, fog=False), sub=3)]
def lids(open_):  # two curved lids that part; open_ 0..1
    out = []
    for s in (1, -1):
        def f(u, v, s=s):
            a = -1.35 + 2.7 * u; gap = open_ * 2.5 * math.cos(a * 1.05) ; t = v
            x = 3.45 * math.sin(a * 1.15); zm = math.sqrt(max(3.55 ** 2 - x * x, 0)); gap = min(gap, zm)
            z = s * (gap + t * (zm - gap))
            r = 3.62 ** 2 - x * x - z * z
            y = -math.sqrt(max(r, .4)) - .15 + .12 * noise.noise((u * 9, t * 6, s))
            return (EC.x + x, EC.y + y, EC.z + z)
        out.append(grid("lid", 60, 24, f, pale, True))
    return out
head += [tube([EC + Vector((-3, 4, 5)), EC + Vector((-4, -3, 8.5)), EC + Vector((-2.5, -9, 6))], .3, pale, [1.6, .8, .3])] + lure(EC + Vector((-2.5, -9.3, 5.7)), .5, 2200)
# the grin: needle teeth round a black gash under the eye
def face_y(x, z): return EC.y + 6.4 - 7.31 * math.sqrt(max(.02, 1 - (x / 9.89) ** 2 - ((z - (EC.z - 1.5)) / 9.03) ** 2))
def mz(x): return EC.z - 5.4 + .055 * x * x
xs = [-6.4 + .8 * i for i in range(17)]
head.append(tube([(x, face_y(x, mz(x)) - .05, mz(x)) for x in xs], .75, black, [.15] + [1] * 15 + [.15]))
tooth = mat("tooth", (.6, .55, .4), .3)
for i in range(34):
    x = -6 + 12 * i / 33; s_ = 1 if i % 2 else -1; z = mz(x) + .7 * s_; l = R.uniform(.7, 1.6)
    head.append(tube([(x, face_y(x, z) - .5, z), (x + R.uniform(-.15, .15), face_y(x, z) - 1.0, z - s_ * l)], .16, tooth, [1, .05]))
L = {0: lids(0.02), 1: lids(.3), 2: lids(1.0)}
# hand-held torch beam
torch = light("SPOT", (.2, .9, 2.2), 60000, (.85, .92, 1), .08, spot=.2)
def aim(o, at): o.rotation_euler = (Vector(at) - o.location).to_track_quat("-Z", "Y").to_euler()
# ---- sky and light
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes["Background"]
tc = nt.nodes.new("ShaderNodeTexCoord"); sx = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Generated"], sx.inputs[0])
rp = nt.nodes.new("ShaderNodeValToRGB"); nt.links.new(sx.outputs["Z"], rp.inputs["Fac"]); e = rp.color_ramp.elements
e[0].position = 0; e[0].color = (*FOG, 1); e[1].position = .05; e[1].color = (.62, .25, .13, 1)
for pos, c in ((.16, (.13, .12, .17, 1)), (.5, (.022, .035, .075, 1))): el = rp.color_ramp.elements.new(pos); el.color = c
mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1.4, 1.4, 6); nt.links.new(tc.outputs["Generated"], mp.inputs[0])
cl = nt.nodes.new("ShaderNodeTexNoise"); cl.inputs["Scale"].default_value = 2.2; cl.inputs["Detail"].default_value = 10; nt.links.new(mp.outputs[0], cl.inputs["Vector"])
mr = nt.nodes.new("ShaderNodeMapRange"); mr.inputs["From Min"].default_value = .45; mr.inputs["From Max"].default_value = .75; nt.links.new(cl.outputs["Fac"], mr.inputs["Value"])
mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"; nt.links.new(mr.outputs[0], mx.inputs["Factor"]); nt.links.new(rp.outputs[0], mx.inputs["A"]); mx.inputs["B"].default_value = (.03, .035, .055, 1)
nt.links.new(mx.outputs["Result"], bg.inputs["Color"]); bg.inputs["Strength"].default_value = 1.15
sun = light("SUN", (0, 0, 10), 2.2, (1, .5, .28), rot=(math.radians(72), 0, math.radians(-132)))
light("SUN", (0, 0, 10), .5, (.4, .55, .8), rot=(math.radians(25), math.radians(20), 0))
# ---- shots: camera position, target, lens
cam = bpy.data.cameras.new("c"); c = bpy.data.objects.new("c", cam); sc.collection.objects.link(c); sc.camera = c; cam.clip_end = 4000
S = dict(  # name: (pos, target, lens, lid, state)
    hut=((HX + .15, HY - .75, 1.55), (HX - .05, HY + 8, 1.05), 22, None, ""),
    void=((1.5, -3.2, 3.6), (0, 14, -10), 22, None, ""),
    down=((-9, 5.5, 2.5), (2, 4, -40), 20, None, ""),
    wide=((-16, -14, 9), (12, 90, -28), 28, None, "ppl0"),
    ships=((-2, 3.5, -6), (-4, 70, -84), 40, None, ""),
    signal=((-3, 16, -48), (-12.5, 57, -77), 55, None, "far"),
    signal0=((-3, 16, -48), (-12.5, 57, -77), 55, None, ""),
    torch=((-1.2, -1.6, 4.2), (-9, 34, -52), 30, None, "torch far"),
    closer=((0, -.6, 2.8), (2.5, 13, -34), 34, None, "mid"),
    climb=((-9, -1.5, 3.4), (1.5, 11, -24), 24, None, "climb"),
    neck=((8, 3.5, 2.2), (-.6, 5, -7), 24, None, "climb"),
    people=((-10, -7.5, 2.3), (0, -1.2, .7), 30, None, "ppl"),
    peoplef=((2.2, 2.4, 1.0), (-.4, -4, 1.35), 30, None, "ppl lit"),
    mum=((1.9, -5.0, 1.75), (.6, 2, 1.0), 40, None, "ppl lit"),
    rise=((0, -9, 2.2), (-.4, 14, 3.0), 24, 0, "head"),
    eye1=((.2, -3, 2.2), (.3, 17, 3.0), 32, 1, "head"),
    eye2=((.2, -3, 2.2), (.3, 17, 3.0), 32, 2, "head"),
    wideeye=((5, -7.5, 2.4), (.2, 14, 2.6), 24, 2, "head ppl"),
)
sc.render.engine = "CYCLES"; sc.cycles.samples = SAMP; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4
sc.render.resolution_x, sc.render.resolution_y = 720, 1280; sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
for n in SHOTS:
    pos, tg, lens, lid, st = S[n]; st = st.split()
    c.location = pos; aim(c, tg); cam.lens = lens
    for k, v in (("far", far), ("mid", mid), ("climb", climb), ("head", head)):
        for o in v: o.hide_render = k not in st
    for k, v in L.items():
        for o in v: o.hide_render = not ("head" in st and k == lid)
    for rig, me in P: me.hide_render = not any(s.startswith("ppl") for s in st)
    torch.hide_render = "torch" not in st; aim(torch, (-12.5, 55, -74))
    fill = light("POINT", (0, 6, 2), 600 if "lit" in st else 0, (1, .62, .25), 1)
    sc.render.filepath = f"{OUT}/p_{n}.png"; bpy.ops.render.render(write_still=True); print("R", n, flush=True)
    bpy.data.objects.remove(fill)
