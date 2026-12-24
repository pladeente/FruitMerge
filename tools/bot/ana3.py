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
    print('\n## Items against no item, all bots | simple | average | great');rows=[]
    for i in IT:
        G=[g(new,i,k) for k in(1,2,3)];p=[pair(G[k-1],N[k]) for k in(1,2,3)];a=sum(p,[])
        if len(a)<int((sys.argv+[6])[1]):continue
        v=[r for x in G for r in x.values()];rows.append((ms(a),i,[ms(x) for x in p],sum(r[1] for r in v)/len(v)))
    for (m,e,n),i,p,w in sorted(rows,reverse=True):print(f"{nm(i)[:22].ljust(22)} r{IT[i]['r']}{'F' if IT[i]['fu'] else ' '} {m:+.2f} ±{e:.2f} n{n} win {100*w:.0f}% | "+' '.join(f'{x[0]:+.1f}' for x in p))
