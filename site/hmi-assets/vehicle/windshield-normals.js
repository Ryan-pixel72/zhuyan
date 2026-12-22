import * as THREE from 'three';
// Shading-normal repair only, fitted to the existing front windshield surface.
// The 0.4mm edge bevel had ~34 degree normal jumps along long thin triangles.
// Positions, triangle indices, UVs, silhouette and back-surface normals stay intact.
const c=[1.1777209709096934,-.27697587654210104,-.0541102200836834,.01816339656910699,.00015818164778799682,.0002416408084059778,.00038143230815700834,-.08498071631689591,-.02538198757203782,-.00028865695181122856];
function fittedNormal(x,z){const X=x/.75,Z=(z-.7)/.6;const dx=(c[4]+c[5]*Z+c[6]*Z*Z+2*c[7]*X+2*c[8]*X*Z+3*c[9]*X*X)/.75;const dz=(c[1]+2*c[2]*Z+3*c[3]*Z*Z+c[5]*X+2*c[6]*X*Z+c[8]*X*X)/.6;return new THREE.Vector3(-dx,1,-dz).normalize()}
export function repairWindshieldNormals(mesh){
 if(mesh.material?.name!=='WEB_GlassWindsTexture'||!/__Body$/.test(mesh.parent?.name||''))return null;
 const medium=mesh.parent.name.startsWith('MEDIUM__'),ranges=medium?[[1318,1689],[4764,5551],[7696,8113]]:[[1456,1873]];
 const source=mesh.geometry;if(medium&&source.attributes.position.count!==8494)throw Error('Windshield asset changed; normal repair blocked');
 if(!medium&&source.attributes.position.count!==2254)throw Error('LOW windshield asset changed; normal repair blocked');
 const g=source.clone(),p=g.attributes.position,n=g.attributes.normal,old=new THREE.Vector3();let changed=0,maxAngle=0;
 for(const [a,b] of ranges)for(let i=a;i<=b;i++){
  const x=p.getX(i)*.001,z=p.getZ(i)*.001,y=p.getY(i)*.001+.0129309213;
  if(Math.abs(x)>.751||z<.155||z>(medium?1.302:1.33)||y<.848||y>1.36)throw Error('Windshield component bounds changed: '+JSON.stringify({mesh:mesh.parent.name,i,x,y,z})+'; normal repair blocked');
  old.fromBufferAttribute(n,i).normalize();const target=fittedNormal(x,z),angle=THREE.MathUtils.radToDeg(old.angleTo(target));
  if(angle<=3||angle>=85)continue;
  const weight=THREE.MathUtils.smoothstep(angle,3,15)*(1-THREE.MathUtils.smoothstep(angle,75,85));
  old.lerp(target,weight).normalize();n.setXYZ(i,old.x,old.y,old.z);changed++;maxAngle=Math.max(maxAngle,angle);
 }
 n.needsUpdate=true;mesh.geometry=g;mesh.userData.normalRepair={kind:'front windshield thin-bevel shading normals',changed,maxAngle,positionAndIndexUnchanged:true};return mesh.userData.normalRepair;
}
