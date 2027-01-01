"""python3 export.py out.js: every frame of Tygar into one file, the Scalper's format (scalper.js), as regular.js and swindler.js are"""
import sys
from concurrent.futures import ProcessPoolExecutor
from poses import *
import close as CL,scene as SC,mapspr
from pack import *
FR['none']=lambda:Art(136,114)
FLIP=[['flip1',3],['flip2',1],['flip3',2],['flip4',3],['flip3',1],['flip5',2],['flip6',3]]
SWIM=[['bye5',4],['bye6',4],['bye7',5],['bye8',3],['bye9',3]];POP=[['none',9],['pop1',1],['pop2',2],['pop3',16],['popb',2],['pop3',6],['stare',26],['stareb',2],['stare',24]]
S1={
'idle':[['rest',14],['rest2',12],['rest',10],['blink',3],['rest',6]]+FLIP+[['rest',6],['lookl',12],['rest2',12],['rest',4],['blink',2],['rest',2],['blink',2],['lookr',10]],
'gag':[['rest',3],['deal1',5],['deal2',9],['deal3',9],['deal1',3]]+FLIP+[['rest',4]],
'talk':[['say1',2],['say2',2],['say3',2],['say1',2],['say2',1],['rest',2],['say2',2],['say3',1]],
'tip':[['tip1',2],['tip2',2],['tip3',1],['tip1',2],['tip3',2],['tip2',2]],'tipend':[['tip3',4],['say3',2]],
'laugh':[['laugh1',4],['laugh2',3],['laugh1',3],['laugh2',3],['laugh1',3],['laugh2',3],['laugh1',4]],
'opencoat':[['open1',6],['open2',3],['open3',6],['open4',8],['open5',3],['open',4]],'shutcoat':[['open5',2],['open4',3],['open3',4],['open2',3],['rest',4]],
'openidle':[['open',14],['rem1',3],['rem2',12],['rem3',2],['rem2',6],['rem1',3],['open',8],['openb',2],['open',12],['show3',8]],
'opentalk':[['show1',2],['show2',2],['show3',1],['show1',2],['show2',1],['show3',2]],
'sale':[['deal1',5],['deal2',10],['deal3',8],['laugh1',4],['laugh2',3],['laugh1',3],['laugh2',3],['laugh1',4]],
'nosale':[['no1',9],['no2',12],['no3',4],['no2',14]],
'owe':[['eye1',9],['eye2',9],['eye1',6],['eye2',14]],'late':[['late1',14],['late2',14],['late1',8]],
'bye':[['bye1',5],['bye2',9],['bye3',2],['bye4',3]]+SWIM+POP,
'c_wait':[['sad1',12],['sad2',10],['sadb',3],['sad2',8],['sad3',7],['sad4',7],['sad3',7],['sad4',6]],'c_talk':[['sads1',3],['sads2',2],['sads1',2],['sads2',3]],
'c_rage':[['rip0',4],['rip0b',1],['rip0',1],['rip0b',1],['rip0',1],['rip0b',1],['rip0',1],['rip0b',1],['rip1',4],['rip2',6],['rip3',2],['roar1',3],['roar2',2],['roar1',2],['roar2',2],['roar1',2],['roar2',2],['roar1',2],['roar2',3],['mad1',4]],
'c_mad':[['mad1',3],['mad2',1],['mad1',2],['mad2',1],['mad1',9]],'c_madtalk':[['mads1',2],['mads2',2],['mad1',1],['mads1',2],['mads2',1],['mad1',2]],
'c_opencoat':[['mad1',4],['mo0',4],['mo1',3],['mo2',2],['mo3',6]],'c_openidle':[['mo3',9]],'c_shutcoat':[['mo2',2],['mo1',2],['mo0',3],['mad1',6]],
'c_bye':[['mbye',14],['msink1',2],['msink2',3]]+SWIM+POP,'c_dark':[['eyes',9],['eyesb',2],['eyes',10]],'c_coin':[['tc0',2],['tc1',1],['tc2',1],['tc3',1]],
'map_idle':[['m_stand',14],['m_breath',10],['m_stand',8],['m_blink',3],['m_toss',5],['m_toss1',1],['m_toss2',3],['m_toss1',1],['m_toss',5],['m_stand',8],['m_left',10],['m_breath',10],['m_blink',3],['m_stand',10]],
'map_psst':[['m_psst',4],['m_psst2',4],['m_psst',3],['m_psst2',5]],'map_tip':[['m_psst',4],['m_wave',5],['m_psst',4],['m_wave',5]],'map_go':[['m_go0',4],['m_go1',4]],'map_gone':[['m_go2',6]],
'c_farmad':[['wee_mad',9]],'far':[['wee0',9],['wee1',1],['wee2',4],['wee3',2],['wee0',7],['wee1',1],['wee2',4],['wee3',2],['wee4',6],['wee_look',9]],
'close_talk':[['talk',2],['oh',2],['shut',1],['talk',2],['',2]],'close_blink':[['eye_blink',2]],'close_late':[['eye_dead',14]],
'close_pal':[['',22],['rem_blink',2],['',10],['rem_look',12],['',6],['rem_blink',2],['rem_left',12],['',10]],'close_poke':[['rem_shock',5],['rem_up',4],['rem_low',2],['rem_duck',16],['rem_low',4],['rem_look',10]],'close_stare':[['rem_look',34],['rem_blink',2],['rem_look',20]]}
def off(q): return [q[0],q[1]]
W1={'s':{'places':CL.PL[0],'price':[12,34],'pal':[26,84,46,46],'chin':[139,35],'screen':[246,120],'box':[68,83,110,33],'btn':[[184,83,46,14],[184,101,46,14]],'wee':[SC.FEET[0][0]-26,SC.FEET[0][1]-64]},
'u':{'places':CL.PL[1],'price':[12,34],'pal':[20,246,46,48],'chin':[82,100],'screen':[137,282],'box':[13,204,111,38],'btn':[[66,257,28,16],[99,257,28,16]],'wee':[SC.FEET[1][0]-26,SC.FEET[1][1]-64]},
'head':[18,24],'open':'open','bye':'bye2','flicker':[[0,5],[1,1],[0,2],[1,1],[0,1]],'zoom':[7,3.4]}
V1={'talk':dict(m='a'),'oh':dict(m='o'),'shut':dict(m='shut'),'grin':dict(m='grin'),'frown':dict(m='frown'),'eye_left':dict(e='left'),'eye_right':dict(e='right'),'eye_blink':dict(e='blink'),'eye_dead':dict(e='dead'),
**{'chosen%d'%i:dict(chosen=i) for i in range(6)},**{'gone%d'%i:dict(gone=i) for i in range(6)},**{'rem_'+k:dict(rem=k) for k in('blink','look','left','shock','up','low','duck')}}
TW1={s:{'plaque':CL.TK[i][0],'item':CL.TK[i][1],'num':[25,5,43,18]} for i,s in enumerate('su')}
V2={'t_talk':dict(m='a'),'t_oh':dict(m='o'),'t_grin':dict(m='grin'),'t_blink':dict(e='blink'),'t_debt':dict(debt=1),'t_gone':dict(gone=1),'t_grab1':dict(grab=2),'t_grab2':dict(grab=16),'t_grab3':dict(grab=-14)}
def grab(n,d):
    """the hand alone, and the edge of the case where it no longer rests: see through everywhere else, so his mouth and your item show round it"""
    u=int(n=='u');o=dict(m='gnash',e='mad',take=1);b=CL.closeup(u,**o).g;e=CL.closeup(u,grab=999,**o).g;h=Art(b.shape[1],b.shape[0]);X,Y=CL.TK[u][1];CL.claw(h,X+14,Y+d,108 if u else 40)
    g=np.full(b.shape,None,object);m=b!=e;g[m]=e[m];m=h.g!=None;g[m]=h.g[m];y,x=np.nonzero(g!=None);return g[y.min():y.max()+1,x.min():x.max()+1],[int(x.min()),int(y.min())]
