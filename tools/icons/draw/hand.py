# half(rows, map): a front view by hand: 12 letters a row, mirrored, the right side one tone darker through the map
from kit import *
def half(t,mp):
    for y,r in enumerate(t.split()):
        if len(r)!=12:print('HALF ROW',y,len(r),r)
        for x,c in enumerate(r[:12]):G[y][x]=c;G[y][23-x]=mp.get(c,c)
