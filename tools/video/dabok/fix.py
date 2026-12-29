# 어제(12/28) 6번 마케창이 지은 다복 새해 카드 영상(720×1280 · 28초)에서 차례 번호 ①~⑦만 지움 · 그 밖의 화면은 그대로
import os,subprocess,sys,numpy as np
src,out=sys.argv[1:3]; W,H,F=720,1280,30
T=out+'.raw'; subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-f','rawvideo','-pix_fmt','rgb24',T],check=True)
v=np.memmap(T,np.uint8,'r+').reshape(-1,H,W,3); n=len(v)     # 크기가 커서 파일에 두고 읽음
X0,X1,Y0,Y1=30,691,222,352                      # 알림 상자
g=np.stack([v[i,250:335,158:460].mean(2) for i in range(n)])      # 글 자리
d=np.abs(g[1:]-g[:-1]).mean((1,2)); cut=[i+1 for i in np.where(d>4)[0]]
st=[]                                           # 글이 바뀌는 때
for c in cut:
    if not st or c-st[-1]>25: st.append(c)
print('바뀌는 때',[round(float(c)/F,2) for c in st])
ends=st[1:]+[n]; k=0
for a,b in zip(st,ends):
    if k==7: break
    k+=1; still=v[(a+min(b,a+60))//2+8,Y0:Y1,X0:X1].copy()
    r=slice(248-Y0,298-Y0); row=still[r].copy()
    s=206-X0; e=160-X0; w=660-206
    still[r,e:e+w]=row[:,s:s+w]
    v[a:b,Y0:Y1,X0:X1]=still
    m=(a+min(b,a+60))//2+8; q=slice(208,362); z=slice(10,712)      # 바뀔 때 상자가 커지는 0.6초는 둘레까지 가만히 둠
    ring=v[m,q,z].copy(); v[a:a+18,q,z]=ring
    print(k,round(a/F,2),round(b/F,2)); last=(a,b)
# 끝: 상자가 사라지는 0.3초는 앞뒤 화면을 겹쳐 넘김
b=last[1]; p,q=b-1,min(b+8,n-1); A,Z=v[p].astype(float),v[q].astype(float)
for i in range(p,q+1): t=(i-p)/(q-p); v[i]=(A*(1-t)+Z*t).astype(np.uint8)
o=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(F),'-i','-','-c:v','libx264','-crf','14','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
[o.stdin.write(v[i].tobytes()) for i in range(n)]; o.stdin.close(); o.wait(); os.remove(T)
