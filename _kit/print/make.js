const fs=require('fs');
const {Document,Packer,Paragraph,TextRun,ImageRun,AlignmentType,Header,HorizontalPositionRelativeFrom,VerticalPositionRelativeFrom,TextWrappingType,Table,TableRow,TableCell,WidthType,ShadingType,BorderStyle,LevelFormat,VerticalAlign}=require('docx');
const D=__dirname+'/'; const B=JSON.parse(fs.readFileSync(D+'blocks.json','utf8'));
const AR=s=>String(s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const TEAL='0A3F3D', GOLD='B8860B', BODY='Tajawal';
let inCode=false, topParen=false;
const run=(t,o={})=>new TextRun({text:t,font:o.font||BODY,size:o.size||(inCode?24:26),bold:o.bold,color:o.color||'222222',rightToLeft:true});
const P=(children,o={})=>new Paragraph({bidirectional:true,alignment:o.align||AlignmentType.BOTH,spacing:{before:o.before||0,after:o.after??120,line:o.line||(inCode?278:320),lineRule:'auto'},indent:o.indent,pageBreakBefore:o.pb,keepNext:o.keepNext,numbering:o.numbering,children});
const out=[]; let first=true;
for(const b of B){
  const [type]=b;
  if(type==='h1'){ inCode=b[1].startsWith('مدونة'); topParen=false;
    out.push(P([run(b[1],{font:'Shorooq_N1',size:inCode?40:48,color:TEAL})],{align:AlignmentType.CENTER,pb:!first,after:240,keepNext:true})); first=false; }
  else if(type==='sub') out.push(P([run(b[1],{bold:true,color:GOLD,size:26})],{align:AlignmentType.CENTER,after:200}));
  else if(type==='h2') out.push(P([run(b[1],{bold:true,color:GOLD,size:30})],{before:160,after:80,keepNext:true,align:AlignmentType.RIGHT}));
  else if(type==='art'){ topParen=false; out.push(P([run(b[1].replace('المادة(','المادة ('),{bold:true,color:TEAL,size:26})],{before:140,after:60,keepNext:true,align:AlignmentType.RIGHT})); }
  else if(type==='p') out.push(P([run(b[1])]));
  else if(type==='kv') out.push(P([run(b[1]+': ',{bold:true,color:TEAL}),run(b[2])],{after:100}));
  else if(type==='li'){
    if(b[2]){ const paren=b[3]; if(paren) topParen=true;
      const lvl = (!paren && topParen) ? 1 : 0; const num='('+AR(b[2].replace(/[\.\)]/,''))+') ';
      out.push(P([run(num,{bold:true,color:lvl?GOLD:TEAL}),run(b[1])],{indent:{right:lvl?720:0},after:90}));
    } else out.push(P([run(b[1])],{numbering:{reference:'dots',level:0},after:80}));
  }
  else if(type==='sign'){ out.push(P([run(b[1],{bold:true,color:TEAL})],{align:AlignmentType.LEFT,before:500,after:40})); out.push(P([run(b[2],{bold:true,color:TEAL})],{align:AlignmentType.LEFT})); }
  else if(type==='cal'){
    const W=[4406,2500,2500]; const bd={style:BorderStyle.SINGLE,size:4,color:'C9A227'}; const borders={top:bd,bottom:bd,left:bd,right:bd};
    out.push(new Table({width:{size:9406,type:WidthType.DXA},columnWidths:W,visuallyRightToLeft:true,rows:b[1].map((r,i)=>new TableRow({tableHeader:i===0,children:r.map((c,j)=>new TableCell({width:{size:W[j],type:WidthType.DXA},borders,verticalAlign:VerticalAlign.CENTER,
      shading:i===0?{type:ShadingType.CLEAR,fill:TEAL,color:'auto'}:(/بداية/.test(r[0])?{type:ShadingType.CLEAR,fill:'EAF2F1',color:'auto'}:undefined),
      margins:{top:90,bottom:90,left:100,right:100},
      children:[P([run(c,{bold:i===0||/بداية/.test(r[0]),color:i===0?'FFFFFF':'222222',size:22})],{align:j?AlignmentType.CENTER:AlignmentType.RIGHT,after:0,line:270})]}))}))}));
  }
  else if(type==='qr'){ out.push(P([new ImageRun({type:'png',data:fs.readFileSync(D+b[1]+'.png'),transformation:{width:280,height:280}})],{align:AlignmentType.CENTER,before:1400,after:200,line:240}));
    out.push(P([run(b[2],{bold:true,color:GOLD,size:28})],{align:AlignmentType.CENTER})); }
}
const bg=new ImageRun({type:'png',data:fs.readFileSync(D+'bg.png'),transformation:{width:794,height:1123},floating:{horizontalPosition:{relative:HorizontalPositionRelativeFrom.PAGE,offset:0},verticalPosition:{relative:VerticalPositionRelativeFrom.PAGE,offset:0},behindDocument:true,wrap:{type:TextWrappingType.NONE}}});
const doc=new Document({
  numbering:{config:[{reference:'dots',levels:[{level:0,format:LevelFormat.BULLET,text:'◆',alignment:AlignmentType.RIGHT,style:{paragraph:{indent:{right:500,hanging:300}},run:{color:GOLD,size:18}}}]}]},
  styles:{default:{document:{run:{font:BODY,size:26,rightToLeft:true}}}},
  sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:2380,bottom:1600,left:1250,right:1250,header:300,footer:300}}},
    headers:{default:new Header({children:[new Paragraph({children:[bg]})]})},children:out}]});
Packer.toBuffer(doc).then(b=>fs.writeFileSync(process.argv[2],b));
