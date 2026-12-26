# اختبار السكربت وحده: الصلاحيات والحدود
import json,urllib.request,base64
J=json.load(open('mock.json')); tok=J['link'].split('.')[-1]; tokB=J['linkB'].split('.')[-1]
def post(**k):
    r=urllib.request.Request('http://127.0.0.1:8200/',json.dumps(k).encode(),{'content-type':'text/plain'}); return json.load(urllib.request.urlopen(r))
def get(q): return json.load(urllib.request.urlopen('http://127.0.0.1:8200/?'+q))
b=base64.b64encode(b'x'*1000).decode()
print('no token',post(do='load')); print('bad',post(do='load',token='a'*24))
d=post(do='load',token=tok); print('load',d['ok'],len(d['groups']),d['slug'],d['edits'])
u=post(do='upload',token=tok,g=3,j=4,gn='x',ln='y',title='شهادة / تجربة\n',ext='pdf',data=b); print(u)
print('html',post(do='upload',token=tok,g=3,j=4,title='a',ext='html',data=b)); print('leaf',post(do='upload',token=tok,g=99,j=1,title='a',ext='pdf',data=b)); print('empty',post(do='upload',token=tok,g=3,j=4,title='',ext='pdf',data=b))
print('big',post(do='upload',token=tok,g=3,j=4,title='a',ext='pdf',data='A'*42_000_000))
print('cross trash',post(do='trash',token=tokB,id=u['file']['id'])); 
print('save',post(do='save',token=tok,patch={'title':{'n58':'جدول','__proto__':'x'},'hide':{'n67':1},'links':{'a1':{'k':'growth','t':'ر','u':'javascript:alert(1)'},'a2':{'k':'growth','t':'ر','u':'https://youtu.be/abcdefghijk'}},'evil':{'a':1}}))
print('del',post(do='save',token=tok,patch={'title':{'n58':None}})['edits'])
print('site',{k:v for k,v in get('root='+J['A']).items() if k in('ok','edits')}); print('other',get('root='+J['B'])['edits'])
print('toolong',post(do='save',token=tok,patch={'text':{'intro':['ا'*70000]}}))
print('trash',post(do='trash',token=tok,id=u['file']['id'])); print('nokey',get('action=link&root='+J['A']+'&slug=amal'))
r=get('action=link&key=testkey&root='+J['A']+'&slug=amal'); print('same link',r['link']==J['link']); r=get('action=link&key=testkey&renew=1&root='+J['A']+'&slug=amal'); print('renewed',r['link']!=J['link'],post(do='load',token=tok).get('code'), post(do='load',token=r['link'].split('.')[-1])['ok'])
print('old doGet', get('root='+J['A'])['ok'])
