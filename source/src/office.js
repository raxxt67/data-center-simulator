const Y=6.2,blocks=[],doors=[],SEATS=[],MEET=[];
const of=new THREE.Group();of.userData={t:'x'};sc.add(of);
const inS=(x,z)=>x>7.2&&x<9.8&&z>-4&&z<8,hole=(x,z)=>x>6.9&&x<10.4&&z>.4&&z<3.6;
const free2=(x,z)=>Math.abs(x)<13.7&&Math.abs(z)<11.7&&!hole(x,z)&&!blocks.some(b=>x>b[0]&&x<b[2]&&z>b[1]&&z<b[3]);
const base=free;
free1=(x,z)=>base(x,z)&&!hole(x,z);
free=(x,z)=>{const p=cam.position,was=inS(p.x,p.z);if(inS(x,z))return was||(S.lv?p.z<=-4:p.z>=8);if(was)return x>7.2&&x<9.8&&(z>=8||z<=-4);return S.lv?free2(x,z):base(x,z)};
H=(x,z)=>inS(x,z)?(8-z)/12*Y:(S.lv||0)*Y;
const valid0=valid;valid=(x,z)=>!S.lv&&valid0(x,z)&&!hole(x,z);

for(const[k,u,v]of[['tl',8,8],['cp',4,6],['ow',5,1],['og',3,1],['oc',7,6],['wd',2,1]]){tx[k].wrapS=tx[k].wrapT=THREE.RepeatWrapping;tx[k].repeat.set(u,v)}
const M=k=>new THREE.MeshStandardMaterial({map:tx[k],roughness:.8});
const glass=new THREE.MeshStandardMaterial({map:tx.gl,transparent:true,opacity:.4,depthWrite:false});
const wood=M('wd'),chair=col(0x22262e),lit2=col(0x0a1a33,{emissive:0x123a70}),green=col(0x2f6b2a);
const A=(w,h,d,m,x,y,z,t)=>{const b=box(w,h,d,m,x,Y+y,z,of);b.castShadow=false;if(t)b.userData={t};return b};
const wall=(x1,z1,x2,z2,m,h=3.5)=>{A(x2-x1||.15,h,z2-z1||.15,m,(x1+x2)/2,h/2,(z1+z2)/2);blocks.push([x1-.3,z1-.3,x2+.3,z2+.3])};
const slab=(x0,z0,x1,z1,y,m,th)=>{for(const[a,b,c,d]of[[x0,z0,7.2,z1],[9.8,z0,x1,z1],[7.2,z0,9.8,.7],[7.2,3.3,9.8,z1]])box(c-a,th,d-b,m,(a+c)/2,y,(b+d)/2).castShadow=false};
slab(-50,-50,50,50,6.1,mat('ceil'),.2);slab(-14,-12,14,12,Y+.02,M('tl'),.03);
A(10.5,.02,20,M('cp'),-.5,.05,0);
const ow=M('ow'),og=M('og');
wall(-14,-12,14,-12,ow);wall(-14,12,14,12,ow);wall(-14,-12,-14,12,ow);wall(14,-12,14,12,ow);
A(28,.1,24,new THREE.MeshBasicMaterial({map:tx.oc}),0,3.55,0);
const lamp=new THREE.PointLight(0xffffff,.45,28);lamp.position.set(0,Y+3,0);sc.add(lamp);
for(const[a,b]of[[-12,-7],[-5,5],[7,12]])wall(-6,a,-6,b,glass,3);
wall(-14,0,-6,0,og);wall(10,4,14,4,og);wall(10,4,10,9,glass,3);wall(10,11,10,12,glass,3);
const gdm=new THREE.MeshStandardMaterial({map:tx.gd,transparent:true,opacity:.75});
for(const[x,z]of[[-6,-6],[-6,6],[10,10]]){const d=A(.08,2.7,1.8,gdm,x,1.35,z);d.userData={c:z};doors.push(d)}

