"""Lou and Bev on the map, 18x17, in letters"""
from kit import *
LP={'L':'#2a1422','r':'#ea6a50','R':'#c93a36','D':'#8c1f2c','d':'#4a1020','w':'#faf6fc','W':'#b4acc8','T':'#459a8c','t':'#94d0b0','g':'#87a850','G':'#568046','v':'#33583f','y':'#fbe89c','Y':'#e8bc44','k':'#120a14','m':'#3c0a1c','e':'#fff2c8','c':'#fbf0cc','C':'#c0a080','P':'#dc9c94','p':'#b86a78','q':'#84405c','b':'#dca460','B':'#7c4626','j':'#f6dc7c','J':'#b07c20','x':'#c8404e'}
def put(rows,*q):
    R=[list(r) for r in rows]
    for x,y,s in q:
        for i,c in enumerate(s):
            if c!=' ' and 0<=x+i<18 and 0<=y<17: R[y][x+i]=c
    return [''.join(r) for r in R]
P5=lambda R:[r.ljust(18,'.') for r in R]
scarf=P5(["...LLL.LLL...","...LrRLrRL...","..LLLRRRLLL..",".LrrRRRRRDDL.","LrRwRRRwRRDDL","LdddddddddddL"])
face=P5(["LTTTTTLTTTTTL","LTyyyTgTyyyTL","LgTkkTgTkkTvL","LgGTGgGgGTGvL","LmememYmememL","LcmmxxxxxmmCL",".LcccccccCCL."])
bod=P5(["LLLLcccCLLLL.","LPpwLcCLwppqL","LPpwwLLwWppqL","LLLLLLLLLLLLL"])
cane=lambda u=0:[(13,1-u,"LLLLL"),(13,2-u,"LrRDL"),(13,3-u,"LrRDL"),(14,4-u,"LLL")]+[(14,y,"LbL") for y in range(5-u,17)]+[(13,10-u,"LLLLL"),(13,11-u,"LjjJL"),(13,12-u,"LJJJL"),(13,13-u,"LjjJL"),(13,14-u,"LLLLL")]
LB=face[:1]+P5(["LTGGGTgTGGGTL","LgTLLTgTLLTvL"])+face[3:];LL=face[:2]+P5(["LgkkTTgkkTTvL"])+face[3:]
LZ=face[:4]+P5(["LGLLLLLLLLLGL","LcGGGGGGGGGCL",".LcccccccCCL."])
def lou(f=face,u=0,*q): return put(scarf+f+bod,*cane(u),*q)
wv=lambda y:[(0,y,"gLg"),(0,y+1,"LgL"),(0,y+2,"LGL"),(0,y+3,"LGL"),(0,y+4,"LpL")]
backL=put(scarf+P5(["LgGGGGGGGGGvL"]*5+[".LgGGGGGGvvL.","..LLLGGGvLLL.",".LPppLLLppqL.","LPppppppppqqL","LPppppppppqqL","LLLLLLLLLLLLL"]))
FL={'m_stand':lou(),'m_breath':["."*18]+lou()[:14]+lou()[15:],'m_blink':lou(LB),'m_left':lou(LL),'m_zap':lou(LZ),'m_zap1':put(lou(),(0,10,'xxx'),(0,9,'Lxx'),(0,8,'kL')),'m_zap2':lou(LB),
'm_psst':lou(face,0,*wv(8)),'m_psst2':lou(LB,1,*wv(7)),'m_go0':put(backL,*cane()),'m_go1':put(["."*18]+backL[:14]+backL[15:],*cane()),'m_go2':put(backL,*cane(),(3,16,"GG"),(8,16,"GG"))}
FL['m_wave']=FL['m_psst2']
BP={'L':'#2a1422','h':'#c4a87e','H':'#94795a','G':'#64503f','o':'#e8a03c','y':'#ffe680','b':'#b4d4d8','B':'#78aaca','n':'#4678b0','N':'#2c4a86','e':'#eca63a','k':'#0c0a18','K':'#544a62','j':'#82768c','J':'#332c42','m':'#3c0a1c','t':'#fff2c8','Y':'#f2bd2c','x':'#c8404e','r':'#e06c58','R':'#b83a3e','D':'#7c1c30','w':'#faf6fc','W':'#f0b0a0','p':'#6a5c84','P':'#443a5e','Q':'#2a2440','f':'#6a92d8','F':'#3a5cae','V':'#26397c','s':'#eef4f4','S':'#7c88a0','a':'#b8aca8','A':'#8c8086','d':'#625866','v':'#3a6b4a'}
cas=P5(["....LLL.......","...LhHHL......","..LhhHHGL.....","..LhhHHHGL....","..LhhHHHGGL..."])
bf=P5(["LLLBhHHHGBLL..","LBBBBhHHBBBBL.","LBLLLBHHLLLnL.","LBekLnjKLekNL.","LBnLjjKKKKKLL.","LLYLmmmmmmKKKL","LnLmtmYmmtmJJL",".LNLjxxxxKKJL."])
bb=P5(["LLLLRLKKRLLLL.","LpPLrRLrRLPQQL","LpPPLRLLRLPPQL","LLLLLLLLLLLLLL"])
flo=[(1,2,"L"),(0,3,"LoL"),(0,4,"LyoL"),(0,5,"LoL")]
BBk=bf[:2]+P5(["LBBBBBHHBBBnL.","LBLLLnjKLLLNL."])+bf[4:];BLf=bf[:3]+P5(["LBkeLnjKLkeNL."])+bf[4:]
fork=lambda u=0,fr=1:([(14,4-u," LvL"),(14,5-u,"LffL"),(14,6-u,"LfFL"),(14,7-u,"LFVL"),(14,8-u," LL ")] if fr else [(14,5-u,"L LL"),(14,6-u,"LsLs"),(14,7-u,"LsLs"),(14,8-u,"LssL")])+[(14,y,"LsSL") for y in range(9-u,11)]+[(14,11-u,"LLLL"),(14,12-u,"LaAL"),(14,13-u,"LAdL"),(14,14-u,"LaAL"),(14,15,"LAdL")]
def bev(f=bf,u=0,fr=1,*q): return put(cas+f+bb,*flo,*fork(u,fr),*q)
kn=lambda y:[(0,y,"Ls"),(0,y+1,"Ls"),(0,y+2,"Ls"),(0,y+3,"Ls"),(0,y+4,"aA"),(0,y+5,"AA")]
bup=bf[:3]+P5(["LBkeLnjKLkeNL."])+bf[4:5]+P5(["LLYLmmmmmmmmKL","LnLmtmYmmtmmmL",".LNLjxxxxmKJL."])
backB=P5(["....LLL.......","...LHHHL......","..LHHHHGL.....","..LHHHHHGL....","..LHHHGHGGL...","LLLHHHHHGGLL..","LBBnHHHGnnNNL.","LBnnnnnnnnNNL.","LBnnnnnnnNNNL.",".LnnnnnnnNNL..",".LLRRRRRRDLL..","LLPRRRRRDPLLL.","LpPPRRRDPPQQL.","LpPpPRDPPPPQL.","LpPPpPPPpPPQQL","LPpPPPpPPPpPQL","LLLLLLLLLLLLLL"])
FB={'m_stand':bev(),'m_breath':["."*18]+bev()[:15]+bev()[16:],'m_blink':bev(BBk),'m_left':bev(BLf),'m_toss':put(bev(bup,0,0),(13,0," LL"),(13,1,"LfFL"),(13,2,"LFVL"),(13,3," LL")),'m_toss1':put(bev(bup,0,0),(10,10,"LfFL"),(10,11,"LFVL")),'m_toss2':bev(BBk,0,0),
'm_psst':bev(bf,0,1,*kn(7)),'m_psst2':bev(BBk,1,1,*kn(6)),'m_go0':backB,'m_go1':["."*18]+backB[:14]+backB[15:],'m_go2':put(backB,(3,16,"AA"),(9,16,"AA"))}
FB['m_wave']=FB['m_psst2']
for n,F in(('L',FL),('B',FB)):
    for k,v in F.items():
        if len(v)!=17: print('rows',n,k,len(v))
        for i,r in enumerate(v):
            if len(r)!=18: print('wide',n,k,i,len(r),r)
def spr(who,k): a=Art(18,17);a.stamp(0,0,(FL if who=='lou' else FB)[k],LP if who=='lou' else BP);return a
if __name__=='__main__':
    import sys
    S=Image.new('RGB',(7*190,4*180+10),'#3f6a48')
    for j,(w,F) in enumerate((('lou',FL),('bev',FB))):
        for i,k in enumerate(F): S.paste(img(spr(w,k),10,'#3f6a48'),((i%7)*190+5,(i//7)*180+5+j*360))
    S.save(sys.argv[1])
