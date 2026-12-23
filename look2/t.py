from chars import render
base = dict(eye=1, lx=0, ly=0, mouth="flat", brow=0)
render({"t1.png": ("girl", dict(base, view="front")), "t2.png": ("girl", dict(base, view="side", walk=True, ph=.2, torch=True, mouth="o")),
        "t3.png": ("girl", dict(base, view="front", eye=1.15, mouth="scream", brow=1, lift=60, arms=1, iris=15)), "t4.png": ("thing", dict(reach=.6, grin=1))})
