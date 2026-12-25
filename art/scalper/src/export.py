from frames import *
import close as CL, mapspr, icon, json, re, pickle
def lone(g,x,y):
    c=g[y,x];h,w=g.shape
    return c is not None and not any(0<=x+i<w and 0<=y+j<h and g[y+j,x+i]==c for i in(-1,0,1) for j in(-1,0,1) if i or j)
def tidy(a,xy):
    for q in xy:
        if lone(a.g,*q): a.tidy(q)
R=((92,7),(89,10),(96,26),(57,34),(30,68),(12,95),(14,99),(69,100),(49,59));O_=((92,7),(89,10),(96,26),(29,54),(37,60),(12,62),(122,62),(120,64),(7,75),(43,76))
G_={}
for k,f in FR.items():
    a=f();tidy(a,O_ if k in('open','openb','open5','open6') or k[:3] in('hen','sho','out') else R);G_[k]=a.g
for k,v in mapspr.F.items(): a=Art(18,17);a.stamp(0,0,v,mapspr.MP);G_[k]=a.g
SD=((106,2),(170,18),(84,22),(134,23),(69,33),(60,34),(204,37),(90,43),(174,79),(214,79));UD=((65,35),(115,75),(79,80),(70,113),(72,114),(60,121),(88,122),(66,127),(55,174))
def cu(up,**k): a=CL.closeup(up,None,**k);tidy(a,UD if up else SD);return a.g
A={}
for n,up in(('s',0),('u',1)):
    base=cu(up);G_['close_'+n]=base
    V_={'talk':dict(mouth='talk'),'smirk':dict(mouth='shut')}
    if up:
        for e in('left','right','blink'): V_['eye_'+e]=dict(eye=e)
    for h in('blink','cluck','front','right','shock'): V_['hen_'+h]=dict(hen=h)
    V_['hen_duck']=dict(hy=9);V_['hen_comb']=dict(hy=17)
    for i in range(4):
        V_['chosen%d'%i]=dict(sel=i);V_['sold%d'%i]=dict(st=['sold' if j==i else 0 for j in range(4)])
    for k,o in V_.items():
        g=cu(up,**o);d=np.nonzero(g!=base);y0,y1,x0,x1=d[0].min(),d[0].max()+1,d[1].min(),d[1].max()+1
        G_[n+'_'+k]=g[y0:y1,x0:x1];A[n+'_'+k]=[int(x0),int(y0)]
cs={}
for g in G_.values():
    for c in g.ravel():
        if c: cs[c]=cs.get(c,0)+1
AB=[chr(i) for i in range(33,127) if chr(i) not in "0123456789.,\"'\\`$"]+[chr(i) for i in range(0xC0,0x17F)]
P={c:AB[i] for i,c in enumerate(sorted(cs,key=lambda c:-cs[c]))};print('colours',len(P))
RW=[];RI={};F_={}
def enc(r):
    o='';i=0
    while i<len(r):
        j=i
        while j<len(r) and r[j]==r[i]: j+=1
        o+=(str(j-i) if j-i>1 else '')+r[i];i=j
    return o
for k,g in G_.items():
    L_=[]
    for r in g:
        e=enc([P[c] if c else '.' for c in r])
        if e not in RI: RI[e]=len(RW);RW.append(e)
        L_.append(RI[e])
    F_[k]=[g.shape[1],g.shape[0],L_]
