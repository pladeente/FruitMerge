from bk import *
CX,RIM=60,70
BR=('#f0b870','#c07a3c','#7e4a24','#3e200c');DK=('#6a4a3a','#3e2a22','#261812','#120a08')
GLD=('#fff0b0','#f6c648','#c88a22','#7a4c12');WEB='#e8e4f0';SILK=('#ffffff','#e4e0ec','#b8b0c8','#7a7090')
def cocoon(cx,cy,ramp=None,empty=False):
  m={}
  if empty:
    m.update(ell(cx,cy,5.5,7.5,lambda u,v:SILK[1] if (abs(u)>.62 or abs(v)>.75) else '#1a1520'))
    for (x,y),c in fruit_sil(cx,cy+1,4).items():m[(x,y)]=c
  else:
    m.update(ell(cx,cy,5.5,7.5,lambda u,v:SILK[0] if u+v<-.5 else SILK[1] if u+v<.4 else SILK[2]))
    for y in range(int(cy-5),int(cy+6),2):
      for x in range(int(cx-4),int(cx+5)):
        if (x,y) in m and (x+y)%3==0:m[(x,y)]=SILK[2]
    if ramp:
      for (x,y),c in ell(cx+1,cy+1,2.8,2.8,lambda u,v:ramp[1] if u+v<.3 else ramp[2]).items():m[(x,y)]=c
  for y in range(int(cy-11),int(cy-7)):m[(int(cx),y)]=WEB
  return m
def anansi(p2=False,look=(1,0)):
  L=[];fr=[]
  # web strands behind, from the abdomen out to the sky
  web={}
  for (ax,ay) in [(-60,-4),(-58,20),(-30,-8),(30,-8),(58,20),(60,-4)]:
    n=80
    for i in range(n):
      t=i/n;x=CX+ax*t;y=26+(ay-26)*t+math.sin(t*math.pi)*3
      web[(int(x),int(y))]=WEB if i%5 else SILK[2]
  web['__noline']=1
  L.append(web)
  # cocooned fruit hanging off the strands: the collection, one empty for the wanted fruit
  CC=[(CX-44,14,('#ff8a8a','#e63946','#a3202c')),(CX-24,6,('#ffd08a','#ff9f1c','#c86a10')),(CX+24,6,('#c8f08a','#7ac943','#4a8a28')),(CX+46,14,None)]
  for (x,y,r) in CC:L.append(cocoon(x,y+8,r,empty=r is None))
  # abdomen with gold zigzag bands
  ab=blob2(CX,27,19,15,BR)
  for (x,y) in list(ab):
    v=(y-27)/15;u=(x+.5-CX)/19
    band=int((y-12+abs(x-CX)*.5))%7
    if band in(0,1) and u*u+v*v<.8:ab[(x,y)]=DK[2] if band==0 else GLD[1]
  L.append(ab)
  # legs: four a side, up to a high knee then down to the rim
  tips=[21,31,41,51];knees=[(17,33),(29,24),(42,22),(55,30)]
  for sd in(-1,1):
    s=lambda x:CX+sd*x
    for i in range(4):
      kx,ky=knees[i];root=(s(8),44+i*1.5)
      seg=taper([root,(s(kx),ky)],5,4,BR)
      seg2=taper([(s(kx),ky),(s(tips[i]+2),RIM-6),(s(tips[i]),RIM-1)],4,2.5,BR)
      for m_ in(seg,seg2):
        for (x,y) in list(m_):
          d=math.hypot(x-s(kx),y-ky)
          if d<1.8:m_[(x,y)]=DK[1]
      (fr if i in(0,1) else L).append(seg2) if False else L.append(seg2)
      L.append(seg)
      tip={(s(tips[i]),RIM+k):DK[1] for k in range(0,3)}
      fr.append(tip)
  # head (cephalothorax)
  hd=blob2(CX,46,13,10,BR)
  # eight eyes: two big, six small, all looking at the held fruit
  E=('#ff6a3a','#b01818','#ff9a7a') if p2 else ('#ff3a4a','#8a0a1a','#ff9aa0')
  for sd in(-1,1):
    ex=CX+sd*4-(1 if sd<0 else 0)+.5
    for (x,y),c in ell(ex,44,3.2,3.2,lambda u,v:E[0] if v<.1 else E[1]).items():hd[(x,y)]=c
    hd[(int(ex-1+look[0]),42)]=E[2];hd[(int(ex+look[0]),42)]='#ffffff'
    for (x,y) in [(CX+sd*9,43),(CX+sd*8,40),(CX+sd*3,40)]:
      X=x-(1 if sd<0 else 0);hd[(X,y)]=E[0];hd[(X,y+1)]=E[1]
  hd[(CX-1,41)]=E[0];hd[(CX,41)]=E[0]
  # gold markings on the head
  for (x,y) in [(CX-1,48),(CX,48),(CX-2,49),(CX+1,49)]:hd[(x,y)]=GLD[1]
  L.append(hd)
  # fangs
  op=1 if p2 else 0
  for sd in(-1,1):
    s=lambda x:CX+sd*x-(1 if sd<0 else 0)
    fg=taper([(s(3),52),(s(4+op),56),(s(2),59+op)],4,1.2,DK)
    fg[(s(2),59+op)]=GLD[1];fg[(s(3),58+op)]=GLD[2]
    L.append(fg)
  return L,fr
