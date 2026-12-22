import json
ids = ["18a89Y84r0alRjLnR58ISJ7_hDlLW2Z1-","1zuML79CEd3KUzkUDxo6iGrty2QTfxo2H","1zhJJ9ElXVyV0lgQfBoStv3Gt6mbj4SuI","1zEt7KnxJtDqwtwCtpuWXYynZFkawv3gu","1yYRd1cyIvewetYVSaM5Qa95r8ClPCftf","1y4I7NEdgzgMQes-JGPDeKyX8vPMVjiC-","1xVj0wpMOdqgp7237MZx0ODSazWOZA-2v","1vkcuo8hYA-6bP1keFVZCBLK5Jbb5Er4h","1uetlAcvwGVyZ953bfsd4t5yNjvfOADIZ","1tL0PrRSnRzmTILTvx3l47jyu-aJRVCx8","1ro3cT3Ur6FLl5vnP08dIzWJxTWIA889A","1pbmtCRxEEnMRhug3yy3RXQbUih1B4fdf","1pF_-gJa89Pb0Sqt21QYp1IXsDHv-CxmR","1oKjHFznQbuTVpp_5c5jmWMsQPrrnce5I","1o8-1BcHr-9-fbTsYBTVx5oY9xQk-tgOk","1n1YbYPKWZWc-4wP5rTPfB7XMHAFz_x71","1mzsAzOT52JnChfN6PKK2eGAJIJJh3CQK","1lEvkssOtzm7p-xNjY7z8Rl_cyQ_d_q9L","1lCbIAyLmLhaI_dxCyqO3zh1Bz3lMvB6u","1kBvX36T5wY_IIDNjzU2PlkP1e5TanmCC","1k0T-h0dII1xeZubwN_AZMpQln955CX6n","1hmII1SkRqQ7gyRjke0xKtaNhVarNA-Pf","1fPj587OxaJw1scckqN7gI7VARnZLM2Dv","1eYc6lbwBoedi9dqdGjAoQzSPFszTi0N0","1ccX_jkZx-SbpzrI4lSCqTvPyWeS6Y5tB","1cZx6RiALd2f9QOcCchICxvwO97vC-2u-","1aRBjsd0s1-Kd6cJKKPSvhO_7g_QcxoUD","1_rdRZa9nqZ13t0k3-IQrbkC2G1uTTYLj","1ZArgRoqBvBwN_2f8hXrroAqf-g-26FEm","1Yjt3s5EMO5zB9HuTx3rraPHKyZpwxCjk","1YfMVk6QR6xEAfjCpVu3RZnurgrs2irgC","1Y7GQF6j4Aq707rP89QE21NseWLRE205b","1XBNfAvYkTVbFILYmU3Z4XqNLtLf1R7aY","1X0Rkrxj0s6TEiiYFMtaCeD2HCCd3QeLj","1X-E2wAutMA6YX7TfeYkXZEKVQeVRttAJ","1WEGHn4YWHGIO6C5cP3BysP7gea1hxmfH","1VvxYoq8tYclzFNNyzXcS_Ccp4EB7FN8q","1U2FCckfCAmBKmxGvPVELNI1AX5UtWkiI","1Sv1jibT6QIMWoNjdSFXeKP9T1b4w2P7h","1SjO7mPfMi2zkaEQe4WCSQObdAJrqyrme","1SURnkGF45-0-yFthazYLJZTJhBATm8fU","1STlGhu-p7VXN0tl52PmY8tFgFqaig83t","1QofK-Gr4_av_UDpMZiGiqBfhy4DqA0qg","1PH-MAwA0H6jz53thS-JNGjDvgbkrnlwZ","1PDZ-D54JNu2SKwLXmYJpp4HlGuTQ3b1s","1OrlwKHaGczdyjrK5bHdGmJhhHjR0Iq3U","1NOPB1K9IIAO_QAZTojdHo0JLLtisZET8","1NOAw-9vkD-9cA5ZzFZlSh2y-oB9YTcJo","1MJUeWLjFBULnAodVcaODaDbEqGvP41iV","1L1OFg9tSzj-WGv-B4uq_Au-IVI1t8Mxs","1KUDSHq4Cz0cFIFzNpfD_Ueh_zIr85FCc","1Ijus9ZlIibfpsMt6qEI0fGsg8Q99Lz3b","1HNykpRRd6NWJmA5gKEQmL7Iu3cKOWOiW","1H0gdZHG6Cw4JWqY6iooZzXnFgZcabdOv","1GuuYT1XUub5v-eRWK6w71266li_epM9O","1G8Vq9G-wRogeZzGdtWc3ciWOqi82VfC5","1FOz5VJsrdjyAwjZ-tdPmOP4-qs9O_FXx","1E5adhPxzaC_Y3qv5eaGzue6Ik1si9d4t","1CHvXWuiaLoh6pKznAD4nUDiGp7Hv6bl7","1Awy2pvmzY6Spl845btFrDvcY5Rln-Rxk","1Af9HhYrmTo2OqG9EkK2IPG5hskKgBuJu","1AUIGFrXmBjwTS0pFJUTcz3Ax0stGHS3T","19J0EFJNCMtfm-XfX4L6jVe1qrnGYox9X","187ARD5jpOT3VatwgBNMfV-AcSoFCs4RB","17xBuv5RKW-VsDWcXHub4CE9pdPOGGSKZ","17Isqf8xTkEm_H2wJi4DA5alMHd_rVjNR","16vTyny38Ak48uJI6KogD7EFV05_USGJM","11fG9dVAjLmMEjZNBUm2RiKfsA00lxDhr","11Mr6gsKinK2rvAGYcrIiKbe1nQH1H8F8","11Bz87dVpVM6UtYab-QgYXamW8F44qP6N","115A2kBzZmi5Vi59IHACej5d0lg2XwBLs","10MaPgGG_7aC8u6HoHdkPbZd92xm9eo57","1zeX1ScFNjdjY_NwpJs92eKFnddPANK9_","1u_aKqc0kWe8qUSMNAnct-Z6FhKkRJOAW","1u2mDXUPHCYaQ6y7grK3eQaYVDhKqN_pl","1ovd4HQfUP-af2ER41ZbN7yBlDmrq4P7C","1ojLw__50GLKpxPMuE8jzRYUXTrE4yhNl","1nhFCSf3j17vZZ19XzoPmkxIU_RvOYgep","1nSMItLwz6_SUSywvjmWeNFqIz6Ls-X9s","1lyNQXRobjqcNgSIxhhleXuLHV4R-DvD3","1lazd-I9QhgKqvleQPTqNpVW82DDo2VqX","1lZPZOAHQWFvg0M191vXl6ONG2lLxbYlP","1kHwii3LcWo1Vq7dOO7Ob73wgSBp3YK_o","1jwuHL3mFrN4t9q1oinzcjlmPkJkbU2cE","1ghViXDlvFxTaDVw7NFcC1LRPUnbi5GsC","1fg8qgiMBUIJ5nyv35QMtBSwKwQqGXqfW","1ef6_xAktQ1Dfrc_IawKfh-k6N-5fZx0k","1eMPclGJBuxZUehCPCBJ5BkRgFh3COcYU","1cs3C7iJsq3sZVZjzzhtoInRzb4zcOo35","1bZBzpbfvPrhdzfBnxAMt9V7r9ScxWScL","1aXKDaKrkIDFR5rJIFJErmFhfc60yDtUU","1YRwWtIEwT0_D3tmP4y5xF84MbW83s-yM","1YN4G_RFxMt3-YzLL4a5rkwJGIEKWyTmc","1Ukk7IhzSLJRcXmxlQ0-idjKciPSTh8Vk","1SpNjdeQ3R5P6Npk5Zs9dwL6hjxWZ4ogH","1Rvk5xEGxPzFKOaROnSAXf7pQwUghi1Jx","1P1WZ8hoAtsybtIGZaj_QVMU7gi2_2Cvx","1NhYzL5Qf3q5uUAqzRfJKrhkGcxi_qwH8","1LYXFzkjglScytfeCpV359pmch-coJssQ","1K0guLuBcNjciOLcZ8Rwr1PgrWzYo_r8R","1JjXfSicAGhBZ_3wf6ct7E6TY3BhpUYJX","1JMzIJtBcl3K3QWv9whGLSV0sP9R1XHnN","1IbyUrVADSa-TZZA6vLMwgeLDW2fQogmU","1HhkE4Pgzu_pyYpP50OCliIr9lpgfU9Es","1H0ONd9jegfQsLzm3mkDin7WqY9PxRsRy","1GJmjSRkwd2XktsoQxQ7VHl4IYtOrqaFO","1EvJd_vgxlsGySMkI-bORvz1wJNtjrSmB","1C4hjJtneyyAy7E2zcJnGKCCg5hLgSfkN","19gt8v2i7vs1rju46f3eRNX5RwehEdqxC","18lnSkwOxluu_LmueUgl2Y4IUGqnFDy93","14wqjiN13BOw4jiFca9t7AYLAZRMsVfxo","12UqbyfCNsyp1YheLnrFhl6wkh0O1DPz5","10riD3wsbi_eR8AYDPXAPzbcbwcZy8Aqg","108wmfj7Xr6j2zm5QPCWFsrOMCdJTAUZT","104Gk4tNwfFYZjaf4B7GMBzocCW80VxXU"]
# mark docx by listing order: indices whose label ended "Microsoft Word"
DX=['1Sv1jibT6QIMWoNjdSFXeKP9T1b4w2P7h', '1PH-MAwA0H6jz53thS-JNGjDvgbkrnlwZ', '1ovd4HQfUP-af2ER41ZbN7yBlDmrq4P7C', '1ojLw__50GLKpxPMuE8jzRYUXTrE4yhNl', '1lZPZOAHQWFvg0M191vXl6ONG2lLxbYlP', '1jwuHL3mFrN4t9q1oinzcjlmPkJkbU2cE', '1ghViXDlvFxTaDVw7NFcC1LRPUnbi5GsC', '1ef6_xAktQ1Dfrc_IawKfh-k6N-5fZx0k', '1Rvk5xEGxPzFKOaROnSAXf7pQwUghi1Jx', '1NhYzL5Qf3q5uUAqzRfJKrhkGcxi_qwH8', '1LYXFzkjglScytfeCpV359pmch-coJssQ', '1IbyUrVADSa-TZZA6vLMwgeLDW2fQogmU', '19gt8v2i7vs1rju46f3eRNX5RwehEdqxC', '12UqbyfCNsyp1YheLnrFhl6wkh0O1DPz5']
docx={i for i,x in enumerate(ids) if x in DX}
C = {}  # idx -> (section, title)
def A(sec,title,*ix):
    for i in ix: C[i]=(sec,title)