def one(q):
    k,n,o=q
    if k=='p': return FR[n]().g
    if k=='c': return CL.closeup(int(n=='u'),**(o[1] if o else {})).g
    if k=='t' and o and 'grab' in o[1]: return grab(n,o[1]['grab'])
    if k=='t': return CL.closeup(int(n=='u'),**{'m':'gnash','e':'mad','take':1,**(o[1] if o else {})}).g
    if k=='f': return SC.far(int(n[-1]=='u'),0 if 'off' in n else 1).g
    if k=='n': return SC.near(int(n[-1]=='u')).g
    return SC.wee(*SC.WEE[n]).g
if __name__=='__main__':
    T=[('p',k,0) for k in FR]+[('c',n,o) for n in 'su' for o in [0]+[(k,v) for k,v in V1.items() if not(n=='s' and k[:4]=='eye_')]]+[('t',n,o) for n in 'su' for o in [0]+[(k,v) for k,v in V2.items() if not(n=='s' and k=='t_blink')]]+[('f','far_'+k,0) for k in('s','u')]+[('f','faroff_'+k,0) for k in('s','u')]+[('n','near_'+k,0) for k in('s','u')]+[('w',k,0) for k in SC.WEE]
    G={};A={};B_={}
    with ProcessPoolExecutor() as X:
        for (kind,n,o),g in zip(T,X.map(one,T,chunksize=2)):
            if kind=='t':
                if not o: G['take_'+n]=B_['t'+n]=g
                elif 'grab' in o[1]: G[n+'_'+o[0]],A[n+'_'+o[0]]=g
                else: G[n+'_'+o[0]],A[n+'_'+o[0]]=patch(B_['t'+n],g)
            elif kind!='c': G[n]=g
            elif not o: G['close_'+n]=B_[n]=g
            else: G[n+'_'+o[0]],A[n+'_'+o[0]]=patch(B_[n],g)
            if kind=='c' and o and o[0][:4]=='rem_':     # see through where nothing changed: they lie on both close-ups
                q=n+'_'+o[0];X_,Y_=A[q];p=G[q].copy();h,w=p.shape;p[p==B_[n][Y_:Y_+h,X_:X_+w]]=None;G[q]=p
    G['loan']=CL.loan().g;G['iou']=CL.iou().g;G['rain']=SC.rain().g;G['bill']=SC.bill().g
    for k in range(4): a=Art(12,12);coin(a,6,6,k,4.4);G['tc%d'%k]=a.g
    for s in 'su': W1[s]['take']=TW1[s];W1[s]['face']=[70,76];W1[s]['pad']=SC.PAD[int(s=='u')];W1[s]['bill']=[v-1 for v in SC.BILL[int(s=='u')]]
    for k in mapspr.F: G[k]=mapspr.spr(k).g
    js=pack('TYGA',G,A,S1,'{}',W1);open(sys.argv[1],'w').write("/* tygar-art.js: Tygar, the loan shark (a tiger shark): his pictures as data, in the Scalper\'s format (scalper.js says what P, R, F, A, S and W are). Drawn in Python: tools/tygar, never edit by hand. far_, faroff_, near_ and wee are his way in, the c_ loops, take_, t_, rip, roar, sad, mad and rain the second visit. W.places = the six windows of the close-up, the loan first */\n"+js);print(len(js.encode()))
    # every frame against the canvas edge
    for k in FR:
        f=G[k]!=None
        if f[:,0].any() or f[:,135].any() or f[0].any(): print('edge',k)
    for k,g in G.items():
        if k in FR:
            n=[(x,y) for y in range(g.shape[0]) for x in range(g.shape[1]) if lone(g,x,y)]
            if len(n)>60: print('lone',k,len(n))
