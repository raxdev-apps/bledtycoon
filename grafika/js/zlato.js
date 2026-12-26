/* BLED TYCOON – zlato: sijoča kovina za zlato kolo in zlato pletno. Senčilnik pozlati samo oglišča v zlati barvi, zato les, blazine in gume ostanejo, kot so.
   Lastništvo: zlato kolo je barva '#e2ac2c' (S.zl.kolo ali 21 dni zapored), pletna S.zl.pletna. Nakup teče v js/kovanci.js. */
const Zlato=(()=>{ const T=THREE,BARVA='#e2ac2c',Z=0xe2ac2c; let m=null;
function material(){ if(m)return m; m=new T.MeshStandardMaterial({vertexColors:true,roughness:.8,metalness:0}); m.customProgramCacheKey=()=>'zlato'; m.onBeforeCompile=s=>{ s.uniforms.nocZ=Svetloba.U.noc; s.fragmentShader='uniform float nocZ;\n'+s.fragmentShader.replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
  float zg=step(.2,vColor.g)*step(vColor.b,.09); roughnessFactor=mix(roughnessFactor,.30,zg);`).replace('#include <opaque_fragment>',`{ vec3 nz=normalize(normal),rz=reflect(-normalize(vViewPosition),nz),wz=(vec4(rz,0.)*viewMatrix).xyz; float hz=smoothstep(-.05,.10,wz.y),oz=smoothstep(.0,.95,wz.y);
    vec3 ez=mix(vec3(.30,.22,.12),mix(vec3(1.35,1.18,.92),vec3(.62,.72,.86),oz),hz)*mix(1.,.16,nocZ),bz=vec3(1.,.66,.16); float fz=pow(1.-clamp(dot(nz,normalize(vViewPosition)),0.,1.),4.);
    outgoingLight=mix(outgoingLight,outgoingLight*.42+bz*ez*.62+vec3(1.,.86,.55)*ez*fz*.35,zg); }
  #include <opaque_fragment>`); }; return m; }
const kolo=S=>S.videz?.kolo===BARVA, pletna=S=>!!S.zl?.pletna;
/* mreža zlate pletne je ena za celo igro */ const geo={}; const coln=(sv,mat,vrsta,zl)=>{ const k=vrsta+(zl?'z':''),t=new T.Mesh(geo[k]??=sv.pletnaGeo(vrsta,zl),zl?material():mat); t.castShadow=true;t.layers.set(1);t.userData.skupen=1; return t; };
return {BARVA,Z,material,kolo,pletna,coln}; })();
