# pk.py: half-cell portrait renderer for the Overripe pet portraits (scratch tool, kept in the art pack).
# Shapes are rasterised at 4x and thresholded, shaded per part from the upper left (a dome profile from the
# distance to the part's edge, four shades, a Bayer-dithered band at each step), given internal lines where a
# part lies over another, and a 1 px dark outline. Pixel stamps add eyes and small marks by hand.
import numpy as np, colorsys, math
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt, gaussian_filter

K = '#2a1a3a'   # the game's outline colour (PXP.k), used by every portrait
S = 4           # supersampling
BAY = np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16.0 - .47

def hx(c): return tuple(int(c[i:i+2],16) for i in (1,3,5))
def hexc(t): return '#%02x%02x%02x' % tuple(max(0,min(255,int(round(v)))) for v in t)

def ramp(base, hi=None, d1=None, d2=None):
    """four shades lit from the upper left: [highlight, base, shade, dark]; hue shifts warm up, cool down"""
    r,g,b = [v/255 for v in hx(base)]
    h,l,s = colorsys.rgb_to_hls(r,g,b)
    def mk(dl, dh, ds):
        hh=(h+dh)%1; ll=max(0,min(1,l+dl)); ss=max(0,min(1,s+ds))
        return hexc([v*255 for v in colorsys.hls_to_rgb(hh,ll,ss)])
    # shift hue toward yellow for light and toward violet for dark (consistent across all portraits)
    def toward(target, amt):
        d=((target-h+.5)%1)-.5; return d*amt
    H = hi or mk(min(.16,(1-l)*.55), toward(.14,.10), -.02 if s>.5 else .02)
    D1 = d1 or mk(-min(.16,l*.30), toward(.75,.06), .03)
    D2 = d2 or mk(-min(.30,l*.55), toward(.75,.12), .05)
    return [H, base, D1, D2]

class Sh:
    """a shape: a supersampled boolean mask"""
    def __init__(s, m): s.m = m
    def __or__(s,o): return Sh(s.m|o.m)
    def __sub__(s,o): return Sh(s.m&~o.m)
    def __and__(s,o): return Sh(s.m&o.m)

