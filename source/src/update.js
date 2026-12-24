const SWP=[-1.45,1.1,-2.1];
let joyS=1,vol=.7,ga=0,pend=null,fan=null;
const used=id=>(S.cables||[]).findIndex(c=>c.includes(id));
const okPort=id=>used(id)<0&&(!pend||(pend!=id&&pend.includes('-')!=id.includes('-')));
const linked=(id,end)=>S.cables.some(c=>c.some(p=>p.startsWith(id+'-'))&&c.some(p=>p.startsWith(end)));
const sync=()=>servers().forEach(({id,s})=>s.cab=linked(id,'sw'));
function migrate(){S.rp||=[];S.cables||=[];S.btc||=0;S.racks.forEach((r,i)=>{if(r&&!S.rp[i])S.rp[i]=[i*1.6,-4,0]});let n=0;servers().forEach(({id,s})=>{if(s.cab&&!linked(id,'sw')){while(used('sw'+n)>=0)n++;S.cables.push([id+'-0','sw'+n])}})}

rebuild=function(){world.traverse(o=>o.geometry?.dispose());world.clear();leds=[];const ports={};
const port=(id,x,y,z,p)=>{const show=sel=='cable'&&okPort(id);const m=box(.09,.07,.03,new THREE.MeshBasicMaterial({color:show?0x00ff66:pend==id?0xffee00:0x0a0a0a}),x,y,z,p);m.userData={t:'port',id};ports[id]=m};
S.racks.forEach((r,i)=>{if(!r)return;const[x,z,a]=S.rp?.[i]||[i*1.6,-4,0],g=make('rack');g.position.set(x,0,z);g.rotation.y=a;tag(g,{t:'rack',i});world.add(g);
r.forEach((s,j)=>{if(!s)return;const y=.42+j*.45,v=make('server');v.position.set(0,y,.04);tag(v,{t:'srv',i,j});g.add(v);
leds.push([box(.05,.05,.02,new THREE.MeshBasicMaterial(),.3,y,.46,g),s]);port(`${i}-${j}-0`,-.26,y,.455,g);port(`${i}-${j}-1`,-.13,y,.455,g)})});
box(1,.3,.25,dark,...SWP,world);box(.08,1,.08,dark,SWP[0],.5,SWP[2],world);
for(let k=0;k<16;k++)port('sw'+k,SWP[0]-.42+(k%8)*.12,SWP[1]+(k<8?.06:-.06),SWP[2]+.14,world);
port('pc',-2.25,1.05,-1.83,world);typeof netports=='function'&&netports(port);
world.updateMatrixWorld(true);
(S.cables||[]).forEach(([a,b],n)=>{const A=ports[a],Z=ports[b];if(!A||!Z)return;const V=()=>new THREE.Vector3(),p=A.getWorldPosition(V()),q=Z.getWorldPosition(V()),p2=p.clone().addScaledVector(A.getWorldDirection(V()),.22),q2=q.clone().addScaledVector(Z.getWorldDirection(V()),.22),m=p2.clone().add(q2).multiplyScalar(.5);m.y=p.distanceTo(q)>1.2?.04:Math.min(p.y,q.y)-.2;
const c=col([0x1565ff,0xffd000,0x222222,0xd61f2c][n%4]);world.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p,p2,m,q2,q]),48,.014,6),c));[p,q].forEach(v=>box(.06,.05,.08,c,v.x,v.y,v.z,world))});
S.drops.forEach((d,n)=>{const g=make(d.k);g.position.set(d.x,(d.y||0)+(d.k.endsWith('rack')?0:.18),d.z);tag(g,{t:'drop',n});world.add(g)})};

