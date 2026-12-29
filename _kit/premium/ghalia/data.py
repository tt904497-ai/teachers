"""موقع الموجهة الطلابية غالية الظفيري: بنود groups.py، وكل الشواهد من فولدرها على الدرايف (نسخ مغطاة رفعناها)."""
import json,math,os
from PIL import Image,ImageOps,ImageStat
from groups import G
B='/home/claude/ghal/'
# ترتيب الملفات في لقطات الصور المصغرة (raw/s0, s1)
FL='1h8qEySZPXjr2ThzBAPspX2W0eUzR8qsg 167mjhJYpCg7QAOH_MTQM99W7YQ4k-jvj 17PZFrnfyuf9i5fpdEZPSBnsyfL9L-Jas 1q9Z4JbHG-h8yp9x2yGlSrV_KSnXZOxlW 1599mDXZbRRHd2dXE4j6c_KWzJ8i5bYyT 1dNkvTtAyDp85INFc4A-pYBU0IAKz2Zse 1iDY9xz2jpbJMNQqO9NZLB8SjE_fqTaNw - 15UbdqD5VQ6iw5RGCxlgVKotV_sFNlfyk 1wZUq7jeYhGzIDcgxlDEcPdf9Nnt_VyCK 1GuNDpBUBarcYwrjdnxPXfjaDb4FRfBJj 1chn_JQURk8VeWKOKy0UJCghql2Fkt-Pd 1BBgW15EzmGr4m_N3SRhcWaw4tGCYHgwy 1D2UzLyZjV9JEq8l4SNqAeAXhT6MNIDiq 1ZYDLvYRsbAebBwe1NBUezGI6BKWKpSj3 1s2OzKlzWwm-JDEsqYao2qlMkTyHdHWhk 1p0Uox8BUbcsg547ig0uj349FpY9wLMm- 1DgVkGjHetdamx1tAF8QDP1IskhYKJTni 1BwlD0VFqgwlM7eKKwRjzYKXg9qdnJrmM 1vgF3Xj6RIa4LoLsCRrghhsXJEbaElJJP 1pbxfObYGvhJgUELFnBiS2NoTA0ZuajBF 11mJXLsvmxpCDi8fM8HJrWX7MLe58RemF 1t--c02_LrJB3eJODaZtlm2dnRAcsFIIr 1dBu1w0E8oOPu6hP7UzOOKQrXh6nz3gu- 1ueek6QZ3hnu5p4xmp6Gt5tmi4Vw7IYPg 1-vLzghd65mIZuo4QErxmYAdBty3Nq0bx 1DpdSrO3w8gwwGvk9VVU_rnL1dHM4Kncp 1Oc7ZaQtK-nZ72bAMN4j00WW5ae0yfyQ5 1aprvSdbmiUutWFi5dOKWynGe3JWly5NR 1MYR5bpNT0gdpbdyQaPbn872wVFqssDzE 1Ce2dWFf0YFTGLdp2mRVHuP2UO7fZvK-c 1ZgLIFctavZG0v2DmimWoaMNZBYe5hi1k 1wSxrDe_G7T3BYNsdiOXegAIrHl9uo6BU 1LFOUCecSINJJTLuW_zBmI22oh52eiPq5 1J61INi3Ps_x7-ySwtvThV2grRe4sJpLY 1rHEujvFqqMhvPdFRpXL4Sq-j0yu61Oh5 10DLnrIchWvi7wDErRjRzjR4wTxJuithM 1L18KayBD9dHR66INFTvT95Q_WqzNpPof 1Tl11dfKlfmTFr_FJUycYgcVRvLHcGkdU 1CrxBrFAB5n1DhKyTr1_bE-hjny_zNMma 1aJyvYjkGpe6mOyt7blv9ULdy2cBbDvdL 12JXk2iqr2g3WWjQRtLa9CiiPgBNDcmcs 1BvBtE8ew30M4HTBC3kUfMbXGbfhzrs5Z'.split()
MAT='1XIi1PLkxsASDe5A9u2fthvmdTSOFrZVx'
F={}; used=set()
def dr(leaf,i,t,k='img',g=None,note=None,x=0):
    d=MAT if i=='mat' else FL[i]
    if x: assert d in used
    else: assert d not in used; used.add(d)
    F.setdefault(leaf,[]).append({a:b for a,b in dict(t=t,id=d,k=k,g=g,note=note,x=x).items() if b})
