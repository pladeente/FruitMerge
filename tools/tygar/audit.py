"""python3 audit.py tygar-art.js: raw edges (a coloured cell beside a see-through one) and loose cells in every portrait and map frame"""
import re,json,sys
import numpy as np
t=open(sys.argv[1]).read();P=json.loads(re.search(r'\{P:(\{.*?\}),\nR:',t).group(1));R=json.loads(re.search(r'\nR:(\[.*?\]),\nF:',t).group(1));F=json.loads(re.search(r'\nF:(\{.*?\}),\nA:',t,re.S).group(1))
D={'#2a1422'}
def g(k):
    w,h,q=F[k];return np.array([[c for n,c in re.findall(r'(\d*)(\D)',R[i]) for _ in range(int(n or 1))] for i in q],object)
for k in F:
    w,h,_=F[k]
    if (w,h) not in((136,114),(18,17),(54,68)): continue
    a=np.pad(g(k),1,constant_values='#');bad=[];lo=[]
    for y in range(1,h+1):
        for x in range(1,w+1):
            c=a[y,x]
            if c=='.': continue
            nb=[a[y-1,x],a[y+1,x],a[y,x-1],a[y,x+1]]
            if P[c] not in D and '.' in nb and P[c]!='#4a3040': bad.append((x-1,y-1))
            if all(v=='.' for v in nb): lo.append((x-1,y-1))
    if bad or lo: print(k,'raw',len(bad),bad[:6],'loose',lo[:4])
