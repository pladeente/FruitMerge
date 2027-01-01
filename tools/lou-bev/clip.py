"""python3 clip.py lou|bev s|u <out.mp4> [folder for stills]: plays the packed file the way npc.js does, 12 ticks a second. The text boxes are the game's own pictures (scalper.js). The pickers are stand-ins: the game has its own Almanac"""
import sys,re,json,subprocess,math,os,random
import numpy as np
from PIL import Image,ImageDraw
from ui import font
import close as CC
from lines import LOU,BEV
ROOT=CC.ROOT;HERE=os.path.dirname(os.path.abspath(__file__))
class Pack:
    def __init__(s,f,js=None):
        t=js or open(f,encoding='utf8').read();g=lambda a,b:json.loads(re.search(a+r'(.*?)'+b,t,re.S).group(1))
        s.P=g(r'\{P:',r',\nR:');s.R=g(r'\nR:',r',\nF:');s.F=g(r'\nF:',r',\nA:');s.A=g(r'\nA:',r',\nS:');s.S=g(r'\nS:',r',\nL:');s.W=g(r'\nW:',r'\};');s.c={}
    def im(s,k):
        if k not in s.c:
            w,h,q=s.F[k];o=Image.new('RGBA',(w,h));p=o.load()
            for y,i in enumerate(q):
                x=0
                for n,c in re.findall(r'(\d*)(\D)',s.R[i]):
                    n=int(n or 1)
                    if c in s.P:
                        v=s.P[c];v=tuple(int(v[j:j+2],16) for j in(1,3,5))+(255,)
                        for z in range(n): p[x+z,y]=v
                    x+=n
            s.c[k]=o
        return s.c[k]
class Box(Pack):
    def __init__(s):
        t=open(ROOT+'scalper.js',encoding='utf8').read();d=json.loads(re.search(r'const SCB=(\{.*?\});\n',t,re.S).group(1));s.P,s.R,s.F=d['P'],d['R'],d['F'];s.c={}
def rgba(a):
    o=Image.new('RGBA',(a.w,a.h));p=o.load()
    for y in range(a.h):
        for x in range(a.w):
            if a.g[y,x]: c=a.g[y,x];p[x,y]=tuple(int(c[i:i+2],16) for i in(1,3,5))+(255,)
    return o
_ic={}
def icon(k):
    if k not in _ic: _ic[k]=rgba(CC.icon(k))
    return _ic[k]