const gm=new THREE.MeshBasicMaterial({transparent:true,opacity:.4,depthWrite:false}),ghost=make('rack');ghost.traverse(o=>{if(o.isMesh)o.material=gm});sc.add(ghost);ghost.visible=false;
const axes=a=>[[Math.cos(a),-Math.sin(a)],[Math.sin(a),Math.cos(a)]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
const inBox=(x,z,[rx,rz,a],m)=>{const[u,v]=axes(a),d=[x-rx,z-rz];return Math.abs(dot(d,u))<.46+m&&Math.abs(dot(d,v))<.48+m};
const overlap=(p,q)=>{const A=axes(p[2]),B=axes(q[2]),r=(X,u)=>.46*Math.abs(dot(X[0],u))+.48*Math.abs(dot(X[1],u));return[...A,...B].every(u=>Math.abs(dot([q[0]-p[0],q[1]-p[1]],u))<r(A,u)+r(B,u)-.005)};
let valid=(x,z)=>Math.abs(x)<48.8&&Math.abs(z)<48.8&&!(x>-5&&x<-.3&&Math.abs(z+2)<1.3)&&!inBox(cam.position.x,cam.position.z,[x,z,ga],.25)&&!S.racks.some((r,i)=>r&&overlap([x,z,ga],S.rp[i]));
free=(x,z)=>Math.abs(x)<49&&Math.abs(z)<49&&!(x>-4.3&&x<-.9&&Math.abs(z+2)<.7)&&!S.racks.some((r,i)=>r&&S.rp?.[i]&&inBox(x,z,S.rp[i],.2));

const act0=action;
action=function(){
if(sel&&sel.endsWith('rack'))return ghost.ok?['Pasang rak di sini',()=>{let i=S.racks.indexOf(null);if(i<0)i=S.racks.length;S.racks[i]=[null,null,null,null];S.rp[i]=[ghost.tx,ghost.tz,ga,sel=='dcrack'?1:0];take(sel);done(200)}]:['Lokasi tidak valid',null];
const u=target();
if(u&&u.t=='port'){const k=used(u.id);
if(sel=='cable'){if(!okPort(u.id))return['Port terpakai atau tidak cocok',null];return pend?['Colok ujung kedua',()=>{S.cables.push([pend,u.id]);pend=null;take('cable');sync();done(700)}]:['Colok ujung pertama',()=>{pend=u.id;done(500)}]}
return k<0?['Port kosong: pilih kabel',null]:['Cabut kabel',()=>{S.cables.splice(k,1);S.inv.cable++;sync();done(250)}]}
if(u&&u.t=='srv'&&sel=='cable')return['Arahkan ke port hijau',null];
return act0()};

$('pad').remove();
$('hud').insertAdjacentHTML('beforeend','<div id="joy"><b></b></div><div id="place">'+B('rot','Putar (R)')+B('cancel','Batal')+'</div>');
const jo=$('joy'),kn=jo.firstChild;let jid=null;
const mv=e=>{if(e.pointerId!==jid)return;const r=jo.getBoundingClientRect();let[x,y]=D(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);x/=r.width*.4;y/=r.width*.4;const l=Math.max(1,Math.hypot(x,y));x/=l;y/=l;kn.style.transform=`translate(${x*32}px,${y*32}px)`;const cl=v=>Math.max(-1,Math.min(1,v*joyS));J.x=cl(x);J.y=cl(y)};
jo.onpointerdown=e=>{jid=e.pointerId;jo.setPointerCapture(jid);mv(e)};jo.onpointermove=mv;
jo.onpointerup=jo.onpointercancel=()=>{jid=null;J.x=J.y=0;kn.style.transform=''};
addEventListener('keydown',e=>{if(e.code=='KeyR')ga+=Math.PI/4});

(function frame(){requestAnimationFrame(frame);const on=mode=='play'&&(!!sel&&sel.endsWith('rack')||sel=='netport');ghost.visible=on&&sel!='netport';$('place').hidden=!on;if(!on)return;
const y=cam.rotation.y,p=cam.rotation.x,d=p<-.2?Math.max(1.4,Math.min(5,cam.position.y/Math.tan(-p))):4,x=cam.position.x-Math.sin(y)*d,z=cam.position.z-Math.cos(y)*d;
ghost.tx=x;ghost.tz=z;ghost.ok=valid(x,z);gm.color.set(ghost.ok?0x22ff66:0xff3333);ghost.position.lerp(new THREE.Vector3(x,0,z),.3);ghost.rotation.y=ga})();

const miner=()=>S.pc&&servers().find(({id,s})=>s.st=='Online'&&linked(id,'pc'));
setInterval(()=>{if((mode=='play'||mode=='ui')&&S.mine&&miner())S.btc+=2e-6},1000);

setInterval(()=>{if(!ac)return;
if(!fan){const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=b;n.loop=true;f.type='lowpass';g.gain.value=0;n.connect(f);f.connect(g);const pn=ac.createStereoPanner?.();g.connect(pn||ac.destination);pn?.connect(ac.destination);n.start();fan={f,g,pn}}
const run=mode=='play'||mode=='ui',on=run?servers().filter(x=>x.s.on):[],t=on.length?on.reduce((a,x)=>a+x.s.temp,0)/on.length:0;
let near=0,pan=0;const p=cam.position;for(const x of on){const[rx,rz]=S.rp[x.id.split('-')[0]],dx=rx-p.x,dz=rz-p.z,d=Math.hypot(dx,dz),a=1/(1+(d/3)**2);if(a>near){near=a;pan=d?(dx*Math.cos(cam.rotation.y)-dz*Math.sin(cam.rotation.y))/d*.7:0}}
near*=Math.max(.02,Math.min(1,1-(p.y-2)/4));fan.pn?.pan.setTargetAtTime(pan,ac.currentTime,.4);
fan.g.gain.setTargetAtTime(on.length?vol*near*Math.min(.45,.12*Math.log2(1+on.length)):0,ac.currentTime,.4);
fan.f.frequency.setTargetAtTime(250+t*14,ac.currentTime,.4);
if(on.some(x=>x.s.bad)&&Math.random()<.4)beep(62,.25)},500);

const pc0=pcUI;
pcUI=function(t){const nav=B('pc|mon','Server Monitoring')+B('pc|mine','Bitcoin Mining');
if(t!='mon'&&t!='mine'){pc0(t);$('m').insertAdjacentHTML('afterbegin',nav);return}
let h=B('pc|shop','Kembali')+nav+B('close','Tutup');
if(t=='mine'){const m=miner(),on=S.mine&&m;h+=`<div class="c">Status: <b>${on?'MENAMBANG':'BERHENTI'}</b><br>Hardware: ${m?'Server '+label(m.id):'tidak tersambung'}<br>Hashrate: ${on?80+m.s.cpu|0:0} TH/s<br>Listrik: ${on?'1.4':0} kW<br>Suhu: ${m?m.s.temp|0:'-'}°C<br>Estimasi: $${on?7:0}/menit<br>Saldo: ${S.btc.toFixed(6)} BTC (simulasi)</div>${B('mine',S.mine?'Stop':'Aktifkan')}${B('sell','Jual BTC')}`}
else h+=servers().map(({id,s})=>{const w=S.sites.find(w=>w.srv==id),c=s.bad||s.st=='Damaged'||s.st=='Overheating'?'#f55':s.st!='Online'||s.temp>60||s.hp<60?'#fc3':'#3d6';return`<div class="c" style="border-color:${c}"><b style="color:${c}">● ${label(id)}</b> Rak ${+id.split('-')[0]+1}<br>Daya ${s.on?'ON':'OFF'}, ${s.temp|0}°C, CPU ${s.cpu|0}%, RAM ${s.ram|0}%<br>Jaringan ${s.cab?'terhubung':'putus'}, kesehatan ${s.hp|0}%<br>Insiden: ${s.bad||(s.st=='Damaged'?'Rusak':'-')}<br>Website: ${w?w.d:'-'}</div>`}).join('')||'<p>Belum ada server.</p>';
show(h);live=()=>pcUI(t)};

cmd.rot=()=>ga+=Math.PI/4;
cmd.cancel=()=>{sel=null;hud()};
cmd.mine=()=>{if(!S.mine&&!miner())return toast('Sambungkan port PC ke server yang online');S.mine=!S.mine;pcUI('mine')};
cmd.sell=()=>{const v=Math.floor(S.btc*60000);if(!v)return;S.btc=0;S.money+=v;S.rev+=v;S.log.unshift(`+${$$(v)} jual BTC`);hud();pcUI('mine')};
const sel0=cmd.sel;cmd.sel=k=>{sel0(k);pend=null;if(mode=='play')rebuild()};
const rm0=cmd.rm;cmd.rm=(i,j)=>{S.racks[i][j].cab=false;rm0(i,j);if(!S.racks[i][j])S.cables=S.cables.filter(c=>{const hit=c.some(p=>p.startsWith(`${i}-${j}-`));if(hit)S.inv.cable++;return!hit});sync();rebuild();hud()};
const set0=cmd.set;cmd.set=()=>{set0();$('m').insertAdjacentHTML('beforeend',`<p>Volume ruang server<br><input type="range" data-o="vol" min="0" max="1" step=".05" value="${vol}"></p><p>Sensitivitas analog<br><input type="range" data-o="joy" min=".5" max="2" step=".1" value="${joyS}"></p>`)};
addEventListener('input',e=>{const o=e.target.dataset.o;if(o=='vol')vol=+e.target.value;if(o=='joy')joyS=+e.target.value});

const begin0=begin;
begin=function(){migrate();pend=null;begin0();document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})};

function fit(){const r=innerHeight>innerWidth,w=r?innerHeight:innerWidth,h=r?innerWidth:innerHeight,b=document.body.style;
b.width=w+'px';b.height=h+'px';b.left=r?innerWidth+'px':'0px';b.top='0px';b.transformOrigin='0 0';b.transform=r?'rotate(90deg)':'translateZ(0)';
D=r?(x,y)=>[y,-x]:(x,y)=>[x,y];$('m').style.touchAction=r?'auto':'pan-y';R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('click',()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})});
onresize=fit;fit();menu();
