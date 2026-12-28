"""The Regular on the map, 18x17, in letters"""
from kit import *
MP={'L':'#2a1422','h':'#fbe59c','H':'#eec257','d':'#cf982e','g':'#5cae66','G':'#2f8450','U':'#d2ccc4','u':'#aca4a6','v':'#857b8c','e':'#544a6a','n':'#6f6b84','N':'#2b2538','k':'#120818','w':'#fff6e6','m':'#8c1f2c','t':'#fff8ea','b':'#ecdcd0','s':'#5270b4','S':'#33498a','W':'#f6f0f4','r':'#ea6a50','R':'#c93a36','l':'#6a9a5c','c':'#b9dcea','C':'#ffffff','D':'#202e5c'}
hat=["......LLLLLL......",".LLL.LhhHHHdL.LLL.","LUuuLhhHHHHddLuuvL","LueeLgggGGGGgLeevL","LueLhhHHHHHHHdLevL","LuuLhHHHHHHHHddLvL",".LLLLLLLLLLLLLLLL."]
face=["..LUUuunNNuuuvvL..","..LUwkunNNuwwkvL..","..LUuuunNNuuuvvL..","..LUuuuNkkuuuvvL..","...LLmtmmmtmmLLl.."]
body=["..LuLbbbbbbSSLuLl.",".LuuLssbbbSSSLuLLL",".LuvLsssSSSSSLWWWL","..LLLbbbbbbbbLrRRL","...LLLLLLLLLLLLLLL"]
E=lambda r:[face[0],r]+face[2:]
bl=E("..LULLunNNuLLLvL..");lf=E("..LUkwunNNukwwvL..")
up=lambda f:["LLLUUuunNNuuuvvL..","LuL"+f[1][3:],"LuLUuuunNNuuuvvL..","LuLUuuuNkkuuuvvL..","LuLLLmtmmmtmmLLl.."]
ub=["LuuLbbbbbbbSSLuLl.",".LuLLssbbbSSSLuLLL"]+body[2:]
back=["..LUUuuuuuuuuvvL..","..LUuuuuuuuuvvvL..","..LUuuuuuuuuvvvL..","...LUuuuuuuuvvL...","....LLLLLLLLLL...."]
F={'m_stand':hat+face+body,
'm_breath':["."*18]+hat+face+body[:1]+body[2:4]+body[4:],
'm_blink':hat+bl+body,'m_left':hat+lf+body,
'm_nod':["."*18]+hat+["..LUUuunNNuuuvvL..","..LULLunNNuLLLvL..","..LUuccnNNuuuvvL..","..LUuccNkkuuuvvL..","...LLuuuuuuuvLLl.."]+body[:1]+body[2:],
'm_nod2':["."*18]+hat+["..LUUuunNNuuuvvL..","..LULLunNNuLLLvL..","..LUcCcnNNuuuvvL..","..LUcccNkkuuuvvL..","...LcccuuuuuvLLl.."]+body[:1]+body[2:],
'm_oi':hat+up(face)+ub,
'm_oi2':hat+["..LUUuunNNuuuvvL..",".LLUwkunNNuwwkvL..","LuuLuuunNNuuuvvL..","LuLLuuuNkkuuuvvL..","LuuLLmmmmmmmmLLl.."]+ub,
'm_wave':hat+up(bl)+ub,
'm_go0':hat+back+["..LuLsssSSSDLuL...",".LuuLsssSSSDLuLLL.",".LuvLsssSSSDLWWWWL","..LLLsSSSSDDLrRRRL","....LuuLLLLL.LLLL."],
'm_go1':hat+back+["..LuLsssSSSDLuL...",".LuuLsssSSSDLuLLL.",".LuvLsssSSSDLWWWWL","..LLLsSSSSDDLrRRRL","....LLLLLuuL.LLLL."],
'm_go2':hat+back+["..LuLsssSSSDLuL...",".LuuLsssSSSDLuLLL.",".LuvLsssSSSDLWWWWL","..LLLsSSSSDDLrRRRL","...LuuL.LuuL.LLLL."]}
for k,v in F.items():
    if len(v)!=17: print('rows',k,len(v))
    for i,r in enumerate(v):
        if len(r)!=18: print('wide',k,i,len(r),r)
if __name__=='__main__':
    S=Image.new('RGB',(6*230,2*220+70),'#5a4a60')
    for i,(k,v) in enumerate(F.items()):
        a=Art(18,17);a.stamp(0,0,v,MP);S.paste(img(a,12),((i%6)*230+5,(i//6)*220+5));S.paste(img(a,3,'#c9b48a'),(i*110+5,452))
    S.save('/tmp/claude-0/s/835132922996/scratchpad/km.png')
