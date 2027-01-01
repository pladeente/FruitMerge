import sys
from ui import *
import lou,bev,places
def lou1():
    a=places.lou_place();over(a,lou.rest(1),14,18);speech(a,154,29,94,27,30,(144,46))
    return final(a,[(165,20.2,8,'#fff3df','Lou'),(159,32,8,'#2a1a3a','Mind the seat, love.'),(159,41,8,'#2a1a3a','The redback was here first.')],sys.argv[1]+'/lou-1-meeting.png')
def bev1():
    a=places.bev_place();over(a,bev.rest(),6,13);speech(a,160,29,88,27,38,(150,46))
    return final(a,[(170,20.2,8,'#fff3df','Big Bev'),(165,32,8,'#2a1a3a','Lovely orchard, darl.'),(165,41,8,'#2a1a3a','Which bit am I eating?')],sys.argv[1]+'/bev-1-meeting.png')
lou1();bev1()
