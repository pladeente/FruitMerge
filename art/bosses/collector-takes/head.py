from px import *
def head(s,cx,cy,sz=1.0,look=(0,0),p2=False,mono=True,jaw=0,tilt=0):
  """the Collector's head. cx,cy = between the eyes. sz scales (1 = 24 wide)."""
  R=lambda v:round(v*sz)
  # ears behind
  for sd in(-1,1):
    s.ell(cx+sd*R(11),cy+R(0),R(2.2),R(3.5),'skin',lx=-.4*sd if sd>0 else .2)
  # wild white hair: one jagged tuft over each ear, a single clear shape (on end in phase 2)
  hp=s.part()
  for sd in(-1,1):
    hx,hy=cx+sd*R(9),cy+R(2)
    pts=[];n=7
    for k in range(n*2+1):
      a=math.radians(-75+k*(190/(n*2)))+(.25 if p2 else 0)
      r=(R(8.5) if p2 else R(7.5)) if k%2 else R(4.2)
      if k in(0,n*2):r=R(3)
      pts.append((hx+sd*r*math.cos(a),hy+r*math.sin(a)))
    pts.append((hx-sd*R(3),hy))
    s.poly(pts,'hair',grad=lambda x,y,hx=hx,hy=hy,sd=sd:.15+max(0,(hy-y))*.07+(abs(x-hx)/R(8))*.3,pid=hp)
  # skull: tall cranium, hollow temples, long jaw to a pointed chin
  sk=s.part()
  s.ell(cx,cy+R(3),R(10.5),R(11),'skin',pid=sk)
  jaw_pts=[(cx-R(9.5),cy+R(2)),(cx+R(9.5),cy+R(2)),(cx+R(7),cy-R(7)),(cx+R(3),cy-R(12)-jaw),(cx,cy-R(13)-jaw),(cx-R(3),cy-R(12)-jaw),(cx-R(7),cy-R(7))]
  s.poly(jaw_pts,'skin',grad=lambda x,y:.25+(x-cx)/R(10)*.35+(cy-y)/R(13)*.15,pid=sk)
  # cheek hollows
  for sd in(-1,1):
    for y in range(cy-R(7),cy-R(2)):
      x=cx+sd*R(6.5)+ (0 if y>cy-R(5) else -sd)
      if s.get(x,y):s.put(x,y,PAL['skin'][3] if sd>0 else PAL['skin'][2],sk,'skin')
  # brow ridge, cranium light
  for i in range(-R(8),R(8)+1):
    y=cy+R(3)+round(abs(i)*.18)
    if s.get(cx+i,y):s.put(cx+i,y,PAL['skin'][3],sk,'skin')
  return sk
def face(s,cx,cy,sz=1.0,look=(0,0),p2=False,jaw=0,blink=0,glint=True,sk=None):
  R=lambda v:round(v*sz);D=PAL['skin'][4]
  # slit eye (viewer's left): a dark socket and a narrow glowing slit
  ex,ey=cx-R(5),cy
  for y in range(ey-R(2),ey+R(2)+1):
    for x in range(ex-R(3),ex+R(3)+1):
      if ((x-ex)/R(3.2))**2+((y-ey)/R(2.2))**2<=1:s.put(x,y,D,sk,'_')
  E='eyer' if p2 else 'eye'
  if not blink:
    for x in range(ex-R(2),ex+R(2)+1):s.put(x,ey,PAL[E][1],sk,'_')
    for x in range(ex-R(1),ex+R(1)+1):s.put(x,ey+1,PAL[E][2],sk,'_')
    s.put(ex+look[0],ey,K,sk,'_');s.put(ex+look[0],ey+1,K,sk,'_')
  # monocle eye (viewer's right): big round eye behind a brass ring
  mx,my=cx+R(5),cy
  r_out=R(5.6);r_in=r_out-1.4
  for y in range(my-r_out-1,my+r_out+2):
    for x in range(mx-r_out-1,mx+r_out+2):
      d=math.hypot(x-mx,y-my)
      if d<=r_out+.3 and d>r_in:
        a=math.atan2(y-my,x-mx);t=math.cos(a-2.3)
        s.put(x,y,PAL['brass'][0 if t>.6 else 1 if t>0 else 2 if t>-.6 else 3],sk,'_')
      elif d<=r_in:
        s.put(x,y,PAL[E][0] if not blink else PAL['skin'][2],sk,'_')
  if not blink:
    ix,iy=mx+look[0]*R(1.3),my+look[1]*R(1)
    ri=R(3)
    for y in range(round(iy-ri)-1,round(iy+ri)+2):
      for x in range(round(ix-ri)-1,round(ix+ri)+2):
        d=math.hypot(x-ix,y-iy)
        if d<=ri and math.hypot(x-mx,y-my)<=r_in:s.put(x,y,PAL[E][1] if d>ri-1 or (x-ix)+(y-iy)<0 else PAL[E][2],sk,'_')
    for x,y in[(0,0),(1,0),(0,-1),(1,-1)]:s.put(round(ix)+x-1+(1 if look[0]<0 else 0),round(iy)+y+(1 if look[1]>0 else 0),K,sk,'_')
    if glint:s.put(mx-R(2),my+R(2),'#ffffff',sk,'_')
    # veins
    for x,y in[(r_in-1,-1),(r_in-1.5,1),(-r_in+1,1.5),(1,-r_in+1)]:
      q=(round(mx+x),round(my+y))
      if math.hypot(q[0]-mx,q[1]-my)<r_in and math.hypot(q[0]-ix,q[1]-iy)>ri:s.put(q[0],q[1],'#e06070',sk,'_')
  else:
    for x in range(mx-R(3),mx+R(3)+1):s.put(x,my,D,sk,'_')
  # hooked nose between the eyes, down to a hook
  nx=cx
  for k in range(0,R(6)):
    s.put(nx,cy-1-k,PAL['skin'][1],sk,'_');s.put(nx+1,cy-1-k,PAL['skin'][3],sk,'_')
  s.put(nx-1,cy-R(5),PAL['skin'][0],sk,'_');s.put(nx+1,cy-R(6),D,sk,'_');s.put(nx,cy-R(6),D,sk,'_');s.put(nx-1,cy-R(6)+0,PAL['skin'][1],sk,'_')
  # needle-toothed grin
  my2=cy-R(9)
  for i in range(-R(7),R(7)+1):
    y=my2+round(i*i/(R(7)*R(7))*R(3))
    s.put(cx+i,y+1,D,sk,'_')
    h=jaw
    if abs(i)<R(7):
      s.put(cx+i,y,PAL['bone'][0] if (i%2==0) else D,sk,'_')
      for q in range(1,h+1):s.put(cx+i,y-q,'#3a0f1e',sk,'_')
      s.put(cx+i,y-h-1,PAL['bone'][1] if i%2 else D,sk,'_')
      if h:s.put(cx+i,y-h-2,D,sk,'_')
  return (mx,my,r_out)
