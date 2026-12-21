# the Collector's head, drawn by hand on a 27-wide grid (x 0..26, y 0 at the top of the dome). Letters map to colours in HP.
import math
HP={'k':'#221630','Z':'#f6faea','S':'#d9dfcb','s':'#b6bea6','d':'#8c947e','D':'#5e6656',
 'H':'#ffffff','h':'#dcdce8','g':'#a8a8bc','B':'#ffe27a','b':'#e0a838','j':'#9a6416',
 'O':'#fff8ea','o':'#e6dcc8','Y':'#ffd23a','y':'#e08a10','r':'#e06070','E':'#ffe066','e':'#e09600','M':'#3a0f1e','T':'#fffbe8','R':'#ff4d4d','q':'#b02334'}
HW=[3,5,7,8,9,9,10,10,10,10,10,10,10,10,10,9,9,8,7,7,7,7,6,6,5,4,3,2,1]
def head2(look=(0,0),p2=False,jaw=0,blink=False,mono=True):
  m={};C=13
  def put(x,y,c):m[(x,y)]=c
  # skull
  for y,hw in enumerate(HW):
    for x in range(C-hw,C+hw+1):
      dx=x-C
      c='S'
      if dx<=-hw+1 and y<16:c='Z' if y<12 else 'S'
      if dx>=hw-2:c='s'
      if dx>=hw-1:c='d'
      if y<=3 and dx<-1:c='Z'
      if y>=24:c='s' if dx<1 else 'd'
      put(x,y,c)
  # temple shadows and hollow cheeks
  for y in range(17,21):
    for sd in(-1,1):
      x=C+sd*(HW[y]-1)
      put(x,y,'s' if sd<0 else 'D');put(x-sd,y,'s' if sd<0 else 'd')
  for x in range(C-7,C+8):put(x,16,'s' if x<C+5 else 'd')  # cheekbone underside
  # ears
  for sd in(-1,1):
    for y in range(12,17):
      for o in(1,2):
        x=C+sd*(10+o)
        if (y,o) in[(12,2),(16,2)]:continue
        put(x,y,('s' if o==1 else 'd') if sd<0 else ('d' if o==1 else 'D'))
  # brow: heavy and slanted down to the nose (sinister)
  for x,y in[(5,10),(6,10),(7,10),(8,11),(9,11),(10,11),(11,12)]:put(x,y,'D')
  for x,y in[(4,10),(5,9),(6,9),(7,9),(8,10),(9,10),(10,10)]:put(x,y,'d')
  # slit eye
  ex=8+look[0]
  for x in range(5,12):put(x,12,'D' if x>5 else 'd');put(x,14,'d')
  for x in range(5,12):put(x,13,'D')
  if not blink:
    for x in range(6,11):put(x,13,'E')
    put(5+1,13,'e');put(10,13,'e');put(ex,13,'k');put(ex,12,'e' if not p2 else 'q')
  if p2:
    for x in range(6,11):
      if m.get((x,13))=='E':put(x,13,'R')
  # nose: a long ridge to a hooked tip
  for y in range(12,19):put(13,y,'Z' if y<16 else 'S');put(14,y,'s');put(15,y,'D' if y>14 else 'd')
  for x,y in[(12,18),(13,19),(14,19),(15,19),(16,18)]:put(x,y,'k')
  put(13,20,'D');put(14,20,'D');put(12,17,'s')
  # grin with needle teeth: corners curl up, a dark slot with teeth top and bottom
  open_=2+jaw
  rows={x:22 for x in range(8,19)}
  rows.update({6:20,7:21,19:21,20:20})
  for x,y0 in rows.items():
    h=open_ if 8<=x<=18 else 1
    for q in range(h):put(x,y0+q,'M' if q else 'k')
    put(x,y0+h,'k')
    put(x,y0+h+1,'s' if x<C+4 else 'd')
  for x in range(8,19):
    if x%2==0:put(x,22,'T')
    if x%2==1 and open_>2:put(x,22+open_-1,'T')
    if open_==2 and x%2==1:put(x,23,'T')
  for x in range(9,18):put(x,21,'d' if x<C+3 else 'D')
  # monocle eye: ring, white, iris following the fruit
  mx,my=18,13
  for y in range(my-6,my+7):
    for x in range(mx-6,mx+7):
      d=math.hypot(x-mx,y-my)
      if d<=5.4 and d>4.2:
        a=math.atan2(y-my,x-mx)
        put(x,y,'B' if a<-1.2 or a>2.6 else 'b' if a<1.1 else 'j')
      elif d<=4.2:
        put(x,y,'O' if (x-mx)+(my-y)<3 else 'o')
  if blink:
    for x in range(mx-3,mx+4):put(x,my,'D')
  else:
    ix,iy=mx+look[0],my+look[1]
    for y in range(iy-3,iy+4):
      for x in range(ix-3,ix+4):
        d=math.hypot(x-ix,y-iy)
        if d<=2.6 and math.hypot(x-mx,y-my)<=4.2:put(x,y,('R' if p2 else 'Y') if d<1.8 else ('q' if p2 else 'y'))
    for x,y in[(0,0),(1,0),(0,1),(1,1)]:put(ix+x-(1 if look[0]>=0 else 0),iy+y-1,'k')
    put(mx-2,my-2,'H')
    for x,y in[(mx+4,my-2),(mx-3,my+3),(mx+2,my+3)]:
      if m.get((x,y)) in('O','o'):put(x,y,'r')
  # chain from the ring down the cheek
  for k in range(6):put(mx+4-(k%2),my+5+k*1,'b' if k%2 else 'B')
  return m
def hair(p2=False):
  m={};C=13
  locks=[((21,7),(25,2),(23,-3),2.4),((22,10),(27,7),(30,1),2.4),((22,13),(28,14),(31,9),2.1)]
  if p2:locks=[((21,7),(25,0),(22,-6),2.6),((22,10),(29,6),(32,-1),2.6),((22,13),(30,14),(34,8),2.3)]
  for sd in(-1,1):
    for (r,c,t,w) in locks:
      for i in range(0,41):
        u=i/40.
        x=(1-u)**2*r[0]+2*(1-u)*u*c[0]+u*u*t[0];y=(1-u)**2*r[1]+2*(1-u)*u*c[1]+u*u*t[1]
        rad=w*(1-u)+.45
        for yy in range(int(y-rad)-1,int(y+rad)+2):
          for xx in range(int(x-rad)-1,int(x+rad)+2):
            if (xx+.5-x-.5)**2+(yy+.5-y-.5)**2<=rad*rad:
              X=C+sd*(xx-C) if sd<0 else xx
              if sd<0:X=2*C-xx
              # shade: lower side of the lock darker
              k=(X,yy)
              c2='H'
              if yy>y+rad*.35:c2='h'
              if yy>y+rad*.35 and u<.5:c2='g'
              if m.get(k)=='H':continue
              m[k]=c2
  return m
