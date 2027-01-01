import sys
from ui import *
import lou,bev,places
def lou1():
    a=places.lou_place();over(a,lou.rest(),14,18);speech(a,156,29,97,27,30,(146,46))
    return final(a,[(167,20.2,8,'#fff3df','Lou'),(160,32,8,'#2a1a3a','Yoo-hoo! I\'m Lou, I run this loo.'),(160,41,8,'#2a1a3a','What can I flush for you?')],sys.argv[1]+'/lou-1-meeting.png')
def bev1():
    a=places.bev_place();over(a,bev.rest(),14,18);speech(a,160,29,88,27,38,(150,46))
    return final(a,[(170,20.2,8,'#fff3df','Big Bev'),(165,32,8,'#2a1a3a','Lovely orchard, darl.'),(165,41,8,'#2a1a3a','Which bit am I eating?')],sys.argv[1]+'/bev-1-meeting.png')
lou1();bev1()
