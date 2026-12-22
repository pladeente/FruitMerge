import sys, importlib, numpy as np
from PIL import Image
sys.path.insert(0,'/home/user/work')
import pk

BG=(52,44,70,255)
def comp(scene_fn, pose, t=0):
    """composite like the game: bg sprite + ring, fg sprite + ring, on the 96x72 canvas"""
    sc=scene_fn(pose)
    bg=pk.to_img(sc.render(layers=('bg',)))
    fg=pk.to_img(sc.render(layers=('fg',)))
    im=Image.new('RGBA',(96,72),(0,0,0,0))
    if np.array(bg)[:,:,3].any(): im.alpha_composite(pk.ring(bg))
    im.alpha_composite(pk.ring(fg))
    return im, sc

def sheet(imgs, scale=5, cols=4, bg=BG, gap=6, labels=None):
    w,h=imgs[0].size; rows=(len(imgs)+cols-1)//cols
    sh=Image.new('RGBA',(cols*(w*scale+gap)+gap,rows*(h*scale+gap)+gap),(24,22,30,255))
    for n,im in enumerate(imgs):
        tile=Image.new('RGBA',(w,h),bg); tile.alpha_composite(im)
        sh.paste(tile.resize((w*scale,h*scale),Image.NEAREST),(gap+(n%cols)*(w*scale+gap),gap+(n//cols)*(h*scale+gap)))
    return sh

if __name__=='__main__':
    mod=importlib.import_module(sys.argv[1]); poses=sys.argv[2].split(',')
    sc=int(sys.argv[3]) if len(sys.argv)>3 else 5
    ims=[comp(mod.scene,p)[0] for p in poses]
    sheet(ims,scale=sc,cols=min(len(ims),int(sys.argv[4]) if len(sys.argv)>4 else 2)).save('/home/user/work/out_%s.png'%sys.argv[1])
