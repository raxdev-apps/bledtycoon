/* BLED TYCOON – skupaj: povabilo prijatelju iz seje, zmenek ob jezeru, casino in dirke v živo.
   Povabila so vnaprej določena (samo številke), sporočil ni. Čas dirke meri vsak telefon zase, zato zamuda povezave ne vpliva na zmagovalca. */
const Skupaj=(()=>{ let H=null; const el=i=>document.getElementById(i), esc=s=>Vzivo.esc(s);
/* vrstni red je del dogovora s strežnikom (k): novih dejanj ne vrivaj, samo dodaj na konec */
const AKT=[
 {ime:'Dobiva se ob jezeru',vab:'se želi dobiti s tabo ob jezeru',ik:'cilj',b:'#1f8a80',o:'Oba dobita pot do promenade.'},
 {ime:'Gremo v casino',vab:'te vabi v casino',ik:'kazino',b:'#17181d',o:'Skupaj do vhoda, noter se vidita ob igrah. 18+'},
 {ime:'Kratka dirka s kolesom',vab:'te izziva na kratko dirko s kolesom',ik:'kolo',b:'#cf3d26',voz:'kolo',do:3,o:'Od promenade do veslaškega centra.'},
 {ime:'Dirka okoli jezera s kolesom',vab:'te izziva na dirko s kolesom okoli jezera',ik:'zastava',b:'#2fb7a4',voz:'kolo',do:10,o:'Cel krog, za vztrajne.'},
 {ime:'Dirka z električnim motorjem',vab:'te izziva na dirko z električnim motorjem',ik:'motor',b:'#2a5f96',voz:'emotor',do:10,o:'Cel krog okoli jezera. Motor dobita na posodo.'},
 {ime:'Sankanje na Straži',vab:'te izziva na sankanje s Straže',ik:'gora',b:'#d9822b',pr:'sani',o:'Isti start, kdo je prej v dolini?'},
 {ime:'Drsanje okoli otoka',vab:'te izziva na drsanje okoli otoka',ik:'drsalka',b:'#3f7fc0',pr:'led',je:()=>Zima.varno,o:'Krog okoli otoka po ledu.'},
 {ime:'Smučanje na Straži',vab:'te izziva na smučanje s Straže',ik:'smuci',b:'#3f7fc0',pr:'smuci',je:()=>Zima.zima&&!Zima.varno||Zima.zima,o:'Skozi vrata do doline.'},
 {ime:'S pletno na otok',vab:'te vabi s pletno na otok',ik:'coln',b:'#1f7a86',dj:'pletna',je:()=>!Zima.varno,o:'Pozvonita v cerkvi in si nekaj zaželita.'},
 {ime:'Kremšnita za dva',vab:'te vabi na kremšnito',ik:'torta',b:'#d98a2b',dj:'torta',o:'Ena kremšnita, dve vilici, miza ob jezeru.'},
 {ime:'Tandem',vab:'te vabi na tandem',ik:'kolo',b:'#cf3d56',dj:'tandem',o:'Kdor povabi, krmari. Drugi poganja.'},
 {ime:'Skupna slika',vab:'se želi slikati s tabo',ik:'kamera',b:'#8b4fd0',dj:'slika',o:'Ob sončnem zahodu z otokom zadaj.'}];
const naVoljo=()=>AKT.map((a,k)=>({...a,k})).filter(a=>!a.je||a.je());
let vab=null,d=null,mol=new Map(),zm=null; /* vab: moje odprto povabilo; d: dirka; zm: zmenek ob jezeru */
const ime=o=>o.ime||'Igralec '+(o.od??o.id), poslji=(id,v,k,n=0)=>Vzivo.sk(id,v,k,Math.max(0,Math.round(n))), dan=()=>{const s=H.S(),k=Skupno.kljuc();if(s.sku?.k!==k)s.sku={k,n:0,z:0};return s.sku};
const zaseden=()=>!H.igra()||!!d||H.zaseden();
/* ---------- izbira in povabilo ---------- */
function izbira(id){ const o=Vzivo.najdi(id); if(!o)return H.obv('Igralec je odšel iz seje.'); H.mali({ik:'lik',b:'#8b4fd0',nas:'Skupaj z: '+esc(o.ime),be:'Kaj bosta počela?',gumb:''}); el('maliv').insertAdjacentHTML('beforeend',`${[['Dejt',a=>a.dj||a.k<2],['Tekma',a=>!a.dj&&a.k>1]].map(([n,f])=>`<h3 class="izn">${n}</h3><div class="ploc">${naVoljo().filter(f).map(a=>`<button data-su="v:${id}:${a.k}" style="--b:${a.b}" class="sv">${ikona(a.ik)}<b>${a.ime}</b></button>`).join('')}</div>`).join('')}<button data-ok="1">Zapri</button>`); }
function povabi(id,k){ const o=Vzivo.najdi(id); if(!o)return H.obv('Igralec je odšel iz seje.'); if(d)return; if(vab&&performance.now()-vab.t<5000)return H.obv('Počakaj trenutek na odgovor.'); vab={id,k,ime:o.ime,t:performance.now()}; poslji(id,0,k); H.obv(`Povabilo poslano: ${o.ime}`,'plus'); }
/* v: 0 povabilo, 1 sprejeto, 2 zavrnjeno (n=1: zaseden), 3 kontrolna točka, 4 cilj (n = ms), 5 odstop */
function vest(m){ if(m.k===12)return Dirka.vest(m); if(m.k===13)return Sneg.vest(m); const a=AKT[m.k],i=ime(m); if(!a)return;
  if(m.v===0){ if(H.S().vabNe||performance.now()<(mol.get(m.od)||0))return; if(zaseden()){poslji(m.od,2,m.k,1);return} mol.set(m.od,performance.now()+8000); const od={id:m.od,k:m.k,ime:i,t:performance.now()};
    const okno=()=>{ if(performance.now()-od.t>30000||zaseden())return; H.zvok('sms'); H.mali({ik:a.ik,b:a.b,c:m.k===1?'#ffd88a':'',nas:esc(i),be:esc(a.vab)+'.<br><small>'+a.o+'</small>',gumb:'',f:()=>{if(!od.r)poslji(od.id,2,od.k)}}); el('maliv').insertAdjacentHTML('beforeend','<button class="g" data-su="da">Grem zraven</button><button data-su="ne">Ne zdaj</button><button class="tih" data-su="mir">Izklopi povabila</button>'); vh=od; };
    H.kmalu(okno); return; }
  if(m.v===1){ if(!vab||vab.id!==m.od||vab.k!==m.k||performance.now()-vab.t>45000||zaseden()){poslji(m.od,5,m.k);return} const v=vab;vab=null; H.obv(`${i} gre zraven!`,'plus'); return zacni(v,0); }
  if(m.v===2){ if(vab?.id===m.od){vab=null;H.obv(m.n?`${i} je trenutno zaseden`:`${i} zdaj ne utegne`)} return }
  if(a.dj)return Dejt.vest(m); if(!d||d.id!==m.od)return; if(m.v===3)d.ni=Math.max(d.ni,m.n); else if(m.v===4){ d.nt=m.n; if(d.t)izid(); else H.obv(`${i} je v cilju: ${H.cas(m.n)}`); } else if(m.v===5){ d.odst=true; H.obv(`${i} je odstopil. Zmaga je tvoja, ko prideš v cilj.`); if(d.t)izid(); } }
let vh=null; function odgovor(da){ const o=vh; if(!o)return; vh=null;o.r=1; H.zapri(); if(!da){mol.set(o.id,performance.now()+20000);return poslji(o.id,2,o.k)} if(!Vzivo.najdi(o.id))return H.obv('Igralec je odšel iz seje.'); poslji(o.id,1,o.k); zacni(o,1); }
/* ---------- začetek ---------- */
function zacni(o,stran){ const a=AKT[o.k]; H.zapri(); zm=null; if(a.dj)return Dejt.zacni(a.dj,o,stran); if(o.k===0){ zm={id:o.id,ime:o.ime,t:0};H.vodi(H.kraj(),'Dobita se: '+o.ime);return } if(o.k===1){ H.vodi(H.casino(),'Casino z: '+o.ime);return }
  d={id:o.id,k:o.k,ime:o.ime,ni:0,nt:0,t:0,cak:0,z:performance.now()}; H.zvok('sms'); H.dirka(a,stran,o.ime); }
/* igra javi: kontrolna točka, cilj, odstop */
function tocka(i){ if(d)poslji(d.id,3,d.k,i); }
function cilj(s){ if(!d||d.t)return; d.t=Math.max(1,Math.round(s*1000)); d.cak=0; poslji(d.id,4,d.k,d.t); if(d.nt||d.odst||!Vzivo.najdi(d.id))izid(); else H.obv(`V cilju: ${H.cas(d.t)}. Čakaš na: ${d.ime}`,'plus'); }
function odstop(){ if(!d)return; const o=d; d=null; if(!o.t)poslji(o.id,5,o.k); H.konecDirke(); H.obv('Odstopil si.'); }
function izid(){ const o=d; d=null; H.konecDirke(); const S=H.S(),zmaga=o.odst||!o.nt||o.t<o.nt,izen=o.nt&&o.t===o.nt,t=dan(),st=S.dv??={z:0,p:0}; if(!izen)zmaga?st.z++:st.p++; t.n++; const polno=t.n<=10,den=polno?Math.round((izen?45:zmaga?70:25)*(1+.09*(S.nivo-1))):0; if(den)H.daj(den); H.xp(zmaga?50:30); H.zvok('cilj'); H.shrani(); const r=Math.abs(o.t-(o.nt||o.t));
  H.mali({ik:zmaga?'zastava':AKT[o.k].ik,b:zmaga?'#ffc93c':'#c5cdd3',nas:izen?'Neodločeno!':zmaga?'Zmaga!':`Hitreje: ${esc(o.ime)}`,be:`<table class="diz"><tr><td>Ti</td><td><b>${H.cas(o.t)}</b></td></tr><tr><td>${esc(o.ime)}</td><td><b>${o.nt?H.cas(o.nt):'odstop'}</b></td></tr></table>${o.nt&&!izen?`Razlika ${(r/1000).toFixed(1).replace('.',',')} s. `:''}${den?`Nagrada: ${H.eur(den)}.`:'Današnje nagrade za dirke so že podeljene.'}<br><small>Zmage ${st.z}, porazi ${st.p}</small>`,gumb:'Naprej'}); if(Vzivo.najdi(o.id))el('maliv').insertAdjacentHTML('beforeend',`<button data-su="v:${o.id}:${o.k}">Še enkrat</button>`); }
/* ---------- sproti ---------- */
function posodobi(dt){ Dejt.posodobi(dt); if(!Preizkus.tece){Dirka.posodobi(dt);Sneg.posodobi(dt)} if(d&&AKT[d.k].pr&&!d.t){ /* sanke, led, smuči: predčasni konec je odstop */ if(H.zaseden())d.bil=1; else if(d.bil||performance.now()-d.z>6000)return odstop() }
  if(d){ if(d.t&&(d.cak+=dt)>90)izid(); else if(d.t&&!Vzivo.najdi(d.id)&&d.cak>3)izid(); }
  if(vab&&performance.now()-vab.t>40000){H.obv(`${vab.ime} ni odgovoril`);vab=null}
  if(zm&&(zm.t-=dt)<0){ zm.t=.5; const o=Vzivo.najdi(zm.id),P=H.P,k=H.kraj(); if(!o){zm=null;return} if(o.x!==undefined&&Math.hypot(P.x-k.x,P.z-k.z)<16&&Math.hypot(o.x-k.x,o.z-k.z)<18){ const t=dan(),prvi=!t.zm; t.zm=1; const n=zm;zm=null; H.zvok('cilj'); if(prvi)H.xp(50); H.shrani(); H.mali({ik:'cilj',b:'#1f8a80',nas:'Dobila sta se!',be:`${esc(n.ime)} je tu.${prvi?' +50 izkušenj.':''}<br>Kaj pa zdaj?`,gumb:''}); el('maliv').insertAdjacentHTML('beforeend',`<button class="g" data-su="i:${n.id}">Izberi skupno dejanje</button><button data-ok="1">Samo na sprehod</button>`); } } }
/* vrstica med dirko: kdo vodi in za koliko */
function stanje(i,x,z,c){ if(!d)return null; const o=Vzivo.najdi(d.id),mi=i-1; let naprej=mi>d.ni,m=null; if(mi===d.ni&&o&&o.x!==undefined&&c){const a=Math.hypot(x-c.x,z-c.z),b=Math.hypot(o.x-c.x,o.z-c.z);naprej=a<=b;m=Math.abs(a-b)/.7} return {prvi:naprej&&!d.nt,ime:d.ime,m,v:d.nt}; }
/* drug igralec čisto blizu: ponudi skupno dejanje */
function blizu(P){ if(d||Dejt.aktivno||Dirka.tece||!Vzivo.soba||!Vzivo.skupaj)return null; let b=null,m=7; for(const o of Vzivo.drugi){if(o.x===undefined)continue;const r=Math.hypot(o.x-P.x,o.z-P.z);if(r<m){m=r;b=o}} return b; }
function klik(b){ if(b.dataset.su===undefined)return false; const [a,id,k]=b.dataset.su.split(':'); if(a==='da'||a==='ne')odgovor(a==='da'); else if(a==='mir'){const s=H.S();s.vabNe=1;H.shrani();odgovor(false);H.obv('Povabila so izklopljena. Vklopiš jih v meniju pod Prijatelji.')} else if(a==='i')izbira(+id); else if(a==='v'){H.zapri();povabi(+id,+k)} else if(a==='vab'){const s=H.S();s.vabNe=s.vabNe?0:1;H.shrani();H.meni()} else if(a==='odst')odstop(); return true; }
const meni=()=>`<p class="o">Prijatelja povabiš na dejt (pletna, kremšnita, tandem, skupna slika), v casino ali na dirko. Povabila so vnaprej pripravljena, sporočil ni.${H.S().dv?` Tvoje dirke: <b>zmage ${H.S().dv.z}</b>, porazi ${H.S().dv.p}.`:''}</p><button data-su="vab">Povabila drugih: ${H.S().vabNe?'ne':'da'}</button>`;
return {AKT,dan,povezi(h){H=h},izbira,povabi,vest,tocka,cilj,odstop,posodobi,stanje,blizu,klik,meni,odsel(id){if(vab?.id===id)vab=null},get dirka(){return d},get k(){return d?AKT[d.k]:null}}; })();
