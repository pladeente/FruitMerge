from bye import *
def push():
    """he pushes her back down, paw flat on her comb"""
    a=Art(136,114);tail(a);coat(a,'front',10);near_pocket(a);a.tf=lambda x,y:(x-3*max(0,min(1,(104-x)/12)),y-15*max(0,min(1,(104-x)/12)));far_lapel(a);a.tf=None;head(a,'shut','left',dy=-1);return a
def S(m,e,far='lapel',hd={},**k): a=shut(far=far,**k);head(a,m,e,**hd);return a
def U(m,e,h='left',hd={},**k): a=opened(1,h,**k);head(a,m,e,**hd);return a
def P(t,m,e,**k): a=opened(t);head(a,m,e,**k);return a
def sale1(): a=S('sneer','right','up',hand='flick');coin(a,117,46,0);return a
def sale2(k,y): a=S('o','bright','up',hd=dict(rot=-3),hand='open');coin(a,119,y,k);return a
FR={
'rest':lambda:S('sneer','sly'),'rest2':lambda:S('sneer','sly',br=1,sw=2,hd=dict(dy=-1)),'blink':lambda:S('sneer','blink'),'lookl':lambda:S('sneer','left'),'lookr':lambda:S('sneer','right'),
'say1':lambda:S('a','bright',hd=dict(rot=2)),'say2':lambda:S('o','sly'),'say3':lambda:S('shut','sly'),
'tip1':lambda:S('a','bright','up',hd=dict(rot=3)),'tip2':lambda:S('o','sly','up'),'tip3':lambda:S('shut','sly','up'),
'laugh1':lambda:S('grin','happy'),'laugh2':lambda:S('wide','happy',br=1,sw=3,rd=6,hd=dict(rot=-7,dy=2)),'laugh3':lambda:S('wide','happy',rd=6,hd=dict(rot=-4,dy=2)),
'pop1':lambda:S('sneer','sly',hen='front',hy=8),'pop2':lambda:S('sneer','sly',hen='left',hy=1),'pop3':lambda:S('sneer','right',hen='front'),'pop4':lambda:S('ooh','down',hen='front',hd=dict(rot=3)),'pop5':push,
'open1':lambda:S('shut','left',near='lapel'),'open2':lambda:P(.2,'shut','right'),'open3':lambda:P(.45,'sneer','sly'),'open4':lambda:P(.75,'sneer','sly'),'open5':lambda:U('grin','bright',hy=9,up=2,hd=dict(dy=-1)),'open6':lambda:U('grin','bright','shock'),
'open':lambda:U('grin','bright'),'openb':lambda:U('grin','blink','front'),'hen1':lambda:U('grin','bright','blink'),'hen2':lambda:U('grin','bright','front'),'hen3':lambda:U('grin','bright','right'),'hen4':lambda:U('grin','bright','cluck'),'hen5':lambda:U('shut','right','cluck'),
'show1':lambda:U('a','bright','front',hd=dict(rot=2)),'show2':lambda:U('o','sly','left'),'show3':lambda:U('shut','sly','left'),
'sale1':sale1,'sale2':lambda:sale2(2,14),'sale3':lambda:sale2(1,30),'sale4':lambda:S('grin','happy','up',hand='fist'),
'no1':lambda:S('ooh','wide',hd=dict(fa=25,dy=-1)),'no2':lambda:S('grit','glare',near='lapel',hd=dict(ears='back')),'no3':lambda:S('frown','blink','crossed',near=None,hd=dict(rot=-6,ears='back',dy=1)),'no4':lambda:S('frown','peek','crossed',near=None,hd=dict(rot=-6,dy=2)),
'out1':lambda:U('shut','sly','left',loot=0),'out2':lambda:U('ooh','down','cluck',loot=0,hd=dict(rot=4,dy=1)),'out3':lambda:U('grin','happy','front',loot=0,up=2,hd=dict(rot=-4,dy=1)),
'bye1':bye1,'bye2':bye2,'bye3':lambda:bye3('front','down','shut'),'bye4':lambda:bye3('front','happy','grin'),'bye5':lambda:bye3('blink','sly','a'),'bye6':lambda:bye3('cluck','right','ooh'),'bye7':lambda:bye1('wink'),
}
if __name__=='__main__':
    import pickle,sys
    A={k:f() for k,f in FR.items()};pickle.dump({k:a.g for k,a in A.items()},open('fr.pkl','wb'))
    N=list(A)
    for p in range(0,len(N),12):
        S_=Image.new('RGB',(4*420,3*350),'#5a4a60')
        for i,k in enumerate(N[p:p+12]): S_.paste(img(A[k],3),((i%4)*420,(i//3 if 0 else i//4)*350))
        S_.save(f'fr{p//12}.png')
    OL={L,D[0],B[0],K[0],V[0],W[0],G[0]}
    for k,a in A.items():
        g=a.g;f=g!=None;bad=[];lone=[]
        for y in range(114):
            for x in range(136):
                if not f[y,x]: continue
                if g[y,x] not in OL and any(0<=x+i<136 and 0<=y+j<114 and not f[y+j,x+i] for i,j in((1,0),(-1,0),(0,1),(0,-1))): bad.append((x,y,g[y,x]))
                if 0<x<135 and 0<y<113 and not any(f[y+j,x+i] for i in(-1,0,1) for j in(-1,0,1) if i or j): lone.append((x,y))
        e=[(x,y) for y in range(114) for x in(0,135) if f[y,x]]+[(x,0) for x in range(136) if f[0,x]]
        print(k,'open',len(bad),bad[:5],'edge',len(e),e[:4],'stray',lone[:5])
