import * as THREE from 'three';

// Art-directed radiance in world angular coordinates, shared by sky, IBL and haze.
// The photographed HDR retains directional luminance detail. This is not a
// physical atmosphere solver, nor a screen-space background/colour overlay.
export const twilightProfile=Object.freeze({
 zenith:'#74718f',upper:'#4f4387',middle:'#927caf',rose:'#d891b2',horizon:'#efb0aa',
 horizonEnd:.018,zenithStart:.010,zenithEnd:.065,
 hdrDetailExponent:.28,cloudOpacity:.65,radianceScale:1
});
export function twilightUniforms(hdr,rotation){return {
 twilightHDR:{value:hdr},twilightYaw:{value:rotation},
 twilightZenith:{value:new THREE.Color(twilightProfile.zenith)},
 twilightUpper:{value:new THREE.Color(twilightProfile.upper)},
 twilightMiddle:{value:new THREE.Color(twilightProfile.middle)},
 twilightRose:{value:new THREE.Color(twilightProfile.rose)},
 twilightHorizon:{value:new THREE.Color(twilightProfile.horizon)},
 twilightScale:{value:twilightProfile.radianceScale},
 twilightCloudOpacity:{value:twilightProfile.cloudOpacity}
}}
export const twilightGLSL=`
uniform sampler2D twilightHDR;
uniform float twilightYaw,twilightScale,twilightCloudOpacity;
uniform vec3 twilightZenith,twilightUpper,twilightMiddle,twilightRose,twilightHorizon;
float twHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float twNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(twHash(i),twHash(i+vec3(1,0,0)),f.x),mix(twHash(i+vec3(0,1,0)),twHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(twHash(i+vec3(0,0,1)),twHash(i+vec3(1,0,1)),f.x),mix(twHash(i+vec3(0,1,1)),twHash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float twFbm(vec3 p){float n=0.,a=.57;for(int i=0;i<4;i++){n+=a*twNoise(p);p=p*2.03+vec3(7.1,2.7,5.9);a*=.47;}return n;}
vec3 sampleTwilightSky(vec3 worldDirection){
 vec3 d=normalize(worldDirection);float c=cos(-twilightYaw),s=sin(-twilightYaw);d.xz=mat2(c,-s,s,c)*d.xz;
 float elevation=max(d.y,0.);
 vec2 uv=vec2(atan(d.z,d.x)/6.283185307+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);
 vec3 hdr=texture2D(twilightHDR,vec2(fract(uv.x),uv.y)).rgb;
 float luminance=max(dot(hdr,vec3(.2126,.7152,.0722)),.001);
 float detail=clamp(pow(luminance/.7,${twilightProfile.hdrDetailExponent}),.72,1.42);
 vec3 base=mix(twilightMiddle,twilightUpper,smoothstep(${twilightProfile.zenithStart},${twilightProfile.zenithEnd},elevation));
 // Broad overhead violet fill, distinct from the low-angle blue twilight band.
 base=mix(base,twilightZenith,smoothstep(.12,.65,elevation));
 vec2 horizontal=normalize(d.xz+vec2(.00001));
 // A broad twilight glow occupies a real world direction, never screen UV.
 float twilightGlow=pow(max(.5+.5*dot(horizontal,normalize(vec2(-.54,-.84))),0.),96.);
 float horizon=1.-smoothstep(.002,${twilightProfile.horizonEnd},elevation);
 vec3 lowSky=mix(twilightHorizon,twilightRose,smoothstep(.001,.010,elevation));
 base=mix(base,lowSky,horizon);
 base*=mix(.42+3.4*twilightGlow,.94,smoothstep(.10,.40,elevation));
 vec3 sky=base*detail*mix(vec3(1.),clamp(hdr/luminance,vec3(.7),vec3(1.4)),.10);
 // Thin, elongated stratus on the celestial sphere: fixed in world direction.
 // Clouds retain the local sky chroma instead of mixing toward neutral grey.
 vec3 p=d*vec3(38.,82.,38.)+vec3(5.3,2.1,8.7);
 float structure=twFbm(p),wisps=twFbm(p*1.9+vec3(4.8,1.2,6.7));
 float coverage=smoothstep(.33,.64,structure)*(.75+.25*wisps);
 float altitude=smoothstep(.001,.008,elevation)*(1.-smoothstep(.22,.38,elevation));
 vec3 cloud=base*mix(vec3(.42,.46,.77),vec3(.82,.82,1.02),wisps);
 sky=mix(sky,cloud,coverage*altitude*twilightCloudOpacity);
 return sky*twilightScale;
}
`;
