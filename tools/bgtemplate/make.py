# Builds the background template PNGs (python3 tools/bgtemplate/make.py). 1 px = 1 cell, 100 px = the stage width,
# column 50 = the stage's left edge, row 120 = the overflow line. Zones measured in the game on 12 screen sizes (17 Dec).
from PIL import Image, ImageDraw, ImageFont
import os
D=os.path.dirname(os.path.abspath(__file__)); W,H=200,250; LN=120; BOT=238
C={'n':(52,52,62),'s':(122,134,156),'h':(150,196,222),'a':(196,232,250),'j':(232,214,178)}
def zone(x,y):
    if x<33 or x>166 or y<17: return 'n'                      # never on screen
    if y<51 or y>=BOT or x<47 or x>152: return 's'            # only on some screens
    if y<LN: return 'h' if y<74 else 'a'                      # under the HUD / clear sky
    return 'j' if 52<=x<=147 else 'a'                         # jar body (hidden in play) / beside the jar
def lines(p):
    for x in range(33,167):
        if (x//2)%2==0: p[x,LN]=(224,64,47,255)               # overflow line, dashed
    for y in range(LN,BOT): p[52,y]=p[147,y]=(110,72,40,255)  # jar frame, outer edge
    for y in range(17,BOT,4): p[99,y]=p[100,y]=(80,100,130,255)  # centre: the drop line
    for x in range(0,W,10):
        for y in range(6 if x%50==0 else 3): p[x,y]=(235,235,240,255)
    for y in range(0,H,10):
        for x in range(6 if y%50==0 else 3): p[x,y]=(235,235,240,255)
t=Image.new('RGBA',(W,H)); p=t.load()
for y in range(H):
    for x in range(W): p[x,y]=C[zone(x,y)]+(255,)
lines(p); t.save(D+'/bg-template.png')
o=Image.new('RGBA',(W,H),(0,0,0,0)); q=o.load()
for y in range(H):
    for x in range(W):
        z=zone(x,y)
        if z!='n' and any(0<=x+a<W and 0<=y+b<H and zone(x+a,y+b)!=z for a,b in((1,0),(-1,0),(0,1),(0,-1))): q[x,y]=(20,20,30,255)
lines(q); o.save(D+'/bg-guides-overlay.png')
# a labelled key at 4x, to read, not to import
S=4; k=t.resize((W*S,H*S),Image.NEAREST); K=Image.new('RGB',(W*S+430,H*S),(250,248,244)); K.paste(k,(0,0)); d=ImageDraw.Draw(K)
f=ImageFont.load_default(size=17); fb=ImageFont.load_default(size=20)
rows=[('a','Clear sky: the main picture','rows 74-119, cols 47-152 (106 x 46).','The held fruit and drop line sit','in the middle. Charm scenes play here.'),
 ('a','Beside the jar (same colour)','cols 47-51 and 148-152, rows 120-237.','5 px strips on most phones.',''),
 ('h','Under the HUD','rows 51-73. The charm row shades it,','the score cards cover most of it.','Big shapes only, no detail.'),
 ('s','Only on some screens','small phones, tablets, desktop.','Sides up to col 33/166, top up to row 17.','Continue the scene, keep it simple.'),
 ('j','Jar body: hidden in play','shows only in the Looks thumbnail','(cols 50-149, rows 58-157) and the','title screen. Continue the scene roughly.'),
 ('n','Never on screen','leave plain, or extend the edges.','',''),]
y=20
d.text((W*S+20,y),'Overripe background template',fill=(30,30,40),font=fb); y+=30
d.text((W*S+20,y),'200 x 250 px, 1 px = 1 game cell',fill=(30,30,40),font=f); y+=40
for z,a,b,c2,e in rows:
    d.rectangle([W*S+20,y,W*S+50,y+30],fill=C[z],outline=(30,30,40)); d.text((W*S+60,y),a,fill=(30,30,40),font=fb)
    for i,l in enumerate((b,c2,e)): d.text((W*S+60,y+26+i*20),l,fill=(70,70,80),font=f)
    y+=110
for col,txt in [((224,64,47),'Red dashes: overflow line (row 120)'),((110,72,40),'Brown: jar frame edge (cols 52, 147)'),((80,100,130),'Blue dots: centre, the drop line'),((140,140,150),'Ticks every 10 px, long every 50')]:
    d.rectangle([W*S+20,y+4,W*S+50,y+12],fill=col); d.text((W*S+60,y),txt,fill=(30,30,40),font=f); y+=26
K.save(D+'/bg-template-key.png')
