"""Tygar on the map, 18x17, in letters"""
from kit import *
MP={'L':'#2a1422','a':'#b4d8cc','u':'#78a8ac','U':'#4c7a8a','v':'#30506a','b':'#14233a','r':'#f08a6c','R':'#cb4b48','D':'#98263a','d':'#641630','o':'#ffc25a','O':'#f8942c','q':'#d8641a','w':'#fff6e6','k':'#0c0a18','i':'#7fd8d4','c':'#f6f6f0','C':'#dcdae2','e':'#b9aec4','m':'#3c0a1c','t':'#fffbe8','s':'#8198c6','S':'#54689c','T':'#374470','N':'#232b4e','K':'#38203a','g':'#ffe680','G':'#f2bd2c','Y':'#c8860f'}
finr=["....LLLL..........","....LuaaLL........",".....LUbuULLL....."]
crown=["....LLRRRRDDdL....","....LoLOOLOqdL.LL."]
brim=[".LLLRRRRDDDDDdLdL.","..LrrRRRDDDDdddL.."]
hat=finr+crown+brim
face=["...LbubUUUUUUUvL..","..LubuwkUUUUwkUvL.","..LubUUUUkUUkUvvL.","..LucccccccccccCL.","..LcmtmtmtmtmmCCL.","...LccCCCCCCCeeL.."]
body=["..LsSLKKoOKKTLNL..",".LsSSsSKOqKTTNLNL.",".LuUSsSSOqTTNNLUL.","..LLLLLLLLLLLLLL.."]
def F0(h=hat,f=face,b=body,up=0): return h+f+b
bl=face[:1]+["..LubuLLUUUULLUvL."]+face[2:];lf=face[:1]+["..LubukwUUUUkwUvL."]+face[2:];rt=face
def put(rows,*q):
    R=[list(r) for r in rows]
    for x,y,s in q:
        for i,c in enumerate(s):
            if c!=' ': R[y][x+i]=c
    return [''.join(r) for r in R]
# the hand on the right with the coin: fist by his chin, the coin above it, in the air, at the top
fist=[(14,13,"LUL "),(14,14,"LuUL"),(14,15,"LUvL"),(14,16,"LLL")]
def tos(k):
    c={0:[(14,11," LL "),(14,12,"LgGL")],1:[(15,7,"LL "),(14,8,"LgGL"),(14,9,"LGYL"),(15,10,"LL")],2:[(15,1,"LL "),(14,2,"LgGL"),(14,3,"LGYL"),(15,4,"LL")]}[k]
    return put(F0(),*c,*fist)
back=["...LubUUUUUUbUvL..","..LuubUUbUUUbUUvL.","..LuUUUUbUUUUUUvL.","..LuUUUUUUUUUUvvL.","..LuUUUUUUUUUvvvL.","...LUUUUUUUUvvvL.."]
bb=lambda a:[ "..LsSTTTTTTTTLNL..",".LsSSTTTLULTTNLNL.",".LuUSTTTLbLTNNLUL.","..LLLLLLLULLLLLL.." if a==0 else "..LLLLLLUbLLLLLL.."]
F={'m_stand':F0(),'m_breath':["."*18]+hat+face+body[:1]+body[2:],'m_blink':F0(f=bl),'m_left':F0(f=lf),'m_toss':tos(0),'m_toss1':tos(1),'m_toss2':tos(2),
'm_psst':put(F0(),(0,8,"LLL"),(0,9,"LuL"),(0,10,"LUL"),(0,11,"LSL"),(0,12,"LSL"),(0,13,"LSS"),(1,14,"LSS")),'m_psst2':put(F0(f=bl),(0,7,"LLL"),(0,8,"LuL"),(0,9,"LUL"),(0,10,"LSL"),(0,11,"LSL"),(0,12,"LSL"),(0,13,"LSS"),(1,14,"LSS")),
'm_go0':F0(f=back,b=bb(0)),'m_go1':F0(f=back,b=bb(1)),'m_go2':F0(f=back,b=bb(0)[:3]+["..LLLLLLLLLLLLLL.."])}
F['m_wave']=F['m_psst2']
for k,v in F.items():
    if len(v)!=17: print('rows',k,len(v))
    for i,r in enumerate(v):
        if len(r)!=18: print('wide',k,i,len(r),r)
def spr(k): a=Art(18,17);a.stamp(0,0,F[k],MP);return a
if __name__=='__main__':
    S=Image.new('RGB',(6*230,2*220+70),'#5a4a60')
    for i,k in enumerate(F): S.paste(img(spr(k),12),((i%6)*230+5,(i//6)*220+5));S.paste(img(spr(k),3,'#c9b48a'),(i*110+5,452))
    S.save('km.png')
