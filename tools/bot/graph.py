# The balance page of the wiki (28 Dec): python3 graph.py <folder of raw results> writes tools/synergy/page/balance.json
# In the folder: cv*.out.json (rbot.js, setups great1 to simple8), cx_*.json and ev_*.json (the same seeds with one rule changed, PRE), sg.out.json (contract signing), ct.json and cu.json (jars.js)
import json,glob,os,sys
from statistics import mean,stdev
D=sys.argv[1];OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../synergy/page/balance.json')
ld=lambda f:json.load(open(os.path.join(D,f)));BOT=['great','average','simple'];SH={'g':'great','a':'average','s':'simple'}
dp=lambda r:8 if r['win'] else min(8,r['depth']);ci=lambda x:round(1.96*stdev(x)/len(x)**.5,2) if len(x)>1 else 0
B={}
for f in glob.glob(os.path.join(D,'cv*.out.json')):
    for k,v in json.load(open(f)).items():
        if k[0]!='_':
            for r in v:
                if not r.get('err'):B[k,r['seed']]=r
def sm(L):
    x=[dp(r) for r in L];return dict(n=len(L),m=round(mean(x),2),e=ci(x),w=sum(1 for r in L if r['win']),sv=[round(100*sum(a>=d for a in x)/len(x)) for d in range(1,9)])
now={b:{k:sm([r for (n,s),r in B.items() if n==b+str(k)]) for k in range(1,9)} for b in BOT}
# jars lost, all Ripeness together: [played, lost] for each depth, normal jars (mini bosses too) and boss jars
lost={}
for b in BOT:
    J={'n':[[0,0] for _ in range(8)],'b':[[0,0] for _ in range(8)]}
    for (n,s),r in B.items():
        if n[:-1]!=b:continue
        for i,l in enumerate(r['lg']):
            if l[0]<9:
                c=J['b' if l[1]==2 else 'n'][l[0]-1];c[0]+=1;c[1]+=i==len(r['lg'])-1 and not r['win']
    lost[b]=J
V=[('r3','The easier start','In the game since v1.262. Targets 15% lower at Ripeness 1 and 10% lower at 2 and 3. 2 more coins a jar at 1 and 1 more at 2 and 3. Only the mild curses at 1 and 2, and from 3 on the harder ones come later in the run.','ev_r3.json'),('mix','The easier start, first try','As the easier start, but Ripeness 3 had targets only 5% lower and no extra coin.','ev_mix.json'),('weak','Only the mild curses','The seven mildest curses on your drops and the four mildest on your Orchard, at every depth.','ev_weak.json'),('coin2','2 more coins a jar','Every jar pays 2 coins more.','ev_coin2.json'),('shelf','1 more charm in the shop','Every shop offers 6 charms, not 5.','ev_shelf.json'),('three','All three','Mild curses, 2 more coins a jar and 1 more charm in every shop.','ev_three.json'),('quota85','Targets 15% lower','Every jar asks for 15% less.','ev_quota85.json'),('drops2','2 more drops a jar','Every jar gives 2 more drops.','ev_drops2.json'),('tier','Harder curses later','Mild curses at depths 1 and 2, medium at 3 to 5, the hardest from 6 on.','cx_tier.json'),('none','No curses','Bosses bring no curse at all.','cx_none.json')]
var=[]
def comp(d,base=None):
    o={}
    for k,v in d.items():
        if k[0]=='_':continue
        q=k if len(k)>3 else SH[k[0]]+k[1:];P=[(B[q,r['seed']],r) for r in v if not r.get('err') and (q,r['seed']) in B]
        if len(P)<20:continue
        df=[dp(y)-dp(x) for x,y in P];o.setdefault(q[:-1],{})[int(q[-1])]=dict(sm([y for x,y in P]),b=round(mean(dp(x) for x,y in P),2),bw=sum(1 for x,y in P if x['win']),d=round(mean(df),2),de=ci(df))
    return o
for i,n,t,f in V:
    if os.path.exists(os.path.join(D,f)):
        c=comp(ld(f))
        if i=='r3':
            m=comp(ld('ev_mix.json')) # the same rules but at Ripeness 3
            for b in m:c[b]={**m[b],**c.get(b,{})}
        if c:var.append(dict(id=i,n=n,t=t,r=c))
sg={};d=ld('sg.out.json')
for k in('1','5'):sg[k]={v:dict(sm(L),j=round(mean(sum(1 for l in r['lg'] if l[6]) for r in L),1)) for v in('no','all','good') for L in[[r for r in d[v+k] if not r.get('err')]]}
def jars(f):
    r=[x for x in ld(f) if not str(x[4]).startswith('err')];B0={(x[1],x[2]):x for x in r if x[0]=='none'};dr=lambda x:x[6] if x[3] else -26*(1-min(1,x[5]));o=[]
    for v in sorted({x[0] for x in r}-{'none'}):
        P=[(B0[x[1],x[2]],x) for x in r if x[0]==v and (x[1],x[2]) in B0];a=[dr(p)-dr(q) for p,q in P];l=[100*(p[3]-q[3]) for p,q in P];o.append(dict(id=v,n=len(P),c=round(mean(a),2),e=ci(a),l=round(mean(l),1),le=ci(l),ls=round(100*sum(1 for p,q in P if not q[3])/len(P),1),l0=round(100*sum(1 for p,q in P if not p[3])/len(P),1)))
    return sorted(o,key=lambda x:-x['c'])
json.dump(dict(at='28 Dec 2026',v='1.260',now=now,lost=lost,var=var,sign=sg,ct=jars('ct.json'),cu=jars('cu.json')),open(OUT,'w'),separators=(',',':'))
print(os.path.getsize(OUT),'bytes, seeds',{b:now[b][1]['n'] for b in BOT},'tests',[v['id'] for v in var])
