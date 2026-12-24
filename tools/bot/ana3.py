# Tables from night3/res.json: python3 tools/bot/ana3.py [min runs an item]. Depths are paired by seed and bot against no item (or old against new), with 95% margins.
import json,os,sys,math,collections as C
B=os.path.dirname(os.path.abspath(__file__));R=json.load(open(B+'/night3/res.json'));IT={i['id']:i for i in json.load(open(B+'/items.json'))};new=R['new'];old=R.get('old',{})
g=lambda D,i,k:{s:r for s,r in D.get(f'{i}|{k}',{}).items() if r[0] is not None and not r[6]}
def ms(a):
    n=len(a);m=sum(a)/n if n else 0;return m,(1.96*math.sqrt(sum((x-m)**2 for x in a)/(n-1)/n) if n>1 else 9),n
def pair(a,b):return [a[s][0]-b[s][0] for s in a if s in b]
def cell(D,i,k):
    v=g(D,i,k).values();m,e,n=ms([r[0] for r in v]);return f'{m:.2f} ±{e:.2f} ({100*sum(r[1] for r in v)/max(1,n):.0f}%, {n})'
nm=lambda i:IT[i]['n'] if i in IT else i
if __name__=='__main__':
    T='0 simple average great'.split()
    print('## No item');N={k:g(new,'None',k) for k in(1,2,3)}
    for k in N:print(T[k],cell(new,'None',k))
    for a,b in((2,1),(3,2)):print(T[a],'-',T[b],'%.2f ±%.2f (%d)'%ms(pair(N[a],N[b])))
    print('\n## Old against new')
    for i in ['None','htrick','splice','seance','kintsugi','tyolk','hhen','zen','abacus','hunter','orchs']:
        p=[pair(g(new,i,k),g(old,i,k)) for k in(1,2,3)];f=lambda D:[r for k in(1,2,3) for s,r in g(D,i,k).items() if s in g(old,i,k) and s in g(new,i,k)]
        if not sum(p,[]):continue
        w=lambda D:'%.2f/%.0f%%'%(sum(r[0] for r in f(D))/len(f(D)),100*sum(r[1] for r in f(D))/len(f(D)))
        print(nm(i).ljust(18),w(old),'->',w(new),'all %+.2f ±%.2f (%d)'%ms(sum(p,[])),*['| %+.2f ±%.2f'%ms(x)[:2] for x in p])
    # item effect: depth = item + seed (each bot on its own), solved together, no item = 0. Better than pairing with no item alone: that one run's luck would sit in every row
    fr=int((sys.argv+[6,0])[2]) if len(sys.argv)>2 else 0;rows=[] # 2nd argument: only seeds from this one on (the extra seeds, chosen before they were played)
    E={};V=C.defaultdict(list)
    for k in(1,2,3):
        D={i:{s:r[0] for s,r in g(new,i,k).items() if int(s)>=fr or i=='None'} for i in ['None',*IT]};D={i:d for i,d in D.items() if d};I=dict.fromkeys(D,0.)
        for _ in range(60):
            S=C.defaultdict(list)
            for i,d in D.items():
                for s,x in d.items():S[s].append(x-I[i])
            S={s:sum(a)/len(a) for s,a in S.items()};I={i:sum(x-S[s] for s,x in d.items())/len(d) for i,d in D.items()};z=I['None'];I={i:x-z for i,x in I.items()}
        E[k]=I
        for i,d in D.items():V[i]+=[(x-S[s],k) for s,x in d.items()]
    print('\n## Items against no item, all bots | simple | average | great')
    for i in IT:
        p=[E[k].get(i) for k in(1,2,3)]
        if None in p or len(V[i])<int((sys.argv+[6])[1]):continue
        sd=[ms([x for x,q in V[i] if q==k]) for k in(1,2,3)];e=math.sqrt(sum(x[1]**2 for x in sd))/3;v=[r for k in(1,2,3) for s,r in g(new,i,k).items() if int(s)>=fr]
        rows.append((sum(p)/3,e,i,p,[100*sum(r[1] for s,r in g(new,i,k).items() if int(s)>=fr)/max(1,sum(int(s)>=fr for s in g(new,i,k))) for k in(1,2,3)],len(v)))
    for m,e,i,p,w,n in sorted(rows,reverse=True):print(f"{nm(i)[:22].ljust(22)} r{IT[i]['r']}{'F' if IT[i]['fu'] else ' '} {m:+.2f} ±{e:.2f} n{n} | "+' '.join(f'{x:+.1f}' for x in p)+' | wins '+' '.join(f'{x:.0f}%' for x in w))
    json.dump({i:[m,e,p,w,n] for m,e,i,p,w,n in rows},open(B+'/night3/items.json','w'))
