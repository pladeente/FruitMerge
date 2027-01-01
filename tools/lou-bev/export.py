"""python3 export.py <folder>: every frame of Lou and Bev into lou-art.js and bev-art.js, the format of tygar-art.js, regular.js and swindler.js"""
import sys
from concurrent.futures import ProcessPoolExecutor
import close2 as C,places as P,mapspr,lou_poses as LP_,bev_poses as BP_
from base import *
from pack import *
LF=LP_.FR;BF=BP_.FR
LF['none']=BF['none']=lambda:Art(136,114)
MAP={'map_idle':[['m_stand',14],['m_breath',10],['m_stand',8],['m_blink',3],['m_stand',6],['m_left',10],['m_breath',10],['m_blink',3],['m_stand',6]],'map_psst':[['m_psst',4],['m_psst2',4],['m_psst',3],['m_psst2',5]],'map_tip':[['m_psst',4],['m_wave',5],['m_psst',4],['m_wave',5]],'map_go':[['m_go0',4],['m_go1',4]],'map_gone':[['m_go2',6]]}
FLY=[['fly1',3],['fly2',3],['fly3',3],['fly1',2],['fly2',3],['fly3',2],['zap1',2],['zap2',2],['gulp1',5],['gulp2',9]]
RISE=[['none',2],['rise1',2],['rise2',2]]
LS={
'idle':[['rest',14],['rest2',12],['rest',10],['blink',3],['rest',8],['lookl',10],['rest2',12],['rest',4],['blink',2],['rest',2],['blink',2],['lookr',10]],
'gag':FLY+[['rest',6]],
'talk':[['say1',2],['say2',2],['say3',2],['say1',2],['say2',1],['rest',2],['say2',2],['say3',1]],'tip':[['tip1',2],['tip2',2],['tip3',1],['tip1',2],['tip3',2],['tip2',2]],'tipend':[['tip3',4],['say3',2]],
'laugh':[['laugh1',4],['laugh2',3],['laugh1',3],['laugh2',3],['laugh1',3],['laugh2',3],['laugh1',4]],
'rise':RISE+[['rise3',3]],
'opencoat':[['open1',6],['open2',5],['open3',3],['open',8]],'shutcoat':[['open',2],['open3',3],['rest',5]],'openidle':[['open',16],['openb',2],['open',14],['show3',8]],'opentalk':[['show1',2],['show2',2],['show3',1],['show1',2],['show2',1],['show3',2]],
'sale':[['yes1',4],['yes2',3],['yes1',3],['yes2',3],['laugh1',3],['laugh2',3],['laugh1',4]],'nosale':[['no1',7],['no2',7],['no1',6],['no3',10],['no4',3],['no3',10]],
'hand':[['gulp2',5],['hup1',5],['hup2',3],['hup1',2],['hup3',3],['hup2',3],['hup1',2],['hup3',6],['spit1',2],['spit2',2],['spit',10]],'handidle':[['spit',16],['spitb',2],['spit',10]],'handend':[['spit2',2],['spit1',2],['gulp1',4],['gulp2',8]],
'note':[['lookl',5],['tick1',4],['tick2',10]],'notetalk':[['ticks1',2],['ticks2',2],['ticks3',2],['ticks1',2],['ticks2',1],['ticks3',2]],'noteidle':[['tick2',18],['tickb',2],['tick2',12]],
'bye':[['bye1',4],['bye2',4],['bye1',4],['bye2',5],['let1',7],['let2',5],['bye3',2],['bye4',2],['gone1',10],['gone2',6],['yank1',4],['yank2',2],['yank3',2],['web1',12],['web2',4],['web1',3],['web2',4],['web1',10],['webb',2],['web1',16]],
**MAP,'map_gag':[['m_left',6],['m_zap1',2],['m_zap',5],['m_zap2',3],['m_stand',8]],
'close_talk':[['talk',2],['oh',2],['shut',1],['talk',2],['',2]],'close_good':[['talk',3],['grin',3],['talk',3],['grin',12]],'close_bad':[['oh',4],['frown',18]],'close_pull':[['pull1',1],['pull2',4],['pull1',2]],'close_blink':[['eye_blink',2]],
'close_pal':[['',30],['sp_blink',2],['',16],['sp_wave1',3],['sp_wave2',3],['sp_wave1',3],['',20]],'close_poke':[['sp_up',16],['sp_blink',2]],
'swirl':[['water%d'%i,1] for i in range(6)],'foam':[['foam0',2],['foam1',2]],'gulp':[['hole0',2],['hole1',2],['hole2',8],['hole1',2],['hole0',2],['hole3',1]],'spout':[['spout0',2],['spout1',5],['spout2',2],['spout0',2]]}
BS={
'idle':[['rest',14],['rest2',12],['rest',10],['blink',3],['rest',8],['lookl',10],['rest2',12],['rest',4],['blink',2],['lookr',10]],
'gag':[['rest',4],['toss1',6],['toss2',2],['toss3',3],['toss4',1],['eat4',1],['eat5',3],['eat6',4],['eat7',4],['eat8',10],['eat9',5]],
'talk':[['say1',2],['say2',2],['say3',2],['say1',2],['say2',1],['rest',2],['say2',2],['say3',1]],'tip':[['tip1',2],['tip2',2],['tip3',1],['tip1',2],['tip3',2],['tip2',2]],'tipend':[['tip3',4],['say3',2]],
'laugh':[['laugh1',4],['laugh2',3],['laugh1',3],['laugh2',3],['laugh1',3],['laugh2',3],['laugh1',4]],
'rise':RISE+[['thump1',4],['thump2',3]],'thump':[['thump1',3],['thump2',3]],
'opencoat':[['open1',6],['open2',5],['open',8]],'shutcoat':[['open2',3],['rest',5]],'openidle':[['open',16],['openb',2],['open',14],['show3',8]],'opentalk':[['show1',2],['show2',2],['show3',1],['show1',2],['show2',1],['show3',2]],
'sale':[['yes1',4],['yes2',3],['yes1',3],['yes2',3],['laugh1',3],['laugh2',3],['laugh1',4]],'nosale':[['no1',7],['no2',7],['no1',6],['no3',10],['no4',3],['no3',10]],
'eat':[['eat1',10],['eat2',2],['eat3',3],['eat4',2],['eat5',3],['eat6',5],['eat7',5],['eat8',10],['eat9',6],['eat8',6]],
'bye':[['bye1',4],['bye2',4],['bye1',4],['bye2',5],['bye3',2],['bye4',2],['left',12],['ch1',5],['ch2',8],['ch3',8],['ch4',3],['ch5',10],['chb',2],['ch5',12],['chb',2],['ch5',4],['ch6',2],['bare',10]],
**MAP,'map_gag':[['m_left',4],['m_toss',3],['m_toss1',2],['m_toss2',6],['m_stand',8]],
'close_talk':[['talk',2],['oh',2],['shut',1],['talk',2],['',2]],'close_good':[['talk',3],['yum',3],['talk',3],['yum',12]],'close_bad':[['oh',4],['frown',18]],'close_spit':[['oh',1],['shut',1]],'close_tap':[['tap',2],['',2],['tap',2],['',3]],'close_blink':[['eye_blink',2]],
'close_pal':[['ck_up',16],['ck_blink',2],['ck_up',10],['ck_right',14],['ck_low',2],['',30],['ck_low',2]],'close_poke':[['ck_low',2],['',20],['ck_low',3],['ck_left',12]],'grow':[['sprout0',3],['sprout1',3],['sprout2',3],['sprout3',4],['sprout2',2]]}
SC=lambda q:[q[0]-12,q[1]-12]
def W_lou():
    o={'open':'open','bye':'bye2','spit':LP_.SPIT,'zone':C.ZN}
    for u,k in enumerate('su'):
        L=C.LC[u];o[k]={'screen':[246,120] if not u else [137,282],'chin':[86,32] if not u else [67,80],'box':[178,60,63,35] if not u else [13,204,111,38],'btn':[[178,99,40,16],[222,99,19,16]] if not u else [[66,257,28,16],[99,257,28,16]],
        'bowl':SC(L['c'])+[round(C.sc(u,58),1),round(C.sc(u,25),1)],'rim':[L['c'][0]-12,L['c'][1]-10,round(C.sc(u,61.5),1),round(C.sc(u,27.6),1)],'rolls':[[x-20,y-19] for x,y in L['rolls']],'pal':[2,92,30,26] if not u else [0,150,32,28],'hut':[178-12,125-12] if not u else [69-12,118-12]}
    return o
