/* BLED TYCOON – jezik vmesnika. Igra je napisana v slovenščini; za druge jezike se besedila prevedejo tik pred prikazom (slovarja js/jezik-en.js in js/jezik-de.js).
   V slovenščini ta datoteka ne počne ničesar, zato igre ne upočasni. */
const Jezik=(()=>{ const VSI={sl:'Slovenščina',en:'English',de:'Deutsch'}, q=new URLSearchParams(location.search).get('jezik'); let j='sl';
try{ const sh=localStorage.getItem('bledtycoon.jezik'); if(VSI[q]){j=q;localStorage.setItem('bledtycoon.jezik',q)} else if(VSI[sh])j=sh; else if(!localStorage.getItem('bledtycoon.v1')){const b=(navigator.languages||[navigator.language||'sl']).map(x=>x.slice(0,2).toLowerCase());j=b.includes('sl')?'sl':b[0]==='de'?'de':'en'} }catch{ if(VSI[q])j=q }
const manjka=new Set(), CR=/[a-zčšžćđ]{2}/i; let S=null,V=null,M=null; const zal=new Map();
function pripravi(){ S=window.JEZIK_SLOVAR||{}; M=new Map(); V=[]; const e=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); for(const [k,v] of Object.entries(S)){ const m=k.toLowerCase(); if(!M.has(m))M.set(m,v); if(k.includes('{}')){const d=k.split('{}');V.push([new RegExp('^'+d.map(e).join('([\\s\\S]*?)')+'$'),v,k.length-d.length*2,d.reduce((a,b)=>b.length>a.length?b:a,'')])} } V.sort((a,b)=>b[2]-a[2]); }
const mala=s=>j==='de'?s:/^[A-Z][a-z]/.test(s)&&!/^(Bled|Mlino|Zaka|St |Grand|Camping|Sunday|Friday|Wednesday|Vila|Zagor|Ljub|Straža)/.test(s)?s[0].toLowerCase()+s.slice(1):s;
/* en kos besedila: točno, z vzorcem (spremenljivi deli se prevedejo posebej), nato po stavkih */
function kos(s,g=0){ if(!CR.test(s)||g>5)return s; if(Object.hasOwn(S,s))return S[s]; const m=M.get(s.toLowerCase()); if(m!==undefined&&!s.includes('{}'))return /^[a-zčšž]/.test(s)?mala(m):m;
  { const q=/^([,+(\s]*)([\s\S]*?)([.!?:,)]*)$/.exec(s); if(q&&(q[1]||q[3])&&q[2]!==s){ const c=q[2]; let r=Object.hasOwn(S,c)?S[c]:undefined; if(r===undefined){const m=M.get(c.toLowerCase());if(m!==undefined&&!c.includes('{}'))r=/^[a-zčšž]/.test(c)?mala(m):m[0].toUpperCase()+m.slice(1)} if(r!==undefined)return q[1]+r+q[3]; } }
  for(const [r,v,,d] of V){ if(d&&!s.includes(d))continue; const q=r.exec(s); if(!q)continue; let i=0; return v.replace(/\{(\d?)\}/g,(_,n)=>t(q[n?+n:++i]??'',g+1)); }
  if(/[.!?:]$/.test(s)&&s.length>2){const c=s.slice(0,-1),r=kos(c,g+2);if(r!==c)return r+s.slice(-1)}
  for(const loc of [/([.!?…:](?:\s+))/,/(\s·\s|,\s)/]){ const d=s.split(loc); if(d.length>2){ const o=[];for(let i=0;i<d.length;i+=2){const l=(d[i+1]||''),z=l.trim()&&!/[·,]/.test(l)?l.trim():'';const p=d[i]+z,r=kos(p,g+2);o.push(r!==p?r:kos(d[i],g+2)+z,z?l.slice(z.length):l)} const r=o.join(''); if(r!==s)return r; } }
  if(g===0)manjka.add(s); return s; }
/* številke ne vplivajo na prevod: 'Še 12 s' in 'Še 11 s' se prevedeta samo enkrat */
const ST=/\d+(?:[.,:]\d+)*/g;
function t(s,g=0){ if(j==='sl'||!s||!S||!CR.test(s))return s; const a=s.match(/^\s*/)[0],b=s.slice(a.length).match(/\s*$/)[0],x=s.slice(a.length,s.length-b.length||undefined).replace(/\s+/g,' ').trim(); if(!x)return s; const n=x.match(ST)||[],k=n.length?x.replace(ST,'\u0001'):x; let z=zal.get(k); if(z===undefined||z===null){ const r=kos(x,g); if(zal.size>4000)zal.clear(); if(z===undefined){const rn=r.match(ST)||[];zal.set(k,rn.length===n.length&&rn.every((v,i)=>v===n[i])&&!Object.hasOwn(S,x)?r.replace(ST,'\u0001'):n.length?null:r)} return a+r+b } let i=0; return a+(n.length?z.replace(/\u0001/g,()=>n[i++]):z)+b; }
const AT=['aria-label','title','placeholder'], PUSTI=/^(SCRIPT|STYLE|TEXTAREA|CANVAS)$/;
function vozel(n){ const v=n.nodeValue; if(!v||n._pr===v||n.parentNode?.dataset?.pusti!==undefined||PUSTI.test(n.parentNode?.nodeName))return; const r=t(v); n._pr=r; if(r!==v)n.nodeValue=r; }
function lastnosti(e){ for(const a of AT){const v=e.getAttribute?.(a);if(v&&e['_'+a]!==v){const r=t(v);e['_'+a]=r;if(r!==v)e.setAttribute(a,r)}} }
function drevo(e){ if(e.nodeType===3)return vozel(e); if(e.nodeType!==1||PUSTI.test(e.nodeName)||e.dataset?.pusti!==undefined)return; lastnosti(e); if(e.namespaceURI==='http://www.w3.org/2000/svg')return; for(let c=e.firstChild;c;c=c.nextSibling)drevo(c); }
function zacni(){ document.documentElement.lang=j; if(j==='sl')return; pripravi(); const o=new MutationObserver(L=>{for(const m of L){if(m.type==='childList')m.addedNodes.forEach(drevo);else if(m.type==='characterData')vozel(m.target);else lastnosti(m.target)}}); o.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT}); if(document.body)drevo(document.body); }
function izberi(k){ if(!VSI[k]||k===j)return; try{localStorage.setItem('bledtycoon.jezik',k)}catch{} const u=new URL(location.href);u.searchParams.delete('jezik');u.href===location.href?location.reload():location.replace(u.href); }
const gumbi=()=>`<div class="gm jez" data-pusti>${Object.entries(VSI).map(([k,v])=>`<button data-jz="${k}" lang="${k}" class="${k===j?'g':''}" aria-pressed="${k===j}">${v}</button>`).join('')}</div>`;
return {t,zacni,izberi,gumbi,VSI,manjka,get j(){return j}}; })();