function mkDesk(x,z){A(1.4,.06,.7,wood,x,.75,z);for(const d of[-.66,.66])A(.06,.72,.66,dark,x+d,.36,z);
A(.56,.34,.04,lit2,x,1.1,z-.18,'opc');A(.08,.16,.05,dark,x,.86,z-.2);A(.42,.02,.15,mat('key'),x,.79,z+.1);A(.06,.03,.09,dark,x+.33,.8,z+.1);A(.26,.02,.2,chair,x-.48,.79,z+.05);
A(.44,.07,.44,chair,x,.47,z+.75);A(.44,.55,.07,chair,x,.8,z+.99);A(.07,.45,.07,dark,x,.23,z+.75);
blocks.push([x-.95,z-.6,x+.95,z+.6])}
for(const z of[-7,-3,1,5])for(const x of[-3.5,0,3.5]){mkDesk(x,z);SEATS.push([x,z+.75])}
mkDesk(-9,-9);mkDesk(-9,-3);mkDesk(12,7);
A(4,.08,1.6,wood,-10,.74,6);A(.3,.72,1,dark,-10,.36,6);blocks.push([-12.25,4.95,-7.75,7.05]);
for(const dz of[-1.2,1.2])for(const dx of[-1.2,0,1.2]){const x=-10+dx,z=6+dz;MEET.push([x,z,dz<0?0:Math.PI]);A(.44,.07,.44,chair,x,.47,z);A(.44,.55,.07,chair,x,.8,z+(dz<0?-.24:.24))}
A(.06,1.2,2,dark,-13.85,1.8,6);A(2.2,1.3,.06,M('wb'),-10,1.7,11.85);
A(1.2,2.4,.08,M('dr'),-2,1.2,-11.88);A(3.4,2.2,.06,M('bl'),11.5,1.8,-11.85);
const rc=M('rc');A(3,1.05,.7,[dark,dark,wood,dark,rc,rc],11,.52,-9,'opc');A(.5,.32,.04,lit2,11,1.23,-9);blocks.push([9.25,-9.65,12.75,-8.35]);
for(const[x,z]of[[-5.4,-11],[-5.4,11],[5.5,-11],[13,-5],[13,3]]){A(.4,.6,.4,col(0xe8e8e8),x,.3,z);for(const[a,b,c]of[[0,1,0],[.15,.82,.1],[-.14,.86,-.08]]){const s=new THREE.Mesh(new THREE.SphereGeometry(.22,8,6),green);s.position.set(x+a,Y+b,z+c);of.add(s)}blocks.push([x-.45,z-.45,x+.45,z+.45])}

const cvs=document.createElement('canvas');cvs.width=512;cvs.height=256;const st=new THREE.CanvasTexture(cvs);
A(.08,1.9,3.8,[new THREE.MeshBasicMaterial({map:st}),dark,dark,dark,dark,dark],-13.85,1.9,-6,'opc');
const stats=()=>{const w=S.sites||[],on=w.filter(x=>webStat(x)=='ONLINE').length,up=w.reduce((a,x)=>a+(x.tot?(x.up||0)/x.tot:0),0),h=S.biz?.host.length||0,d=S.biz?.dom.length||0;
return[`Website online: ${on}, offline: ${w.length-on}`,`Uptime rata-rata: ${w.length?(up/w.length*100).toFixed(0):0}%`,`Domain dimiliki: ${w.length}, terjual: ${d}`,`Hosting: ${h} akun, kapasitas ${cap()}`,`Pelanggan: ${h+d}`]};
function paint(){const g=cvs.getContext('2d');g.fillStyle='#071226';g.fillRect(0,0,512,256);g.fillStyle='#7fd0ff';g.font='23px sans-serif';[...stats(),(S.chk||[])[0]||'Belum ada pemeriksaan'].forEach((l,i)=>g.fillText(l,16,36+i*40));st.needsUpdate=true}

