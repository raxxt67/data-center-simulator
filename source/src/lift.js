const lg=new THREE.Group();lg.userData={t:'x'};sc.add(lg);
const steel=col(0xaab2bd,{metalness:.5,roughness:.35}),car=new THREE.Group();lg.add(car);
const bx=(w,h,d,m,x,y,z,p=lg,t)=>{const b=box(w,h,d,m,x,y,z,p);b.castShadow=false;if(t)b.userData=t;return b};
function sign(t){const c=document.createElement('canvas');c.width=c.height=64;const x=new THREE.CanvasTexture(c),set=s=>{const g=c.getContext('2d');g.fillStyle='#111';g.fillRect(0,0,64,64);g.fillStyle='#ffd23f';g.font='bold 46px sans-serif';g.fillText(s,16,48);x.needsUpdate=true};set(t);return{m:new THREE.MeshBasicMaterial({map:x}),set}}
bx(.1,9.75,3.2,steel,10.05,4.87,2);for(const z of[.45,3.55])bx(3.1,9.75,.1,steel,8.55,4.87,z);
for(const z of[.83,3.17])bx(.1,9.75,.75,steel,7.05,4.87,z);
bx(.1,3.5,1.6,steel,7.05,4.45,2);bx(.1,.85,1.6,steel,7.05,9.33,2);
bx(2.6,.06,2.6,dark,8.5,.03,2,car);bx(2.6,.06,2.6,steel,8.5,2.75,2,car);bx(1,.02,1,new THREE.MeshBasicMaterial({color:0xfff8e0}),8.5,2.71,2,car);
bx(.04,2.7,2.5,steel,9.8,1.35,2,car);for(const z of[.75,3.25])bx(2.6,2.7,.04,steel,8.5,1.35,z,car);
for(const[f,s,y]of[[1,'▲',1.5],[0,'▼',1.2]])bx(.2,.2,.04,[dark,dark,dark,dark,dark,sign(s).m],8.1,y,3.21,car,{t:'lbtn',f});
const ind=sign('1');for(const f of[0,1]){bx(.02,.34,.4,[dark,ind.m,dark,dark,dark,dark],6.98,f*Y+2.95,2);bx(.04,.2,.2,[dark,sign('●').m,dark,dark,dark,dark],6.98,f*Y+1.2,3.1,lg,{t:'call',f})}
const pair=(x,y,p)=>[-1,1].map(d=>{const m=bx(.05,2.65,.8,dark,x,y+1.33,2+d*.4,p);m.userData.d=d;return m});
const CD=pair(7.22,0,car),FD=[pair(7,0,lg),pair(7,Y,lg)];
const LF={at:0,y:0,open:0,to:0,ph:'idle',riding:false};
const zone=(x,z)=>x>=7.25&&x<9.65&&z>.9&&z<3.1?'cab':x>=6.7&&x<7.25&&z>1.4&&z<2.6?'door':x>6.9&&x<10.1&&z>.4&&z<3.6?'wall':'out';
free=(x,z)=>{const a=zone(cam.position.x,cam.position.z),b=zone(x,z),ok=LF.open>.9&&LF.at==S.lv;if(b=='wall')return false;if(b=='door')return ok||a=='door';if(b=='cab')return a=='cab'||(a=='door'&&ok);return a!='cab'&&(S.lv?free2(x,z):base(x,z))};
H=()=>LF.ph=='move'&&LF.riding?LF.y:(S.lv||0)*Y;
function ride(f){if(LF.ph!='idle'||f==LF.at)return;LF.to=f;LF.ph='close';beep(500,.2)}
function stepLift(dt){if(mode!='play')return;const p=cam.position,z=zone(p.x,p.z);
if(LF.ph=='idle'){const want=S.lv==LF.at&&(z!='out'||Math.hypot(p.x-7,p.z-2)<2.2);LF.open=Math.max(0,Math.min(1,LF.open+(want?dt:-dt)*1.4))}
else if(LF.ph=='close'){if(z=='door')LF.ph='idle';else if((LF.open-=dt*1.4)<=0){LF.open=0;LF.ph='move';LF.riding=z=='cab'}}
else{const g=LF.to*Y,s=Math.sign(g-LF.y)*1.8*dt;LF.y=Math.abs(g-LF.y)<=Math.abs(s)?g:LF.y+s;if(LF.y==g){LF.at=LF.to;if(LF.riding)S.lv=LF.at;LF.ph='idle';beep(900,.5)}}
car.position.y=LF.y;ind.set(LF.ph=='move'?(LF.to?'▲':'▼'):String(LF.at+1));
const o=LF.ph=='move'?0:LF.open;CD.forEach(m=>m.position.z=2+m.userData.d*(.4+.75*o));FD.forEach((q,f)=>q.forEach(m=>m.position.z=2+m.userData.d*(.4+.75*(f==LF.at?o:0))))}

