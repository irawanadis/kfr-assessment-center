const {chromium,devices}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const R=process.argv[2],B='/kfr-assessment-center/',T={html:'text/html; charset=utf-8',js:'text/javascript',json:'application/json',webmanifest:'application/manifest+json',png:'image/png',webp:'image/webp'};
let hit=0;const srv=http.createServer((q,s)=>{hit++;let u=decodeURIComponent(q.url.split('?')[0]);if(!u.startsWith(B)){s.writeHead(404);return s.end()}let f=path.join(R,u.slice(B.length)||'index.html');fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);return s.end('x')}s.writeHead(200,{'content-type':T[f.split('.').pop()]||'text/plain'});s.end(d)})});
(async()=>{await new Promise(r=>srv.listen(8123,r));const U='http://localhost:8123'+B;let ok=0,no=0;const c=(n,v,x='')=>{v?ok++:no++;console.log(v?'ok ':'GAGAL',n,x)};
const b=await chromium.launch(),x=await b.newContext({...devices['Pixel 7']}),p=await x.newPage();const err=[],luar=[],r404=[];p.on('pageerror',e=>err.push(e.message));x.on('request',r=>{if(!/^(http:\/\/localhost:8123|data:|blob:)/.test(r.url()))luar.push(r.url())});x.on('response',r=>{if(r.status()>=400)r404.push(r.url())});
await p.goto(U);await p.waitForFunction(()=>document.querySelector('main')?.innerText.length>200);
await p.waitForFunction(()=>localStorage.getItem('kfr-luring')==='1',null,{timeout:60000});
const n=await p.evaluate(async()=>{const o={};for(const k of await caches.keys())o[k]=(await(await caches.open(k)).keys()).length;return o});c('cache lengkap',Object.values(n).includes(330)&&Object.values(n).includes(4),JSON.stringify(n));
const cdp=await x.newCDPSession(p);const ie=await cdp.send('Page.getInstallabilityErrors');c('bisa dipasang',!ie.installabilityErrors.filter(e=>e.errorId!=='in-incognito').length,JSON.stringify(ie));
const m=await cdp.send('Page.getAppManifest');c('manifest',!m.errors.length,JSON.stringify(m.errors));
// persist data, stop server => truly offline
await p.evaluate(()=>localStorage.setItem('uji-x','1'));srv.closeAllConnections();await new Promise(r=>srv.close(r));const h0=hit;
await p.reload();await p.waitForFunction(()=>document.querySelector('main')?.innerText.length>200);c('buka ulang saat server mati',true);
const imgs=await p.evaluate(async()=>{const t=[...new Set(Object.values(JSON.parse(document.getElementById('d-img').textContent)))];let bad=0;for(const u of t){const i=new Image();i.src=u;try{await i.decode();if(!i.naturalWidth)bad++}catch(e){bad++}}return[t.length,bad]});c('gambar tampil luring',imgs[0]===330&&imgs[1]===0,imgs.join('/'));
const ids=await p.evaluate(()=>{const I=JSON.parse(document.getElementById('d-inst').textContent);return (Array.isArray(I)?I:Object.values(I)).map(i=>i.id||i.i)});
const links=new Set();for(const h of ['#/','#/sim'])  {await p.goto(U+h);await p.waitForTimeout(400);for(const a of await p.$$eval('a[href^="#/"]',a=>a.map(e=>e.getAttribute('href'))))links.add(a)}
let kosong=[],rusak=0;for(const h of links){await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(150);const t=await p.evaluate(()=>[document.querySelector('main').innerText.length,[...document.images].filter(i=>i.complete&&i.src&&!i.naturalWidth).length]);if(t[0]<40)kosong.push(h);rusak+=t[1]}
c('rute luring',!kosong.length&&!rusak&&links.size>10,links.size+' rute '+kosong+' rusak '+rusak);
c('tanpa galat JS',!err.length,err.slice(0,3));c('tanpa permintaan keluar',!luar.length,luar.slice(0,3));c('tanpa 404',!r404.length,r404.slice(0,3));
// bahasa dan ukuran huruf, masih luring
await p.goto(U+'#/i/bbs');const fz=()=>p.evaluate(()=>[document.documentElement.dataset.fs,getComputedStyle(document.body).fontSize]+'');const F=[await fz()];for(let i=0;i<3;i++){await p.click('#bfs');F.push(await fz())}
c('tiga ukuran huruf',F[0].startsWith('k')&&F[0]===F[3]&&new Set(F).size===3,F.join(' '));
await p.click('#bfs');await Promise.all([p.waitForNavigation(),p.click('#blg')]);await p.waitForSelector('#app h1');const e1=await p.evaluate(()=>[document.documentElement.lang,document.querySelector('.tabs button').textContent,location.hash,document.documentElement.dataset.fs]+'');
c('pindah ke Inggris',e1==='en,Examination,#/i/bbs,s',e1);await Promise.all([p.waitForNavigation(),p.click('#blg')]);await p.waitForSelector('#app h1');c('kembali ke Indonesia',await p.evaluate(()=>document.documentElement.lang+document.querySelector('.tabs button').textContent)==='idPemeriksaan');
// cache wiped by another app, server back => refilled
await new Promise(r=>srv.listen(8123,r));await p.evaluate(async()=>{for(const k of await caches.keys())await caches.delete(k)});await p.reload();await p.waitForFunction(async()=>{let n=0;for(const k of await caches.keys())n+=(await(await caches.open(k)).keys()).length;return n===334},null,{timeout:60000});c('cache pulih setelah dihapus',true);
// update keeps localStorage and shows notice
const o=fs.readFileSync(R+'/sw.js','utf8');fs.writeFileSync(R+'/sw.js',o.replace(/inti-\w+/,'inti-uji'));await p.evaluate(()=>caches.open('aplikasi-lain'));await p.reload();
await p.waitForFunction(()=>/Versi baru/.test(document.querySelector('#toast').textContent),null,{timeout:30000}).then(()=>c('pemberitahuan versi baru',true),()=>c('pemberitahuan versi baru',false));fs.writeFileSync(R+'/sw.js',o);
await p.waitForTimeout(1500);console.log(await p.evaluate(async()=>{const o={x:localStorage.getItem('uji-x')};for(const k of await caches.keys())o[k]=(await(await caches.open(k)).keys()).length;return JSON.stringify(o)}));c('data dan cache aplikasi lain aman',await p.evaluate(async()=>localStorage.getItem('uji-x')==='1'&&(await caches.keys()).includes('aplikasi-lain')&&(await caches.keys()).filter(k=>k.includes('inti')).length===1));
await b.close();srv.close();srv.closeAllConnections();console.log(ok,'lulus',no,'gagal')})().catch(e=>{console.log('GAGAL',e);process.exit(1)});
