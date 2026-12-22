import bpy,sys,os,math,mathutils
from mathutils import Vector, Quaternion, Euler
A=sys.argv[1]; FR=[int(x) for x in sys.argv[2].split(",")] if sys.argv[2]!="all" else range(150); OUT=sys.argv[3]
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
bpy.ops.import_scene.gltf(filepath=A+"/Xbot.glb")
ar=[o for o in sc.objects if o.type=="ARMATURE"][0]
for o in list(sc.objects):
    if o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
def pb(n): return [b for b in ar.pose.bones if b.name.endswith(n)][0]
ad=ar.animation_data_create()
for t in list(ad.nla_tracks): ad.nla_tracks.remove(t)
def pose(name,f):
    a=bpy.data.actions[name]; ad.action=a
    if a.slots: ad.action_slot=a.slots[0]
    sc.frame_set(int(f),subframe=f%1); bpy.context.view_layer.update()
    return {b.name:(b.location.copy(),b.rotation_quaternion.copy()) for b in ar.pose.bones}
def mat(name,col,rough=.6,emit=None,strength=1):
    m=bpy.data.materials.new(name); m.use_nodes=True; p=m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value=(*col,1); p.inputs["Roughness"].default_value=rough
    if emit: p.inputs["Emission Color"].default_value=(*emit,1); p.inputs["Emission Strength"].default_value=strength
    return m
def pbr(n,scale,tint):
    m=mat(n,(1,1,1)); nt=m.node_tree; p=nt.nodes["Principled BSDF"]
    tc=nt.nodes.new("ShaderNodeTexCoord"); mp=nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value=(scale,)*3; nt.links.new(tc.outputs["Object"],mp.inputs["Vector"])
    def tex(s,data):
        t=nt.nodes.new("ShaderNodeTexImage"); t.image=bpy.data.images.load(f"{A}/{n}_{s}.jpg"); t.projection="BOX"; t.projection_blend=.1
        if data: t.image.colorspace_settings.name="Non-Color"
        nt.links.new(mp.outputs["Vector"],t.inputs["Vector"]); return t.outputs["Color"]
    mx=nt.nodes.new("ShaderNodeVectorMath"); mx.operation="MULTIPLY"; nt.links.new(tex("diff",False),mx.inputs[0]); mx.inputs[1].default_value=tint; nt.links.new(mx.outputs[0],p.inputs["Base Color"])
    nt.links.new(tex("rough",True),p.inputs["Roughness"]); nm=nt.nodes.new("ShaderNodeNormalMap"); nm.space="WORLD" if False else "TANGENT"
    bp=nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value=.5; bp.inputs["Distance"].default_value=.01; nt.links.new(tex("rough",True),bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"],p.inputs["Normal"])
    return m
wall=pbr("plaster_grey_04",.6,(.55,.58,.52)); floor=pbr("wood_floor_worn",.7,(.6,.55,.5))
dark=mat("dark",(.028,.02,.014),.45); white=mat("trim",(.18,.15,.11),.5); body=mat("body",(.006,.006,.007),.42)
def box(c,d,m,bev=.008):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c); o=bpy.context.object; o.scale=d; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bev: md=o.modifiers.new("b","BEVEL"); md.width=bev; md.segments=2
    o.data.materials.append(m); return o
box((0,3.5,-.05),(2.4,15,.1),floor,0); box((0,3.5,2.65),(2.4,15,.1),wall,0)
for sx in (-1,1):
    box((sx*1.15,3.5,1.3),(.1,15,2.6),wall,0); box((sx*1.085,3.5,.08),(.03,15,.16),white); box((sx*1.08,3.5,.95),(.035,15,.05),white)
    for y in (0.6,3.4,6.2):  # doors with frames and handles
        yy=y+(.8 if sx>0 else 0)
        box((sx*1.09,yy,1.02),(.03,.85,2.04),dark); 
        for dy in (-.47,.47): box((sx*1.075,yy+dy,1.06),(.05,.08,2.12),white)
        box((sx*1.075,yy,2.12),(.05,1.02,.08),white); box((sx*1.05,yy-.3,1.0),(.04,.04,.04),white,.015)
box((0,10.9,1.3),(2.4,.1,2.6),wall,0); box((0,10.82,1.05),(.9,.04,2.1),mat("glow",(0,0,0),.5,(.55,.68,.8),2.2),0)
def light(kind,loc,e,col,size=.03):
    L=bpy.data.lights.new("l",kind); L.energy=e; L.color=col
    if kind=="AREA": L.size=size
    else: L.shadow_soft_size=size
    o=bpy.data.objects.new("l",L); sc.collection.objects.link(o); o.location=loc; return o
l1=light("POINT",(0,1.6,2.35),55,(1,.78,.52),.05); l2=light("POINT",(0,6.0,2.35),14,(1,.8,.55),.05); l3=light("AREA",(0,10.6,1.6),45,(.55,.68,.85),.9); l3.rotation_euler=(-math.pi/2,0,0); l4=light("POINT",(-.7,-2.2,1.9),4,(.5,.6,.9),.3)
for y in (1.6,6.0):
    box((0,y,2.52),(.012,.012,.2),dark,0); bpy.ops.mesh.primitive_uv_sphere_add(radius=.04,location=(0,y,2.4)); b=bpy.context.object; b.data.materials.append(mat("bulb",(0,0,0),.5,(1,.8,.55),18)); b.visible_shadow=False
