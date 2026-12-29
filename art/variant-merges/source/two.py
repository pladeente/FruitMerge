import sys
from PIL import Image
a=[Image.open('out/s_%s.png'%i) for i in sys.argv[2:]]
w=max(i.width for i in a);h=sum(i.height for i in a);o=Image.new('RGB',(w,h));y=0
for i in a:o.paste(i,(0,y));y+=i.height
k=min(1,2000/w);o=o.resize((int(w*k),int(h*k)),Image.LANCZOS);o.save(sys.argv[1]);print(o.size)
