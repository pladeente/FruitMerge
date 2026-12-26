# a sheet of what the audit page holds now: python3 cur.py out.png <scale> <cols> id,id,...
import sys,json
from kit import img,S,HERE
from PIL import Image,ImageDraw
R={r['id']:r for r in json.load(open(HERE+'/../page/icons.json'))};out,sc,cols,ids=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
if len(ids)==1:
    M=json.load(open(HERE+'/../saved/marks.json'));A=json.load(open(HERE+'/../page/pal.json')).get('audit',1);A=max([A]+[m.get('a',1) for m in M.values()]);ids=[k for k,r in R.items() if r['s']==ids and not(M.get(k,{}).get('v')=='ok' and M[k].get('a',1)>=A and M[k]['rv']>=r.get('rv',1))]
else:ids=ids.split(',')
W=24*sc+6;H=W+12;o=Image.new('RGB',(cols*W,(len(ids)+cols-1)//cols*H),(241,226,198));d=ImageDraw.Draw(o)
for i,k in enumerate(ids):
    x,y=i%cols*W,i//cols*H;g=R[k]['g'];o.paste(img([g[a*24:a*24+24] for a in range(24)],(241,226,198)).resize((24*sc,24*sc),0),(x+3,y));d.text((x+4,y+24*sc),k,fill=(0,0,0))
o.save(S+out);print(len(ids))
