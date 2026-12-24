
const T={"ow": "assets/textures/office/walls/ow.jpg", "og": "assets/textures/office/walls/og.jpg", "oc": "assets/textures/office/ceiling/oc.jpg", "gl": "assets/textures/office/glass/gl.jpg", "gd": "assets/textures/office/doors/gd.jpg", "dr": "assets/textures/office/doors/dr.jpg", "tl": "assets/textures/office/floor_tile/tl.jpg", "cp": "assets/textures/office/floor_carpet/cp.jpg", "cn": "assets/textures/office/concrete/cn.jpg", "wd": "assets/textures/office/wood/wd.jpg", "bl": "assets/textures/office/blue_panels/bl.jpg", "wb": "assets/textures/office/interior_objects/wb.jpg", "rc": "assets/textures/office/interior_objects/rc.jpg", "mf": "assets/textures/mf.jpg", "ff": "assets/textures/ff.jpg", "ms": "assets/textures/ms.jpg", "fs": "assets/textures/fs.jpg", "pt": "assets/textures/pt.jpg", "floor": "assets/textures/floor.jpg", "wall": "assets/textures/wall.jpg", "ceil": "assets/textures/ceil.jpg", "haz": "assets/textures/haz.jpg", "metal": "assets/textures/metal.jpg", "srv": "assets/textures/srv.jpg", "pc": "assets/textures/pc.jpg", "key": "assets/textures/key.jpg", "door": "assets/textures/door.jpg", "elec": "assets/textures/elec.jpg", "fan": "assets/textures/fan.jpg", "lamp": "assets/textures/lamp.jpg"},$=id=>document.getElementById(id);
const R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=true;document.body.prepend(R.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.05,200);cam.rotation.order='YXZ';sc.add(cam);
sc.add(new THREE.HemisphereLight(0xdde8ff,0x44444a,.95));
const sun=new THREE.DirectionalLight(0xffffff,.45);sun.position.set(4,12,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});sc.add(sun);
const blue=new THREE.PointLight(0x2277ff,1,12);blue.position.set(2.4,3,-2.5);sc.add(blue);
const tx={},TL=new THREE.TextureLoader();for(const k in T)tx[k]=TL.load(T[k]);
for(const[k,u,v]of[['floor',40,40],['wall',20,1],['ceil',25,25],['haz',10,1]]){tx[k].wrapS=tx[k].wrapT=THREE.RepeatWrapping;tx[k].repeat.set(u,v)}
const mat=(k,o={})=>new THREE.MeshStandardMaterial({map:tx[k],roughness:.65,metalness:.2,...o}),col=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.5,...o});
function box(w,h,d,m,x,y,z,p=sc){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b}
const dark=mat('metal'),srvM=mat('srv'),face=(f)=>[dark,dark,dark,dark,f,dark];
box(100,.2,100,mat('floor',{roughness:.4}),0,-.1,0).castShadow=false;

for(const[x,z,w,d]of[[0,-50,100,.4],[0,50,100,.4],[-50,0,.4,100],[50,0,.4,100]])box(w,6,d,mat('wall'),x,3,z);
const lm=new THREE.MeshBasicMaterial({map:tx.lamp});
for(let x=-40;x<=40;x+=10)for(let z=-40;z<=40;z+=10)box(.8,.04,2.4,lm,x,5.98,z).castShadow=false;
box(4,3.6,.1,mat('door'),0,1.8,-49.75);box(1.6,1.9,.3,mat('elec'),7,2,-49.6);box(2,2,.3,mat('fan'),-8,3,-49.6);
box(.3,.7,.3,col(0xc41b1b),-3,.6,-49.6);
const slotX=[0,1.6,3.2,4.8],RZ=-4;
for(const z of[-5,-2.8])box(7,.01,.15,mat('haz'),2.4,.006,z);
const desk=new THREE.Group();desk.position.set(-3,0,-2);sc.add(desk);
const scr=col(0x05070a);
box(2,.06,.9,col(0x4a3b30),0,.9,0,desk);for(const x of[-.95,.95])box(.08,.9,.8,dark,x,.45,0,desk);
box(.9,.54,.05,face(scr),-.1,1.42,-.22,desk);box(.08,.22,.06,dark,-.1,1.04,-.24,desk);
box(.7,.04,.26,[dark,dark,mat('key'),dark,dark,dark],-.1,.95,.2,desk);
box(.08,.04,.12,dark,.42,.95,.2,desk);box(.25,.55,.5,face(mat('pc')),.75,1.21,-.1,desk);
desk.children.forEach(o=>o.userData={t:'pc'});

