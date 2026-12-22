import {prepareSeamMaterial as prepareSourceSeamMaterial} from './seam-material-v05.js';

// Preserve the measured source opening (about 4.1 mm) and its genuine dark
// cavity. V08 also blackened the outward painted lip and removed clearcoat
// from a broad near-tangent bevel; that coverage exaggerated the seam.
// Reuse its verified object-attached distance/fold attributes. No geometry,
// normal, UV, door pivot, screen-space line, or global paint response changes.
const VERSION='v09-local-fold-seam-coverage-1';
const prepared=new WeakMap();
const coverage=Object.freeze({blackCoreMetres:.00018,featherEndMetres:.0006,
  returnStartMetres:.0006,returnEndMetres:.0025,returnFoldStart:.28,returnFoldEnd:.72,
  bevelFoldStart:.20,bevelFoldEnd:.44,bevelFadeStart:.50,bevelFadeEnd:.75});

const replacements=[
  ['float visual05SeamMask=1.-smoothstep(0.0005,0.0012,vSeamDistance);',
   'float visual05SeamMask=1.-smoothstep(0.00018,0.0006,vSeamDistance);'],
  ['float seamReturn=(1.-smoothstep(.001,.0045,vSeamDistance))*smoothstep(.16,.60,vSeamFold);',
   'float seamReturn=(1.-smoothstep(.0006,.0025,vSeamDistance))*smoothstep(.28,.72,vSeamFold);'],
  ['float seamBevel=(1.-smoothstep(.001,.0045,vSeamDistance))*smoothstep(.025,.09,vSeamFold)*(1.-smoothstep(.2,.5,vSeamFold));',
   'float seamBevel=(1.-smoothstep(.0006,.0025,vSeamDistance))*smoothstep(.20,.44,vSeamFold)*(1.-smoothstep(.50,.75,vSeamFold));']
];

export function prepareSeamMaterial(mesh,material,cache){
  if(prepared.has(mesh))return prepared.get(mesh);
  const next=prepareSourceSeamMaterial(mesh,material,cache);
  if(next===material||!mesh.geometry.getAttribute('seamDistance'))return next;
  const priorCompile=next.onBeforeCompile,priorKey=next.customProgramCacheKey.call(next);
  next.onBeforeCompile=function(shader,renderer){
    priorCompile.call(this,shader,renderer);
    for(const [before,after] of replacements){
      if(shader.fragmentShader.split(before).length!==2)throw Error('Visual09 seam coverage requires the audited Visual08 fold shader');
      shader.fragmentShader=shader.fragmentShader.replace(before,after);
    }
  };
  next.customProgramCacheKey=()=>`${priorKey}|${VERSION}`;
  const distance=mesh.geometry.getAttribute('seamDistance');
  let verticesWithinCore=0,verticesWithinFeather=0;
  for(let i=0;i<distance.count;i++){
    const d=distance.getX(i);
    if(d<=coverage.blackCoreMetres)verticesWithinCore++;
    if(d<=coverage.featherEndMetres)verticesWithinFeather++;
  }
  const audit={version:VERSION,...coverage,verticesWithinCore,verticesWithinFeather,
    measuredSourceOpeningMillimetres:[4.0565,4.0989,4.1016,4.1817],
    sourceShapeAttributesUnchanged:mesh.userData.visual05Seam?.shapeAttributesUnchanged===true,
    method:'Narrow the material coverage on the measured folded lip; retain the original dark opening and exterior paint reflection',
    visualAcceptance:'pending fixed-camera Chrome comparison'};
  mesh.userData.visual09Seam=audit;
  next.userData={...next.userData,visual09Seam:audit};
  next.needsUpdate=true;prepared.set(mesh,next);return next;
}
