from kit import *
# Batch 8 (26 Dec 2026), the crates: drawn from the crates in the opening animation (CRSP in icons.js, partly the user's own) so the icon and the crate that opens are the same thing.
# Frame: beams rows 1 to 4 and 19 to 22, posts columns 1 to 4 and 19 to 22, three planks between, a mark in the middle.
def rows(x,y,r):
    for j,q in enumerate(r):
        for i,c in enumerate(q):
            if c!='.':G[y+j][x+i]=c
WD={'a':'C','b':'4','c':'5','d':'6','e':'K'}
def fr(t,pl=None,nail='Sd/dD'):
    """t: ramp of the frame (a brightest, e the seam), pl: ramp of the planks"""
    pl=pl or t;q=lambda s,r:''.join(r.get(c,c) for c in s)
    rows(0,0,['k'*24]);rows(0,23,['k'*24])
    for y in range(1,23):G[y][0]='k';G[y][23]='k'
    rows(1,1,[q(s,t) for s in('bbabbbbbabbbbbbbabbbbb','bccccccccccbbbccccccca','bccccdddcccccccccddccc','dddddddddddddddddddddd','eeeeeeeeeeeeeeeeeeeeee')])
    rows(1,18,[q(s,t) for s in('eeeeeeeeeeeeeeeeeeeeee','bbbbabbbbbbbabbbbbabbb','bcccccccdddccccccccccc','bccbbccccccccccddccccc','dddddddddddddddddddddd')])
    L=['bbcd','bccd','bccd','accd','bccd','bcdd','bccd','bbcd','bccd','bccd','accd','bccd'];R=['bccd','bccd','bbcd','bccd','bcdd','bccd','accd','bccd','bccd','bbcd','bccd','bccd']
    for j in range(12):rows(1,6+j,[q(L[j]+'e',t)]);rows(18,6+j,[q('e'+R[j],t)])
    rows(6,6,[q(s,pl) for s in('bbbabbbbbbab','cccccccddccc','dddddddddddd','eeeeeeeeeeee','babbbbbabbbb','ccddcccccccc','dddddddddddd','eeeeeeeeeeee','bbbbbabbbbbb','ccccccccddcc','cccccccccccc','dddddddddddd')])
    if nail:
        for x in(2,20):
            for y in(2,20):s(x,y,nail)
def mark(x,y,r):
    """a mark with its own dark line round it"""
    m={(x+i,y+j) for j,q in enumerate(r) for i,c in enumerate(q) if c!='.'};rows(x,y,r)
    for a,c in m:
        for i,j in((1,0),(-1,0),(0,1),(0,-1)):
            if (a+i,c+j) not in m:G[c+j][a+i]='k'
I('crate_wood')
fr(WD)
I('crate_rare') # steel corners and the blue gem
fr(WD,nail=None)
for fx in(0,1):
    for fy in(0,1):
        for j,q in enumerate(('SSsssd','Ssdddd','ssdD','sdD','sd','dd')):
            for i,c in enumerate(q):G[22-j if fy else 1+j][22-i if fx else 1+i]=c
mark(8,8,('..bxxb..','.bwwbbb.','bxwbbbbB','bxbbbbBB','bbbbbBBB','.bbbBBB.','..bBBX..','...BX...'))
I('crate_curse') # the skull behind the bars, its eyes awake
CU={'a':'7','b':'7','c':'8','d':'9','e':'0'}
fr(CU,nail=None)
rows(6,6,['0'*12]*12)
rows(7,7,('..dddddD..','.dddddddD.','ddddddddDD','dkkkddkkkD','dkrkddkrkD','dkkkddkkkD','.ddd00dDD.','..ddddDD..','..d0dD0D..','..d0dD0D..'))
I('crate_gold') # the lock plate
fr({'a':'a','b':'a','c':'y','d':'Y','e':'F'},nail='Yf/fF')
mark(8,8,('aaaaaaaa','ayyyyyyY','aykkkkyY','aykkkkyY','ayykkyyY','ayykkyyY','ayyyyyyY','YYYYYYYf'))
I('crate_melon') # rind for wood
def rind(x,y,w,h,v,sl=0):
    for j in range(h):
        for i in range(w):
            a=(j if v else i-(j if sl else 0))%6;e=j==h-1 if not v else i==w-1;t=j==0 if not v else i==0
            G[y+j][x+i]=('g' if a<3 else 'G') if e else ('l' if a<3 else 'g') if t else ('g' if a<3 else 'G')
fr({c:'j' for c in 'abcde'},nail=None)
rind(1,1,22,4,0,1);rind(1,19,22,4,0);rind(1,6,4,12,1);rind(19,6,4,12,1)
for y in(6,10):rind(6,y,12,3,0)
rind(6,14,12,4,0)
mark(7,9,('mpmmmmmmmZ','mmkmmmkmmZ','cmmmkmmmZc','.cmmmmkZc.','..cmmmZc..','...cccc...'))
I('crate_ch') # charms: the sparkle on purple
fr(WD,{'a':'v','b':'P','c':'V','d':'W','e':'K'})
mark(7,7,('....cc....','....cv....','...ccvv...','..cccvvv..','ccccccvvvv','cccccvvvvv','..cccvvv..','...ccvv...','....cv....','....vv....'))
I('crate_tl') # tools: the wrench on blue
fr(WD,{'a':'x','b':'b','c':'B','d':'X','e':'K'})
mark(6,6,('......ccc...','.....ccc....','.....cc....x','.....ccc..cx','.....ccccccx','....ccccccx.','...cccxxxx..','..cccx......','.cccx.......','cckcx.......','cckx........','.xx.........'))
I('crate_sd') # seeds: the sprout on green
fr(WD,{'a':'l','b':'g','c':'G','d':'j','e':'K'})
mark(6,7,('ccc......ccc','cccc....cccl','.cccl..cccl.','..cccllccl..','.....cl.....','.....cl.....','.....cl.....','....cccl....','...cccclg...','....lllg....'))
save('z1.json')
