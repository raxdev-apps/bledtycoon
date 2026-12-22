/* BLED TYCOON – poletno sankanje na Straži. Proga je v Svet.sanke (520 m, 131 m višinske razlike), tukaj so vožnja, žičnica, kamera in medalje. */
const Sanke=(()=>{ const T=THREE, PR=Svet.sanke, N=PR.length, DS=PR.ds, L=(N-1)*DS, G=6.9, UP=.0068, ZAV=9, OB=19; let H=null,x=null,sani=null,sedez=null;
const med=(a,b,t)=>a+(b-a)*t, obr=a=>Math.atan2(Math.sin(a),Math.cos(a));
const na=s=>{ const u=Math.max(0,Math.min(N-1.001,s/DS)),i=u|0,f=u-i,a=PR[i],b=PR[i+1]; return {x:med(a.x,b.x,f),y:med(a.y,b.y,f),z:med(a.z,b.z,f),h:a.h+obr(b.h-a.h)*f,n:med(a.n,b.n,f),k:med(a.k,b.k,f),nag:med(a.nag,b.nag,f)}; };
/* najvišja varna hitrost na vsaki točki in s koliko je treba priti do nje, da zavora še zadošča */
const meja=PR.map(p=>Math.min(40,Math.sqrt(OB/Math.max(.004,Math.abs(p.k))))), varno=meja.slice(); for(let i=N-2;i>=0;i--)varno[i]=Math.min(varno[i],Math.sqrt(varno[i+1]**2+2*(ZAV*.72)*DS));
const pri=(A,s)=>A[Math.max(0,Math.min(N-1,Math.round(s/DS)))];
function fizika(o,dt,zav){ const q=na(o.s); let a=-G*Math.sin(Math.atan(q.n))-UP*o.v*o.v-.12; if(o.s<9)a+=4.5; if(zav)a-=ZAV; if(o.s>L-15)a-=o.v>5?11:2; o.v=Math.max(o.s>L-15?1.8:zav?1.2:2.2,o.v+a*dt); o.s+=o.v*dt; o.t+=dt; if(o.kazen>0)o.kazen-=dt; else if(o.v>pri(meja,o.s)*1.07){o.v*=.26;o.kazen=1.4;o.nap=(o.nap||0)+1;return true} return false; }
function voznik(vaja){ const o={s:0,v:1,t:0,kazen:0}; for(let k=0;k<30000&&o.s<L-.6;k++)fizika(o,1/60,vaja&&o.v>pri(varno,o.s+o.v*.05)*.985); return o; }
const NAJ=voznik(true), MED=[NAJ.t*1.30,NAJ.t*1.14,NAJ.t*1.045].map(t=>Math.round(t*10)/10);
/* sedežnica: vrv teče med nosilci, kot je narisana v svet.js */
const Z=Svet.sedeznica, ZL=Z.length-1, naZ=u=>{ const w=Math.max(0,Math.min(ZL-.0001,u*ZL)),i=w|0,f=w-i,a=Z[ZL-i],b=Z[ZL-i-1]; return {x:med(a.x,b.x,f),y:med(a.y,b.y,f)+5.2,z:med(a.z,b.z,f)}; };
function mreze(){ if(sani)return; const M=H.mat(),zz=()=>new Svet.Zlog(); { const z=zz(); z.box(.56,.1,1.25,0,.14,.12,0xcf3d26).box(.5,.34,.1,0,.2,-.5,0xcf3d26).box(.06,.16,1.1,-.27,.2,.12,0x8f2417).box(.06,.16,1.1,.27,.2,.12,0x8f2417).box(.42,.06,.5,0,.24,-.2,0x22282b).box(.05,.3,.05,-.33,.2,.2,0x22282b).box(.05,.3,.05,.33,.2,.2,0x22282b).box(.09,.09,.09,-.33,.46,.2,0xffc93c).box(.09,.09,.09,.33,.46,.2,0xffc93c).box(.4,.1,.16,0,.02,.5,0x6d7274).box(.4,.1,.16,0,.02,-.3,0x6d7274); sani=new T.Mesh(z.geo(),M); }
  { const z=zz(); z.box(.05,2.6,.05,0,0,-.3,0x3a4144).box(1.3,.1,.5,0,.2,0,0xc8371f).box(1.3,.7,.08,0,.2,-.27,0xc8371f).box(1.3,.05,.05,0,.72,.34,0x3a4144); sedez=new T.Mesh(z.geo(),M); }
  for(const m of[sani,sedez]){m.castShadow=true;m.visible=false;m.rotation.order='YXZ';m.layers.set(1);H.scena.add(m)} }
const el=i=>document.getElementById(i);
function zacni(naVrhu){ if(x)return; mreze(); const P=H.P; x={faza:'gor',u:0,s:0,v:0,t:0,kazen:0,nap:0,nazaj:{x:P.x,z:P.z,h:P.h},tres:0,naVrhu,k:new T.Vector3(),gl:new T.Vector3(),pr:true}; document.body.classList.add('sanjam'); el('sanh').hidden=false; gumb('Preskoči'); P.v=0; H.obv('S sedežnico na Stražo'); }
const gumb=t=>{ el('spr').innerHTML=ikona(t==='Šprint'?'strela':t==='Zavora'?'minus':'strela')+t };
function vrh(){ x.faza='start';x.od=3;x.s=0;x.v=0;x.pr=true;gumb('Zavora');H.obv('Drži Zavora pred ovinki'); }
function konec(prekinjeno){ if(!x)return; const P=H.P,o=x; x=null; sani.visible=sedez.visible=false; document.body.classList.remove('sanjam'); el('sanh').hidden=true; gumb('Šprint'); P.x=o.nazaj.x;P.z=o.nazaj.z;P.h=o.nazaj.h;P.v=0;P.nk=0;P.nag=0;P.y=Svet.tla(P.x,P.z); H.vrni(); if(!prekinjeno)H.cilj(o.t,o.t<=MED[2]?3:o.t<=MED[1]?2:o.t<=MED[0]?1:0,o.nap); }
let drzal=false;
function korak(dt,zav){ const P=H.P; if(!x)return; const klik=zav&&!drzal; drzal=zav;
  if(x.faza==='gor'){ x.u+=dt/15; const q=naZ(x.u),r=naZ(x.u+.02),h=Math.atan2(r.x-q.x,r.z-q.z); Object.assign(P,{x:q.x,y:q.y+.2,z:q.z,h,v:3,nag:0,nk:0,kr:0,d:99}); x.q=q; if(x.u>=.985||(klik&&x.u>.02)){const f=x.naVrhu;if(f){const n=x.nazaj;konec(true);Object.assign(P,n);f()}else vrh()} return; }
  if(x.faza==='start'){ const pr=x.od; x.od-=dt; if(Math.ceil(pr)!==Math.ceil(x.od)&&x.od>0){H.obv(String(Math.ceil(x.od)),'plus');H.zvok('klik')} if(x.od<=0){x.faza='dol';x.v=1;H.obv('Gremo!','plus');H.zvok('sms')} }
  else if(x.faza==='dol'){ if(fizika(x,dt,zav)){x.tres=1;H.zvok('klik');H.obv('Prehitro v ovinek! Varnostna zavora.')} if(x.s>=L-.6)return konec(); }
  const q=na(x.s); x.q=q; Object.assign(P,{x:q.x,y:q.y,z:q.z,h:q.h,v:x.v,nk:q.n,nag:q.nag,kr:0,d:99}); }
/* lik in sani po običajnem koraku slike */
function postavi(lik,dt){ if(!x||!x.q)return; const q=x.q,gor=x.faza==='gor',m=gor?sedez:sani; sani.visible=!gor;sedez.visible=gor; m.position.set(q.x,q.y+(gor?Math.sin(x.u*60)*.02:.1),q.z); m.rotation.set(gor?0:-Math.atan(q.n),H.P.h,gor?0:q.nag); lik.position.copy(m.position); if(gor)lik.position.y-=.05; lik.rotation.copy(m.rotation); lik.userData.giblji('sani',x.v,dt,false,0); }
function kamera(kam,dt){ const q=x.q||na(0),gor=x.faza==='gor',P=H.P,pog=H.S().pogled===2&&!gor; x.tres=Math.max(0,x.tres-dt*1.8); const s=Math.sin(P.h),c=Math.cos(P.h),tr=x.tres*.12,n=(Math.random()-.5)*tr;
  let kx,ky,kz,gx,gy,gz; if(gor){ kx=q.x-s*5.4+c*2.2;ky=q.y+3.4;kz=q.z-c*5.4-s*2.2;gx=q.x+s*4;gy=q.y+.6;gz=q.z+c*4; } else { const a=na(x.s+5+x.v*.35),b=na(Math.max(0,x.s-(pog?0:3.9))); if(pog){kx=q.x;ky=q.y+1.12;kz=q.z}else{const e=x.s<3.9?3.9-x.s:0;kx=b.x-Math.sin(b.h)*e;ky=Math.max(b.y,q.y)+2.05;kz=b.z-Math.cos(b.h)*e;ky=Math.max(ky,Svet.tla(kx,kz)+1.2)} gx=a.x;gy=a.y+(pog?.75:.5);gz=a.z; }
  const f=x.pr?1:1-Math.exp(-dt*(pog?40:10)),g=x.pr?1:1-Math.exp(-dt*9); x.pr=false; x.k.x+=(kx-x.k.x)*f;x.k.y+=(ky-x.k.y)*f;x.k.z+=(kz-x.k.z)*f; x.gl.x+=(gx-x.gl.x)*g;x.gl.y+=(gy-x.gl.y)*g;x.gl.z+=(gz-x.gl.z)*g; kam.position.set(x.k.x+n,x.k.y+n,x.k.z); kam.lookAt(x.gl); if(!gor)kam.rotateZ(q.nag*(pog?.8:.3));
  const fv=(innerWidth<innerHeight?72:60)+Math.min(14,x.v*.9)*(gor?0:1); if(Math.abs(kam.fov-fv)>.15){kam.fov+=(fv-kam.fov)*Math.min(1,dt*4);kam.updateProjectionMatrix()} }
let th=0; function hud(dt){ if(!x||(th-=dt)>0)return; th=.08; const d=x.faza==='dol',v=x.v,ne=d&&(v>pri(varno,x.s+v*.28)),e=el('sanh'); e.classList.toggle('nevarno',ne); el('sanv').textContent=x.faza==='gor'?'':Math.round(v*2.85)+' km/h'; el('sant').textContent=x.faza==='gor'?'Sedežnica Straža':ne?'Zavri!':H.cas(x.t*1000); el('sanb').style.width=(x.faza==='gor'?x.u:x.s/L)*100+'%'; }
/* za druge igralce: višina proge ali sedežnice in kopija sani oziroma sedeža */
const visina=(x,z,gor)=>{ if(gor){const a=Z[0],b=Z[ZL],D=(b.x-a.x)**2+(b.z-a.z)**2,u=1-Math.max(0,Math.min(1,((x-a.x)*(b.x-a.x)+(z-a.z)*(b.z-a.z))/D));return naZ(u).y+.2} let m=1e9,y=0;for(const p of PR){const d=(p.x-x)**2+(p.z-z)**2;if(d<m){m=d;y=p.y}} return y+.1; };
const sedalo=gor=>{mreze();const m=(gor?sedez:sani).clone();m.visible=true;m.position.set(0,0,0);m.rotation.set(0,0,0);return m};
return {povezi(h){H=h},visina,sedalo,zacni,konec,korak,postavi,kamera,hud,MED,NAJ,brez:voznik(false),L,fizika,voznik,get aktivno(){return !!x},get x(){return x}}; })();
