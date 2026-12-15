import json,math,sys,subprocess
R=json.load(open(sys.argv[1]));I={i['id']:i for i in json.load(open('items.json'))}
S=json.load(open(sys.argv[3] if len(sys.argv)>3 else 'sAll.json'))
RN=['Common','Uncommon','Rare','Fusion I','Legendary','Cursed','Fusion II']
def st(a):
    d=[r['depth'] for r in a if r.get('depth') is not None]
    if not d:return None
    m=sum(d)/len(d);sd=math.sqrt(sum((x-m)**2 for x in d)/max(1,len(d)-1))
    return m,sd/math.sqrt(len(d)),sum(1 for r in a if r.get('win')),len(d),sum(1 for r in a if r.get('err'))
rows=[]
for k,a in R.items():
    if k=='_err':continue
    s=st(a)
    if not s:continue
    it=I.get(k,{})
    rows.append(dict(k=k,n=it.get('n',k),r=it.get('r',-1),o=it.get('o',0),pet=it.get('pet',0),m=s[0],se=s[1],w=s[2],N=s[3],e=s[4]))
base=next((r for r in rows if r['k']=='None'),None)
done={r['k'] for r in rows};todo=[x['name'] for x in S if x['name'] not in done]
out=[]
P=out.append
P(f"## Item sweep (15 Dec, v1.174.2 to v1.175 WIP, {rows[0]['N'] if rows else 0} runs a setup)\n")
P(f"Each setup starts a whole run holding one item (no pets bought, so a pet start is the only pet). Score = depth reached (8 = final boss, a jar is a third), wins = runs that beat the final boss. Baseline (no item): **{base['m']:.2f}** (±{base['se']:.2f}), {base['w']} wins of {base['N']}. Noise: ±0.3 to 0.5 at 20 runs, so gaps under about 0.6 are not real. The baseline beats most single Commons because a weak start item takes a slot the bot would fill with a better shop pick: compare items with each other, not with the baseline.\n")
P("### Tier means\n\n| Tier | Kind | Items | Mean depth |\n|---|---|---|---|")
G={}
for r in rows:
    if r['k']=='None':continue
    key=(r['r'],'Orchard' if r['o'] else 'pet' if r['pet'] else 'charm')
    G.setdefault(key,[]).append(r)
for key in sorted(G):
    a=G[key];P(f"| {RN[key[0]] if 0<=key[0]<len(RN) else '?'} | {key[1]} | {len(a)} | {sum(x['m'] for x in a)/len(a):.2f} |")
P("\n### Every item, by tier (best first)\n")
for t in range(len(RN)):
    a=sorted([r for r in rows if r['r']==t and r['k']!='None'],key=lambda r:-r['m'])
    if not a:continue
    P(f"**{RN[t]}**\n\n| Item | id | Kind | Depth | ± | Wins |\n|---|---|---|---|---|---|")
    for r in a:P(f"| {r['n']} | `{r['k']}` | {'Orchard' if r['o'] else 'pet' if r['pet'] else 'charm'} | {r['m']:.2f} | {r['se']:.2f} | {r['w']}/{r['N']}{' (errors '+str(r['e'])+')' if r['e'] else ''} |")
    P("")
if todo:P(f"Not measured in this sweep ({len(todo)}): "+', '.join(todo)+"\n")
open(sys.argv[2],'w').write('\n'.join(out)+'\n')
print(len(rows),'rows',len(todo),'todo')
