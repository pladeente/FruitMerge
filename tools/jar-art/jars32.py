# Duet's 32x32 jar animations (from art/jar-picker/src on origin/claude/project-thread-sfd6zj), with six small fixes of 22 Dec: Kennel tail, x2 and bone, Graft sprig, Quarry +25, Random pips and die outline. The Jester is not here (j32.py on that branch).
# python3 tools/jar-art/jars32.py <out folder> [jar ids]   writes <id>.gif, then python3 tools/jar-gif.py <out folder>
import sys,math,random
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from common import *
PAL.update({'n':'#a9713a','N':'#6e4420','j':'#d9a066','u':'#4cc9f0','U':'#1f7fb0','Z':'#123c63','p':'#ff8fab','m':'#ff4d8d','x':'#3a3346','X':'#1e1a26','i':'#e63946','I':'#5b5466','o':'#fb8500','O':'#b85c00','h':'#ffb347','a':'#c9c3d4','A':'#8f8a99'})
N=16
# ---------- shared jar ----------
def inside(x,y,L=3,R=28,T=12,B=31,rr=3.5):
  cx=min(max(x+.5,L+rr),R+1-rr);cy=min(max(y+.5,T+rr),B+1-rr)
  return math.hypot(x+.5-cx,y+.5-cy)<=rr
def regions(L=3,R=28):
  ins={(x,y) for x in range(32) for y in range(32) if inside(x,y,L,R)}
  edge={p for p in ins if any((p[0]+a,p[1]+b) not in ins for a,b in ((1,0),(-1,0),(0,1),(0,-1)))}
  return ins,edge,ins-edge
INS,EDGE,INT=regions()
def body(cv,fill=None,glint=True,reg=None):
  ins,edge,inn=reg or (INS,EDGE,INT)
  for (x,y) in edge: cv.px(x,y,'k')
  for (x,y) in inn:
    rx=max(x2 for (x2,y2) in inn if y2==y)
    c=fill(x,y) if fill else None
    cv.px(x,y,c or ('c' if x<rx-1 else ('C' if x<rx else 's')))
  if glint:
    for y in range(15,21): cv.px(5,y,'w')
