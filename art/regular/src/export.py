"""python3 export.py: every frame of the Regular into regular-art.js (the data half of regular.js in the game)"""
import json,re,sys,os
from concurrent.futures import ProcessPoolExecutor
from poses import *
import close as CL,mapspr
from pack import *
S_={
'idle':[['rest',16],['rest2',12],['rest',12],['blink',3],['rest',10],['lookl',12],['rest2',8],['mun1',6],['mun2',7],['mun3',5],['rest',3],['mun3',5],['rest2',10],['blink',2],['rest',2],['blink',2],['lookr',12]],
'gag':[['rest',4],['chip1',12],['chip2',8],['chip3',10],['chip4',7],['chip5',8],['chip6',14],['rest',4]],
'talk':[['say1',2],['say2',2],['say3',2],['say1',2],['say2',1],['rest',2],['say2',2],['say3',1]],
'tip':[['tip1',2],['tip2',2],['tip3',1],['tip1',2],['tip3',2],['tip2',2]],'tipend':[['tip3',4],['say3',2]],
'laugh':[['laugh1',4],['laugh2',3],['laugh1',3],['laugh2',3],['laugh1',3],['laugh2',3],['laugh1',3],['laugh2',4],['mun3',3]],
'nod':[['nod1',6],['nod2',7],['nod3',9],['nod2',7],['nod3',9],['nod2',6],['nod3',10],['nod4',9]],
'opencoat':[['open1',7],['open2',4],['open3',7],['open4',3],['open5',5],['open6',7],['open',4]],
'shutcoat':[['open',2],['open4',3],['open3',4],['open2',3],['open1',4],['rest',4]],
'openidle':[['open',14],['ib1',4],['ib2',12],['ib3',3],['ib2',5],['ib1',3],['open',8],['openb',2],['open',12],['show3',8]],
'opentalk':[['show1',2],['show2',2],['show3',1],['show1',2],['show2',1],['show3',2]],
'sale':[['take1',5],['take2',4],['take1',4],['laugh1',5],['laugh2',4],['laugh1',4],['take1',14]],
'nosale':[['none1',9],['none2',12],['none3',4],['none2',16]],
'bye':[['bye1',4],['bye2',4],['bye1',4],['bye2',5],['bye3',3],['bye4',3],['bye5',4],['bye6',8],['bye7',4],['bye6',4],['bye7',4],['bye6',10]],
'map_idle':[['m_stand',14],['m_breath',10],['m_stand',8],['m_blink',3],['m_stand',8],['m_left',10],['m_breath',10],['m_blink',4],['m_nod',9],['m_nod2',9],['m_nod',9],['m_nod2',11],['m_blink',3],['m_stand',8]],
'map_psst':[['m_oi',4],['m_oi2',4],['m_oi',3],['m_oi2',5]],'map_tip':[['m_oi',4],['m_wave',5],['m_oi',4],['m_wave',5]],
'map_go':[['m_go0',4],['m_go1',4]],'map_gone':[['m_go2',6]],
'close_pal':[['',22],['ibis_blink',2],['',10],['ibis_look',12],['',6],['ibis_low',9],['ibis_chip',16],['ibis_chip2',3],['ibis_chip',6],['ibis_low',6],['',14]],
'close_poke':[['ibis_shock',8],['ibis_low',2],['ibis_duck',18],['ibis_low',5],['ibis_look',12]],
'close_talk':[['talk',2],['oh',2],['shut',1],['talk',2],['',2]],'close_blink':[['eye_blink',2]]}
W_={'s':{'places':[[46,50],[121,50],[196,50]],'pal':[18,94,58,36],'chin':[139,35],'screen':[246,120],'box':[68,83,110,33],'btn':[[184,83,46,14],[184,101,46,14]]},
'u':{'places':[[28,128],[105,128],[66,174]],'pal':[14,254,56,34],'chin':[82,100],'screen':[137,282],'box':[13,204,111,38],'btn':[[66,257,28,16],[99,257,28,16]]}}
V_={'talk':dict(mouth='a'),'oh':dict(mouth='o'),'shut':dict(mouth='shut'),'eye_left':dict(eye='left'),'eye_right':dict(eye='right'),'eye_blink':dict(eye='blink')}
for h in('blink','look','chip','chip2','shock','low','duck'): V_['ibis_'+h]=dict(ib=h)
for i in range(3):
    V_['chosen%d'%i]=dict(st=['chosen' if j==i else '' for j in range(3)]);V_['gone%d'%i]=dict(st=['gone' if j==i else '' for j in range(3)])
def one(q):
    k,n,o=q
    if k=='p': return n,FR[n]().g
    return n+'_'+o[0] if o else n,CL.closeup(int(n=='u'),**(o[1] if o else {})).g
if __name__=='__main__':
    T=[('p',k,0) for k in FR]+[('c',n,o) for n in 'su' for o in [0]+[(k,v) for k,v in V_.items() if not(n=='s' and k[:4]=='eye_')]]
    # frames already drawn from the same sources are kept in the temp folder: only what changed is drawn again
    import hashlib,pickle,tempfile
    H=lambda *f:hashlib.md5(b''.join(open(x,'rb').read() for x in f)).hexdigest();hk={'p':H('kit.py','koala.py','poses.py'),'c':H('kit.py','koala.py','poses.py','close.py')}
    cf=os.path.join(tempfile.gettempdir(),'regular-frames.pkl');ca=pickle.load(open(cf,'rb')) if os.path.exists(cf) else {};ky=lambda q:(hk[q[0]],repr(q));td=[q for q in T if ky(q) not in ca]
    with ProcessPoolExecutor() as X:
        for q,r in zip(td,X.map(one,td)): ca[ky(q)]=r
    pickle.dump({ky(q):ca[ky(q)] for q in T},open(cf,'wb'))
    G={};A={};B={}
    if 1:
        for (kind,n,o),(k,g) in ((q,ca[ky(q)]) for q in T):
            if kind=='p': G[k]=g
            elif not o: G['close_'+n]=B[n]=g
            else: G[k],A[k]=patch(B[n],g)
    for k,v in mapspr.F.items(): a=Art(18,17);a.stamp(0,0,v,mapspr.MP);G[k]=a.g
    out=sys.argv[1] if len(sys.argv)>1 else '/tmp/claude-0/s/835132922996/scratchpad/regular-art.js'
    js=pack('REGA',G,A,S_,'{}',W_);open(out,'w').write(js);print(len(js.encode()),A)
