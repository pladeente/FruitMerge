# Overnight, three bots on shared seeds (the user, 25 Dec): python3 tools/bot/night3.py <until, UTC, like 2026-12-24T21:00> [minutes this call may last, default 108]
# Plays the jobs of night3/plan.json in order, skips those already in night3/res.json, so it can stop and go on at any time. The plan is read again for every chunk: change it while it runs.
# plan.json: {"builds":{"new":<commit>,"old":<commit>},"jobs":[[build,item,skill,seed number],..]}. Items are the names in sAll.json. Always today's bot (rbot.js) on both builds.
# res.json: {build:{"item|skill":{seed:[depth,win,coins,boss of the last depth,jar 0 to 2,"charms at the end",error]}}}
import json,os,subprocess as P,sys,time,datetime as D,shutil,tempfile
B=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(os.path.dirname(B));N=B+'/night3'
end=D.datetime.fromisoformat(sys.argv[1]).replace(tzinfo=D.timezone.utc).timestamp();end=min(end,time.time()+60*float((sys.argv+[108])[2]))
lock=tempfile.gettempdir()+'/overripe-night3.pid'
if os.path.exists(lock):
    try:os.kill(int(open(lock).read()),0);sys.exit('already running')
    except (OSError,ValueError):pass
open(lock,'w').write(str(os.getpid()))
plan=lambda:json.load(open(N+'/plan.json'));W=tempfile.mkdtemp(prefix='night3-');srv=[];port={};SA={s['name']:s for s in json.load(open(B+'/sAll.json'))}
nm=P.check_output(['npm','root','-g'],text=True).strip();rf=N+'/res.json';res=json.load(open(rf)) if os.path.exists(rf) else {}
shutil.copy(B+'/rbot.js',W+'/rbot.js');shutil.copy(B+'/res-2026-12-23-items.json',W) # a copy, so the repo can be edited meanwhile
def build(b,sha):
    d=W+'/'+b;os.mkdir(d);P.run(f"git -C '{R}' archive {sha} | tar xf - -C '{d}' --exclude=art --exclude=music --exclude=docs",shell=True,check=True)
    port[b]=str(8141+len(port));srv.append(P.Popen(['node',d+'/tools/bot/srv.js'],env=dict(os.environ,PORT=port[b])));time.sleep(1)
rate=.2;n=0;t0=time.time()
try:
    while time.time()<end-60:
        pl=plan();todo=[j for j in pl['jobs'] if str(j[3]) not in res.get(j[0],{}).get(f'{j[1]}|{j[2]}',{})]
        if not todo:print('plan done',flush=True);break
        b=todo[0][0];k=min(200,int(rate*(end-time.time()-40)))
        if k<8:break
        c=[j for j in todo[:k] if j[0]==b];c.sort(key=lambda j:-j[2]) # the quick simple bot last: no worker waits long at the end
        if b not in port:build(b,pl['builds'][b])
        json.dump([dict(SA[i],name=f'{i}|{s}',skill=s,seeded=1,tools=True,aim=1,**{'from':x}) for _,i,s,x in c],open(W+'/c.json','w'));o=W+'/o.json'
        if os.path.exists(o):os.remove(o)
        t=time.time()
        try:P.run(['node',W+'/rbot.js',W+'/c.json','1','4',o],env=dict(os.environ,PORT=port[b],NODE_PATH=nm),stdout=P.DEVNULL,stderr=open(W+'/err','w'),timeout=2400)
        except P.TimeoutExpired:print('chunk timed out',flush=True)
        d=json.load(open(o)) if os.path.exists(o) else {};k=0
        for q,v in d.items():
            if q=='_err':
                with open(N+'/errors.txt','a') as f:f.write(''.join(f'{b} {m}\n' for m in v))
                print('page errors',len(v),v[0][:160],flush=True);continue
            for r in v:
                res.setdefault(b,{}).setdefault(q,{})[r['seed'][3:]]=[round(r['depth'],2) if r.get('depth') is not None else None,r.get('win',0),r.get('coins'),r.get('bs'),r.get('jar'),','.join(r.get('ch',[])),(r.get('err') or '')[:80]];k+=1
        if not k:print('empty chunk',open(W+'/err').read()[-300:],flush=True);time.sleep(20);continue
        json.dump(res,open(rf+'.tmp','w'),separators=(',',':'));os.replace(rf+'.tmp',rf);n+=k;rate=k/(time.time()-t)
        print(D.datetime.now(D.timezone.utc).strftime('%H:%M'),b,'runs',k,f'{rate:.2f}/s','left',len(todo)-k,'bad',sum(1 for v in d.values() for r in v if isinstance(r,dict) and r.get('err')),flush=True)
finally:
    for s in srv:s.kill()
    shutil.rmtree(W,ignore_errors=True);os.remove(lock)
print('stopped after',n,'runs in',round((time.time()-t0)/60),'min')
