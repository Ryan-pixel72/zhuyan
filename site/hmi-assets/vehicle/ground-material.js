import * as THREE from 'three';
// Deterministic, seamless aggregate at centimetre and decimetre scales.
// All variation describes surface reflectance/relief, never baked illumination.
export function makeGround(){
 const n=512,color=new Uint8Array(n*n*4),rough=new Uint8Array(n*n*4),height=new Uint8Array(n*n*4);
 let seed=117;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
 const grid8=Float32Array.from({length:64},rand),grid32=Float32Array.from({length:1024},rand);
 const sample=(grid,size,x,y)=>{const px=x/n*size,py=y/n*size,ix=Math.floor(px),iy=Math.floor(py),fx=px-ix,fy=py-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);const at=(a,b)=>grid[(b%size)*size+a%size];return (at(ix,iy)*(1-u)+at(ix+1,iy)*u)*(1-v)+(at(ix,iy+1)*(1-u)+at(ix+1,iy+1)*u)*v};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=(y*n+x)*4,fine=rand(),broad=sample(grid8,8,x,y),aggregate=sample(grid32,32,x,y);
  const c=Math.round(198+14*broad+12*aggregate+8*fine);color.set([c,c,c,255],i);
  const r=Math.round(175+35*broad+30*fine);rough.set([r,r,r,255],i);
  const h=Math.round(65+65*aggregate+80*fine);height.set([h,h,h,255],i);
 }
 function tex(a,space){const t=new THREE.DataTexture(a,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(750,750);t.colorSpace=space;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=8;t.needsUpdate=true;return t}
 return new THREE.MeshStandardMaterial({color:'#6d6872',roughness:1,metalness:0,envMapIntensity:.25,map:tex(color,THREE.SRGBColorSpace),roughnessMap:tex(rough,THREE.NoColorSpace),bumpMap:tex(height,THREE.NoColorSpace),bumpScale:.0015});
}
