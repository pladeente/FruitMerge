import sys,importlib
from kit import *
mods=sys.argv[1].split(',');out=sys.argv[2];only=sys.argv[3].split(',') if len(sys.argv)>3 else None
for m in mods:
    if m:importlib.import_module(m)
ids=only or list(ALL);seal();check(ids);save('done.json');sheet(ids,out,int(sys.argv[4]) if len(sys.argv)>4 else 8,6 if len(ids)>12 else 5)