ID='حُجب رقم الهوية الوطنية.'; IDC='حُجب رقم الهوية الوطنية ومعرّف الشهادة.'; ST='حُجبت أسماء الطالبات حفاظًا على خصوصيتهن.'; MM='لم يُنشر كشف توقيع الأمهات لأن فيه أرقام جوالاتهن.'
dr('assign',0,'قرار تكليف الموجهة الطلابية (3/3/1448هـ)',note=ID)
dr('visits',1,'استمارة تبادل زيارات صفية: علوم الصف السادس (7/5/1448هـ)',note='حُجب اسم المعلمة المزارة وتوقيعها.')
dr('plc',2,'تقرير جلسة مجتمع التعلم المهني (1): استراتيجيات التعلم النشط داخل الصف')
m1='مجلس الأمهات الأول: الانضباط والحد من الغياب (24/3/1448هـ)'; m2='مجلس الأمهات الثاني: التحصيل الدراسي ودعم المتأخرات ورعاية الفائقات (29/5/1448هـ)'; m3='مجلس الأمهات الثالث: التوجيه المهني واكتشاف الميول (29/5/1448هـ)'
for i,t in ((3,m1),(4,m2),(5,m3)): dr('councils',i,t,note=MM)
dr('respect','mat','مطويتا الاحترام والتسامح من عمل طالبة',note='حُجب اسم الطالبة حفاظًا على خصوصيتها.'); dr('respect',6,'نشاط تلوين: مساعدة الزميلة')
dr('faith',8,'نشاط أركان الإسلام الخمسة (1)',note=ST); dr('faith',9,'نشاط أركان الإسلام الخمسة (2)'); dr('faith',10,'نشاط أركان الإسلام الخمسة (3)',note=ST); dr('faith',11,'نشاط خطوات صلاتي',note=ST)
dr('nation',12,'نشاط مهارات طموحة: المسجد النبوي وقطار الرياض ورمز العلم'); dr('nation',13,'نشاط مهارات طموحة: رمز العلم (1)'); dr('nation',14,'نشاط مهارات طموحة: رمز العلم (2)')
dr('calm',15,'ملصق مبادرة الثبات الانفعالي لدى طالبات المدارس'); dr('calm',18,'عرض المبادرة في الفصل (1)'); dr('calm',17,'عرض المبادرة في الفصل (2)'); dr('calm',16,'عرض المبادرة في الفصل (3)'); dr('calm',19,'فيديو توعوي: السلوك التوكيدي','vid')
dr('childline',20,'نشاط التعريف بخط مساندة الطفل 116111')
dr('career',5,m3,note=MM,x=1); dr('excel',4,m2,note=MM,x=1); dr('discipline',3,m1,note=MM,x=1); dr('rules',3,m1,note=MM,x=1); dr('remedial',4,m2,note=MM,x=1)
dr('reader',21,'ملصق مبادرة قارئتي المبدعة'); [dr('reader',22+i,f'أوراق عمل الفهم القرائي ({i+1})') for i in range(3)]
dr('reading',25,'كتيب «أقرأ وأفهم»',note=ST); [dr('reading',26+i,'قصة «%s» وأسئلتها'%t) for i,t in enumerate(('الأرنب الصغير والجزرة','النحلة النشيطة','رحلة إلى البحر','مكتبة المدرسة'))]
for i,t,n in ((30,'أسس ومبادئ التوجيه الطلابي (11 ساعة)',IDC),(31,'الأخلاقيات والمسؤوليات المهنية (6 نقاط)',ID),(35,'أدوات الذكاء الاصطناعي في منصة مدرستي (6 نقاط)',ID),(36,'تعزيز القيم الإسلامية والوسطية (6 نقاط)',ID),(37,'تعزيز الهوية الوطنية والتنوع الثقافي (6 ساعات)',IDC),(40,'مجتمعات التعلم المهنية (6 ساعات)',IDC),(41,'مهارات التحدث والقراءة (6 نقاط)',ID),(34,'الدليل الإرشادي لخطط الإخلاء والتمارين الفرضية (5 نقاط)',ID),(33,'الحصة التوعوية الأولى: ماذا تقدم لطلابك وكيف؟ (نقطة واحدة)',ID),(38,'دليل التوعية والسلامة للبيئة المدرسية (نقطة واحدة)',ID),(32,'الثمان الأولى للإسعافات الأولية (ساعتان)',None),(39,'ورشة الالتزام (ساعتان)',None),(42,'سياسات حوكمة البيانات (ساعتان)',None)): dr('growth',i,t,note=n)
assert used==(set(FL)-{'-'})|{MAT},(set(FL)-{'-'})-used
li=lambda *a:'<ul>'+''.join(f'<li>{x}</li>' for x in a)+'</ul>'
TXT={'cv':'<div class="txt"><div class="cards"><div><b>العمل الحالي</b>موجهة طلابية<br>بتكليف من 3/3/1448هـ لمدة عام دراسي</div><div><b>المدرسة</b>الابتدائية الثانية بالشعبة (بنات)</div><div><b>الجهة</b>مكتب التعليم برفحاء<br>الإدارة العامة للتعليم بمنطقة الحدود الشمالية</div></div><h3>المبادرات</h3>'+li('مبادرة الثبات الانفعالي لدى طالبات المدارس.','مبادرة قارئتي المبدعة.')+'<h3>من التطوير المهني</h3>'+li('أسس ومبادئ التوجيه الطلابي، المعهد الوطني للتطوير المهني التعليمي (11 ساعة).','الأخلاقيات والمسؤوليات المهنية، المعهد الوطني للتطوير المهني التعليمي.','مجتمعات التعلم المهنية، المعهد الوطني للتطوير المهني التعليمي (6 ساعات).')+'</div>',
'vision':'<div class="txt"><div class="vbox"><h3>هدف التكليف</h3><p>تقديم الدعم النفسي للطالبة لتفهم ذاتها، وتعرف قدراتها، وتنمّي إمكاناتها، وتتمكن من حل مشكلاتها، وتحقق التوافق النفسي والاجتماعي والتربوي.</p></div></div>'}
S=[]; GG=[]
for g,t,i,ls in G: GG.append([g,t,i,[l[0] for l in ls]]); S+=[[k,n,None,ic] for k,n,ic in ls]
assert set(F)<={s[0] for s in S}
os.makedirs(B+'build',exist_ok=True); json.dump(dict(S=S,G=GG,F=F,TXT=TXT),open(B+'build/data.json','w'),ensure_ascii=False)
sh=[Image.open(f'{B}raw/s{n}.jpg').convert('RGB') for n in (0,1)]; K=1529/1552
def cell(i): p,j=divmod(i,24); x,y=j%8*192*K,j//8*256*K; return sh[p].crop((round(x)+2,round(y)+2,round(x+189*K)-2,min(784,round(y+252*K)-2)))
L=[f for v in F.values() for f in v if not f.get('x')]; w,h,cols=120,160,9; Sp=Image.new('RGB',(cols*w,math.ceil(len(L)/cols)*h),'white'); mp={}
for n,f in enumerate(L):
    im=Image.open(B+'raw/mat.jpg').convert('RGB').crop((0,0,962,768)) if f['id']==MAT else cell(FL.index(f['id']))
    im=ImageOps.fit(im,(w,h),Image.LANCZOS,centering=(.6,.12)); Sp.paste(im,(n%cols*w,n//cols*h)); mp[f['id']]=[n,round(ImageStat.Stat(im.convert('L')).mean[0])]
Sp.save(B+'build/mosaic.webp',quality=78,method=6); json.dump(dict(w=w,h=h,cols=cols,m=mp),open(B+'build/tiles.json','w')); Sp.save(B+'M.png')
print(len(L),'شاهد',len(S),'بند فرعي',os.path.getsize(B+'build/mosaic.webp')//1024,'KB')
