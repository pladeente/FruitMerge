"""python3 -B export.py: checks every frame, then writes <name>.png, <name>.gif, sheet.png and all-moving.gif one folder up."""
import importlib,os
from build import *
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
COMMON=['weepy','clove','pip','crumbs','popper','toasty','steep','billy'];RARES=['slice','drago','pumpkini','disco','pina','genie','kraken']
KEY=dict(weepy=5,clove=5,pip=5,crumbs=5,popper=5,toasty=5,steep=5,billy=5,slice=11,drago=10,pumpkini=10,disco=12,pina=10,genie=11,kraken=9)
def pal(cols):
    p=[rgb(BG)]+sorted(cols-{rgb(BG)});i=Image.new('P',(1,1));i.putpalette(sum(p,())+(0,0,0)*(256-len(p)));return i
def gif(path,seq):
    """seq: (picture, steps of an eighth of a second)"""
    t=0;D=[]
    for _,n in seq: a=round(t*12.5);t+=n;D.append((round(t*12.5)-a)*10)
    seq[0][0].save(path,save_all=True,append_images=[q for q,_ in seq[1:]],duration=D,loop=0,disposal=1,optimize=False)
def main():
    A={};T={}
    for mod in COMMON+RARES:
        M=importlib.import_module(mod);fs=M.frames();rare=mod in RARES;A[mod]=(M,fs,rare)
        check(M.NAME,fs,*((16,24) if rare else (8,12)));w,h=fs[0].w,fs[0].h;s=Image.new('RGBA',(w*len(fs),h),(0,0,0,0))
        for i,f in enumerate(fs): s.paste(im(f),(i*w,0))
        s.save(f'{OUT}/{M.NAME}.png');p=pal({rgb(c) for f in fs for c in f.m.values()})
        big=[im(f,BG).convert('RGB').resize((w*8,h*8),0).quantize(palette=p,dither=0) for f in fs]
        gif(f'{OUT}/{M.NAME}.gif',[(big[i],n) for i,n in M.HOLD])
        L=[i for i,n in M.HOLD for _ in range(n)];T[mod]=L
    # the sheet: standing and trick, at 6 times; then all standing as big as they are beside each other in the game; then the same in grey
    def row(items,z,rz):
        L=[im(f,BG).convert('RGB').resize((f.w*(rz if r else z),f.h*(rz if r else z)),0) for f,r in items];o=Image.new('RGB',(sum(i.width for i in L),max(i.height for i in L)+12),rgb(BG));x=0
        for i in L: o.paste(i,(x,o.height-6-i.height));x+=i.width
        return o
    two=lambda m:[(A[m][1][i],A[m][2]) for i in(0,KEY[m]-1)]
    R=[row(sum((two(m) for m in COMMON[:4]),[]),6,6),row(sum((two(m) for m in COMMON[4:]),[]),6,6),row(sum((two(m) for m in RARES[:3]),[]),6,6),row(sum((two(m) for m in RARES[3:5]),[]),6,6),row(sum((two(m) for m in RARES[5:]),[]),6,6)]
    def crop(f):
        xs=[x for x,_ in f.m];g=F(max(xs)-min(xs)+5,f.h,f.P);g.m={(x-min(xs)+2,y):c for (x,y),c in f.m.items()};return g
    R.append(row([(crop(A[m][1][0]),A[m][2]) for m in COMMON+RARES],6,3))
    W=max(r.width for r in R);H=sum(r.height for r in R);o=Image.new('RGB',(W,H),rgb(BG));y=0
    for r in R: o.paste(r,(0,y));y+=r.height
    q=Image.new('RGB',(W,H*2));q.paste(o);q.paste(o.convert('L').convert('RGB'),(0,H));q.save(f'{OUT}/sheet.png')
    # everyone at once
    N=max(len(l) for l in T.values());cw,ch,cols=160,132,5;cells=COMMON+RARES;rows=-(-len(cells)//cols);p=set()
    for m in cells: p|={rgb(c) for f in A[m][1] for c in f.m.values()}
    big={m:[im(f).resize((f.w*(2 if A[m][2] else 4),f.h*(2 if A[m][2] else 4)),0) for f in A[m][1]] for m in cells};F0=[]
    for t in range(N):
        o=Image.new('RGBA',(cw*cols,ch*rows),rgb(BG)+(255,))
        for k,m in enumerate(cells):
            L=T[m]+([i for i in (0,1,2,3) for _ in(0,1)]*9 if A[m][2] else [0]*N);b=big[m][L[t]];x=k%cols*cw+cw//2-b.width//2;y=(k//cols+1)*ch-4-b.height
            o.alpha_composite(b,(max(0,x),max(0,y)),(max(0,-x),max(0,-y)))
        F0.append(o.convert('RGB'))
    if len(p)>255: P0=F0[0].quantize(256);
    else: P0=pal(p)
    seq=[]
    for f in F0:
        if seq and seq[-1][2]==f.tobytes(): seq[-1][1]+=1
        else: seq.append([f.quantize(palette=P0,dither=0),1,f.tobytes()])
    gif(f'{OUT}/all-moving.gif',[(a,n) for a,n,_ in seq]);print('all colours',len(p),'steps',N)
if __name__=='__main__': main()
