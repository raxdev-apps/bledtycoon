/* BLED TYCOON – vožnja po pravilih: desni rob ceste, samodejna vožnja do cilja, prednost, nakazovanje z roko in kratke razlage pravil. */
const Voznja=(()=>{ let H=null,on=false,odm=0,rocno=0,krz=null,caka=0,spust=null,levo=0,levoT=-99,znak=0,zT=0,mer=0,sled=0,desnoZdaj=true;
const kot=a=>Math.atan2(Math.sin(a),Math.cos(a)), CE=c=>c.cl<=4;
const PRAVILA={
 desno:['Vozi ob desnem robu','Kolo in skiro vozita po desni strani ceste, da te avti varno prehitijo.'],
 roka:['Pokaži, kam zavijaš','Pred zavojem se ozri nazaj in iztegni roko v smer, kamor zavijaš.'],
 zdesne:['Prednost z desne','V križišču brez prometnih znakov ima prednost tisti, ki pride z desne.'],
 glavna:['Počakaj na glavno cesto','Ko pripelješ s stranske ceste, počakaj, da je glavna prosta.'],
 nasproti:['Pri zavijanju v levo počakaj','Kdor zavija v levo, spusti mimo vozila, ki pridejo nasproti.'],
 razdalja:['Varnostna razdalja','Za vozilom pusti dovolj prostora, da se lahko varno ustaviš.'],
 pesci:['Pešci imajo prednost','Na sprehajalni poti vozi počasi in pešcem pusti prostor.'],
 luc:['Luči v temi','Ponoči in v megli prižgi belo luč spredaj in rdečo zadaj.'],
 celada:['Čelada varuje glavo','Do 18. leta je na kolesu obvezna, pametna pa je vedno.']};
const VSA=Object.keys(PRAVILA); let vrsta=[],prT=0;
function pravilo(id){ const S=H.S(); S.pravila??={}; if(S.pravila[id]||vrsta.includes(id))return false; vrsta.push(id); return true; }
function kartica(dt){ const e=document.getElementById('prav'); if(prT>0){prT-=dt;if(prT<=0||H.okno())e.hidden=true;return} if(!vrsta.length||H.okno())return; const id=vrsta.shift(),S=H.S(),[n,b]=PRAVILA[id]; S.pravila[id]=1; const k=Object.keys(S.pravila).length; e.innerHTML=`<b>${n}</b><span>${b}</span><small>Pravilo ${k} od ${VSA.length}</small>`; e.hidden=false; prT=7; H.xp(5); if(k===VSA.length)H.obv('Poznaš vsa prometna pravila v igri!','plus'); H.shrani(); }
/* križišča cest, po katerih vozijo avti */
let KR=null; const kl=(x,z)=>Math.floor(x/12)*4096+Math.floor(z/12);
function krizisca(){ KR=new Map(); for(const q of Svet.graf){ if(!q.ok)continue; const v=new Map(); for(const e of q.s)if(e[3]<=3)v.set(e[0],e[3]); if(v.size<3)continue; const o={x:q.x,z:q.z,r:[...v].map(([w,cl])=>{const g=Svet.graf[w],l=Math.hypot(g.x-q.x,g.z-q.z)||1;return {x:(g.x-q.x)/l,z:(g.z-q.z)/l,cl}})},k=kl(q.x,q.z);(KR.get(k)??KR.set(k,[]).get(k)).push(o); } }
const krPri=(x,z)=>{ if(!KR)krizisca(); const a=Math.floor(x/12),b=Math.floor(z/12); for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const o of KR.get((a+i)*4096+b+j)||[])if((o.x-x)**2+(o.z-z)**2<4)return o; return null; };
const odmik=c=>c.cl<=4?c.w/2-.9:c.cl===5?c.w/2-.85:c.w*.22;
/* točke poti pred igralcem na vsako enoto razdalje */
function pot(n){ const v=H.nav.v,o=[]; let i=H.nav.k; if(!v.length)return o; let x=v[i].x,z=v[i].z; for(let s=0;s<n;s++){ let d=1; while(i<v.length-1){ const b=v[i+1],l=Math.hypot(b.x-x,b.z-z); if(l>d){x+=(b.x-x)*d/l;z+=(b.z-z)*d/l;break} d-=l;x=b.x;z=b.z;i++; } o.push({x,z}); if(i>=v.length-1)break; } for(let k=0;k<o.length;k++){const a=o[Math.max(0,k-1)],b=o[Math.min(o.length-1,k+1)];o[k].h=Math.atan2(b.x-a.x,b.z-a.z)} return o; }
/* nakazana smer: 1 leva roka, -1 desna */
function najdiZnak(T,P){ if(P.v<2.5||T.length<14)return 0; for(let s=3;s<Math.min(T.length-8,20);s++){ const a=kot(T[Math.min(T.length-1,s+7)].h-T[Math.max(0,s-3)].h); if(Math.abs(a)>.75&&krPri5(T[Math.min(T.length-1,s+2)]))return a>0?1:-1; } return 0; }
const krPri5=q=>{ for(const [x,z] of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])if(krPri(q.x+x,q.z+z))return true; return false; };
function krmili(dt,P,rx,ry){ // vrne [ix, iy] ali null, kadar vozi igralec
  if(!on||P.pes)return null; if(Math.abs(rx)>.3||ry<-.35){rocno=.9;return null} if((rocno-=dt)>0)return null; rocno=0;
  const c=H.cilj(); if(!c)return [0,P.v>.4?-.6:0]; const D=Math.hypot(c.x-P.x,c.z-P.z); if(D<4)return [0,P.v>.5?-.7:0]; H.kam(c); const T=pot(34); if(D<13||T.length<2){const a=kot(Math.atan2(c.x-P.x,c.z-P.z)-P.h),m=Math.abs(a)>.7?1.9:Math.max(2.2,D*.75);odm=0;return [-Math.max(-1,Math.min(1,a*3)),P.v<m-.2?.6:P.v>m+1?-.5:0]}
  const L=Math.min(T.length-1,Math.round(2.6+P.v*.42)),q=T[L],n=Svet.naCesti(q.x,q.z,6,Math.sin(q.h),Math.cos(q.h),false),ce=n&&n.rob<.6?n.q.c:null, zel=ce&&T.length>12&&D>13?odmik(ce):0; odm+=(zel-odm)*Math.min(1,dt*2.2);
  const X=q.x-Math.cos(q.h)*odm,Z=q.z+Math.sin(q.h)*odm; let a=kot(Math.atan2(X-P.x,Z-P.z)-P.h);
  let mx=99; if(ce){if(ce.cl===7||ce.cl===6)mx=13.5;if(ce.cl===9)mx=4} for(let s=3;s<T.length;s++){const k=Math.abs(kot(T[s].h-T[0].h)),m=k>1.9?4.5:k>1.15?6:k>.7?8:k>.4?11:99;if(m<99)mx=Math.min(mx,Math.sqrt(m*m+15*Math.max(0,s-3)))} if(Math.abs(a)>1)mx=Math.min(mx,4.5); mx=Math.min(mx,Math.sqrt(6+13*Math.max(0,D-4)));
  if(ce&&ce.cl>=5&&ce.cl<=7&&P.v>4)pravilo('pesci');
  /* vozilo spredaj */ const sx=Math.sin(P.h),sz=Math.cos(P.h); for(const v of Promet.vozila){ if(!v.ziv)continue; const dx=v.x-P.x,dz=v.z-P.z,f=dx*sx+dz*sz,l=-dx*sz+dz*sx; if(f<0||f>30||Math.abs(l)>v.W+.55||Math.sin(v.h)*sx+Math.cos(v.h)*sz<.4)continue; const g=f-v.L-1; if(g<16){ sled+=v.v<.5?dt:-sled; if(sled>5)continue; mx=Math.min(mx,Math.max(0,v.v+(g-2.6)*.8)); if(g<7&&P.v>2)pravilo('razdalja'); } }
  /* križišče */ let J=null,js=0; for(let s=2;s<Math.min(T.length,27);s++){const o=krPri(T[s].x,T[s].z);if(o){J=o;js=s;break}}
  if(J&&J!==spust&&ce&&CE(ce)){ const h=T[Math.max(0,js-4)].h,dx=Math.sin(h),dz=Math.cos(h),izh=T[Math.min(T.length-1,js+6)].h,zav=kot(izh-h); let moj=9,dr=9; for(const r of J.r){const d=r.x*dx+r.z*dz;if(d<-.7)moj=Math.min(moj,r.cl);else if(Math.abs(d)<.75)dr=Math.min(dr,r.cl)} let raz=null; const stran=dr<moj-0; for(const v of Promet.vozila){ if(!v.ziv||v.v<.6)continue; const ax=J.x-v.x,az=J.z-v.z,d=Math.hypot(ax,az); if(d>8+v.v*2.1||d<1)continue; const vx=Math.sin(v.h),vz=Math.cos(v.h); if((ax*vx+az*vz)/d<.6)continue; const is=vx*dx+vz*dz; if(is>.6)continue; const des=(-ax*-dz-az*dx)/d; /* >0: vozilo je z desne */ if(is<-.6){if(zav>.6)raz='nasproti'} else if(stran)raz='glavna'; else if(des>.35&&dr<=moj)raz='zdesne'; if(raz)break; }
    if(raz&&js>3&&caka<7){ mx=Math.min(mx,Math.sqrt(15*Math.max(0,js-6))); if(js<9)caka+=dt; pravilo(raz); if(krz!==J){krz=J;} } else if(krz===J&&js<=9){spust=J;caka=0;krz=null} if(caka>=7){spust=J;caka=0;krz=null} } if(!J){caka=0;if(spust&&Math.hypot(spust.x-P.x,spust.z-P.z)>30)spust=null}
  const e=mx-P.v; return [-Math.max(-1,Math.min(1,a*2.3)),mx<.3?(P.v>.3?-.8:0):e>.35?1:e<-1.6?-Math.min(.9,.25-e*.09):0]; }
