import asyncio,os,subprocess
from playwright.async_api import async_playwright
O='/home/claude/three/out/mada/files/'; B='http://localhost:8300/teachers/mada/'
hd=lambda t,n:f'<header><div><b>علوم الصف الثالث</b><span>الأسبوع {n}</span></div><div class=nm>الاسم: <u></u> الصف: <u class=s></u></div></header><h1>{t}</h1>'
ft='<footer><span>المعلمة لمى السالم، مدرسة الأفق الافتراضية</span><span>نموذج للعرض</span></footer>'
ln=lambda n:'<div class=ln></div>'*n
def pic(a,pts): return f'<div class=pic data-art={a}>'+''.join(f'<i style="left:{x}%;top:{y}%">{k}</i>' for k,(x,y) in enumerate(pts,1))+'</div>'
item=lambda n,s:f'<div class=it><svg viewBox="0 0 100 80">{s}</svg><b>{n}</b><em></em></div>'
G='fill="none" stroke="#17324D" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"'
S={
1:hd('سمّي أجزاء النبات',1)+f'''<h2>1. اكتبي اسم كل جزء بجانب رقمه</h2><div class=two>{pic('plant',[(50,14),(71,41),(50,57),(43,88)])}<ol class=wr><li><u></u><li><u></u><li><u></u><li><u></u></ol></div>
<h2>2. صلي كل جزء بعمله</h2><div class=mt><b>الجذر</b><i></i><i></i><span>تصنع الغذاء من ضوء الشمس</span><b>الساق</b><i></i><i></i><span>يمتص الماء من التربة</span><b>الورقة</b><i></i><i></i><span>تكوّن البذور</span><b>الزهرة</b><i></i><i></i><span>تنقل الماء إلى الأوراق</span></div>
<h2>3. فكري: وضعت سارة نبتة في خزانة مظلمة. ماذا يحدث لها؟ ولماذا؟</h2>{ln(2)}''',
2:hd('رتبي السلسلة الغذائية',2)+f'''<h2>1. اكتبي: مصدر الطاقة، أو منتج، أو مستهلك</h2><div class=two>{pic('chain',[(14,22),(26,66),(53,56),(82,48)])}<ol class=wr><li>الشمس: <u></u><li>العشب: <u></u><li>الأرنب: <u></u><li>الثعلب: <u></u></ol></div>
<h2>2. رتبي هذه المخلوقات في سلسلة غذائية: صقر، قمح، عصفور</h2><div class=ch><em></em><b>←</b><em></em><b>←</b><em></em></div><p class=nt>تذكري: السهم من الغذاء إلى من يأكله.</p>
<h2>3. ضعي دائرة حول المحلل</h2><div class=opt><span>الفطر</span><span>النخلة</span><span>الجمل</span><span>النسر</span></div>
<h2>4. فكري: ماذا يحدث للثعالب لو قل عدد الأرانب؟</h2>{ln(2)}''',
3:hd('أكملي دورة الماء',3)+f'''<h2>1. اكتبي اسم كل مرحلة: التجمع، التبخر، الهطول، التكثف</h2><div class=two>{pic('cycle',[(22,60),(43,21),(73,45),(56,88)])}<ol class=wr><li><u></u><li><u></u><li><u></u><li><u></u></ol></div>
<h2>2. أكملي الجملة بكلمة مناسبة</h2><ul class=fl><li>الذي يسخن ماء البحر هو <u></u>.<li>عندما يبرد بخار الماء تتكون <u></u>.<li>الماء الذي يتسرب داخل الأرض يسمى الماء <u></u>.</ul>
<h2>3. فكري: من أين جاءت القطرات على سطح كوب الماء البارد من الخارج؟</h2>{ln(3)}''',
4:hd('صنفي المواد',4)+f'''<h2>1. اكتبي تحت كل صورة: صلبة، أو سائلة، أو غازية</h2><div class=its>{item('كتاب',f'<path d="M12 22q20-10 38 4 18-14 38-4v40q-20-10-38 4-18-14-38-4zM50 26v40" {G}/>')}{item('حليب',f'<path d="M30 14h40l-5 56H35z" {G}/><path d="M32 32h36l-3.500 38H35.500z" fill="#B9DCF2"/><path d="M30 14h40l-5 56H35z" {G}/>')}{item('هواء البالون',f'<path d="M50 60C26 52 24 10 50 10s24 42 0 50l-5 7h10z" {G}/><path d="M50 67q-8 6 2 11" {G}/>')}{item('حجر',f'<path d="M14 60 26 32l24-12 26 10 12 30z" {G}/>')}{item('ماء',f'<path d="M50 8c14 22 24 32 24 46a24 24 0 0 1-48 0c0-14 10-24 24-46z" {G}/>')}{item('بخار الماء',f'<path d="M26 66h48M34 54q-10-14 0-24t0-20M50 54q-10-14 0-24t0-20M66 54q-10-14 0-24t0-20" {G}/>')}</div>
<h2>2. ضعي علامة ✓ أو ✗</h2><ul class=tf><li><i></i>المادة الصلبة لها شكل ثابت.<li><i></i>العصير يحتفظ بشكله في كل كوب.<li><i></i>الهواء يملأ البالون كله.<li><i></i>عندما نسخن الجليد يصير ماءً.</ul>
<h2>3. ارسمي الجسيمات داخل كل وعاء</h2><div class=js><div><s></s>صلبة</div><div><s></s>سائلة</div><div><s></s>غازية</div></div>'''}
CSS='''@page{size:A4;margin:0}body{margin:0;background:#fff;padding:0;font:400 19px/1.7 Baloo;color:#17324D;width:210mm;height:297mm;position:relative;overflow:hidden}main{padding:12mm 15mm}header{display:flex;justify-content:space-between;align-items:center;border-bottom:4px solid #17324D;padding-bottom:3mm}header b{font-weight:800;font-size:20px;margin-inline-end:10px}.nm u{display:inline-block;width:46mm;border-bottom:2px dotted #17324D;text-decoration:none;margin-inline-end:4mm}.nm u.s{width:16mm;margin:0}h1{font-size:40px;margin:5mm 0 0}h2{font-size:22px;margin:7mm 0 3mm;font-weight:600}
.two{display:grid;grid-template-columns:104mm 1fr;gap:8mm;align-items:center}.pic{position:relative;border:3px solid #17324D;border-radius:14px;overflow:hidden;background:#EEF6FB}.pic svg{display:block;width:100%}.pic i{position:absolute;translate:-50% -50%;width:30px;height:30px;border-radius:50%;background:#fff;border:3px solid #17324D;font:800 16px/27px Baloo;text-align:center}.wr{margin:0;padding-inline-start:24px}.wr li{margin:7mm 0;white-space:nowrap}u{display:inline-block;min-width:38mm;border-bottom:2px dotted #17324D;text-decoration:none}
.mt{display:grid;grid-template-columns:26mm 14px 1fr 14px;}.mt{grid-template-columns:28mm 16px 16px 1fr;column-gap:0;row-gap:2.500mm;align-items:center}.mt i{width:12px;height:12px;border-radius:50%;border:3px solid #17324D}.mt i+i{margin-inline-start:54mm}.mt{row-gap:4mm;grid-template-columns:24mm 16px calc(54mm + 24px) 1fr}
.ln{border-bottom:2px dotted #8CA0B3;height:13mm}.ch{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:5mm;align-items:center}.ch em{height:16mm;border:3px solid #17324D;border-radius:12px}.ch b{font-size:30px}.nt{color:#48607A;margin:1mm 0 0}.opt{display:flex;gap:14mm;font-weight:600;font-size:20px}.fl{margin:0;padding-inline-start:22px}.fl li{margin:3mm 0}
.its{display:grid;grid-template-columns:repeat(6,1fr);gap:3mm}.it{text-align:center;border:3px solid #17324D;border-radius:14px;padding:2mm 1mm}.it svg{width:100%;height:20mm}.it b{display:block;font-weight:600;font-size:16px}.it em{display:block;height:9mm;border-top:2px dotted #17324D;margin:9mm 2mm 0}
.tf{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:2.500mm 6mm}.tf li{display:flex;gap:3mm;align-items:center}.tf i{width:9mm;height:9mm;border:3px solid #17324D;border-radius:8px;flex:none}.js{display:grid;grid-template-columns:repeat(3,1fr);gap:8mm;text-align:center;font-weight:600}.js s{display:block;height:64mm;border:4px solid #17324D;border-top:0;border-radius:0 0 18px 18px}
footer{position:absolute;inset:auto 15mm 8mm;padding:0;display:flex;justify-content:space-between;font-size:14px;border-top:2px solid #D3DEE8;padding-top:2mm}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); g=await b.new_page(viewport={'width':794,'height':1123})
        for n,h in S.items():
            await g.goto(B+'files/'); await g.set_content(f'<html lang=ar dir=rtl><head><base href="{B}"><link rel=stylesheet href="app.css"><style>{CSS}</style></head><body><main>{h}</main>{ft}<script src="art.js"></script></body></html>'); await g.wait_for_timeout(300)
            await g.evaluate("document.querySelectorAll('[data-art]').forEach(e=>e.insertAdjacentHTML('afterbegin',ART[e.dataset.art]()))"); await g.evaluate('document.fonts.ready'); await g.wait_for_timeout(300)
            print(n, await g.evaluate("[document.querySelector('main').getBoundingClientRect().bottom, document.querySelector('footer').getBoundingClientRect().top]"))
            await g.pdf(path=f'{O}week{n}.pdf',prefer_css_page_size=True,print_background=True); await g.screenshot(path=f'/tmp/w{n}.png')
        await b.close()
asyncio.run(main())
from PIL import Image
for n in S: Image.open(f'/tmp/w{n}.png').convert('RGB').save(f'{O}week{n}.jpg',quality=84)
c=Image.new('RGB',(794*4,1123)); [c.paste(Image.open(f'/tmp/w{n}.png').convert('RGB'),((n-1)*794,0)) for n in S]; c.resize((2000,707)).save('/home/claude/three/shots/ws.png')
