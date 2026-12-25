from kit import *
MP={'L':'#2a1422','p':'#5f4e8c','P':'#8676b2','V':'#b2a4d6','q':'#3d2f62','o':'#f5903a','O':'#d9641a','d':'#9c3418','w':'#fff3df','W':'#ecd4ba','T':'#c8a592','n':'#4d3b56','N':'#2e2136','e':'#ffd84a','k':'#120818','c':'#a98450','C':'#80603f','h':'#ccab6e','u':'#7c2a40','f':'#ffffff','F':'#ddd3ea','b':'#5e4a68','B':'#3d2d48','r':'#cc3a4c','y':'#f2bd2c','m':'#4a1020'}
ears=[".LL............LL.",
      "LnnL..LLLLLL..LNNL",
      "LnnLLLVPPpppLLLNNL",
      "LnoLVPPPpppppqLONL",
      "LooLPPpppppppqLOOL",
      ".LLqPPppppppqqqLL.",
      "LoLLLLLLLLLLLLLLOL"]
face=["LoooLLoOOOOOLLOOdL",
      "LwooekoOOOOOekOOWL",
      ".LwwwwookkOOWWWWL.",
      "..LwwwwwwwwLWWLff.",
      "...LLwwLLLLWLLFfL."]
coat=["...LhLLWWWLLCLLFL.",
      "..LhhcLLuLLcCLOOL.",
      "..LhccLyLccCCLOOL.",
      "..LhccLcLccCCLwwL.",
      "...LBBBLLLBBBLLL.."]
def b(e=ears,f=face,c=coat): return e+f+c
E1=lambda r,q=face[0]:[q,r]+face[2:]
lf=E1("LwookeoOOOOOkeOOWL")
F={}
F['m_stand']=b()
F['m_breath']=["."*18]+ears+face+["...LhLLuLLLCLLFOL."]+coat[2:]
F['m_blink']=b(f=["LooooooOOOOOOOOOdL","LwooLLoOOOOOLLOOWL"]+face[2:])
F['m_left']=b(f=lf)
F['m_right']=b(f=E1("LwooeekOOOOOeekOWL"))
# she looks out of the front of his coat
F['m_peek']=b(c=["...LhLLrrrLLCLLFL.","..LhhLfkfkfLCLOOL.","..LhcLffyffLCLOOL.","..LhccLfrfLcCLwwL.","...LBBBLLLBBBLLL.."])
F['m_peek2']=b(f=lf,c=["...LhLLrrLWLCLLFL.","..LhhLffffLcCLOOL.","..LhLykfffFLCLOOL.","..LhcLrfffFLCLwwL.","...LBBBLLLBBBLLL.."])
# psst: a paw up beside his mouth
F['m_psst']=b(f=face[:2]+["LBBLwwookkOOWWWWL.","LBbBLwwLLLWWWWLff.","LBbBLwwLmLWWLLFfL."],c=[".LBBLLLWLWLLCLLFL.",".LhhcLLLuLLcCLOOL."]+coat[2:])
F['m_psst2']=b(f=lf[:2]+["LBBLwwookkOOLWWWL.","LBbBLwwLLLLLWWLff.","LBbBLwwwWWWWLLFfL."],c=[".LBBLLLWWWLLCLLFL.",".LhhcLLLuLLcCLOOL."]+coat[2:])
# he lifts the cap and there she is
F['m_tip']=["......LLLLLL......",".LL.LLVPPpppLL.LL.","LnnLVPPPpppppqLNNL","LnnLqPPppppppqLBBL","LnoLLLrrLrrLLLBbBL","LooLffkffffkfFLBBL",".LoLffffyyfffFLLL."]+["LooooooOOOOOOOOOdL","LwooLLoOOOOOLLOOWL"]+face[2:]+coat
# going: his back and his brush, the hen looking at you over his collar
top=ears[:3]+["LnnLVPPPpppppqLNNL","LnnLPPpppppppqLNNL",".LLqPPppppppqqqLL.",".LoLLLLLLLLLLLLOL.","LooooooOOOOOOOOddL","LwooooOOOOOOOOddWL",".LwoooOOOOOOdddWL."]
F['m_go0']=top+["..LLLLrrrrLLLLLL..","..LhLfkffkFLccCL..",".LhhcLfyyfFLccCCL.",".LhccLLooOLLccCCL.",".LhccLooOOOLccCCL.","..LLLLLowwOLLLLL..","...LBBBLWWLLL....."]
F['m_go1']=top+["..LLLLrrrrLLLLLL..","..LhLfkffkFLccCL..",".LhhcLfyyfFLccCCL.",".LhccLLoOLLcccCCL.",".LhcLooOOLcccCCCL.","..LLLowwOLLLLLLL..","....LLWWL.LBBBL..."]
F['m_go2']=top+["..LLLLLrrrLLLLLL..","..LhhLrrrRLcccCL..".replace('R','d'),".LhhcLLLLLLccCCCL.",".LhccLLooOLLccCCL.",".LhccLooOOOLccCCL.","..LLLLLowwOLLLLL..","...LBBBLWWLBBBL..."]
for k,v in F.items():
    v=[r for r in v];assert len(v)==17,(k,len(v))
    for i,r in enumerate(v):
        if len(r)!=18: print(k,i,r,len(r))
    F[k]=[r.ljust(18,'.')[:18] for r in v]
# the icon: his own face, front on
IP='k?'
if __name__=='__main__':
    S=Image.new('RGB',(7*230,2*220+90),'#5a4a60')
    for i,(k,v) in enumerate(F.items()):
        a=Art(18,17);a.stamp(0,0,v,MP);S.paste(img(a,12,grid=0),((i%7)*230+5,(i//7)*220+5));S.paste(img(a,3,'#c9b48a',grid=0),(i*110+5,455))
    S.save('map.png')
