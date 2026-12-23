/* BLED TYCOON – preizkus telefona: igra se sama pelje po petih odsekih, izmeri sličice in pripravi poročilo. Podatki nikamor ne gredo sami. */
const Preizkus=(()=>{ const VER='3.2.1', $=i=>document.getElementById(i), zac=performance.now(); let nalozeno=0;
const ODS=[ // od, do = [širina, dolžina]; ura in vreme
  {ime:'Promenada, dan',od:[46.3677,14.10735],do:[46.3676,14.0920],ura:11,v:'jasno'},
  {ime:'Mesto in promet',od:[46.37103,14.10666],do:[46.36961,14.1170],ura:15,v:'jasno'},
  {ime:'Zaka, dež',od:[46.3669,14.0848],do:[46.36184,14.08156],ura:13,v:'dež'},
  {ime:'Mlino, sončni zahod',od:[46.35995,14.0989],do:[46.3648,14.1074],ura:19.2,v:'jasno'},
  {ime:'Promenada, noč',od:[46.3652,14.1068],do:[46.3693,14.1027],ura:22.5,v:'jasno'},
  {ime:'Jutro z meglico',od:[46.35995,14.0989],do:[46.3648,14.1074],ura:5.8,v:'jasno'},
  {ime:'Mesto, ponovno (ogretost)',od:[46.37103,14.10666],do:[46.36961,14.1170],ura:15,v:'jasno'}];
const OGR=1.5,TRAJ=12,OG2=1,TR2=5,SKUPAJ=ODS.length*(OGR+TRAJ)+3*(OG2+TR2);
const VPR=[['trava','Trava med vožnjo',['V redu','Me moti']],['promet','Promet na cestah',['Premalo','Ravno prav','Preveč']],['zvok','Glasnost zvokov',['Pretiho','Ravno prav','Preglasno']],['obcutek','Vožnja na splošno',['Gladko','Včasih zatakne','Zelo zatika']]];
let H=null,tece=false,faza=0,t=0,vz=[],js=[],rez=[],konec=null,odg={},cel=0,zadnje='',baterija=null,zaklep=null,cilj=null,zadPas=0,zadMs=0,povod='';
const napake=[]; addEventListener('error',e=>{if(napake.length<5)napake.push(String(e.message||e.type).slice(0,140))}); addEventListener('unhandledrejection',e=>{if(napake.length<5)napake.push('obljuba: '+String(e.reason&&e.reason.message||e.reason).slice(0,140))});
document.addEventListener('visibilitychange',()=>{zadMs=0;if(document.hidden&&tece)koncaj('prekinjen, ker je šla igra v ozadje')});
/* sprotno merjenje med običajnim igranjem v tej seji */
let preh=0; const seja={s:0,n:0,z50:0,z100:0,raven:[],zad:[]};
const st=(v,j)=>{ const a=[...v].sort((x,y)=>x-y),n=a.length,V=a.reduce((x,y)=>x+y,0),q=p=>a[Math.min(n-1,p*n|0)]||0,naj=a.slice(-Math.max(1,Math.ceil(n*.01))); const b=[...j].sort((x,y)=>x-y);
  return {n,fps:n?1000*n/V:0,sp:n?1000*naj.length/naj.reduce((x,y)=>x+y,0):0,sred:q(.5),p95:q(.95),max:a[n-1]||0,z50:a.filter(x=>x>50).length,z100:a.filter(x=>x>100).length,js:b[b.length*.5|0]||0,js95:b[Math.min(b.length-1,b.length*.95|0)]||0}; };
function postavi(q){ const a=Svet.xz(q.od),v=Svet.vozlisce(a.x,a.z),c=Svet.xz(q.do),g=Svet.vozlisce(c.x,c.z),P=BT.P,K=BT.K; cilj={id:'preizkus',ime:'Preizkus',x:g.x,z:g.z,g}; P.x=v.x;P.z=v.z;P.v=0;P.nk=0;P.y=Svet.tla(v.x,v.z); const n=BT.kam_naprej(cilj); P.h=K.y=Math.atan2(n.x-v.x,n.z-v.z); K.p=.2;K.r=1;K.roka=-9;
  const S=BT.S(); S.uraN='teče';S.ura=q.ura;S.pogled=0; const d=q.v==='dež'?1:0; Svetloba.vreme=q.v;Svetloba.dez=Svetloba.obl=d; Svetloba.cakaj=600; }
function vozi(){ const S=BT.S(),P=BT.P,V=BT.V; S.en=S.sit=S.bat=100; const n=BT.kam_naprej(cilj); let d=Math.atan2(n.x-P.x,n.z-P.z)-P.h; d=Math.atan2(Math.sin(d),Math.cos(d)); V.x=Math.abs(d)<.1?0:-Math.max(-1,Math.min(1,d*1.7)); V.y=Math.hypot(cilj.x-P.x,cilj.z-P.z)<16||(Math.abs(d)>.7&&P.v>4)?-1:1; }
async function zacni(){ if(tece||!H)return; povod=H.raven(); rez=[];odg={};cel=0;konec=null; if(!H.priprava())return; tece=true; faza=-1; $('pzt').hidden=false; naslednja();
  try{zaklep=await navigator.wakeLock.request('screen');if(!tece){zaklep.release();zaklep=null}}catch{} try{const b=await navigator.getBattery();baterija=Math.round(b.level*100)+' %'+(b.charging?', se polni':'')}catch{} }
function naslednja(){ faza++; t=0;vz=[];js=[];preh=0; if(faza<ODS.length)postavi(ODS[faza]); else if(faza<ODS.length+3){ if(faza===ODS.length)postavi(ODS[0]); H.grafika(faza-ODS.length); } else return koncaj(''); zadnje=faza<ODS.length?ODS[faza].ime:'Kakovost grafike '+(faza-ODS.length+1)+' od 3'; $('pzi').textContent=zadnje; }
/* kliče ga zanka igre po vsaki sličici: ms = razmik od prejšnje, j = čas računanja */
function slicica(ms,j){ const razmik=zadMs?ms-zadMs:0; zadMs=ms; if(!razmik)return;
  if(!tece){ if(H&&H.igra()&&!H.okno()&&razmik<3000){ seja.s+=razmik/1000;seja.n++; if(razmik>50)seja.z50++; if(razmik>100){seja.z100++;const P=BT.P,o=naslovKraja(P);seja.zad.push(`${Math.round(razmik)} ms, ${o}, ${Math.round(seja.s)}. s`);if(seja.zad.length>8)seja.zad.shift()} const r=H.raven();if(seja.raven[seja.raven.length-1]!==r)seja.raven.push(r); } return; }
  const s=razmik/1000,o=faza<ODS.length?OGR:OG2,d=faza<ODS.length?TRAJ:TR2; t+=s;cel+=s; if(t-s>o){vz.push(razmik);js.push(j)}else preh=Math.max(preh,razmik)
  if(ms-zadPas>200){zadPas=ms;$('pzb').style.width=Math.min(100,cel/SKUPAJ*100)+'%';$('pzs').textContent='Še približno '+Math.max(1,Math.round(SKUPAJ-cel))+' s'}
  if(t>=o+d){ const r=BT.R.info; rez.push({preh:Math.round(preh),ime:zadnje,raven:H.raven(),...st(vz,js),loc:Math.round((H.raven()===0&&Svetloba.uS?.value||1)*100),tri:r.render.triangles,kl:r.render.calls,tex:r.memory.textures,geo:r.memory.geometries}); naslednja(); if(!tece)return; } }
function naslovKraja(P){ try{const q=Svet.naCesti(P.x,P.z,12,0,0,false);return q&&q.q.c.ime||'pot'}catch{return 'pot'} }
function koncaj(zakaj){ if(!tece)return; tece=false; konec=zakaj; BT.V.x=BT.V.y=0; zaklep?.release?.().catch?.(()=>{}); zaklep=null; zadMs=0; $('pzt').hidden=true; H.povrni(); if(zakaj==='preklic')return; pokazi(); }
const R1=x=>Math.round(x*10)/10;
function ocena(){ const v=rez.filter((r,i)=>i<ODS.length); if(!v.length)return null; const f=v.reduce((a,r)=>a+r.fps,0)/v.length,n=v.reduce((a,r)=>a+r.n,0),z=v.reduce((a,r)=>a+r.z100,0),z5=v.reduce((a,r)=>a+r.z50,0)/n,sl=v.reduce((a,b)=>b.fps<a.fps?b:a);
  const k=f>=45&&z<=3&&z5<.01?0:f>=28&&z<=12&&z5<.06?1:2; return {f,z,sl,k,ime:['Teče gladko','Občasno zatakne','Zatika'][k]}; }
function naprava(){ const o=[]; let g='neznana'; try{const c=BT.R.getContext(),x=c.getExtension('WEBGL_debug_renderer_info');g=c.getParameter(x?x.UNMASKED_RENDERER_WEBGL:c.RENDERER)}catch{} const v=new T_(); return [`Brskalnik: ${navigator.userAgent}`,`Grafični čip: ${g}`,`Zaslon: ${innerWidth}x${innerHeight}, gostota ${R1(devicePixelRatio||1)}, slika igre ${v.x}x${v.y}`,`Jedra: ${navigator.hardwareConcurrency||'?'}, pomnilnik: ${navigator.deviceMemory?navigator.deviceMemory+' GB ali več':'?'}, baterija: ${baterija||'?'}`,`Pomnilnik strani: ${performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+' MB':'?'}, nalaganje igre: ${R1(nalozeno/1000)} s`]; }
function T_(){ const c=$('c'); this.x=c.width;this.y=c.height; }
function porocilo(){ const o=ocena(),d=new Date(); return ['BLED TYCOON, PREIZKUS '+VER,d.toLocaleString('sl-SI')+(konec?', '+konec:''),o?`Ocena: ${o.ime}, povprečje ${R1(o.f)} sličic/s, najslabši odsek: ${o.sl.ime}`:'Ocena: ni dovolj podatkov',`Kakovost pred preizkusom: ${povod+1}, nastavitev: ${Materiali.kak}`,'',...naprava(),'','Odsek | kakovost | sličic/s | najslabši 1 % | sredina ms | 95 % ms | najdaljša ms | nad 50 ms | nad 100 ms | računanje ms (95 %) | trikotniki | klici | teksture | ločljivost % | zastoj ob menjavi ms',
  ...rez.map(r=>[r.ime,r.raven+1,R1(r.fps),R1(r.sp),R1(r.sred),R1(r.p95),Math.round(r.max),r.z50+' od '+r.n,r.z100,`${R1(r.js)} (${R1(r.js95)})`,r.tri,r.kl,r.tex,r.loc,r.preh].join(' | ')),'',
  `Igranje v tej seji: ${Math.round(seja.s)} s, ${R1(seja.s?seja.n/seja.s:0)} sličic/s, nad 50 ms: ${seja.z50}, nad 100 ms: ${seja.z100}, kakovost: ${seja.raven.map(x=>x+1).join('>')||'-'}`,...seja.zad.map(x=>'  zastoj '+x),
  'Odgovori: '+VPR.map(([k,n])=>`${n}: ${odg[k]||'brez odgovora'}`).join('; '),'Napake: '+(napake.join(' / ')||'brez')].join('\n'); }
function pokazi(){ const o=ocena(); H.okence(`<div class="vel" style="--b:${o?['#0f5a55','#ffc93c','#cf3d26'][o.k]:'#ffc93c'};--c:${o&&o.k!==1?'#fff':'#12302f'}">${ikona(o&&!o.k?'kljukica':'strela')}</div><h2>${o?o.ime:'Preizkus ni končan'}</h2><p>${o?`Povprečno ${Math.round(o.f)} sličic na sekundo. Najtežji odsek: ${o.sl.ime} (${Math.round(o.sl.fps)}).`:'Med preizkusom pusti igro odprto in poskusi znova.'}</p>
<div class="pzv">${VPR.map(([k,n,v])=>`<b>${n}</b><div>${v.map(x=>`<button data-pk="${k}" data-pv="${x}" aria-pressed="${odg[k]===x}">${x}</button>`).join('')}</div>`).join('')}</div>
<button class="g" data-pz="kop">Kopiraj poročilo</button><textarea id="pzp" readonly aria-label="Poročilo preizkusa"></textarea><button data-ok="1">Zapri</button>`); $('pzp').value=porocilo(); }
function klik(b){ const d=b.dataset; if(d.pk){odg[d.pk]=d.pv;for(const q of b.parentNode.children)q.setAttribute('aria-pressed',q===b);$('pzp').value=porocilo();return true}
  if(d.pz==='kop'){ const p=$('pzp'),rocno=()=>{p.focus();p.select();let ok=false;try{ok=document.execCommand('copy')}catch{}b.textContent=ok?'Kopirano, prilepi v pogovor':'Izbrano, zdaj izberi Kopiraj'}; if(navigator.clipboard?.writeText)navigator.clipboard.writeText(p.value).then(()=>b.textContent='Kopirano, prilepi v pogovor',rocno);else rocno(); return true} return false; }
return {VER,zacni,slicica,klik,pokazi,porocilo,povezi(h){H=h;$('pzx').onclick=()=>koncaj('preklic')},vozi,nared(){nalozeno=performance.now()-zac},get tece(){return tece},get rez(){return rez},SKUPAJ}; })();