def lid(cv,l,b,d,stripes=None):
  for x in range(8,24): cv.px(x,8,'k')
  for y in (9,10,11):
    cv.px(8,y,'k');cv.px(23,y,'k')
    for x in range(9,23):
      col={9:l,10:b,11:d}[y]
      if stripes: col=stripes[((x-9)//2)%len(stripes)] if y<11 else d
      cv.px(x,y,col)
  cv.px(10,9,'w')
def knob(cv,l,b,d):
  cv.grid([".kkkk.","kQ..dk"],13,6,{'Q':l,'.':b,'d':d}) if False else None
  cv.grid(["..kkkk..",".klbbbk.","kkkkkkkk"],12,5,{'l':l,'b':b})
def grid(cv,g,x,y,pal=None): cv.grid(g,x,y,pal)
def dither_out(cv,x0,y0,w,h,col='c',ph=0):
  for y in range(y0,y0+h):
    for x in range(x0,x0+w):
      if (x+y+ph)%2==0 and cv.get(x,y)[3]: cv.px(x,y,col)
SPK=[".w.","wQw",".w."]
DIG={'0':["kkk","k.k","k.k","k.k","kkk"],'1':[".k.","kk.",".k.",".k.","kkk"],'2':["kkk","..k","kkk","k..","kkk"],'3':["kkk","..k",".kk","..k","kkk"],'4':["k.k","k.k","kkk","..k","..k"],'5':["kkk","k..","kkk","..k","kkk"],'x':["...","k.k",".k.","k.k","..."],'+':["...",".k.","kkk",".k.","..."]}
def text(cv,s,x,y,col):
  for ch in s:
    g=DIG[ch];cv.grid(g,x,y,{'k':col});x+=4
# ---------- fruit (6x6, drawn for this set; palettes match the game's fruit) ----------
CHP={'a':'#752c4c','e':'#38862a','f':'#ffffff','g':'#ff4d6d','h':'#d04262'}
CHERRY6=["...e..",".aaea.","afggha","agggha","agghha",".aaaa."]
GRP={'a':'#3b1d5c','b':'#38862a','c':'#b388eb','d':'#7b3fb0','f':'#e4d3ff'}
GRAPE6=["...b..",".aaba.","afccda","acccda","acddda",".aaaa."]
ORP={'a':'#8a3f00','b':'#38862a','c':'#fb8500','d':'#c25e00','f':'#ffd0a0'}
ORANGE6=["....b.",".aaba.","afccda","acccda","acddda",".aaaa."]
STP={'a':'#8a2a44','b':'#38862a','c':'#ff8fab','d':'#e0607f','f':'#ffffff','s':'#fff2d8'}
STRAW6=["..bbb.",".abbba","afcscda","accccda",".acsda.","..aaa."]
STRAW6=[".bbbb.","abbbba","afcscd","acccsd",".acdda","..aa.."]
CH4=[".aa.","afga","agha",".aa."]
LMP={'a':'#9a6a00','c':'#f9e076','d':'#e0b52a','f':'#fffbd0'}
LEMON6=["......",".aaaa.","afccca","acccda","adddda",".aaaa."]
COIN=[".kk.","kQyk","kyYk",".kk."];COIN2=[".k.","kQk","kYk",".k."];COIN3=["k","y","Y","k"]
# ---------- 1 Classic: four coins spin on the lid; a Cherry drops onto a Cherry and they merge into a Strawberry ----------
def classic(cv,f):
  body(cv);lid(cv,'L','r','R')
  for i in range(4):
    ph=(f-i*2)%8;x=8+i*4
    g=[COIN,COIN2,COIN3,COIN2,COIN,COIN,COIN,COIN][ph];cv.grid(g,x+(4-len(g[0]))//2,4)
  grid(cv,ORANGE6,5,24,ORP);grid(cv,GRAPE6,21,24,GRP)
  if f<6:
    grid(cv,CHERRY6,13,24,CHP);grid(cv,CHERRY6,13,[13,14,15,16,17,18][f],CHP)
  elif f==6:
    grid(cv,CHERRY6,13,24,CHP);grid(cv,CHERRY6,13,19,CHP)
    for (x,y) in [(12,22),(19,22),(15,17),(16,17),(11,24),(20,24)]: cv.px(x,y,'w')
  elif f<14:
    grid(cv,STRAW6,13,24 if f!=8 else 23,STP)
    if f in (7,8): grid(cv,SPK,[11,18][f-7],20)
  else:
    grid(cv,STRAW6,13,24,STP);dither_out(cv,13,24,6,6,'c',f)
# ---------- 2 Tool Kit: three tool slots fill one by one, a glint runs across them ----------
WRENCH=["kk..","kAkk",".kAk","..kk"];WRP={'A':'#c9c3d4'}
WRENCH=["ka.ak","kaaak",".kak.",".kak.","..k.."]
HAMMER=["kkkkk","kAAAk","kkNkk","..N..","..N.."];SLING=["n...n","nNNNn",".n.n.","..n..","..n.."]
def kit(cv,f):
  body(cv);lid(cv,'a','A','I')
  cv.grid(["..kkkkkkkk..",".kaaaaaaaak.","kak......kak"],10,5,{'a':'a'})
  for i in range(3):
    X=5+i*8
    for x in range(X,X+7):
      cv.px(x,15,'k');cv.px(x,21,'k')
    for y in range(15,22): cv.px(X,y,'k');cv.px(X+6,y,'k')
    for y in range(16,21):
      for x in range(X+1,X+6): cv.px(x,y,'a' if y>16 else 'w')
    t=2+i*3
    if f>=t and f<14:
      g=[WRENCH,HAMMER,SLING][i]
      cv.grid(g,X+1,16+(0 if f>t else -1),[{'a':'#8f8a99'},{'A':'#c9c3d4','N':'#a9713a'},{'n':'#a9713a','N':'#e63946'}][i])
      if f==t: cv.grid(SPK,X+4,13)
    if f>=14 and f<16:
      g=[WRENCH,HAMMER,SLING][i];cv.grid(g,X+1,16,[{'a':'#8f8a99'},{'A':'#c9c3d4','N':'#a9713a'},{'n':'#a9713a','N':'#e63946'}][i]);dither_out(cv,X+1,16,5,5,'a',f)
  if 10<=f<=13:
    gx=5+(f-10)*6
    for y in range(16,21): cv.px(gx+(20-y)//2,y,'w')
  for y in range(23,31):
    for x in range(4,28):
      if (x,y) in INT: cv.px(x,y,'a' if y>23 else 'k')
  for x in range(6,26,4): cv.px(x,26,'A');cv.px(x+1,27,'A')
# ---------- 3 Crate: a wooden crate drops in, lands, its lid pops and it glows ----------
CRATE=["kkkkkkkkkk","kjjjjjjjjk","knNNnnNNnk","kNnnNNnnNk","kjjjjjjjjk","knnNnnNnnk","kNnnnNnnnk","kkkkkkkkkk"]
CRATE_SQ=["kkkkkkkkkkkk","kjjjjjjjjjjk","knNNnnnNNnnk","kNnnNNNnnNNk","kjjjjjjjjjjk","kNnnnNnnnnNk","kkkkkkkkkkkk"]
CLID=["kkkkkkkkkk","kjjjjjjjjk","kkkkkkkkkk"]
def bare(cv,f):
  body(cv);lid(cv,'j','n','N')
  cv.grid(["...kkkk...","..knnnnk..",".knk..knk.",".kk....kk."],11,4,{})
  for x in range(4,28):
    for y in range(29,31):
      if (x,y) in INT: cv.px(x,y,'N' if y==30 else 'n')
  if f<5:
    cv.grid(CRATE,11,[13,15,17,19,21][f])
  elif f==5:
    cv.grid(CRATE_SQ,10,22)
    for (x,y) in [(7,28),(8,27),(24,28),(23,27),(6,26),(25,26)]: cv.px(x,y,'s')
  elif f<14:
    cv.grid(CRATE,11,21)
    if f>=9:
      ly=21-[0,0,2,3,3][min(f-9,4)] if f<13 else 20;cv.grid(CLID,11,ly-(0 if f<10 else 0))
      if f>=10:
        for k,(dx,dy) in enumerate([(-3,-3),(0,-4),(3,-3),(-5,-1),(5,-1)]):
          if (f+k)%2==0: cv.px(15+dx+(1 if dx>0 else 0),18+dy,'Q')
        for x in range(12,20): cv.px(x,ly+3,'Q')
    else:
      for (x,y) in [(7,28),(24,28)] if f==6 else []: cv.px(x,y,'s')
  else:
    cv.grid(CRATE,11,21);dither_out(cv,11,21,10,8,'c',f)
# ---------- 4 Seesaw: a plank tips left and right with an Orange sliding; level merges sparkle ----------
def see(cv,f):
  body(cv);lid(cv,'g','G','G');knob(cv,'e','g','G')
  tilt=[-2,-2,-2,-1,0,0,1,2,2,2,2,1,0,0,-1,-2][f]
  for x in range(4,28):
    for y in range(26,31):
      if (x,y) in INT and y>=29-abs(x-15.5)//4+ (1 if y>29 else 0)-3: pass
  # fulcrum
  cv.grid(["...kk...","..kGGk..",".kGgGGk.","kGgGGGGk","kkkkkkkk"],12,25,{})
  for x in range(4,28):
    for y in range(29,31):
      if (x,y) in INT: cv.px(x,y,'G' if y==30 else 'g')
  px={}
  for x in range(6,26):
    y=24+round((x-15.5)/10*tilt);cv.px(x,y,'k');cv.px(x,y-1,'n' if x%3 else 'N');cv.px(x,y-2,'k')
    px[x]=y-2
  pos=[7,7,7,8,10,12,14,17,19,19,19,18,16,14,12,9][f]
  ox=pos;oy=px[min(25,max(6,ox+3))]-5
  grid(cv,ORANGE6,ox,oy,ORP)
  if tilt==0:
    for (x,y) in [(6,16),(24,15),(15,14)]: cv.grid(SPK,x,y)
# ---------- 5 Clockwork: the hand sweeps round, the alarm rings at the top ----------
HAND=[[(0,-1),(0,-2),(0,-3),(0,-4)],[(1,-1),(2,-2),(3,-3)],[(1,0),(2,0),(3,0),(4,0)],[(1,1),(2,2),(3,3)],[(0,1),(0,2),(0,3),(0,4)],[(-1,1),(-2,2),(-3,3)],[(-1,0),(-2,0),(-3,0),(-4,0)],[(-1,-1),(-2,-2),(-3,-3)]]
def clock(cv,f):
  body(cv);lid(cv,'L','r','R')
  ring=f>=14
  sh=[-1,1][f%2] if ring else 0
  cv.grid([".kkk.","kQyyk","kyyYk"],7+sh,3);cv.grid([".kkk.","kQyyk","kyyYk"],20-sh,3)
  cv.grid(["kk","kk"],15,4)
  for y in (6,7): cv.px(9+sh,y,'k');cv.px(22-sh,y,'k')
  for y in (6,7): cv.px(15,y,'k');cv.px(16,y,'k')
  if ring:
    for (x,y) in ([(5,2),(26,2)] if f%2 else [(6,1),(25,1)]): cv.px(x,y,'w')
  cx,cy=15,21
  for x in range(7,25):
    for y in range(13,30):
      d=math.hypot(x-cx,y-cy)
      if d<=7.6:
        cv.px(x,y,'k' if d>6.6 else 'w')
  for (x,y) in [(15,15),(21,21),(15,27),(9,21)]: cv.px(x,y,'k')
  for (x,y) in [(20,16),(20,26),(10,16),(10,26)]: cv.px(x,y,'a')
  for (dx,dy) in HAND[(f//2)%8 if not ring else 0]: cv.px(cx+dx,cy+dy,'r')
  for (dx,dy) in [(0,-1),(0,-2),(1,-2)][:2]+[(-1,0),(-2,0)]: cv.px(cx+dx,cy+dy,'k')
  cv.px(cx,cy,'y')
  for y in range(28,31):
    for x in range(4,28):
      if (x,y) in INT and not math.hypot(x-cx,y-cy)<=7.6: cv.px(x,y,'a' if y<30 else 'A')
# ---------- 6 Giant: a big Orange drops in and the jar bulges wide, then it settles ----------
BIGO=["....kGk.....",".....k......","...kkkkkk...","..khhooooOk.",".khoooooooOk",".kooo.oo.oOk"[:12],"koooooooooOk","koookoookooOk","kooooooooooOk","koooookkoooOk",".koooooooOOk.","..kOOOOOOOk..","...kkkkkkk..."]
BIG=["....kG......","....k.......","..kkkkkkkk..",".khhoooooOk.","khooooooooOk","khokooookoOk","koooooooooOk","koooookkooOk","kooooooooOOk",".koooooooOk.","..kkOOOOkk..","....kkkk...."]
BIGSQ=["..............","...kkkkkkkk...",".kkhhoooooOkk.","khoooooooooOOk","khokoooooookOk","koooooookkooOk",".kooooooooOOk."[:14],"..kkOOOOOOkk..","....kkkkkk...."]
BIGSQ=["...kkkkkkkk...",".kkhhoooooOkk.","khookooookooOk","kooooookkoooOk","koooooooooOOOk",".kkOOOOOOOOkk.","...kkkkkkkk..."]
def giant(cv,f):
  wide=f in (5,6)
  reg=regions(2,29) if wide else None
  body(cv,reg=reg);lid(cv,'L','r','R');knob(cv,'L','r','R')
  if wide:
    for (x,y) in [(1,20),(30,20),(1,22),(30,22)]: cv.px(x,y,'w')
  for (x,y) in [(4,30),(5,30)]: pass
  grid(cv,GRAPE6,5,24,GRP);grid(cv,LEMON6,21,24,LMP)
  if f<5:
    cv.grid(BIG,10,[13,15,17,18,18][f] if f<4 else 18,{'G':'G'})
  elif f==5:
    cv.grid(BIGSQ,9,23)
  elif f==6:
    cv.grid(BIG,10,18)
  elif f<14:
    cv.grid(BIG,10,18-(1 if f==7 else 0))
  else:
    cv.grid(BIG,10,18);dither_out(cv,10,18,12,12,'c',f)
# ---------- 7 Moon: a Grape floats down and bounces high in half gravity, stars twinkle ----------
STARS=[(7,15),(24,14),(11,26),(26,24),(20,18),(6,22)]
def moon(cv,f):
  body(cv,fill=lambda x,y:'V' if y<22 else 'M',glint=False);lid(cv,'u','U','Z');knob(cv,'u','U','Z')
  for y in range(15,19): cv.px(5,y,'P')
  cv.grid([".kkk.","kQyk.","kyk..","kyYk.",".kkk."],21,15,{})
  for k,(x,y) in enumerate(STARS):
    s=(f+k*3)%6
    if s==0: cv.grid(SPK,x-1,y-1)
    elif s in (1,5): cv.px(x,y,'P')
    else: cv.px(x,y,'Q')
  for x in range(4,28):
    for y in range(28,31):
      if (x,y) in INT: cv.px(x,y,'a' if y==28 else ('A' if (x+y)%3 else 'I'))
  cv.px(9,29,'I');cv.px(19,29,'I')
  ys=[14,15,16,17,18,19,20,21,22,21,20,19,18,17,16,15]
  y=ys[f];grid(cv,GRAPE6,12,y,GRP)
  if y==22: cv.px(11,28,'w');cv.px(18,28,'w')
# ---------- 8 Hourglass: the walls pinch in; a big Pineapple is stuck at the neck while Cherries slip through ----------
PINE=["..kGGk..","..kGk...",".kkkkkk.","kyYyyYyk","kYyQYyYk","kyYyyYyk",".kYyyYk.","..kkkk.."]
HW={12:0,13:0,14:0,15:1,16:2,17:3,18:4,19:5,20:6,21:6,22:6,23:5,24:4,25:3,26:2,27:1,28:0,29:0,30:0,31:0}
HINS={(x,y) for (x,y) in INS if 3+HW[y]<=x<=28-HW[y]}
HEDGE={p for p in HINS if any((p[0]+a,p[1]+b) not in HINS for a,b in ((1,0),(-1,0),(0,1),(0,-1)))}
HREG=(HINS,HEDGE,HINS-HEDGE)
def hour(cv,f):
  body(cv,reg=HREG,glint=False);lid(cv,'j','n','N');knob(cv,'j','n','N')
  for y in range(14,18): cv.px(5+HW[y],y,'w')
  inn=HREG[2]
  for (x,y) in inn:
    if y>=28: cv.px(x,y,'y' if y==28 else 'Y')
  sh=[0,1,0,-1][(f//2)%4]
  cv.grid(PINE,12+sh,13)
  for k in range(2):
    t=(f-k*8)%16
    if t<8:
      ys=[15,17,19,21,23,25,25,25]
      if t<2: cv.grid(CH4,[7,21][k],[16,18][t],CHP)
      elif t<6: cv.grid(CH4,14,ys[t],CHP)
      else: cv.grid(CH4,14,25,CHP);dither_out(cv,14,25,4,4,'y',f+t)
  for y in range(21,28,2):
    if (f+y)%3==0: cv.px(15,y,'y') if (15,y) in inn else None
# ---------- 9 Greenhouse: a seed sprouts, grows leaves and blooms into a Cherry ----------
def green(cv,f):
  body(cv);lid(cv,'a','A','I')
  cv.grid(["......kk......",".....kwqk.....","....kwqqqk....","...kwqqqqqk...","..kkkkkkkkkk.."],9,3,{})
  for x in range(4,28):
    for y in range(26,31):
      if (x,y) in INT: cv.px(x,y,'N' if y==26 else ('n' if (x*3+y)%5 else 'N'))
  h=[0,0,1,2,3,4,5,6,7,8,8,8,8,8,8,0][f]
  sx=15
  if f<2 or f==15: cv.grid(["kk","nN"],sx,24)
  for i in range(h): cv.px(sx,25-i,'G' if i%2 else 'g');cv.px(sx+1,25-i,'G')
  if h>=4: cv.grid(["kgg.","kGgk",".kk."],sx-3,22)
  if h>=6: cv.grid([".ggk","kgGk",".kk."],sx+2,20)
  if h>=8:
    if f<11: cv.grid([".kk.","kppk",".kk."],sx-1,15)
    elif f<14:
      cv.grid(["kpkpk",".kmk.","kpkpk"],sx-2,14) if f==11 else cv.grid(CH4,sx-1,15,CHP)
      if f==12: cv.grid(SPK,sx+3,13)
    else: cv.grid(CH4,sx-1,15,CHP);dither_out(cv,sx-3,14,8,12,'c',f)
  if f in (2,3): cv.px(sx+3,16+(f-2)*3,'u')
# ---------- 10 Kennel: a puppy wags and levels up twice as fast ----------
PUP=["kk.......kk.","kNk.....kNk.","kNnkkkkknNk.",".knnnnnnnk..",".knknnnknk..",".knnnnnnnk..","..knnkknnk..","..knnkknk...","...kkkkkk..."]
PUP=["..kkkkkkk..",".kknnnnnkk.","kNNnnnnnNNk","kNNknnnkNNk","kNNnnnnnNNk","kNknjjjnkNk",".k.jjkjj.k.","...kjjjk...","....kkk...."]
PUPB=["..kkkkkkk..",".kknnnnnkk.","kNNnnnnnNNk","kNNnkkknNNk","kNNnnnnnNNk","kNknjjjnkNk",".k.jjkjj.k.","...kjjjk...","....kkk...."]
# the tail, whole in each pose, drawn before the head so it comes out from behind the ear: (rows above the head's row 7, sprite)
TAILS=[[".....kk.","...kkjjk","..knnjk.",".knnnk..","knnkk...","kkk....."],["........","....kkkk","..kknjjk",".knnnkk.","knnkk...","kkk....."],[".....kk.","...kkjjk","..knnjk.",".knnnk..","knnkk...","kkk....."],["...kk..","..kjjk.","..kjnk.","..knnk.",".knnk..","knnk...","kkk...."]]
def kennel(cv,f):
  body(cv);lid(cv,'j','n','N')
  cv.grid(["kk....kk","kwkkkkwk","kwwwwwwk","kwkkkkwk","kk....kk"],12,3,{}) # the bone rests on the lid
  for x in range(4,28):
    for y in range(28,31):
      if (x,y) in INT: cv.px(x,y,'n' if y==28 else 'N')
  y0=18+(1 if f%4<2 else 0);T=TAILS[f%4];cv.grid(T,19,y0+7-len(T))
  cv.grid(PUPB if f in (6,7) else PUP,10,y0)
  cv.px(15,26,'p') if f%8 in (2,3,4) else None
  if f>=8:
    y=15-(f-8)
    if y>=12: cv.grid(["..k..",".kgk.","kgggk","..g..","..g.."],5,max(13,y+1),{})
    text(cv,"x2",19,13,'y') if f>=10 else None
# ---------- 11 Quarry: an Orange lands on a rock, the rock breaks and pays +25 ----------
ROCK=[".kkkk.","kaaAAk","kaAAAk","kAAAIk",".kkkk."]
ROCKC=[".kkkk.","kakAAk","kaAkAk","kAAkIk",".kkkk."]
def quarry(cv,f):
  body(cv);lid(cv,'a','A','I');knob(cv,'a','A','I')
  for x in range(4,28):
    for y in range(28,31):
      if (x,y) in INT: cv.px(x,y,'A' if (x+y)%3 else 'I')
  cv.grid(ROCK,4,24);cv.grid(ROCK,22,24);cv.grid(ROCK,9,24)
  if f<5:
    cv.grid(ROCK,15,24);grid(cv,ORANGE6,15,[13,15,17,18,18][f],ORP)
  elif f==5:
    cv.grid(ROCKC,15,24);grid(cv,ORANGE6,15,19,ORP)
  elif f<12:
    t=f-6;grid(cv,ORANGE6,15,19+min(t*2,5),ORP)
    for (dx,dy,c) in [(-2,-1,'a'),(2,-2,'A'),(-3,1,'I'),(3,0,'a'),(0,-3,'A')]:
      x=17+dx*(t+1)//1;y=25+dy*(t+1)//2+t*t//3
      if (x,y) in INT and y<28: cv.px(x,y,c)
    if t<5: text(cv,"+25",10,max(13,14-t//2),'y')
  else:
    grid(cv,ORANGE6,15,24,ORP);dither_out(cv,15,24,6,6,'c',f)
# ---------- 12 Relay: merges keep a combo going, the window drains and refills, flags wave ----------
def relay(cv,f):
  body(cv);lid(cv,'h','o','O')
  for k,x0 in enumerate((7,20)):
    p=(f//2+k)%2
    for y in range(1,8): cv.px(x0,y,'k')
    FA=["wkwkw","kwkwk","wkwkw"];FB=["wkw..","kwkwk","wkwkw","...kw"]
    if p==0: cv.grid(FA,x0+1,1,{'w':'w','k':'k'})
    else: cv.grid(["wkw","kwk","wkw"],x0+1,1,{});cv.grid(["kw","wk","kw"],x0+4,2,{})
  for y in range(26,31):
    for x in range(4,28):
      if (x,y) in INT: cv.px(x,y,'r' if (y//2)%2==0 else 'w')
  combo=1+f//4;t=f%4
  bar=16-t*4
  for x in range(7,25): cv.px(x,14,'k');cv.px(x,16,'k')
  cv.px(7,15,'k');cv.px(24,15,'k')
  for x in range(8,24): cv.px(x,15,'o' if x-8<bar else 'C')
  text(cv,"x",10,19,'r');text(cv,str(combo),15,19,'r')
  if t==0:
    cv.grid(SPK,19,17);cv.px(8,15,'w')
  for i in range(combo): cv.px(21,23-i*0,'r') if False else None
# ---------- 13 Market: coins fall onto growing stacks under an awning ----------
def market(cv,f):
  body(cv);lid(cv,'r','r','R',stripes=['r','w'])
  for x in range(6,26): cv.px(x,4,'k')
  for x in range(6,26):
    c='r' if ((x-6)//3)%2==0 else 'w'
    for y in (5,6,7): cv.px(x,y,c)
  for x in range(6,26,3): cv.px(x,8,'k');cv.px(x+1,8,'r' if ((x-6)//3)%2==0 else 'w')
  cv.px(5,4,'k');cv.px(26,4,'k')
  for x in range(4,28):
    for y in range(29,31):
      if (x,y) in INT: cv.px(x,y,'n' if y==29 else 'N')
  stacks=[2+(f>=4),1+(f>=8),3+(f>=12)]
  for i,X in enumerate((7,14,21)):
    for j in range(stacks[i]):
      y=27-j*2
      cv.grid(["kkkkk","kQyyk","kYYYk"],X-1,y-1) if False else None
      for x in range(X,X+4): cv.px(x,y,'Y');cv.px(x,y-1,'y')
      cv.px(X-1,y,'k');cv.px(X+4,y,'k');cv.px(X-1,y-1,'k');cv.px(X+4,y-1,'k')
      cv.px(X+1,y-1,'Q')
    top=27-stacks[i]*2
    for x in range(X,X+4): cv.px(x,top,'k')
  for i,(X,t0) in enumerate(((7,1),(14,5),(21,9))):
    t=f-t0
    if 0<=t<3:
      cv.grid(COIN if t!=1 else COIN2,X+(0 if t!=1 else 1),[14,18,21][t])
  if f%4==0: cv.grid(SPK,[5,12,19,5][f//4],[22,22,20,20][f//4])
# ---------- 14 Graft: a Cherry half and a Lemon half grow together into one fruit ----------
LH=["..kk","kkgk","kfgg","kggh","kghh","kkhh","..kk"]
RH=["kk..","kckk","cccd","cccd","cddd","ddkk","kk.."]
def graft(cv,f):
  body(cv);lid(cv,'e','g','G')
  cv.grid(["....kk","...kgk","kkkgk.","kGGk..",".kk..."],13,3,{}) # rooted in the lid
  for x in range(4,28):
    for y in range(28,31):
      if (x,y) in INT: cv.px(x,y,'N' if y==28 else 'n')
  vy=13
  for x in range(6,26): cv.px(x,vy,'N');cv.px(x,vy+1,'n')
  gap=[5,5,4,3,2,1,0,0,0,0,0,0,0,0,3,5][f]
  cv.grid(LH,12-gap,19,{'f':'#ffffff','g':'#ff4d6d','h':'#d04262','k':'#752c4c'})
  cv.grid(RH,16+gap,19,{'c':'#f9e076','d':'#e0b52a','k':'#9a6a00'})
  for y in range(15,19): cv.px(15,y,'G')
  if gap==0:
    for y in range(19,26):
      if y%2==0: cv.px(15,y,'G');cv.px(16,y,'G')
  if f==6:
    for (x,y) in [(11,18),(20,18),(10,22),(21,22),(15,27),(16,27)]: cv.px(x,y,'w')
  if 7<=f<=13:
    cv.grid([".gk","gGk"],17,15) if f>=8 else None
    cv.grid(["kg.","kGg"],12,16) if f>=9 else None
    if f in (10,12): cv.grid(SPK,[8,21][f==12],[21,20][f==12])
# ---------- 15 Terrarium: moss and mushrooms; a fruit flicks through its variants ----------
VAR=[{'a':'#9a6a00','g':'#ffd43b','h':'#e09600','f':'#fff09a','e':'#38862a'},{'a':'#5b8fb0','g':'#d8f3ff','h':'#9fd3ec','f':'#ffffff','e':'#38862a'},{'a':'#7a6f8f','g':'#e8e4f0','h':'#bdb6cc','f':'#ffffff','e':'#8f8a99'},{'a':'#752c4c','g':'#ff4d6d','h':'#d04262','f':'#ffffff','e':'#38862a'}]
def terra(cv,f):
  body(cv,fill=lambda x,y:'U' if y<20 else 'Z',glint=False);lid(cv,'A','I','x');knob(cv,'A','I','x')
  for y in range(15,19): cv.px(5,y,'u')
  for x in range(4,28):
    for y in range(26,31):
      if (x,y) in INT: cv.px(x,y,'g' if y==26 and x%3 else ('G' if y<28 else 'N'))
  cv.grid([".kkk.","krwrk",".kwk.",".kwk."],6,22);cv.grid([".kk.","kppk",".kk.",".kw."],23,22,{})
  for k,(x0,y0) in enumerate([(9,14),(20,15),(25,13)]):
    y=y0+((f+k*5)%8)
    if y<25: cv.px(x0,y,'u')
  v=(f//4)%4
  cv.grid(CHERRY6,13,19,VAR[v])
  if f%4==0: cv.grid(SPK,18,16)
  if v==1 and f%2: cv.px(14,21,'w')
# ---------- 16 Hardcore: a skull with glowing eyes; a coin drops in and splits in half ----------
SKULL=["..kkkkkk..",".kwwwwwwk.","kwwwwwwwwk","kwkkwwkkwk","kwkrwwkrwk","kwwwkkwwwk",".kwwwwwwk.","..kwkwkk..","..kkkkkk.."]
SKULL2=["..kkkkkk..",".kwwwwwwk.","kwwwwwwwwk","kwkkwwkkwk","kwkRwwkRwk","kwwwkkwwwk",".kwwwwwwk.","..kwkwkk..","...kkkkk..","..kwkwkk..","..kkkkkk.."]
def hard(cv,f):
  body(cv,fill=lambda x,y:'x' if y<24 else 'X',glint=False);lid(cv,'Q','y','Y');knob(cv,'Q','y','Y')
  for y in range(15,19): cv.px(5,y,'I')
  jaw=f in (9,10,13,14)
  cv.grid(SKULL2 if jaw else SKULL,11,19,{'R':'#ff6b7f'})
  if f%4<2: cv.px(13,23,'L');cv.px(18,23,'L')
  if f<6: cv.grid(COIN,14,[13,14,15,16,16,16][f]) if f<4 else cv.grid([".kk.","kQyk","kyYk",".kk."],14,16)
  elif f<10:
    t=f-5;cv.grid([".k","kQ","ky",".k"],14-t,16+t*2);cv.grid(["k.","kk","Yk","k."],16+t,16+t*2)
    if f==6: cv.px(15,15,'w');cv.px(16,18,'w')
# ---------- 17 Random: a die tumbles through its faces ----------
PIPS={1:[(3,3)],2:[(2,2),(4,4)],3:[(2,2),(3,3),(4,4)],4:[(2,2),(4,2),(2,4),(4,4)],5:[(2,2),(4,2),(3,3),(2,4),(4,4)]} # pips one cell in from the outline, or they melt into it (so no 6 on a 7-cell die)
DIAM=["....k....","...kwk...","..kwwwk..",".kwwkwwk.","kwwkwkwwk",".kwwkwwk.","..kwwwk..","...kak...","....k...."]
def rand(cv,f):
  body(cv);lid(cv,'L','r','R',stripes=['r','y','g','u'])
  knob(cv,'w','a','A')
  for x in range(4,28):
    for y in range(29,31):
      if (x,y) in INT: cv.px(x,y,'a' if y==29 else 'A')
  path=[(12,14,'f',1),(14,16,'d',0),(15,20,'f',4),(17,22,'d',0),(16,21,'f',5),(14,22,'d',0),(12,21,'f',3),(12,21,'f',3),(12,21,'f',3),(13,19,'d',0),(14,20,'f',2),(15,21,'d',0),(15,21,'f',5),(15,21,'f',5),(15,21,'f',5),(13,17,'d',0)]
  x,y,k,n=path[f]
  if k=='f':
    cv.grid(["kkkkkkk","kwwwwwk","kwwwwwk","kwwwwwk","kwwwwwk","kwwwwwk","kkkkkkk"],x,y)
    for (i,j) in PIPS[n]: cv.px(x+i,y+j,'r' if n==1 else 'k')
    for i in range(1,6): cv.px(x+i,y+6,'a') if False else None
  else:
    cv.grid(DIAM,x-1,y-1)
  if f in (7,13): cv.grid(SPK,x+7,y-2)
  if path[f][1]>=21 and k=='f' and f in (4,6,12): cv.px(x-1,28,'w');cv.px(x+7,28,'w')
# ---------- 18 Blender: the blade spins, the smoothie swirls, fruit bits go round ----------
BLADES=[["k...k",".kak.","..k..",".kak.","k...k"],["..k..","..a..","kakak","..a..","..k.."]]
def blend(cv,f):
  lv=17
  def fill(x,y):
    if y<lv: return None
    return 'p' if (x+y+(f//2))%6 else 'm'
  body(cv,fill=fill);lid(cv,'a','A','I')
  cv.grid(["..kkkk..",".kaaaak.","kkkkkkkk"],12,5,{})
  for x in range(4,28):
    y=lv+(1 if (x+f)%6<3 else 0)
    if (x,y) in INT: cv.px(x,y,'w')
  for k in range(3):
    a=(f/16*2*math.pi)+k*2.1
    x=int(round(15.5+math.cos(a)*8));y=int(round(23+math.sin(a)*3.5))
    c=[CHP['g'],GRP['c'],LMP['c']][k];cv.px(x,y,c);cv.px(x+1,y,c);cv.px(x,y-1,'k') if False else None
  for k,(x0,ph) in enumerate([(8,0),(22,5),(18,10)]):
    y=29-((f+ph)%12)
    if y>lv: cv.px(x0,y,'w')
  g=BLADES[f%2];cv.grid(g,13,25)
  for x in range(14,18):
    cv.px(x,30,'A')
  cv.px(15,29,'k');cv.px(16,29,'k')
JARS=[('classic',classic),('kit',kit),('bare',bare),('see',see),('clock',clock),('giant',giant),('moon',moon),('hour',hour),('green',green),('kennel',kennel),('quarry',quarry),('relay',relay),('market',market),('graft',graft),('terra',terra),('hard',hard),('rand',rand),('blend',blend)]
def render(fn):
  out=[]
  for f in range(N):
    cv=Cv(32);fn(cv,f);out.append(cv.im)
  return out
if __name__=='__main__':
  import os
  out=sys.argv[1];os.makedirs(out,exist_ok=True);only=sys.argv[2:] or [j for j,_ in JARS]
  for name,fn in JARS:
    if name in only: save_gif(render(fn),[120]*N,f'{out}/{name}.gif')
