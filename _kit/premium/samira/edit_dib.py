"""ديباجة سميرة: أهداف الرياضيات للمرحلة المتوسطة."""
import re,zipfile,shutil,sys
from xml.sax.saxutils import escape
T=lambda t:f'<w:r><w:rPr><w:rtl/></w:rPr><w:t xml:space="preserve">{escape(t)}</w:t></w:r>'
title=lambda *l:'<w:p><w:pPr><w:pStyle w:val="SmTitle2"/><w:pageBreakBefore/></w:pPr>'+'<w:r><w:br/></w:r>'.join(T(x) for x in l)+'</w:p>'
reg=lambda t:f'<w:p><w:pPr><w:pStyle w:val="SmReg"/></w:pPr>{T(t)}</w:p>'
num=lambda t,n:f'<w:p><w:pPr><w:pStyle w:val="SmNum"/><w:numPr><w:ilvl w:val="0"/><w:numId w:val="{n}"/></w:numPr></w:pPr>{T(t)}</w:p>'
let=lambda t,n:f'<w:p><w:pPr><w:pStyle w:val="SmLet"/><w:numPr><w:ilvl w:val="1"/><w:numId w:val="{n}"/></w:numPr></w:pPr>{T(t)}</w:p>'
MATH=['تقدير عظمة الله ودقة صنعه وتدبيره لخلقه من خلال دراسة علم الرياضيات.',
'اكتساب المعرفة الرياضية اللازمة لفهم البيئة والتعامل مع المجتمع.',
('اكتساب قدر مناسب من المفاهيم والمبادئ والقوانين والنظريات من خلال دراسة الموضوعات الآتية:',['الأعداد الصحيحة والأعداد الحقيقية ونظرية فيثاغورس.','الجبر والمعادلات الخطية والدوال.','النسبة والتناسب.','الهندسة.']),
'تنمية مهارات التفكير المتعلقة بعلم الرياضيات مثل الملاحظة والدقة والاستنتاج.',
'استخدام لغة الرياضيات في التواصل حول المادة والتعبير عن المواقف الحياتية.',
'فهم مفردات لغة الرياضيات واستخدامها من رموز ومصطلحات وأشكال ورسوم.',
'فهم طبيعة الرياضيات كمنظومة متكاملة من المعرفة، ودورها في تفسير بعض الظواهر الطبيعية.',
'اكتساب القدرة على جمع البيانات الكمية والعددية وتصنيفها وجدولتها وتمثيلها وتفسيرها.',
'إنشاء الجداول والرسوم البيانية وقراءتها، واستخلاص علاقات منها مدعمة بمبررات مقنعة.',
'استخدام أساليب التفكير المختلفة (الاستدلالي والتأملي والتركيبي والتحليلي)، والقدرة على الحكم على صحة الحل ومعقوليته.',
'توظيف استراتيجيات متعددة لحل المشكلات، وصياغة الحلول والتحقق منها، وتعميمها على مواقف جديدة.',
'توظيف استراتيجيات متنوعة لتقدير الأطوال والأوزان والمساحات والحجوم ونواتج العمليات.',
'استخدام تطبيقات الرياضيات في الحياة اليومية من خلال ما يتعلمه الطالب من معلومات ومعارف.',
'تنمية القدرة على عرض الأفكار الرياضية ومناقشتها، واكتساب مهارة البرهان الرياضي.',
'بناء نماذج رياضية وتنفيذ إنشاءات هندسية، واكتساب المهارات الرياضية التي تساعد على تكوين الحس الرياضي.',
'اكتساب قيم إيجابية مثل الدقة والتنظيم والمثابرة والموضوعية وحسن استغلال الوقت.',
'تقدير دور العرب والمسلمين وغيرهم في تطوير علم الرياضيات.']
AR=str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩')
def lit(x): # للـPDF: الترقيم نصًا بالأرقام العربية كما في بقية الصفحات
    c={}
    def f(m):
        l,n=int(m.group(2)),m.group(3); c[(n,l)]=c.get((n,l),0)+1; 
        if l==0: c[(n,1)]=0
        t=(str(c[(n,l)]).translate(AR) if l==0 else ['أ','ب','ج','د','هـ'][c[(n,1)]-1])+'-'
        return f'<w:p><w:pPr><w:pStyle w:val="{m.group(1)}"/></w:pPr><w:r><w:rPr><w:b/><w:bCs/><w:color w:val="5A2C70"/><w:rtl/></w:rPr><w:t>{t}</w:t></w:r><w:r><w:tab/></w:r>'
    return re.sub(r'<w:p><w:pPr><w:pStyle w:val="(Sm\w+)"/><w:numPr><w:ilvl w:val="(\d)"/><w:numId w:val="(\d+)"/></w:numPr></w:pPr>',f,x)
END=['الحمد لله الذي بنعمته تتم الصالحات.',
'هذا ما تيسّر جمعه من شواهد عملي في العام الدراسي ١٤٤٨هـ، وقد حرصت أن يعكس ما يجري فعلًا داخل الفصل وخارجه، وأن يكون مرجعًا أبني عليه في الأعوام القادمة.',
'أشكر إدارة متوسطة العصر النموذجية، ومديرتها الأستاذة نوال بنت حمدان الشريف، وزميلاتي، وطالباتي اللاتي كنّ شريكات في كل ما ورد هنا.',
'وما كان من توفيق فمن الله وحده، وصلى الله وسلم على نبينا محمد.']
def ending(): # صفحة الخاتمة بنفس أنماط صفحة المقدمة
    p=lambda st,t,br='':f'<w:p><w:pPr><w:pStyle w:val="{st}"/>{br}</w:pPr>{T(t)}</w:p>'
    return p('SmTitle','الخاتمة','<w:pageBreakBefore/>')+''.join(p('SmBody',t) for t in END)+p('SmSign','المعلمة: سميرة محمد الحمدي')
def build(src,out,body_only=False):
    z=zipfile.ZipFile(src); o=zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED)
    for i in z.infolist():
        if i.is_dir(): continue
        b=z.read(i); n=i.filename
        if n=='word/document.xml':
            x=b.decode('utf8')
            def at(t,st): # بداية فقرة العنوان الذي يبدأ صفحة جديدة
                k=f'<w:p><w:pPr><w:pStyle w:val="{st}"/><w:pageBreakBefore/></w:pPr>{T(t)}</w:p>'; assert x.count(k)==1,(t,x.count(k)); return x.index(k)
            s=at('الأهداف العامة لمادة الرياضيات','SmTitle2'); e=at('الجدول الدراسي','SmTitle')
            old=x[s:e]; assert old.count('<w:p>')==18,old.count('<w:p>')
            m=''
            for t in MATH: m+=num(t,27) if isinstance(t,str) else num(t[0],27)+''.join(let(u,27) for u in t[1])
            x=x[:s]+title('الأهداف العامة لمادة الرياضيات','للمرحلة المتوسطة')+m+x[e:]
            k=x.rindex('<w:sectPr>'); x=x[:k]+ending()+x[k:]
            if body_only: x=lit(x); x=re.sub(r'<w:(header|footer)Reference [^>]*/>','',x)
            b=x.encode('utf8')
        if n=='word/styles.xml' and body_only: b=b.replace(b'<w:jc w:val="both"/>',b'<w:jc w:val="left"/>')
        o.writestr(n,b)
    o.close()
if __name__=='__main__':
    build('dib.docx','new.docx'); build('dib.docx','body.docx',True)
