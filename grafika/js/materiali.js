/* BLED TYCOON – pravi materiali iz Poly Haven (licenca CC0). Barvne plasti b*.webp so normirane (povprečje .36), zato ostanejo barve Bleda, struktura pa je s fotografij.
   n*.webp: relief v R in G, hrapavost v B. Naložijo se med uvodnim filmom; na zelo počasni povezavi pridejo za igralcem, do takrat so površine risane. */
const Materiali=(()=>{ const T=THREE, ST=21, prazna=()=>{const t=new T.DataArrayTexture(new Uint8Array([160,160,160,255]),1,1,1);t.needsUpdate=true;return t}, U={mA:{value:null},mN:{value:null},mOn:{value:0},zrc:{value:0}},dotik=matchMedia('(pointer:coarse)').matches; let stanje='';
/* kakovost je nastavitev naprave: polna je za vse, nižjo igra samo predlaga */
const KL='bledtycoon.kakovost',beri=k=>{try{return localStorage.getItem(k)}catch{return null}},pisi=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}; let kak=['polna','srednja','varčna'].includes(beri(KL))?beri(KL):'polna', padlo=false;
/* če se je naprava med prejšnjim nalaganjem sesula, začni eno stopnjo nižje */ if(beri('bledtycoon.zagon')&&kak!=='varčna'){kak=kak==='polna'?'srednja':'varčna';pisi(KL,kak);padlo=true} pisi('bledtycoon.zagon','1'); addEventListener('pagehide',()=>pisi('bledtycoon.zagon',null)); document.addEventListener('visibilitychange',()=>{if(document.hidden)pisi('bledtycoon.zagon',null)});
const GL=`uniform highp sampler2DArray mA;uniform highp sampler2DArray mN;uniform float mOn,zrc;float mBl=1.;
vec3 mB(float l,vec2 u){return texture(mA,vec3(u.x,-u.y,l)).rgb*2.778;}
vec3 mB2(float l,vec2 u,float q){vec3 a=mB(l,u);if(mBl>.01)a=mix(a,mB(l,mat2(.76,.65,-.65,.76)*u*.41+.37),q*mBl);return a;}
vec3 mNr(float l,vec2 u){vec3 n=texture(mN,vec3(u.x,-u.y,l)).rgb;return vec3(n.rg*2.-1.,n.b);}
vec2 mUV(vec3 p,vec3 n){vec3 a=abs(n);return a.y>.58?p.xz*vec2(1.,-1.):a.x>a.z?vec2(-sign(n.x)*p.z,p.y):vec2(sign(n.z)*p.x,p.y);}
vec3 mNag(vec2 d,vec3 n){vec3 a=abs(n);return a.y>.58?vec3(d.x,0.,-d.y):a.x>a.z?vec3(0.,d.y,-sign(n.x)*d.x):vec3(sign(n.z)*d.x,d.y,0.);}
`;
U.mA.value=prazna();U.mN.value=prazna();
/* prenos vseh slik se začne takoj, ko je ta datoteka tu, in teče hkrati z gradnjo sveta */
const IMENA=[...Array(ST).keys()].flatMap(i=>['b'+i,'n'+i]).concat([0,1,2,3,4].map(i=>'l'+i)),SL={}; let pren=0; const pocakaj=t=>new Promise(f=>setTimeout(f,t));
const eno=async(ime,k=0)=>{try{const r=await fetch('slike/mat/'+ime+'.webp');if(!r.ok)throw Error(ime);return await r.blob()}catch(e){if(k>2)throw e;await pocakaj(700*(k+1));return eno(ime,k+1)}};
const slika=ime=>SL[ime]??=eno(ime).then(b=>{pren++;return b}); if(kak!=='varčna')for(const i of IMENA)slika(i).catch(()=>{});
async function nalozi(R){ if(kak==='varčna'){stanje='varčna';return} const gl=R.getContext(),vA=kak==='polna'?1024:512,vN=kak==='polna'?512:256; try{
    const sl=async(ime,v)=>createImageBitmap(await slika(ime),{colorSpaceConversion:'none',premultiplyAlpha:'none',resizeWidth:v,resizeHeight:v,resizeQuality:'high'});
    /* plasti gredo na grafični čip po vrsti, kot pridejo; pomanjšane različice naredi čip sam na koncu */
    const nar=async(cr,v,srgb)=>{ const t=gl.createTexture(),vez=()=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t)}; vez();gl.texStorage3D(gl.TEXTURE_2D_ARRAY,Math.log2(v)+1,srgb?gl.SRGB8_ALPHA8:gl.RGBA8,v,v,ST);R.resetState();
      const L=[...Array(ST).keys()].map(i=>()=>sl(cr+i,v).then(async b=>{ /* po pasovih do 256 kB na sličico; tudi pomanjšane različice pridejo tako, zato čip na koncu ne dela vsega naenkrat */
        const OP={premultiplyAlpha:'none',colorSpaceConversion:'none'}; for(let l=0,w=v;w>=1;l++,w>>=1){ const m=l?await createImageBitmap(b,{...OP,resizeWidth:w,resizeHeight:w,resizeQuality:'medium'}):b,ph=Naloge.luft?w:Math.min(w,Math.max(1,Math.floor(65536/w))); for(let y=0;y<w;y+=ph){ const d=ph<w?await createImageBitmap(m,0,y,w,ph,OP):m; if(w>64)await Naloge.okvir(); vez();for(const [k,q] of[[gl.UNPACK_FLIP_Y_WEBGL,false],[gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false],[gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE],[gl.UNPACK_ALIGNMENT,4]])gl.pixelStorei(k,q); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,l,0,y,i,w,ph,1,gl.RGBA,gl.UNSIGNED_BYTE,d); R.resetState(); if(d!==m)d.close(); } if(l)m.close(); } b.close(); }));
      for(const f of L)await f(); 
      vez();const P=(k,q)=>gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,q);P(gl.TEXTURE_WRAP_S,gl.REPEAT);P(gl.TEXTURE_WRAP_T,gl.REPEAT);P(gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);P(gl.TEXTURE_MAG_FILTER,gl.LINEAR);const a=gl.getExtension('EXT_texture_filter_anisotropic');if(a)gl.texParameterf(gl.TEXTURE_2D_ARRAY,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(dotik?3:kak==='polna'?8:4,gl.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));R.resetState();
      const o=new T.DataArrayTexture(null,v,v,ST),p=R.properties.get(o);p.__webglTexture=t;p.__webglInit=true;return o; };
    const a=await nar('b',vA,true);await Naloge.okvir();const n=await nar('n',vN,false); U.mA.value=a;U.mN.value=n;U.mOn.value=1;for(const k in SL)if(k[0]!=='l')delete SL[k];stanje='da'; }catch(e){stanje='ne: '+e.message;console.warn('materiali',e.message)} }
const vpni=s=>{for(const k in U)s.uniforms[k]=U[k]};
return {dotik,listi:null,mirno:false,slika,get prenos(){return pren/IMENA.length},U,GL,nalozi,vpni,get kak(){return kak},get padlo(){return padlo},get stanje(){return stanje},shrani(v){pisi(KL,v)},zagnano(){setTimeout(()=>pisi('bledtycoon.zagon',null),25000)}}; })();
