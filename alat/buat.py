"""Pecah portal satu berkas menjadi web app: index.html ringan + img/ + sw.js. Pakai: python3 buat.py portal.html keluaran/ ikon-512.png"""
import re,json,base64,hashlib,sys,pathlib,shutil
from PIL import Image
src,out,ikon=sys.argv[1],pathlib.Path(sys.argv[2]),sys.argv[3]
s=open(src,encoding='utf-8').read();(out/'img').mkdir(parents=True,exist_ok=True);(out/'icons').mkdir(exist_ok=True)
for f in (out/'img').glob('*.webp'): f.unlink()
m=re.search(r'(id="d-img">)(.*?)(</script>)',s,re.S);im=json.loads(m[2].replace('<\\/','</'));peta={};
for k,v in im.items():
    b=base64.b64decode(v.split(',',1)[1]);n='img/'+hashlib.sha256(b).hexdigest()[:16]+'.webp';(out/n).write_bytes(b);peta[k]=n
s=s[:m.start(2)]+json.dumps(peta,separators=(',',':'))+s[m.end(2):]
A=Image.open(ikon).convert('RGBA')
for n in(192,512): A.resize((n,n),Image.LANCZOS).save(out/f'icons/icon-{n}.png',optimize=True)
w=A.getpixel((256,24));M=Image.new('RGBA',(512,512),w if w[3]==255 else (11,92,116,255));t=A.resize((400,400),Image.LANCZOS);M.paste(t,(56,56),t);M.convert('RGB').save(out/'icons/maskable-512.png',optimize=True)
(out/'manifest.webmanifest').write_text(json.dumps({'id':'./','name':'KFR Clinical Assessment & Scoring Center','short_name':'KFR Asesmen','description':'Pemeriksaan dan skoring kedokteran fisik dan rehabilitasi. Alat bantu belajar, bukan diagnosis.','lang':'id','start_url':'./','scope':'./','display':'standalone','background_color':'#e8f0f3','theme_color':'#0b5c74','icons':[{'src':'icons/icon-192.png','sizes':'192x192','type':'image/png'},{'src':'icons/icon-512.png','sizes':'512x512','type':'image/png'},{'src':'icons/maskable-512.png','sizes':'512x512','type':'image/png','purpose':'maskable'}]},ensure_ascii=False,indent=1),encoding='utf-8')
a='<link rel="icon"';assert s.count(a)==1
s=s.replace(a,'<link rel="manifest" href="manifest.webmanifest"><meta name="robots" content="noindex"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="KFR Asesmen">'+a)
i=s.rindex('</body>')
s=s[:i]+'''<script>
if('serviceWorker'in navigator&&location.protocol!=='file:'){
 const lama=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(r=>{if(navigator.onLine)r.active.postMessage('gambar')}).catch(()=>{});
 navigator.serviceWorker.addEventListener('message',e=>{if(e.data==='lengkap'&&!localStorage.getItem('kfr-luring')){try{localStorage.setItem('kfr-luring','1')}catch(x){}toast(tr('Portal siap dipakai tanpa internet','The portal now works offline'))}});
 if(lama)navigator.serviceWorker.addEventListener('controllerchange',()=>toast(tr('Versi baru siap. Tutup lalu buka lagi portal ini','A new version is ready. Close and reopen this portal')));
}
</script>
'''+s[i:]
(out/'index.html').write_text(s,encoding='utf-8')
core=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];g=sorted(set(peta.values()))
v=hashlib.sha256((s+json.dumps(g)).encode()).hexdigest()[:12]
(out/'sw.js').write_text('''/* dibuat oleh alat/buat.py, jangan diubah dengan tangan */
const P='kfr-asesmen-',INTI=P+'inti-%s',GBR=P+'gambar',CORE=%s,IMG=%s;
const bersih=async()=>{for(const k of await caches.keys())if(k.startsWith(P+'inti-')&&k!==INTI)await caches.delete(k)};
self.addEventListener('install',e=>e.waitUntil(caches.open(INTI).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
/* alamat github.io dipakai bersama aplikasi lain: hanya hapus cache milik portal ini */
self.addEventListener('activate',e=>e.waitUntil((async()=>{await bersih();
 const c=await caches.open(GBR),ada=new Set(IMG.map(u=>new URL(u,self.registration.scope).href));for(const r of await c.keys())if(!ada.has(r.url))await c.delete(r);await self.clients.claim()})()));
/* aplikasi lain di alamat yang sama bisa menghapus semua cache, jadi berkas inti dilengkapi lagi di sini */
self.addEventListener('message',e=>{if(e.data==='gambar')e.waitUntil((async()=>{await bersih();const n=await caches.open(INTI);if(!await n.match('./'))await n.addAll(CORE);const c=await caches.open(GBR),p=new Set((await c.keys()).map(r=>r.url)),q=IMG.filter(u=>!p.has(new URL(u,self.registration.scope).href));
 for(let i=0;i<q.length;i+=6)await c.addAll(q.slice(i,i+6));e.source&&e.source.postMessage('lengkap')})().catch(()=>{}))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{if(r.mode==='navigate'){const d=u.pathname.replace(/index\\.html$/,'')===new URL(self.registration.scope).pathname;return(d&&await (await caches.open(INTI)).match('./'))||fetch(r)}
 const inti=await (await caches.open(INTI)).match(r);if(inti)return inti;const c=await caches.open(GBR),h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok&&u.pathname.includes('/img/'))c.put(r,n.clone());return n})())});
'''%(v,json.dumps(core),json.dumps(g)),encoding='utf-8')
print(len(im),'gambar',len(g),'berkas; index',len(s.encode())//1024,'KB; versi',v)
