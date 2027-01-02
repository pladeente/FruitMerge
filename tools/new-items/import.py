# the new items' scenes as Duet drew them (claude/new-items-art-hgekci, art/new-items/batch-N), turned into new-art.js, and their icons into letters for icons24.js
# python3 tools/new-items/import.py <folder with batch-N> [icons]   (items: IDS below; `icons` prints the 24x24 grids instead)
# Each part: [width, foot x, foot y, frames]. A frame is runs of letters, row after row: a number, then the colour's letter (`.` see-through). Two frames that are the same are written once, the later one as the number of the first.
import json,sys,os
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__))+'/../../';A=sys.argv[1]+'/'
IDS={1:'scales2 skewer trapd bowl2 sunglass capsule',2:'globe freeze2 claw ubend'}
AB='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&()*+,-/:;<=>?@[]^_{|}~'
N={v:k for k,v in json.load(open(H+'tools/icons/page/pal.json'))['n'].items()}
def fr(im,n,w):
    return [im.crop((i*w,0,i*w+w,im.height)) for i in range(n)]
if 'icons' in sys.argv:
    for b,ids in IDS.items():
        for id in ids.split():
            im=Image.open(f'{A}batch-{b}/{id}-icon.png').convert('RGBA');px=im.load()
            print(id+':`\n'+'\n'.join(''.join('.' if px[x,y][3]<128 else N['#%02x%02x%02x'%px[x,y][:3]] for x in range(24)) for y in range(24))+'\n`,')
    sys.exit()
out=[];mx=0
for b,ids in IDS.items():
    J=json.load(open(f'{A}batch-{b}/scenes.json'))
    for id in ids.split():
        P={};parts=[]
        for j in J:
            if j['id']!=id or j['part']=='icon':continue
            im=Image.open(f"{A}batch-{b}/{id}-{j['part']}.png").convert('RGBA');w,h,n=j['w'],j['h'],j['n'];assert im.size==(w*n,h),(id,j['part'],im.size)
            fs=[];seen={}
            for i,f in enumerate(fr(im,n,w)):
                s='';pv=None;c=0
                def put():
                    return ('' if c<2 else str(c))+pv
                for p in f.getdata():
                    assert p[3] in(0,255),(id,j['part'],'half see-through',p)
                    k='.' if not p[3] else P.setdefault('%02x%02x%02x'%p[:3],None) or P.__setitem__('%02x%02x%02x'%p[:3],AB[sum(v is not None for v in P.values())]) or P['%02x%02x%02x'%p[:3]]
                    if k==pv:c+=1
                    else:
                        if pv:s+=put()
                        pv=k;c=1
                if pv!='.':s+=put()
                if s in seen:fs.append(str(seen[s]))
                else:seen[s]=i;fs.append("'"+s+"'")
            parts.append(f"  {j['part']}:[{w},{j['foot'][0]},{j['foot'][1]},{h},[{','.join(fs)}]]")
        mx=max(mx,len(P));assert len(P)<=len(AB)
        out.append(f" {id}:{{P:'{' '.join(v+k for k,v in P.items())}',\n"+',\n'.join(parts)+'}')
open(H+'new-art.js','w').write("""/* Overripe: the new items' scenes as Duet drew them (v1.307), made by tools/new-items/import.py from its pictures (claude/new-items-art-hgekci, art/new-items): never edit by hand.
   Each item: its colours, a letter each, then its parts [width, foot x, foot y, height, frames]. A frame is runs of letters row after row (a number, then the colour, `.` see-through); a plain number is the frame it repeats. NIA (splash10.js) reads it. */
const NART={
"""+',\n'.join(out)+'\n};\n')
print(os.path.getsize(H+'new-art.js'),'bytes, most colours',mx)
