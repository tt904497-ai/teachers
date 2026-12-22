import json,re,sys
SHEET=sys.argv[1] if len(sys.argv)>1 else '__SHEET__'
SCRIPT=sys.argv[2] if len(sys.argv)>2 else (open('script_url.txt').read().strip() if __import__('os').path.exists('script_url.txt') else '__SCRIPT__')
old=open('tpl.html').read()
sblock=old[old.index('const S = ['):old.index('];',old.index('const S = ['))]
S=[list(m) for m in re.findall(r"\['(\w+)','([^']*)',(?:'([^']*)'|null)\]",sblock)]
KI={'home':'بيت','cv':'بطاقة','vision':'عين','intro':'كتاب','goals':'هدف','edugoals':'علم','charter':'ميزان','growth':'نمو','visits':'أشخاص','thanks':'وسام','knowledge':'فكرة','curr':'قائمة','qudrat':'عقل','enrich':'لمعة','extra':'كأس','calendar':'تقويم','schedule':'ساعة','subjgoals':'دقة','skills':'لغز','dist':'طبقات','plans':'خطة','ppt':'عرض','worksheets':'ورقة عمل','tests':'رسم بياني','waiting':'انتظار','students':'تخرج','conclusion':'إنجاز'}
KI['achieve']='ميدالية'
i=[s[0] for s in S].index('students')+1
S.insert(i,('achieve','إنجازات الطالبات','ملفات إنجاز الطالبات وأعمالهن المتميزة.'))
S=[[k,t,(l or None),KI[k]] for k,t,l in S]
F=json.load(open('files.json'))
for k in F:
    for f in F[k]: f['t']=re.sub(r' \(\d+\)$','',f['t'])
TH=json.load(open('pending/thanks.json'))
F['thanks']=[{'t':x['t'],'src':x['src'],'k':'img','id':''} for x in TH]
F['achieve']=[{'t':'ملف إنجاز الطالبة جنى علي الصفحي – ثاني ثانوي (موهبة)','src':'students/jana.pdf','th':'students/jana.jpg','k':'pdf','id':''},
 {'t':'ملف إنجاز الطالبة لمى نواف العنزي – ثاني ثانوي','u':'https://www.canva.com/design/DAHcq2m_Ggk/xEQT1vpYiQDNbzDOyx7hdw/view?embed','k':'canva','id':''}]
UN=json.load(open('pending/units.json'))
G='الاختبار النهائي ونتائج الفترة الأولى 1448هـ'
F['tests']=[{'t':'نموذج إجابة الاختبار النهائي (الدور الأول) – الفترة الأولى','src':'tests/final-exam-p1.pdf','th':'tests/final-exam-p1.jpg','k':'pdf','id':'','g':G},
 {'t':'تحليل نتائج الطالبات – الثاني ثانوي – الفترة الأولى','src':'tests/results-analysis-p1.pdf','th':'tests/results-analysis-p1.jpg','k':'pdf','id':'','g':G},
 {'t':'درجات الطالبات حسب الفصول – الفترة الأولى','src':'tests/grades-p1.pdf','th':'tests/grades-p1.jpg','k':'pdf','id':'','g':G}]+F['tests']
F['knowledge']=F['knowledge']+[{'t':'إعداد ملزمة القدرات (القسم اللفظي) لطالبات المرحلة الثانوية','id':'1SdMV_vesi3lzISX19OsxronmQUoCBXAw','k':'pdf'},{'t':'ملزمة الكفايات اللغوية (2-1) – الصف الثاني الثانوي','src':'knowledge/kafayat-2-1.pdf','th':'knowledge/kafayat-2-1.jpg','k':'pdf','id':''}]
F['ppt']=UN['ppt']; F['worksheets']=UN['worksheets']
from remap import remap
GR,LV,NF,left=remap(F); assert not left, left
S=[['home','الرئيسية',None,'بيت']]+LV; F=NF
json.dump({'S':S,'F':F,'G':GR},open('defaults.json','w'),ensure_ascii=False)
P=json.load(open('tpl_parts.json'))
t=open('tpl2.html').read()
qr=re.search(r'data:image/png;base64,[A-Za-z0-9+/=]+',open('/home/claude/ahlam-1448/index.html').read()).group(0)
t=(t.replace('__SHEET__',SHEET).replace('__SCRIPT__',SCRIPT).replace('__ICONS__',open('icons_ar.json').read()).replace('__SECTIONS__',json.dumps(S,ensure_ascii=False))
    .replace('__FILES__',json.dumps(F,ensure_ascii=False)).replace('__TXT__',P['TXT']+'\nTXT.code='+open('code_html.json').read()+';').replace('__GROUPS__',json.dumps(GR,ensure_ascii=False)).replace('__QR__',qr))
open('index.html','w').write(t); print(len(S),sum(len(v) for v in F.values()),len(t))