ITEMS.netport=['Network Port',100,'Kotak 4 port jaringan untuk lantai data center.'];
function netmesh(port,k){const g=new THREE.Group();box(.5,.5,.2,col(0x9aa3ad),0,.25,0,g);if(port)for(let n=0;n<4;n++)port(`swx${k}_${n}`,-.17+n*.115,.4,.11,g);return g}
const make0=make;make=k=>k=='netport'?netmesh():make0(k);
function netports(port){(S.np||[]).forEach((p,k)=>{if(!p)return;const g=netmesh(port,k);g.position.set(p[0],0,p[1]);g.rotation.y=p[2];g.children.forEach(c=>{if(!c.userData.t)c.userData={t:'np',k}});world.add(g)})}
const ng=netmesh();ng.traverse(o=>{if(o.isMesh)o.material=gm});sc.add(ng);ng.visible=false;

let om=[],ol=null,clock2=0;
const seat=k=>SEATS[k%SEATS.length];
function goTo(e,x,z,next){const r=path([e.x,e.z],[x,z],free2);if(!r){e.t=3;return}e.path=r;e.next=next;e.act='go';e.dest=[x,z]}
function check(e){if(!S.sites.length)return;S.ci=((S.ci||0)+1)%S.sites.length;const w=S.sites[S.ci],s=webStat(w);S.chk.unshift(`${e.name}: ${w.d} ${s}`);S.chk.length=Math.min(S.chk.length,30);if(s!='ONLINE'&&w.last!=s){toast(`${e.name} melaporkan ${w.d}: ${s}`);beep(300,.3)}w.last=s}
function stepOffice(dt){const p=cam.position;
if(!S.off)return;
if(ol!==S.off||om.length!=S.off.length){om.forEach(h=>of.remove(h.r));om=S.off.map((e,k)=>{const h=human(e.g);h.r.scale.setScalar(.95+(k%3)*.03);h.r.traverse(o=>o.userData={t:'oe',k});h.r.position.set(e.x,Y,e.z);of.add(h.r);return h});ol=S.off}
if(mode!='play'&&mode!='ui')return;clock2+=dt;
S.off.forEach((e,k)=>{const h=om[k],t=clock2+k*1.7;let y=Y,hip=0,kn=0,sh=0,el=-.2,hy=0,hx=0,a=0,c=0,walk=false;e.t-=dt;
if(e.act=='go'){if(e.path.length){walk=true;const[x,z]=e.path[0],dx=x-e.x,dz=z-e.z,d=Math.hypot(dx,dz),v=1.2*dt;if(d<=v){e.x=x;e.z=z;e.path.shift()}else{e.x+=dx/d*v;e.z+=dz/d*v;h.r.rotation.y=Math.atan2(dx,dz)}a=Math.sin(t*6)*.45;c=Math.cos(t*6);e.st='Berjalan'}
else{e.x=e.dest[0];e.z=e.dest[1];e.act=e.next;e.t=e.act=='meet'&&S.meet?999:8+Math.random()*10}}
else{h.r.rotation.y=e.act=='desk'?Math.PI:e.act=='watch'?-Math.PI/2:MEET[k%6][2];
if(e.act!='watch'){y=Y-.42;hip=-1.5;kn=1.5}
if(e.act=='desk'){sh=-.5;el=-1.15+Math.sin(t*13)*.1;hx=.1;e.st='Mengetik, memantau website'}
else if(e.act=='watch'){hx=-.15;hy=Math.sin(t*.8)*.4;e.st='Memeriksa monitor'}
else{sh=-.3-Math.max(0,Math.sin(t*1.3))*.6;el=-1;hy=Math.sin(t*.7)*.7;e.st='Rapat dan berdiskusi'}
if(e.t<=0){if(e.act!='desk')goTo(e,...seat(k),'desk');else{check(e);const r=Math.random();if(r<.2)goTo(e,-12,-7+(k%3),'watch');else if(r<.35)goTo(e,MEET[k%6][0],MEET[k%6][1],'meet');else e.t=(8+Math.random()*10)*(S.buff?.k==1?.4:1)}}}
h.r.position.set(e.x,y,e.z);h.head.rotation.set(hx,hy,0);
h.legs.forEach((l,n)=>{const d=n?-1:1;l.h.rotation.x=walk?a*d:hip;l.k.rotation.x=walk?Math.max(0,-c*d)*.9:kn});
h.arms.forEach((m,n)=>{const d=n?-1:1;m.s.rotation.x=walk?-a*d*.7:sh;m.e.rotation.x=walk?-.3:el})})}
let prev2=0;(function f(t){requestAnimationFrame(f);stepOffice(Math.min(.05,(t-prev2)/1000||0));prev2=t;
const p=cam.position;of.visible=p.y>3;ng.visible=mode=='play'&&sel=='netport';if(ng.visible&&ghost.tx!=null){ng.position.set(ghost.tx,0,ghost.tz);ng.rotation.y=ga}
doors.forEach(d=>{const c=d.userData.c,near=(p.y>Y&&Math.hypot(p.x-d.position.x,p.z-c)<1.8)||(S.off||[]).some(e=>Math.hypot(e.x-d.position.x,e.z-c)<1.2);d.position.z+=((near?c+1.8:c)-d.position.z)*.15})})(0);
setInterval(()=>{if(mode!='play'&&mode!='ui')return;S.sites.forEach(w=>{w.tot=(w.tot||0)+1;if(webStat(w)=='ONLINE')w.up=(w.up||0)+1});paint()},1000);

