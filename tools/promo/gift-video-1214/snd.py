import numpy as np, wave
sr=44100; D=12.5; y=np.zeros(int(sr*D))
def bell(t0,f,amp=.25,dec=1.6):
  n=int(sr*2.5); tt=np.arange(n)/sr
  s=sum(a*np.sin(2*np.pi*f*m*tt) for m,a in [(1,1),(2.01,.45),(3.02,.22),(4.2,.12)])*np.exp(-tt*dec)*amp
  s*=np.minimum(1,tt/0.004)
  i=int(t0*sr); j=min(len(y),i+n); y[i:j]+=s[:j-i]
def spark(t0,base=1568):
  for k,f in enumerate([1.0,1.26,1.5,2.0,2.52]): bell(t0+k*0.045,base*f,.07,4)
# 은은한 바닥 화음
tt=np.arange(len(y))/sr
pad=sum(np.sin(2*np.pi*f*tt)*.03 for f in [261.6,329.6,392.0,523.3])*np.minimum(1,tt/1.5)*np.minimum(1,(D-tt)/1.5)
y+=pad*(0.6+0.4*np.sin(2*np.pi*0.25*tt))
bell(0.62,196,.14,6); spark(0.7,1318)
spark(2.05,1318); bell(3.45,523.3,.16); bell(3.45,659.3,.13); bell(3.45,784,.12); spark(3.5,1568)
for i,f in enumerate([523.3,587.3,659.3,784,880,1046.5]): bell(5.2+i*.22+.1,f,.09,3)
bell(8.15,392,.14); bell(8.15,587.3,.11); bell(8.2,784,.1)
spark(9.7,1760); bell(11.0,1200,.08,25)
y=y/np.max(np.abs(y))*0.8
w=wave.open('snd.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
