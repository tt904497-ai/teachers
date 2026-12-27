# إيقاع دف خفيف ومؤثرات مولدة حسابيًا، بلا موسيقى ولا عينات من الخارج
import numpy as np,json,sys,wave
from scipy.signal import butter,lfilter,fftconvolve
SR=48000; R=np.random.default_rng(3)
def bp(x,a,b): B,A=butter(2,[a/(SR/2),b/(SR/2)],'band'); return lfilter(B,A,x)
def lp(x,a): B,A=butter(2,a/(SR/2)); return lfilter(B,A,x)
T=lambda d: np.arange(int(d*SR))/SR
def dum(g=1): t=T(.42); f=88+70*np.exp(-t*42); return g*(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9.5)+.25*lp(R.normal(size=t.size),900)*np.exp(-t*60))
def tek(g=1): t=T(.16); return g*(.5*bp(R.normal(size=t.size),1300,3800)*np.exp(-t*48)+.35*np.sin(2*np.pi*410*t)*np.exp(-t*55))
def tone(fs,d,k,h=.25): t=T(d); return sum(np.sin(2*np.pi*f*t)+h*np.sin(4*np.pi*f*t) for f in fs)*np.exp(-t*k)/len(fs)
def noise(d,a,b,env): t=T(d); return bp(R.normal(size=t.size),a,b)*env(t/d)
def sweep(d,f0,f1,k): t=T(d); f=f0*(f1/f0)**(t/d); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*np.clip(t/d,0,1))**k
def bub():
    o=np.zeros(int(1.4*SR))
    for i in range(12):
        x=.28*sweep(.09,float(R.uniform(260,420)),float(R.uniform(700,1100)),.8); k=int(i*.1*SR); o[k:k+x.size]+=x
    return o
S={'hit':lambda: np.concatenate([dum(1.25),np.zeros(100)]),
 'thud':lambda: .8*dum(.8)[:int(.25*SR)],
 'swoosh':lambda: .75*noise(.55,350,3200,lambda u:np.sin(np.pi*u)**2),
 'paper':lambda: .55*noise(.2,1800,7500,lambda u:(np.sin(np.pi*u)**1.5)*(1+.6*np.sin(u*70))),
 'tap':lambda: .55*tone([1250],.05,90)+0,
 'tick':lambda: .45*tone([1760],.09,55),
 'dot':lambda: .28*tone([float(R.choice([660,740,880,990]))],.09,45),
 'pop':lambda: .6*sweep(.11,320,900,.7),
 'ding':lambda: .5*tone([1046.5,1568],.7,6.5,.12),
 'beep':lambda: .3*tone([1960],.12,10,.05)*np.minimum(1,T(.12)*200),
 'rise':lambda: .22*sweep(1.3,260,820,1),
 'bubble':lambda: bub()}
def make(sfx,dur,end,out,bpm):
    n=int(dur*SR); m=np.zeros(n+SR*2)
    def put(t,x,g=1): i=int(max(0,t)*SR); m[i:i+x.size]+=g*x[:max(0,m.size-i)]
    b=30/bpm; pat=[('d',1),0,('t',.7),0,('d',.55),('d',.8),('t',.75),('t',.32)]; k=0; t=.62
    while t<end+.25:
        p=pat[k%8]
        if p: put(t,dum(p[1]*.34) if p[0]=='d' else tek(p[1]*.42))
        k+=1; t+=b
    for tt,nm,g in sfx: put(tt,S[nm](),g*.62)
    put(end+.75,dum(.9)); put(end+1.25,tek(.5))
    ir=lp(R.normal(size=int(.9*SR)),4200)*np.exp(-T(.9)*5.2); ir/=np.sqrt((ir**2).sum()); m=m+.16*fftconvolve(m,ir)[:m.size]; m=m[:n]; m[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR)); m=np.tanh(m*1.15)*.86
    d=int(.012*SR); st=np.stack([m,.93*m+.07*np.concatenate([np.zeros(d),m[:-d]])],1)
    w=wave.open(out,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32000).clip(-32767,32767).astype('<i2').tobytes()); w.close()
