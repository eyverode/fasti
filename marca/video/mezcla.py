# python mezcla.py <effects folder (sfx-library/sounds)> <song> <out.wav>: 120 beats a minute, so every gesture of film.html is on the grid.
# While nobody agrees on the time the song is heard from the next room; it opens with the calendar, at 5 s.
import subprocess as s,sys,glob,numpy as np
from scipy.signal import butter,sosfilt
fx,song,dest=sys.argv[1:4]; SR=48000; D=22; N=SR*D; T=np.arange(N)/SR; HERE='../../publico/son/'
def load(f): return np.frombuffer(s.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
u=lambda a,b:np.clip((T-a)/(b-a),0,1); flt=lambda k,f,x:sosfilt(butter(3,f,k,fs=SR,output='sos'),x,axis=0)
m=load(song); m/=np.abs(m).max()
mono=m[:SR*80].mean(1); e=np.array([np.abs(np.fft.rfft(mono[i:i+1024]*np.hanning(1024))) for i in range(0,len(mono)-1024,240)]); o=np.maximum(0,np.diff(np.log1p(e*20),axis=0)).sum(1); low=np.maximum(0,np.diff(np.log1p(e[:,1:4].sum(1)*20)))
def beats(b,p): i=((p+np.arange(int(74/(60/b)))*60/b)*200).astype(int); return i[i<len(o)-2]
bpm,ph=max(((b,p) for b in np.arange(119,121,.05) for p in np.arange(0,60/b,.01)),key=lambda q:sum(o[beats(*q)+d].sum() for d in(-1,0,1)))
i=beats(bpm,ph); bar=max(range(4),key=lambda k:low[i[k::4]].sum()+low[i[k::4]-1].sum()); beat=60/bpm
start=ph+(bar+4*7)*beat-5; print('bpm',round(float(bpm),2),'phase',round(float(ph),2),'bar',bar,'song from',round(float(start),2))
y=m[int(start*SR):int(start*SR)+N].copy()
room=flt('low',420,y)*.8; k=u(4.9,5.02)[:,None]; x=room*.55*(1-k)+y*k
ai=(u(13.9,14.1)*(1-u(16.45,16.5)))[:,None]; x=x*(1-ai)+flt('low',900,y)*.8*ai            # it holds its breath while the sentence is written
x*=(1-.93*u(4.55,4.62)*(1-u(4.98,5)))[:,None]; x*=(1-.9*u(16.2,16.25)*(1-u(16.48,16.5)))[:,None]
x*=(.3*(1-u(20.6,21.9)**1.4))[:,None]*u(0,.3)[:,None]
def put(f,t,db,tone=1,pan=0,dur=None):
    f=sorted(glob.glob(f if f.startswith(HERE) else f'{fx}/{f}'))[0]; a=load(f); 
    if tone!=1: n=int(len(a)/tone); a=np.stack([np.interp(np.arange(n)*tone,np.arange(len(a)),a[:,c]) for c in(0,1)],1)
    a/=np.abs(a).max()+1e-9; p=int(np.argmax(np.abs(a).max(1)>.5)); a=a[max(0,p-int(.06*SR)):]; p=min(p,int(.06*SR))
    if dur: a=a[:int(dur*SR)]
    q=min(len(a),SR//50); a[-q:]*=np.linspace(1,0,q)[:,None]; i=int(t*SR)-p; j=max(0,-i); a=a[j:]; i=max(0,i); a=a[:N-i]; x[i:i+len(a)]+=a*10**(db/20)*np.array([1-max(0,pan),1+min(0,pan)])
POP='pops/*Mouth_Pop*'; CLOTH='paper_foley/mixkit__cloth-slide-out*'; PAPER='paper_foley/mixkit__paper-slide*'; KEY='clicks/mixkit__typewriter-soft-click*'
for n,t in enumerate([1,1.75,2.25,2.75,3.25,3.625,4]): put(POP,t+.06,-15+n*.8,1+.07*n,-.4 if n%2==0 else .4)
for n in range(9): put(HERE+'tic.mp3',n*.5,-20,1 if n%2 else .9)
put(CLOTH,5.05,-11); [put(PAPER,5.3+n*.12,-24,1+.06*n,-.5+n*.25,.2) for n in range(5)]
for n in range(13): put(KEY,6.05+n*1.2/13,-19+(n%3),.96+.04*(n%4))
put(HERE+'madera.mp3',8.08,-7); [put(HERE+'tic.mp3',8.1+n*.08,-19,1+.03*n) for n in range(7)]
put(CLOTH,10.2,-13,.85); put(PAPER,10.95,-14)
[put(HERE+'tic.mp3',11.62+1.25*(.5-.5*np.cos(np.pi*n/12)),-16,1.05,-.3 if n%2 else .3) for n in range(13)]; put(HERE+'madera.mp3',13,-11,1.1)
put(PAPER,14.1,-15); put(POP,14.32,-14,.9,.4)
for n in range(22): put(KEY,14.32+n*1.42/22,-19+(n%3),1+.04*(n%4),.3)
put(HERE+'madera.mp3',16.55,-9,.9); put(HERE+'campana.mp3',17.12,-6)
put(CLOTH,18.6,-12,.8); put('impacts/cc0_stamp-thud*',18.95,-9); put(HERE+'madera.mp3',19.05,-13,1.2); put(HERE+'tic.mp3',19.55,-17); put(HERE+'tic.mp3',20,-17,1.1)
put(CLOTH,21.62,-19,1.2)
x=np.tanh(x*1.05); x*=.92/np.abs(x).max()
p=s.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar',str(SR),dest],input=x.astype(np.float64).tobytes()); print('ok' if p.returncode==0 else 'fallo')
