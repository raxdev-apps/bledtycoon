/* skupna prijava RAXDEV v igri. Nastavitve so v index.html (RXI); tukaj sta gumb X in robotek na klic. */
window.RAXDEV_DISABLE_AUTO_WIDGET=true; // robotek se ne prikaže sam
try{RXI()}catch(e){console.warn(e)}
{ const KLJ='rx_bot_away', st=document.createElement('style');
  st.textContent='.rxc-pop>.rxc-x{position:sticky;top:0;z-index:5;float:right;display:grid;place-items:center;width:44px;height:44px;margin:-6px -6px 4px 8px;padding:0;border-radius:50%;border:1px solid var(--p-line);background:var(--p-bg);color:var(--p-tx);box-shadow:0 2px 8px rgba(0,0,0,.18)}.rxc-x svg{width:20px;height:20px}body:not(.rx-bot) #raxdev-pocket-os-loader,body:not(.rx-bot) #raxdev-pocket-os-host{display:none!important}';
  document.head.append(st); const okna=()=>[...document.querySelectorAll('.rxc-pop')].filter(p=>!p.closest('.rxc-modal')), zapri=()=>okna().forEach(p=>{p.hidden=true});
  const dopolni=()=>okna().forEach(p=>{ if(p.querySelector('.rxc-x'))return; const b=document.createElement('button'); b.type='button';b.className='rxc-x';b.setAttribute('aria-label','Zapri'); b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>'; b.addEventListener('click',e=>{e.stopPropagation();zapri()}); p.prepend(b); });
  new MutationObserver(dopolni).observe(document.body,{childList:true,subtree:true}); dopolni();
  // dotik kjerkoli zunaj okna ali tipka Escape ga zapre
  addEventListener('pointerdown',e=>{ if(!e.target.closest?.('.rxc,.rxc-wrap'))zapri() },true); addEventListener('keydown',e=>{ if(e.key==='Escape'&&okna().some(p=>!p.hidden)){zapri();e.stopPropagation()} },true);
  // robotka pokliče samo gumb v oknu RX; ko ga pošlješ stran, izgine
  let ura=null; addEventListener('click',e=>{ if(!e.target.closest?.('.rxc-bot'))return; try{localStorage.removeItem(KLJ)}catch{} window.RAXDEV_DISABLE_AUTO_WIDGET=false; document.body.classList.add('rx-bot'); const m=()=>window.RAXDEV_POCKET_OS?window.RAXDEV_POCKET_OS.mount():setTimeout(m,150); m();
    clearInterval(ura); ura=setInterval(()=>{ let d=0;try{d=+localStorage.getItem(KLJ)}catch{} if(d>1){clearInterval(ura);document.body.classList.remove('rx-bot');try{window.RAXDEV_POCKET_OS?.unmount()}catch{}} },700); },true); }