A(.3,1,.3,dark,5.5,.5,8);const red=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.08,20),col(0xd81e1e,{emissive:0x660000}));red.position.set(5.5,Y+1.04,8);red.userData={t:'meetbtn'};of.add(red);blocks.push([5.05,7.55,5.95,8.45]);
const MT=[['Server Maintenance',['Suhu data center harus dijaga.','Gue usul maintenance rutin.','Server bermasalah kita dahulukan.'],'Prioritaskan perbaikan server'],
['Website Monitoring',['Ada website yang sempat offline.','Uptime perlu dinaikkan.','Pelanggan hosting harus dipantau.'],'Tambah pemeriksaan website'],
['Business Strategy',['Penjualan hosting lumayan.','Domain masih bisa didorong.','Kita butuh pelanggan baru.'],'Tingkatkan penjualan hosting'],
['AI Development',['Infrastruktur AI harus cukup.','Server AI perlu dipantau.','Rencana upgrade kita susun.'],'Percepat pengembangan AI'],
['Employee Meeting',['Tugas kita bagi rata.','Jadwal minggu ini aman.','Kerja tim makin bagus.'],'Percepat kerja teknisi']];
function meetUI(){const m=S.meet;mode='ui';show('<h3>Meeting Management</h3>'+(m?`<p>Sedang rapat: ${MT[m.k][0]}</p>${B('decide|'+m.k,MT[m.k][2])}${B('decide|-1','Akhiri tanpa keputusan')}`:MT.map((x,i)=>B('meet|'+i,x[0])).join(''))+B('close','Tutup'))}
cmd.meet=k=>{if(!S.off.length)return toast('Belum ada staf IT');S.meet={k:+k};S.off.forEach((e,i)=>goTo(e,MEET[i%6][0],MEET[i%6][1],'meet'));toast('Staf IT dipanggil ke ruang rapat');resume()};
cmd.decide=k=>{if(+k>=0){S.buff={k:+k,t:180};toast('Keputusan: '+MT[k][2])}S.meet=null;S.off.forEach(e=>{if(e.act=='meet')e.t=0});resume()};

