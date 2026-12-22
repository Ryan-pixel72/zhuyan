import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {dirname} from 'node:path'
import {createHash} from 'node:crypto'
import {setTimeout as delay} from 'node:timers/promises'
const list=Object.entries(JSON.parse(await readFile('assets.json','utf8')))
let index=0,ok=0,failures=0
async function copy(){
  while(index<list.length && failures<10){
    const [p,expected]=list[index++]
    if(!/^\/(rail-images|runtime|hmi-assets)\/[a-z0-9@./_-]+$/i.test(p)||p.includes('..')) throw Error('path')
    for(let i=0;i<3;i++){
      try{
        const response=await fetch('https://zhuyan-hmi.astutecurio16.chatgpt.site'+p,{headers:{'Accept-Encoding':'identity'},redirect:'error',signal:AbortSignal.timeout(60000)})
        if(!response.ok)throw Error('HTTP '+response.status)
        const data=Buffer.from(await response.arrayBuffer())
        if(createHash('sha256').update(data).digest('hex')!==expected)throw Error('Content mismatch')
        await mkdir(dirname('site'+p),{recursive:true})
        await writeFile('site'+p,data)
        if(++ok%200===0)console.log(ok)
        break
      }catch(err){
        if(i===2){console.log('Unavailable',p,err.message);failures++}
        else await delay(1000*(i+1))
      }
    }
  }
}
await Promise.all(Array.from({length:6},copy))
console.log({ok,failures})
if(ok<10)process.exitCode=1
