const staff=new THREE.Group();staff.userData={t:'x'};sc.add(staff);
let meshes=[],list=null,clock=0,sec=0;
function human(g){const m=g=='m',r=new THREE.Group(),skin=col(m?0xc8906c:0xeebfa2,{roughness:.6}),hair=col(0x17141a,{roughness:.45}),pants=mat('pt'),shirt=col(0x1b244a),shoe=col(0xe4e4e8);
const add=(geo,mt,x,y,z,p,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(geo,mt);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;p.add(o);return o};
const ball=(a,mt,x,y,z,p,sx,sy,sz)=>add(new THREE.SphereGeometry(a,20,16),mt,x,y,z,p,sx,sy,sz);
const tube=(a,b,h,mt,y,p,x=0,z=0)=>add(new THREE.CylinderGeometry(a,b,h,16),mt,x,y,z,p);
const joint=(x,y,p)=>{const j=new THREE.Group();j.position.set(x,y,0);p.add(j);return j};
const legs=[-.095,.095].map(x=>{const h=joint(x,.93,r);tube(.085,.06,.44,pants,-.22,h);const k=joint(0,-.44,h);ball(.06,pants,0,0,0,k);tube(.06,.046,.43,pants,-.215,k);ball(.068,shoe,0,-.45,.05,k,.9,.7,1.9);return{h,k}});
const P=(m?[[.001,.86],[.15,.9],[.135,1.02],[.17,1.22],[.2,1.38],[.14,1.47],[.055,1.5]]:[[.001,.86],[.16,.91],[.115,1.04],[.15,1.22],[.17,1.37],[.12,1.46],[.05,1.49]]).map(p=>new THREE.Vector2(p[0],p[1]));
add(new THREE.LatheGeometry(P,32,Math.PI),mat(m?'ms':'fs'),0,0,0,r,1.05,1,.68);
add(new THREE.CylinderGeometry(.14,.14,.05,24),col(0x0c0c0e),0,.97,0,r,1.05,1,.72);ball(.14,pants,0,.93,0,r,1.04,.65,.7);
const arms=[-1,1].map(d=>{const s=joint(d*(m?.225:.19),1.39,r);ball(.066,shirt,0,0,0,s);tube(.064,.05,.17,shirt,-.085,s);tube(.045,.037,.15,skin,-.235,s);const e=joint(0,-.31,s);ball(.037,skin,0,0,0,e);tube(.037,.027,.26,skin,-.13,e);ball(.042,skin,0,-.3,0,e,.75,1.3,.55);s.rotation.z=d*.07;return{s,e}});
tube(.043,.052,.1,skin,1.53,r);
const head=joint(0,1.68,r);ball(.118,mat(m?'mf':'ff'),0,0,0,head,.92,1.12,.98);
add(new THREE.SphereGeometry(.126,28,12,0,Math.PI*2,0,Math.PI*.29),hair,0,.004,-.004,head,.94,1.12,1);
add(new THREE.SphereGeometry(.127,24,16,Math.PI,Math.PI,0,Math.PI*.68),hair,0,0,-.005,head,.95,1.12,1);
for(const d of[-1,1])ball(.022,skin,d*.108,-.012,0,head,.5,1.25,.8);
if(m){ball(.048,hair,.03,.108,.066,head,1.5,.5,.85);ball(.044,hair,-.045,.102,.062,head,1.2,.55,.85)}
else{ball(.05,hair,0,.06,-.13,head);tube(.048,.01,.38,hair,-.13,head,0,-.17).rotation.x=.16;for(const d of[-1,1])tube(.022,.007,.24,hair,-.05,head,d*.103,.035)}
return{r,head,legs,arms}}

