"""واجهة «الاسم من الشواهد»: رسم الاسم الأول من خط ليلزار، ولوحة صور مصغرة لكل الشواهد المحلية (mosaic.webp)."""
import os,math,uharfbuzz as hb,tempfile
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from PIL import Image,ImageOps,ImageStat
def outline(word,path='site/fonts/lalezar-arabic-400-normal.woff2'):
    f=TTFont(path); f.flavor=None; t=tempfile.mktemp('.ttf'); f.save(t)
    font=hb.Font(hb.Face(open(t,'rb').read())); gs=f.getGlyphSet(); o=f.getGlyphOrder(); b=hb.Buffer(); b.add_str(word); b.guess_segment_properties(); hb.shape(font,b)
    pen=SVGPathPen(gs,ntos=lambda v:str(round(v))); bp=BoundsPen(gs); x=0; k=1000/f['head'].unitsPerEm
    for g,p in zip(b.glyph_infos,b.glyph_positions):
        tr=(k,0,0,-k,(x+p.x_offset)*k,-p.y_offset*k); n=o[g.codepoint]; assert n!='.notdef',word; gs[n].draw(TransformPen(pen,tr)); gs[n].draw(TransformPen(bp,tr)); x+=p.x_advance
    return dict(d=pen.getCommands(),b=[round(v) for v in bp.bounds])
def sprite(F,files,out='site/mosaic.webp',w=96,h=128,cols=12):
    L=[f for v in F.values() for f in v if f.get('th') and f.get('s') and not f.get('nc') and not f.get('x')]
    S=Image.new('RGB',(cols*w,math.ceil(len(L)/cols)*h),'white'); m={}
    for i,f in enumerate(L):
        im=ImageOps.fit(Image.open(os.path.join(files,f['th'])).convert('RGB'),(w,h),Image.LANCZOS,centering=(.5,.12)); S.paste(im,(i%cols*w,i//cols*h)); m[f['s']]=[i,round(ImageStat.Stat(im.convert('L')).mean[0])]
    S.save(out,quality=74,method=6); print('mosaic',len(L),S.size,os.path.getsize(out)//1024,'KB'); return dict(w=w,h=h,cols=cols,m=m)
