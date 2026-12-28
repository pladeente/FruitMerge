"""The full jar on three boss backgrounds. The boss, his place and his hands are the game's own scene, rendered round our jar (lay.js), at 3 CSS px a cell upright and 2 sideways. The rest is 2 CSS px a cell"""
from s2 import *
import sys
OUT='/root/r/out/'
def L(n):return Image.open(OUT+n+'.png').convert('RGBA')
SET={
'melon':dict(k='m',t='#fff2d8',glass=('#8a7ac0','#b8a8e0','#e4d8f8'),ol='#1a1036',
  up=[10,8,'crwn',9,6,'phoenix',7,'kintsugi',5,'dice',4,'lucky',6,3,'jar_moon',5,4,2,'piggy',3,1,2,0,1,0],si=[10,'crwn',5,'phoenix',4,3,'kintsugi',3,4,2,'dice',2,1,'lucky',1,0,0]),
'kraken':dict(k='k',t='#fff2d8',glass=('#3a8a9a','#6ac4cc','#c8f8f0'),ol='#06222c',
  up=[10,8,'anchor',9,6,'honey',7,'geode',5,'fry',4,'cbomb',6,3,'snow',5,4,2,'spare',3,1,2,0,1,0],si=[10,'anchor',5,'honey',4,3,'geode',3,4,2,'fry',2,1,'cbomb',1,0,0]),
'spawn':dict(k='s',t='#fff2d8',glass=('#8a8a4a','#bcc46a','#f0f4b8'),ol='#1a1420',
  up=[10,8,'hot',9,6,'hive',7,'mutag',5,'bee',4,'tarot',6,3,'popper',5,4,2,'ftrap',3,1,2,0,1,0],si=[10,'hot',5,'hive',4,3,'mutag',3,4,2,'bee',2,1,'tarot',1,0,0])}
