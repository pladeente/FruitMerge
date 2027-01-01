"""python3 lines_js.py <out.js>: the lines, laid out as in lines.js"""
import sys,json
from lines import *
J=lambda D:'{\n'+',\n'.join(k+':'+json.dumps(v,ensure_ascii=False) for k,v in D.items())+'}'
open(sys.argv[1],'w').write("/* lou-bev-lines.js: what Lou and Bev say, laid out as in lines.js. Dee's own: the idea of LOUL.back and the name Lou O's U. Every other line is a suggestion */\nconst LOUL="+J(LOU)+";\nconst BEVL="+J(BEV)+";\n")