const bc=document.createElement('canvas');bc.width=512;bc.height=128;const bt=new THREE.CanvasTexture(bc);
const bub=new THREE.Sprite(new THREE.SpriteMaterial({map:bt,transparent:true}));bub.scale.set(1.5,.38,1);bub.visible=false;sc.add(bub);
const rnd=a=>a[Math.random()*a.length|0];
const tgt=()=>{const s=servers().find(x=>sick(x.s));return s?label(s.id):'R'+(1+(Math.random()*Math.max(1,S.racks.filter(Boolean).length)|0))};
const WORK=[s=>[`Bro, lu udah ngecek server ${s} belum?`,'Belum bro, masih ngecek yang lain.','Oke, nanti cek suhunya juga.','Siap.'],()=>['Website yang tadi offline udah dicek?','Udah gue catat di laporan.'],s=>[`Server ${s} suhunya mulai naik.`,'Oke, gue pantau.'],()=>['Laporan monitoring udah selesai?','Tinggal dikit lagi.'],()=>['Gue lagi cek koneksi hosting.','Kabarin kalau ada yang putus.']];
const CHAT=[['Bro, lu udah makan belum?','Belum bro.','Yaudah, nanti makan dulu.'],['Hari ini kerjaan lumayan banyak ya.','Iya, tapi aman kok.'],['Lu udah istirahat belum?','Bentar lagi.'],['Besok masuk jam berapa?','Jam delapan kayaknya.'],['Kopi dulu yuk.','Gas, gue juga ngantuk.'],['Wah, hari ini kantor rame banget.','Iya, seru jadinya.'],['Weekend ada rencana?','Paling tidur seharian.'],['Lapar nih gue.','Sama, pesan mie yuk.']];
let conv=null,wait=5;
function draw(t){const g=bc.getContext('2d'),l=['',''];for(const w of t.split(' '))l[l[0].length+w.length<28&&!l[1]?0:1]+=w+' ';g.fillStyle='#f4f7fb';g.fillRect(0,0,512,128);g.fillStyle='#10203a';g.font='bold 30px sans-serif';g.fillText(l[0],14,52);g.fillText(l[1],14,98);bt.needsUpdate=true}
const say=(lines,a,b)=>{conv={lines,a,b,i:0,t:0};draw(lines[0])};
const folks=()=>[...(S.emp||[]).map((e,k)=>({e,h:meshes[k]})),...(S.off||[]).map((e,k)=>({e,h:om[k]}))].filter(p=>p.h);
function stepTalk(dt){if(mode!='play')return;
if(!conv){bub.visible=false;if((wait-=dt)>0)return;wait=5+Math.random()*7;const f=folks(),pairs=[];f.forEach((a,i)=>f.slice(i+1).forEach(b=>{const p=a.h.r.position,q=b.h.r.position;if(Math.abs(p.y-q.y)<1&&Math.hypot(p.x-q.x,p.z-q.z)<6)pairs.push([a,b])}));
if(pairs.length){const[a,b]=rnd(pairs);say(S.meet?MT[S.meet.k][1]:Math.random()<.5?rnd(WORK)(tgt()):rnd(CHAT),a,b)}return}
const who=conv.i%2?conv.b:conv.a,p=who.h.r.position;conv.t+=dt;bub.position.set(p.x,p.y+2.15,p.z);bub.visible=cam.position.distanceTo(bub.position)<9;bub.material.opacity=Math.max(0,Math.min(1,conv.t*5,(3-conv.t)*5));
if(conv.t>3){conv.t=0;if(++conv.i>=conv.lines.length)conv=null;else draw(conv.lines[conv.i])}}
let prev3=0;(function f(t){requestAnimationFrame(f);const dt=Math.min(.05,(t-prev3)/1000||0);prev3=t;stepLift(dt);stepTalk(dt)})(0);

const act3=action;action=function(){const u=sel!='rack'&&sel!='netport'&&target();
if(u&&u.t=='lbtn')return zone(cam.position.x,cam.position.z)!='cab'?['Masuk ke lift dulu',null]:u.f==LF.at?[`Sudah di lantai ${u.f+1}`,null]:[u.f?'↑ Naik ke lantai 2':'↓ Turun ke lantai 1',()=>ride(u.f)];
if(u&&u.t=='call')return LF.at==u.f?['Lift ada di lantai ini',null]:['Panggil lift',()=>ride(u.f)];
if(u&&u.t=='meetbtn')return['Tombol rapat',meetUI];
if(u&&(u.t=='emp'||u.t=='oe')){const tech=u.t=='emp',e=(tech?S.emp:S.off)[u.k];if(!e)return null;const me={e,h:(tech?meshes:om)[u.k]};return[`Ngobrol dengan ${e.name} (${e.st||'Siaga'})`,()=>say([`Siap bos, gue lagi ${(e.st||'siaga').toLowerCase()}.`],me,me)]}
return act3()};

