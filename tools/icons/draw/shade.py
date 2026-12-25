# how the shading of a set compares with the 232 the user passed: python3 shade.py [ids or json file]. Per material (a joined patch of one colour family, 30 cells or more), the share of each tone, light to dark
import json,sys,collections,os
H=os.path.dirname(os.path.abspath(__file__))+'/../page/';J=json.load(open(H+'icons.json'))
F={'red':'wihrRH','gold':'wayYf','green':'wlgGj','blue':'wxbBX','purple':'wvPVW','wood':'wEenNK','grey':'wsdDI','steel':'wSuUL','orange':'wOoM','pink':'wApmZ'}
def mats(g):
    g=g.replace('/','')
    for f,t in F.items():
        S={i for i in range(576) if g[i] in t[1:]};
        while S:
            q=[S.pop()];c=list(q)
            while q:
                i=q.pop()
                for d in(1,-1,24,-24):
                    j=i+d
                    if j in S and not(abs(d)==1 and j//24!=i//24):S.remove(j);q.append(j);c.append(j)
            if len(c)>=30:yield f,collections.Counter(g[i] for i in c),c,g
def stat(G):
    big=[];pal=[];deep=[];n=[];gl=[];by=collections.defaultdict(list)
    for g in G:
        for f,c,L,gg in mats(g):
            t=F[f][1:];tot=sum(c.values());sh=[c[k]/tot for k in t];big.append(max(sh));n.append(sum(x>.04 for x in sh));by[f].append(sh)
        w=[i for i in range(576) if g.replace('/','')[i]=='w'];gl.append(0<len(w)<=4)
    m=lambda v:round(sum(v)/max(1,len(v)),2)
    print(len(big),'materials; biggest tone',m(big),'tones used',m(n),'icons with a glint of 1 to 4 white cells',m(gl))
    for f in F:
        if by[f]:print('  ',f.ljust(7),len(by[f]),' '.join(f'{k} {m([s[i] for s in by[f]])}' for i,k in enumerate(F[f][1:])))
if __name__=='__main__':
    print('THE 232');stat([r['g'] for r in J if r['s'] in 'fbc'])
    G={}
    for f in sys.argv[1:]:G.update(json.load(open(f)))
    if G:print('THESE',len(G));stat(G.values())
