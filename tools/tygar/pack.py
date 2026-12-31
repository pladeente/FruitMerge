"""packs drawn frames into the game's file: colours by letter, rows run-length, each row stored once (the Scalper's format, scalper.js)"""
import json
J=lambda x:json.dumps(x,separators=(',',':'),ensure_ascii=False)
def lone(g,x,y):
    c=g[y,x];h,w=g.shape
    return c is not None and not any(0<=x+i<w and 0<=y+j<h and g[y+j,x+i]==c for i in(-1,0,1) for j in(-1,0,1) if i or j)
def enc(r):
    o='';i=0
    while i<len(r):
        j=i
        while j<len(r) and r[j]==r[i]: j+=1
        o+=(str(j-i) if j-i>1 else '')+r[i];i=j
    return o
def patch(base,g):
    import numpy as np
    d=np.nonzero(g!=base);y0,y1,x0,x1=d[0].min(),d[0].max()+1,d[1].min(),d[1].max()+1
    return g[y0:y1,x0:x1],[int(x0),int(y0)]
def pack(name,G,A,S,L,W):
    cs={}
    for g in G.values():
        for c in g.ravel():
            if c: cs[c]=cs.get(c,0)+1
    AB=[chr(i) for i in range(33,127) if chr(i) not in "0123456789.,\"'\\`$"]+[chr(i) for i in range(0xC0,0x17F)]
    P={c:AB[i] for i,c in enumerate(sorted(cs,key=lambda c:-cs[c]))};RW=[];RI={};F={}
    for k,g in G.items():
        q=[]
        for r in g:
            e=enc([P[c] if c else '.' for c in r])
            if e not in RI: RI[e]=len(RW);RW.append(e)
            q.append(RI[e])
        F[k]=[g.shape[1],g.shape[0],q]
    for k,v in S.items():
        for i,_ in v:
            if not k.startswith('close_') and i not in F: print('no frame',k,i)
            if k.startswith('close_') and i and not any(n+i in F for n in('s_','u_')): print('no patch',k,i)
    print(name,'colours',len(P),'frames',len(F),'rows',len(RW))
    return 'const '+name+'={P:'+J({v:k for k,v in P.items()})+',\nR:'+J(RW)+',\nF:{'+',\n'.join(J(k)+':'+J(v) for k,v in F.items())+'},\nA:'+J(A)+',\nS:{'+',\n'.join(J(k)+':'+J(v) for k,v in S.items())+'},\nL:'+L+',\nW:'+J(W)+'};\n'