const ITEMS={rack:['Rak 4 Slot',1500,'Rangka untuk 4 server.'],server:['Server',2000,'Unit rackmount 2U.'],cable:['Kabel Jumper',50,'Kabel RJ45 untuk 1 server.'],soda:['Soda',5,'Gerak lebih cepat 30 detik.']};
const newSrv=()=>({cab:false,on:false,st:'Offline',temp:24,hp:100,cpu:0,ram:0,t:0,fix:0,bad:''});
const fresh=()=>({money:10000,rev:0,exp:0,don:0,pc:false,inv:{rack:0,server:0,cable:0,soda:0},racks:[null,null,null,null],sites:[],log:[],drops:[],pos:[-3,.5,0,-.25]});
let S=fresh(),sel=null,mode='menu',boost=0,crouch=false,sens=1,spd=3,hs=1,held=null,live=null,invH='',leds=[];
const world=new THREE.Group();sc.add(world);
function make(k){const g=new THREE.Group();
if(k=='rack'){for(const x of[-.43,.43]){for(const z of[-.45,.45])box(.06,2.1,.06,dark,x,1.05,z,g);box(.02,2.05,.84,dark,x,1.05,0,g)}
for(const y of[.04,2.1])box(.92,.08,.96,dark,0,y,0,g);for(let i=0;i<4;i++)box(.8,.02,.88,col(0x555a62),0,.25+i*.45,0,g);
box(.015,2,.015,new THREE.MeshBasicMaterial({color:0x2a8cff}),-.4,1.05,.49,g)}
if(k=='server')box(.78,.3,.8,face(srvM),0,0,0,g);
if(k=='cable'){g.add(new THREE.Mesh(new THREE.TorusGeometry(.17,.03,8,32),col(0x1565ff)));box(.05,.07,.04,col(0xcfe6ff),.17,0,0,g)}
if(k=='soda')g.add(new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.22,20),col(0xd61f2c,{metalness:.6,roughness:.3})));
return g}
const tag=(g,d)=>g.traverse(o=>o.userData=d);
const LC=s=>s.st=='Online'?0x22ff66:s.st=='Starting'||s.fix?0xffcc00:s.st=='Offline'?0x555555:0xff2222;
function rebuild(){world.clear();leds=[];
S.racks.forEach((r,i)=>{if(!r)return;const x=slotX[i],g=make('rack');g.position.set(x,0,RZ);tag(g,{t:'rack',i});world.add(g);
r.forEach((s,j)=>{if(!s)return;const y=.42+j*.45,v=make('server');v.position.set(x,y,RZ+.04);tag(v,{t:'srv',i,j});world.add(v);
leds.push([box(.05,.05,.02,new THREE.MeshBasicMaterial(),x+.3,y,RZ+.46,world),s]);
if(s.cab){const c=new THREE.CatmullRomCurve3([[x-.2,y,RZ+.45],[x-.42,y-.1,RZ+.65],[x-.48,.03,RZ+.6]].map(p=>new THREE.Vector3(...p)));world.add(new THREE.Mesh(new THREE.TubeGeometry(c,20,.015,6),col([0x1565ff,0xffd000,0x111111,0xd61f2c][j])))}})});
S.drops.forEach((d,n)=>{const g=make(d.k);g.position.set(d.x,d.k=='rack'?0:.18,d.z);tag(g,{t:'drop',n});world.add(g)})}

