import pickle,numpy as np
from PIL import Image
G,A,S=pickle.load(open('all.pkl','rb'))
def im(g):
    a=np.zeros(g.shape+(4,),np.uint8)
    for y,r in enumerate(g):
        for x,c in enumerate(r):
            if c: a[y,x]=[int(c[i:i+2],16) for i in(1,3,5)]+[255]
    return Image.fromarray(a)
I={k:im(g) for k,g in G.items()};BG='#1b1430';FR=[]
def add(i,t):
    if FR and FR[-1][0] is i: FR[-1][1]+=t
    else: FR.append([i,t])
def port(id,px=3,cx=205,cy=216):
    f=Image.new('RGB',(738,360),BG);p=I[id].resize((136*px,114*px),0);f.paste(p,(cx-68*px,cy-66*px),p);return f
def loop(n):
    for id,t in S[n]: add(port(id),t)
Z=[(3,205,216),(4,260,170),(5,320,125),(6,375,87)]
def close(*ids):
    b=I['close_s'].copy()
    for q in ids:
        if q and 's_'+q in I: b.paste(I['s_'+q],tuple(A['s_'+q]))
    return b.crop((12,12,258,132)).resize((738,360),0)
def zoom(r=0):
    for z in(Z[::-1] if r else Z)[1:] if not r else Z[::-1]: add(port('open',*z),2)
for n in('idle','talk','gag','talk','opencoat','openidle'): loop(n)
zoom()
for id,t in S['close_hen']: add(close(id and id),t)
add(close('chosen2','smirk'),12);add(close('chosen2','talk'),2);add(close('chosen2','smirk'),2);add(close('chosen2','talk'),3);add(close('sold2'),10)
for id,t in S['close_poke']: add(close('sold2',id),t)
add(close('sold2'),8);zoom(1)
for n in('shutcoat','sale','laugh','nosale','bye'): loop(n)
fs=[f.quantize(128,dither=0) for f,_ in FR]
fs[0].save('clip.gif',save_all=True,append_images=fs[1:],duration=[round(t*1000/12/10)*10 for _,t in FR],loop=0,disposal=1)
print(len(FR),sum(t for _,t in FR)/12)
# contact sheet, every portrait
N=[k for k in G if G[k].shape==(114,136)]
for p in range(2):
    n=N[p*28:(p+1)*28];s=Image.new('RGB',(7*280,-(-len(n)//7)*236),'#5a4a60')
    for i,k in enumerate(n): q=I[k].resize((272,228),0);s.paste(q,(i%7*280+4,i//7*236+4),q)
    s.save(f'poses-{p+1}.png')
s=Image.new('RGB',(13*112+8,112),'#c9b48a')
for i,k in enumerate(k for k in G if k[:2]=='m_'): q=I[k].resize((108,102),0);s.paste(q,(i*112+6,5),q)
s.save('map-sheet.png')