let free1=(x,z)=>free(x,z);
function path(a,b,f=free1){const N=200,k=v=>Math.max(0,Math.min(N-1,Math.round((v+50)*2))),pos=i=>[(i%N)/2-50,(i/N|0)/2-50],s=k(a[1])*N+k(a[0]),t=k(b[1])*N+k(b[0]),prev=new Int32Array(N*N).fill(-1),q=[s];prev[s]=s;
for(let h=0;h<q.length&&prev[t]<0;h++){const c=q[h];for(const d of[1,-1,N,-N]){const n=c+d;if(n<0||n>=N*N||prev[n]>=0||Math.abs(n%N-c%N)>1||(n!=t&&!f(...pos(n))))continue;prev[n]=c;q.push(n)}}
if(prev[t]<0)return null;const out=[];for(let c=t;c!=s;c=prev[c])out.unshift(pos(c));return out}
function go(e,p){const r=path([e.x,e.z],p);e.path=r||[];return !!r}
const front=i=>{const[x,z,a]=S.rp[i];return[x+Math.sin(a)*1.1,z+Math.cos(a)*1.1]};
const srv=id=>{const[i,j]=id.split('-');return S.racks[i]?.[j]};
const sick=s=>s.st=='Damaged'||s.st=='Overheating'||!!s.bad||s.hp<60;
const sickIn=i=>servers().find(x=>+x.id.split('-')[0]==i&&sick(x.s)&&!x.s.fix&&!S.emp.some(o=>o.task==x.id));
function nextRack(e){const a=S.racks.map((r,i)=>r&&r.some(s=>s)?i:-1).filter(i=>i>=0&&!S.emp.some(o=>o!==e&&o.rack===i));return a.length?a.find(i=>i>(e.last??-1))??a[0]:null}
function stepStaff(dt){if(!S.emp)return;
if(list!==S.emp||meshes.length!=S.emp.length){staff.clear();meshes=S.emp.map((e,k)=>{const h=human(e.g);h.r.traverse(o=>o.userData={t:'emp',k});h.r.position.set(e.x,0,e.z);staff.add(h.r);return h});list=S.emp}
if(mode!='play'&&mode!='ui')return;clock+=dt;
S.emp.forEach((e,k)=>{const h=meshes[k],t=clock+k;let a=0,c=0,s1=0,el=-.18,hy=0,hx=0,walk=false;
if(e.path.length){walk=true;const[x,z]=e.path[0],dx=x-e.x,dz=z-e.z,d=Math.hypot(dx,dz),v=(S.buff?.k==4?2.1:1.5)*dt;
if(d<=v){e.x=x;e.z=z;e.path.shift()}else{e.x+=dx/d*v;e.z+=dz/d*v;h.r.rotation.y=Math.atan2(dx,dz)}
a=Math.sin(t*6.5)*.48;c=Math.cos(t*6.5);hy=Math.sin(t*1.3)*.45}
else if(e.task){const s=srv(e.task);
if(!s||(!e.p&&(s.fix||!sick(s)))){e.task=null;return}
const[rx,rz]=S.rp[+e.task.split('-')[0]];h.r.rotation.y=Math.atan2(rx-e.x,rz-e.z);
if(!e.p){e.dur=(8+(100-s.hp)*.3)*(S.buff?.k==0?.6:1);s.on=false;s.fix=999;s.st='Under Maintenance'}
e.p+=dt;e.st='Memperbaiki';s1=-1+Math.sin(t*7)*.14;el=-.7+Math.sin(t*11)*.22;hx=.2;
if(e.p>=e.dur){Object.assign(s,{fix:0,hp:100,bad:'',age:0,w:0,temp:30,on:true,t:4,st:'Starting'});e.hist.push('Perbaiki '+label(e.task));toast(`${e.name} selesai memperbaiki ${label(e.task)}`);e.task=null;e.p=0;e.look=0}}
else if(e.rack!=null){const[rx,rz]=S.rp[e.rack];h.r.rotation.y=Math.atan2(rx-e.x,rz-e.z);e.look=(e.look||0)+dt;e.st='Memeriksa rak '+(e.rack+1);
s1=-.45;el=-1.15;hy=Math.sin(t*2.2)*.3;hx=Math.sin(t*1.6)*.3;
if(e.look>2.5){e.look=0;const f=sickIn(e.rack);if(f){e.task=f.id;e.p=0;toast(`${e.name} menemukan kerusakan di ${label(f.id)}`)}else{e.last=e.rack;e.rack=null}}}
else if(e.wait>0){e.wait-=dt;hy=Math.sin(t)*.6}
else{const i=nextRack(e);if(i!=null&&go(e,front(i))){e.rack=i;e.look=0;e.st='Patroli ke rak '+(i+1)}else{if(i!=null)e.last=i;e.st='Patroli';e.wait=3;go(e,[e.x+Math.random()*6-3,e.z+Math.random()*6-3])}}
h.r.position.set(e.x,walk?Math.abs(c)*.025:0,e.z);h.head.rotation.y=hy;h.head.rotation.x=hx;
h.legs.forEach((l,n)=>{const d=n?-1:1;l.h.rotation.x=a*d;l.k.rotation.x=walk?Math.max(0,-c*d)*.95:0});
h.arms.forEach((m,n)=>{const d=n?-1:1;m.s.rotation.x=walk?-a*d*.7:s1;m.e.rotation.x=walk?-.3:el})})}
let prevT=0;(function f(t){requestAnimationFrame(f);stepStaff(Math.min(.05,(t-prevT)/1000||0));prevT=t})(0);

