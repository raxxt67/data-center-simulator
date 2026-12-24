ITEMS.dcrack=['Rak DC + Port',2500,'Rak 4 slot dengan port antar-Data Center A dan B bawaan.'];
const isDC=id=>!!id&&id.startsWith('dc'),dcNo=id=>parseInt(id.slice(2));
const dcOn=i=>(S.racks[i]||[]).filter(s=>s&&s.st=='Online').length;
const peer=id=>(S.cables||[]).find(c=>c.includes(id))?.find(p=>p!=id);
const dcStat=id=>{const i=dcNo(id),p=peer(id);return(S.racks[i]||[]).some(s=>s&&sick(s))?['Fault',0xff2222]:!p?['Available',0x2a8cff]:dcOn(i)&&dcOn(dcNo(p))?['Connected',0x22ff66]:['Disconnected',0xff8800]};
const links=()=>(S.cables||[]).filter(c=>isDC(c[0])&&c.every(p=>dcStat(p)[0]=='Connected'));
const cust=()=>(S.biz?.host.length||0)+(S.biz?.dom.length||0);
const traffic=()=>cust()*4+links().reduce((t,[a,b])=>t+10*Math.min(dcOn(dcNo(a)),dcOn(dcNo(b))),0);
let dcm=[];
const paintDC=()=>dcm.forEach(m=>m.material.color.set(pend==m.userData.id?0xffee00:dcStat(m.userData.id)[1]));
const mk=make;make=k=>{if(k!='dcrack')return mk(k);const g=mk('rack');box(.6,.16,.03,col(0x1456b8),0,.15,.465,g);return g};
const np0=netports;netports=port=>{np0(port);dcm=[];
world.children.filter(g=>g.userData.t=='rack'&&S.rp?.[g.userData.i]?.[3]).forEach(g=>{const i=g.userData.i;box(.6,.16,.03,col(0x1456b8),0,.15,.465,g).userData=g.userData;
['A','B'].forEach((n,k)=>{port(`dc${i}-${n}`,k?.14:-.14,.15,.49,g);const m=g.children[g.children.length-1];m.scale.setScalar(1.6);dcm.push(m)})});
if(isDC(pend))world.traverse(o=>{if(o.userData.t=='port'&&!isDC(o.userData.id))o.material.color.set(0x0a0a0a)});paintDC()};

const act4=action;action=function(){const u=!(sel&&sel.endsWith('rack'))&&sel!='netport'&&target();
if(u&&u.t=='port'){const d=isDC(u.id),s=d?`DC ${dcNo(u.id)+1} port ${u.id.slice(-1)}: ${dcStat(u.id)[0]}`:'';
if(sel=='cable'&&(d||isDC(pend))){if(used(u.id)>=0)return[s||'Port terpakai',null];
if(pend&&(!d||!isDC(pend)||dcNo(pend)==dcNo(u.id)))return['Hubungkan ke port Data Center lain',null];
return[(pend?'Colok ujung kedua, ':'Colok ujung pertama, ')+s,()=>{if(pend){S.cables.push([pend,u.id]);pend=null;take('cable');sync()}else pend=u.id;done(600)}]}
if(d){const a=act4();return[(a[1]?'Cabut kabel, ':'')+s,a[1]]}}
return act4()};

const STG=[['Startup'],['Growing Company',20000,1,0,0],['Established Company',50000,2,5,0],['Large Enterprise',120000,4,10,1],['Public Company',250000,6,20,1]];
const mig2=migrate;migrate=function(){mig2();S.inv.dcrack||=0;S.co||={name:'Nusa Data Center',value:5000,price:5,hist:[5],inv:[],trust:50,stage:0}};
function market(){const c=S.co,all=servers(),on=all.filter(x=>x.s.st=='Online').length,bad=all.some(x=>sick(x.s)),lk=links().length;
if(lk){const v=Math.round(traffic()/2);S.money+=v;S.rev+=v;S.log.unshift(`+${$$(v)} trafik antar-DC`)}
c.trust=Math.max(0,Math.min(100,c.trust+(bad?-8:on?3:-1)));
c.value=Math.round((5000+on*1500+cust()*800+lk*4000+S.rev*.5)*(.5+c.trust/100));
c.price=Math.round((c.price+(c.value/1000-c.price)*.25)*100)/100;c.hist.push(c.price);c.hist=c.hist.slice(-40);
const n=c.inv.length;if(n<12&&!bad&&on&&cust()&&c.trust>=60&&c.value>=(n+1)*8000){const amt=[500,1000,2500,5000][n%4],name='Investor '+(n+1);c.inv.push({name,amt,t:new Date().toLocaleString('id-ID')});S.money+=amt;S.log.unshift(`+${$$(amt)} investasi ${name}`);toast(`<b>INVESTOR BARU</b><br>${name}: ${$$(amt)}`);beep(1200,.3)}
const x=STG[c.stage+1];if(x&&c.value>=x[1]&&c.inv.length>=x[2]&&cust()>=x[3]&&lk>=x[4]){c.stage++;toast('Perusahaan naik tahap: '+x[0])}}
let mt=0;setInterval(()=>{if(mode!='play'&&mode!='ui')return;paintDC();if(++mt%10==0)market()},1000);

const pc4=pcUI;pcUI=function(t){const nav=B('pc|stock','Saham Perusahaan');
if(t!='stock'){pc4(t);$('m').insertAdjacentHTML('afterbegin',nav);return}
const c=S.co,all=servers(),x=STG[c.stage+1],mx=Math.max(1,...c.hist),pts=c.hist.map((v,i)=>`${i*300/39},${88-v/mx*85}`).join(' ');
show(B('pc|shop','Komputer')+B('close','Tutup')+`<h3><input data-co maxlength="24" value="${c.name}"></h3><div class="c">Tahap: <b>${STG[c.stage][0]}</b><br>${x?`Syarat ${x[0]}: nilai ${$$(x[1])}, ${x[2]} investor, ${x[3]} pelanggan, ${x[4]} link antar-DC`:'Tahap tertinggi'}<br>Nilai: ${$$(c.value)}<br>Harga saham (simulasi): $${c.price}<svg viewBox="0 0 300 90" width="100%"><polyline points="${pts}" fill="none" stroke="#37d67a" stroke-width="2"/></svg>Investor: ${c.inv.length}, total ${$$(c.inv.reduce((a,v)=>a+v.amt,0))}<br>Kepercayaan: ${c.trust}%<br>Pelanggan: ${cust()}, trafik ${traffic()} Gbps<br>Link antar-DC aktif: ${links().length}<br>Pendapatan: ${$$(S.rev)}<br>Server online: ${all.length?Math.round(all.filter(v=>v.s.st=='Online').length/all.length*100):0}%</div><div class="c">${c.inv.map(v=>`${v.name}: ${$$(v.amt)}, ${v.t}`).reverse().join('<br>')||'Belum ada investor.'}</div>`);
live=()=>document.activeElement?.tagName!='INPUT'&&pcUI(t)};
addEventListener('change',e=>{if(e.target.dataset?.co!=null)S.co.name=e.target.value.replace(/[<>"&]/g,'')||'Nusa Data Center'});
