/* BLED TYCOON – skupni svet: letni čas, ura, vreme in festival so izračunani iz pravega časa, zato so za vse igralce enaki.
   Preizkus drugega letnega časa: naslov z ?preizkus=led | zima | poletje | festival | casino (igralca postavi kar na pravi kraj). Vsi s tako povezavo so v isti ločeni seji, časi ne gredo na lestvico. */
const Skupno=(()=>{ const SOBE={led:'TESTLED',zima:'TESTZIMA',poletje:'TESTLETO',festival:'TESTFEST',casino:'TESTCASI'}, q=new URLSearchParams(location.search).get('preizkus'), nacin=SOBE[q]?q:'';
const IMENA={led:'zima z ledom',zima:'zima',poletje:'poletje',festival:'festival',casino:'casino'};
/* koledar po slovenskem času, ne glede na nastavitev telefona */
const oblika=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Ljubljana',year:'numeric',month:'2-digit',day:'2-digit'});
const kljuc=(d=new Date())=>oblika.format(d), datum=()=>{const [l,m,n]=kljuc().split('-').map(Number);return new Date(l,m-1,n,12)};
/* en dan v igri traja 23 minut in 14 sekund: od 5.00 do 20.30 počasneje, ponoči hitreje */
const DS=15.5/.85*60, NS=8.5/1.7*60, CK=DS+NS, faza=()=>(Date.now()/1000)%CK, dan=()=>Math.floor(Date.now()/1000/CK);
const ura=()=>{const f=faza();return f<DS?5+f/60*.85:(20.5+(f-DS)/60*1.7)%24};
/* vreme se menja vsake štiri minute, po stalnem zaporedju */
const VT=240, h=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}, kos=k=>{const v=h(k);return v<.58?'jasno':v<.82?'oblačno':'dež'};
const vreme=()=>{ const s=Date.now()/1000,k=Math.floor(s/VT),z=kos(k); let n=k+1; while(kos(n)===z&&n<k+40)n++; return {zdaj:z,nasl:kos(n),cakaj:n*VT-s}; };
/* festival: zadnji cel petek, sobota in nedelja v mesecu */
const pon=(l,m)=>{const d=new Date(l,m+1,0,12);d.setDate(d.getDate()-d.getDay());return d}, plus=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
function festival(){ const d=datum(); let n=pon(d.getFullYear(),d.getMonth()); if(d>n)n=pon(d.getFullYear(),d.getMonth()+1); const z=plus(n,-2),i=Math.round((d-z)/864e5); return {zdaj:nacin==='festival'||i>=0&&i<3,dan:nacin==='festival'?1:i+1,k:nacin==='festival'?'test':kljuc(),od:z,do:n}; }
/* ognjemet: vsak večer festivala od 20.48, traja 50 sekund; vrne sekunde od začetka ali -1 */
const ognjemet=()=>{const s=faza()-DS-10.6;return s>=0&&s<50?s:-1};
/* gumb za letni čas je samo v predogledu; po uporabi časi ne gredo na lestvico */
const predogled=/\/grafika(\/|$)/.test(location.pathname)||/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
return {predogled,sezona:'',rocno:false,nacin,ime:IMENA[nacin]||'',soba:SOBE[nacin]||'',kljuc,datum,ura,dan,vreme,festival,ognjemet,h}; })();
