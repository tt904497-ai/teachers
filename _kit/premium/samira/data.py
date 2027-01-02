import json,re
from groups import G as GR
V=json.load(open('build/files.json'))
li=lambda *a:'<ul>'+''.join(f'<li>{x}</li>' for x in a)+'</ul>'
TXT={
'cv':'<div class="txt"><div class="cards"><div><b>الاسم</b>سميرة محمد الحمدي</div><div><b>العمل الحالي</b>معلمة رياضيات، الصف الأول المتوسط</div><div><b>المدرسة</b>متوسطة العصر النموذجية للبنات بتبوك</div><div><b>المؤهل</b>بكالوريوس رياضيات</div><div><b>سنوات الخبرة</b>19 سنة</div><div><b>العام الدراسي</b>1448هـ</div></div></div>',
'vision':'<div class="txt"><div class="vbox"><h3>الرؤية</h3><p>إعداد جيل متميز بفكر متطور لمستقبل يخدم دينه ووطنه.</p></div><div class="vbox"><h3>الرسالة</h3><p>تطبيق معايير الاعتماد المدرسي من خلال تثقيف المجتمع التعليمي المحلي بمعايير الاعتماد، وصولًا إلى بيئة تعليمية جاذبة تحسّن من مستوى المخرجات تربويًا وتعليميًا.</p></div><div class="vbox"><h3>الهدف العام</h3><p>التوصل إلى بيئة تربوية حضارية مناسبة لتحقيق الأهداف المنشودة وفق السياسة التعليمية للمملكة.</p></div></div>',
'conclusion':'<div class="txt"><p>الحمد لله الذي بنعمته تتم الصالحات.</p><p>هذا ما تيسّر جمعه من شواهد عملي في العام الدراسي 1448هـ، وقد حرصت أن يعكس ما يجري فعلًا داخل الفصل وخارجه، وأن يكون مرجعًا أبني عليه في الأعوام القادمة.</p><p>أشكر إدارة متوسطة العصر النموذجية، ومديرتها الأستاذة نوال بنت حمدان الشريف، وزميلاتي، وطالباتي اللاتي كنّ شريكات في كل ما ورد هنا.</p><p>وما كان من توفيق فمن الله وحده، وصلى الله وسلم على نبينا محمد.</p><p><b>سميرة محمد الحمدي</b></p></div>',
}
MIR={'w'+k:k for k in ('genius','corner','lesson','games')}
G=[];S=[]
for i,(t,ic,ls) in enumerate(GR):
    G.append([f'g{i+1}',t,ic,[l[0] for l in ls]]); S+=[[k,n,None,c] for k,n,c in ls]
keys={s[0] for s in S}; assert set(V)<=keys,set(V)-keys
for a,b in MIR.items(): V[a]=[{**f,'x':1} for f in V[b]]  # بند الأعمال نسخة من المنهجية
json.dump(dict(S=S,G=G,F=V,TXT=TXT),open('build/data.json','w'),ensure_ascii=False)
print(len(S),'leaves',sum(not f.get('x') for v in V.values() for f in v),'files; empty:',[s[1] for s in S if s[0] not in V and s[0] not in TXT])
