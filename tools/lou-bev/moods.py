"""python3 moods.py <folder>: moods-lou.png, moods-bev.png (every pose) and map.png (the map figures), out of the packed files"""
import sys,re
from PIL import Image,ImageDraw
import clip,lou_poses,bev_poses,mapspr
from ui import font
def lay(ims,names,k,c,bg='#3a3040'):
    w=max(i.width for i in ims)*k+6;h=max(i.height for i in ims)*k+16;S=Image.new('RGB',(c*w+6,-(-len(ims)//c)*h+6),bg);d=ImageDraw.Draw(S);d.fontmode='1'
    for i,(m,n) in enumerate(zip(ims,names)): m=m.resize((m.width*k,m.height*k),0);x,y=6+i%c*w,6+i//c*h;S.paste(m,(x,y+10),m if m.mode=='RGBA' else None);d.text((x+1,y-1),n,fill='#ffe680',font=font(10))
    return S
if __name__=='__main__':
    o=sys.argv[1]
    for w,F in(('lou',lou_poses.FR),('bev',bev_poses.FR)): D=clip.Pack(o+'/%s-art.js'%w);lay([D.im(k) for k in F],list(F),2,9).save(o+'/moods-%s.png'%w)