const NAMES=['Ahmad','Ilham','Sari','Budi','Dewi','Rizky','Putri','Andi','Nina','Fajar'];
const pick=()=>NAMES[Math.random()*NAMES.length|0];
const cap=()=>servers().filter(x=>x.s.st=='Online'&&x.s.cab).length*10;
const income=(v,l)=>{S.money+=v;S.rev+=v;S.log.unshift(`+${$$(v)} ${l}`)};
setInterval(()=>{if(mode!='play'&&mode!='ui')return;const b=S.biz,now=new Date().toLocaleDateString('id-ID');sec++;
if(sec%60==0){const c=Math.min(S.money,servers().filter(x=>x.s.on).length*2);if(c){S.money-=c;S.exp+=c;b.power+=c;S.log.unshift(`-${$$(c)} listrik`)}}
if(!b.open)return;
if(b.host.length<cap()&&Math.random()<(S.buff?.k==2?.1:.05)){const n=pick();b.host.push({n,t:now});b.hr+=50;income(50,'hosting '+n);toast(`<b>NEW HOSTING CUSTOMER!</b><br>${n}: Standard Hosting, $50`);beep(900,.3)}
const i=S.sites.findIndex(w=>!w.srv);if(i<0)return;const d=S.sites[i].d,v=b.pr['.'+d.split('.').pop()];
if(Math.random()<.04*Math.min(1,100/v)){const n=pick();S.sites.splice(i,1);b.dom.push({n,d,v,t:now});b.dr+=v;income(v,`domain ${d} (${n})`);toast(`<b>NEW DOMAIN PURCHASE!</b><br>${n}: ${d}, ${$$(v)}`);beep(980,.3)}},1000);

const mig0=migrate;migrate=function(){mig0();S.emp||=[];S.empN||=0;S.biz||={open:false,host:[],dom:[],pr:{'.com':100,'.go':100,'.id':100},hr:0,dr:0,staff:0,power:0};
S.emp.forEach(e=>Object.assign(e,{task:null,p:0,path:[],rack:null,look:0,wait:0,st:'Siaga'}));servers().forEach(({s})=>{if(s.fix>100){s.fix=0;s.st='Offline'}})};
const act1=action;action=function(){const u=sel!='rack'&&target();if(u&&u.t=='emp'){const e=S.emp[u.k];return e?[`${e.name}: ${e.st}`,null]:null}return act1()};

const pc1=pcUI;
pcUI=function(t){const nav=B('pc|emp','Karyawan')+B('pc|biz','Bisnis Hosting');
if(t!='emp'&&t!='biz'){pc1(t);$('m').insertAdjacentHTML('afterbegin',nav);return}
const b=S.biz;let h=B('pc|shop','Kembali')+nav+B('close','Tutup')+`<h3>Saldo ${$$(S.money)}</h3>`;
if(t=='emp')h+=B('hire|m','Rekrut pria $1,000')+B('hire|f','Rekrut wanita $1,000')+S.emp.map((e,k)=>`<div class="c"><b>${e.name}</b> (${e.g=='m'?'pria':'wanita'})<br>Tugas: ${e.task?'Perbaiki '+label(e.task):'-'}<br>Status: ${e.st}<br>Progres: ${e.task&&e.p?Math.min(99,e.p/e.dur*100|0):0}%<br>Riwayat: ${e.hist.slice(-3).join(', ')||'-'}<br>${B('fire|'+k,'Berhentikan')}</div>`).join('');
else{const c=cap();h+=`<div class="c">Pendapatan ${$$(S.rev)}, profit ${$$(S.rev-S.exp)}<br>Hosting: ${b.host.length} akun, kapasitas ${c}, ${$$(b.hr)}<br>Domain terjual: ${b.dom.length}, ${$$(b.dr)}<br>Rekrutmen ${$$(b.staff)}, listrik ${$$(b.power)}, belanja lain ${$$(S.exp-b.staff-b.power)}</div>${B('open',b.open?'Tutup penjualan':'Buka penjualan')}<p>Hosting $50. Domain tanpa server ikut dijual:</p>`+Object.keys(b.pr).map(x=>`${x} $<input data-p="${x}" type="number" value="${b.pr[x]}" style="width:70px"> `).join('')+[...b.dom.map(x=>`${x.n}: ${x.d}, ${$$(x.v)}, ${x.t}`),...b.host.map((x,k)=>`${x.n}: hosting, $50, ${x.t}, ${k<c?'Aktif':'Gangguan'}`)].slice(-40).map(x=>`<div class="c">${x}</div>`).join('')}
show(h);if(t=='emp')live=()=>pcUI(t)};

cmd.hire=g=>{if(!pay(1000,'rekrut karyawan'))return;S.biz.staff+=1000;const n=++S.empN,home=[-1+(n%5)*.8,1.5];S.emp.push({g,name:'Teknisi '+String(n).padStart(2,'0'),x:home[0],z:home[1],home,path:[],task:null,p:0,st:'Siaga',hist:[]});hud();pcUI('emp')};
cmd.fire=k=>{const e=S.emp[k],s=e.task&&e.p&&srv(e.task);if(s){s.fix=0;s.st='Offline'}S.emp.splice(k,1);list=null;pcUI('emp')};
cmd.open=()=>{S.biz.open=!S.biz.open;pcUI('biz')};
const reg0=cmd.reg;cmd.reg=()=>{const d=$('dn').value.toLowerCase().replace(/[^a-z0-9-]/g,'')+$('de').value;if(S.biz.dom.some(x=>x.d==d))return toast('Domain sudah terjual');reg0()};
addEventListener('change',e=>{const p=e.target.dataset.p;if(p)S.biz.pr[p]=Math.max(1,+e.target.value||100)});
