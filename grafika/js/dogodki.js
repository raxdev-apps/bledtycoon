/* BLED TYCOON – tedenski cilj (za vse igralce isti, menja se v ponedeljek), zbirke in naključni dogodki ob poti.
   Vsa besedila dogodkov in najdb so v tej datoteki. Napredek je v S.tdn (teden) in S.zb (zbirke). */
const Dogodki=(()=>{ const T=THREE; let H=null; const S=()=>H.S(), zb=()=>S().zb??={}, m10=n=>Math.round(n);
/* ---------- tedenski cilj ---------- */
const izmen=s=>Object.values(s.sluz||{}).reduce((a,q)=>a+(q?.n||0),0);
const TEDNI=[
 ['paket','Teden polnih nahrbtnikov','Opravi 30 dostav',30,s=>s.dostav],
 ['pladenj','Teden pridnih rok','Opravi 12 izmen v službah',12,izmen],
 ['kolo','Teden vročih gum','Prevozi 35 km',35,s=>s.stat.voz/1000,1],
 ['darilo','Teden lovcev na darila','Najdi 36 daril',36,s=>s.stat.daril||0],
 ['srceI','Teden dobrih duš','Pomagaj pri 12 dogodkih ob poti',12,s=>s.zb?.dog||0],
 ['strela','Teden posebnežev','Opravi 10 posebnih nalog',10,s=>s.stat.poseb||0],
 ['gora','Teden trdih meč','Premagaj 800 m vzpona',800,s=>s.stat.vzpon||0],
 ['zastava','Teden vrtoglavice','Prevozi 5 krogov okoli jezera',5,s=>s.krogi||0]];
const STOP=[1/3,2/3,1], MNO=[5,8,16];
function teden(){ const d=Diamanti.teden(),i=((d.n%TEDNI.length)+TEDNI.length)%TEDNI.length,q=TEDNI[i],s=S(); if(s.tdn?.k!==d.k)s.tdn={k:d.k,z:q[4](s)||0,st:0,zl:s.tdn?.zl||0}; const v=Math.max(0,Math.min(q[3],q[4](s)-s.tdn.z)); return {q,t:s.tdn,v,del:v/q[3]}; }
const doPon=()=>{const [y,m,d]=Skupno.kljuc().split('-').map(Number),n=(new Date(y,m-1,d,12).getDay()+6)%7;return 7-n};
function preveriT(){ const {q,t,del}=teden(); while(t.st<3&&del>=STOP[t.st]-1e-9){ const i=t.st++,v=m10(H.osnova()*MNO[i]); H.daj(v);H.xp([80,140,300][i]);H.zvok('cilj'); if(i<2)H.obv(`Tedenski cilj, ${i+1}. stopnja: +${H.eur(v)}`,'plus'); else { t.zl=(t.zl||0)+1; H.cakaj(()=>{H.mali({ik:q[0],b:'#e0a21c',nas:'Tedenski cilj je tvoj!',be:`${q[1]} je za tabo. Nagrada: <b>${H.eur(v)}</b><br>Nov cilj pride v ponedeljek, do takrat lahko hodiš naokoli malo bolj pokončno.`,gumb:'Zasluženo'});Nagrada.konfeti()}); } H.shrani(); } }
function meniT(){ const {q,t,v}=teden(),d=doPon(),n=q[5]?v.toFixed(1).replace('.',','):Math.floor(v); return `<h3>Tedenski cilj</h3><div class="tdn"><i>${H.ikona(q[0])}</i><b>${q[1]}</b><p><span>${q[2]}.</span> <span>${t.st>2?'Opravljeno, bravo!':d===1?'Zadnji dan!':`Še ${d} dni.`}</span></p><div class="tdc"><b style="width:${v/q[3]*100}%"></b>${STOP.map((s,i)=>`<em class="${t.st>i?'da':''}" style="left:${s*100}%">${H.ikona(t.st>i?'kljukica':i<2?'darilo':'krona')}</em>`).join('')}</div><small><span>${n} od ${q[3]}</span>${t.st<3?`<span>Naslednja nagrada: ${H.eur(m10(H.osnova()*MNO[t.st]))}</span>`:''}</small></div>`; }
/* ---------- zbirke ---------- */
const NAJDBE=[
 ['zvezda','Zlat gumb','Z narodne noše. Noša ga pogreša že trideset let.'],
 ['pismo','Karta za pletno iz 1974','Velja samo tja. Nazaj je nekdo očitno plaval.'],
 ['val','Labodje pero','Labod trdi, da ti ga je podaril.'],
 ['zvon','Zvonček s kolesa','Še vedno zveni malo užaljeno.'],
 ['torta','Vilica iz slaščičarne','Na njej je še spomin na kremno rezino.'],
 ['kljucavnica','Ključ neznanih vrat','Nihče na Bledu ne ve, kaj odpira. Vsi pa imajo teorijo.'],
 ['noga','Leva japonka','Desna je verjetno še na gradu.'],
 ['srceI','Kamen v obliki srca','Narava ali kič? Oboje.'],
 ['sonce','Sončna očala','Nekdo je šel domov s pol zaprtimi očmi.'],
 ['kamera','Stara fotografija','Dedek na kolesu. V ozadju otok, še čisto mlad.'],
 ['kazino','Žeton iz casina','Hiša vedno zmaga. Razen ko ji pade žeton.'],
 ['radio','Antena starega radia','Lovi eno samo postajo. In še ta igra valčke.']];
const JEDI=()=>LOKALI.flatMap(l=>l.meni.map(m=>[m.ime.includes('Kava')?'kava':m.ime.includes('rezina')?'torta':m.ime==='Limonada'?'kozarec':m.ime.includes('Burger')?'burger':'pladenj',m.ime,`Dobiš jo tukaj: ${l.ime}.`,l]));
const POKALI=[
 ['krona','Zlati krog','Zlato na krogu okoli jezera.',s=>s.medalja>2],
 ['cilj','Zlati izziv','Zlato v izzivu dneva.',s=>s.izz?.m>2],
 ['zastava','Zmagovalec dirke','Zmagaj v dirki s sosedi.',s=>s.dir?.zm>0],
 ['gora','Zlate sanke','Zlato na sankališču na Straži.',s=>s.sani?.m>2],
 ['pladenj','Deklica za vse','Opravi vsaj eno izmeno v vsaki od petih služb.',s=>Sluzbe.VSE.every(v=>s.sluz?.[v]?.n>0)],
 ['srceI','Prijatelj za vedno','Pet src pri enem od domačinov.',s=>Object.values(s.lj||{}).some(q=>q?.s>4)],
 ['koledar','Zlati teden','Do konca izpolni tedenski cilj.',s=>s.tdn?.zl>0],
 ['val','Mokri kolesar','Zapelji v jezero. Ja, res. Ta pokal je mokra skrivnost kluba.',s=>s.stat.cof>0]];
const ZB={n:['Najdeno ob poti',()=>NAJDBE],o:['Okusi Bleda',JEDI],p:['Pokali',()=>POKALI]};
const ima=k=>zb()[k]??=[], bonus=()=>Object.keys(S().zb?.pol||{}).length;
function dodaj(k,i){ const L=ima(k); if(L.includes(i))return false; L.push(i); const [n,f]=ZB[k],N=f(); if(L.length>=N.length)poln(k,n); H.shrani(); return true; }
function poln(k,n){ const p=zb().pol??={}; if(p[k])return; p[k]=1; const v=m10(H.osnova()*14); H.daj(v);H.xp(220); H.cakaj(()=>{H.zvok('cilj');H.mali({ik:'krona',b:'#e0a21c',nas:'Zbirka je polna!',be:`<b>${n}</b>. Nagrada: ${H.eur(v)}, od zdaj pa še 5 % višje napitnine. Za vedno.`,gumb:'Na polico z njo'});Nagrada.konfeti()}); }
const jed=ime=>{const L=JEDI(),i=L.findIndex(q=>q[1]===ime);if(i>=0&&dodaj('o',i))H.obv(`Okusi Bleda: ${ima('o').length} od ${L.length}`,'plus')};
function preveriZ(){ POKALI.forEach((q,i)=>{if(!ima('p').includes(i)&&q[3](S())&&dodaj('p',i))H.obv(`Nov pokal: ${q[1]}`,'plus')}); if(S().kartice?.length>=RAZGLEDNICE.length)poln('r','Razglednice'); }
function meniZ(){ const b=bonus(); return `<h3>Najdeno ob poti</h3><p class="o"><span>Vsaka polna zbirka prinese nagrado in za vedno 5 % višje napitnine.</span> ${b?`<span>Zdaj imaš +${b*5} %.</span> `:''}<span>Drobne najdbe dobiš pri dogodkih ob poti.</span></p>`+Object.entries(ZB).map(([k,[n,f]],j)=>{const N=f(),L=ima(k);return (j?`<h3>${n}</h3>`:'')+`<p class="o">${L.length} od ${N.length}</p><div class="kart">${N.map((q,i)=>`<button class="${L.includes(i)?'':'ne'}" data-zb="${k}${i}">${H.ikona(L.includes(i)||k!=='n'?q[0]:'pomoc')}${L.includes(i)||k!=='n'?q[1]:'Neznano'}</button>`).join('')}</div>`}).join(''); }
function klikZ(b){ const d=b.dataset.zb; if(!d)return false; const k=d[0],i=+d.slice(1),q=ZB[k][1]()[i],i1=ima(k).includes(i); H.mali({ik:i1||k!=='n'?q[0]:'pomoc',b:i1?'#e0a21c':'#b9a98a',nas:i1||k!=='n'?q[1]:'Neznano',be:i1||k!=='n'?q[2]:'Nekje na Bledu leži in čaka, da ga nekdo skoraj povozi. Pomagaj pri dogodkih ob poti.',gumb:'Zapri',f:()=>H.odpri('nal:3')}); return true; }
/* ---------- dogodki ob poti ---------- */
/* v: odgovori [gumb, izid, delež nagrade, srce pri Tončki]; t: igra na čas [navodilo, izid] */
const DOG=[
 {id:'morje',kdo:'gost',ik:'val',n:'Zmeden turist',p:'»Oprostite, kje je tu morje?«',v:[['Dve uri naprej, pri soli levo.','Zapisal si je vsako besedo. Tudi sol.',1],['To je morje. Samo skromno je.','Navdušen je. Domov je že poslal sporočilo: »Morje je zeleno!«',1.3],['Vprašajte laboda, on je domačin.','Labod je pokazal proti slaščičarni. Vsi so zadovoljni.',1.15]]},
 {id:'otok',kdo:'gost',ik:'cerkev',n:'Gospa z urnikom',p:'»Kdaj otok priplava na to stran?«',v:[['Ob torkih, če ne piha.','Prišla bo v torek. S stolčkom.',1.2],['Otok stoji, vozi se pletna.','Malo je razočarana, a hvaležna za resnico.',1],['Zamuja. Kot vlak.','Pokimala je. Vlak pozna.',1.3]]},
 {id:'splet',kdo:'gost',ik:'telefon',n:'Zvezda spleta',p:'»Kateri moj profil je boljši, levi ali desni?«',v:[['Tisti z jezerom v ozadju.','Slika ima že tisoč všečkov. Pol jih je za jezero.',1.3],['Levi. Na desnem so drobtine.','Drobtin ni več. Rezine tudi ne.',1.2],['Hrbet. Grad je na drugi strani.','Tišina. Potem smeh. Napitnina vseeno.',1]]},
 {id:'labod',kdo:'labod',ik:'val',n:'Labod zapira cesto',p:'Stoji sredi poti in te gleda, kot da si zamudil sestanek.',v:[['Prijazno ga prosi','Premislil je. Počasi. Zelo počasi. Potem se je umaknil.',1],['Daj mu prednost','Odkorakal je kot župan. Mimoidoči ploskajo in mečejo drobiž.',1.3],['Pozvoni z zvončkom','Zasikal je nazaj in zmagal. Gledalci so zbrali zate tolažilno nagrado.',1.1]]},
 {id:'jez',kdo:'jez',ik:'taca',n:'Jež na prehodu',p:'Rad bi čez cesto, pa nima odsevnika.',v:[['Ustavi promet','Prečkal je v dveh minutah. Nihče ni potrobil.',1.2],['Posodi mu lučko','Vrnil ti jo je. Zraven je pustil list.',1.2],['Spremljaj ga kot varnostnik','Najbolje varovan jež na Gorenjskem.',1.2]]},
 {id:'denarnica',kdo:'stvar',ik:'torba',n:'Najdena denarnica',p:'Leži na tleh. V njej je izkaznica nekoga, ki se na sliki ne smeji.',v:[['Poišči lastnika','Lastnik te je objel. Zdaj se smeji.',1.5],['Odnesi jo Tončki','Tončka je lastnika našla v desetih minutah. Ona pozna vse.',1.3,1],['Obdrži drobiž','Tončka te je videla. Tončka vidi vse. Eno srce manj.',.4,-1]]},
 {id:'guma',kdo:'gost',ik:'kolo',n:'Prazna guma',p:'Kolesarju je zmanjkalo zraka. Gumi tudi.',t:['Tapni, ko je krpa nad luknjo.','Guma drži. Dobra volja tudi.']},
 {id:'slika',kdo:'gost',ik:'kamera',n:'Slika za domov',p:'»Nas slikate? Ampak da se vidi otok!«',t:['Tapni, ko je otok v kadru.','Vidi se otok, vidita se oba in noben palec ni pred objektivom.']},
 {id:'harmonika',kdo:'gost',ik:'zvok',n:'Harmonikar',p:'Igra tako hitro, da še ribe topotajo. Ploskaj zraven!',t:['Tapni v ritmu.','Skoraj v ritmu. Harmonikar pravi, da imaš talent za kolesarjenje.']},
 {id:'drobiz',kdo:'stvar',ik:'denar',n:'Strgan žep',p:'Nekomu so se raztresli kovanci.',kov:1},
 {id:'najdba',kdo:'stvar',ik:'zvezda',n:'Nekaj se sveti',p:'',naj:1}];
let d=null,cak=70,zad=[],nap=null,mo={},tk=null,cu=0;
const pogoj=()=>S().pogl>=1&&S().dostav>=3, sl=()=>Math.random();
/* prost rob poti v bližini, najraje pred igralcem */
function mesto(P,kdo){ let naj=null,m=1e9; const zas=[...LOKALI,...POSLI,...POSLI.map(l=>({x:l.px,z:l.pz})),...Object.values(Ljudje.mesta||{}),...H.tocke()]; const G=Svet.graf; for(let i=0;i<260;i++){ const q=G[sl()*G.length|0],dx=q.x-P.x,dz=q.z-P.z,r=Math.hypot(dx,dz); if(r<60||r>230||!q.s.some(e=>e[3]<=5)||!Diamanti.dosezen(q))continue; const c=Svet.naCesti(q.x,q.z,8,0,0,false); if(!c||c.q.c.cl>6||kdo==='labod'&&Svet.doObale(q.x,q.z).d>45)continue; for(const s of[1,-1]){ const w=kdo==='labod'||kdo==='jez'?c.q.c.w/2-.5:c.q.c.w/2+.9,x=q.x-c.q.tz*w*s,z=q.z+c.q.tx*w*s; if(Svet.obStavbi(x,z,.8)||zas.some(o=>Math.hypot(o.x-x,o.z-z)<13)||Svet.doObale(x,z).d<1.2||Math.abs(Svet.tla(x,z)-Svet.tla(q.x,q.z))>1.2)continue; if(kdo!=='labod'&&kdo!=='jez'){const o=Svet.naCesti(x,z,8,0,0,false);if(o&&o.rob<.3)continue} const kz=r-(dx*Math.sin(P.h)+dz*Math.cos(P.h))*.6; if(kz<m){m=kz;naj={x,z,g:q,h:Math.atan2(q.x-x,q.z-z)}} break; } } return naj; }
function model(k){ if(mo[k])return mo[k]; let o; if(k==='labod')o=new T.Mesh(H.labod,H.mat()); else { const z=new Svet.Zlog(); if(k==='jez'){ z.dodaj(new T.SphereGeometry(.2,14,10).scale(1,.8,1.3),0x5b4636,new T.Matrix4().makeTranslation(0,.17,0)); for(let i=0;i<150;i++){const a=i*2.4,y=1-i/150*.95,r=Math.sqrt(1-y*y),v=new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r); if(v.z>.62&&v.y<.75)continue; z.dodaj(new T.ConeGeometry(.012,.11,4),i%3?0x8a7156:0x3a2c20,new T.Matrix4().compose(new T.Vector3(v.x*.2,.17+v.y*.165,v.z*.26),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v),new T.Vector3(1,1,1)))} z.dodaj(new T.ConeGeometry(.075,.17,9).rotateX(Math.PI/2),0xc9a67a,new T.Matrix4().makeTranslation(0,.14,.3)).dodaj(new T.SphereGeometry(.022,7,6),0x15110f,new T.Matrix4().makeTranslation(0,.145,.385)); for(const s of[-1,1])z.dodaj(new T.SphereGeometry(.014,6,5),0x15110f,new T.Matrix4().makeTranslation(s*.045,.19,.3)); } else { z.dodaj(new T.OctahedronGeometry(.26),0xffd23f,new T.Matrix4().makeScale(1,1.35,1)).dodaj(new T.TorusGeometry(.44,.03,6,28),0xfff0b0,new T.Matrix4().makeRotationX(Math.PI/2)); } o=new T.Mesh(z.geo(),k==='stvar'?new T.MeshStandardMaterial({vertexColors:true,emissive:0xb87400,emissiveIntensity:.7,roughness:.4}):H.mat()); } o.castShadow=true;o.layers.set(1);o.name='dogodek';o.visible=false;H.scena.add(o); return mo[k]=o; }
function zacni(P,id){ const s=S(),L=DOG.filter(q=>id?q.id===id:!zad.includes(q.id)&&!(q.naj&&ima('n').length>=NAJDBE.length)&&(q.kdo!=='gost'||Telo.M)),q=L[sl()*L.length|0]; if(!q)return; const m=mesto(P,q.kdo); if(!m)return cak=20; zad=[...zad,q.id].slice(-5); d={q,...m,y:Svet.tla(m.x,m.z),do:170,ime:q.n};
  if(q.kdo==='gost'){ const M=new T.Matrix4().makeRotationY(d.h).setPosition(d.x,d.y+.03,d.z); Telo.M.stoji('dogodek',M,0,0,0,0,'maha',Telo.gost(Telo.nak(sl()*1e5|0),{nahrbtnik:0}),{r:140}); } else { const o=model(q.kdo);o.position.set(d.x,d.y,d.z);o.rotation.y=d.h;o.visible=true; }
  nap??=H.napis('',0,0,0,'c',75,()=>!!d&&!d.kon); nap.e.innerHTML=`<b>${q.n} !</b>`; Object.assign(nap,{x:d.x,y:d.y+(q.kdo==='gost'?2.15:q.kdo==='labod'?1.7:1.25),z:d.z}); H.obv('Nekaj se dogaja v bližini: '+q.n); H.zvok('klik'); }
