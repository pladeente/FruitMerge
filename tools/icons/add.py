# W=<number> before the command stamps what changes with a batch number: the page lists the highest first under "New drawings, newest first"
# puts drawn icons into page/icons.json: add.py <batch>:<set letter>:<json,json> (json from draw/run.py in ICON_OUT). A changed grid keeps the old one as `b` and goes up a round (`rv`)
import json,sys,os
S=os.environ.get('ICON_OUT','/tmp/icons')+'/';H=os.path.dirname(os.path.abspath(__file__))+'/'
L=json.load(open(S+'list.json'))['I'];J=json.load(open(H+'page/icons.json'));by={r['id']:r for r in J}
# locked: every icon the user has passed (saved/passed.json, all of them on 26 Dec 2026), what they marked good since, and what they drew. Never replaced, whatever a batch holds, until the user marks it a fault in the check going on
M=json.load(open(H+'saved/marks.json'));E=json.load(open(H+'saved/edits.json'));W=int(os.environ.get('W',0));A=json.load(open(H+'page/pal.json')).get('audit',1);A=max([A]+[v.get('a',1) for v in M.values()]);rv=lambda k:by[k].get('rv',1)
now=lambda k:M[k]['v'] if k in M and M[k].get('a',1)>=A and M[k]['rv']>=rv(k) else ''
mine=lambda k:k in E and len(E[k]['g'])==576 and E[k].get('rv',0)>=rv(k)
LOCK={k for k in by if now(k)!='fault' and (k in json.load(open(H+'saved/passed.json')) or mine(k) or now(k)=='ok')}
# the user's own drawings win over ours
for k in by:
    if mine(k) and by[k]['g']!=E[k]['g']:by[k].setdefault('z',by[k]['g']);by[k]['b']=by[k]['g'];by[k]['g']=E[k]['g']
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
            if 'z' in o and o['g']==r['g']:r['z']=o['z']
            if 'w' in o and o['g']==r['g']:r['w']=o['w']
            elif W and o['g']!=r['g']:r['w']=W
            o.clear();o.update(r)
        else:J.append(r);by[i['id']]=r
assert all(len(r['g'])==576 for r in J)
open(H+'page/icons.json','w').write('[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in J)+'\n]\n');print(len(J))
