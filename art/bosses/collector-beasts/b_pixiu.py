from bk import *
CX,RIM=60,70
JD=('#a6f0c4','#4cc08a','#24805a','#0e4632');GLD=('#fff0b0','#f6c648','#d08a22','#7a4c12');ORG=('#ffc070','#f08a2a','#b8521a','#6a2a10')
WH=('#ffffff','#e8e4d8','#b8b0a0','#6a6458')
def scroll(cx,cy,r,ramp,sd=1):
  m=blob2(cx,cy,r,r,ramp)
  # a curl: dark spiral line inside
  for a in range(0,300,30):
    t=math.radians(a*sd);rr=r*.65*(a/300)
    m[(int(round(cx+math.cos(t)*rr)),int(round(cy+math.sin(t)*rr)))]=ramp[2]
  return m
def ingot(cx,cy):
  m=poly([(cx-5,cy-3),(cx-3,cy),(cx+3,cy),(cx+5,cy-3),(cx+3,cy+2),(cx-3,cy+2)],col=GLD[1])
  m.update(blob2(cx,cy-1,2,2,GLD))
  for x in range(cx-4,cx+5):
    if (x,cy+1) in m:m[(x,cy+1)]=GLD[2]
  return m
def pixiu(p2=False,look=(1,0)):
  L=[];fr=[]
  # wings: a fan of five feathers from each shoulder, gold and jade
  for sd in(-1,1):
    s_=lambda x:CX+sd*x
    for k,(ang,ln) in enumerate([(-100,20),(-80,24),(-60,24),(-40,21),(-20,16)]):
      a=math.radians(ang);ex=s_(19)+sd*math.cos(a)*ln;ey=50+math.sin(a)*ln
      L.append(taper(curve((s_(19),50),((s_(19)+ex)/2+sd*1,(50+ey)/2-2),(ex,ey)),5,1.6,GLD if k%2==0 else ORG))
  # body
  L.append(blob2(CX,63,23,14,JD))
  # mane: ring of scroll curls
  mane={}
  R=23 if p2 else 21
  for ring,(RR,rr,n) in enumerate([(R+1,5.5,15),(R-3,5,13)]):
    for i in range(n):
      a=math.radians(-205+i*(230/(n-1)))
      x=CX+math.cos(a)*RR*1.08;y=31+math.sin(a)*RR*.9
      if y>46:continue
      mane.update(scroll(x,y,rr,ORG if (i+ring)%2 else GLD,1 if x>CX else -1))
  # beard curls under the jaw
  for dx in(-10,-5,0,5,10):mane.update(scroll(CX+dx,47,4,GLD if dx%10 else ORG))
  L.append(mane)
  # horn
  L.append(taper(curve((CX,14),(CX+1,4),(CX+8,-1)),5,1,GLD))
  # head
  hd=blob2(CX,31,17,15,JD)
  # muzzle lighter
  for (x,y),c in blob2(CX,37,11,7,('#c8f8dc','#8ae0b0','#4cc08a','#24805a')).items():hd[(x,y)]=c
  # brows: curly gold tufts
  for sd in(-1,1):
    for (x,y) in [(2,23),(3,22),(4,22),(5,21),(6,21),(7,20),(8,20),(9,19),(10,19),(11,18),(12,18),(3,23),(4,23),(5,22),(6,22),(7,21),(8,21),(9,20),(10,20),(11,19)]:
      hd[(CX+sd*x-(1 if sd<0 else 0),y)]=GLD[1] if (x+y)%2 else GLD[0]
  # eyes: big round, gold iris, pupil follows
  E=('#ff5a3a','#b01818') if p2 else (GLD[1],GLD[2])
  for sd in(-1,1):
    ex,ey=CX+sd*7-(1 if sd<0 else 0)+.5,26
    for (x,y),c in ell(ex,ey,4,3.6,lambda u,v:WH[0] if u+v<0 else WH[1]).items():hd[(x,y)]=c
    ix=ex+look[0]*1.2
    for (x,y),c in ell(ix,ey+.3,2.4,2.4,lambda u,v:E[0] if v<.2 else E[1]).items():
      if (x,y) in hd and hd[(x,y)] in WH:hd[(x,y)]=c
    hd[(int(ix),int(ey))]='#120808';hd[(int(ix),int(ey)+1)]='#120808'
    hd[(int(ex)-2,int(ey)-2)]=WH[0]
    for x in range(int(ex)-4,int(ex)+4):
      if (x,int(ey)-4) in hd:hd[(x,int(ey)-4)]=JD[3]
  # nose
  for x in range(CX-4,CX+4):hd[(x,31)]=JD[2];hd[(x,32)]=JD[3] if x in(CX-3,CX-2,CX+1,CX+2) else JD[2]
  hd[(CX-4,32)]=JD[2];hd[(CX+3,32)]=JD[2]
  # mouth: a wide grin, open wider in phase 2
  op=3 if p2 else 0
  for x in range(CX-11,CX+11):
    dx=x+.5-CX;top=int(37+abs(dx)*-.12+(abs(dx)>8)*-1);bot=int(40+op-abs(dx)*.15)
    for y in range(top,bot+1):hd[(x,y)]='#4a0c1c' if y<bot else '#7a1a2a'
    hd[(x,top-1)]=JD[3]
  for x in range(CX-9,CX+9,2):hd[(x,36)]=WH[0]
  for sd in(-1,1):
    for k in range(3):hd[(CX+sd*8-(1 if sd<0 else 0),40+op-k)]=WH[0] if k else WH[1]
    for k in range(4+op//2):hd[(CX+sd*6-(1 if sd<0 else 0),37+k)]=WH[0] if k<3 else WH[2]
    for k in range(3):hd[(CX+sd*5-(1 if sd<0 else 0),37+k)]=WH[1]
  for x in range(CX-3,CX+3):hd[(x,39+op)]='#e05a6a'
  L.append(hd)
  # legs and paws on the rim
  for sd in(-1,1):
    s=lambda x:CX+sd*x
    L.append(taper([(s(17),56),(s(23),62),(s(25),RIM-3)],9,8,JD))
    pw=blob2(s(25),RIM-1,5.5,3.5,JD)
    for k in(-3,0,3):pw[(s(25)+k,RIM+2)]=WH[1];pw[(s(25)+k,RIM+3)]=WH[2]
    fr.append(pw)
  # jade bi disc on a red cord, the wanted fruit's shadow in its hole
  cord={}
  for t in range(0,21):
    u=t/20;x=CX-10+20*u;y=46+10*math.sin(math.pi*u)
    cord[(int(x),int(y))]='#c4313c'
  L.append(cord)
  bi=ell(CX,57,8.5,8.5,lambda u,v:'#e6fff0' if u+v<-.6 else '#b8f0d0' if u+v<.5 else '#7ccaa0')
  for (x,y),c in fruit_sil(CX+.5,57.5,4.4).items():bi[(x,y)]=c
  L.append(bi)
  # gold ingots on the rim
  for x in(-41,-33,35,43):L.append(ingot(CX+x,RIM-2))
  return L,fr
