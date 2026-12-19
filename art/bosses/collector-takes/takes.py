from kit import *
CX,RIM=60,70
def neck(cx,y0,y1):return {(x,y):('s' if x<cx+1 else 'd') for x in range(cx-3,cx+4) for y in range(y0,y1)}
def head_at(dy=16,p2=False,look=(1,1),jaw=0):
  return sh(head2(look=look,p2=p2,jaw=jaw),CX-13,dy),sh(hair(p2),CX-13,dy)
def take(k,p2=False,look=(1,1)):
  jaw=3 if p2 else 0
  if k=='A':
    hd,hr=head_at(16,p2,look,jaw)
    aUL=tube([(CX-12,49),(CX-24,44),(CX-27,33)],4.2);aUR=tube([(CX+12,49),(CX+25,44),(CX+28,33)],4.2)
    aML=tube([(CX-14,54),(CX-27,58),(CX-35,52)],4.2);aMR=tube([(CX+14,54),(CX+27,58),(CX+35,52)],4.2)
    aLL=tube([(CX-13,60),(CX-22,63),(CX-27,66)],4.2);aLR=tube([(CX+13,60),(CX+22,63),(CX+27,66)],4.2)
    L=[aUL,aUR,torso(CX,44,RIM+1),neck(CX,40,46),collar(CX,43),cravat(CX,44),aML,aMR,aLL,aLR,hr,hd,
       quill(CX-33,21),magnifier(CX+31,17,6,112,12),handgrip(CX-30,27),handgrip(CX+26,27),
       belljar(CX-36,48),ledger(CX+31,39),handgrip(CX-38,48),handgrip(CX+33,48),handrim(CX-31,RIM-3),handrim(CX+31,RIM-3,True)]
  if k=='B':
    hd,hr=head_at(16,p2,look,jaw)
    aUL=tube([(CX-12,50),(CX-27,50),(CX-33,40)],4.2);aUR=tube([(CX+12,50),(CX+26,49),(CX+30,36)],4.2)
    aLL=tube([(CX-13,58),(CX-23,62),(CX-28,66)],4.2);aLR=tube([(CX+13,58),(CX+23,62),(CX+28,66)],4.2)
    L=[aUL,aUR,torso(CX,44,RIM+1),neck(CX,40,46),collar(CX,43),cravat(CX,44),aLL,aLR,hr,hd,
       magnifier(CX+33,20,7,112,13),handgrip(CX+28,31),belljar(CX-34,37),handgrip(CX-36,37),
       handrim(CX-32,RIM-3),handrim(CX+32,RIM-3,True)]
  if k=='C':
    hd,hr=head_at(27,p2,look,jaw)
    aL=tube([(CX-17,60),(CX-27,58),(CX-32,50)],5);aR=tube([(CX+17,58),(CX+27,52),(CX+31,42)],5)
    tor=torso(CX,55,RIM+1,22)
    L=[tor,neck(CX,51,57),collar(CX,54),cravat(CX,55),aL,hr,hd,aR,
       magnifier(CX+34,30,7,112,13),handgrip(CX+29,40),
       belljar(CX-33,RIM),handrim(CX-37,RIM-24)]
  if k=='D':
    hd,hr=head_at(18,p2,look,jaw)
    dk=('X','x','x','m')
    aUL=tube([(CX-10,50),(CX-26,34),(CX-40,46),(CX-45,RIM-2)],2.8,dk);aUR=tube([(CX+10,50),(CX+26,34),(CX+40,46),(CX+45,RIM-2)],2.8,dk)
    aLL=tube([(CX-12,58),(CX-27,52),(CX-34,RIM-2)],2.8,dk);aLR=tube([(CX+12,58),(CX+27,50),(CX+34,RIM-2)],2.8,dk)
    aH=tube([(CX-9,54),(CX-17,60),(CX-21,52)],2.8,dk);aM=tube([(CX+9,54),(CX+16,58),(CX+20,46)],2.8,dk)
    L=[aUL,aUR,torso(CX,46,RIM+1,15,True),neck(CX,42,48),collar(CX,45),cravat(CX,46),aLL,aLR,hr,hd,
       aM,aH,belljar(CX-19,RIM),handrim(CX-23,RIM-24),magnifier(CX+22,37,5,100,8),handgrip(CX+18,45),
       handrim(CX-49,RIM-3),handrim(CX+49,RIM-3,True),handrim(CX-38,RIM-3),handrim(CX+38,RIM-3,True)]
  return L
def front_n(k):return {'A':2,'B':2,'C':2,'D':5}[k]
if __name__=='__main__':
  ims=[render(compose(take(k)),6,(42,30,64,255),(0,0,120,80)) for k in 'ABCD']
  o=Image.new('RGB',(ims[0].width*2+12,ims[0].height*2+12),(10,8,16))
  for i,im in enumerate(ims):o.paste(im,((i%2)*(im.width+12),(i//2)*(im.height+12)))
  o.save('takes.png')

def export(k,p2=False,look=(1,1)):
  L=take(k,p2,look);n=front_n(k)
  back=compose(L);back={p:c for p,c in back.items() if p[1]<=RIM}
  fr=compose(L[-n:]) if k!='C' else compose(L[-2:])
  # only the front parts' own cells (with their outlines), drawn over the jar
  return back,fr
