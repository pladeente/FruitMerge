from body import *
def capat(a,rot,x,y):
    """the cap off his head: its middle at x,y"""
    import math
    c,q=math.cos(math.radians(rot)),math.sin(math.radians(rot))
    a.tf=lambda X,Y:(x+(X-71)*c-(Y-19)*q,y+(X-71)*q+(Y-19)*c);flatcap(a);a.tf=None
def nest(a,h,x,y): a.stamp(x,y,SH[h],HP)
def bye1(e='sly'):
    a=shut(far=None);head(a,'sneer',e);far_cap(a);return a
def bye2(h='front'):
    """the cap swings off and there she is"""
    a=shut(far=None,rd=6);nest(a,h,60,5);head(a,'shut','sly',cap=0,dy=8,plume=0);capat(a,50,105,27);far_cap(a,8,17);a.tf=lambda x,y:(x,y+8);feather(a);a.tf=None;return a
def bye3(h='left',e='down',m='shut',hy=0):
    """cap to his chest, the hen on his head"""
    a=Art(136,114);tail(a);coat(a,rd=4);near_pocket(a);capat(a,8,72,91);far_lapel(a);nest(a,h,61,3+hy);head(a,m,e,cap=0,dy=6);return a
if __name__=='__main__':
    F=[bye1(),bye2(),bye3(),bye3('front','happy','grin'),bye3('cluck','right','ooh'),bye1('wink')]
    S=Image.new('RGB',(3*560,2*470),'#5a4a60')
    for i,a in enumerate(F): S.paste(img(a,4),((i%3)*560,(i//3)*470))
    S.save('b3.png')
