/* BLED TYCOON – pravi materiali iz Poly Haven (licenca CC0). Barvne plasti b*.webp so normirane (povprečje .36), zato ostanejo barve Bleda, struktura pa je s fotografij.
   n*.webp: relief v R in G, hrapavost v B. Naložijo se v ozadju; do takrat so površine risane. */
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
async function nalozi(R,pot='slike/mat/'){ if(kak==='varčna')return; const gl=R.getContext(),vA=kak==='polna'?1024:512,vN=kak==='polna'?512:256; try{
    const sl=async(ime,v)=>{const r=await fetch(pot+ime+'.webp');if(!r.ok)throw Error(ime);const b=await r.blob();return createImageBitmap(b,{colorSpaceConversion:'none',premultiplyAlpha:'none',resizeWidth:v,resizeHeight:v,resizeQuality:'high'})};
    const nar=async(cr,v,srgb)=>{ const t=gl.createTexture(),f=srgb?gl.SRGB8_ALPHA8:gl.RGBA8,vez=()=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t)}; const naslednja=()=>new Promise(f=>{let k=0;const g=()=>{if(!k){k=1;f()}};requestAnimationFrame(g);setTimeout(g,60)}); vez();gl.texStorage3D(gl.TEXTURE_2D_ARRAY,Math.log2(v)+1,f,v,v,ST);R.resetState();
      for(let i=0;i<ST;i++){const b=await sl(cr+i,v),st=[b];for(let w=v>>1;w>=1;w>>=1)st.push(await createImageBitmap(b,{resizeWidth:w,resizeHeight:w,resizeQuality:w>32?'medium':'high',colorSpaceConversion:'none',premultiplyAlpha:'none'}));await naslednja();vez();for(const [k,q] of[[gl.UNPACK_FLIP_Y_WEBGL,false],[gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false],[gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE],[gl.UNPACK_ALIGNMENT,4]])gl.pixelStorei(k,q);st.forEach((q,j)=>{gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,j,0,0,i,q.width,q.width,1,gl.RGBA,gl.UNSIGNED_BYTE,q);q.close()});R.resetState()}
      vez();const P=(k,q)=>gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,q);P(gl.TEXTURE_WRAP_S,gl.REPEAT);P(gl.TEXTURE_WRAP_T,gl.REPEAT);P(gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);P(gl.TEXTURE_MAG_FILTER,gl.LINEAR);const a=gl.getExtension('EXT_texture_filter_anisotropic');if(a)gl.texParameterf(gl.TEXTURE_2D_ARRAY,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(dotik?3:kak==='polna'?8:4,gl.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));R.resetState();
      const o=new T.DataArrayTexture(null,v,v,ST),p=R.properties.get(o);p.__webglTexture=t;p.__webglInit=true;return o; };
    const [a,n]=[await nar('b',vA,true),await nar('n',vN,false)]; U.mA.value=a;U.mN.value=n;U.mOn.value=1;await Materiali.listi?.();stanje='da'; }catch(e){stanje='ne: '+e.message;console.warn('materiali',e.message)} }
const vpni=s=>{for(const k in U)s.uniforms[k]=U[k]};
return {dotik,listi:null,U,GL,nalozi,vpni,get kak(){return kak},get padlo(){return padlo},get stanje(){return stanje},shrani(v){pisi(KL,v)},zagnano(){setTimeout(()=>pisi('bledtycoon.zagon',null),25000)}}; })();
