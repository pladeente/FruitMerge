from base import *
import sys,os
O=sys.argv[1]
N=[('1-night-market','f1','1. Night market'),('2-full-jar','f2','2. Full jar'),('3-reapers-road','f3',"3. The Reaper's road")]
sh=Image.new('RGBA',(3*422+4*18,34+422+18+206+18),'#120a1f')
for k,(n,f,t) in enumerate(N):
    u,s=Image.open(f+'_u.png').convert('RGBA'),Image.open(f+'_s.png').convert('RGBA')
    for im,w in((u,'upright'),(s,'sideways')):
        c=len(im.convert('RGB').getcolors(99999));im.convert('RGB').resize((im.width*4,im.height*4),0).save(f'{O}/{n}-{w}.png',optimize=True)
        q=im.convert('RGB').quantize(min(256,c));q.save('/tmp/q.png',optimize=True);print(n,w,c,'colours',os.path.getsize('/tmp/q.png')//1024,'KB at 1:1')
    x=18+k*(422+18);tt=text(t,'#fff2d8',size=27);sh.alpha_composite(tt,(x,8));sh.alpha_composite(u,(x+108,34));sh.alpha_composite(s,(x,34+422+18))
sh.convert('RGB').resize((sh.width*2,sh.height*2),0).save(f'{O}/all-three.png',optimize=True)