S_={
'idle':[['rest',14],['rest2',10],['rest',10],['blink',2],['rest',8],['lookl',10],['rest',4],['lookr',10],['rest2',8],['blink',2],['rest',2],['blink',2],['rest',6]],
'gag':[['rest',6],['pop1',3],['pop2',9],['pop3',12],['pop4',9],['pop5',8],['lookr',5],['rest',4]],
'talk':[['say1',2],['say3',1],['say2',2],['say1',2],['say2',1],['say3',2],['tip1',2],['tip2',2],['tip3',1],['tip1',2],['tip2',2],['tip3',2]],
'laugh':[['laugh1',5],['laugh2',2],['laugh3',2],['laugh2',2],['laugh3',2],['laugh2',2],['laugh3',2],['laugh2',3],['laugh1',4]],
'opencoat':[['open1',5],['open2',1],['open3',1],['open4',1],['open5',3],['open6',7],['open',4]],
'shutcoat':[['open',2],['open4',1],['open3',1],['open2',1],['open1',3],['rest',4]],
'openidle':[['open',14],['hen1',2],['open',8],['hen2',14],['openb',2],['hen2',5],['hen3',10],['open',4],['hen4',2],['open',2],['hen4',2],['open',6],['hen5',9],['open',4]],
'opentalk':[['show1',2],['show3',1],['show2',2],['show1',2],['show3',2]],
'sale':[['sale1',4],['sale2',4],['sale3',2],['sale4',14]],
'nosale':[['no1',8],['no2',9],['no3',18],['no4',14]],
'soldout':[['out1',9],['out2',14],['out3',16]],
'bye':[['bye1',5],['bye2',4],['bye3',14],['bye4',16],['bye6',7],['bye5',5],['bye2',2],['bye1',3],['bye7',12]],
'map_idle':[['m_stand',14],['m_breath',10],['m_stand',8],['m_blink',2],['m_stand',6],['m_left',10],['m_stand',4],['m_right',10],['m_breath',8],['m_peek',8],['m_peek2',10],['m_stand',6]],
'map_psst':[['m_psst2',4],['m_psst',3],['m_psst2',2],['m_psst',4],['m_psst2',6]],
'map_tip':[['m_blink',2],['m_tip',14],['m_stand',4]],
'map_go':[['m_go0',3],['m_go1',3]],'map_gone':[['m_go2',6]],
'close_hen':[['',20],['hen_blink',2],['',10],['hen_front',14],['hen_right',12],['',8],['hen_cluck',2],['',2],['hen_cluck',2],['',12]],
'close_poke':[['hen_shock',8],['hen_duck',2],['hen_comb',14],['hen_duck',5],['hen_front',12]],
'close_talk':[['talk',2],['smirk',1],['talk',2],['',2]],
'close_blink':[['eye_blink',2]]}
d=open('../duet/scalper.js').read();lj=re.search(r'\nL:(\{.*?\}),\n',d,re.S).group(1);LN=json.loads(re.sub(r'([{,])([a-z]+):',r'\1"\2":',lj)) if not lj.startswith('{"') else json.loads(lj)
LN['soldout'][0]=["That's the lot. All that's left is the hen."]
LN['soldout'][1]=["Cleaned me out! I'd be upset if I weren't so rich."]
LN['done']=[["Pleasure doing business with you.","Huehuehue..."],["Don't look so sad. They were nearly yours the first time."],["You're a good egg. I'd know, I've got two."],["Tell your friends. Not the police ones."],["If anyone asks, you found it like that."]]
LN['nothing']=[["All that looking and no buying? Rude."],["Suit yourself. The hen liked you, too."],["Not even one? I polished them with my own sleeve."],["Fine. Next time they'll cost more."]]
LN['hen']=[["The hen's not for sale. Don't ask."],["What hen?"],["She's my accountant."],["She came with the coat."],["Eyes on the goods, not on the bird."]]
LN['under']=[["...You didn't see that."]]
H='''/* The Scalper, second version. Drawn 25 Dec. Art only: nothing in the game uses it yet. How to use it: NOTES.md
   SCP.P  colours by letter ('.' is see-through)
   SCP.R  rows, run-length: 12a is twelve a
   SCP.F  frames: id: [wide, high, [row numbers]]. Portraits 136x114, map 18x17, close_s 270x144, close_u 161x306, and patches for the close-ups (s_ sideways, u_ upright)
   SCP.A  where a patch goes on its close-up: [left, top]
   SCP.S  loops: [[id, ticks]], 12 ticks a second. In the close_ loops an id has no s_ or u_, and '' is the bare close-up
   SCP.W  close-up places for both ways: icon box (28x28, a 24 icon sits 2 in), price number (14x8), hen, chin. On the full canvas, 12 spare cells every side
   SCP.L  lines
   scpGrid(id) gives the letters, one string a row. */
'''
w={'s':{'places':[[32,50],[70,50],[172,50],[210,50]],'price':[12,34],'hen':[25,90,41,54],'chin':[137,41],'screen':[246,120]},'u':{'places':[[28,125],[104,125],[28,175],[104,175]],'price':[12,34],'hen':[22,255,41,51],'chin':[82,98],'screen':[137,282]}}
J=lambda x:json.dumps(x,separators=(',',':'),ensure_ascii=False)
js=H+'const SCP={P:'+J({v:k for k,v in P.items()})+',\nR:'+J(RW)+',\nF:{'+',\n'.join(J(k)+':'+J(v) for k,v in F_.items())+'},\nA:'+J(A)+',\nS:{'+',\n'.join(J(k)+':'+J(v) for k,v in S_.items())+'},\nL:'+J(LN)+',\nW:'+J(w)+'};\nfunction scpGrid(id){const f=SCP.F[id];return f[2].map(n=>SCP.R[n].replace(/(\\d*)(\\D)/g,(m,k,c)=>c.repeat(k||1)));}\n/* the Unfair Scalper icon, 24x24, letters from PXP24 */\nconst SCP_ICON='+J(icon.IC)+';\n'
open('scalper.js','w').write(js);pickle.dump((G_,A,S_),open('all.pkl','wb'))
json.dump({k:[[c or '' for c in r] for r in g] for k,g in G_.items()},open('chk.json','w'))
print('bytes',len(js.encode()),'frames',len(F_),'rows',len(RW),A)
