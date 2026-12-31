# band.py <wav folder> <out.json>: where each boss's sounds sit, in Hz: the band that holds the middle 80% of what is heard (weighted for the ear, moves counted by length)
import sys,os,json,wave
import numpy as np
D,out=sys.argv[1:3];R={}
for k in sorted(os.listdir(D)):
    tot=np.zeros(4097)
    for f in os.listdir(os.path.join(D,k)):
        if '-am' in f: continue
        w=wave.open(os.path.join(D,k,f));x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768
        if w.getnchannels()==2:x=x.reshape(-1,2).mean(1)
        x=np.pad(x,(0,8192));win=np.hanning(8192)
        for i in range(0,len(x)-8192,4096):tot+=abs(np.fft.rfft(x[i:i+8192]*win))**2
    fr=np.fft.rfftfreq(8192,1/44100);f2=fr**2
    A=(12194**2*f2**2)/((f2+20.6**2)*np.sqrt((f2+107.7**2)*(f2+737.9**2))*(f2+12194**2))
    c=np.cumsum(tot*A**2);c/=c[-1];R[k]=[int(round(fr[np.searchsorted(c,q)],-1)) for q in(.1,.9)]
json.dump(R,open(out,'w'));print(R)