INK='#2a1a3a'
class Clip:
    def __init__(s,who,u,out,keep=None):
        s.D=Pack(HERE+'/../../'+who+'-art.js');s.B=Box();s.who,s.u=who,u;s.n='su'[u];s.W=s.D.W[s.n];s.k=5 if not u else 4;s.sw,s.sh=s.W['screen'];s.fw,s.fh=s.sw+24,s.sh+24;s.px,s.py=(2,s.sh-114) if not u else (0,s.sh-114)
        W_,H_=s.sw*s.k,s.sh*s.k;s.size=(W_+W_%2,H_+H_%2);s.keep=keep;s.N=0;s.marks=[]
        s.ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','%dx%d'%s.size,'-r','24','-i','-','-c:v','libx264','-crf','16','-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE)
    def at(s,S,t):
        """the frame of a loop at tick t"""
        L=s.D.S[S];T=sum(q[1] for q in L);t=int(t)%T
        for k,n in L:
            if t<n: return k
            t-=n
    def len(s,S): return sum(q[1] for q in s.D.S[S])
    def cv(s,bg=(18,12,34)): return Image.new('RGBA',(s.fw,s.fh),bg+(255,))
    def put(s,c,im,x,y):
        """x, y in cells of the whole picture, the 12 spare ones counted"""
        c.alpha_composite(im,(0,0),(0,0)) if 0 else c.paste(im,(int(round(x)),int(round(y))),im)
    def patch(s,c,k):
        K=s.n+'_'+k
        if k and K in s.D.F: s.put(c,s.D.im(K),*s.D.A[K])
    def big(s,c,T=()):
        k=s.k;im=c.convert('RGB').crop((12,12,12+s.sw,12+s.sh)).resize((s.sw*k,s.sh*k),0);d=ImageDraw.Draw(im);d.fontmode='1'
        for x,y,z,col,t,*an in T: d.text((x*k,y*k),t,fill=col,font=font(int(round(z*k))),anchor=(an or ['la'])[0])
        return im
    def out(s,im,n=1,mark=None):
        if im.size!=s.size: q=Image.new('RGB',s.size);q.paste(im,(0,0));im=q
        b=im.tobytes()
        for _ in range(n): s.ff.stdin.write(b)
        if mark and s.keep: im.save('%s/%s-%s-%02d-%s.png'%(s.keep,s.who,s.n,len(s.marks),mark));s.marks.append(mark)
        s.N+=n
    def end(s): s.ff.stdin.close();s.ff.wait();print(s.who,s.n,'%.1f s'%(s.N/24))
    def wrap(s,t,w,z):
        f=font(int(round(z*s.k)));L=['']
        for q in t.split(' '):
            n=(L[-1]+' '+q).strip()
            if f.getlength(n)<=w*s.k: L[-1]=n
            else: L.append(q)
        return L
    # ---- the talk
    off=0
    def near(s,t=0,dy=0): c=s.cv();s.put(c,s.D.im('near_'+s.n),0,dy);s.kin(c,t,dy,s.off,1 if 0<s.off<110 else 0);return c
    def kin(s,c,t,dy=0,off=0,hop=0):
        if s.who!='bev': return
        for i,(x,y) in enumerate(s.W['kin']):
            m=s.D.im('dad' if i==0 else 'chick');m=m.transpose(Image.FLIP_LEFT_RIGHT) if s.off>0 else m      # they turn round to go
            s.put(c,m,x+12-3+off,y+12-3+dy-(hop if (int(t)+i)%2 else 0))
    def port(s,c,k,item=None,at=None): s.put(c,s.D.im(k),s.px+12,s.py+12);(s.put(c,icon(item),s.px+12+at[0],s.py+12+at[1]) if item else None)
    def say(s,line,a,b,hold=14,item=None,name=None,mark=None,at=None):
        """typed out at 38 letters a second over loop a, then loop b while it is read"""
        n=len(line);u=s.u;T0=n/38*12;z=6.7;tx=(138,26) if not u else (5,s.py-56);tt=(152,37,88) if not u else (14,s.py-46,110);nm=(151,21) if not u else (13,s.py-61);L=s.wrap(line,tt[2],z);f=0;total=int((T0+hold)*2)
        la=s.len(a)
        for f in range(total):
            t=f/2;ta=math.ceil(T0/la)*la if T0>la*.6 else T0;k=s.at(a,t) if t<T0 else s.at(b,t-T0);c=s.near(t);s.port(c,k,item,at);s.put(c,s.B.im('box_side' if not u else 'box_up'),tx[0]+12,tx[1]+12);s.put(c,s.B.im('plate'),nm[0]+12,nm[1]+12)
            sh=int(t/12*38);X=[(nm[0]+23,nm[1]+5.6,6.2,'#fff3df',name or {'lou':'Lou','bev':'Big Bev'}[s.who],'mm')]
            for i,l in enumerate(L):
                if sh<=0: break
                X.append((tt[0],tt[1]+i*8.4,z,INK,l[:sh]));sh-=len(l)+1
            im=s.big(c,X);s.out(im,1,mark if f==int(T0*2)+4 else None)
    def play(s,S,item=None,at=None,frm=0,to=None,mark=None,markat=0,leave=None):
        """a loop once, at: where the item is, a list for each picture or one place"""
        L=s.D.S[S];i=0
        for j,(k,n) in enumerate(L):
            for q in range(n):
                if frm<=i and (to is None or i<to):
                    if leave is not None: s.off=max(0,(i-leave)*4)
                    c=s.near(i);p=at(k,q) if at else None;s.port(c,k,item if p else None,p);s.out(s.big(c),2,mark if mark and i==markat else None)
                i+=1
    def rise(s,S,shake=()):
        i=0
        for k,n in s.D.S[S]:
            for q in range(n): d=2 if k in shake and q<2 else 0;c=s.near(i,d);s.port(c,k) if k!='none' else None;s.out(s.big(c),2);i+=1
    def zoom(s,k,back=0):
        K=s.k
        for f in range(13):
            q=min(1,(f+1)/13.2);e=1-q if back else q;t=e*e*(3-2*e);z=1+t;c=s.near(0);d=Image.new('RGBA',c.size,(18,12,34,int(255*t)));c.alpha_composite(d);im=s.big(c).convert('RGBA');X0,Y0=(s.px+68)*K,(s.py+66)*K;X1,Y1=[v*K for v in s.W['chin']];X,Y=X0+(X1-X0)*t,Y0+(Y1-Y0)*t
            m=s.D.im(k).resize((round(136*K*z),round(114*K*z)),0);im.paste(m,(round(X-68*K*z),round(Y-66*K*z)),m);y1=round(Y-66*K*z)+m.height
            if y1<im.height: r=m.crop((0,m.height-1,m.width,m.height)).resize((m.width,im.height-y1),0);im.paste(r,(round(X-68*K*z),y1),r)
            s.out(im.convert('RGB'),1)
    def card(s,t):
        """a few words between two scenes, in the clip only"""
        im=Image.new('RGB',s.size,'#120c22');d=ImageDraw.Draw(im);d.fontmode='1';L=s.wrap(t,s.sw-30,9)
        for i,l in enumerate(L): d.text((s.size[0]/2,s.size[1]/2+(i-(len(L)-1)/2)*11*s.k),l,fill='#f2d8a0',font=font(9*s.k),anchor='mm')
        s.out(im,30)
    def frame(s,c):
        d=ImageDraw.Draw(c)
        for i,col in enumerate(('#c8860f','#f2bd2c','#2a1422')): d.rectangle((12+i,12+i,11+s.sw-i,11+s.sh-i),outline=col)
    def btn(s,c,b,col,down=0):
        from ui import button,GREEN,CREAM,GREY
        import kit
        x,y,w,h=b;a=kit.Art(w+2,h+2);q={'g':GREEN,'c':CREAM,'x':GREY}[col];button(a,1,1,w,h,(q[0],q[0] if down else q[1],q[1] if down else q[2]));s.put(c,rgba(a),x+11,y+11)
    def pick(s,title,sub,Q,sel,T=52,mark=None):
        """a stand-in for the Almanac: Q = [icon, name, may be had]"""
        cols=7 if not s.u else 4;w0=30
        for t in range(T):
            c=s.cv((36,26,60));d=ImageDraw.Draw(c);cur=sel if t>26 else [0,2,4][min(2,t//9)] if t>=0 else 0
            ox=12+(s.sw-cols*w0)//2;oy=12+(34 if not s.u else 52);X=[(s.sw/2,12 if not s.u else 20,10,'#ffe27a',title,'mm'),(s.sw/2,23 if not s.u else 33,7,'#d8cce8',sub,'mm')]
            for i,(k,n,ok) in enumerate(Q):
                x,y=ox+i%cols*w0,oy+i//cols*30;on=i==cur;d.rectangle((x,y,x+27,y+27),fill='#fff3df' if ok else '#4a3e68',outline='#ffe27a' if on else '#2a1422',width=2 if on else 1);m=icon(k)
                if not ok: m=m.copy();a=m.split()[3].point(lambda v:v*80//255);g=m.convert('L').convert('RGBA');g.putalpha(a);m=g
                s.put(c,m,x+2,y+2)
            X.append((s.sw/2,s.sh-13 if not s.u else oy+30*math.ceil(len(Q)/cols)+2,9,'#ffffff',Q[cur][1],'mm'));s.out(s.big(c,X),2,mark if t==T-4 else None)
def text(s,x,y,w,t,z=7,col=INK,lh=8): return [(x,y+i*lh,z,col,l) for i,l in enumerate(s.wrap(t,w,z))]
# ---- Lou
def flush(s,plan,name='Pest',ic='pest',short=0):
    """plan: for each pull the angle the thing is at when the chain is pulled"""
    D,W=s.D,s.W;cx,cy,RX,RY=W['bowl'];cx+=12;cy+=12;ZN=D.W['zone'];good=0;st={'ph':0.}
    nm=['Nothing yet.','1: pick a Common.','2: up to Uncommon.','3: up to Rare, or Cursed.']
    def draw(t,ang,r=.72,sink=0,zn=None,zk='',face='',pull=0,word=None,it=1,hole=None,spout=None,eye='',lift=0,down=0,mark=None):
        c=s.cv();s.put(c,D.im('close_'+s.n),0,0);s.patch(c,face)
        if eye: s.patch(c,'eye_'+eye)
        s.patch(c,D.S['close_pal'][0][0] if 0 else s.at('close_pal',t));s.patch(c,s.at('swirl',st['ph']))
        if zn is not None: s.patch(c,'zone%d%s'%(zn,zk))
        if hole: m=D.im(hole);s.put(c,m,cx-32,cy+4-13)
        if spout: s.put(c,D.im(spout),cx-20,cy+4-46)
        if it:
            a=math.radians(ang);x,y=cx+math.cos(a)*RX*r,cy+3+math.sin(a)*RY*r-lift;m=icon(ic);h=24-sink
            q=W['rim'];pin=lambda:zn is not None and s.put(c,D.im('pin'),round(q[0]+12+math.cos(a)*q[2]-4),round(q[1]+12+math.sin(a)*q[3]-4))
            if math.sin(a)<-.86: pin()        # at the back of the bowl it goes behind the thing
            if h>0: m=m.crop((0,0,24,h));s.put(c,m,round(x-12),round(y-17+sink))
            if not lift and h>0: s.put(c,D.im(s.at('foam',t)),round(x-15),round(y))
        s.patch(c,'hands')        # over the water and the thing, under the bead
        if it and math.sin(a)>=-.86: pin()
        if pull: s.patch(c,'pull%d'%pull)
        for i in range(good): s.put(c,D.im('roll'),W['rolls'][i][0]+11,W['rolls'][i][1]+12)
        s.btn(c,W['btn'][0],'g',down);s.btn(c,W['btn'][1],'c');s.frame(c);b=W['box'];z=6.9;x,y=b[0]+4,b[1]+2.6;X=[]
        if word: X+=[(x,y,7.4,'#6b3fb0','Lou')]+text(s,x,y+8.4,b[2]-7,word,z,INK,7.6)
        else: X+=[(x,y,7.4,'#6b3fb0','Curse: '+name)]+text(s,x,y+8.4,b[2]-7,'Pull on the gold.',z,INK,7.6)+[(x,y+(18 if not s.u else 17),6.5,'#8a5a10',nm[good])]
        for q,(w_,o) in zip(W['btn'],(('Pull',1),('Leave',0))): X.append((q[0]+q[2]/2,q[1]+q[3]/2+(1 if o and down else 0),8.4 if o else 6.8,'#102a14' if o else '#3a2432',w_,'mm'))
        s.out(s.big(c,X),2,mark)
    t=0;ang=150.
    for i,stop in enumerate(plan):
        sp=[9,12,15][i];turns=360 if i==0 and not short else 0;target=stop+360*math.ceil((ang+60+turns-stop)/360)
        sinks=good*6
        while ang<target:
            draw(t,ang,zn=i,sink=sinks,eye='blink' if s.u and t%50<2 else '',mark='round' if i==0 and abs(ang-target+60)<5 else None);ang+=sp;t+=1;st['ph']+=1+i*.5
        ok=ZN[i][0]<=((stop+180)%360-180)<=ZN[i][1];a0=ang
        if ok: good+=1
        L='close_good' if ok else 'close_bad';w=(LOU['good%d'%good] if ok else LOU['miss'])[0][0]
        for q in range(34):
            p=[1,2,2,2,2,1,1][q] if q<7 else 0;k='h' if ok else 'm';draw(t,a0,zn=i,zk=k if q<16 else '',sink=sinks+(min(6,q) if ok else 0),face='' if q<3 else s.at(L,min(q-3,s.len(L)-1)),pull=p,word=w if q>3 else None,eye=('wide' if q<8 and s.u and not ok else ''),down=q<4,mark=('good' if ok else 'miss') if q==9 else None);t+=1;st['ph']+=2.4 if q<16 else 1
        ang=a0
    if good:
        for q in range(14): draw(t,ang,r=.72*(1-q/14),sink=good*6,face='grin');ang+=24;t+=1;st['ph']+=3
        for q in range(17):
            h=s.at('gulp',q);draw(t,0,r=0,sink=min(24,good*6+q*3),hole=h,it=q<5,face='talk' if q<9 else 'grin',mark='gone' if q==6 else None);t+=1;st['ph']+=3
        for q in range(8): draw(t,0,it=0,face='grin');t+=1;st['ph']+=1
    else:
        for q in range(8): draw(t,ang,r=.72*(1-q/8),face='oh');ang+=24;t+=1;st['ph']+=3
        for q in range(11): draw(t,0,r=0,spout=s.at('spout',q),lift=[14,14,32,34,32,30,26,18,12,8,4][q]+6,face='frown',word=LOU['none'][0][0],eye='wide' if s.u else '',mark='none' if q==4 else None);t+=1;st['ph']+=1
        for q in range(22): draw(t,90,r=.5,face='frown',word=LOU['none'][0][0]);t+=1;st['ph']+=.5
    return good
def lou(s):
    D=s.D;bx='bare_'+s.n;hx,hy=(0,0) if not s.u else (-109,-7)
    def place(shut,dx=0,dy=0,glow=0):
        c=s.cv();s.put(c,D.im(bx),0,0)
        if glow: s.put(c,D.im('glow'),D.A['glow'][0]+hx,D.A['glow'][1]+hy)
        k='hut_shut' if shut else 'hut';s.put(c,D.im(k),D.A[k][0]+hx+dx,D.A[k][1]+hy+dy);return c
    for t in range(14): s.out(s.big(place(1)),2,'far' if t==6 else None)
    for t in range(18): s.out(s.big(place(1,[1,0,-1,0][t%4],-(t%6==0)-(t%6==1))),2)
    for t in range(4): s.out(s.big(place(1)),2)
    for t in range(6): s.out(s.big(place(0,0,0,1)),2,'door' if t==4 else None)
    s.rise('rise')
    s.say(LOU['hello'][0][0],'talk','idle',16,mark='hello');s.say(LOU['hello'][0][1],'tip','idle',12,mark='tip');s.play('gag',mark='fly',markat=17);s.play('opencoat');s.play('openidle',to=14);s.zoom('open')
    flush(s,[88,-30,90]);s.zoom('open',1);s.play('shutcoat');s.say(LOU['pick'][0][0],'talk','idle',16)
    Q=[('lucky','Lucky Clover',1),('honey','Honey Pot',1),('shoe','Horseshoe',1),('juggle','Juggler',1),('metro','Metronome',1),('crumbs','Crumbs',1),('spark','Spark Plug',1),('abacus','Abacus',0),('oak','Old Oak',0),('snow','Snowball',0),('tarot','Tarot Deck',0),('ribbon','Blue Ribbon',0)]
    s.pick('Almanac','2 good pulls: a Common or an Uncommon',Q,2,mark='almanac')
    sp=D.W['spit'];s.play('hand',item='shoe',at=lambda k,q:sp if k=='spit' else None,mark='hand',markat=36);s.say(LOU['hand'][0][0],'handidle','handidle',18,item='shoe',at=sp,mark='handsay');
    for t in range(8):
        c=s.near();s.port(c,'spit');s.put(c,icon('shoe'),s.px+12+sp[0]+(t*t*.6 if not s.u else 0),s.py+12+sp[1]+[0,-3,-5,-4,2,12,26,44][t]);s.out(s.big(c),2)
    s.play('handend');s.say(LOU['bye'][0][0],'talk','idle',12);s.play('bye',mark='yank',markat=37)
    s.card('If you have no free slot');s.say(LOU['full'][0][0],'talk','idle',18,mark='full');s.play('note');s.say(LOU['note'][0][0],'notetalk','noteidle',20,mark='note')
    s.card('Later, from your bag');
    for t in range(6): s.out(s.big(s.near()),2)
    s.rise('rise');s.play('note',frm=5);s.say(LOU['back'][0][0],'notetalk','noteidle',24,mark='back');s.play('sale',mark='sale')
    s.card('If all three pulls miss');flush(s,[10,170,-60],short=1);s.zoom('no3',1);s.play('nosale',mark='nosale',markat=24);s.end()
# ---- Bev
def bev(s):
    D,W=s.D,s.W;P=D.W['pocket'][s.u]
    far=lambda t,dy=0,off=0,hop=0:(lambda c:(s.put(c,D.im('near_'+s.n),0,dy),s.kin(c,t,dy,off,hop),c)[2])(s.cv())
    for t in range(8): s.out(s.big(far(t,0,140)),2)
    for t in range(20): s.out(s.big(far(t,0,max(0,70-t*4),1 if t<18 else 0)),2,'kin' if t==19 else None)
    for t in range(6): s.out(s.big(far(t)),2)
    for j in range(3):
        for t in range(9): s.out(s.big(far(t,[3,-2,2,-1][t]*(1 if j else .7) if t<4 else 0,0,2 if t<5 else 0)),2)
    s.rise('rise',('thump2',));s.say(BEV['hello'][0][0],'talk','idle',14,mark='hello');s.say(BEV['hello'][0][1],'tip','idle',12,mark='tip');s.play('gag',mark='gag',markat=13)
    s.pick('Your Orchard','Big Bev eats it for good',ORCH,2,46,mark='orchard')
    TS=D.W['toss'];pos={'eat1':0,'eat2':1,'eat3':2,'eat4':3}
    s.play('eat',item='gourd',at=lambda k,q:TS[pos[k]] if k in pos and not(k=='eat4' and q>0) else None,mark='toss',markat=13);s.say(BEV['seeds'][0][0],'talk','idle',14,mark='seeds');s.play('opencoat');s.play('openidle',to=12);s.zoom('open')
    LV=[1,2,0,1,0,0,0,0,0,0];add=[0]*10;N=6;st={'t':0}
    def draw(left,press=None,face='',word=None,fly=(),grow=None,plant=0,eye='',hide=0,mark=None,tap=0):
        t=st['t'];st['t']+=1;c=s.cv();s.put(c,D.im('close_'+s.n),0,0);s.patch(c,face)
        if eye or s.u and not face and t%47<2: s.patch(c,'eye_'+(eye or 'blink'))
        s.patch(c,s.at('close_pal',t));
        if tap: s.patch(c,s.at('close_tap',t))
        sx,sy=W['seeds']
        for i in range(left): s.put(c,D.im('seed'),sx+12+i*9,sy+12)
        for x,y in fly: s.put(c,D.im('seed'),x+12,y+12)
        X=[];im_f=[]
        for i,(x,y) in enumerate(W['pockets']):
            x0,y0=x+12,y+12;im_f.append((i+1,x0+P['fruit'][0],y0+P['fruit'][1]));g=add[i];lit=g and (grow is None or grow>=i)
            if grow is None:
                for k,q,on in(('minus',P['minus'],g>0),('plus',P['plus'],left>0 and not hide)): s.put(c,D.im(k+('d' if press==(i,k) else '' if on else 'g')),x0+q[0]-1,y0+q[1]-1)
                if g: X.append((x+P['add'][0],y+P['add'][1],7.6,'#c6ee84','+%d'%g,'mm'))
            elif g:
                for j in range(g): s.put(c,D.im(s.at('grow',min(s.len('grow')-1,max(0,grow-i*2-j*2)))),x0+(8 if not s.u else 24)+j*10,y0+P['h']-15)
            X.append((x+P['lv'][0],y+P['lv'][1],7.6,'#c6ee84' if g else '#fff3df','Lv %d'%(LV[i]+g),'mm'))
        b=W['box'];l=W['left'];bt=W['btn'][0];s.btn(c,bt,'g' if left==0 and grow is None and not hide else 'x',plant);s.frame(c);X.append((bt[0]+bt[2]/2,bt[1]+bt[3]/2,7.6,'#102a14' if left==0 and grow is None and not hide else '#f4f0f8','Plant them','mm'))
        if not s.u: X+=[(l[0]+l[2]/2,l[1]+l[3]/2,8.4,INK,('%d level%s left'%(left,'' if left==1 else 's')) if grow is None else 'All planted','mm')];X+=[(b[0]+4,b[1]+3,6.8,INK,word)] if word else [(b[0]+4,b[1]+3,6.8,'#b06a00','Gourd Vine'),(b[0]+4+font(int(round(6.8*s.k))).getlength('Gourd Vine ')/s.k,b[1]+3,6.8,INK,'was Rare. She left you 6 seed levels.')]
        else:
            if word: X+=text(s,b[0]+4,b[1]+4,b[2]-8,word,7)
            else: X+=[(b[0]+4,b[1]+4,7,'#b06a00','Gourd Vine'),(b[0]+4+font(int(round(7*s.k))).getlength('Gourd Vine ')/s.k,b[1]+4,7,INK,'was Rare.')]
            X.append((b[0]+4,b[1]+14,7.4,'#6b3fb0',('%d level%s left'%(left,'' if left==1 else 's')) if grow is None else 'All planted'))
        im=s.big(c,X)
        for f,x,y in im_f: CC.fruit(im,f,x,y,13,s.k)
        if press:
            i,k=press;q=P[k];x,y=(W['pockets'][i][0]+q[0]+7)*s.k,(W['pockets'][i][1]+q[1]+6)*s.k;ImageDraw.Draw(im).ellipse((x-9*s.k,y-9*s.k,x+9*s.k,y+9*s.k),outline='#ffffff',width=s.k)
        s.out(im,2,mark)
    sx,sy=W['seeds'];bx,by=(86,20) if not s.u else (86,66)
    for i in range(6): draw(0,hide=1)
    for n in range(6):
        for q in range(5): u=q/5;draw(n,face=s.at('close_spit',q if q<2 else 1),fly=[(bx+(sx+n*9-bx)*u,by+(sy-by)*u-math.sin(math.pi*u)*12)],hide=1,mark='spit' if n==3 and q==2 else None)
    left=6
    for i in range(14): draw(left,tap=i<12)
    for i,k in((1,'plus'),(1,'plus'),(9,'plus'),(9,'plus'),(9,'plus'),(9,'minus'),(3,'plus'),(3,'plus')):
        d=1 if k=='plus' else -1
        for q in range(3): draw(left,press=(i,k),face='oh' if k=='minus' and q else '')
        add[i]+=d;left-=d
        for q in range(6 if i!=3 else 5): draw(left,face='talk' if k=='minus' and q<3 else '',mark='plus' if (left,i,q)==(2,9,3) and k=='minus' else None)
    for i in range(12): draw(0,mark='ready' if i==8 else None)
    for i in range(3): draw(0,plant=1)
    for i in range(44): draw(0,grow=i,face=s.at('close_good',min(i,20)) if i<40 else '',eye='',word=BEV['plant'][0][0] if i>12 else None,mark='grow' if i==24 else None)
    s.zoom('open',1);s.play('shutcoat');s.play('sale',mark='sale');s.say(BEV['bye'][0][0],'talk','idle',12);s.play('bye',mark='chick',markat=46,leave=16);s.off=0
    s.card('If you say no');s.say(BEV['no'][0][0],'nosale','idle',16,mark='no');s.end()
ORCH=[('wsock','Wind Sock',1),('srain','Seed Rain',1),('gourd','Gourd Vine',1),('mtap','Maple Tap',1),('term','Termite Mound',1)]
if __name__=='__main__':
    who,o,out=sys.argv[1:4];s=Clip(who,int(o=='u'),out,sys.argv[4] if len(sys.argv)>4 else None);(lou if who=='lou' else bev)(s)
