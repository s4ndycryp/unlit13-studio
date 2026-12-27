"""Taxi part 2 drawings -> public/taxi2/*.png: the same parcel-faced man (taxi1/poses.py), now crouched on the roof without his bag."""
exec(open("taxi1/poses.py").read().split('if __name__')[0])
def crouch(mode):
    s=sit(mode); b=f'<g transform="translate(0 700)">{bag(False)}</g>'; assert b in s; s=s.replace(b,"")
    return s+drips((180,300,470,590),1150,random.Random(5),.8)
save("taxi2",{"r_hid":(760,1400,-10,crouch("hid")),"r_face":(760,1400,-10,crouch("open")),"p_lean":(760,1200,-10,lean()),"face":(700,640,0,parcel(350,330,1.2,"open")),"bago":(760,420,0,bag(True)),
  **{n:(700,1200,-60,hero(m,ME,"short","down")) for n,m in (("g_look","look"),("g_blink","blink"),("g_side","side"),("g_stare","shock"),("g_sideL","shockL"),("g_calm","calm"))}},1.3)
