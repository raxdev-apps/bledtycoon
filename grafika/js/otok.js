/* BLED TYCOON – otok: z Borovo pletno na otok, 99 stopnic, zvonček želja in prvi diamantek.
   Diamantek ima na strežniku oznako 'mlino' (prej se je skrival v Mlinem), zato baza ostane, kot je. Igra vidi izlet prek Dejt (kamera, ura, vrnitev). */
const Otok=(()=>{ const T=THREE, el=i=>document.getElementById(i), meje=(a,x,y)=>Math.max(x,Math.min(y,a)), gl=u=>u*u*(3-2*u), mix=(a,b,u)=>a+(b-a)*u, KL='mlino', PLOV=20; let H=null,x=null,geo=null;
const BOR=[[0,'Bor','Na sredo sedi. Pletna ima rada ravnotežje, jaz pa suhe čevlje.'],[6,'Bor','Zvonik na otoku ima muhe. Kdor pozvoni, si nekaj zaželi, včasih pa kaj pade dol.'],[13,'Bor','Gor je 99 stopnic. Kdor jih našteje 100, je štel mene.']];
const nov=()=>!Diamanti.ima(KL), danes=()=>{const d=Skupaj.dan();return d.dj??={}};
/* ---------- začetek ---------- */
function zacni(){ if(x||Dejt.aktivno||Prizor.aktiven)return; const P=H.P,S=H.S(),m=Sluzbe.DOD.pletnar.mesto(),C=Svet.otokC,sp=Svet.stopnice[0],l=Math.hypot(sp.x-C.x,sp.z-C.z),B={x:sp.x+(sp.x-C.x)/l*9,z:sp.z+(sp.z-C.z)/l*9},A={x:mix(m.lx,B.x,.55),z:mix(m.lz,B.z,.55)};
  x={f:'voz',t:0,A,B,h:Math.atan2(B.x-A.x,B.z-A.z),nazaj:{x:P.x,z:P.z,h:P.h},p0:H.K.p,g:new T.Group(),st:0,v:0,di:nov()}; x.vr=[Svetloba.dez,Svetloba.obl]; P.v=0; H.K.p=.12;H.K.r=1;x.y0=H.K.y;
  const c=new T.Mesh(geo??=H.sv().pletnaGeo(3),H.mat());c.castShadow=true;c.layers.set(1);x.c=new T.Group();x.c.add(c); const s=H.sv().sled;x.w=new T.Mesh(s[0],s[1]);x.w.layers.set(1);x.w.renderOrder=6;x.c.add(x.w); x.g.add(x.c);
  x.jaz=Lik(H.mat(),{videz:{...S.videz},oprema:{},vozila:{},natakar:2,brezvoz:1}); x.jaz.position.set(.80,.045,.98);x.jaz.rotation.y=-Math.PI/2;x.c.add(x.jaz); H.scena.add(x.g);
  document.body.classList.add('dejt','prizor'); el('dej').hidden=false; x.klj=''; H.zvok('sms'); plosca(); }
/* temen prehod med kadri */
function prehod(f){ if(x.pre)return; x.pre=.32;x.po=f;el('film').className='tema'; }
function naStopnice(){ x.f='stop';x.t=0;x.st=0;x.v=0;x.c.visible=false;x.g.add(x.jaz);H.zvok('klik'); }
function predCerkev(){ const V=Svet.stopnice.at(-1),k=TOC().stoj; x.f='cerkev';x.t=0;x.od={x:V.x,z:V.z-1.5};x.k=k; }
/* točke pred cerkvijo: zvonik je najvišja stavba na otoku */
let toc=null; const TOC=()=>toc??=(()=>{ const b=Svet.stavbe.find(b=>b.pos==='261628609').o,V=Svet.stopnice.at(-1),st={x:-368.7,z:146}; return {zv:{x:b.x,z:b.z,y:Svet.otokT(b.x,b.z)},stoj:{...st,h:Math.atan2(b.x-st.x,b.z-st.z)},V}; })();
/* ---------- plošča ---------- */
function plosca(){ let n='',o='',p=null,g=[]; if(x.f==='voz'){ const v=[...BOR].reverse().find(q=>x.t>=q[0]);n=v[1];o=v[2];p=x.t/PLOV;g=[['naprej','Preskoči']] }
  else if(x.f==='stop'){ n='Stopnice na otok';o=x.v>7?'Kakšna noga! Še golobi se umikajo.':'Tapkaj, da greš hitreje.';p=x.st/99;g=[['hop','Hop!',1]] }
  else if(x.f==='cerkev'){ n='Zvonček želja';o=x.zv?'Zaželi si nekaj, a ne na glas.':'Stara vrv, velik zvon in ena želja.';g=x.zv||x.t<2?[]:[['zvoni','Pozvoni',1]] }
  else if(x.f==='pada'){ n='Pozor, spodaj!';o='Nekaj se je zakotalilo iz zvonika.' }
  else if(x.f==='najdba'){ n='Poglej, kaj se blešči!';o='To pa ni golobje jajce.';g=[['poberi','Poberi diamantek',1]] }
  else { n='Želja je izrečena';o=x.pob?'Prvi del se je že uresničil.':'Zvon je opravil svoje, zdaj si na vrsti ti.';g=[['nazaj','Nazaj v Mlino',1]] }
  const k=n+o+g.join(); if(k!==x.klj){x.klj=k;el('dej').innerHTML=`<b>${n}</b><small>${o}</small>${x.f==='stop'?`<strong id="otst"></strong>`:''}${p===null?'':'<span class="crta"><b></b></span>'}${g.length?`<div>${g.map(([a,t,v])=>`<button data-ot="${a}"${v?' class="g"':''}>${t}</button>`).join('')}</div>`:''}`}
  if(p!==null)el('dej').querySelector('.crta b').style.width=(meje(p,0,1)*100).toFixed(1)+'%'; if(x.f==='stop')el('otst').textContent=Math.min(99,Math.floor(x.st))+' / 99'; }
function dejanje(a){ if(!x||x.pre)return; if(a==='naprej')prehod(naStopnice); else if(a==='hop'){x.v=Math.min(17,x.v+3.2);H.zvok('klik')} else if(a==='zvoni'){x.zv=5.2;Zvoki.otok?.()} else if(a==='poberi'){x.f='konec';x.t=0;x.pob=1;x.d.visible=x.sij.visible=false;H.zvok('cilj');Nagrada.konfeti(46);const q=x.jaz.position;H.lebdi('♥',q.x,q.y+2,q.z)} else if(a==='nazaj')return prehod(()=>konec()); if(x)plosca(); }
/* ---------- diamantek, ki pade iz zvonika ---------- */
function pada(){ x.f='pada';x.t=0; const m=Diamanti.model(); x.d=m[0];x.sij=m[1]; x.g.add(x.d,x.sij); const k=x.k;x.cilj={x:k.x+Math.sin(k.h-.95)*1.7,z:k.z+Math.cos(k.h-.95)*1.7}; x.cilj.y=Svet.otokT(x.cilj.x,x.cilj.z)+.52; Zvoki.lesk?.(); }
/* ---------- vsako sliko ---------- */
function posodobi(dt){ if(!x)return; dt=Math.min(dt,.1); if(x.pre>0){ x.pre-=dt; if(x.pre<=0){const f=x.po;x.pre=0;f();el('film').className='luc';if(!x)return} } x.t+=dt; Svetloba.dez=0;Svetloba.obl=Math.min(Svetloba.obl,.12); /* v filmu je vedno lepo vreme */ const j=x.jaz,u=j.userData,P=H.P;
  if(x.f==='voz'){ const q=meje(x.t/PLOV,0,1),e=q<.75?q*1.15:mix(.8625,1,1-(1-(q-.75)/.25)**2); P.x=mix(x.A.x,x.B.x,e);P.z=mix(x.A.z,x.B.z,e);P.y=0;P.h=x.h; x.c.position.set(P.x,Math.sin(x.t*1.3)*.035-.12,P.z);x.c.rotation.set(0,x.h,Math.sin(x.t*1.1)*.014); if(Telo.M)Telo.naPletni(Telo.M,x.c,8,x.t,false,true); x.w.visible=q<.92; u.giblji('sedi',0,dt,false); if(q>=1)prehod(naStopnice) }
  else if(x.f==='stop'){ x.v+=(3.4-x.v)*Math.min(1,dt*1.5); x.st=Math.min(99,x.st+x.v*dt); const L=Svet.stopnice,f=x.st/99*(L.length-1),i=Math.min(L.length-2,f|0),a=L[i],b=L[i+1],k=f-i; j.position.set(mix(a.x,b.x,k),mix(a.y,b.y,k),mix(a.z,b.z,k)); j.rotation.set(0,Math.atan2(L.at(-1).x-L[0].x,L.at(-1).z-L[0].z),0); u.giblji('pes',Math.min(6,1+x.v*.32),dt,true); if(x.st>=99)prehod(predCerkev) }
  else { const k=x.k,q=x.f==='cerkev'?gl(meje(x.t/2.6,0,1)):1,X=mix(x.od.x,k.x,q),Z=mix(x.od.z,k.z,q),gre=q<.97&&q>.02; j.position.set(X,Svet.otokT(X,Z)+.02,Z); j.rotation.set(0,gre?Math.atan2(k.x-x.od.x,k.z-x.od.z):k.h,0);
    u.drza=null; if(x.f==='cerkev'&&x.zv){ x.zv-=dt; const w=.2*Math.sin(x.zv*5.2);u.drza={1:[.06,1.56+w,.30],[-1]:[-.06,1.46+w,.30]}; if(x.zv<=0){ x.zv=0; if(x.di)pada(); else {x.f='konec';x.t=0} } }
    if(x.f==='pada'||x.f==='najdba'){ const z=TOC().zv,c=x.cilj,r=meje(x.t/1.5,0,1),y0=z.y+26; let y,s=r; if(x.f==='pada'){ if(r<1)y=y0+(c.y-y0)*r*r; else {const o=x.t-1.5;y=c.y+Math.abs(Math.sin(o*4.6))*1.5*Math.exp(-o*2.3); if(!x.tla){x.tla=1;H.zvok('klik');Zvoki.lesk?.()} if(o>1.7){x.f='najdba';x.t=0}} } else y=c.y+Math.abs(Math.sin(x.t*2))*.08; const zx=z.x+(c.x-z.x)*s,zz=z.z+(c.z-z.z)*s; x.d.position.set(zx,y,zz);x.d.rotation.y=x.t*3;x.sij.position.set(zx,y+.05,zz); }
    if(x.pob&&x.f==='konec')u.drza={1:[.30,1.86+Math.sin(x.t*6)*.04,.08]}; u.giblji('pes',gre?1.6:0,dt,gre); }
  P.v=0; if((x.pl=(x.pl||0)-dt)<0){x.pl=.12;plosca()} }
const A=new T.Vector3(),B=new T.Vector3();
function kamera(kam){ const po=innerWidth<innerHeight,K=H.K,dy=K.y-x.y0,f=po?60:46; if(kam.fov!==f){kam.fov=f;kam.updateProjectionMatrix()} const j=x.jaz.position;
  if(x.f==='voz'){ const c=x.c.position,b=x.h,q=gl(meje((x.t-3)/7,0,1)),C=Svet.otokC,bo=b+Math.atan2(Math.sin(Math.atan2(C.x-c.x,C.z-c.z)-b),Math.cos(Math.atan2(C.x-c.x,C.z-c.z)-b))*q*.8,w=bo+Math.PI+mix(.95,.22,q)+dy,r=mix(po?6.6:6,po?9.6:8,q)*K.r,n=mix(1,7,q); /* najprej potnik, nato se odpre pogled na otok */ B.set(c.x+Math.sin(bo)*n,mix(1.2,po?1.6:2.6,q),c.z+Math.cos(bo)*n); A.set(c.x+Math.sin(w)*r,mix(2,4.3,q)+meje(K.p-.12,-.1,.5)*r,c.z+Math.cos(w)*r) }
  else if(x.f==='stop'){ /* spredaj z višine: za hrbtom ostajata jezero in pletna */ const h=x.jaz.rotation.y+.30+dy,r=(po?5.4:4.8)*K.r; A.set(j.x+Math.sin(h)*r,j.y+2.5,j.z+Math.cos(h)*r);B.set(j.x,j.y+(po?.6:.9),j.z) }
  else { const k=x.k,z=TOC().zv,gor=x.f==='cerkev'?1:x.f==='pada'?1-gl(meje((x.t-.5)/1.1,0,1)):0,u=x.kg=x.kg===undefined?1:x.kg+(gor-x.kg)*.2,h=k.h+Math.PI-.34+dy+Math.sin(x.t*.2)*.04,r=mix(po?4.6:4,po?8.5:7.5,u)*K.r,y=Svet.otokT(k.x,k.z); A.set(k.x+Math.sin(h)*r,y+mix(1.6,1.1,u),k.z+Math.cos(h)*r); B.set(mix(k.x+Math.sin(k.h)*.7,z.x,u*.6),y+mix(po?.75:1,po?7:6,u),mix(k.z+Math.cos(k.h)*.7,z.z,u*.6)) }
  A.y=Math.max(A.y,x.f==='voz'?.6:Svet.otokT(A.x,A.z)+.5); kam.position.copy(A);kam.lookAt(B); }
/* ---------- konec ---------- */
function konec(tiho){ if(!x)return; const o=x,S=H.S(),P=H.P; x=null; [Svetloba.dez,Svetloba.obl]=o.vr; el('film').className='luc'; document.body.classList.remove('dejt','prizor'); el('dej').hidden=true; el('dej').innerHTML=''; o.g.removeFromParent(); o.g.traverse(q=>{if(q.isMesh&&!q.userData.telo&&!q.userData.skupen&&q.geometry!==geo&&q.geometry!==H.sv().sled[0])q.geometry.dispose()}); Object.assign(P,{x:o.nazaj.x,z:o.nazaj.z,h:o.nazaj.h,v:0,nk:0,nag:0,y:Svet.tla(o.nazaj.x,o.nazaj.z)}); H.K.y=P.h;H.K.p=.2;H.vrni();H.osvezi(); if(tiho)return;
  S.otok=(S.otok||0)+1; const d=danes(),p=!d.otok;d.otok=1; H.xp(S.otok===1?80:p?30:5); H.shrani(); if(o.pob)Diamanti.najdi({k:KL}); }
return {povezi(h){H=h;el('dej').addEventListener('click',e=>{const b=e.target.closest('[data-ot]');if(b)dejanje(b.dataset.ot)})},zacni,posodobi,kamera,konec,nov,get aktivno(){return !!x},get nazaj(){return x?x.nazaj:null},get ura(){return x?16.4:undefined},get x(){return x}}; })();
