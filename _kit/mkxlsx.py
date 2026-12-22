import json
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
D=json.load(open('defaults.json')); S,F,GR=D['S'],D['F'],D['G']
GT={k:g[1] for g in GR for k in g[3]}
icons=json.load(open('icon_names.json'))
wb=Workbook()
HF=PatternFill('solid',fgColor='0A3F3D'); HFont=Font(bold=True,color='FFFFFF',size=12,name='Arial')
B=Font(name='Arial',size=11); thin=Side(style='thin',color='D5E3E1')
def sheet(ws,headers,widths):
    ws.sheet_view.rightToLeft=True; ws.freeze_panes='A2'
    ws.append(headers)
    for i,(h,w) in enumerate(zip(headers,widths),1):
        c=ws.cell(1,i); c.fill=HF; c.font=HFont; c.alignment=Alignment(horizontal='center',vertical='center')
        ws.column_dimensions[c.column_letter].width=w
    ws.row_dimensions[1].height=26
def body(ws):
    for row in ws.iter_rows(min_row=2):
        for c in row: c.font=B; c.alignment=Alignment(vertical='center',wrap_text=True,horizontal='right'); c.border=Border(bottom=thin)
# 1 instructions
ws=wb.active; ws.title='طريقة الاستخدام'; ws.sheet_view.rightToLeft=True; ws.column_dimensions['A'].width=110
L=[('طريقة تحديث موقع ملف الإنجاز من الشيت',True),
('أي تعديل في الشيت ده بيظهر في الموقع لوحده خلال دقيقة تقريبًا (اعمل تحديث للصفحة).',False),
('',False),
('➊ إضافة ملف جديد',True),
('افتح تبويب «الملفات» ← في أول سطر فاضي: اختار البند من القائمة، واكتب اسم الملف، والصق رابط Drive.',False),
('لازم الملف في Drive يكون مشارك: «أي شخص لديه الرابط – عارض».',False),
('ينفع الرابط يكون: ملف Drive، أو مجلد Drive كامل، أو فيديو يوتيوب، أو أي رابط موقع.',False),
('عمود «المجموعة» اختياري: الملفات اللي ليها نفس المجموعة بتظهر تحت عنوان واحد (زي: الكفاية النحوية).',False),
('عمود «النوع» اختياري (PDF / Word / صورة ...) — بيظهر كعلامة صغيرة على الكارت.',False),
('لو كتبت نفس اسم الملف أكتر من مرة في نفس البند، الموقع بيرقّمهم لوحده (1) (2) (3).',False),
('',False),
('➋ إضافة بند جديد بأيقونة',True),
('افتح تبويب «البنود» ← اكتب اسم البند في سطر جديد، واختار الأيقونة من القائمة، واكتب وصف قصير.',False),
('عمود «البند الرئيسي»: يحدد البند الرئيسي اللي البند الفرعي يظهر تحته (زي: أداء الواجبات الوظيفية). لو كتبت اسم بند رئيسي جديد يتعمل لوحده.',False),
('ترتيب البنود في الموقع = ترتيب السطور في التبويب. عايز تغيّر الترتيب؟ انقل السطر لفوق أو لتحت.',False),
('عشان تشوف شكل كل الأيقونات: افتح رابط الموقع وزوّد في آخره  #icons',False),
('عمود «نص البند» اختياري: لو البند محتاج كلام مكتوب (زي المقدمة أو الخاتمة) اكتبه هنا.',False),
('   • كل سطر = فقرة.   • السطر اللي يبدأ بـ - يبقى نقطة في قائمة.   • السطر اللي يبدأ بـ ## يبقى عنوان صغير.',False),
('   • لو سبته فاضي في البنود الأصلية، يفضل النص الموجود حاليًا في الموقع.',False),
('',False),
('➌ مسح أو تعديل',True),
('امسح السطر من «الملفات» يختفي الملف. امسح السطر من «البنود» يختفي البند.',False),
('لو غيرت اسم بند، غيّره كمان في عمود «البند» في تبويب «الملفات» (القائمة المنسدلة بتساعدك).',False),
('',False),
('➍ بيانات المعلمة',True),
('تبويب «البيانات»: الاسم والوظيفة والعام الدراسي والوسوم ومديرة المدرسة — بتظهر في أعلى الموقع وأسفله.',False),
('',False),
('⚠ ما تغيّرش أسماء التبويبات ولا عناوين الأعمدة (السطر الأول).',True)]
for i,(tx,bold) in enumerate(L,1):
    c=ws.cell(i,1,tx); c.font=Font(name='Arial',size=15 if i==1 else (12.5 if bold else 11.5),bold=bold,color='0A3F3D' if bold else '222222')
    c.alignment=Alignment(horizontal='right',vertical='center',wrap_text=True)
# 2 info
ws=wb.create_sheet('البيانات'); sheet(ws,['الحقل','القيمة'],[26,90])
for r in [('اسم المعلمة','المعلمة أحلام أحمد محمد عسيري'),('الوظيفة والمدرسة','معلمة اللغة العربية – ثانوية العصر النموذجية، الإدارة العامة للتعليم بمنطقة تبوك'),('العام الدراسي','1448هـ'),('الوسوم','الكفايات اللغوية ٢، القدرات (الجزء اللفظي)، الصف الثاني الثانوي، بكالوريوس لغة عربية'),('حرف الدائرة','أ'),('مديرة المدرسة','أ. عبير بنت حميد المالكي')]: ws.append(r)
body(ws)
for r in range(2,8): ws.cell(r,1).font=Font(name='Arial',size=11,bold=True)
# 3 sections
ws=wb.create_sheet('البنود'); sheet(ws,['البند','الأيقونة','الوصف','نص البند (اختياري)','البند الرئيسي'],[46,16,40,40,40])
for k,t,l,ic in S[1:]: ws.append([t,ic,l or '','',GT.get(k,'')])
body(ws)
dv=DataValidation(type='list',formula1="='الأيقونات'!$A$2:$A$%d"%(len(icons)+1),allow_blank=True); ws.add_data_validation(dv); dv.add('B2:B300')
# 4 files
ws=wb.create_sheet('الملفات'); sheet(ws,['البند','اسم الملف','رابط Drive','النوع (اختياري)','المجموعة (اختياري)'],[34,46,60,16,24])
KL={'pdf':'PDF','docx':'Word','img':'صورة','canva':'','pptx':'عرض'}
for k,t,l,ic in S:
    for f in F.get(k,[]): ws.append([t,f['t'],(f.get('src') or f.get('u') or f"https://drive.google.com/file/d/{f['id']}/view"),KL.get(f['k'],''),f.get('g','')])
body(ws)
dv=DataValidation(type='list',formula1="='البنود'!$A$2:$A$300",allow_blank=True); ws.add_data_validation(dv); dv.add('A2:A2000')
dv2=DataValidation(type='list',formula1='"PDF,Word,صورة,Excel,عرض,مجلد,فيديو,رابط"',allow_blank=True); ws.add_data_validation(dv2); dv2.add('D2:D2000')
# 5 icons
ws=wb.create_sheet('الأيقونات'); sheet(ws,['الأيقونة'],[22])
for n in icons: ws.append([n])
body(ws)
wb.save('شيت ملف إنجاز أحلام عسيري.xlsx'); print('ok', ws.max_row)
