/* BLED TYCOON – delo v ozadju: kar na začetku ni nujno, se pripravi med igro v majhnih koščkih, zato nobena sličica ne čaka.
   Nova stvar ostane skrita, dokler njen senčilnik ni preveden in mreža ni na grafičnem čipu. */
const Naloge=(()=>{ const T=THREE; let R=null,sc=null,kam=null,cilj=()=>null,tK=0,konec=false,tece=false,luft=()=>false,kader=()=>{}; const N=[],caka=[];
/* na predstavitveni strani se nič ne riše, zato gre delo takrat hitreje */
const okvir=()=>new Promise(f=>{let k=0;const g=()=>{if(!k){k=1;setTimeout(f,0)}};if(luft())return void setTimeout(f,0);requestAnimationFrame(g);setTimeout(g,120)});
const dih=async(ms=5)=>{ if(performance.now()-tK>(luft()?24:ms)){await okvir();tK=performance.now()} };
const risljiv=o=>o.isMesh||o.isPoints||o.isLine;
/* namesto scene: doda in skrije, dokler ni pripravljeno */
const oder={add(...L){ for(const o of L){o.traverse(q=>{if(risljiv(q)){caka.push([q,q.layers.mask]);q.layers.mask=0}});sc.add(o)} return oder }, get prava(){return sc}};
const izbor=L=>({traverse(f){for(const o of L)f(o)},traverseVisible(){}});
/* samo odda v prevajanje, ne čaka */
function poslji(L){ const t=R.getRenderTarget(); R.setRenderTarget(cilj()); try{R.compile(izbor(L),kam,sc)}catch(e){console.warn('senčilnik',e.message)}finally{R.setRenderTarget(t)} }
async function prevedi(L){ let p; const t=R.getRenderTarget(); R.setRenderTarget(cilj()); try{p=R.compileAsync(izbor(L),kam,sc).catch(()=>{})}finally{R.setRenderTarget(t)} await Promise.race([p,new Promise(f=>setTimeout(f,8000))]); }
/* prikaže čakajoče: skupina na material, nato po nekaj mrež na sličico */
async function pokazi(){ const S=new Map(); for(const q of caka.splice(0)){const k=[].concat(q[0].material)[0].uuid+(q[0].isInstancedMesh?'I':'');(S.get(k)??S.set(k,[]).get(k)).push(q)}
  for(const L of S.values()){ await okvir(); await prevedi(L.map(q=>q[0])); let b=0; for(const [o,m] of L){ o.layers.mask=m; b+=velikost(o); if(b>1.2e6){b=0;await nalozi(o)} } /* na predstavitveni strani se nič ne riše, zato novo skupino na čip pošlje skrita sličica */ nar++; await okvir(); } }
const velikost=o=>{let b=0;const A=o.geometry.attributes;for(const k in A)b+=A[k].array?.byteLength||0;return b};
/* mreža, ki je še ni v pogledu, gre na čip vnaprej, da obrat kamere ne zatakne */
async function nalozi(o){ if(o.frustumCulled){ if(luft()){o.frustumCulled=false;daj.push(o);nar++;return} o.frustumCulled=false;await okvir();await okvir();o.frustumCulled=true}else await okvir(); }
/* na predstavitveni strani se nič ne riše: vse novo gre na čip z nekaj skritimi sličicami */ let nar=0; const daj=[]; function skrita(){ if(!nar&&!daj.length)return; nar=0; if(luft())kader(); for(const o of daj.splice(0))o.frustumCulled=true; }
async function pozeni(){ if(tece)return;tece=true; for(;;){ if(caka.length&&!(N[0]?.[0]<0)){await pokazi();continue} skrita(); const q=N.shift(); if(!q)break; await okvir(); tK=performance.now(); try{await q[1]()}catch(e){console.error('naloga',e)} } tece=false;konec=true;casK??=performance.now(); for(const f of cak.splice(0))f(); }
const cak=[]; let casK=null;
return {povezi(h){({R,scena:sc,kam,cilj,luft,kader}=h)},/* p: manjša številka gre prej na vrsto */ dodaj(p,...f){for(const q of f)N.push([p,q]);N.sort((a,b)=>a[0]-b[0]);konec=false},caka,oder,dih,okvir,prevedi,poslji,pozeni,nalozi,velikost,risljiv,get konec(){return konec},get luft(){return luft()},get cas(){return casK},vse:()=>konec?Promise.resolve():new Promise(f=>cak.push(f))}; })();
