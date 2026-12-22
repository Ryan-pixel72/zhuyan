import {rebuildHeadlightV10 as rebuildHeadlightV09} from './headlight-optics-v10.js?v=vehicle-startup-1';
import {rebuildRubberV09} from './rubber-material-v09.js?v=vehicle-startup-1';
import {rebuildRearOpticsV09} from './tail-optics-v09.js?v=vehicle-startup-1';
import {rebuildWheelMaterialV09} from './wheel-materials-v09.js?v=vehicle-startup-1';
export function partName(mesh){for(let o=mesh;o;o=o.parent){if(o.userData?.part_name)return o.userData.part_name;const m=/^(?:MEDIUM|LOW)__(.+)$/.exec(o.name||'');if(m)return m[1]}return ''}
export function materialContextKey(material,mesh){const part=partName(mesh);if(material.name==='WEB_GlassWindsTexture')return `${material.uuid}/${mesh.uuid}`;if(/^(Wheel|Brake)/.test(part)||part==='Headlights')return `${material.uuid}/${mesh.uuid}`;return ['Headlights','TaillightsTrunk','Taillights','ChargingCover','Body'].includes(part)?`${material.uuid}/${part}`:material.uuid}
export function rebuildPartMaterial(source,mesh){
 const part=partName(mesh);
 if(part==='Headlights')return rebuildHeadlightV09(source,mesh);
 if(source.name==='WEB_WheelTireBump')return rebuildRubberV09(source,mesh);
 if(/^(Wheel|Brake)/.test(part)&&source.name.startsWith('WEB_Wheel'))return rebuildWheelMaterialV09(source,mesh);
 return rebuildRearOpticsV09(source,mesh,part);
}
