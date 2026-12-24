from PIL import Image,ImageDraw,ImageFont
import re,base64,io
b=re.search(r'base64,([A-Za-z0-9+/=]+)',open('/home/user/fruitmerge/font.css').read()).group(1)
try:
    f=ImageFont.truetype(io.BytesIO(base64.b64decode(b)),40)
except Exception as e: print(e);f=ImageFont.load_default(36)
L=[('melon','The Melon Queen'),('spawn','Spawn (new)'),('kraken','The Kraken'),('rot','The Rot'),('reaper','The Reaper (new)'),('helix','Helix')]
I=[Image.open(f'out/c_{k}.png').convert('RGB') for k,_ in L];w,h=I[0].size
W=Image.new('RGB',(w*3+80,(h+60)*2+30),'#120a1c');d=ImageDraw.Draw(W)
for i,(k,n) in enumerate(L):
    x=20+(i%3)*(w+20);y=10+(i//3)*(h+70);d.text((x,y),n,font=f,fill='#e4fa58' if k=='spawn' else '#b8a8c8');W.paste(I[i],(x,y+50))
W.save('out/beside.png')
