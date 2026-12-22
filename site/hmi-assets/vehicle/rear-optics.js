import * as THREE from 'three';
import {detailTextures} from './material-textures.js?v=vehicle-startup-1';
import {installRedReflectorDepth} from './red-reflector-v06.js';

// Verified GLB primitives: TaillightsTrunk 0..8, Taillights/ChargingCover,
// and Body 8/9/12 (the two lower retroreflectors). No body-wide override.
export function rebuildRearOptics(source,mesh,part){
 const n=source.name,lower=part==='Body';
 if(lower&&!['WEB_GlassLights','WEB_GlassBumpAdd','WEB_LightsTex'].includes(n))return null;
 if(!lower&&!['TaillightsTrunk','Taillights','ChargingCover'].includes(part))return null;
 mesh.updateWorldMatrix(true,false);const scale=mesh.getWorldScale(new THREE.Vector3()).x;
 function make(role,params){const m=new THREE.MeshPhysicalMaterial({name:n,side:THREE.FrontSide,depthWrite:true,...params});m.userData={...source.userData,web_role:role,v05PartMaterial:role};return m}
 function inner(m){m.userData.transmissionInner=true;m.userData.transmissionInnerLayer=1;return m}
 if(n==='WEB_GlassLights')return make(lower?'rear_reflector_cover':'taillight_clear_cover',{
  color:'#ffffff',metalness:0,roughness:.025,transmission:1,ior:1.49,
  thickness:.0018/scale,attenuationColor:lower?'#c9131b':'#ffffff',attenuationDistance:lower?.004:1,specularIntensity:.75
 });
 if(n==='WEB_GlassRedLights')return inner(make('taillight_ruby_lens',{
  color:'#9c0a10',metalness:0,roughness:.055,transmission:.84,ior:1.49,thickness:.0012/scale,
  attenuationColor:'#b30b10',attenuationDistance:.003,specularIntensity:.8
 }));
 if(n==='WEB_GlassBump'||n==='WEB_GlassBumpAdd')return inner(make(lower?'rear_reflector_prism':'taillight_clear_prism',{
  color:'#ffffff',metalness:0,roughness:lower?.065:.095,transmission:1,ior:1.49,thickness:.0008/scale,
  attenuationColor:lower?'#ffffff':'#50606b',attenuationDistance:lower?1:.0015,bumpMap:detailTextures.lightsBump,bumpScale:.00012
 }));
 if(n==='WEB_LightsTex'){
  if(lower)return make('rear_red_retroreflector',{
   color:'#980910',metalness:0,roughness:.25,clearcoat:.25,clearcoatRoughness:.13,
   bumpMap:detailTextures.lightsBump,bumpScale:.00016,ior:1.49
  });
  if(part!=='TaillightsTrunk'){
   // These two verified UV islands are the original red honeycomb optical
   // atlas, unlike the gray U backing below. V05 discarded their source map.
   if(!source.map||source.map.colorSpace!==THREE.SRGBColorSpace)throw Error('V06 red side optic requires its original sRGB LightsBMP atlas');
   return installRedReflectorDepth(make('taillight_red_side_optic',{
    color:'#ffffff',map:source.map,metalness:0,roughness:.23,
    clearcoat:.25,clearcoatRoughness:.12,specularIntensity:.55,
    bumpMap:detailTextures.lightsBump,bumpScale:.00045,ior:1.49
   }));
  }
  // Figure4 ray hits: this gray atlas sheet sits in front of the chrome cavity.
  // LightsBMP is optical relief, not a pale diffuse color for the unlit cavity.
  return make('taillight_clear_backing',{color:'#141923',metalness:0,roughness:.36,specularIntensity:.55});
 }
 if(n==='WEB_LightEmissiveRed'){const m=make('taillight_led',{color:'#670409',metalness:0,roughness:.28,emissive:'#ff050a',emissiveIntensity:0});m.userData.onEmission=.65;return m}
 if(n==='WEB_Chrome')return make('taillight_metal_reflector',{color:'#c1c5cb',metalness:1,roughness:.23});
 // The same-model official close-up confirms a narrow satin silver insert.
 // Keep its dark backing independent: a silver insert is not a white cavity.
 if(n==='WEB_extAluminium')return make('taillight_satin_insert',{color:'#8c929b',metalness:1,roughness:.29,clearcoat:.08,clearcoatRoughness:.20});
 if(n==='WEB_PlasticBlack'||n==='WEB_PlasticDkGlossy')return make('taillight_black_housing',{color:'#08090c',metalness:0,roughness:n==='WEB_PlasticBlack'?.62:.30,specularIntensity:.55});
 return null;
}
