import re,json
U={'1':'الكفاية النحوية','2':'الكفاية الإملائية','3':'الكفاية القرائية','4':'الكفاية الكتابية','5':'الكفاية الشفهية'}
def fix(s):
    s=s.replace('\u200f','').replace('\u200e','')
    s=re.sub(r'\.(pptx|pdf)$','',s); s=re.sub(r'\s*-\s*نا$','',s)
    s=re.sub(r'اختبار(?=[^ ])','اختبار ',s).replace('اختبار  ','اختبار ')
    s=s.replace('+',' و').replace('  ',' ').strip()
    s=re.sub(r'التعلم \(المنادى\)المتمايز','التعلم المتمايز',s); s=re.sub(r'المتمايز(\d+)',r'المتمايز \1',s); s=s.replace(' و ال',' وال')
    s=s.replace('القراءةومهاراتها','القراءة ومهاراتها').replace('إضافيه','إضافية')
    return s
ppt,ws=[],[]
for line in open('pending/units.tsv',encoding='utf-8'):
    path,name,fid=line.rstrip('\n').split('\t')
    if name.endswith('.pdf'): continue
    if not path:
        ppt.append({'t':'تجميعات القدرات (الجزء اللفظي)','id':fid,'k':'pptx','g':'القدرات','_o':(9,0,'')}); continue
    u,les=path.split(' / '); un=u.split('-')[0]; ln,lname=les.split('-',1); lname=fix(lname)
    if lname.startswith('دليل'): lname='التمهيد'
    n=fix(name)
    isws=bool(re.match(r'^(أوراق|ورقة|ورق)',n)) or any(w in n for w in ['بطاقة','البطاقة','قطعة الإملاء','جمل إملاء','تذكرة'])
    if isws:
        core=re.sub(r'^(أوراق|ورقة|ورق)\s*(\(ن\)|عمل)?\s*','',n).strip()
        core=re.sub(r'^(\d+)\s+(.*)$',r'\2 \1',core)
        t='ورقة نشاط: '+core
        if re.sub(r'^ال','',lname.split()[0]) not in core: t+=' – '+lname
        ws.append({'t':t,'id':fid,'k':'pptx','g':U[un],'_o':(int(un),int(ln),n)})
    else:
        m=re.match(r'^(\d+)-(.*)$',n)
        t=f'{m.group(2)} ({m.group(1)})' if m else n
        ppt.append({'t':t,'id':fid,'k':'pptx','g':U[un],'_o':(int(un),int(ln),n)})
for L in (ppt,ws):
    L.sort(key=lambda f:f['_o'])
    for f in L: del f['_o']
json.dump({'ppt':ppt,'worksheets':ws},open('pending/units.json','w'),ensure_ascii=False,indent=0)
print(len(ppt),len(ws))
for f in ppt[:12]+ws[:14]: print(f['g'],'|',f['t'])