function posodobi(dt,P){ if(!KR)krizisca(); const S=H.S(),pes=S.voz==='pes'; P.pes=pes; const b=document.getElementById('avt'),pri=!pes&&!H.zaprto(); if(b.hidden===pri)b.hidden=!pri; if(on&&!pri)vklop(false); kartica(dt);
  if(!pri){P.znak=0;return} zT-=dt; if(zT<0){ zT=.12; znak=H.cilj()&&H.nav.v.length?najdiZnak(pot(30),P):0; if(znak&&on)pravilo('roka'); } P.znak=znak;
  /* po kateri strani voziš */ if((mer-=dt)<0){ mer=.25; const n=P.v>3&&Svet.naCesti(P.x,P.z,8,Math.sin(P.h),Math.cos(P.h),false); if(n&&n.rob<.4&&n.q.c.cl<4){ const s=Math.sign(n.q.tx*Math.sin(P.h)+n.q.tz*Math.cos(P.h))||1,l=(P.x-n.q.x)*-n.q.tz*s+(P.z-n.q.z)*n.q.tx*s; desnoZdaj=l>-.25; H.dostave(desnoZdaj,.25); levo=l<-.7?levo+.25:0; if(levo>3.5&&H.cas()-levoT>45){levoT=H.cas();levo=0;if(!pravilo('desno'))H.obv('Vozi po desni strani ceste.')} } else levo=0; if(Svetloba.U.noc.value>.5&&P.v>4)pravilo('luc'); } }
function vklop(v){ if(on===v)return; on=v; rocno=0;caka=0;spust=krz=null; document.getElementById('avt').classList.toggle('g',on); if(on){ H.obv(H.cilj()?'Samodejna vožnja po pravilih.':'Najprej izberi cilj ali naročilo.'); pravilo('desno'); if(!H.S().videz.glava.startsWith('celada'))pravilo('celada'); } }
return {povezi(h){H=h},krmili,posodobi,vklop,odmik,preklopi(){vklop(!on)},get on(){return on},get desno(){return desnoZdaj},PRAVILA,VSA,krizisca,_kr:()=>KR}; })();