const act2=action;action=function(){
if(sel=='netport')return ghost.ok?['Pasang network port',()=>{S.np.push([ghost.tx,ghost.tz,ga]);take('netport');done(200)}]:['Lokasi tidak valid',null];
const u=sel!='rack'&&target();
if(u&&u.t=='opc')return['Buka dashboard kantor IT',()=>pcUI('it')];
if(u&&u.t=='oe'){const e=S.off[u.k];return e?[`${e.name}: ${e.st||'Siaga'}`,null]:null}
if(u&&u.t=='np')return(S.cables||[]).some(c=>c.some(q=>q.startsWith(`swx${u.k}_`)))?['Cabut kabel dulu untuk mengangkat port',null]:['Angkat network port',()=>{S.np[u.k]=null;S.inv.netport++;done(300)}];
return act2()};
const pc2=pcUI;pcUI=function(t){const nav=B('pc|it','Kantor IT');
if(t!='it'){pc2(t);$('m').insertAdjacentHTML('afterbegin',nav);return}
show(B('pc|shop','Komputer')+B('close','Tutup')+`<h3>Kantor IT, saldo ${$$(S.money)}</h3><div class="c">${stats().join('<br>')}<br>${S.sites.map(w=>`${w.d}: ${webStat(w)}, uptime ${w.tot?((w.up||0)/w.tot*100).toFixed(0):0}%`).join('<br>')}</div>${B('hireIT|m','Rekrut staf pria $1,000')}${B('hireIT|f','Rekrut staf wanita $1,000')}`+S.off.map((e,k)=>`<div class="c"><b>${e.name}</b><br>${e.st||'Siaga'}<br>${B('fireIT|'+k,'Berhentikan')}</div>`).join('')+`<div class="c">${S.chk.join('<br>')||'Belum ada pemeriksaan.'}</div>`);live=()=>pcUI(t)};
cmd.hireIT=g=>{if(!pay(1000,'rekrut staf IT'))return;S.biz.staff+=1000;const[x,z]=seat(S.off.length);S.itN=(S.itN||0)+1;S.off.push({g,name:'Staf IT '+S.itN,x,z,path:[],act:'desk',t:3});hud();pcUI('it')};
cmd.fireIT=k=>{S.off.splice(k,1);ol=null;pcUI('it')};

const mig1=migrate;migrate=function(){mig1();S.np||=[];S.off||=[];S.chk||=[];S.lv||=0;S.inv.netport||=0;S.off.forEach((e,k)=>{const[x,z]=seat(k);Object.assign(e,{x,z,path:[],act:'desk',t:2+k})});ol=null};
const save0=cmd.save;cmd.save=()=>{S.set=[sens,spd,hs,vol,joyS];save0()};
const begin1=begin;begin=function(){begin1();if(S.set){[sens,spd,hs,vol,joyS]=S.set;$('hud').style.zoom=hs}cam.position.y=H(S.pos[0],S.pos[1])+1.7};
