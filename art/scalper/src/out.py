from close import *
import json
r=rest();head(r);r.tidy((92,7),(89,10),(96,26),(57,34),(30,68),(12,95),(14,99),(69,100),(49,59))
o=opened();head(o,0,0,'grin');o.tidy((92,7),(89,10),(96,26),(29,54),(37,60),(12,62),(122,62),(120,64),(7,75),(43,76))
s=closeup(0,None,1);s.tidy((106,2),(170,18),(84,22),(134,23),(69,33),(60,34),(204,37),(90,43),(174,79),(214,79));u=closeup(1,None,2)
u.tidy((65,35),(115,75),(79,80),(70,113),(72,114),(60,121),(88,122),(66,127),(55,174))
def png(a,n):
    im=Image.new('RGBA',(a.w,a.h));p=im.load()
    for y in range(a.h):
        for x in range(a.w):
            c=a.g[y,x]
            if c:p[x,y]=tuple(int(c[i:i+2],16) for i in(1,3,5))+(255,)
    im.save(n)
for a,n in((r,'rest'),(o,'open'),(s,'side'),(u,'up')): png(a,f'm_{n}.png')
j=json.load(open('ic.json'))
for k in('kintsugi','us_glue','juicer','tote'):
    a=Art(24,24);a.stamp(0,0,j['D'][k],j['P']);png(a,f'm_{k}.png')
if __name__=='__main__':
    img(r,5,grid=0).save('a_rest.png');img(o,5).save('a_open.png')
