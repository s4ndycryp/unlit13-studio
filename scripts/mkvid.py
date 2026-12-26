"""python3 scripts/mkvid.py <body.txt> <proj> <File> <Comp> <FRAMES const> <Component>: fills @IMP@/@HELP@ from Wash.tsx, writes the .tsx, registers it in Root."""
import sys,os
b,proj,F,C,FR,CO=sys.argv[1:7]; w=open('src/videos/wash1/Wash.tsx').read().split('\n')
i=next(k for k,l in enumerate(w) if l.startswith('const build')); j=next(k for k,l in enumerate(w) if l.startswith('  const steel'))
os.makedirs(f'src/videos/{proj}',exist_ok=True); open(f'src/videos/{proj}/{F}.tsx','w').write(open(b).read().replace('@IMP@','\n'.join(w[1:8])).replace('@HELP@','\n'.join(w[i+1:j+1])))
s=open('src/Root.tsx').read(); imp=f'import {{ {CO}, {FR} }} from "./videos/{proj}/{F}";\n'
if imp not in s:
    l='  <Composition id="Wash1" component={WashShort} durationInFrames={WASH_FRAMES} fps={30} width={1080} height={1920} />\n'
    s=(imp+s).replace(l,l+l.replace('Wash1',C).replace('WashShort',CO).replace('WASH_FRAMES',FR)); open('src/Root.tsx','w').write(s)
