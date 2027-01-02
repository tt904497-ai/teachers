"""أعمال 1445 و1446 من الموقع القديم: قص وتمويه الوجوه وأسماء الطالبات. الإحداثيات نسب مئوية."""
import glob,os,shutil,subprocess
from PIL import Image,ImageDraw,ImageFilter,ImageOps
os.chdir('/home/claude/samira/old'); shutil.rmtree('o',ignore_errors=True); os.makedirs('o')
D='/tmp/claude-tool-results/ec6101a0-ab16-5890-8c02-69e9e0732c81/'
def op(s): return ImageOps.exif_transpose(Image.open(s)).convert('RGB')
def blur(im,shapes,cell=45,ell=False):
    """تمويه قوي لا يُسترجع: تصغير شديد ثم تكبير"""
    W,H=im.size; s=max(6,W//cell); b=im.resize((max(1,W//s),max(1,H//s)),Image.BOX).resize((W,H),Image.BICUBIC).filter(ImageFilter.GaussianBlur(s*.6)); m=Image.new('L',im.size); d=ImageDraw.Draw(m)
    for q in shapes:
        if isinstance(q[0],tuple): d.polygon([(x*W/100,y*H/100) for x,y in q],fill=255)
        else: (d.ellipse if ell else d.rectangle)([q[0]*W/100,q[1]*H/100,q[2]*W/100,q[3]*H/100],fill=255)
    return Image.composite(b,im,m.filter(ImageFilter.GaussianBlur(W/500)))
def crop(im,c): W,H=im.size; return im.crop((int(c[0]*W/100),int(c[1]*H/100),int(c[2]*W/100),int(c[3]*H/100)))
def sv(im,n): im.save(f'o/{n}.jpg',quality=92)
def P(b): return sorted(glob.glob(f'hi/{b}-*.jpg'),key=lambda f:int(f.split('-')[-1][:-4]))
# ---- 1446: السبورة (بلا تكرار) ----
k=0
def show(im):
    global k; k+=1; sv(im,f'show-{k:02d}')
MASK={'46_show1-01':[[(14,29),(30,25),(30,80),(12,78)]],'46_show1-02':[[(5,48.5),(14,47),(14,80),(5,78.5)]]}
for b,ns in (('46_show1',[1,2,4,5,6,7,8,9,10,11,12,13,14,15]),('46_show2',[1,2,3,5,6,7,8,9,14,17,19,24])):
    for n in ns:
        f=f'{b}-{n:02d}'; im=op(f'hi/{f}.jpg')
        if f in MASK: im=blur(im,MASK[f])
        show(im)
for n in (22,25,26): show(crop(op(f'hi/46_show2-{n}.jpg'),(1.5,11,98.5,77)))
# ---- 1446: إذاعة الصدقة (اسم طالبة في الصفحة 3) + بطاقات الصدقة + مسابقة جدول الضرب ----
subprocess.run('pdftoppm -r 130 -jpeg 46_rad1.pdf hi/46_rad1',shell=True,check=True)
for i,f in enumerate(P('46_rad1')):
    im=op(f)
    if i==2: ImageDraw.Draw(im).rectangle([int(c*im.size[j%2]/100) for j,c in enumerate((18,78,37.5,83))],fill=(255,255,255))
    sv(im,f'rad1-{i+1}')
B=D+'mcp-remote-browser-blob-'
for i,(f,q) in enumerate((('1798900766828-6iw7mp-fa849f3c',[[28,91,60,98],[68,80,100,87]]),('1798900766830-8lm7v6-ae2a57f5',[[0,58,2,60],[30,80,72,92],[86,28,100,92],[47,27,52.5,48]]),('1798900766831-4z4peh-6a665665',[[0,70,76,84]]))): sv(blur(op(B+f+'.jpg'),q,90),f'sad-{i+1}')
im=crop(op(B+'1798901217767-be8f0y-239e92ff.jpg'),(32.5,0,67.5,77.5)); sv(blur(im,[[0,77,52,100],[52,98,100,100]],30),'mult')
# ---- 1445: الرياضيات باللعب، من فيديو المدرسة ----
for i,f in enumerate(('1798901346047-57iiq1-b5e3926d','1798901354661-c2oy0o-60cecd44')): sv(crop(op(B+f+'.jpg'),(32.5,0,67.5,78)),f'play-{i+1}')
# ---- 1445: إكسبو 2030، قص على البطاقات فقط ----
X=[('45_radio-01',(1,1,49.3,99),[[36,87.2,100,92.3]],None),('45_radio-10',(20,38,70,70),[[43,67.3,70,71.8]],(0,5,100,100)),('45_radio-07',(15,25,70,55),[[25,68.5,53,77.5]],(0,12,100,100)),('45_radio-04',(20,45,75,80),[[22,75.5,63,81]],(0,4,100,100)),('45_radio-06',(20,35,75,62),[[20,70,42,75]],(0,8,100,100)),('45_radio-03',(25,30,70,55),[[40,59,61,63.8]],None),('45_radio-08',(20,45,75,62),[[48,65.5,62,73]],None),('45_radio-02',(0,20,78,62),[],None),('45_radio-05',(0,0,100,62),[],None)]
for i,(f,c,q,c2) in enumerate(X):
    im=crop(op(f'hi/{f}.jpg'),c)
    if q: im=blur(im,q,40)
    if c2: im=crop(im,c2)
    sv(im,f'expo-{i+1}')
for i,(f,c) in enumerate((('45_extra-1',(35,0,100,62)),('45_extra-2',(15,31,80,59)),('45_extra-7',(0,10,100,88)),('45_extra-9',(0,18,100,97)))): sv(crop(op(f'hi/{f}.jpg'),c),f'class-{i+1}')
im=op('hi/45_trip-1.jpg'); im=blur(im,[[10,1,100,21]],22); sv(blur(im,[[59,38,92,72],[44,17,72,42],[24,18,47,39],[77,13,99,31],[0,50,14,62]],20,True),'trip')
# ---- 1445: هدايا التكريم وحصة عن بُعد ----
def fr(v,t,n,c=(0,2,100,98),q=None):
    subprocess.run(['ffmpeg','-v','error','-nostdin','-y','-ss',str(t),'-i',f'v/{v}.mp4','-frames:v','1','/tmp/fr.png'],check=True); im=crop(Image.open('/tmp/fr.png').convert('RGB'),c)
    if q: im=blur(im,q,30)
    sv(im.resize((im.width*2,im.height*2),Image.LANCZOS),n)
fr('hon10',1,'gift-1',q=[[0,45,62,72]]); fr('hon10',15,'gift-2'); fr('hon10',19,'gift-3',q=[[0,34,36,58],[0,56,12,70]]); fr('hon10',37,'gift-4',q=[[86,40,100,98]])
fr('hon08',10.5,'remote',(0,8,100,62))
for i,f in enumerate(('1798900907239-4qhx37-3400b1e3','1798900907228-jddsqn-7698a4ac','1798900907059-snqr0g-5b406ae1','1798900907099-wxa8gt-54f76864','1798900907047-rn618q-0a8088eb')): sv(op(D+'mcp-Google_Drive-blob-'+f+'.jpg'),f'treat-{i+1}')
# ---- 1445: ترتيب الصفحات، وحذف صفحتي أسماء الطلاب من الاختبارات ----
for i,n in enumerate((1,2,3,5,11,4,8,6,7,9,10,14,12,13,17,15,16)): shutil.copy(f'hi/45_prod-{n:02d}.jpg',f'o/prod-{i+1:02d}.jpg')
for i,n in enumerate([2]+list(range(4,27))): shutil.copy(f'hi/45_ws-{n:02d}.jpg',f'o/ws-{i+1:02d}.jpg')
for i,n in enumerate((7,6,1,8,5,2)): shutil.copy(f'hi/45_tests-{n}.jpg',f'o/tests-{i+1}.jpg')
subprocess.run("ffmpeg -v error -nostdin -y -i v/rad02.mp4 -i v/rad05.mp4 -filter_complex '[0:v]fps=25,scale=848:480,setsar=1[a];[1:v]fps=25,scale=848:480,setsar=1[b];[a][b]concat=n=2:v=1[o]' -map '[o]' -an -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -movflags +faststart o/corner.mp4",shell=True,check=True)
print(len(os.listdir('o')))