w=bpy.data.worlds.new("w"); sc.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[1].default_value=0
# fuse the mannequin's separate shells into one skin, then give it back its bone weights
parts=[o for o in sc.objects if o.type=="MESH" and o.name.startswith("Beta")]
ar.data.pose_position="REST"; bpy.context.view_layer.update()
bpy.ops.object.select_all(action="DESELECT")
for o in parts: o.select_set(True)
bpy.context.view_layer.objects.active=parts[0]; bpy.ops.object.join(); src=parts[0]
skin=src.copy(); skin.data=src.data.copy(); sc.collection.objects.link(skin)
skin.modifiers.clear()
bpy.ops.object.select_all(action="DESELECT"); skin.select_set(True); bpy.context.view_layer.objects.active=skin
skin.data.remesh_voxel_size=.013/ max(1e-9,skin.matrix_world.to_scale().x); bpy.ops.object.voxel_remesh()
sd=skin.modifiers.new("s","SMOOTH"); sd.iterations=6; sd.factor=.6; bpy.ops.object.modifier_apply(modifier="s")
skin.vertex_groups.clear()
for g in src.vertex_groups: skin.vertex_groups.new(name=g.name)
dt=skin.modifiers.new("dt","DATA_TRANSFER"); dt.object=src; dt.use_vert_data=True; dt.data_types_verts={"VGROUP_WEIGHTS"}; dt.vert_mapping="POLYINTERP_NEAREST"; dt.layers_vgroup_select_src="ALL"; dt.layers_vgroup_select_dst="NAME"
bpy.ops.object.modifier_apply(modifier="dt")
am=skin.modifiers.new("a","ARMATURE"); am.object=ar
for p_ in skin.data.polygons: p_.use_smooth=True
bpy.data.objects.remove(src); ar.data.pose_position="POSE"
skin.data.materials.clear(); skin.data.materials.append(body)
eyes=[]
for i in range(2):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.0085); e=bpy.context.object; e.data.materials.append(mat("eye",(0,0,0),.5,(1,.9,.75),8)); eyes.append(e)
cam=bpy.data.cameras.new("c"); cam.lens=30; c=bpy.data.objects.new("c",cam); sc.collection.objects.link(c); sc.camera=c
cam.dof.use_dof=True; cam.dof.aperture_fstop=1.8
base=ar.location.copy(); FPS=15
sm=lambda x:max(0,min(1,x))**2*(3-2*max(0,min(1,x)))
sc.render.resolution_x,sc.render.resolution_y=720,1280; sc.render.engine="CYCLES"; sc.cycles.samples=14; sc.cycles.use_denoising=True; sc.cycles.max_bounces=4
sc.render.use_persistent_data=False; sc.view_settings.view_transform="AgX"; sc.view_settings.exposure=-.1
W0=pose("walk",0)
for n in FR:
    t=n/FPS
    walking=min(t,6.3); wf=(walking*.6*24)%23.2
    P=pose("walk",wf); I=pose("idle",((t*.5)*24)%60); k=sm((t-5.9)/.9)
    y=7.2-.94*(walking if walking<5.9 else 5.9+(walking-5.9)*.5)
    lunge= t>=8.9
    if lunge: y=-1.12+.12*(1-sm((t-8.9)/.25))
    ad.action=None
    for bn,(lo,q) in P.items():
        b=ar.pose.bones[bn]; lo2,q2=I[bn]; b.location=lo.lerp(lo2,k); b.rotation_quaternion=q.slerp(q2,k)
    for n_ in ("LeftForeArm","RightForeArm"): pb(n_).scale=(1,1.32,1)  # arms a bit too long
    hd=pb("Head"); tilt=sm((t-6.9)/1.1)*.55 if not lunge else -.3
    hd.rotation_quaternion=hd.rotation_quaternion@Euler((0,0,tilt)).to_quaternion()
    ar.location=base+Vector((0,y,0)); bpy.context.view_layer.update()
    H=ar.matrix_world@hd.head; up=(ar.matrix_world@hd.tail-H).normalized()
    right=up.cross(Vector((0,-1,0))).normalized() if True else None; fwd=right.cross(up).normalized()
    if fwd.y>0: fwd=-fwd
    for i,e in enumerate(eyes): e.location=H+up*.075+right*(.032 if i else -.032)+fwd*.14
    # camera: slow push, a small hand-held drift, a jolt at the lunge
    j=.025*math.sin(t*61)*max(0,1-(t-8.9)/.5) if lunge else 0
    c.location=Vector((.12*(1-sm(t/6))+.006*math.sin(t*2.3)+j,-2.2+.35*sm(t/8),1.42+.008*math.sin(t*3.1)))
    target=Vector((0,3,1.25)) if not lunge else H
    c.rotation_euler=(target-c.location).to_track_quat("-Z","Y").to_euler()
    cam.dof.focus_distance=(H-c.location).length
    # bulbs: flicker as it passes, black out just before it is on you
    fl=1.0
    if 3.0<t<3.5: fl=.15 if int(t*15)%2 else 1
    off=8.35<=t<8.9
    l1.data.energy=0 if off else 55*fl; l2.data.energy=0 if off else 14*fl; l3.data.energy=2 if off else 45; l4.data.energy=4 if not lunge else 9
    for e in eyes: e.hide_render=t<6.8
    sc.render.filepath=f"{OUT}/f{n:04d}.png"; bpy.ops.render.render(write_still=True); print("R",n,flush=True)
