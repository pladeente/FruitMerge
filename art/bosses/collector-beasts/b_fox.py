from bk import *
CX,RIM=60,70
WF=('#ffffff','#ebe4f6','#b4a8d2','#6c6290');RD=('#ff7a7a','#e8344a','#a81830','#5a0a1a')
FF=('#f0ffff','#8ae8ff','#3aa0e0','#1a4a8a');GLD=('#fff0b0','#f6c648','#c88a22','#7a4c12')
def orb(cx,cy,r,inner=None,sil=False):
  m=ell(cx,cy,r,r,lambda u,v:FF[0] if u+v<-.7 else FF[1] if u+v<.4 else FF[2])
  # flame lick on top
  for k in range(3):m[(int(cx)+(k%2),int(cy-r-1-k))]=FF[1] if k<2 else FF[0]
  if sil:
    for (x,y),c in fruit_sil(cx+.5,cy+.5,r*.58).items():m[(x,y)]=c
  elif inner:
    for (x,y),c in ell(cx+.5,cy+.5,r*.5,r*.5,lambda u,v:inner[0] if u+v<0 else inner[1]).items():m[(x,y)]=c
  return m
def fox(p2=False,look=(1,0)):
  L=[];fr=[]
  # nine tails fanned up behind, thick and fluffy, red tips; outer tails first so inner ones overlap them
  spread=1.1 if p2 else 1
  ANG=[-160,-145,-128,-110,-90,-70,-52,-35,-20]
  order=[0,8,1,7,2,6,3,5,4]
  TIP={}
  for i in order:
    a=math.radians(-90+(ANG[i]+90)*spread)
    ln=54 if i%2==0 else 49
    bx,by=CX,64
    ex,ey=bx+math.cos(a)*ln*1.15,by+math.sin(a)*ln
    bend=.55 if ANG[i]<-90 else -.55
    if ANG[i]==-90:bend=.3
    cx_,cy_=bx+math.cos(a+bend)*ln*.6*1.15,by+math.sin(a+bend)*ln*.6
    t=taper(curve((bx,by),(cx_,cy_),(ex,ey),24),0,0,WF,wf=lambda f:5+9*math.sin(min(1,f*1.25)*math.pi*.5) if f<.8 else 14*max(0,1-(f-.8)/.2)**.8+1)
    for (x,y) in list(t):
      d=math.hypot(x+.5-ex,y+.5-ey)
      if d<7:t[(x,y)]=RD[1] if t[(x,y)] in(WF[2],WF[3]) else RD[0]
      elif d<9.5 and (x+y)%2==0:t[(x,y)]=RD[0]
    TIP[i]=(ex,ey,a)
    L.append(t)
  FR=[('#ff9a9a','#e63946'),('#ffd08a','#ff9f1c'),('#c8f08a','#7ac943'),('#e0b0ff','#9b5de5')]
  for j,i in enumerate([0,2,6,8]):
    ex,ey,a=TIP[i]
    L.append(orb(ex+math.cos(a)*7,ey+math.sin(a)*7,4,FR[j]))
  # body
  L.append(blob2(CX,63,18,12,WF))
  # chest ruff
  ruff=poly([(CX-12,50),(CX+12,50),(CX+9,56),(CX+6,54),(CX+3,59),(CX,56),(CX-3,59),(CX-6,54),(CX-9,56)],col=WF[0])
  for (x,y) in list(ruff):
    if x>CX+4:ruff[(x,y)]=WF[1]
  # ears
  for sd in(-1,1):
    s=lambda x:CX+sd*x
    e=poly([(s(4),28),(s(13),8),(s(15),30)],col=WF[1] if sd>0 else WF[0])
    for (x,y),c in poly([(s(7),26),(s(12.5),13),(s(13),27)],col=RD[1]).items():e[(x,y)]=c if y>16 else RD[0]
    L.append(e)
  # head
  pts=[]
  R=[(0,24),(7,25),(10,28),(12,33),(17,38),(12,39),(15,43),(8,44),(3,48),(0,49)]
  pts=[(CX+x,y) for x,y in R]+[(CX-x,y) for x,y in reversed(R)]
  hd=poly(pts,col=WF[0])
  for (x,y) in list(hd):
    dx=x+.5-CX
    if dx>5 and y>34:hd[(x,y)]=WF[1]
    if dx>11:hd[(x,y)]=WF[2]
    if dx<-11:hd[(x,y)]=WF[1]
  # red markings: a flame on the brow and streaks under the eyes
  for (x,y) in [(0,26),(0,27),(-1,27),(1,27),(0,28),(-1,29),(1,29),(0,30)]:hd[(CX+x-1 if x<0 else CX+x,y)]=RD[1]
  E=('#ff5a3a','#a01010') if p2 else (GLD[1],GLD[2])
  for sd in(-1,1):
    s=lambda x:CX+sd*x-(1 if sd<0 else 0)
    # slanted eye
    for x,y in[(3,33),(4,33),(5,32),(6,32),(7,31),(8,31)]:hd[(s(x),y)]='#2a1430'
    for x in range(4,8):hd[(s(x),33)]=E[0];hd[(s(x),34)]=E[1] if x>5 else E[0]
    hd[(s(3),34)]='#2a1430';hd[(s(8),32)]='#2a1430';hd[(s(8),33)]='#2a1430'
    px=s(5)+look[0]*sd*0+look[0]
    hd[(px,33)]='#120808';hd[(px,34)]='#120808'
    for x,y in[(6,36),(7,36),(8,37),(9,37),(9,38),(10,38)]:hd[(s(x),y)]=RD[1]
  # nose and mouth
  for x in(CX-1,CX):hd[(x,46)]='#1a1020';hd[(x,47)]='#1a1020'
  op=3 if p2 else 0
  hd[(CX-1,48)]='#2a1430';hd[(CX,48)]='#2a1430'
  if p2:
    for x in range(CX-4,CX+4):
      for y in range(48,48+op):hd[(x,y)]='#4a0c1c'
    hd[(CX-4,48)]=WF[0];hd[(CX+3,48)]=WF[0];hd[(CX-3,49)]=WF[0];hd[(CX+2,49)]=WF[0]
  else:
    for x,y in[(-4,47),(-3,48),(-2,48),(1,48),(2,48),(3,47)]:hd[(CX+x,y)]='#2a1430'
  L.append(ruff);L.append(hd)
  # forelegs, paws on the rim, and the star ball between them
  for sd in(-1,1):
    s=lambda x:CX+sd*x
    L.append(taper([(s(9),58),(s(12),RIM-3)],7,6,WF))
    pw=blob2(s(12),RIM-1,4.5,3,WF)
    fr.append(pw)
  fr.insert(0,orb(CX,RIM-6,5.2,sil=True))
  return L,fr
