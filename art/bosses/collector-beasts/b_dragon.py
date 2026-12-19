from bk import *
CX,RIM=60,70
RED=('#ff6f5c','#d8343c','#981c30','#5a0e22');GLD=('#fff0b0','#f6c648','#c88a22','#7a4c12')
BONE=('#fff6dc','#e2cfa4','#a88e6a','#6a5440');MEM=('#c44a52','#902a3c','#621a30','#3c0e20')
def dragon(p2=False,look=(1,0)):
  L=[]
  # wings, back layer, raised higher in phase 2
  up=-6 if p2 else 0
  def wing(sd):
    s=lambda x:CX+sd*x
    sh_=(s(13),47);el=(s(30),20+up);tip=(s(56),24+up)
    mem=poly([sh_,el,tip,(s(52),38+up//2),(s(46),36+up//2),(s(43),48),(s(36),42),(s(30),52),(s(20),50)],col=MEM[1])
    for (x,y) in list(mem):
      if y>40:mem[(x,y)]=MEM[2]
      if abs(x-CX)>48 and y<34:mem[(x,y)]=MEM[0]
    bones=[taper([sh_,el],4,3,RED),taper([el,tip],3,1.2,RED),taper([el,(s(52),38+up//2)],2,1,RED),taper([el,(s(43),48)],2,1,RED),taper([el,(s(30),52)],2,1,RED)]
    out={**mem}
    for b in bones:out.update(b)
    out[(int(el[0]),int(el[1])-1)]=BONE[0];out[(int(el[0])+sd,int(el[1])-2)]=BONE[1]
    return out
  L+=[wing(-1),wing(1)]
  # hoard piles at the rim, behind the jar
  for sd in(-1,1):
    pile=hoard(CX+sd*36,RIM+3,17,10,GLD,3 if sd<0 else 5)
    L.append(pile)
  # body and chest
  body=blob2(CX,62,21,14,RED)
  for y in range(52,RIM+2):
    for x in range(CX-7,CX+8):
      if (x,y) in body:body[(x,y)]=GLD[1] if (y%3) else GLD[2]
  L.append(body)
  # neck
  nk=taper([(CX,58),(CX,44),(CX,34)],13,11,RED)
  for (x,y) in list(nk):
    if abs(x+.5-CX)<4.5:nk[(x,y)]=GLD[1] if y%3 else GLD[2]
  L.append(nk)
  # horns
  for sd in(-1,1):L.append(taper(curve((CX+sd*7,17),(CX+sd*11,6),(CX+sd*20,1)),4.5,1,BONE))
  # cheek frills
  for sd in(-1,1):
    s=lambda x:CX+sd*x
    fr=poly([(s(8),20),(s(18),18),(s(14),23),(s(20),25),(s(14),28),(s(18),32),(s(9),31)],col=MEM[1])
    for (x,y) in list(fr):
      if abs(x-CX)>15:fr[(x,y)]=MEM[0]
    L.append(fr)
  # head: cranium + muzzle + jaw
  hd=blob2(CX,24,10,9,RED)
  mz=poly([(CX-9,25),(CX+9,25),(CX+6,33),(CX+7.5,40),(CX-7.5,40),(CX-6,33)],col=RED[1])
  for (x,y) in list(mz):
    dx=x+.5-CX
    mz[(x,y)]=RED[0] if dx<-3 and y<34 else RED[1] if dx<2 else RED[2] if dx<5.5 else RED[3]
    if abs(dx)<1 and y<36:mz[(x,y)]=RED[0]
  hd.update(mz)
  op=4 if p2 else 0
  jaw=poly([(CX-7,40),(CX+7,40),(CX+5,44+op),(CX-5,44+op)],col=RED[2])
  for (x,y) in list(jaw):
    if x>CX+2:jaw[(x,y)]=RED[3]
  for x in range(CX-6,CX+7):
    hd[(x,40)]='#2a0a14'
    if p2:
      for y in range(41,40+op):jaw[(x,y)]='#ffb030' if y>41 and abs(x-CX)<4 else '#c0301c'
  # fangs
  for x in(CX-6,CX-4,CX+4,CX+6):hd[(x,41)]=BONE[0];jaw[(x,41)]=BONE[0]
  if p2:
    for x in(CX-5,CX-2,CX+2,CX+5):jaw[(x,39+op)]=BONE[0]
  # nostrils
  for sd in(-1,1):hd[(CX+sd*3-(1 if sd<0 else 0),37)]='#2a0a14';hd[(CX+sd*3-(1 if sd<0 else 0),38)]=RED[3]
  # brows and eyes
  E=('#ff5a3a','#b01818') if p2 else ('#ffe066','#e09600')
  for sd in(-1,1):
    s=lambda x:CX+sd*x-(1 if sd<0 else 0)
    for i,(x,y) in enumerate([(2,21),(3,21),(4,20),(5,20),(6,19),(7,19),(8,18)]):hd[(s(x),y)]='#3a0a18'
    for x in range(3,8):hd[(s(x),22)]=E[0];hd[(s(x),23)]=E[1] if x>5 else E[0]
    hd[(s(2),22)]='#3a0a18';hd[(s(8),22)]='#3a0a18';hd[(s(8),23)]='#3a0a18'
    px=s(5)+look[0]*(1 if True else 0)
    hd[(px,22)]='#1a0508';hd[(px,23)]='#1a0508'
  L.append(jaw);L.append(hd)
  # forelegs and claws over the rim
  fr=[]
  for sd in(-1,1):
    s=lambda x:CX+sd*x
    leg=taper([(s(16),58),(s(25),60),(s(29),RIM-3)],8,6,RED)
    L.append(leg)
    cl={}
    for i,dx in enumerate((-3,0,3)):
      x=s(29)+dx
      for k in range(4):cl[(x,RIM-2+k)]=BONE[0] if k<2 else BONE[2]
    fr.append(cl)
  # the prize setting: gold prongs round an empty fruit-shaped hole, on the left pile
  st={}
  px,py=CX-36,RIM-9
  st.update(blob2(px,py+6,6,2.2,GLD))
  st.update(fruit_sil(px,py,4.2))
  for (x,y) in [(px-5,py-1),(px-5,py),(px+5,py-1),(px+5,py),(px-3,py-5),(px+3,py-5),(px,py-6)]:st[(x,y)]=GLD[0]
  fr.append(st)
  # a few hoarded fruit in the right pile
  L.append(fruit(CX+30,RIM-3,3.2,('#ff8a8a','#e63946','#a3202c','#5c0e18')))
  L.append(fruit(CX+40,RIM-2,2.8,('#ffd08a','#ff9f1c','#c86a10','#6a3a08')))
  L.append(fruit(CX-44,RIM-1,2.6,('#c8f08a','#7ac943','#4a8a28','#24481a')))
  return L,fr
