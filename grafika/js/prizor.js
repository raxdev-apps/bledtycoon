/* BLED TYCOON – prizori zgodbe: osebe stojijo na pravem kraju, kamera menja kadre, igralec odloča.
   Besedila in odločitve so v js/zgodba.js. Vrstica zgodbe je ['oseba','besedilo'], odločitev {iz:ključ} ali funkcija S => vrstice. */
const Prizor=(()=>{ const T=THREE, el=i=>document.getElementById(i), gl=u=>u*u*(3-2*u), kot=a=>Math.atan2(Math.sin(a),Math.cos(a)); let H=null,x=null;
const S=()=>H.S(), izb=k=>S().izb?.[k];
/* kraj: točka igralca in smer, v katero gleda (tam stojijo drugi) */
const ob=(t,off,d=0)=>{const o=Svet.obObali(t,off),C=Svet.otokC,h=Math.atan2(C.x-o.x,C.z-o.z)+d;return {x:o.x-Math.sin(h)*.6,z:o.z-Math.cos(h)*.6,h}};
const KRAJI={
  stojnica:()=>{const l=POSLI[0],h=l.rot+Math.PI,s=Math.sin(l.rot),c=Math.cos(l.rot),a=3.3,b=5.1;return {x:l.px+s*b+c*a,z:l.pz+c*b-s*a,h:h+.42}},
  promenada:()=>({...ob([46.36625,14.10690],3.6),str:-1}), mlino:()=>ob([46.36025,14.09835],3.0), obala:()=>ob([46.36045,14.09560],3.0), zaka:()=>ob([46.36250,14.08260],3.4) };
/* ---------- osebe ---------- */
const obleka={gros:{majica:'#20262e',hlace:'#1b2027',koza:'#ecc3a4',lasje:'#3a3d42',glava:'brez',rokav:'#20262e',kolo:'#2a5f96'}};
function oseba(id){ if(id!=='gros')return Ljudje.postava(id); const l=Lik(H.mat(),{videz:obleka.gros,oprema:{},vozila:{},voz:'pes',natakar:2}),z=new Svet.Zlog(),za=Lik.zaob,M=(a,b,c,r=0,q=0)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(q,0,r)).setPosition(a,b,c);
  for(const s of[-1,1])z.dodaj(za(.06,.21,.03,.008),0xf6f6f2,M(s*.024,.405,.130,s*.2,-.14)).dodaj(za(.045,.29,.03,.008),0x39424e,M(s*.072,.365,.130,s*.22,-.09)); z.dodaj(za(.038,.24,.02,.007),0x9c2230,M(0,.375,.146,0,-.10)).dodaj(za(.046,.036,.026,.009),0x9c2230,M(0,.497,.130)).dodaj(za(.05,.022,.012,.004),0xf6f6f2,M(.105,.33,.134)); const m=new T.Mesh(z.geo(),H.mat());m.castShadow=true;m.layers.set(1);l.userData.glava.parent.add(m); return l; }
/* ---------- začetek ---------- */
const vse=v=>[...new Set(v.flatMap(q=>typeof q==='function'?q(S()).map(w=>w[0]):q.iz?[]:[q[0]]))];
function zacni(o,v){ if(x||!H.pripravljen())return false; x={o,v,f:'tema',t:0,kr:0,ka:null}; document.body.classList.add('film'); el('film').className='tema'; return true; }
function postavi(){ if(!x||x.f!=='tema')return; const P=H.P,o=x.o,k=KRAJI[o.kraj](); x.f='igra';x.t=0; x.nazaj={x:P.x,z:P.z,h:P.h,p:H.K.p}; const L=o.l||vse(x.v); x.g=new T.Group(); x.L={}; P.v=0;P.x=k.x;P.z=k.z;P.h=k.h;P.y=Svet.tla(k.x,k.z);P.nk=0;P.nag=0;
  const da=(id,l,X,Z,h)=>{l.position.set(X,Svet.tla(X,Z)+.02,Z);l.rotation.y=h;l.userData.h0=h;l.userData.giblji('pes',0,.02,false);x.g.add(l);x.L[id]=l;l.userData.f=Math.random()*6;l.userData.vis=id==='toncka'?.93:id==='gros'?1.05:1;l.scale.setScalar(l.userData.vis)};
  da('jaz',Lik(H.mat(),{videz:{...S().videz},oprema:{},vozila:{},natakar:2}),k.x,k.z,k.h);
  const n=L.length; L.forEach((id,i)=>{const a=k.h+(n===1?.10:(i-(n-1)/2)*-.62),r=n===1?1.75:2.05,X=k.x+Math.sin(a)*r,Z=k.z+Math.cos(a)*r;da(id,oseba(id),X,Z,Math.atan2(k.x-X,k.z-Z))});
  H.scena.add(x.g); Ljudje.skrij(L); x.k=k; x.kdo=L[0]; x.kad='sir'; x.kt=0; el('film').className=o.nas?'nas':'luc'; el('film').innerHTML=o.nas?`<div><small>${o.nad}</small><h1>${o.nas}</h1></div>`:''; if(o.nas)H.zvok('nivo'); }
/* ---------- potek ---------- */
function govori(id){ if(!x)return; x.kr++; x.kdo=id; x.kad=x.kr===1?'dva':x.kr%3===0?'dva':'lic'; x.kt=0; x.bes=.25+Math.random()*.2; if(el('film').className==='nas')el('film').className='luc'; }
function odloci(){ x.kad='jaz';x.kt=0; }
function konec(){ if(!x)return; const o=x; x=null; document.body.classList.remove('film'); el('film').className='luc'; el('film').innerHTML=''; Ljudje.skrij(null); if(o.g){ o.g.removeFromParent(); o.g.traverse(q=>{if(q.isMesh)q.geometry.dispose()}); Object.assign(H.P,{x:o.nazaj.x,z:o.nazaj.z,h:o.nazaj.h,v:0,nk:0,nag:0}); H.P.y=Svet.tla(H.P.x,H.P.z);H.K.y=H.P.h;H.K.p=o.nazaj.p; H.vrni(); } }
function posodobi(dt){ if(!x)return; dt=Math.min(dt,.1); x.t+=dt; if(x.f==='tema'){ if(x.t>.26)postavi(); return } if(x.f==='igra'&&!x.pog&&x.t>(x.o.nas?2.3:.7))spusti(); x.kt+=dt;
  const gov=x.L[x.kad==='jaz'?'jaz':x.kdo],jaz=x.L.jaz; for(const id in x.L){ const l=x.L[id],u=l.userData,g=l===gov,t=x.t+u.f,c=l===jaz?(x.L[x.kdo]||null):l===gov||x.kad==='jaz'?jaz:gov; let h=c?Math.atan2(c.position.x-l.position.x,c.position.z-l.position.z):u.h0; h=u.h0+Math.max(-.6,Math.min(.6,kot(h-u.h0))); l.rotation.y+=kot(h-l.rotation.y)*Math.min(1,dt*4);
    /* kdor govori, pomaga z rokama; umiri se, ko je besedilo izpisano */ const cilj=g&&x.kad!=='jaz'&&x.govori?.()?1:0; u.ro=(u.ro||0)+(cilj-(u.ro||0))*Math.min(1,dt*3.5); const r=u.ro; if(r>.02){const w=Math.sin(t*2.7),q=Math.sin(t*1.9+1); const R=(s,k)=>[s*(.215+.03*k*r),.88+(.20+.05*k)*r,.05+(.26+.05*w)*r]; u.drza={1:R(1,w),[-1]:R(-1,q*.6)}}else u.drza=null; u.nagib=g?Math.sin(t*1.6)*.05*r:0; u.giblji('pes',0,dt,false,g?Math.sin(t*1.15)*.12*r:0); } }
/* karta s poglavjem se umakne pogovoru */
function spusti(){ if(!x||x.pog)return; if(x.f==='tema')postavi(); x.pog=1; H.zacniPogovor(); }
/* ---------- kamera ---------- */
const gh0=Math.atan2, A=new T.Vector3(),B=new T.Vector3();
function kamera(kam){ const po=innerWidth<innerHeight,f=po?44:34; if(kam.fov!==f){kam.fov=f;kam.updateProjectionMatrix()} if(x.f==='tema')return; const j=x.L.jaz,g=x.L[x.kdo]||j,k=x.k,s=Math.sin(k.h),c=Math.cos(k.h),u=gl(Math.min(1,x.kt/7)),da=x.kad; const gx=g.position.x,gz=g.position.z,vg=1.5*g.userData.vis,jx=j.position.x,jz=j.position.z;
  /* m = sredina, d = razdalja, a = kot okoli sredine od smeri nazaj proti igralcu; spodnji del zaslona pripada besedilu, zato kamera gleda nižje */
  const sd=Object.keys(x.L).length>2?(kot(gh0(gx-jx,gz-jz)-k.h)<0?1:-1):1; let mx,mz,my,d,a,h; const gh=Math.atan2(gx-jx,gz-jz);
  if(da==='sir'){mx=(jx+gx)/2;mz=(jz+gz)/2;my=1.25;d=(po?7.6:6.4)-u*2.2;a=k.h+Math.PI+(k.str||1)*(-.62+u*.22);h=1.05-u*.4}
  else if(da==='dva'){mx=jx+(gx-jx)*.62;mz=jz+(gz-jz)*.62;my=1.33;d=(po?3.7:3.3)-u*.35;a=gh+Math.PI+sd*(-.52+u*.10);h=.24}
  else if(da==='jaz'){mx=jx;mz=jz;my=1.47;d=(po?2.1:1.75)-u*.2;a=gh-.38+u*.08;h=.06}
  else {mx=gx;mz=gz;my=vg;d=(po?2.05:1.75)-u*.2;a=gh+Math.PI+sd*((x.kr%2?.42:.34)-u*.07);h=.05}
  const y0=Svet.tla(mx,mz),dy=po?-d*(da==='sir'||da==='dva'?.17:.135):-d*.07; A.set(mx+Math.sin(a)*d,y0+my+h+dy*.5,mz+Math.cos(a)*d); A.y=Math.max(A.y,Svet.tla(A.x,A.z)+.45); const bok=innerHeight<=480?d*.2:0; B.set(mx+Math.cos(a)*bok,y0+my+dy,mz-Math.sin(a)*bok); kam.position.copy(A); kam.lookAt(B); }
return {povezi(h){H=h},zacni,postavi,spusti,govori,odloci,konec,posodobi,kamera,izb,KRAJI,get aktiven(){return !!x},get kaze(){return !!x&&x.f!=='tema'},get caka(){return !!x&&!x.pog},get nazaj(){return x?.nazaj||null},get ura(){return x&&x.f!=='tema'?x.o.ura:undefined},set govor(f){if(x)x.govori=f},get x(){return x}}; })();