A('plans','خطة أسبوعية',1,5,16,21,27,31,34,55,74,75,76,83,86,88,91,93,95,104,106,108)
A('tests','تحليل أثر تنويع الاستراتيجيات',2,52)
A('tests','تقرير قياس الأثر',3,80,84)
A('curr','تقرير متابعة دخول الطالبات لمنصة مدرستي',4,22)
A('extra','تقرير تهيئة بيئة المتعلمات للمشاركة في الأنشطة',6)
A('curr','تقرير التغذية الراجعة',7)
A('qudrat','تقرير تنفيذ حصة القدرات',8,26,36,37,53,59,69,70)
A('tests','جدول تشخيص الطالبات',9)
A('curr','الجدول الزمني للتغذية الراجعة',10,41)
A('enrich','خطة إثرائية',11,47,71)
A('curr','تقرير إعداد وتنفيذ خطة التعلم',12)
A('growth','تقرير جلسات مجتمعات التعلم المهنية',13,29)
A('visits','استمارة الزيارات التبادلية',14,28,32)
A('skills','مهارات مادة الكفايات اللغوية',17,38)
A('enrich','شواهد الحصة الإثرائية',18,33,63)
A('skills','مصفوفة نواتج التعلم المستهدفة',19,20)
A('curr','تقرير البرامج الرقمية',23)
A('tests','تقرير تنوع أساليب التقويم',24,30,62)
A('curr','تقرير البرامج الرقمية العلاجية',25,54,57)
A('tests','تقرير تشخيص الفجوات التعليمية',35,89)
A('curr','تقرير تنفيذ استراتيجية تعليمية',39,43,60,94,100,112)
A('curr','تقرير تنفيذ مبادرة تعليمية',40)
A('tests','نتائج التشخيص واستراتيجيات التدريس المناسبة',42,49)
A('visits','استمارة الزيارة الصفية',46,78,90,92,96,105)
A('students','تقرير المشاريع الطلابية',48)
A('students','تقرير متابعة واجبات الطالبات',50)
A('students','تقرير المشاريع الرقمية للطالبات',51)
A('tests','تحليل نتائج الاختبار التشخيصي القبلي',56)
A('curr','تقرير تهيئة البيئة التعليمية',61)
A('waiting','تقرير تنفيذ حصة انتظار',65)
A('curr','خطة علاجية',66)
A('dist','توزيع منهج الكفايات اللغوية ٢',67)
A('curr','تقرير متابعة أداء الطالبات',68)
A('tests','كشف رصد الدرجات',72,87,109)
A('students','تقرير البحوث الرقمية للطالبات',73)
A('tests','نموذج اختبار',77)
A('growth','تقرير التفاعل مع مجتمع التعلم المهني',79)
A('growth','استمارة متابعة',82)
A('curr','تقرير نشاط صفي',85)
A('knowledge','بحث إجرائي: مشكلة المدود والهمزات في الإملاء لدى طالبات الصف الثاني الثانوي',98)
A('extra','تقرير نشاط طلابي',99)
A('tests','تحليل النتائج بالرسوم البيانية',107)
A('knowledge','خطة البحث الإجرائي',111)
files = {}
def add(sec,title,fid,kind='pdf'):
    files.setdefault(sec,[]).append({'t':title,'id':fid,'k':kind})
