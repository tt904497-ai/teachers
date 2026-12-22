const fs=require('fs');
const {Document,Packer,Paragraph,TextRun,ImageRun,AlignmentType,HorizontalPositionRelativeFrom,VerticalPositionRelativeFrom,TextWrappingType,PageBreak}=require('docx');
const D=__dirname+'/';
const bg=fs.readFileSync(D+'bg.png');
const pages=[['عروض البوربوينت','ppt'],['أوراق العمل','ws'],['الإنتاج المعرفي','know','إعداد ملزمة القدرات (القسم اللفظي)'],['شهادات الشكر','thanks'],['ملزمة الكفايات اللغوية','kafayat','الصف الثاني الثانوي (2-1)'],['إنجازات الطالبات','achieve']];
const EMU=9525; // px->emu at 96dpi
const children=[];
pages.forEach(([title,qr,sub],i)=>{
  const ps=[];
  ps.push(new Paragraph({children:[new ImageRun({type:'png',data:bg,transformation:{width:794,height:1123},
    floating:{horizontalPosition:{relative:HorizontalPositionRelativeFrom.PAGE,offset:0},verticalPosition:{relative:VerticalPositionRelativeFrom.PAGE,offset:0},behindDocument:true,wrap:{type:TextWrappingType.NONE}}})],spacing:{before:0,after:0}}));
  ps.push(new Paragraph({bidirectional:true,alignment:AlignmentType.CENTER,spacing:{before:sub?5300:5500,after:sub?120:500},
    children:[new TextRun({text:title,font:'Shorooq_N1',size:88,color:'0A3F3D',rightToLeft:true})]}));
  if(sub) ps.push(new Paragraph({bidirectional:true,alignment:AlignmentType.CENTER,spacing:{before:0,after:380},
    children:[new TextRun({text:sub,font:'Arial',size:30,bold:true,color:'B8860B',rightToLeft:true})]}));
  ps.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:0,after:0},
    children:[new ImageRun({type:'png',data:fs.readFileSync(D+qr+'.png'),transformation:{width:310,height:310}})]}));
  if(i<pages.length-1) ps.push(new Paragraph({children:[new PageBreak()]}));
  children.push(...ps);
});
const doc=new Document({sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:0,bottom:0,left:0,right:0,header:0,footer:0}}},children}]});
Packer.toBuffer(doc).then(b=>fs.writeFileSync(process.argv[2],b));
