"""Cocky, the red-tailed black cockatoo, drawn at the size of the map's characters: three quarter view, looking left. 64 wide, 76 high, feet at y 62"""
from pk import *
O='#170d1e'
B=['#14101e','#231f30','#343248','#4c4f6c','#7a84a8']   # feathers
K=['#4a4654','#74727f','#a3a2ac','#cfd0d6','#f2f2f4']   # bill
R=['#6e1026','#b01c30','#ee3b38','#ff7a4a']
def cocky(talk=0):
    p=Pix(66,82);p.Y=p.Y-4;p.X=p.X-1;px=p.px;p.px=lambda c,*P:px(c,*[(x+1,y+4) for x,y in P])
    # tail, behind: black, red panels, black tip
    T=curve((38,48),(47,46),(56,62),(60,73),(52,76),(44,70),(38,58));p.part(T,lin(B[:4],40,50,58,66,[.3,.6,.85]),O)
    for a,b,c,d,w in((43,57,48,70.5,2.6),(48.5,55,55,70.5,2.7)):p.paint(I(seg(a,b,c,d,w),T),lin(R,a-3,b,c+3,d,[.12,.42,.8]),ol=O)
    for a,b,c,d in((46.6,55,51.4,72),(51.4,56,57,72)):p.paint(seg(a,b,c,d,.45),B[0],ol=O)
    # crest: long feathers swept up and back, back ones first
    for a,b,c,d,w in((34,14,53,11,3.4),(32,12,50,4,3.6),(28,11,42,-1+2,3.7),(23,12,32,1.5,3.5)):
        f=curve((a-w,b+3),(a+(c-a)*.35-1,b+(d-b)*.6-w*.7),(c,d,),(a+(c-a)*.6+1,b+(d-b)*.35+w*.8),(a+w,b+5));p.part(f,lin(B[1:],a,b-6,c+3,b+6,[.3,.55,.8]),O)
    # body
    D_=curve((22,30),(36,26),(46,34),(49,48),(43,60),(30,64),(19,58),(15,44));p.part(D_,lit(B[:4],12,k=1.5),O)
    # breast feathers: rows of short scallops
    for y,xs in((42,(20,25.5,31)),(47.5,(18.5,24,29.5)),(53,(21,26.5,32))):
        for x in xs:p.paint(D(ell(x,y,3,2.8),ell(x,y-1.3,3,2.8)),B[1]);p.paint(D(ell(x-.3,y+1.2,2.6,2.4),ell(x-.1,y,2.8,2.6)),B[3],on=[B[2]])
    # head
    H=ell(25,22,14.5,13.5);p.part(H,lit(B,11,k=1.6),O)
    p.paint(curve((12,30),(20,34),(32,33),(37,27),(39,33),(30,38),(16,36)),B[1])
    # cheek feathers
    for x,y in((27,29),(31,27),(34,23)):p.paint(D(ell(x,y,3,2.6),ell(x+.8,y-1.4,3,2.6)),B[3])
    # bill: big and hooked, lower half under it
    if talk:
        p.part(curve((9,31),(15,30),(18,34),(14,39),(9,37)),K[1],O);p.part(curve((9,29),(17,28),(17,33),(12,36),(8,33)),'#5a1424',O);p.paint(ell(12.5,33,2.6,1.6),'#e8606a',ol=O)
    else:p.part(curve((9,30),(16,30),(17,35),(12,38),(8,35)),lin(K[:3],8,30,16,37,[.4,.75]),O)
    U_=curve((17,14),(20,19),(19,27),(13,30),(8.5,33.5),(5.5,36,1)[:2],(4.5,29),(5,21),(10,15));p.part(U_,lin(K,4,14,18,32,[.22,.45,.68,.86]),O)
    p.paint(seg(8,19,6.6,26,.9),'#ffffff',ol=O);p.paint(ell(14.6,18.6,1.2,.9),K[0],ol=O)
    # eye: bare ring, dark iris, heavy lid, one glint
    p.paint(ell(23.5,20,4.7,4.5),'#6d6f8c');p.paint(ell(23.5,20.3,3.6,3.5),O);p.paint(ell(23.3,20.6,2.7,2.6),'#5a2e1a',ol=None);p.paint(ell(23,20.8,1.7,1.8),'#0c0610',ol=None);p.px('#ffffff',(22,19),(21,19),(22,20))
    p.paint(I(ell(23.5,20,4.7,4.5),box(16,10,32,18.2)),'#4a4a66',ol=None);p.paint(poly((17,14),(30,14),(30,16.6),(17,19.6)),B[2],on=['#4a4a66','#6d6f8c',O,'#5a2e1a','#0c0610']);p.paint(seg(18.2,19.4,28.6,16.8,.55),O,ol=None)
    p.paint(seg(18.5,16.2,28.5,12.8,.6),B[0])
    # near wing: coverts then long primaries
    W=curve((33,33),(42,33),(49,43),(51,56),(49,66),(43,62),(35,56),(30,44));p.part(W,lin(B[:4],31,33,50,62,[.35,.62,.86]),O)
    for a,b,c,d in((37,50,45,62),(40.5,46,48,62),(44,42,50.4,58)):p.paint(seg(a,b,c,d,.5),B[0],ol=O);p.paint(seg(a-1.2,b,c-1.6,d-1,.4),B[3],ol=O)
    for y,xs in((38.5,(35.5,40)),(43.5,(35,39.5,44)),(48.5,(35.5,40))):
        for x in xs:p.paint(D(ell(x,y,2.9,2.7),ell(x-.3,y-1.4,2.9,2.7)),B[0]);p.paint(ell(x-1,y-1,1.2,.8),B[4] if y<41 else B[3])
    # feet
    for x in(22,32):
        for d in(-3.2,0,3.2):p.part(seg(x,62,x+d,66,1.5,1.3),K[1],O)
        for d in(-3.2,0,3.2):p.px(K[3],(int(x+d-.6),64));p.px('#1a1526',(int(x+d),67))
    return p
if __name__=='__main__':
    a=cocky();b=cocky(1);im=Image.new('RGB',(66*8*2,82*8),'#5a4a60')
    for i,q in enumerate((a,b)):
        j=q.img(8);im.paste(j,(i*528,0),j)
    im.save('ck.png');print(a.open([O]))
