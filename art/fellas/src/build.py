import sys,importlib
from kit import *
from PIL import Image,ImageDraw
def im(f,bg=None):
    i=Image.new('RGBA',(f.w,f.h),(0,0,0,0) if bg is None else rgb(bg)+(255,))
    for (x,y),c in f.m.items():
        assert 0<=x<f.w and 0<=y<f.h,('outside',x,y,c)
        i.putpixel((x,y),rgb(c)+(255,))
    return i
AIR={'pina':(9,10,11),'pina-rocks':(9,10,11)}   # off the ground on purpose
def check(n,fs,lo,hi):
    bad=[]; allc=set()
    for k,f in enumerate(fs,1):
        m=f.m; allc|=set(m.values()); g=lambda x,y:m.get((x,y))
        for (x,y),c in m.items():
            if c!=K and any(g(x+a,y+b) is None for a,b in((1,0),(-1,0),(0,1),(0,-1))): bad.append((k,'open line',x,y))
            if not any(g(x+a,y+b)==c for a in(-1,0,1) for b in(-1,0,1) if a or b): bad.append((k,'lone',x,y,c))
        ys=[y for _,y in m]; xs=[x for x,_ in m]
        if max(ys)!=f.h-1 and k not in AIR.get(n,()): bad.append((k,'feet at',max(ys)))
        # pieces not joined to the body
        seen=set();parts=[]
        for q in m:
            if q in seen: continue
            st=[q];seen.add(q);nn=0
            while st:
                x,y=st.pop();nn+=1
                for a in(-1,0,1):
                    for b in(-1,0,1):
                        r=(x+a,y+b)
                        if r in m and r not in seen: seen.add(r);st.append(r)
            parts.append(nn)
        fx=[x for x,y in m if y>=f.h-2] or [0]
        print(n,k,'box',min(xs),min(ys),max(xs),max(ys),'size',max(xs)-min(xs)+1,max(ys)-min(ys)+1,'pieces',sorted(parts,reverse=1),'feet mid',(min(fx)+max(fx))/2,'eye px',sum(c==W for c in m.values()))
    print(n,'colours',len(allc),'' if lo<=len(allc)<=hi else 'OUT OF RANGE',f'(want {lo}-{hi})')
    ln=[b for b in bad if b[1]=='lone']
    print('  single cells:',len(ln),' '.join(f'{b[0]}:{b[2]},{b[3]}' for b in ln) if '-v' in sys.argv else '')
    for b in bad:
        if b[1]!='lone': print('  !',b)
def strip(fs,z,bg=BG,cols=99,grey=0,gap=4):
    cols=min(cols,len(fs));r=-(-len(fs)//cols);w,h=fs[0].w*z,fs[0].h*z
    o=Image.new('RGB',(cols*(w+gap)+gap,r*(h+gap)+gap),rgb('#5b3f8c'))
    for k,f in enumerate(fs): o.paste(im(f,bg).convert('RGB').resize((w,h),0),(gap+k%cols*(w+gap),gap+k//cols*(h+gap)))
    return o.convert('L').convert('RGB') if grey else o
if __name__=='__main__':
    n=sys.argv[1];M=importlib.import_module(n);fs=M.frames();rare=getattr(M,'RARE',0)
    check(n,fs,*((16,24) if rare else (8,12)))
    z=int(sys.argv[2]) if len(sys.argv)>2 else 10
    strip(fs,z,cols=int(sys.argv[3]) if len(sys.argv)>3 else 3).save(n+'_x.png')
