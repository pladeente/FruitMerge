"""python3 export.py: every frame of the Swindler into swindler-art.js (the data half of swindler.js in the game)"""
import sys,os
from concurrent.futures import ProcessPoolExecutor
from poses import *
import close as CL,mapspr
from pack import *
S1={
'idle':[['rest',16],['rest2',12],['rest',10],['blink',3],['rest',8],['chew1',4],['chew2',4],['chew1',4],['chew2',4],['rest',10],['ear1',3],['ear2',3],['rest2',12],['lookl',12],['rest',6],['blink',2]],
'gag':[['g4',8],['g1',8],['g2',9],['g3',12],['rest',3],['g5',10],['g6',10],['rest',3],['g7',14],['g8',12],['g7',8]],
'talk':[['say1',2],['say2',2],['say3',2],['say1',2],['say2',1],['rest',2],['say2',2],['say3',1]],
'tip':[['tip1',2],['tip2',2],['tip3',1],['tip1',2],['tip3',2],['tip2',2]],'tipend':[['tip3',4],['say3',2]],
'laugh':[['laugh1',4],['laugh2',3],['laugh1',3],['laugh2',3],['laugh1',3],['laugh2',3],['laugh1',4]],
'opencoat':[['open1',4],['open2',4],['open1',4],['open2',4],['o0',4],['o1',3],['o0',4],['o3',3],['o0',3]],
'shutcoat':[['o0',4],['rest',4]],
'openidle':[['o0',10],['o1',3],['o0',5],['o3',3],['o0',5],['o1',3],['o0',12],['openb',2],['show3',10]],
'opentalk':[['show1',2],['show2',2],['show3',1],['show1',2],['show2',1],['show3',2]],
'sale':[['won1',10],['won2',12],['won3',4],['won2',14],['blink',2],['won2',8]],
'lost':[['laugh1',4],['laugh2',3],['laugh1',3],['laugh2',3],['laugh1',3],['laugh2',3],['open1',12],['g4',10]],
'nosale':[['none1',10],['none2',12],['blink',3],['none2',14]],
'bye':[['tip2',3],['bye1',5],['bye2',16],['bye3',9],['bye1',3],['tip2',3],['rest',4],['bye4',3],['bye5',9],['bye6',3],['bye7',4],['bye8',7],['bye9',12],['bye8',4],['bye10',5],['bye11',4],['bye10',3],['bye11',10]],
'map_idle':[['m_stand',14],['m_breath',10],['m_stand',8],['m_blink',3],['m_stand',8],['m_ear',3],['m_stand',3],['m_ear',3],['m_left',10],['m_breath',10],['m_blink',3],['m_stand',10]],
'map_psst':[['m_psst',4],['m_psst2',4],['m_psst',3],['m_psst2',5]],'map_tip':[['m_psst',4],['m_wave',5],['m_psst',4],['m_wave',5]],
'map_go':[['m_go0',4],['m_go1',4]],'map_gone':[['m_go2',6]],
'close_talk':[['talk',2],['oh',2],['shut',1],['talk',2],['',2]],'close_grin':[['grin',12]]}
W1={'s':{'cups':[57,123,189],'rim':76,'edge':28,'row':[52,44],'per':9,'kids':[10,116],'chin':[139,35],'screen':[246,120],'box':[68,83,110,33],'btn':[[184,83,46,14],[184,101,46,14]]},
'u':{'cups':[28,68,109],'rim':172,'edge':96,'row':[12,122],'per':4,'kids':[4,280],'chin':[82,100],'screen':[137,282],'box':[13,204,111,38],'btn':[[66,257,28,16],[99,257,28,16]]},'bye':'bye2'}
V1={'talk':dict(m='a'),'oh':dict(m='o'),'shut':dict(m='shut'),'grin':dict(m='grin'),'frown':dict(m='frown'),'eye_left':dict(e='left'),'eye_down':dict(e='down'),'eye_blink':dict(e='blink'),'eye_wide':dict(e='wide')}
def one(q):
    k,n,o=q
    return FR[n]().g if k=='p' else CL.closeup(int(n=='u'),**(o[1] if o else {})).g if k=='c' else CL.small(*CL.SP[n]).g
if __name__=='__main__':
    T=[('p',k,0) for k in FR]+[('c',n,o) for n in 'su' for o in [0]+[(k,v) for k,v in V1.items() if not(n=='s' and k[:4]=='eye_')]]+[('z',k,0) for k in CL.SP]
    G={};A={};B={}
    with ProcessPoolExecutor() as X:
        for (kind,n,o),g in zip(T,X.map(one,T)):
            if kind!='c': G[n]=g
            elif not o: G['close_'+n]=B[n]=g
            else: G[n+'_'+o[0]],A[n+'_'+o[0]]=patch(B[n],g)
    for k,v in mapspr.F.items(): a=Art(18,17);a.stamp(0,0,v,mapspr.MP);G[k]=a.g
    out=sys.argv[1];js=pack('SWNA',G,A,S1,'{}',W1);open(out,'w').write("/* swindler.js: the Swindler, the rabbit with the three cups: his pictures as data, in the Scalper's format (scalper.js says what P, R, F, A, S and W are). Drawn in Python (docs/characters-plan.md), his visit is npc.js, his lines lines.js */\n"+js);print(len(js.encode()))
