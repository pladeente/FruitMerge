import sys,math,random
sys.path.insert(0,'/home/user/jp')
from common import *
SW={'r':'t','R':'T','L':'q'}
CAP_A=["."*32]*4+[
"..............................kk",
".............................kPM",
"................kkkkk........kPM",
".............kkkLLLLrkk.....kPMM",
"...........kkLLLrrrrrrrk....kPMM",
".........kkLLrrrrrrrrrrrk..kPMMV",
".......kkLLrrrrrrrrrrrrrrk.kPMMV",
"......kLLrrrrrrrrrrrrrrrrrkPMMMV",
".....kLrrrkkkkrrrrrrrrrrRRkPMMMV",
"....kLrRkkk...kkkRrrrrrRRkPMMMMV",
"....kkkk........kkkkkkkkkkkkkkkk"]
CAP_B=["."*32]*4+[
"..............................kk",
".kk..........................kPM",
"kLLk............kkkkk........kPM",
"kLrLk........kkkLLLLrkk.....kPMM",
"kRrrLkk....kkLLLrrrrrrrk....kPMM",
".kRrrrLkkkkLLrrrrrrrrrrrk..kPMMV",
"..kRrrrrLLLrrrrrrrrrrrrrrk.kPMMV",
"...kRRrrrrrrrrrrrrrrrrrrrrkPMMMV",
"....kkRRRRRrrrrrrrrrrrrrRRkPMMMV",
"......kkkkkkkkkkkRrrrrrRRkPMMMMV",
"................kkkkkkkkkkkkkkkk"]
for g in (CAP_A,CAP_B): assert all(len(r)==32 for r in g),[len(r) for r in g]
BELL=[".kk.","kQyk","kyYk",".kk."]          # jingle bell on the cap
VB_ON=["kQyk","kyYk",".kk."]                  # counter bell, lit (hangs from a valance tip)
VB_OFF=["kMVk","kVVk",".kk."]
SEG=[('L','r','R'),('Q','y','Y'),('P','M','V'),('q','t','T')]
# the Wildcard's forms: the game's own Cherry, then drawn fruit of other families
CHERRY=[".....ab.....","...aacdea...","..affccdga..",".affcccafha.",".accccgaaha.","acafggggghha","agaaggggahha",".agggggahha.",".ahhaaahhha.","..ahhhhhha..","...aahhaa...",".....aa....."]
CHP={'a':'#752c4c','b':'#1d471f','c':'#ff7f96','d':'#38b000','e':'#38862a','f':'#ffffff','g':'#ff4d6d','h':'#d04262'}
GRAPE=["......ab....","....aabaa...","..aaffccaa..",".afccccccda.",".afcacccacda","acccacccacda","acccccccccda",".accaaaacdda",".adcccccdda.","..addddddaa.","...aadddaa..",".....aaa...."]
GRP={'a':'#3b1d5c','b':'#38862a','c':'#b388eb','d':'#7b3fb0','f':'#e4d3ff'}
LEMON=["............","....aaaaa...","..aaffcccaa.",".afccccccdda",".afcacccacda","afccacccacdda","acccccccccda",".accaaacccda",".adccccccdda","..aadddddaa.","....aaaaa...","............"]
LEMON[5]="afcacccacdda"
LMP={'a':'#9a6a00','c':'#f9e076','d':'#e0b52a','f':'#fffbd0'}
LIME=[".......ba...","....aaabaa..","..aaffcccaa.",".afccccccdda",".afcacccacda","acccacccacda","acccccccccda","accccaaccdda",".adcccccddda","..adddddda..","...aaddaaa..",".....aa....."]
LIP={'a':'#245c14','b':'#7a4a1a','c':'#b5e48c','d':'#6fae3c','f':'#e6ffcc'}
FORMS=[(CHERRY,CHP),(GRAPE,GRP),(LEMON,LMP),(LIME,LIP)]
for g,_ in FORMS: assert len(g)==12 and all(len(r)==12 for r in g),g
HIDDEN=["....kkkk....","..kkVVVVkk..",".kPVccccVVk.",".kPccVVccVk.","kPVVVVVccVVk","kVVVVVccVVVk","kVVVVccVVVVk","kVVVVccVVVVk",".kVVVVVVVVk.",".kVVVccVVVk.","..kkVVVVkk..","....kkkk...."]
CX,CY=31.5,41.5
RING=[(x,y) for x in range(20,44) for y in range(30,54) if abs(math.hypot(x-CX,y-CY)-7.7)<.5]

