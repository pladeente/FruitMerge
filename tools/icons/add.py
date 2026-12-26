# W=<number> before the command stamps what changes with a batch number: the page lists the highest first under "New drawings, newest first"
# puts drawn icons into page/icons.json: add.py <batch>:<set letter>:<json,json> (json from draw/run.py in ICON_OUT). A changed grid keeps the old one as `b` and goes up a round (`rv`)
import json,sys,os
S=os.environ.get('ICON_OUT','/tmp/icons')+'/';H=os.path.dirname(os.path.abspath(__file__))+'/'
L=json.load(open(S+'list.json'))['I'];J=json.load(open(H+'page/icons.json'));by={r['id']:r for r in J}
# locked: the 232 originals from the design branch with the user's fixes (charms c, bag items b, first set f: "I want the originals from the other branch back", 25 Dec), and what the user marked good (at the round shown) or drew. Never replaced, whatever a batch holds
M=json.load(open(H+'saved/marks.json'));E=json.load(open(H+'saved/edits.json'));W=int(os.environ.get('W',0));LOCK={k for k,r in by.items() if r['s'] in 'cbf' or k in E and E[k]['g'] or M.get(k,{}).get('v')=='ok' and M[k]['rv']>=r.get('rv',1)}
# the user's own drawings win over ours
for k,v in json.load(open(H+'saved/edits.json')).items():
    if v['g'] and k in by:by[k]['g']=v['g']
for a in sys.argv[1:]:
    b,st,fs=a.split(':');G={}
    for f in fs.split(','):G.update(json.load(open(S+f+'.json')))
    n=0
    for i in [i for i in L if i['b']==int(b)]:
        n+=1
        if i['id'] not in G:
            if i['id'] not in by:print('missing',i['id'])
            continue
        r={'id':i['id'],'s':st,'n':n,'name':i['name'],'r':i.get('r',''),'d':i['d'],'g':G[i['id']]}
        if len(i['o'])==144:r['o']=i['o']
        if i['id'] in by:
            o=by[i['id']]
            if i['id'] in LOCK:
                if o['g']!=r['g']:print('LOCKED, kept the approved one:',i['id'])
                continue
            if o['s']!=st:print('already on the page as',o['s'],i['id']);continue
            if o['g']!=r['g']:r['b']=o['g'];r['rv']=o.get('rv',1)+1
            elif 'rv' in o:r['rv']=o['rv'];r['b']=o.get('b')
            if 'w' in o and o['g']==r['g']:r['w']=o['w']
            elif W and o['g']!=r['g']:r['w']=W
            o.clear();o.update(r)
        else:J.append(r);by[i['id']]=r
assert all(len(r['g'])==576 for r in J)
open(H+'page/icons.json','w').write('[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in J)+'\n]\n');print(len(J))
