# python3 scripts/cardsheet.py <proj>: the contact sheet at the end of <proj>/poses.py, with the python that has PIL -> out/<proj>/cards.png
import sys; p = sys.argv[1]
exec("from PIL import Image\n" + "\n".join(l[4:] for l in open(f"{p}/poses.py").read().split("from PIL import Image\n")[1].splitlines()))
