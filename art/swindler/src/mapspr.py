"""The Swindler on the map, 18x17, in letters"""
from kit import *
MP={'L':'#2a1422','h':'#f6ebc8','H':'#e2cc9e','d':'#bfa07a','r':'#ea6a50','R':'#c93a36','D':'#8c1f2c','U':'#bd9c7a','u':'#95745f','v':'#694a4c','q':'#40283a','i':'#d88480','I':'#a8505c','n':'#b8606a','k':'#120818','w':'#fff6e6','c':'#fff3df','C':'#ecd4ba','m':'#3a1826','o':'#f0862c','O':'#cc5e1a','g':'#74b85a','s':'#faf6fc','S':'#dcd6e6','t':'#3f9c88','T':'#23706a','e':'#17484a','G':'#f2bd2c','K':'#a2aec4','x':'#707c9a','X':'#46506e'}
ears=[".LL...............","LqvL..LLLLLL..LLL.","LuiUL.LhhhHHLLUuvL",".LuiULLrRRRDLUvLvL","..LuiLLrRRRDLuvLLL"]
earu=["..LL..............",".LqvL.LLLLLL.LLLL.",".LuiULLhhhHHLUUuvL","..LuiLLrRRRDLUuLvL","..LuiLLrRRRDLuvLL."]
hat=["..LLLhhhhhhHHHLL..",".LhhhhhhhHHHHHddL.","..LLLLLLLLLLLLLL.."]
face=["..LUUuuuuuuuuvvL..","..LUwkuuunnuwkvL..","..LUuummmmmmmuvL..","..LCccmmcwwcoooOgg","...LLCccLLLCLLL.L."]
body=["..LsLRRRLRRDLSL...",".LssLtTTsSTTLSSL..",".LUULtTTSSTeLuuL..","..LLLLLLLLLLLLL..."]
E=lambda r:[face[0],r]+face[2:]
bl=E("..LULLuuunnuLLvL..");lf=E("..LUkwuuunnukwvL..")
F0=lambda e=ears,f=face,b=body:e+hat+f+b
wv=lambda f:[".LL"+f[0][3:],"LUUL"+f[1][4:] if 0 else "LUL"+f[1][3:],"LsL"+f[2][3:],"LsL"+f[3][3:],"LsL"+f[4][3:]]
wb=["LssL"+body[0][4:],".LsLtTTsSTTLSSL...",]
wb=["LssLLRRRLRRDLSL...",".LLLLtTTsSTTLSSL..","....LtTTSSTeLuuL..","..LLLLLLLLLLLLL..."]
cu=lambda f:f[:3]+["..LCccmmcwwcoooOgg","..LLLCccLLLCLLL.L."]
back=["..LUuuuuuuuuuvvL..","..LUuuuuuuuuuvvL..","..LUuuuuuuuuuvvL..","..LUuuuuuuuuuvvL..","...LLuuuuuuvvLL..."]
F={'m_stand':F0(),'m_breath':["."*18]+F0(b=body[:2]+body[3:]),'m_blink':F0(f=bl),'m_left':F0(f=lf),'m_ear':F0(e=earu),
'm_psst':F0(f=wv(face),b=wb),'m_psst2':F0(e=earu,f=wv(bl),b=wb),
'm_wave':F0(f=wv(bl),b=wb),
'm_go0':F0(f=back,b=["..LsLeTTTTTeLSL...",".LssLeTTTTTeLSSL..",".LUULeTTTTTeLuuL..","..LLLUuLLLLLLLL..."]),
'm_go1':F0(e=earu,f=back,b=["..LsLeTTTTTeLSL...",".LssLeTTTTTeLSSL..",".LUULeTTTTTeLuuL..","..LLLLLLLUuLLLL..."]),
'm_go2':F0(f=back,b=["..LsLeTTTTTeLSL...",".LssLeTTTTTeLSSL..",".LUULeTTTTTeLuuL..","..LLLUuLLUuLLLL..."])}
for k,v in F.items():
    if len(v)!=17: print('rows',k,len(v))
    for i,r in enumerate(v):
        if len(r)!=18: print('wide',k,i,len(r),r)
if __name__=='__main__':
    S=Image.new('RGB',(6*230,2*220+70),'#5a4a60')
    for i,(k,v) in enumerate(F.items()):
        a=Art(18,17);a.stamp(0,0,v,MP);S.paste(img(a,12),((i%6)*230+5,(i//6)*220+5));S.paste(img(a,3,'#c9b48a'),(i*110+5,452))
    S.save('/tmp/claude-0/s/835132922996/scratchpad/km.png')
