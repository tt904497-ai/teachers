import subprocess
D=[5,5,7,9,7,8,7,10,7,8,8,7,11,9,5,8,8,8,4,7,9,12,5]
X=0.5
args=['ffmpeg','-y','-v','error']
for i,d in enumerate(D):
    args+=['-loop','1','-framerate','30','-t',str(d+(X if i<len(D)-1 else 0)),'-i',f'f{i:02d}.png']
fc=[]; prev='[0:v]'; off=0
for i in range(1,len(D)):
    off+=D[i-1]
    out=f'[v{i}]'
    fc.append(f'{prev}[{i}:v]xfade=transition=fade:duration={X}:offset={off-X+X*0:.2f}{out}')
    prev=out
# offsets: each input i (except last) has length D[i]+X; cumulative output length after k xfades = sum(D[:k]) + X
fc=[]; prev='[0:v]'; acc=D[0]+X
for i in range(1,len(D)):
    off=acc-X
    fc.append(f'{prev}[{i}:v]xfade=transition=fade:duration={X}:offset={off:.2f}[v{i}]'); prev=f'[v{i}]'
    acc=off+D[i]+(X if i<len(D)-1 else 0)
fc.append(f'{prev}format=yuv420p[out]')
args+=['-filter_complex',';'.join(fc),'-map','[out]','-c:v','libx264','-preset','veryfast','-crf','20','-r','30','-movflags','+faststart','tmp_tutorial.mp4']
subprocess.run(args,check=True); print('total',acc)
