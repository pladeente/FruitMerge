from kit import *
P=dict(a='#1f5a68',b='#35988e',c='#6cd2b2',d='#c6f6d8',s='#8791b4',t='#e2e9f8',p='#8c4624',q='#d28e40',r='#f7cf84',u='#ffe9b8')
CX,GY=15.5,25;NAME='toasty';SIZE=(32,26);HOLD=[(0,8),(1,1),(0,5),(2,8),(0,4),(3,5),(4,10),(0,1)]
def frames():
    Z=lambda:F(*SIZE,P);o=[]
    arms=lambda f:(f.st(5,17,['.b','bb','b.'],1),)
    # 1 standing: two slices look out of the slots
    f=Z()
    f.st(9,9,['.qrrq.','qruurq','qruurp','qruurp'],1);f.st(17,9,['.qrrq.','qruurq','qruurp','qruurp'],1)
    f.st(7,13,[
    '..tttttttttttsss..',
    '.dccccccccccccbbb.',
    'dccccccccccccccbba',
    'dccccWKccccWKccbba',
    'dccccWKccccWKccbba',
    'dccccWKccccWKccbba',
    'dcccccccccccccbbba',
    'dcccccKccccKcccbba',
    'dccccccKKKKccccbba',
    'cccccccccccccccbba',
    '.ttttttttttttssss.',
    '...ss........ss...'],1,n=18);f.st(25,15,['ts.','tts','ss.'],1);f.st(5,17,['.b','bb','b.'],1);o.append(f.line())
    # 2 blink
    f=Z()
    f.st(9,9,['.qrrq.','qruurq','qruurp','qruurp'],1);f.st(17,9,['.qrrq.','qruurq','qruurp','qruurp'],1)
    f.st(7,13,[
    '..tttttttttttsss..',
    '.dccccccccccccbbb.',
    'dccccccccccccccbba',
    'dccccccccccccccbba',
    'dcccccccccccccbbba',
    'dccccKKccccKKccbba',
    'dcccccccccccccbbba',
    'dcccccKccccKcccbba',
    'dccccccKKKKccccbba',
    'cccccccccccccccbba',
    '.ttttttttttttssss.',
    '...ss........ss...'],1,n=18);f.st(25,15,['ts.','tts','ss.'],1);f.st(5,17,['.b','bb','b.'],1);o.append(f.line())
    # 3 looks to the left, one slice up a little
    f=Z()
    f.st(8,7,['.qrrq.','qruurq','qruurp','qruurp','qruurp'],1);f.st(16,10,['.qrrq.','qruurq','qruurp'],1)
    f.st(7,13,[
    '.tttttttttttsss...',
    'dccccccccccccbbb..',
    'dcccccccccccccbbb.',
    'dccKWccccKWccccbba',
    'dccKWccccKWccccbba',
    'dccKWccccKWccccbba',
    'dcccccccccccccbbba',
    'dcccccccccccccbbba',
    'dccccKKKccccccbbba',
    'cccccccccccccccbba',
    '.ttttttttttttssss.',
    '...ss........ss...'],1,n=18);f.st(25,15,['ts.','tts','ss.'],1);f.st(5,16,['bb','.b'],1);o.append(f.line())
    # 4 ready: pushes his lever down and squeezes, the slices are gone inside
    f=Z().st(6,15,[
    '..ttttttttttttsss...',
    '.dcKKKKKccKKKKKcbbb.',
    'dccccccccccccccccbba',
    'dcccKKcccccccKKccbba',
    'dcccccKKcccKKccccbba',
    'dcccKKcccccccKKccbba',
    'cccccccKKKKKcccccbba',
    'cccccccKtKtKcccccbba',
    '.tttttttttttttsssss.',
    '...ss..........ss...'],n=20)
    f.st(25,20,['tts','sss'],1);f.st(27,17,['b.','bb','.b'],1);f.st(3,17,['b..','bb.','.bb'],1)
    f.st(10,11,['t.','.t','t.'],0);f.st(20,11,['.t','t.','.t'],0);o.append(f.line())
    # 5 the trick: both slices shoot out and he has one in each hand
    f=Z().st(7,11,[
    '..tttttttttttsss..',
    '.dcKKKKccKKKKcbbb.',
    'dccccccccccccccbba',
    'dccccKccccccKccbba',
    'dcccKcKccccKcKcbba',
    'dcccccccccccccbbba',
    'dccccKKKKKKKcccbba',
    'dccccKtttttKcccbba',
    'dcccccKpppKccccbba',
    'ccccccccKKKcccbbba',
    'ccccccccccccccbbba',
    '.ttttttttttttssss.',
    '...ss........ss...',
    '...ss........ss...'],n=18)
    f.st(25,14,['ts.','tts','ss.'],1)
    f.st(1,2,['.qrrrrq.','qruuuurq','qruuuurq','.qruurq.','.qruurq.','.qruurp.','.qqqqpp.'],1)
    f.st(23,2,['.qrrrrq.','qruuuurq','qruuuurp','.qruurp.','.qruurp.','.qruurp.','.qqqppp.'],1)
    f.st(3,10,['bb..','bbb.','.bbb','..bb'],1);f.st(25,10,['..bb','.bba','bba.','ba..'],1)
    o.append(f.line());return fit(o,CX,GY)
