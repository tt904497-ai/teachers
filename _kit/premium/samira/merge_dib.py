import pikepdf
from pikepdf import Pdf,Matrix
S=Pdf.open('dib.pdf'); B=Pdf.open('body.pdf')
def background(pg):
    """الصفحة بقالب المدرسة بدون نص المحتوى: حذف كتل النص الواقعة بين الترويسة والتذييل"""
    out=[];stack=[];m=Matrix();buf=None;rm=0
    for ops,op in pikepdf.parse_content_stream(pg):
        o=str(op)
        if buf is not None:
            buf.append((ops,op))
            if o=='Tm': tm=Matrix(*[float(v) for v in ops])
            if o=='Td': tm=Matrix(1,0,0,1,float(ops[0]),float(ops[1]))@tm
            if o=='ET':
                y=(tm@m).f
                if y>745: out+=buf
                else: rm+=1
                buf=None
            continue
        if o=='q': stack.append(m)
        elif o=='Q': m=stack.pop()
        elif o=='cm': m=Matrix(*[float(v) for v in ops])@m
        if o=='BT': buf=[(ops,op)]; tm=Matrix(); continue
        out.append((ops,op))
    print('removed text blocks',rm); return pikepdf.unparse_content_stream(out)
bg=Pdf.new(); bg.pages.append(S.pages[28]); bg.pages[0].Contents=bg.make_stream(background(S.pages[28])); bg.save('bg.pdf')
def newpage(i):
    d=Pdf.open('bg.pdf'); p=d.pages[0]; p.add_overlay(B.pages[i]); return d
O=Pdf.new(); keep=[]
def add(d,i): O.pages.append(d.pages[i])
for i in range(9): add(S,i)
k=newpage(9); keep.append(k); add(k,0)
for i in range(9,27): add(S,i)
for i in (28,29): k=newpage(i); keep.append(k); add(k,0)
for i in range(29,34): add(S,i)
O.docinfo['/Title']='ديباجة سجل المعلمة سميرة الحمدي 1448هـ'; O.docinfo['/Author']='سميرة محمد الحمدي'
O.remove_unreferenced_resources(); O.save('new-final.pdf',object_stream_mode=pikepdf.ObjectStreamMode.generate,compress_streams=True)
print(len(O.pages))