for i,(sec,title) in sorted(C.items()):
    add(sec,title,ids[i],'docx' if i in docx else 'pdf')
# other folders
add('vision','رؤية ورسالة مدارس العصر النموذجية','1_vS8XT3B28YABdjoCd8_QyQJRQeYqpOt')
add('cv','السيرة الذاتية','1qRzRUAUoPd9iVLG22IcoOutjOSQzUDYc')
add('cv','السيرة الذاتية التفصيلية','1r1jCeoYC4nGQmxFCjZRzlyIdCsZHyPJy')
add('growth','شهادة حضور: تعزيز المهارات الأساسية في اللغة العربية المستهدفة في PISA (9 ساعات)','1qBHTnx50imKc26oBqb4iiTEJZm9k7X6e','img')
add('growth','شهادة حضور: مهارات التحدث والقراءة (6 ساعات)','1LOh-NUqZvJ7BEsY4mhaYKTPGSAXm2b5j','img')
add('growth','شهادة حضور: برنامج تدريبي – المعهد الوطني للتطوير المهني التعليمي','1go2_opGaTRxI-GmRnKAEisQVrvpvGBun','img')
add('growth','شهادة حضور: التقويم من أجل التعلم (6 ساعات)','1wcSvGhiWot8UOUfe5kjZtpEPnYH1uNei','img')
add('qudrat','تقرير الأسبوع الثاني للقدرات (المفردة الشاذة)','1QmMM33nMlXFIjnyr5yjpATWhWa8n05QQ')
add('plans','نسخة الخطة الأسبوعية – الأسبوع الثالث عشر','1bNBe6RFGePDR8_hFOfKSyGIiI5YdcFGl','docx')
add('plans','الأسبوع الثاني – كفايات لغوية ٢','1Rm6CMMUf_z7lN6gPqouKwk2YDbzzUaHs','docx')
add('schedule','جدول الحصص','1fUtc86lnwJUHyRfVzGYaN0qetGhuT4gH')
add('dist','توزيع المنهج','1ytR3_tS1JuOG3Qhxy847zJSzv_E6Q1gH')
add('waiting','تقرير حصة الاحتياط','1FJu-qFlwc4Ry2LlMKTzYKZf8tRSqAd7v')
add('waiting','تقرير تنفيذ حصة انتظار ٣','13Vlb9-yvh3IzsQD5kFTdKCe5fUyZBMli','docx')
# number duplicate titles
for sec,lst in files.items():
    cnt={}
    for f in lst: cnt[f['t']]=cnt.get(f['t'],0)+1
    seen={}
    for f in lst:
        if cnt[f['t']]>1:
            seen[f['t']]=seen.get(f['t'],0)+1; f['t']=f"{f['t']} ({seen[f['t']]})"
json.dump(files,open('files.json','w'),ensure_ascii=False,indent=0)
print({k:len(v) for k,v in files.items()}, sum(len(v) for v in files.values()))