def sea(W,H,side):
    """the Kraken's own water, and a sea bed where the wide picture has none"""
    p=Pix(W//2,H//2);Y=p.Y;X=p.X;C=['#125468','#0e4a5a','#0b3c4c','#082e3c','#06222e','#041a24','#03121a'];t=np.clip(Y/(H/2),0,.999)*7;i=t.astype(int);ck=(np.floor(X)+np.floor(Y))%2>0;i=np.where((t-i>.86)&ck,np.minimum(6,i+1),i);p.c[:]=np.array(C,object)[i]
    return pil(p)
def bed(W,H):
    p=Pix(W//2,H//2);S=['#2a2430','#4a3a3c','#7a5e4c','#a8845c','#d0b078'];b=H//2-26
    f=lambda x,y:b+4*np.sin(x*.035)+2*np.sin(x*.11+1)-y;
    for x,h,w in((16,44,13),(-4,70,14),(64,22,10),(206,30,12),(226,18,9)):p.part(curve((x-w,b+20),(x-w*.8,b-h*.5),(x-w*.2,b-h),(x+w*.6,b-h*.6),(x+w,b+20)),lin(['#071a20','#0c2a32','#144048','#1e5a60'],x-w,b-h,x+w,b,[.4,.7,.92]),'#041016')
    p.part(f,lin(S,0,b-4,0,b+30,[.2,.45,.7,.93]),'#1a1420')
    return pil(p)
CACHE={}
def scene4(b,side):
    q=SET[b];W,H=(844,412) if side else (412,844);w2,h2=W//2,H//2
    D=Image.new('RGBA',(W,H),'#000')
    n=q['k']+('s' if side else 'u')
    if b=='kraken':
        D.alpha_composite(sea(W,H,side).resize((W,H),0))
        if side:
            D.alpha_composite(L('ks_bg'));D.alpha_composite(bed(W,H).resize((W,H),0));D.alpha_composite(L('ks_body'));fr_=L('ks_front')
        else:D.alpha_composite(L('ku_back'));fr_=L('ku_front')
    else:D.alpha_composite(L(n+'_back'));fr_=L(n+'_front')
    JX0,JX1,JY,JB=(258,400,101,186) if side else (26,180,219,377)
    cx=(JX0+JX1)/2;A=Image.new('RGBA',(w2,h2))
    # the crate it stands on
    st=Pix(w2,h2);bw=JX1-JX0+4;bx0=int(cx-bw/2);WD=['#3a2430','#5c3a3c','#7e523e','#a4764a','#cc9c64'];ye=h2-(2 if side else 5)
    st.part(box(bx0,JB-3,bx0+bw,JB+6,1),lin(WD[1:],bx0,JB-4,bx0+bw*.6,JB+10,[.3,.6,.85]),q['ol']);y=JB+6
    while y<ye-3:st.part(box(bx0+3,y,bx0+bw-3,min(ye,y+11),1),lin(WD[1:],bx0,y,bx0+bw*.7,y+12,[.4,.7,.93]),q['ol']);y+=11
    for x in(bx0+3,bx0+bw-13):st.part(box(x,JB+6,x+10,ye,1),lin(WD[1:],x,0,x+10,ye,[.3,.6,.9]),q['ol'])
    A.alpha_composite(pil(st))
    # glass
    g=Pix(w2,h2);bd=U(box(JX0,JY+12,JX1,JB,14),box(JX0+13,JY+2,JX1-13,JY+30,3));g.part(bd,lin(list(q['glass']),JX0,JY,JX1,JB,[.4,.8]),q['ol']);im=np.array(pil(g));m=im[...,3]>0;o_=(im[...,:3]==hx(q['ol'])).all(-1)&m;im[...,3]=np.where(m,110,0);im[o_,3]=255;A.alpha_composite(Image.fromarray(im))
    LS=q['si' if side else 'up'];AR=[12,16,20,24,28,34,38,44,46,52,60];items=[((AR[l]/2-.4) if type(l) is int else 12.4,l) for l in LS]
    P=settle(JX0+4,JX1-4,JB-4,items,seed={'melon':3,'kraken':8,'spawn':12}[b],n=1100);P=[z for z in P if z[1]-z[4]>JY+(9 if b!='spawn' else 6)];print(b,side,len(P),'top',round(min(p[1]-p[4] for p in P)),'mouth',JY)
    for p in P:f=fruit(p[5]) if type(p[5]) is int else ic(p[5]);put(A,f,round(p[0]-f.width/2),round(p[1]-f.height/2))
    f=Pix(w2,h2);GL=list(q['glass']);f.part(box(JX0+9,JY-1,JX1-9,JY+7,3),lin(GL,JX0,JY,JX1,JY+10,[.35,.8]),q['ol']);f.part(box(JX0+15,JY+10,JX1-15,JY+12,1),lin(GL,JX0,JY,JX1,JY+10,[.35,.8]),q['ol']);A.alpha_composite(pil(f))
    h=np.zeros((h2,w2,4),np.uint8);h[JY+32:JB-(46 if not side else 24),JX0+6:JX0+10]=(255,255,255,130);h[JB-(42 if not side else 20):JB-(34 if not side else 14),JX0+6:JX0+10]=(255,255,255,130);h[JY+36:JB-(70 if not side else 30),JX0+12:JX0+14]=(255,255,255,80);h[JY+40:JB-20,JX1-7:JX1-5]=(255,255,255,90);A.alpha_composite(Image.fromarray(h))
    D.alpha_composite(A.resize((W,H),0));D.alpha_composite(fr_)
    T=Image.new('RGBA',(w2,h2));t=text('by Dante Ghetsis',q['t'],'#120a1f',20,1)
    if side:
        for s,x,y,i0 in(('OVER',18,16,0),('RIPE',64,78,4)):put(T,word_im(s,56,KIND[i0:i0+4],i0,ol='#1a1030'),x-5,y-14)
        put(T,t,56,150);put(T,bar(188),26,170)
    else:
        HT=33;wd=int(width('OVERRIPE',HT));put(T,word_im('OVERRIPE',HT,KIND,ol='#1a1030'),(w2-wd)//2-5,22-12);put(T,t,(w2-t.width)//2,61);put(T,bar(142),int(cx-71),JB+16)
    D.alpha_composite(T.resize((W,H),0));return D
if __name__=='__main__':
    b=sys.argv[1]
    for s in(0,1):scene4(b,s).save(f'g_{b}_{"us"[s]}.png')