function konec(c=200+sl()*130){ if(d){Telo.M?.brez('dogodek');for(const k in mo)mo[k].visible=false;H.konecPoti(d)} d=null;cak=c; }
function posodobi(dt,t,P,mir){ if(!mir&&!d&&pogoj()&&(cak-=dt)<0)zacni(P); if(!d)return; const r=Math.hypot(P.x-d.x,P.z-d.z); if(r>45&&(d.do-=dt)<0)return konec(90);
  if(d.q.kdo==='stvar'){const o=mo.stvar;if(o?.visible){o.position.y=d.y+.95+Math.sin(t*2.6)*.1;o.rotation.y=t*1.8}}
  if(mir||r>5.5||Math.abs(P.y-d.y)>4)return; if(d.q.kov){ const v=m10(H.osnova()*1.3),L=[]; for(let i=0;i<14;i++){const a=i*2.4,R=1.6+i*.42,x=d.g.x+Math.cos(a)*R,z=d.g.z+Math.sin(a)*R;if(!Svet.obStavbi(x,z,.5)&&Svet.doObale(x,z).d>1)L.push({x,z,y:Svet.tla(x,z)+.85,v:1})} L.forEach(q=>q.v=Math.max(1,Math.round(v/L.length))); Motor.posuj(L,45); H.obv('Kovanci povsod! Poberi jih.');opravi(.35,true);konec(); } else if(d.q.naj){ najdi();opravi(0,true);konec(); } }
