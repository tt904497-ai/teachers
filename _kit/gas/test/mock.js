// يشغّل Code.gs الحقيقي على درايف وهمي في الذاكرة
const fs=require('fs'),vm=require('vm'),http=require('http'),crypto=require('crypto');
let n=0; const now=()=>new Date();
class It{constructor(a){this.a=a;this.i=0}hasNext(){return this.i<this.a.length}next(){return this.a[this.i++]}}
class Node_{constructor(name,p){this.name=name;this.id='ID'+String(++n).padStart(28,'0');this.p=p;this.tr=false;this.t=now()} getId(){return this.id} getName(){return this.name} getParents(){return new It(this.p?[this.p]:[])} isTrashed(){return this.tr} setTrashed(v){this.tr=v} getUrl(){return 'https://drive/'+this.id} getDateCreated(){return this.t}}
class File_ extends Node_{constructor(name,p,b,m){super(name,p);this.b=b;this.m=m} getMimeType(){return this.m} getSize(){return this.b.length} getBlob(){return {getDataAsString:()=>this.b.toString('utf8')}} setContent(s){this.b=Buffer.from(s,'utf8')}}
class Folder_ extends Node_{constructor(name,p){super(name,p);this.c=[]} getFolders(){return new It(this.c.filter(x=>x instanceof Folder_&&!x.tr))} getFiles(){return new It(this.c.filter(x=>x instanceof File_&&!x.tr))} getFoldersByName(k){return new It(this.c.filter(x=>x instanceof Folder_&&x.name===k&&!x.tr))} getFilesByName(k){return new It(this.c.filter(x=>x instanceof File_&&x.name===k&&!x.tr))} createFolder(k){const f=new Folder_(k,this);this.c.push(f);return f} createFile(a,b,m){const f=typeof a==='string'?new File_(a,this,Buffer.from(b,'utf8'),m):new File_(a.name,this,a.bytes,a.mime);this.c.push(f);return f} setSharing(){} addEditor(){}}
const root=new Folder_('My Drive',null); const walk=(f,id)=>{ for(const x of f.c){ if(x.id===id) return x; if(x.c){ const r=walk(x,id); if(r) return r; } } };
const srch=(q,files)=>{ calls.n++; const ids=[...q.matchAll(/'([^']+)' in parents/g)].map(x=>x[1]),o=[]; if(process.env.NOSEARCH) throw new Error('x'); for(const i of ids) for(const c of walk(root,i).c) if(!c.tr&&!!c.b===!!files) o.push(c); return new It(o); }; const calls={n:0};
const props={},cache={};
const ctx={Logger:{log(){}} ,console,
 DriveApp:{Access:{},Permission:{},getRootFolder:()=>root,createFolder:k=>root.createFolder(k),getFoldersByName:k=>root.getFoldersByName(k),getFolderById:i=>{const f=walk(root,i);if(!f||!f.c)throw new Error('No folder '+i);return f},searchFiles:q=>srch(q,1),searchFolders:q=>srch(q,0),getFileById:i=>{const f=walk(root,i);if(!f||f.c)throw new Error('No file');return f}},
 PropertiesService:{getScriptProperties:()=>({getProperty:k=>k in props?props[k]:null,setProperty:(k,v)=>{props[k]=String(v)},deleteProperty:k=>{delete props[k]}})},
 CacheService:{getScriptCache:()=>({get:k=>cache[k]??null,put:(k,v)=>{ if(Buffer.byteLength(v)>100*1024) throw new Error('Argument too large: value'); cache[k]=v},remove:k=>{delete cache[k]}})},
 LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
 Utilities:{getUuid:()=>crypto.randomUUID(),base64Decode:s=>Buffer.from(s,'base64'),newBlob:(bytes,mime,name)=>({bytes,mime,name})},
 ContentService:{MimeType:{JSON:'application/json',JAVASCRIPT:'application/javascript'},createTextOutput:t=>({t,setMimeType(m){this.m=m;return this}})}};
vm.createContext(ctx); vm.runInContext(fs.readFileSync(process.argv[2]||'Code.gs','utf8'),ctx);
props.SETUP_KEY='testkey';
const st=JSON.parse(fs.readFileSync('structure.json','utf8'));
const get=q=>ctx.doGet({parameter:q}).t;
const A=JSON.parse(get({action:'new',key:'testkey',name:'أمل',structure:JSON.stringify(st)})), B=JSON.parse(get({action:'new',key:'testkey',name:'أخرى',structure:JSON.stringify(st.slice(0,2))}));
const lk=JSON.parse(get({action:'link',key:'testkey',root:A.id,slug:'amal'})), lb=JSON.parse(get({action:'link',key:'testkey',root:B.id,slug:'other'}));
fs.writeFileSync('mock.json',JSON.stringify({A:A.id,B:B.id,link:lk.link,linkB:lb.link}));
http.createServer((rq,rs)=>{ const u=new URL(rq.url,'http://x'); if(u.pathname==='/dump'){ const d=f=>f.c?{n:f.name,id:f.id,c:f.c.filter(x=>!x.tr).map(d)}:{n:f.name,id:f.id,size:f.b.length,m:f.m}; rs.end(JSON.stringify(d(root))); return; }
 const parts=[]; rq.on('data',c=>parts.push(c)); rq.on('end',()=>{ if(u.searchParams.has('root')&&u.searchParams.get('root').startsWith('1pt')) u.searchParams.set('root',A.id); const o=rq.method==='POST'?ctx.doPost({postData:{contents:Buffer.concat(parts).toString('utf8')}}):ctx.doGet({parameter:Object.fromEntries(u.searchParams)}); setTimeout(()=>{ rs.setHeader('content-type',o.m); rs.setHeader('access-control-allow-origin','*'); rs.end(o.t); },+process.env.LAG||300); }); }).listen(8200,()=>console.log('up',lk.link.replace(/\.\w+$/,'.***')));
