import sys,math,random
sys.path.insert(0,'/home/user/jp')
from common import *
SW={'r':'t','R':'T','L':'q'}
E16='.'*16
CAP_A=[E16]*3+[
"........kkk....k",
"......kkLLLk..kP",
"....kkLrrrrrkkPM",
"...kLRkkkRRRkPMV",
"...kkk..kkkkkkkk"]
CAP_B=[E16]*3+[
".kk.....kkk....k",
"kLLk..kkLLLk..kP",
"kRrLkkLrrrrrkkPM",
".kRrrrLrrrrRkPMV",
"..kkkkkkkkkkkkkk"]
for g in (CAP_A,CAP_B): assert all(len(r)==16 for r in g)
BELL=[".kk.","kQyk",".kk."]
BELLT=[".kk.","kQyk"]
SEG=[('L','r','R'),('Q','y','Y'),('P','M','V'),('q','t','T')]
CHP={'a':'#752c4c','b':'#1d471f','c':'#ff7f96','d':'#38b000','e':'#38862a','f':'#ffffff','g':'#ff4d6d','h':'#d04262'}
GRP={'a':'#3b1d5c','b':'#38862a','c':'#b388eb','d':'#7b3fb0','f':'#e4d3ff'}
LMP={'a':'#9a6a00','c':'#f9e076','d':'#e0b52a','f':'#fffbd0'}
LIP={'a':'#245c14','b':'#7a4a1a','c':'#b5e48c','d':'#6fae3c','f':'#e6ffcc'}
CHERRY6=["...e..",".aaea.","afggha","agggha","agghha",".aaaa."]
GRAPE6=["...b..",".aaba.","afccda","acccda","acddda",".aaaa."]
LEMON6=["......",".aaaa.","afccca","acccda","adddda",".aaaa."]
LIME6=["....b.",".aaba.","afccda","acccda","addcda",".aaaa."]
FORMS=[(CHERRY6,CHP),(GRAPE6,GRP),(LEMON6,LMP),(LIME6,LIP)]
for g,_ in FORMS: assert len(g)==6 and all(len(r)==6 for r in g)
HIDDEN=["..kkkk..",".kVccVk.","kPcVVcVk","kPVVcVVk","kVVcVVVk","kVVVVVVk",".kVcVVk.","..kkkk.."]
RING=[(x,18) for x in range(14,18)]+[(x,25) for x in range(14,18)]+[(12,y) for y in range(20,24)]+[(19,y) for y in range(20,24)]+[(13,19),(18,19),(13,24),(18,24)]
CX,CY=15.5,21.5
def inside(x,y):
  L,R,T,B,rr=3,28,12,31,3.5
  cx=min(max(x+.5,L+rr),R+1-rr);cy=min(max(y+.5,T+rr),B+1-rr)
  return math.hypot(x+.5-cx,y+.5-cy)<=rr