def W_bev():
    o={'open':'open','bye':'bye2','toss':BP_.TOSS,'pocket':[{k:v for k,v in C.PK(u).items()} for u in(0,1)]}
    for u,k in enumerate('su'):
        B=C.BC[u];o[k]={'screen':[246,120] if not u else [137,282],'chin':[98,26] if not u else [84,78],'box':[6,103,160,13] if not u else [5,229,127,26],'left':[183,5,58,18] if not u else [5,229,127,26],'btn':[[170,103,70,13]] if not u else [[34,261,69,16]],
        'pockets':[SC(p) for p in C.pockets(u)],'seeds':SC(B['seeds']),'pal':[B['ck'][0]-22,B['ck'][1]-12,22,16],'kin':[[q[0]-12-(P.UX['bev'] if u else 0),q[1]-12-(P.UY['bev'] if u else 0)] for q in((206,97),(192,115),(178,117),(164,114))]}
    return o
def crop(a):
    g=a.g;y,x=np.nonzero(g!=None);return g[y.min():y.max()+1,x.min():x.max()+1],[int(x.min()),int(y.min())]
def sub_(f,w,h): a=Art(w,h);f(a);return crop(a)[0]
def jobs(w):
    if w=='lou':
        T=[('p',k) for k in LF]+[('n',k) for k in('near_s','near_u','bare_s','bare_u')]
        for u in(0,1):
            T+=[('b',u,{},'')]+[('d',u,dict(m=m),n) for n,m in(('talk','a'),('oh','o'),('shut','shut'),('frown','frown'),('grin','grin'))]+[('d',u,dict(pull=C.LC[u]['pl'][0]),'pull1'),('d',u,dict(pull=C.LC[u]['pl'][1]),'pull2')]+[('d',u,dict(sp=i),n) for i,n in((1,'sp_blink'),(2,'sp_wave1'),(4,'sp_wave2'),(3,'sp_up'))]
            if u: T+=[('d',u,dict(e=e),'eye_'+e) for e in('blink','left','right','wide')]
            T+=[('h',u)]+[('w',u,i) for i in range(6)]+[('z',u,z,h) for z in range(3) for h in(0,1,-1)]
        return T
    T=[('p',k) for k in BF]+[('n',k) for k in('near_s','near_u')]
    for u in(0,1):
        T+=[('b',u,{},'')]+[('d',u,dict(m=m,**({'e':'happy'} if n=='yum' else {})),n) for n,m in(('talk','a'),('oh','o'),('shut','shut'),('frown','frown'),('yum','shut'))]+[('d',u,dict(tap=3),'tap')]+[('d',u,dict(ck=c),n) for n,c in(('ck_up',('rest',0)),('ck_left',('left',0)),('ck_right',('right',0)),('ck_blink',('blink',0)),('ck_low',('rest',8)))]
        if u: T+=[('d',u,dict(e=e),'eye_'+e) for e in('blink','left','right','wide')]
    return T
