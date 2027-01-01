"""packs drawn frames into the game's file (tools/tygar/pack.py): colours by letter, rows run-length, each row stored once"""
import sys,os
sys.path.insert(1,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../tools/tygar'))
import importlib.util
_s=importlib.util.spec_from_file_location('tpack',os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../tools/tygar/pack.py'));_m=importlib.util.module_from_spec(_s);_s.loader.exec_module(_m)
pack,patch,J=_m.pack,_m.patch,_m.J