const aiStat=()=>{const all=servers(),ok=all.filter(x=>x.s.st=='Online'&&x.s.cab),n=ok.length,temp=ok.reduce((t,x)=>t+x.s.temp,0)/(n||1),cpu=ok.reduce((t,x)=>t+x.s.cpu,0)/(n||1);return{n,temp,cpu,total:all.length,st:S.ai.prog<100?'MEMBANGUN':n>=16&&temp<70?'ONLINE':n?'DEGRADED':'OFFLINE'}};
const req=()=>({r:S.racks.filter(Boolean).length,n:servers().length,near:!S.lv&&Math.hypot(cam.position.x+3,cam.position.z+2)<4.5});
const pc3=pcUI;pcUI=function(t){const nav=B('pc|ai','AI Development');
if(t!='ai'){pc3(t);$('m').insertAdjacentHTML('afterbegin',nav);return}
let h=B('pc|shop','Komputer')+B('close','Tutup')+`<h3>AI Development, saldo ${$$(S.money)}</h3>`;const a=S.ai;
if(!a){const q=req();h+=`<div class="c">Rack: ${q.r}/4<br>Server: ${q.n}/16<br>Biaya: $20,000<br>${q.near?'Komputer utama: ya':'Harus dibuka dari komputer utama di lantai 1'}</div><input id="ain" maxlength="16" value="NusaBot">`+(q.r>=4&&q.n>=16&&q.near&&S.money>=20000?B('aiAsk','Create New AI Chatbot'):'<p>Persyaratan atau saldo belum terpenuhi.</p>')}
else{const s=aiStat();h+=`<div class="c"><b>${a.name}</b>: ${s.st}<br>Progres: ${a.prog|0}%<br>Server pendukung: ${s.n}/${s.total}<br>Kapasitas: ${s.n*50} pengguna<br>Resource: ${s.cpu|0}% CPU<br>Suhu: ${s.n?s.temp|0:'-'}°C<br>Uptime: ${a.tot?a.up/a.tot*100|0:0}%<br>Koneksi: ${s.n?'terhubung':'putus'}</div><div class="c">${a.hist.join('<br>')}</div>`}
show(h);if(a)live=()=>pcUI(t)};
cmd.aiAsk=()=>{const n=$('ain').value.replace(/[^\w ]/g,'').trim()||'NusaBot';show(`<p>Bayar $20,000 untuk membangun ${n}?</p>${B('aiGo|'+n,'Ya, bayar')}${B('pc|ai','Batal')}`)};
cmd.aiGo=name=>{const q=req();if(S.ai||q.r<4||q.n<16||!q.near)return toast('Persyaratan belum terpenuhi');if(!pay(20000,'AI Chatbot'))return;S.ai={name,prog:0,up:0,tot:0,hist:['Pembangunan dimulai']};hud();pcUI('ai')};
setInterval(()=>{if(mode!='play'&&mode!='ui')return;if(S.buff&&--S.buff.t<=0)S.buff=null;const a=S.ai;if(!a)return;
if(a.prog<100){a.prog+=S.buff?.k==3?3.4:1.7;if(a.prog>=100){a.prog=100;toast(a.name+' selesai dibangun');a.hist.unshift('AI selesai dibangun')}return}
const st=aiStat().st;a.tot++;if(st=='ONLINE')a.up++;if(a.last!=st){a.last=st;a.hist.unshift('Status: '+st);a.hist.length=Math.min(a.hist.length,10)}},1000);

const KEY='dcsim',BAK='dcsim_bak';let playing=false;
$('hud').insertAdjacentHTML('beforeend','<div id="as" style="left:8px;top:34px;font-size:11px;opacity:0">✓ Tersimpan</div>');
function autosave(){if(!playing||mode=='menu')return;S.v=3;S.pos=[cam.position.x,cam.position.z,cam.rotation.y,cam.rotation.x];S.set=[sens,spd,hs,vol,joyS];
try{const old=localStorage.getItem(KEY);if(old)localStorage.setItem(BAK,old);localStorage.setItem(KEY,JSON.stringify(S));$('as').style.opacity=1;setTimeout(()=>$('as').style.opacity=0,900)}catch(e){toast('Autosave gagal')}}
function readSave(){for(const k of[KEY,BAK])try{const d=JSON.parse(localStorage.getItem(k));if(d&&d.racks&&d.inv)return d}catch(e){}return null}
setInterval(autosave,4000);addEventListener('click',()=>setTimeout(autosave,60));addEventListener('pagehide',autosave);addEventListener('visibilitychange',autosave);
const begin2=begin;begin=function(){begin2();S.meet=null;if(zone(cam.position.x,cam.position.z)=='wall')cam.position.set(5.5,1.7,2);Object.assign(LF,{at:S.lv,y:S.lv*Y,open:0,ph:'idle'});car.position.y=LF.y;cam.position.y=H()+1.7;playing=true;autosave()};
cmd.cont=()=>{S=readSave()||fresh();begin()};
cmd.askNew=()=>show(`<div class="mm"><h3>Mulai baru? Progres lama diganti.</h3>${B('start','Ya, mulai baru')}${B('menu','Batal')}</div>`);
const menu0=menu;menu=function(){autosave();playing=false;menu0();$('m').innerHTML=`<div class="mm"><h1>Data Center Simulator 3D</h1>${B('cont','Play')}${B('askNew','Mulai Baru')}${B('set','Pengaturan')}</div>`};
const pause0=pause;pause=function(){pause0();$('m').innerHTML=`<div class="mm"><h2>Jeda</h2>${B('close','Lanjut')}${B('set','Pengaturan')}${B('menu','Menu Utama')}</div>`;autosave()};
cmd.menu=menu;cmd.pause=pause;$('pz').onclick=pause;menu();
