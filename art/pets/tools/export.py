import sys, importlib, json, numpy as np
sys.path.insert(0,'/home/user/work')
import pk, show
from PIL import Image
# pet key -> (module, poses, timeline). A timeline is a function of t (0..L) giving the pose.
def alt(t,a,b,fps): return a if int(t*fps)%2==0 else b
def W(t,*wins):
    for t0,t1,p in wins:
        if t0<=t<t1: return p(t) if callable(p) else p
    return 'S'
BL=lambda t: (0.8<=t<0.92) or (3.5<=t<3.65)
PETS={
 'cat': ('p_cat', ['S','B','A','A2'], lambda t: W(t,(0.4,1.2,'A'),(2.0,2.8,lambda t:alt(t,'A2','S',6)),(3.5,3.65,'B'))),
 'mole':('p_mole',['S','B','A','A2'], lambda t: W(t,(1.0,1.8,lambda t:alt(t,'A','S',6)),(2.4,3.0,lambda t:alt(t,'A2','S',6)),(3.5,3.65,'B'))),
 'bee': ('p_bee', ['S','S2','B','A','A2'], lambda t: W(t,(1.0,1.9,lambda t:alt(t,'A','A2',12)),(2.6,2.7,'B'))  if not (2.6<=t<2.7) and not (1.0<=t<1.9) and False else (W(t,(1.0,1.9,lambda t:alt(t,'A','A2',12)),(2.6,2.7,'B')) if (1.0<=t<1.9 or 2.6<=t<2.7) else alt(t,'S','S2',12))),
 'hog': ('p_hog', ['S','B','A','A2'], lambda t: W(t,(1.4,2.2,'A'),(2.8,3.3,lambda t:alt(t,'A2','S',6)),(3.6,3.75,'B'))),
 'lady':('p_lady',['S','B','A','A2'], lambda t: W(t,(1.4,1.5,'A'),(1.5,2.5,lambda t:alt(t,'A','A2',12)),(2.5,2.6,'A'),(3.5,3.65,'B'))),
 'mag': ('p_mag', ['S','B','A','A2'], lambda t: W(t,(0.8,0.92,'B'),(1.4,2.4,lambda t:alt(t,'A','S',4)),(2.9,3.55,'A2'),(3.75,3.87,'B'))),
 'gbat':('p_gbat',['S','B','A','A2'], lambda t: W(t,(1.2,1.4,'A'),(1.4,2.6,'A2'),(2.6,2.8,'A'),(3.3,3.45,'B'))),
 'ffox':('p_ffox',['S','B','A','A2'], lambda t: W(t,(1.2,1.4,'A'),(1.4,2.6,lambda t:alt(t,'A2','A',3)),(2.6,2.8,'A'),(3.5,3.65,'B'))),
 'bpos':('p_bpos',['S','B','A','A2'], lambda t: W(t,(0.3,0.7,lambda t:alt(t,'A','S',6)),(1.6,2.8,'A2'),(3.0,3.3,lambda t:alt(t,'A','S',6)),(3.6,3.75,'B'))),
 'rpos':('p_rpos',['S','B','A','A2'], lambda t: W(t,(0.4,0.8,lambda t:alt(t,'A2','S',6)),(1.2,2.4,'A'),(3.5,3.65,'B'))),
 'ckt': ('p_ckt', ['S','B','A','A2'], lambda t: W(t,(1.1,1.4,'A'),(1.4,3.2,lambda t:alt(t,'A','A2',6)),(3.2,3.5,'A'),(0.6,0.72,'B'),(3.8,3.92,'B'))),
 'lori':('p_lori',['S','B','A','A2'], lambda t: W(t,(1.5,3.1,lambda t:alt(t,'A','A2',8)),(0.6,0.72,'B'),(3.6,3.72,'B'))),
 'falc':('p_falc',['S','B','A','A2'], lambda t: W(t,(0.9,1.02,'B'),(1.2,2.0,'A'),(2.2,2.9,'A2'),(3.3,3.42,'B'))),
 'curr':('p_curr',['S','B','A','A2'], lambda t: W(t,(0.9,1.02,'B'),(1.6,3.2,lambda t:alt(t,'A','A2',8)),(3.6,3.72,'B'))),
 'whip':('p_whip',['S','B','A','A2'], lambda t: W(t,(0.7,0.82,'B'),(1.8,2.3,'A'),(2.8,3.5,'A2'))),
 'bmin':('p_bmin',['S','B','A','A2'], lambda t: W(t,(0.7,0.82,'B'),(1.4,2.7,lambda t:alt(t,'A','A2',8)),(3.5,3.62,'B'))),
 'qok': ('p_qok', ['S','B','A','A2'], lambda t: W(t,(0.6,0.8,'A2'),(1.9,2.05,'B'),(2.8,3.4,lambda t:alt(t,'A','S',6)))),
}
NAMES={'cat':'Caterpillar','mole':'Mole','bee':'Busy Bee','hog':'Hedgehog','lady':'Ladybird','mag':'Magpie','gbat':'Ghost Bat','ffox':'Flying Fox','bpos':'Brushtail Possum','rpos':'Ringtail Possum','ckt':'Cockatoo','lori':'Lorikeets','falc':'Peregrine Falcon','curr':'Currawong','whip':'Whipbird','bmin':'Bell Miner','qok':'Quokka'}
def build(only=None):
    data={}; frames={}
    for k,(m,poses,tl) in PETS.items():
        if only and k not in only: continue
        mod=importlib.import_module(m)
        d={'bg':[],'bgi':{},'fg':{}}
        for p in poses:
            sc=mod.scene(p); bgs=sc.render(layers=('bg',)); b=pk.to_fxd(bgs)
            if b not in d['bg']: d['bg'].append(b)
            d['bgi'][p]=d['bg'].index(b)
            g=mod.scene(p).render(layers=('fg',)); d['fg'][p]=pk.to_fxd(g)
        seq=[tl(i/12) for i in range(48)]
        assert set(seq)<=set(poses),(k,set(seq)-set(poses))
        d['seq']=seq; data[k]=d
        frames[k]=[show.comp(mod.scene,p)[0] for p in poses]
    return data,frames
if __name__=='__main__':
    data,frames=build(sys.argv[1:] or None)
    pass
    print({k:len(v['fg']) for k,v in data.items()})
