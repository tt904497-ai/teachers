"""تغطية أسماء الطالبات بتمويه ناعم. الإحداثيات نسب مئوية من الصورة."""
from PIL import Image,ImageDraw,ImageFilter,ImageOps
def go(src,out,shapes=(),crop=None,r=None):
    im=ImageOps.exif_transpose(Image.open('src/'+src)).convert('RGB'); W,H=im.size
    if shapes:
        r=r or W/70; s=max(1,int(W/60)); m=Image.new('L',im.size); d=ImageDraw.Draw(m)
        bl=im.resize((W//s,H//s),Image.BOX).resize((W,H),Image.BICUBIC).filter(ImageFilter.GaussianBlur(r*.7))
        for q in shapes:
            q=[(q[0],q[1]),(q[2],q[1]),(q[2],q[3]),(q[0],q[3])] if not isinstance(q[0],tuple) else q
            d.polygon([(x*W/100,y*H/100) for x,y in q],fill=255)
        im=Image.composite(bl,im,m.filter(ImageFilter.GaussianBlur(W/500)))
    if crop: im=im.crop(tuple(int(c*(W,H)[i%2]/100) for i,c in enumerate(crop)))
    im.save(f'img/{out}.jpg',quality=93)
go('6578 (13).jpeg','c13',[[12.3,62.5,27,65.2],[66,62.3,72.8,65.2],[0,77,10.4,80],[37.6,84.2,50.2,87.4],[74.8,84.1,89.2,87.6]])
go('6578 (16).jpeg','c16',[[29.5,63.2,37,66.8],[0,76.8,7,81.5],[59.5,79.9,74,83.2]],crop=(0,0,100,86))
go('6578 (14).jpeg','c14',[[1.2,72.4,9.3,75.8],[(15.8,77.6),(18.2,77.2),(23,82.6),(21,84)],[0,83.5,7,88],[20.6,51.8,31,54.3],[27,58.5,36,61],[41,58.3,46,62.3]])
go('6578 (15).jpeg','c15',[[1.2,58.2,39.6,63],[55,77.4,74.5,80.8]])
go('6578 (21).jpeg','c21',[[57.5,84,81.8,92.6],[51,86.2,58,92]],r=9)
go('6578 (17).jpeg','c17')
for n,b in {4:[50,23.5,82,27.2],5:[49,22.3,84,26],6:[47.5,18.3,79,21.5],7:[48.5,19.3,82,23.2],8:[44,22.8,77,26.6],9:[56,26.5,89,29.8]}.items(): go(f'6578 ({n}).jpeg',f't{n}',[b])
for n,b in {3:[52,20,84,23.2],4:[46,19.3,79,22.6],5:[47,19,83,22.3],6:[43,18.8,76,22],7:[44,17.4,84,20.4],8:[46,23,82,26.4],9:[54,27.7,84,31],10:[44,28,78,31.4]}.items(): go(f'34567 ({n}).jpeg',f'm{n}',[b])
