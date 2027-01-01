"""python3 cast.py <four.json> <out.png>: all six at one scale. four.json: the resting portraits of the other four, decoded out of the game's own files"""
import sys,json
from ui import *
import lou,bev
def six(four,out,k=4):
    D=json.load(open(four));N_=['Scalper','Spanna','Dodgy','Tygar','Lou','Big Bev'];P=[]
    for n in('scalper','spanna','dodgy','tygar'):
        g=D[n]['rest'];a=Art(136,114)
        for y,r in enumerate(g):
            for x,c in enumerate(r): a.g[y,x]=c or None
        P.append(a)
    P+=[lou.rest(),bev.rest()];S_=Image.new('RGB',(3*144*k,2*130*k),'#2a203c');d=ImageDraw.Draw(S_);d.fontmode='1'
    for i,(a,n) in enumerate(zip(P,N_)):
        x,y=(i%3*144+4)*k,(i//3*130+13)*k;S_.paste(img(a,k,'#2a203c'),(x,y));d.text((x,y-11*k),n,fill='#ffe680',font=font(8*k))
    S_.save(out)
if __name__=='__main__': six(*sys.argv[1:3])
