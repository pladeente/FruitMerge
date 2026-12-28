import json,re
from PIL import Image
J=json.load(open('npc.json'))
def fr(who,id):
    D=J[who];w,h,R=D['F'][id];im=Image.new('RGBA',(w,h));p=im.load()
    for y,n in enumerate(R):
        i=0
        for k,c in re.findall(r'(\d*)(\D)',D['R'][n]):
            k=int(k or 1)
            if c in D['P']:
                v=D['P'][c];v=tuple(int(v[t:t+2],16) for t in(1,3,5))+(255,)
                for x in range(i,i+k): p[x,y]=v
            i+=k
    return im
