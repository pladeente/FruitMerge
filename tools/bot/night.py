# Overnight item sweep (the user, 22 Dec): every setup in sAll.json with tools, actives and aimed Booms, in small chunks, least measured first, so it can stop at any time.
# python3 tools/bot/night.py <until, UTC, like 2026-12-22T21:00> [minutes this call may last, default 108] [runs a setup a chunk, 5] [setups a chunk, 40]
# State: tools/bot/night/res.json {setup:[[depth,win,err]..]} and night/sha (the commit measured: written by the first call, every later call keeps to it). Start afresh by deleting both.
import json,os,subprocess as P,sys,time,datetime as D,shutil,tempfile
B=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(os.path.dirname(B));N=B+'/night';os.makedirs(N,exist_ok=True)
end=D.datetime.fromisoformat(sys.argv[1]).replace(tzinfo=D.timezone.utc).timestamp();a=[float(x) for x in sys.argv[2:]]+[None]*3
end=min(end,time.time()+60*(a[0] or 108));runs=int(a[1] or 5);per=int(a[2] or 40);PORT='8140'
lock=tempfile.gettempdir()+'/overripe-night.pid'
if os.path.exists(lock):
    try:os.kill(int(open(lock).read()),0);sys.exit('already running')
    except (OSError,ValueError):pass
open(lock,'w').write(str(os.getpid()))
sf=N+'/sha'
if not os.path.exists(sf):open(sf,'w').write(P.check_output(['git','-C',R,'rev-parse','HEAD'],text=True).strip())
sha=open(sf).read().strip();W=tempfile.mkdtemp(prefix='night-')
P.run(f"git -C '{R}' archive {sha} | tar xf - -C '{W}' --exclude=art --exclude=music --exclude=docs",shell=True,check=True)
shutil.copy(B+'/rbot.js',W+'/tools/bot/rbot.js') # today's bot on the measured game (23 Dec: Wheel of Fortune crashed the older bot)
env=dict(os.environ,PORT=PORT,NODE_PATH=P.check_output(['npm','root','-g'],text=True).strip());srv=P.Popen(['node',W+'/tools/bot/srv.js'],env=env);time.sleep(1)
rf=N+'/res.json';res=json.load(open(rf)) if os.path.exists(rf) else {};res={k:[r for r in v if r[0] is not None] for k,v in res.items()};S=[dict(s,tools=True,aim=1) for s in json.load(open(W+'/tools/bot/sAll.json'))]
w=lambda s:len(res.get(s['name'],[]))/(5 if s['name']=='None' else 1) # the no-item baseline gets five times the runs
last=0;t0=time.time();n=0
try:
    while time.time()+last*1.1<end:
        t=time.time();c=sorted(S,key=w)[:per];json.dump(c,open(W+'/c.json','w'));o=W+'/o.json'
        if os.path.exists(o):os.remove(o)
        try:P.run(['node',W+'/tools/bot/rbot.js',W+'/c.json',str(runs),'4',o],env=env,stdout=P.DEVNULL,stderr=P.DEVNULL,timeout=1500)
        except P.TimeoutExpired:print('chunk timed out',flush=True)
        d=json.load(open(o)) if os.path.exists(o) else {};k=0
        for q,v in d.items():
            if q=='_err':print('page errors',v[:2],flush=True);continue
            for r in v:res.setdefault(q,[]).append([round(r['depth'],2) if r.get('depth') is not None else None,r.get('win',0),(r.get('err') or '')[:60]]);k+=1
        if not k:print('empty chunk',flush=True);time.sleep(20)
        json.dump(res,open(rf+'.tmp','w'),separators=(',',':'));os.replace(rf+'.tmp',rf);n+=k;last=time.time()-t
        print(D.datetime.now(D.timezone.utc).strftime('%H:%M'),'runs',sum(map(len,res.values())),'fewest',min(len(res.get(s['name'],[])) for s in S),flush=True)
finally:srv.kill();shutil.rmtree(W,ignore_errors=True);os.remove(lock)
print('stopped after',n,'runs in',round((time.time()-t0)/60),'min')