def inside(x,y):
  L,R,T,B,rr=7,56,23,62,6.5
  cx=min(max(x+.5,L+rr),R+1-rr);cy=min(max(y+.5,T+rr),B+1-rr)
  return math.hypot(x+.5-cx,y+.5-cy)<=rr
INS={(x,y) for x in range(64) for y in range(64) if inside(x,y)}
EDGE={p for p in INS if any((p[0]+a,p[1]+b) not in INS for a,b in ((1,0),(-1,0),(0,1),(0,-1)))}
INT=INS-EDGE
def jar(cv,fl):
  for (x,y) in EDGE: cv.px(x,y,'k')
  xs=[x for (x,y) in INT]
  for (x,y) in INT:
    rx=max(x2 for (x2,y2) in INT if y2==y)
    cv.px(x,y,'c' if x<rx-3 else ('C' if x<rx-1 else 's'))
  # harlequin cushion
  for x in range(8,56): cv.px(x,50,'k') if (x,50) in INT else None
  for y in range(51,62):
    for x in [x for x in range(8,56) if (x,y) in INT]:
      u,v=(x+y)%6,(x-y+60)%6;a=((x+y)//6+(x-y+60)//6)%2
      A,B=(('L','r','R'),('P','M','V')) if not fl else (('Q','y','Y'),('q','t','T'))
      t=A if a==0 else B
      cv.px(x,y,t[2] if (u==5 or v==5) else (t[0] if (u==0 and y<57) else t[1]))
  for y in range(34,48): cv.px(10,y,'w')
  for y in range(35,39): cv.px(11,y,'w')
  cv.px(10,53,'w');cv.px(10,54,'w')
  # lid
  for x in range(16,48): cv.px(x,17,'k')
  for y in range(18,23):
    cv.px(16,y,'k');cv.px(47,y,'k')
    for x in range(17,47): cv.px(x,y,{18:'Q',22:'Y'}.get(y,'y'))
  for x in range(18,46,5): cv.px(x,19,'w') if x==18 else None
def valance(cv,lit,ring,f):
  for i in range(8):
    X=8+6*i;l,b,d=SEG[i%4]
    for x in range(X,X+6):
      if (x,24) in INT: cv.px(x,24,l)
      if (x,25) in INT: cv.px(x,25,b)
    for x in range(X,X+6):
      if (x,26) in INT: cv.px(x,26,'k' if x in (X,X+5) else b)
    cv.px(X+1,27,'k');cv.px(X+4,27,'k');cv.px(X+2,27,d);cv.px(X+3,27,d)
    cv.px(X+2,28,'k');cv.px(X+3,28,'k')
    on=i<lit;sw=0
    if ring: sw=[-1,1][(f+i)%2]
    cv.grid(VB_ON if on else VB_OFF,X+1+sw,29)
    if on and (i==lit-1 and not ring and f%2==0): cv.px(X+5,29,'w');cv.px(X+5,31,'Q')
    if ring:
      sx=X+(0 if (f+i)%2==0 else 5);cv.px(sx,30,'w')
def cap(cv,pose,f,ring):
  g=mirror(CAP_A if pose==0 else CAP_B,SW)
  cv.grid(g,0,0)
  # band
  cols=['r','y','M','t']
  for x in range(17,47):
    tI=(x-17)//2;cv.px(x,15,cols[tI%4]);cv.px(x,16,cols[(tI+1)%4])
  # bells
  if pose==0:
    s=[0,1,0,-1][(f//2)%4] if not ring else [-1,1][f%2]
    cv.grid(BELL,4+s,15,{'k':'k'});cv.grid(BELL,56-s,15)
  else:
    s=[-1,0][f%2]
    cv.grid(BELL,0,1+s);cv.grid(BELL,60,1+s)
  mb=0 if not ring else [-1,1][f%2]
  cv.grid(BELL,30+mb,0)
  if ring:
    m=[(28+mb,1),(35+mb,2)][f%2:f%2+1]
    m+= [(5,0),(58,0)] if pose==1 else ([(2+s,15),(61-s,15)] if f%2 else [(9+s,17),(54-s,17)])
    for (x,y) in m: cv.px(x,y,'w')
def fruit(cv,k,dy=0,dx=0):
  g,p=FORMS[k];cv.grid(g,26+dx,36+dy,p)
def ring(cv,f):
  for (x,y) in RING:
    a=(math.atan2(y-CY,x-CX)/(2*math.pi)*6+f)%6
    cv.px(x,y,RAIN[int(a)])
def confetti(f0):
  rnd=random.Random(7);P=[]
  cols=['L','Q','P','q','w','y','t','r']
  vxs=[-3.4,-2.6,-1.8,-1.0,1.0,1.8,2.6,3.4]
  for i in range(16):
    vx=vxs[i%8]*(1 if i<8 else .7)+rnd.uniform(-.3,.3);vy=(-3.6 if i<8 else -2.4)+rnd.uniform(-.4,.4)
    P.append([CX+(-3 if vx<0 else 3),CY-3,vx,vy,cols[(i*3)%8],i%3==0])
  out={}
  for t in range(12):
    out[t]=[(int(round(p[0])),int(round(p[1])),p[4],p[5]) for p in P]
    for p in P:
      p[0]+=p[2];p[1]+=p[3];p[3]+=.75;p[2]*=.85
      if p[1]>49: p[1]=49;p[2]=0;p[3]=0
      if p[1]<25 and p[3]<0: p[3]=0
  return out
CF=confetti(0)
def frame(f):
  cv=Cv(64)
  counting=f<16
  ring_b=16<=f<=21
  jar(cv,f==16)
  if f<16: lit=f//2+1
  elif f<26: lit=8
  else: lit=0
  valance(cv,lit,ring_b,f)
  cap(cv,1 if (16<=f<=21 and f%2==0) else 0,f,ring_b)
  if counting:
    dy=-((f//2)%2);dx=0
    if f>=14: dx=[-1,1][f%2]
    cv.grid(HIDDEN,26+dx,36+dy)
  elif f==16:
    fruit(cv,0);ring(cv,f)
    for k in range(8):
      a=k*math.pi/4
      for r in (10,11):
        cv.px(int(round(CX+math.cos(a)*r)),int(round(CY+math.sin(a)*r)),'w')
  elif f<26:
    k=[0,1,1,2,2,3,3,0,0,0][f-16];fruit(cv,k);ring(cv,f)
    if f==17:
      for k2 in range(8):
        a=k2*math.pi/4+math.pi/8
        cv.px(int(round(CX+math.cos(a)*12)),int(round(CY+math.sin(a)*12)),'Q')
  elif f==26:
    fruit(cv,0)
    for (x,y) in RING:
      if (x+y)%2: cv.px(x,y,'w')
    for y in range(36,48):
      for x in range(26,38):
        if (x+y)%2==0 and cv.get(x,y)[3]: cv.px(x,y,'c')
  else:
    cv.grid(HIDDEN,26,36)
    for (x,y) in RING:
      if (x+y)%4==0: cv.px(x,y,'w')
  if 16<=f<=25:
    for (x,y,c,two) in CF[f-16]:
      if (x,y) in INT and (x+1,y) in INT and y<50:
        cv.px(x,y,c)
        if two: cv.px(x+1,y,c)
  return cv.im
FR=[frame(f) for f in range(28)]
DUR=[110]*28;DUR[15]=220;DUR[16]=160;DUR[25]=200;DUR[27]=140
if __name__=='__main__':
  sheet(FR,'/home/user/jp/sheet64.png',scale=6,cols=7)
