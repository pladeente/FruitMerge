from fox import *
HP={'L':L,'w':'#ffffff','s':'#ddd3ea','S':'#b9a9cc','r':'#cc3a4c','R':'#92203a','q':'#f0706c','y':'#f2bd2c','o':'#c8860f','k':'#120818','h':'#ffe680','e':'#ffb03a','E':'#c9500e','m':'#4a1020','t':'#ee7a78'}
top=["......LL.LL....",".....LqrLrrL...","....LqrrrrrRL..","....LrrrrrRRL..","...LLwwwwwsLL..","..LwwwwwwwssL.."]
low=["..LrRLwwwswssSL","...LLwwwswwssSL","...LwwwwwwswsSL","...LwwswwwwssSL"]
SH={ # the hen in his pocket, 15x15
'left':top+["..LwwooowwwsSL.","LLLwwokowwwsSL.","LyyyLooowwwsSL.",".LooLwwwwwwsSL.","..LrrLwwwwwssL."]+low,
'blink':top+["..LwwwwwwwwsSL.","LLLwwLLLwwwsSL.","LyyyLsswwwwsSL.",".LooLwwwwwwsSL.","..LrrLwwwwwssL."]+low,
'cluck':["......LL.LL....",".....LqrLrrL...","....LqrrrrrRL..","....LrrrrrRRL..","...LLwwwwwsLL..","LLLwwwwwwwssL..","LyyLwooowwwsSL.",".LyyLokowwwsSL.","..LmLooowwwsSL.",".LyyLwwwwwwsSL.","LooLrLwwwwwssL.",".LLrRLwwwswssSL"]+low[1:],
'front':["....LLLLLLL....","...LqrLrLrrL...","...LrrrrrrRL...","....LrrrrRL....","...LLwwwwwLL...","..LwwwwwwwwsL..","..LooowwwooosL.","..LokowwwokoSL.","..LoooLyLoooSL.","..LwwLhyoLwsSL.","..LwwwLoLwwsSL.","..LwwLrrRLwsSL.","..LwwwrrRwwssL.","..LwwwwwwwwssSL","..LwwwwwwwwsSSL"],
'right':["....LL.LL......","...LqrLrrL.....","..LqrrrrrRL....","..LrrrrrRRL....","..LLwwwwwwLL...","..LwwwwwwwwsL..",".LwwwwwwooosL..",".LwwwwwwokosLL.",".LwwwwwwoooLyyL",".LwwwwwwwwsLoL.",".LwwwwwwwwLrRL.",".LwwwwwwwwLRRL.","LwwswwwwwsSLL..","LwwwswwwwssSL..","LwwwwwwwwwsSL.."],
'shock':["....L..L..L....","...LqLLrLLrL...","...LqrLrrLrRL..","....LrrrrrRL...","...LLwwwwwsLL..","LLLwoooowwssL..","LyyLwwwowwwsSL.",".LyokwwowwwsSL.","..LmwwwowwwsSL.",".LyyLooowwwsSL.","LooLrLwwwwwssL.",".LLrRLwwwswssSL"]+low[1:],
}
SH['shock'][5:10]=["LLLwooooowssL..","LyyLowwwowwsSL.",".LyLowkwowwsSL.","..LmowwwowwsSL.",".LyyLooooowsSL."]
_t=["..........LLL..LLL.......",".........LqrrLLqrrL.LL...",".........LqrrrLrrrRLrrL..","........LqrrrrrrrrRrrRL..","........LrrrrrrrRRrRRL..","........LRrrrrrrRRRRRL...",".......LLwwwwwwwwLLLL....","......LwwwwwwwwwwwsL.....",".....LwwwwwwwwwwwwssL...."]
_l=[".....LqrrRLwwwswwwswssSSL",".....LrrRRLwwwwswwwsssSSL","......LRRLwwwwwwwwwswsSSL",".......LLwwwswwwwswwssSSL","......LwwwwwwswwwwswssSSL"]
BH={ # close up, 25x24
'left':_t+[".....LwwLLLLwwwwwwssL....","....LwwLeeeELwwwwwssSL...","....LwwLekkhLwwwwwssSL...","..LLLwwLekkeLwwwwwwsSL...","LLhyyLwLEeeELwwwwwwssSL..","LhyyyyLwLLLLwwwwwwwssSL..","LyyyyoLwwwwwwwwwwwwssSL..",".LLLLooLrLwwwwwwwwwsssSL.","..LoooLrrRLwwwwwwwwsssSL.","...LLLqrrRLwwwwwswwssSL."]+_l,
'blink':_t+[".....LwwwwwwwwwwwwssL....","....LwwsssssswwwwwssSL...","....LwwssssssLwwwwssSL...","..LLLwLwssssLwwwwwwsSL...","LLhyyLwLLLLLwwwwwwwssSL..","LhyyyyLwwwwwwwwwwwwssSL..","LyyyyoLwwwwwwwwwwwwssSL..",".LLLLooLrLwwwwwwwwwsssSL.","..LoooLrrRLwwwwwwwwsssSL.","...LLLqrrRLwwwwwswwssSL."]+_l,
'cluck':_t+[".....LwwLLLLwwwwwwssL....",".LLLwwwLeeeELwwwwwssSL...","LhyyLwwLekkhLwwwwwssSL...","LyyyyLwLekkeLwwwwwwsSL...",".LLyyyLLEeeELwwwwwwssSL..","..LmmyyLLLLLwwwwwwwssSL..","..LmttmLwwwwwwwwwwwssSL..",".LooLmmLrLwwwwwwwwwsssSL.",".LyoooLrrRLwwwwwwwwsssSL.","..LLLLqrrRLwwwwwswwssSL."]+_l,
'front':[".........LLL.LLL.........","........LqrrLqrrLL.......",".......LqrrrLrrrrrL......",".......LqrrrrrrrrRL......",".......LrrrrrrrrRRL......","........LrrrrrrRRL.......",".......LLwwwwwwwwLL......","......LwwwwwwwwwwwsL.....",".....LwwwwwwwwwwwwssL....","....LLLLLwwwwwwLLLLssL...","....LeeeELwwwwLeeeELsL...","....LekkhLwwwwLekkhLsSL..","....LekkeLwLLwLekkeLsSL..","....LEeeELLhyLLEeeELsSL..","....LwLLLwLhyyoLLLLwsSL..","...LwwwwwwLyyyoLwwwwssSL.","...LwwwwwwwLyoLwwwwwssSL.","...LwwwwwwwqrRRwwwwwsssL.","...LwwwwwwLqrRRLwwwwsssSL","..LwwwswwwLrrRRLwwwswssSL","..LwwwwswwwLrRLwwwswsssSL","..LwwwwwwwwwLLwwwwwwssSSL","..LwwswwwwwwwwwwwswwssSSL","..LwwwswwwwwwwwwswwwsSSSL"],
'right':[".......LLL..LLL..........","...LL.LqrrLLqrrL.........","..LqrLqrrrLrrrRL.........","..LqrrrrrrrrrrRRL........","..LrrrrrrrrrrRRRL........","...LrrrrrrrrRRRRL........","....LLLLwwwwwwwwLL.......",".....LwwwwwwwwwwwsL......","....LwwwwwwwwwwwwssL.....","....LwwwwwwwLLLLwwsL.....","...LwwwwwwwLeeeELwssL....","...LwwwwwwwLekkhLwssL....","...LwwwwwwwLekkeLwssLLL..","..LwwwwwwwwLEeeELwsLhyyLL","..LwwwwwwwwwLLLLwwsLyyyyo","..LwwwwwwwwwwwwwwwsLyyooL",".LwwwwwwwwwwwwwwwLLrLLLL.",".LwwwwwwwwwwwwwwLqrRLoL..",".LwwwwwwwswwwwwwLrrRLL...",".LwwwwswwwswwwwsLrrRL....",".LwwwwwswwwwwwssLrRRL....",".LwwwwwwwwswwwsssLRL.....",".LwwwswwwwwwswwsssLS.....",".LwwwwswwwwwwswwsssSL...."],
'shock':["........L...L....L.......",".......LqL.LqL..LrL......",".......LqrLLrrLLrrL.LL...","........LqrLrrrLrRLLrL...","........LqrrrrrrrRLrRL...","........LRrrrrrrRRRRRL...",".......LLwwwwwwwwLLLL....","......LwLLLLLwwwwwsL.....",".....LwLeeeeELwwwwssL....","..LLLwLeewwweELwwwssL....",".LhyyLLewwwwweLwwwssSL...","LhyyyLLewkkwweLwwwssSL...","LyyyyyLewkkwwELwwwwsSL...",".LLLyyLEwwwweELwwwwssSL..","..LmmyyLEeeEELwwwwwssSL..","..LmttmyLLLLLwwwwwwssSL..","..LmttmLrLwwwwwwwwwsssSL.",".LLLmmLrrRLwwwwwwwwsssSL.","LyyooLqrrRLwwwwwswwssSL."]+_l,
}
BH['right'][12:24]=["...LwwwwwwwLekkeLwssL....","..LwwwwwwwwLEeeELwsLLL...","..LwwwwwwwwwLLLLwwsLhyLL.","..LwwwwwwwwwwwwwwwsLyyyoL",".LwwwwwwwwwwwwwwwwLLyooL.",".LwwwwwwwwwwwwwwwLqrLLL..",".LwwwwwwswwwwwwwwLrrRL...",".LwwwwswwwswwwwwsLrrRL...",".LwwwwwswwwwwwsssLLRL....",".LwwwwwwwwswwwssssLL.....",".LwwwswwwwwswwwsssSL.....",".LwwwwswwwwwwswwsssSL...."]
for d,w in((SH,15),(BH,25)):
    for k,v in d.items():
        for r in v:
            if len(r)>w: print('long',k,r,len(r))
        d[k]=[r.ljust(w,'.')[:w] for r in v]
if __name__=='__main__':
    S=Image.new('RGB',(6*260,430),'#472a80')
    for i,k in enumerate(SH):
        a=Art(17,16);a.stamp(1,0,SH[k],HP);S.paste(img(a,10,'#472a80'),(i*260+10,5))
        a=Art(27,25);a.stamp(1,0,BH[k],HP);S.paste(img(a,9,'#472a80'),(i*260+5,190))
    S.save('hens.png')