def one(q):
    w,t=q;k=t[0]
    if k=='p': return (LF if w=='lou' else BF)[t[1]]().g
    if k=='n':
        a=(P.lou_place(0 if t[1][:4]=='bare' else 1) if w=='lou' else P.bev_place(0));return (P.upright(a,w) if t[1][-1]=='u' else a).g
    if k in 'bd': return (C.lou_base if w=='lou' else C.bev_base)(t[1],**t[2]).g
    if k=='h': return crop(C.hands(t[1]))
    if k=='w': return crop(C.water(t[1],t[2]))
    if k=='z': return crop(C.zone(t[1],t[2],t[3]))
def build(w,X):
    G={};A={};B={};T=jobs(w)
    for t,g in zip(T,X.map(one,[(w,t) for t in T],chunksize=2)):
        k=t[0];n='su'[t[1]] if k in 'bdwzh' else ''
        if k in 'pn': G[t[1]]=g
        elif k=='b': G['close_'+n]=B[n]=g
        elif k=='d': G[n+'_'+t[3]],A[n+'_'+t[3]]=patch(B[n],g)
        elif k=='h': G[n+'_hands'],A[n+'_hands']=g
        elif k=='w': G[n+'_water%d'%t[2]],A[n+'_water%d'%t[2]]=g
        else: K=n+'_zone%d%s'%(t[2],{0:'',1:'h',-1:'m'}[t[3]]);G[K],A[K]=g
        if k=='d' and t[3][:3]=='ck_':
            q=n+'_'+t[3];x,y=A[q];p=G[q].copy();h_,w_=p.shape;p[p==B[n][y:y+h_,x:x+w_]]=None;G[q]=p
    for k in(mapspr.FL if w=='lou' else mapspr.FB): G[k]=mapspr.spr(w,k).g
    if w=='lou':
        for i in(0,1): G['foam%d'%i]=C.foam(i).g
        for i in range(4): G['hole%d'%i]=C.hole(i).g
        for i in range(3): G['spout%d'%i]=C.spout(i).g
        G['roll']=C.roll().g;G['pin']=C.pin().g;G['ticket']=LP_.sheet().g
        for n,s in(('hut',0),('hut_shut',1)): a=Art(270,144);P.dunny(a,178,125,s);G[n],A[n]=crop(a)
        G['glow'],A['glow']=crop(P.glow())
    else:
        for p_ in(0,1):
            for s,n in enumerate(('','d','g')): G[('plus' if p_ else 'minus')+n]=C.key(p_,s).g
        G['seed']=C.seed().g
        for i in range(4): G['sprout%d'%i]=C.sprout(i).g
        G['dad']=sub_(lambda a:P.dad(a,2,2),30,40);G['chick']=sub_(lambda a:P.chick(a,2,2),20,20)
    return G,A
if __name__=='__main__':
    out=sys.argv[1]
    with ProcessPoolExecutor() as X:
        for w,N,S,W,doc in(('lou','LOUA',LS,W_lou(),"Lou, the green tree frog who runs the dunny"),('bev','BEVA',BS,W_bev(),"Big Bev, the cassowary")):
            G,A=build(w,X);js=pack(N,G,A,S,'{}',W);js=js.replace("'close_pal'","'close_pal'")
            open(out+'/'+w+'-art.js','w').write("/* %s-art.js: %s: her pictures as data, in the Scalper's format (scalper.js says what P, R, F, A, S and W are). Drawn in Python: tools/lou-bev, never edit by hand. What each loop and place is for: tools/lou-bev/README.md */\n"%(w,doc)+js);print(w,len(js.encode()))
            for k in(LF if w=='lou' else BF):
                f=G[k]!=None
                if f[:,0].any() or f[:,135].any() or f[0].any(): print('edge',k)
