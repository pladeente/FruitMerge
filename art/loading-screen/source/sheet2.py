from base import *
import sys,os
O=sys.argv[1];N=[('melon','2a-jar-melon-queen','2A. Melon Queen'),('kraken','2b-jar-kraken','2B. Kraken'),('spawn','2c-jar-spawn','2C. Spawn')]
g=36;sh=Image.new('RGBA',(3*844+4*g,68+844+g+412+g),'#120a1f')
for k,(b,n,t) in enumerate(N):
    x=g+k*(844+g);tt=text(t,'#fff2d8',size=27);sh.alpha_composite(tt.resize((tt.width*2,tt.height*2),0),(x,14))
    for s,w in(('u','upright'),('s','sideways')):
        im=Image.open(f'g_{b}_{s}.png').convert('RGB');im.resize((im.width*2,im.height*2),0).save(f'{O}/{n}-{w}.png',optimize=True)
        im.quantize(256).save('/tmp/q.png',optimize=True);print(n,w,os.path.getsize('/tmp/q.png')//1024,'KB')
        sh.alpha_composite(im.convert('RGBA'),(x+(216 if s=='u' else 0),68 if s=='u' else 68+844+g))
sh.convert('RGB').save(f'{O}/jar-three-bosses.png',optimize=True)
