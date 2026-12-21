import sys,json
from takes import *
out={}
for k in 'ABCD':
  for p2 in(0,1):
    b,f=export(k,bool(p2),(-2,1) if p2 else (2,1))
    render(b,1,None,(-10,-10,130,RIM+12)).save(f'ex_{k}{p2}_b.png');render(f,1,None,(-10,-10,130,RIM+12)).save(f'ex_{k}{p2}_f.png')
json.dump({'ax':CX+10,'ay':RIM+10},open('ex.json','w'))
