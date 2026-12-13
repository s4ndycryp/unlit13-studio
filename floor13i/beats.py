import json,sys
LS=json.load(open(sys.argv[1])) if len(sys.argv)>1 else [0.25,4.6,10.5,13.8,17.1,19.6,24.2,27.1,30.2,34.3,36.9,45.4,52.2,55.8,59.8]
ls=lambda i,d=0: LS[i-1]+d
B=[0,ls(1,1.75),ls(2),ls(2,.95),ls(2,1.85),ls(3,-1.15),ls(3),ls(3,1.55),ls(4),ls(4,1.55),ls(5),ls(6),ls(6,1.9),ls(7),ls(8),ls(9),ls(9,1.7),ls(10),ls(11),ls(11,3.1),ls(11,5.2),ls(12),ls(12,3.1),ls(13),ls(14),ls(15),ls(15)+2.6]
print(",".join(str(round((B[i]+B[i+1])/2*30)) for i in range(len(B)-1)))