INS={(x,y) for x in range(32) for y in range(32) if inside(x,y)}
EDGE={p for p in INS if any((p[0]+a,p[1]+b) not in INS for a,b in ((1,0),(-1,0),(0,1),(0,-1)))}
INT=INS-EDGE
def jar(cv,fl):
  for (x,y) in EDGE: cv.px(x,y,'k')
  for (x,y) in INT:
    rx=max(x2 for (x2,y2) in INT if y2==y)
    cv.px(x,y,'c' if x<rx-1 else ('C' if x<rx else 's'))
  for x in range(32):
    if (x,26) in INT: cv.px(x,26,'k')
  for y in range(27,31):
    for x in range(32):
      if (x,y) not in INT: continue
      u,v=(x+y)%4,(x-y+40)%4;a=((x+y)//4+(x-y+40)//4)%2
      A,B=(('L','r','R'),('P','M','V')) if not fl else (('Q','y','Y'),('q','t','T'))
      t=A if a==0 else B
      cv.px(x,y,t[2] if (u==3 or v==3) else t[1])
  for y in range(18,24): cv.px(5,y,'w')
  cv.px(5,28,'w')
  for x in range(8,24): cv.px(x,7,'k');cv.px(x,9,'k')
  cv.px(8,8,'k');cv.px(23,8,'k')
  cols=['r','y','M','t']
  for x in range(9,23): cv.px(x,8,cols[((x-9)//2)%4])
  for y in (10,11):
    cv.px(8,y,'k');cv.px(23,y,'k')
    for x in range(9,23): cv.px(x,y,'Q' if y==10 else 'y')
  cv.px(10,10,'w')
def valance(cv,lit,ring,f):
  for i in range(8):
    X=4+3*i;l,b,d=SEG[i%4]
    for x in range(X,X+3):
      if (x,13) in INT: cv.px(x,13,b)
    cv.px(X,14,'k');cv.px(X+1,14,d);cv.px(X+2,14,'k');cv.px(X+1,15,'k')
    on=i<lit;sw=([-1,1][(f+i)%2] if ring else 0)
    if on: cv.px(X+1+sw,16,'Q');cv.px(X+1+sw,17,'Y')
    else: cv.px(X+1,16,'V')
    if on and i==lit-1 and not ring and f%2==0: cv.px(X+2,16,'w')
  if ring:
    for i in range(8):
      X=4+3*i
      if (f+i)%2==0: cv.px(X+1,19,'w') if False else None
def cap(cv,pose,f,ring):
  g=mirror(CAP_A if pose==0 else CAP_B,SW);cv.grid(g,0,0)
  mb=[-1,1][f%2] if ring else 0
  cv.grid(BELL,14+mb,0)
  if pose==0:
    s=[0,1,0,-1][(f//2)%4] if not ring else [-1,1][f%2]
    cv.grid(BELL,2+s,8);cv.grid(BELL,26-s,8)
    if ring:
      for (x,y) in ([(0+s,8),(31-s,8)] if f%2 else [(6+s,10),(25-s,10)]): cv.px(x,y,'w')
  else:
    cv.grid(BELLT,0,1);cv.grid(BELLT,28,1)
    cv.px(4,0,'w');cv.px(27,0,'w')
  if ring: cv.px([12,19][f%2],1,'w')
def ring(cv,f):
  for (x,y) in RING:
    a=(math.atan2(y-CY,x-CX)/(2*math.pi)*6+f)%6;cv.px(x,y,RAIN[int(a)])
def confetti():
  rnd=random.Random(3);P=[];cols=['L','Q','P','q','w','y','t','r']
  vxs=[-2.0,-1.4,-.8,.8,1.4,2.0]
  for i in range(10):
    vx=vxs[i%6]*(1 if i<6 else .6);vy=(-2.2 if i<6 else -1.5)+rnd.uniform(-.3,.3)
    P.append([CX+(-2 if vx<0 else 2),CY-2,vx,vy,cols[(i*3)%8]])
  out={}
  for t in range(12):
    out[t]=[(int(round(p[0])),int(round(p[1])),p[4]) for p in P]
    for p in P:
      p[0]+=p[2];p[1]+=p[3];p[3]+=.5;p[2]*=.85
      if p[1]>25: p[1]=25;p[2]=0;p[3]=0
  return out
CF=confetti()
def frame(f):
  cv=Cv(32);ring_b=16<=f<=21
  jar(cv,f==16)
  lit=f//2+1 if f<16 else (8 if f<26 else 0)
  valance(cv,lit,ring_b,f)
  cap(cv,1 if (16<=f<=21 and f%2==0) else 0,f,ring_b)
  if f<16:
    dy=-((f//2)%2);dx=[-1,1][f%2] if f>=14 else 0
    cv.grid(HIDDEN,12+dx,18+dy)
  elif f<26:
    k=[0,1,1,2,2,3,3,0,0,0][f-16];g,p=FORMS[k];cv.grid(g,13,19,p);ring(cv,f)
    if f==16:
      for (x,y) in [(15,15),(16,15),(9,21),(22,22),(10,16),(21,16),(10,27),(21,27)][:6]: cv.px(x,y,'w')
  elif f==26:
    g,p=FORMS[0];cv.grid(g,13,19,p)
    for (x,y) in RING:
      if (x+y)%2: cv.px(x,y,'w')
    for y in range(19,25):
      for x in range(13,19):
        if (x+y)%2==0 and cv.get(x,y)[3]: cv.px(x,y,'c')
  else:
    cv.grid(HIDDEN,12,18)
    for (x,y) in RING:
      if (x+y)%4==0: cv.px(x,y,'w')
  if 16<=f<=25:
    for (x,y,c) in CF[f-16]:
      if (x,y) in INT and 17<=y<26 and not (12<=x<=19 and 18<=y<=25): cv.px(x,y,c)
  return cv.im
FR=[frame(f) for f in range(28)]
DUR=[110]*28;DUR[15]=220;DUR[16]=160;DUR[25]=200;DUR[27]=140
if __name__=='__main__':
  sheet(FR,'/home/user/jp/sheet32.png',scale=10,cols=7)
