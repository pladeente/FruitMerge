"""python3 make.py <batch number> [item]: draws a batch into ../batch-N: strips, scenes.json, icons, gifs, icons.png, sheet.png, and checks them.
batchN.py gives P (id,part)->frames, iconsN.py gives I id->icon, scenesN.py gives ITEMS, GIF (id -> list of pictures, real size), SHEET (id -> still at rest, still at the height of its move)."""
import sys,os,json,importlib
from PIL import Image,ImageDraw
HERE=os.path.dirname(os.path.abspath(__file__));N=sys.argv[1];ONE=sys.argv[2] if len(sys.argv)>2 else None;OUT=os.path.join(HERE,'..','batch-'+N);os.makedirs(OUT,exist_ok=True)
b=importlib.import_module('batch'+N);ic=importlib.import_module('icons'+N);sc=importlib.import_module('scenes'+N)
CREAM='#f4ead2'
def up(im,k):return im.resize((im.size[0]*k,im.size[1]*k),0)
bad=[];J=[]
pal={tuple(int(v[i:i+2],16) for i in(1,3,5)) for v in json.load(open(os.path.join(HERE,'../../../tools/icons/page/pal.json')))['n'].values()}
for (id,pt),v in b.P.items():
    F=v['f'];w,h=F[0].size;S=Image.new('RGBA',(w*len(F),h))
    for n,f in enumerate(F):
        if f.size!=(w,h):bad.append((id,pt,n,'size'))
        S.paste(f,(n*w,0));px=f.load();A={px[x,y][3] for x in range(w) for y in range(h)}
        if A-{0,255}:bad.append((id,pt,n,'half see-through'))
        open_=pt in sc.OPEN or (id,pt) in sc.OPEN
        for x in range(w):
            for y in range(h):
                if px[x,y][3]:
                    if (x in(0,w-1) or y==0 or (y==h-1 and v['foot'][1]!=h-1)) and not open_:bad.append((id,pt,n,'edge',x,y))
                    if px[x,y][:3]!=(42,26,58) and not open_:
                        for a,c in((1,0),(-1,0),(0,1),(0,-1)):
                            if not(0<=x+a<w and 0<=y+c<h) or not px[x+a,y+c][3]:bad.append((id,pt,n,'open line',x,y));break
        if v['foot'][1]==h-1 and (id,pt) not in getattr(sc,'AIR',()) and not any(px[x,h-1][3] for x in range(w)):bad.append((id,pt,n,'foot off the ground'))
    S.save(f'{OUT}/{id}-{pt}.png');J.append(dict(id=id,part=pt,w=w,h=h,n=len(F),fps=v['fps'],loop=v['loop'],foot=v['foot']))
for id,im in ic.I.items():
    im.save(f'{OUT}/{id}-icon.png');px=im.load()
    if im.size!=(24,24):bad.append((id,'icon size'))
    for x in range(24):
        for y in range(24):
            p=px[x,y]
            if p[3] not in(0,255):bad.append((id,'icon alpha',x,y))
            if p[3]:
                if p[:3] not in pal:bad.append((id,'icon colour',x,y,p))
                if p[:3]!=(42,26,58) and any(not(0<=x+a<24 and 0<=y+c<24) or not px[x+a,y+c][3] for a,c in((1,0),(-1,0),(0,1),(0,-1))):bad.append((id,'icon open line',x,y))
    J.append(dict(id=id,part='icon',w=24,h=24,n=1,fps=12,loop=False,foot=[12,23]))
    bb=im.getbbox();print(id,'icon',bb[2]-bb[0],'x',bb[3]-bb[1],bb)
open(OUT+'/scenes.json','w').write('[\n'+',\n'.join(json.dumps(j) for j in J)+'\n]\n')
for j in J:
    s=Image.open(f"{OUT}/{j['id']}-{j['part']}.png").size
    if s!=(j['w']*j['n'],j['h']):bad.append((j,'strip width'))
for id in sc.ITEMS:
    if ONE and ONE!=id:continue
    F=[up(f.convert('RGB'),4) for f in sc.GIF[id]()];cols=Image.new('RGB',(F[0].size[0],F[0].size[1]*min(len(F),60)));step=max(1,-(-len(F)//60))
    for n,f in enumerate(F[::step][:60]):cols.paste(f,(0,n*F[0].size[1]))
    # the 120 commonest colours go in as they are, so the cream and the dark line stay true, the rest is quantized
    top=[c for _,c in sorted(cols.getcolors(1<<24),reverse=True)[:120]];r_=cols.quantize(256-len(top),dither=0).getpalette()[:3*(256-len(top))];q=Image.new('P',(1,1));q.putpalette([v for c in top for v in c]+r_);F=[f.quantize(palette=q,dither=0) for f in F]
    # 12 a second: 80 and 90 ms in turn, because a gif counts in hundredths
    F[0].save(f'{OUT}/{id}.gif',save_all=True,append_images=F[1:],duration=[80 if n%3 else 90 for n in range(len(F))],loop=0,optimize=False)
# icons.png
I=ic.I;names=sc.ITEMS;H=262;W=Image.new('RGB',(1290,H*len(names)),'#f1e2c6');d=ImageDraw.Draw(W)
for n,(id,nm) in enumerate(names.items()):
    y=n*H;im=I[id];W.paste(up(im,10),(10,y+12),up(im,10));d.text((262,y+6),nm,fill='#2a1a3a',font_size=18)
    for m,bg in enumerate(('#f1e2c6','#3b2650')):
        x0=262+m*510;d.rectangle([x0,y+32,x0+500,y+250],fill=bg,outline='#c9a878');x=x0+14
        for q,g in enumerate([im]+[sc.gameicon(h) for h in sc.HALVES.get(id,[])+sc.NEAR.get(id,[])]):   # the new one first, then the ones of the game it could be taken for
            for z,yy in((72,46),(48,134),(24,196),(15,226)):
                t=g.resize((15,15),Image.BOX) if z==15 else up(g,z//24);W.paste(t,(x+(72-z)//2,y+yy),t)
            x+=100
W.save(OUT+'/icons.png')
# sheet.png: four times the size, then at real size on cream and on dark
cells=[(nm,sc.SHEET[id]()) for id,nm in names.items()];k=4;cw=max(z.size[0] for _,q in cells for z in q)*k+24;RH=[max(z.size[1] for _,q in cells[r:r+1] for z in q)*k+44 for r in range(len(cells))]
ch=max(z.size[1] for _,q in cells for z in q);rw=sum(z.size[0]+10 for _,q in cells for z in q)+20
W=Image.new('RGB',(max(cw*2,rw),sum(RH)+2*(ch+22)),CREAM);d=ImageDraw.Draw(W);y=0
for (nm,q),h in zip(cells,RH):
    d.text((10,y+6),nm,fill='#2a1a3a',font_size=18)
    for m,z in enumerate(q):t=up(z,k);W.paste(t,(10+m*cw,y+h-8-t.size[1]),t)
    y+=h
for m,bg in enumerate((CREAM,'#241636')):
    d.rectangle([0,y,W.size[0],y+ch+22],fill=bg);x=10
    for nm,q in cells:
        for z in q:W.paste(z,(x,y+10+ch-z.size[1]),z);x+=z.size[0]+10
    y+=ch+22
W.save(OUT+'/sheet.png')
from collections import Counter
print('FAULTS',len(bad),Counter((q[0],q[1],q[3]) if len(q)>3 else q for q in bad).most_common(40));print(bad[:30])
