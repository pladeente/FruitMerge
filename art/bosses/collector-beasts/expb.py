import json,importlib
from bk import *
RIM=70;BOX=(-15,-8,135,RIM+12)
for k in ['dragon','pixiu','anansi','fox']:
  fn=getattr(importlib.import_module('b_'+k),k)
  for p2 in(0,1):
    L,fr=fn(bool(p2),(-1,0) if p2 else (1,0))
    b={p:c for p,c in compose(L+fr).items() if p[1]<=RIM}
    render(b,1,None,BOX).save(f'ex_{k}{p2}_b.png');render(compose(fr),1,None,BOX).save(f'ex_{k}{p2}_f.png')
    render(compose(L+fr),5,(42,30,64,255),(-15,-8,135,82)).save(f'up_{k}{p2}.png')
json.dump({'ax':60+15,'ay':RIM+8},open('ex.json','w'))
