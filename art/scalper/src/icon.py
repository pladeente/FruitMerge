from kit import *
IC=["..kk................kk..",
".kIIk....kkkkkk....kIIk.",
".kIIIkkkkPPPVVVkkkkI0Ik.",
".kIOkkvPPPPVVVVVVWkkM0k.",
".kOMkvPPPPVVVVVVVVWkMMk.",
".kOMkPPPPVVVVVVVVWWkMMk.",
".kOOkPPVVVVVVVVVWWWkoMk.",
"..kkPPPPPPVVVVVVVVWWkk..",
"..kVVVVVVVVWWWWWWWWWWk..",
".kOkkkkkkkkkkkkkkkkkkMk.",
"kOOokkkkoOOooMMMkkkkMMMk",
"kOookykyoOOooMMMykYkMMMk",
"kccoookkooOOooMMkkMMMCCk",
".kcccoooooOOooMMMMCCCCk.",
".kkcccccoo0000MMcccCCkk.",
"...kccccccc00ccccCCCk...",
"....kcckcccccccckCkwwk..",
"....kkckwwyywwwwkkwwwwk.",
".....kkckkkkkkkkCCkkswk.",
"...kekkkccccCCCCkkkNkkk.",
"..keenkkkcccCCCkkknNNk..",
".keennnnkkccCCkknnnNNNk.",
".kennnnnnkkRRkknnnnNNNk.",
".kkkkkkkkkkkkkkkkkkkkkk."]
PX=dict(p.split(':') for p in "k:#2a1a3a w:#ffffff c:#fff2d8 s:#c9c3d4 R:#a3202c o:#fb8500 y:#ffd43b Y:#e09600 P:#b388eb V:#6b3fb0 n:#a9713a N:#6e4420 e:#dca064 O:#ffb03a M:#c9500e v:#d9c2ff W:#41247c C:#ecd0a6 0:#1a1026 I:#3f3a52".split())
if __name__=='__main__':
    for i,r in enumerate(IC):
        if len(r)!=24: print(i,len(r))
    a=Art(24,24);a.stamp(0,0,IC,PX);S=Image.new('RGB',(1000,500),'#f1e2c6');S.paste(Image.new('RGB',(500,500),'#1d1038'),(500,0))
    for q,bg in((0,'#f1e2c6'),(500,'#1d1038')):
        S.paste(img(a,14,bg,grid=0),(q+10,10));x=q+360
        for k,y in((3,10),(2,100),(1,170)): S.paste(img(a,k,bg,grid=0),(x,y))
        im=img(a,4,bg,grid=0).resize((15,15),Image.BOX);S.paste(im,(x,210))
        b=Art(24,24);b.g[a.g!=None]='#000000' if q==0 else '#ffffff';S.paste(img(b,4,bg,grid=0),(x,260))
    S.save('icon.png')