class Scene:
    def __init__(s, W=96, H=72):
        s.W, s.H = W, H; s.parts=[]; s.stamps=[]; s.kids=[]; s.k=1; s.o=(0,0)
    # ---- shape constructors (coordinates in half cells, floats ok) ----
    def _img(s): return Image.new('L',(s.W*S,s.H*S),0)
    def _m(s, im): return np.array(im)>127
    def E(s, cx, cy, rx, ry, rot=0, n=72):
        pts=[(cx+rx*math.cos(a)*math.cos(rot)-ry*math.sin(a)*math.sin(rot), cy+rx*math.cos(a)*math.sin(rot)+ry*math.sin(a)*math.cos(rot)) for a in np.linspace(0,2*math.pi,n,endpoint=False)]
        return s.P(pts)
    def P(s, pts):
        k,(ox,oy)=s.k,s.o
        im=s._img(); ImageDraw.Draw(im).polygon([((ox+(x-ox)*k)*S,(oy+(y-oy)*k)*S) for x,y in pts], fill=255); return Sh(s._m(im))
    def R(s, x0,y0,x1,y1): return s.P([(x0,y0),(x1,y0),(x1,y1),(x0,y1)])
    def blob(s, pts, n=24):
        """closed Catmull-Rom curve through pts"""
        return s.P(cr(pts, n, closed=True))
    def line(s, pts, w, n=24, closed=False):
        """a stroke along a Catmull-Rom curve through pts; w a width or a list of widths at the points"""
        ws = w if isinstance(w,(list,tuple)) else [w]*len(pts)
        P_ = cr(pts, n, closed=closed); W_ = np.interp(np.linspace(0,len(pts)-1,len(P_)), range(len(pts)), ws)
        im=s._img(); d=ImageDraw.Draw(im)
        k,(ox,oy)=s.k,s.o
        for (x,y),ww in zip(P_,W_):
            x,y=ox+(x-ox)*k,oy+(y-oy)*k
            r=ww*k/2*S; d.ellipse([x*S-r,y*S-r,x*S+r,y*S+r],fill=255)
        return Sh(s._m(im))
    # ---- parts ----
    def add(s, sh, mat, ol=True, shade='round', lc=None, r=None, light=(-.55,-.8,.55), lift=0, layer='fg', no=False, th=None, dither=True, flat=None):
        """mat: a ramp list (4 colours) or one colour; ol: internal line where it lies over earlier parts;
        lc: line colour ('k' or a hex or 'dark' = the ramp's darkest); r: dome radius; lift: brighten (+) or darken (-);
        no: not outlined from outside; th: thresholds for the four shades"""
        if isinstance(mat,str): mat=[mat]*4
        s.parts.append(dict(sh=sh, mat=mat, ol=ol, shade=shade, lc=lc, r=r, light=light, lift=lift, layer=layer, no=no, th=th, dither=dither, flat=flat))
        return sh
    def stamp(s, x, y, rows, L, layer='fg'):
        if layer=='fg' and s.k!=1: x,y=s.o[0]+(x-s.o[0])*s.k, s.o[1]+(y-s.o[1])*s.k
        s.stamps.append((int(round(x)),int(round(y)),rows,L,layer))
    # ---- render ----
    def render(s, layers=('bg','fg'), outline=True):
        W,H=s.W,s.H; col=np.full((H,W),'',dtype=object); own=np.full((H,W),-1)
        for pi,p in enumerate(s.parts):
            if p['layer'] not in layers: continue
            big=p['sh'].m; m=big.reshape(H,S,W,S).mean(axis=(1,3))>=.5
            if not m.any(): continue
            mat=p['mat']
            if p['shade']=='flat': lv=np.full((H,W),1 if p['flat'] is None else p['flat'])
            else:
                dt=distance_transform_edt(big)/S
                d=dt[S//2::S, S//2::S]
                r=p['r'] or max(1.5, d[m].max()*.9)
                u=np.clip(d/r,0,1); h=np.sqrt(np.clip(1-(1-u)**2,0,1))*r
                h=gaussian_filter(h,.6)
                gy,gx=np.gradient(h); L=np.array(p['light']); L=L/np.linalg.norm(L)
                n=np.stack([-gx,-gy,np.ones_like(h)*.9]); n=n/np.linalg.norm(n,axis=0)
                I=(n[0]*L[0]+n[1]*L[1]+n[2]*L[2])+p['lift']
                if p['dither']:
                    by=BAY[np.arange(H)[:,None]%4, np.arange(W)[None,:]%4]; I=I+by*.09
                t0,t1,t2 = p['th'] or (.86,.6,.33)
                lv=np.where(I>t0,0,np.where(I>t1,1,np.where(I>t2,2,3)))
            for y,x in zip(*np.nonzero(m)):
                col[y,x]=mat[lv[y,x]]; own[y,x]=pi
        # internal lines: on the top part's edge where it meets an earlier part
        out=col.copy()
        for y in range(H):
            for x in range(W):
                pi=own[y,x]
                if pi<0 or not s.parts[pi]['ol']: continue
                for a,b in ((1,0),(-1,0),(0,1),(0,-1)):
                    X,Y=x+a,y+b
                    if 0<=X<W and 0<=Y<H and 0<=own[Y,X]<pi and not s.parts[own[Y,X]]['no']:
                        lc=s.parts[pi]['lc'] or 'k'
                        out[y,x]= K if lc=='k' else (s.parts[pi]['mat'][3] if lc=='dark' else lc); break
        for x0,y0,rows,L,ly in s.stamps:
            if ly not in layers: continue
            for j,r in enumerate(rows):
                for i,c in enumerate(r):
                    if c in L and 0<=x0+i<W and 0<=y0+j<H:
                        out[y0+j,x0+i]= K if L[c]=='k' else L[c]
                        if own[y0+j,x0+i]<0: own[y0+j,x0+i]=len(s.parts)
        for kid,flip,dx in s.kids:
            g=kid.render(layers,outline=False)
            if flip: g=g[:,::-1]
            if dx: g=np.roll(g,dx,axis=1)
            for y,x in zip(*np.nonzero(g!='')):
                out[y,x]=g[y,x]; own[y,x]=len(s.parts)
        if outline:
            fin=out.copy()
            for y in range(H):
                for x in range(W):
                    if out[y,x]: continue
                    for a,b in ((1,0),(-1,0),(0,1),(0,-1)):
                        X,Y=x+a,y+b
                        if 0<=X<W and 0<=Y<H and out[Y,X] and (own[Y,X]>=len(s.parts) or not s.parts[own[Y,X]]['no']):
                            fin[y,x]=K; break
            out=fin
        return out

def cr(pts, n=24, closed=False):
    P=[np.array(p,float) for p in pts]; out=[]
    if closed: P=[P[-1]]+P+[P[0],P[1]]
    else: P=[P[0]]+P+[P[-1]]
    for i in range(1,len(P)-2):
        p0,p1,p2,p3=P[i-1],P[i],P[i+1],P[i+2]
        for t in np.linspace(0,1,n,endpoint=False):
            t2,t3=t*t,t*t*t
            out.append(tuple(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t2+(-p0+3*p1-3*p2+p3)*t3)))
    if not closed: out.append(tuple(P[-2]))
    return out

def to_img(grid):
    H,W=grid.shape; im=Image.new('RGBA',(W,H),(0,0,0,0)); px=im.load()
    for y in range(H):
        for x in range(W):
            if grid[y,x]: px[x,y]=hx(grid[y,x])+(255,)
    return im

def ring(im):
    """pkRen2's extra outline ring (the game adds it round every sprite)"""
    a=np.array(im)[:,:,3]>0; H,W=a.shape; r=np.zeros_like(a)
    r[1:,:]|=a[:-1,:]; r[:-1,:]|=a[1:,:]; r[:,1:]|=a[:,:-1]; r[:,:-1]|=a[:,1:]
    r&=~a; out=im.copy(); px=out.load(); k=hx(K)+(255,)
    for y,x in zip(*np.nonzero(r)): px[int(x),int(y)]=k
    return out

def to_fxd(grid):
    """crop to the bounding box and turn into an FXD letter grid and palette; returns rows, pal, (x0,y0)"""
    H,W=grid.shape; ys,xs=np.nonzero(grid!='')
    y0,y1,x0,x1=ys.min(),ys.max(),xs.min(),xs.max()
    cols=[];
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):
            c=grid[y,x]
            if c and c not in cols: cols.append(c)
    chars='KabcdefghijmnopqrstuvwxyzABCDEFGHIJLMNOPQRSTUVWXYZ0123456789'
    pal={}; inv={}
    if K in cols: cols.remove(K); cols=[K]+cols
    for i,c in enumerate(cols): pal[chars[i]]=c; inv[c]=chars[i]
    rows=[''.join(inv[grid[y,x]] if grid[y,x] else '.' for x in range(x0,x1+1)) for y in range(y0,y1+1)]
    return rows,pal,(int(x0),int(y0))
