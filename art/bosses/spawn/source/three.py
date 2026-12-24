from PIL import Image,ImageDraw,ImageFont
import re,base64,io
b=re.search(r'base64,([A-Za-z0-9+/=]+)',open('/home/user/fruitmerge/font.css').read()).group(1);f=ImageFont.truetype(io.BytesIO(base64.b64decode(b)),40)
I=[Image.open(f'/home/user/w/out/{k}.png').convert('RGB') for k in('a1','a3','a2')];w,h=I[0].size
W=Image.new('RGB',(w*3+80,h+80),'#120a1c');d=ImageDraw.Draw(W)
for i,(m,t) in enumerate(zip(I,('His bar low','Halfway','Nearly full'))):
    x=20+i*(w+20);d.text((x,10),t,font=f,fill='#e4fa58');W.paste(m,(x,60))
W.save('/home/user/w/out/three.png')