const $$=n=>'$'+n.toLocaleString('en-US'),B=(a,t)=>`<button data-a="${a}">${t}</button>`;
const servers=()=>S.racks.flatMap((r,i)=>r?r.map((s,j)=>s&&{id:i+'-'+j,s}).filter(Boolean):[]);
const srvOf=id=>servers().find(x=>x.id==id)?.s,label=id=>{const[i,j]=id.split('-');return`R${+i+1}-U${+j+1}`};
function webStat(w){const s=srvOf(w.srv);if(!s)return'NOT CONFIGURED';if(s.st=='Damaged'||s.st=='Overheating')return'ERROR';if(!s.on||!s.cab)return'OFFLINE';return s.t?'CONNECTING':'ONLINE'}
let tt,ac;
function toast(m){$('toast').innerHTML=m;$('toast').style.opacity=1;clearTimeout(tt);tt=setTimeout(()=>$('toast').style.opacity=0,3500)}
function beep(f,d=.12){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.12,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function hud(){$('bal').textContent=$$(S.money)+(boost?' ⚡':'');
const h=Object.keys(ITEMS).map((k,n)=>`<button class="${sel==k?'on':''}" data-a="sel|${k}">${n+1}. ${ITEMS[k][0]}<br>×${S.inv[k]}</button>`).join('');if(h!=invH)$('inv').innerHTML=invH=h;
if((held?held.name:null)!=sel){if(held)cam.remove(held);held=null;if(sel){held=make(sel);held.name=sel;held.scale.setScalar({dcrack:.13,rack:.13,server:.3,cable:.5,soda:.8,netport:.35}[sel]);held.position.set(.11,sel.endsWith('rack')?-.42:-.3,-.7);cam.add(held)}}}
const take=k=>{if(!--S.inv[k])sel=null},done=f=>{beep(f);rebuild();hud()};
function pay(n,why){if(S.money<n){toast('Saldo tidak cukup');beep(150,.3);return false}S.money-=n;S.exp+=n;S.log.unshift(`-${$$(n)} ${why}`);return true}
function show(h){$('m').innerHTML=h;$('m').hidden=false;$('m').style.background=mode=='menu'?'#060b1477':'#060b14ee';live=null;if(mode=='play')mode='ui'}
function resume(){mode='play';live=null;$('m').hidden=true;hud()}
const lit=()=>scr.emissive.set(S.pc?0x1a56b0:0);
const thumbs={};
function thumb(k){if(thumbs[k])return thumbs[k];const s=new THREE.Scene(),c=new THREE.PerspectiveCamera(35,4/3,.1,20),g=make(k),[y,d]={dcrack:[1.05,4],rack:[1.05,4],server:[0,1.9],cable:[0,1],soda:[0,.7],netport:[.25,1.3]}[k];s.add(g,new THREE.HemisphereLight(0xffffff,0x666666,1.5));c.position.set(d*.5,y+d*.3,d*.8);c.lookAt(0,y,0);R.setSize(160,120,false);R.render(s,c);thumbs[k]=R.domElement.toDataURL();R.setSize(R.domElement.clientWidth,R.domElement.clientHeight,false);return thumbs[k]}
function pcUI(tab){let h=B('pc|shop','Toko')+B('pc|dom','Domain')+B('pc|web','Cek Website')+B('pc|fin','Keuangan')+B('off','Matikan PC')+B('close','Tutup')+`<h3>Saldo ${$$(S.money)}</h3>`;
if(tab=='shop')for(const k in ITEMS){const[n,p,d]=ITEMS[k];h+=`<div class="c"><img src="${thumb(k)}"><b>${n}</b> ${$$(p)}<br>${d}<br>${B('buy|'+k,'Beli')}</div>`}
if(tab=='dom')h+=`<input id="dn" placeholder="nama domain" maxlength="20"><select id="de"><option>.com</option><option>.go</option><option>.id</option></select>${B('reg','Beli domain $50')}`+S.sites.map((w,n)=>`<div class="c"><b>${w.d}</b><br>Pilih server: ${servers().map(x=>B(`as|${n}|${x.id}`,(w.srv==x.id?'✔ ':'')+label(x.id))).join('')||'belum ada server terpasang'}</div>`).join('');
if(tab=='web')h+=S.sites.map(w=>{const s=srvOf(w.srv);return`<div class="c"><b>${w.d.split('.')[0]}</b><br>Domain: ${w.d}<br>Server: ${s?label(w.srv):'-'}<br>Status server: ${s?s.st:'-'}<br>Jaringan: ${s&&s.cab?'Terhubung':'Putus'}<br>Website: <b>${webStat(w)}</b></div>`}).join('')||'Belum punya domain.';
if(tab=='fin')h+=`Pendapatan: ${$$(S.rev)}<br>Pengeluaran: ${$$(S.exp)}<br>Total donasi: ${$$(S.don)}<div class="c">${S.log.join('<br>')||'Belum ada transaksi.'}</div>`;
show(h);if(tab=='web')live=()=>pcUI(tab)}
function srvUI(i,j){const s=S.racks[i][j],a=`|${i}|${j}`;if(!s)return;show(`<h3>Server ${label(i+'-'+j)}</h3><div class="c">Status: <b>${s.st}</b><br>Daya: ${s.on?'ON':'OFF'}<br>Suhu: ${s.temp|0}°C<br>Kesehatan: ${s.hp|0}%<br>CPU ${s.cpu|0}%, RAM ${s.ram|0}%<br>Jaringan: ${s.cab?'Terhubung':'Putus'}${s.bad?'<br>⚠ '+s.bad:''}</div>${B('pow'+a,s.on?'Matikan':'Nyalakan')}${B('fix'+a,'Perbaiki $200')}${B('rm'+a,'Cabut server')}${B('close','Tutup')}`);live=()=>srvUI(i,j)}

function menu(){mode='menu';$('hud').hidden=true;const k=S;S={drops:[],racks:[0,1,2,3].map(()=>[0,1,2,3].map(()=>({...newSrv(),cab:true,st:'Online'})))};rebuild();S=k;cam.position.set(2.4,1.8,1);cam.rotation.set(-.08,0,0);
show(`<div class="mm"><h1>Data Center Simulator 3D</h1>${B('start','Play')}${B('load','Muat Game')}${B('set','Pengaturan')}</div>`)}
function pause(){mode='pause';show(`<div class="mm"><h2>Jeda</h2>${B('close','Lanjut')}${B('save','Simpan')}${B('load','Muat')}${B('set','Pengaturan')}${B('menu','Menu Utama')}</div>`)}
function begin(){sel=null;boost=0;const[x,z,ry,rx]=S.pos;cam.position.set(x,1.7,z);cam.rotation.set(rx,ry,0);$('hud').hidden=false;lit();rebuild();resume()}
const cmd={close:resume,menu,pc:t=>pcUI(t),
start:()=>{S=fresh();begin()},
save:()=>{S.pos=[cam.position.x,cam.position.z,cam.rotation.y,cam.rotation.x];try{localStorage.setItem('dcsim',JSON.stringify(S));toast('Game tersimpan')}catch(e){toast('Gagal menyimpan')}},
load:()=>{let d;try{d=JSON.parse(localStorage.getItem('dcsim'))}catch(e){}if(!d)return toast('Belum ada simpanan');S=d;begin()},
set:()=>{const r=(k,t,a,b,v)=>`<p>${t}<br><input type="range" data-o="${k}" min="${a}" max="${b}" step=".1" value="${v}"></p>`;show(`<h3>Pengaturan</h3>${r('sens','Sensitivitas kamera',.3,3,sens)}${r('spd','Kecepatan gerak',1,6,spd)}${r('hs','Skala HUD',.7,1.3,hs)}<p>Grafik ${B('gfx|0','Low')}${B('gfx|1','High')}</p>${B(mode=='menu'?'menu':'pause','Kembali')}`)},
pause,
gfx:v=>{R.setPixelRatio(+v?Math.min(devicePixelRatio,2):1);sun.castShadow=!!+v;toast('Grafik diubah')},
off:()=>{S.pc=false;lit();beep(150,.4);resume()},
sel:k=>{sel=sel!=k&&S.inv[k]?k:null;hud()},
buy:k=>{if(pay(ITEMS[k][1],ITEMS[k][0])){S.inv[k]++;beep(880);hud();pcUI('shop')}},
reg:()=>{const n=$('dn').value.toLowerCase().replace(/[^a-z0-9-]/g,''),d=n+$('de').value;if(!n||S.sites.some(w=>w.d==d))return toast('Nama kosong atau sudah dimiliki');if(pay(50,'Domain '+d)){S.sites.push({d,srv:null});beep(880);hud();pcUI('dom')}},
as:(n,id)=>{S.sites[n].srv=id;pcUI('dom')},
pow:(i,j)=>{const s=S.racks[i][j];if(s.fix)return toast('Sedang diperbaiki');if(s.hp<=0)return toast('Server rusak, perbaiki dulu');s.on=!s.on;s.t=s.on?4:0;s.st=s.on?'Starting':'Offline';beep(s.on?520:200,.4);srvUI(+i,+j)},
fix:(i,j)=>{const s=S.racks[i][j];if(!s.fix&&pay(200,'Perbaikan server')){s.on=false;s.fix=5;s.st='Under Maintenance';hud();srvUI(+i,+j)}},
rm:(i,j)=>{const s=S.racks[i][j],id=i+'-'+j;if(s.on||s.fix||s.hp<90)return toast('Matikan dan perbaiki server dulu');if(s.cab)S.inv.cable++;S.racks[i][j]=null;S.inv.server++;S.sites.forEach(w=>{if(w.srv==id)w.srv=null});done(300);resume()}};

function target(){const ray=new THREE.Raycaster();ray.far=4;ray.setFromCamera({x:0,y:0},cam);const h=ray.intersectObjects([desk,world,...sc.children.filter(o=>o.userData.t)],true).find(h=>h.object.userData.t);return h&&h.object.userData}
const drink=()=>['Minum soda',()=>{boost=30;take('soda');beep(600,.3);hud()}];
function action(){const u=target();if(!u)return sel=='soda'?drink():null;
if(u.t=='pc')return[S.pc?'Pakai komputer':'Nyalakan komputer',()=>{if(!S.pc){S.pc=true;lit();beep(440,.5)}pcUI('shop')}];
if(u.t=='drop'){const k=S.drops[u.n].k;return['Ambil '+ITEMS[k][0],()=>{S.inv[k]++;S.drops.splice(u.n,1);done(300)}]}
const r=S.racks[u.i];
if(!r)return sel=='rack'?['Pasang rak di posisi '+(u.i+1),()=>{S.racks[u.i]=[null,null,null,null];take('rack');done(200)}]:['Posisi rak '+(u.i+1)+': pilih rak di inventory',null];
if(u.t=='srv'){const s=r[u.j];return sel=='cable'&&!s.cab?['Sambungkan kabel',()=>{s.cab=true;take('cable');done(700)}]:['Periksa server '+label(u.i+'-'+u.j),()=>srvUI(u.i,u.j)]}
if(sel=='server'){const j=r.indexOf(null);return j<0?['Rak penuh',null]:['Pasang server di slot U'+(j+1),()=>{r[j]=newSrv();take('server');done(200)}]}
return r.every(s=>!s)?['Angkat rak kosong',()=>{S.cables=(S.cables||[]).filter(c=>{const h=c.some(p=>p.startsWith(`dc${u.i}-`));if(h)S.inv.cable++;return!h});S.racks[u.i]=null;S.inv[S.rp?.[u.i]?.[3]?'dcrack':'rack']++;done(300)}]:['Rak '+(u.i+1),null]}
function use(){if(mode!='play')return;const a=action();if(a&&a[1])a[1]()}
function drop(){if(mode!='play'||!sel)return;const y=cam.rotation.y;S.drops.push({k:sel,y:H(cam.position.x,cam.position.z),x:cam.position.x-Math.sin(y)*1.3,z:cam.position.z-Math.cos(y)*1.3});take(sel);done(150)}

setInterval(()=>{if(mode!='play'&&mode!='ui')return;if(boost)boost--;
const warn=(id,m)=>{toast(`⚠ Server ${label(id)}: ${m}`);beep(180,.7)};
for(const{id,s}of servers()){
if(s.fix){if(!--s.fix){s.hp=100;s.bad='';s.age=0;s.w=0;s.temp=24;s.st='Offline'}continue}
if(!s.on){s.cpu=s.ram=0;s.temp+=(24-s.temp)*.2;s.st=s.hp<=0?'Damaged':s.temp>75?'Overheating':'Offline';continue}
if(s.t){s.t--;continue}
s.cpu=25+Math.random()*60;s.ram=35+Math.random()*45;s.hp-=.002;s.age=(s.age||0)+1;if(s.hp<60&&!s.w){s.w=1;warn(id,'kesehatan menurun, perlu perawatan')}
if(!s.bad&&Math.random()<3e-5*(1+s.age/600)*(s.hp<60?3:1)){if(Math.random()<.3){s.on=false;s.st='Offline';s.hp-=8;s.bad='Daya tidak stabil';warn(id,'daya tidak stabil, server mati');continue}s.bad='Pendingin gagal';warn(id,s.bad)}
s.temp+=((s.bad=='Pendingin gagal'?95:40+s.cpu*.2)-s.temp)*.1;
s.st=s.temp>75?'Overheating':'Online';if(s.temp>75)s.hp-=.5;if(s.temp>88){s.on=false;warn(id,'mati darurat karena panas')}
if(s.hp<=0){s.hp=0;s.on=false;s.st='Damaged';warn(id,'rusak')}}
if(Math.random()<S.sites.filter(w=>webStat(w)=='ONLINE').length*.05){const big=Math.random()<.02,pick=a=>a[Math.random()*a.length|0],n=big?'Ilham':pick(['Ilham','Sari','Budi','Dewi','Rizky']),a=big?10000:pick([10,25,50,100,250]),m=big?'Semangat bang :)':pick(['Semangat bang :)','Webnya keren!','Lancar terus!','Jaga servernya ya']);
S.money+=a;S.rev+=a;S.don+=a;S.log.unshift(`+${$$(a)} donasi ${n}: ${m}`);toast(`<b>${$$(a)} FROM ${n.toUpperCase()}</b><br>${m}`);beep(1040,.4)}
S.log.length=Math.min(S.log.length,60);hud();if(live&&mode=='ui')live()},1000);

const K={},cv=R.domElement;let P=null,last=0;
onkeydown=e=>{if(e.target.tagName=='INPUT')return;K[e.code]=1;if(e.code=='KeyE')use();if(e.code=='KeyQ')drop();if(e.code=='KeyC')crouch=!crouch;if(e.code=='Escape'){if(mode=='play')pause();else if(mode!='menu')resume()}const k=Object.keys(ITEMS)[e.key-1];if(k&&mode=='play')cmd.sel(k)};
onkeyup=e=>K[e.code]=0;oncontextmenu=e=>e.preventDefault();
document.querySelectorAll('[data-k]').forEach(b=>{b.onpointerdown=()=>K[b.dataset.k]=1;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>K[b.dataset.k]=0});
cv.onpointerdown=e=>{P=[e.pointerId,e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!P||e.pointerId!=P[0]||mode!='play')return;const[dx,dy]=D(e.clientX-P[1],e.clientY-P[2]);cam.rotation.y-=dx*.005*sens;cam.rotation.x=Math.max(-1.3,Math.min(1.3,cam.rotation.x-dy*.005*sens));P=[P[0],e.clientX,e.clientY]};
cv.onpointerup=cv.onpointercancel=()=>P=null;
onclick=e=>{const a=e.target.closest('[data-a]');if(a){const[c,...p]=a.dataset.a.split('|');cmd[c](...p)}};
oninput=e=>{const o=e.target.dataset.o,v=+e.target.value;if(o=='sens')sens=v;if(o=='spd')spd=v;if(o=='hs'){hs=v;$('hud').style.zoom=v}};
$('use').onclick=use;$('drop').onclick=drop;$('cr').onclick=()=>crouch=!crouch;$('pz').onclick=pause;
onresize=()=>{R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};
let free=(x,z)=>Math.abs(x)<49&&Math.abs(z)<49&&!(Math.abs(x+3)<1.25&&Math.abs(z+2)<.7)&&!S.racks.some((r,i)=>r&&Math.abs(x-slotX[i])<.65&&Math.abs(z-RZ)<.75);
const J={x:0,y:0};let H=()=>0,D=(x,y)=>[x,y];R.setAnimationLoop(t=>{const dt=Math.min((t-last)/1000,.05);last=t;
if(mode=='menu')cam.rotation.y=Math.sin(t/6000)*.35;
if(mode=='play'){const f=(K.KeyW?1:0)-(K.KeyS?1:0)-J.y,s=(K.KeyD?1:0)-(K.KeyA?1:0)+J.x,y=cam.rotation.y,p=cam.position,v=spd*dt*(boost?1.7:1)*(crouch?.5:1),x=p.x+(-Math.sin(y)*f+Math.cos(y)*s)*v,z=p.z+(-Math.cos(y)*f-Math.sin(y)*s)*v;
if(free(x,z)||!free(p.x,p.z)){p.x=x;p.z=z}
p.y+=((crouch?1.1:1.7)+H(p.x,p.z)+(f||s?Math.sin(t/100)*.04:0)-p.y)*.2;
const a=action();$('hint').textContent=a?a[0]:''}
for(const[m,s]of leds)m.material.color.set(LC(s));
R.render(sc,cam)});
