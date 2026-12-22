import json,re
# add icons
ic=json.load(open('icons_ar.json'))
NEW={'حقيبة':'briefcase','تحقق':'clipboard-check','فصل':'armchair','شهادة':'scroll-text','أشكال':'shapes','طوق':'life-buoy','بحث':'search','نبض':'activity','سجل':'book-user','حضور':'user-check','قانون':'gavel','ترتيب':'layout-grid','جرس':'bell','تصحيح':'check-check','منصة':'monitor-smartphone','واجب':'notebook-tabs','تقنية':'cpu','هدية':'gift','رادار':'radar','اختبار':'file-check'}
for ar,n in NEW.items():
    svg=open(f'/tmp/luc/package/icons/{n}.svg').read(); svg=re.sub(r'<!--.*?-->','',svg,flags=re.S).strip()
    head,rest=svg.split('>',1); head=re.sub(r'\s(width|height|class)="[^"]*"','',head)
    ic[ar]=re.sub(r'\s+',' ',head+'>'+rest).replace('<svg ','<svg class="ic" aria-hidden="true" ')
json.dump(ic,open('icons_ar.json','w'),ensure_ascii=False); json.dump(list(ic.keys()),open('icon_names.json','w'),ensure_ascii=False)

def remap(F):
    pool={k:list(v) for k,v in F.items()}
    def take(k,pred=lambda f:True):
        out=[f for f in pool.get(k,[]) if pred(f)]; pool[k]=[f for f in pool.get(k,[]) if not pred(f)]; return out
    T=lambda *ts:(lambda f:any(f['t'].startswith(t) for t in ts))
    G=[]; L=[]; NF={}
    def grp(gk,title,icon): G.append([gk,title,icon,[]])
    def leaf(k,title,icon,files=None,lead=None):
        G[-1][3].append(k); L.append([k,title,lead,icon]);
        if files: NF[k]=files
    grp('g1','ملف الإنجاز (الإلكتروني)','مجلد')
    leaf('intro','المقدمة','كتاب'); leaf('cv','السيرة الذاتية','بطاقة',take('cv')); leaf('goals','الهدف من ملف الإنجاز','هدف')
    take('vision'); leaf('vision','الرؤية والرسالة','عين'); leaf('edugoals','سياسة التعليم في المملكة العربية السعودية','علم')
    leaf('charter','ميثاق أخلاقيات مهنة التعليم','ميزان'); leaf('code','مدونة السلوك الوظيفي','أمان'); leaf('conclusion','الخاتمة','إنجاز')
    grp('g2','أداء الواجبات الوظيفية','حقيبة')
    leaf('committees','المشاركة في عضوية اللجان أو المجالس المدرسية وتنفيذ التوصيات','شراكة')
    leaf('opplan','المشاركة في تنفيذ برامج ومشاريع الخطة التشغيلية وتوثيقها','جدول')
    leaf('initiatives','المشاركة في تنفيذ المبادرات وتوثيقها','شعلة',take('curr',T('تقرير تنفيذ مبادرة')))
    leaf('extra','المشاركة في تنفيذ الأنشطة غير الصفية وتوثيقها','رياضة',take('extra'))
    leaf('schedule','تأدية الحصص وفق الجدول','ساعة',take('schedule'))
    leaf('duty','المشاركة في الإشراف والمناوبة','موقع'); leaf('queue','تفعيل الدور الهام في متابعة الطالبات خلال الطابور الصباحي','إعلان')
    leaf('waiting','تفعيل آلية حصص الانتظار وتوثيقها','انتظار',take('waiting'))
    grp('g3','التفاعل مع المجتمع المحلي','عالم')
    leaf('plc','المشاركات في مجتمعات التعلم المهنية','محادثة',take('growth',T('تقرير جلسات','تقرير التفاعل')))
    leaf('visits','تبادل الزيارات','أشخاص',take('visits')+take('growth',T('استمارة متابعة')))
    leaf('applied','الدروس التطبيقية','عرض تقديمي')
    leaf('growth','حضور الدورات','شهادة',take('growth')); leaf('workshops','حضور الورش التدريبية','قلم')
    grp('g4','التفاعل مع أولياء الأمور','عطاء')
    leaf('parents','التواصل مع أولياء الأمور','بريد'); leaf('parentlevels','تزويد أولياء الأمور بمستويات الطالبات','ملاحظات')
    grp('g5','التنوع في استراتيجيات التدريس','فن')
    leaf('strategies','استخدام استراتيجيات متنوعة','أشكال',take('curr',T('تقرير تنفيذ استراتيجية','تقرير نشاط صفي'))+take('tests',T('تحليل أثر تنويع')))
    grp('g6','تحسين نتائج المتعلمات','نمو')
    leaf('loss','معالجة الفاقد التعليمي','طوق')
    leaf('remedial','خطط علاجية للطالبات الضعيفات','صحة',take('curr',T('خطة علاجية','تقرير البرامج الرقمية العلاجية')))
    leaf('enrich','خطط إثرائية للمتميزات','لمعة',take('enrich')); leaf('honor','تكريم الطالبات المتميزات','ميدالية')
    grp('g7','إعداد وتنفيذ خطة التعلم','مكتبة')
    leaf('dist','توزيع المنهج','طبقات',take('dist')); leaf('plans','الخطط الأسبوعية','خطة',take('plans'))
    leaf('calendar','التقويم الدراسي','تقويم'); leaf('subjgoals','أهداف المادة','دقة'); leaf('skills','مهارات المادة','لغز',take('skills'))
    leaf('homework','إعداد الواجبات والاختبارات','واجب',take('tests',T('نموذج'))+take('students',T('تقرير متابعة واجبات')))
    leaf('lessons','تنفيذ الدروس','قراءة',take('curr',T('تقرير إعداد وتنفيذ خطة')))
    leaf('ppt','عروض البوربوينت','عرض',take('ppt')); leaf('qudrat','حصص القدرات','عقل',take('qudrat'))
    grp('g8','توظيف تقنيات ووسائل التعليم المناسبة','حاسوب')
    leaf('tech','دمج التقنية في التعليم','تقنية',take('curr',T('تقرير البرامج الرقمية')))
    leaf('worksheets','التنوع في الوسائل التعليمية – أوراق العمل','ورقة عمل',take('worksheets'))
    leaf('motivation','التهيئة النفسية والتحفيز المعنوي للطالبات (بطاقات – شهادات – ستكرات)','هدية')
    leaf('env','توفير متطلبات الدرس','بيئة',take('curr',T('تقرير تهيئة البيئة')))
    grp('g9','الإدارة الصفية','فصل')
    leaf('behavior','ضبط سلوك الطالبات وشد انتباههن (استخدام سجل السلوك)','سجل'); leaf('attendance','متابعة الحضور والغياب','حضور')
    leaf('classsys','الالتزام بالمحافظة على نظام الحصة الدراسية','جرس')
    leaf('discipline','متابعة وتنفيذ اللائحة الخاصة بانضباط الطالبات','قانون'); leaf('classroom','تنسيق الفصل وترتيبه','ترتيب')
    grp('g10','تحليل نتائج المتعلمات وتشخيص مستوياتهن','تحليل')
    leaf('classify','تصنيف الطالبات حسب النتائج','بحث',take('tests',T('جدول تشخيص','نتائج التشخيص')))
    leaf('loss2','معالجة الفاقد التعليمي (التشخيص)','رادار',take('tests',T('تقرير تشخيص الفجوات')))
    leaf('swot','تحديد نقاط القوة والضعف','نبض',take('curr',T('تقرير متابعة أداء')))
    ti=[f for f in pool['tests'] if not f['t'].startswith('تقرير تنوع')]; pool['tests']=[f for f in pool['tests'] if f['t'].startswith('تقرير تنوع')]
    leaf('tests','تحليل نتائج الاختبارات','رسم بياني',ti)
    # reorder g10: tests first
    G[-1][3]=['tests']+[k for k in G[-1][3] if k!='tests']
    grp('g11','تنوع أساليب التقويم','تحقق')
    leaf('assess','تطبيق اختبارات ورقية وإلكترونية','اختبار',take('tests'))
    leaf('students','المشاريع الطلابية','تخرج',take('students')); leaf('achieve','ملف إنجاز الطالبات (إلكتروني – ورقي)','نجمة',take('achieve'))
    leaf('classera','متابعة دخول الطالبات لمنصة فيوكلاس (مدرستي) وتوثيق ذلك','منصة',take('curr',T('تقرير متابعة دخول')))
    leaf('feedback','متابعة منجزات الطالبات وتصحيحها (إلكتروني – ورقي)','تصحيح',take('curr',T('تقرير التغذية','الجدول الزمني للتغذية')))
    grp('g12','إنجازات وشهادات','كأس')
    leaf('thanks','شهادات الشكر','وسام',take('thanks')); leaf('knowledge','الإنتاج المعرفي','فكرة',take('knowledge'))
    left={k:v for k,v in pool.items() if v}
    order=[k for g in G for k in g[3]]; Ld={l[0]:l for l in L}; L=[Ld[k] for k in order]
    return G,L,NF,left
