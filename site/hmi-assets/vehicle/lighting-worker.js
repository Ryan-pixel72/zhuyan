import { decodeVehicleGzip, readExactVehicleBytes } from './vehicle-download-v4.js';

// Decode the original half-float texels off the interaction thread. Delta planes
// compress the mostly identical sky and ground across the four photographic probes.
self.onmessage=async()=>{
  try{
    const read=async name=>{
      const r=await fetch(new URL(name,import.meta.url));
      if(!r.ok)throw Error('无法读取 '+name);
      return r;
    };
    const keys=['env','base','wheel','paint'];
    const [meta, ...files]=await Promise.all([
      read('ibl.json').then(response=>response.json()),
      ...keys.map(key=>readExactVehicleBytes('ibl-'+key+'.f16.gz'))
    ]);
    if(meta.encoding!=='rgba16-delta-planes-v1')throw Error('光照缓存版本不匹配');
    const arrays={};
    for(const [i,key] of keys.entries()){
      const {w,h,parent}=meta.targets[key],size=w*h;
      const payload=files[i];
      const packed=new Uint8Array(payload.byteLength===size*8?payload:await decodeVehicleGzip(payload));
      if(packed.length!==size*8)throw Error('光照数据不完整');
      const dst=new Uint16Array(size*4),base=arrays[parent];
      for(let c=0;c<4;c++){
        const lo=2*c*size,hi=lo+size;let v=0;
        for(let p=0,j=c;p<size;p++,j+=4){
          v=(v+packed[lo+p]+(packed[hi+p]<<8))&65535;
          dst[j]=v+(base?base[j]:0);
        }
      }
      arrays[key]=dst;
    }
    self.postMessage({meta,arrays},keys.map(k=>arrays[k].buffer));
  }catch(error){self.postMessage({error:error.message});}
};
