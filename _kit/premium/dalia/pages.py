"""صفحات داليا المصورة: تجميع اللقطات، وتغطية رقم الهوية والجوالات وأسماء الطلاب ووجوههم. الإحداثيات بالبكسل على الصفحة المجمعة."""
from PIL import Image,ImageDraw,ImageFilter
R='/home/claude/dal/raw/'; K=1529/1552
def page(k):
    a=[Image.open(f'{R}{k}-{i}.jpg').convert('RGB') for i in range(3)]; W,H=round(1500*K),round(2122*K); p=Image.new('RGB',(W,H),'white')
    for im,y in zip(a,(0,round(780*K),round(1325.4545*K))): p.paste(im.crop((0,0 if y==0 else 3,W,784)),(0,y if y==0 else y+3))
    return p
def one(k,w,h,top=0): return Image.open(f'{R}{k}-0.jpg').convert('RGB').crop((0,top,w,h))
def cover(im,boxes,col=(205,214,212)):
    d=ImageDraw.Draw(im)
    for b in boxes: d.rounded_rectangle(b,radius=min((b[3]-b[1])*.3,9),fill=col)
    return im
def haze(im,boxes,n=9,oval=True):
    for b in boxes:
        c=im.crop(b); w,h=c.size; s=c.resize((max(3,round(w/n)),max(3,round(h/n))),Image.BOX).resize((w,h),Image.BICUBIC).filter(ImageFilter.GaussianBlur(n/2))
        m=Image.new('L',(w,h),0); d=ImageDraw.Draw(m); (d.ellipse if oval else d.rectangle)((0,0,w,h),fill=255); im.paste(s,b[:2],m.filter(ImageFilter.GaussianBlur(2)) if oval else m)
    return im
S1,S2=768,1306
def sh(l,y): return [(a,b+y,c,d+y) for a,b,c,d in l]
P={}
P['39']=cover(page('39'),sh([(1036,537,1100,554),(398,539,463,556)],S1)+sh([(669,423,734,440)],S2))
P['40']=cover(page('40'),sh([(293,539,359,555)],S1))
ring=[(1262,64),(1175,64),(1088,64),(1305,124),(1305,210),(1305,296),(1305,383),(1301,469),(1224,491),(1137,491),(1057,474),(1050,388),(1050,302),(1050,216),(1050,129)]
P['37']=cover(cover(page('37'),sh([(x-33,y-9,x+33,y+9) for x,y in ring],S2),(222,224,236)),sh([(824,y-12,930,y+12) for y in (16,152,288,424)]+[(826,549,930,571)],S2),(226,228,232))
P['44']=cover(page('44'),sh([(1222,521,1296,741)],S1))
P['45']=cover(page('45'),sh([(1106,420,1224,440),(1086,467,1214,509),(724,420,840,440),(335,419,447,439)],S1),(214,212,206))
P['36']=haze(page('36'),sh([(530,292,618,416)],S2),n=11,oval=False)
P['43']=haze(page('43'),sh([(803,384,907,540),(789,484,826,528)],S1),n=17)
P['46']=haze(page('46'),sh([(1064,356,1150,486),(1055,440,1086,476)],S1),n=15)
P['o1']=one('o1',1078,764,8); P['o2']=one('o2',1078,768,10); P['o3']=one('o3',1078,756,0); P['o4']=one('o4',1077,772,14); P['o5']=cover(one('o5',974,724,60),[(390,311,510,335)],(222,222,224))
P['c2']=cover(one('c2',1112,770,5),[(448,382,560,405)]); P['c1']=cover(one('c1',1121,770,1),[(450,386,562,409)]); P['c3']=cover(one('c3',1118,771,3),[(451,384,563,407)])
P['c4']=cover(one('c4',940,768,5),[(186,343,295,364)]); P['c5']=one('c5',1097,770,14); P['c6']=one('c6',1090,770,2); P['c7']=one('c7',1086,771,6)
P['t1']=one('t1',1089,770,4); P['t2']=one('t2',1240,810,0).crop((6,0,1240,810)); P['t3']=cover(one('t3',1246,808,0),[]); P['t4']=one('t4',1157,770,2); P['t5']=one('t5',1072,768,10)
a=Image.open(R+'cv-0.jpg').convert('RGB'); b=Image.open(R+'cv-1.jpg').convert('RGB'); cv=Image.new('RGB',(858,1221),'white'); cv.paste(a.crop((0,0,858,812)),(0,0)); cv.paste(b.crop((0,300,858,812)),(0,300+409))
P['cv']=cover(cv.crop((6,8,856,1211)),[(118,576,242,602),(8,625,186,651)],(208,166,26))
if __name__=='__main__':
    import os
    for k,im in P.items(): im.save(f'build/{k}.png')
    L=['39','40','37','44','45','36','43','46','cv']; s=Image.new('RGB',(5*600,2*860),'gray')
    for i,k in enumerate(L): t=P[k].copy(); t.thumbnail((596,850)); s.paste(t,(i%5*600,i//5*860))
    s.save('A.png')
    L=['c1','c2','c3','c4','c5','c6','c7','o1','o2','o3','o4','o5','t1','t2','t3','t4','t5']; s=Image.new('RGB',(5*520,4*370),'gray')
    for i,k in enumerate(L): t=P[k].copy(); t.thumbnail((516,364)); s.paste(t,(i%5*520,i//5*370))
    s.save('B.png')