function najdi(){ const L=NAJDBE.map((_,i)=>i).filter(i=>!ima('n').includes(i)); if(!L.length)return null; const i=L[sl()*L.length|0],q=NAJDBE[i]; dodaj('n',i); H.obv('Najdba: '+q[1],'plus');H.obv(q[2]);H.zvok('cilj'); return q; }
function opravi(f,tiho){ const s=S(); zb().dog=(zb().dog||0)+1; const v=m10(H.osnova()*f); if(v)H.daj(v); H.xp(18); if(!tiho&&sl()<.4)H.cakaj(najdi); H.shrani(); return v; }
/* ---------- okno dogodka ---------- */
const glava=(q,be)=>{H.mali({ik:q.ik,b:'#2c9a7a',c:'#fff',nas:q.n,be,gumb:''});return document.getElementById('maliv')}, gumbi=(e,h)=>e.insertAdjacentHTML('beforeend',h);
function odpri(){ if(!d)return; const q=d.q,e=glava(q,q.p); d.kon=false; gumbi(e,q.t?`<button class="g" data-dg="tek">Pomagaj</button><button data-dg="ne">Nimam časa</button>`:q.v.map(([g],i)=>`<button data-dg="${i}">${g}</button>`).join('')); }
function izid(q,b,f){ const v=opravi(f); H.zvok('cilj'); const e=glava(q,`${b}<br><b>+${H.eur(v)}</b>`); gumbi(e,'<button class="g" data-ok="1">Naprej</button>'); konec(); }
/* igra na čas: trije zadetki, vsak malo hitrejši; zgrešeni samo zniža nagrado */
function tek(){ const q=d.q,e=glava(q,q.t[0]); gumbi(e,'<div class="tak"><i></i><b></b></div><button class="g" data-dg="tap">Zdaj!</button>'); tk={z:0,x:0,c:.5,s:.3,p:0,t:performance.now()};cilj(); const kor=()=>{ const b=document.querySelector('#maliv .tak b'); if(!tk||!b){tk=null;return} const n=performance.now();tk.p+=(n-tk.t)/1000*(.75+tk.z*.22);tk.t=n;b.style.left=poz()*100+'%';requestAnimationFrame(kor)}; requestAnimationFrame(kor); }
const poz=()=>{const u=tk.p%2;return u<1?u:2-u}, cilj=()=>{tk.s=.27-tk.z*.04;tk.c=.18+sl()*.64;const i=document.querySelector('#maliv .tak i');i.style.left=(tk.c-tk.s/2)*100+'%';i.style.width=tk.s*100+'%'};
function tap(){ if(!tk)return; const e=document.querySelector('#maliv .tak'),ok=Math.abs(poz()-tk.c)<=tk.s/2+.015; e.classList.remove('da','ne');void e.offsetWidth;e.classList.add(ok?'da':'ne'); if(!ok){tk.x++;return H.zvok('klik')} Zvoki.kovanec(tk.z*4); if(++tk.z<3)return cilj(); const f=1.5-Math.min(.6,tk.x*.15),q=d?.q;tk=null; if(q)izid(q,q.t[1],f); }
function klik(b){ const k=b.dataset.dg; if(k===undefined)return false; if(k==='ne'){H.zapri();return true} if(!d){H.zapri();return true} if(k==='tek')tek(); else if(k==='tap')tap(); else { const q=d.q,o=q.v[+k]; if(o[3])Ljudje.srce('toncka',o[3]); izid(q,o[1],o[2]); } return true; }
const meniD=()=>d?'<h3>Ob poti</h3>'+H.vr(d.q.ik,'#2c9a7a',d.q.n,'Nekdo te potrebuje, čisto blizu.','<button data-dogp="1">Vodi me</button>'):'';
return {povezi(h){H=h},posodobi,preveri(){preveriT();preveriZ()},teden,meniT,meniZ,meniD,klikZ,klik,odpri,zacni,konec,jed,dodaj,nap:()=>1+.05*Object.keys(H?.S().zb?.pol||{}).length,blizu:P=>d&&!d.q.kov&&!d.q.naj&&Math.hypot(P.x-d.x,P.z-d.z)<6?d:null,get d(){return d},DOG,NAJDBE,TEDNI,POKALI,ZB,get tk(){return tk&&{...tk,poz:poz()}}}; })();
