"""Lou O's U: the icon of her ticket, 24x24, in the letters of icons24.js (docs/icon-style.md: no words on an icon). A torn sheet of loo paper, her writing as a scribble, signed with a wet green hand"""
import sys
from ui import *
ICON=""".kk.kkk.kkk.kkk.kkk.kk..
kwwkwwwkwwwkwwwkwwwkwsk.
kwwwwwwwwwwwwwwwwwwwssk.
.kwwwwwwwwwwwwwwwwSSsk..
.kwwVVwVVVwVwVVwVwSSsk..
.kwVwwVwwwVwVwwVwVSSsk..
.kwwwwwwwwwwwwwwwwSSsk..
.kwwwjjwwwjjwwwjjwSSsk..
.kwwjlgjwjlgjwjlgjSSsk..
.kwwjggjwjggjwjgGjSSsk..
.kjjwjgjwjgGjjgGjwSSsk..
.jlgjwjgjjgGjgGjwwSSsk..
.jggGjjggjgGjgGjwwSSsk..
.kjjgGjjgggggGjwwwSSsk..
.kwwjgGggggggGjwwwSSsk..
.kwwwjgglgggGGjwwwSSsk..
.kwwwjggggggGGjwwwSSsk..
.kwwwwjgggGGGjwwwwSkkk..
.kwwwwwjjjjjjwwwwkkCCk..
.kwwwwwwwwwwwwwwkCcCk...
.kwwwwwwwwwwwwwwkcCk....
kwwwwwwwwwwwwwwwkCk.....
kswkswwkswwkswwkkk......
.kk.kkk.kkk.kkk.k......."""
def pal():
    s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../icons24.js'),encoding='utf8').read();return dict(re.findall(r"(\w):'(#[0-9a-f]{6})'",re.search(r'PXP24=\{([^}]*)\}',s).group(1)))
PAL=pal()
if __name__=='__main__':
    R_=ICON.split('\n');assert len(R_)==24 and all(len(r)==24 for r in R_),[len(r) for r in R_]
    pal=PAL
    a=Art(24,24)
    for y,r in enumerate(R_):
        for x,c in enumerate(r):
            if c in pal: a.g[y,x]=pal[c]
    import close
    S_=Image.new('RGB',(900,520),'#3a2c50');S_.paste(img(a,18,'#3a2c50'),(40,44))
    for i,(k,g) in enumerate((('this',a),('us_iou',close.icon('us_iou')),('us_void',close.icon('us_void')))):
        t=Image.new('RGB',(132,132),'#f4e4c8');t.paste(img(g,5,'#f4e4c8'),(6,6));S_.paste(t,(560+(i%2)*160,44+i//2*160));S_.paste(img(g,2,'#3a2c50'),(560+i*70,420))
    S_.save(sys.argv[1]);save(a,sys.argv[2]) if len(sys.argv)>2 else None
