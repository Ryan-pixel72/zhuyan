const $ = (selector, parent = document) => parent.querySelector(selector)
const dialog=$('#cockpit'), demo=$('.demo'), progress=$('.cockpit-progress',demo)
const status=$('[role=status]',progress), retry=$('button',progress)
const tip=$('.cockpit-tip',demo), loadVehicle=$('.vehicle-load',dialog)
const hintKey='zy-cockpit-interacted-v1'
let iframe, timer, restore, openedAt, vehicleVisible, activated, ready
let learned=false
try { learned=localStorage.getItem(hintKey)==='1' } catch {}

function guide() {
  if(learned) return
  tip.hidden=false
  // Remember real use only. Closing without trying a control keeps the hint.
  const doc=iframe.contentDocument
  const dismiss=()=>{
    tip.hidden=true
    learned=true
    try { localStorage.setItem(hintKey,'1') } catch {}
    doc.removeEventListener('pointerdown',dismiss,true)
    doc.removeEventListener('click',dismiss,true)
  }
  doc.addEventListener('pointerdown',dismiss,true)
  doc.addEventListener('click',dismiss,true)
}
function onDemand() {
  const link=navigator.connection
  return matchMedia('(pointer: coarse), (max-width: 900px)').matches ||
    link?.saveData || ['slow-2g','2g','3g'].includes(link?.effectiveType) ||
    link?.downlink<3 || link?.rtt>=350 || performance.now()-openedAt>2200
}
function activate() {
  if(!ready || activated || !vehicleVisible) return
  activated=true
  loadVehicle.hidden=true
  iframe.contentWindow.postMessage('hmi:start-vehicle-download',location.origin)
  iframe.contentWindow.postMessage('hmi:activate-vehicle',location.origin)
}
function offline() {
  if(!iframe || ready) return
  clearTimeout(timer)
  status.textContent='网络已断开，连接后可重试'
  retry.hidden=false
}
function dispose() {
  clearTimeout(timer)
  iframe?.contentWindow?.postMessage('hmi:dispose',location.origin)
  iframe?.remove()
  iframe=null
  loadVehicle.hidden=tip.hidden=retry.hidden=true
  activated=ready=false
}
function connect() {
  dispose()
  vehicleVisible=true
  openedAt=performance.now()
  progress.hidden=false
  status.textContent='正在打开座舱…'
  iframe=document.createElement('iframe')
  iframe.title='智能座舱交互原型'
  iframe.allowFullscreen=true
  iframe.src='/zhuyan/hmi/?mode=single&capture&preview&controlsFirst&v=cockpit-34'
  demo.append(iframe)
  if(navigator.onLine===false) return offline()
  timer=setTimeout(()=>{
    status.textContent='网络较慢，正在加载座舱控件…'
    timer=setTimeout(()=>{retry.hidden=false},10000)
  },5000)
}
function start(opener) {
  if (dialog.open) return
  if (!dialog.showModal) {location.href='/zhuyan/hmi/'; return}
  restore=opener||document.activeElement
  dialog.showModal()
  document.documentElement.classList.add('showing')
  connect()
}
window.addEventListener('message',e=>{
  if (!iframe || e.source!==iframe.contentWindow || e.origin!==location.origin) return
  if (e.data==='hmi:vehicle-visible' || e.data==='hmi:vehicle-hidden') {
    vehicleVisible=e.data==='hmi:vehicle-visible'
    loadVehicle.hidden=!ready || !vehicleVisible || activated
  }
  if (e.data==='hmi:interface-ready' && !ready) {
    clearTimeout(timer)
    ready=true
    progress.hidden=true
    iframe.classList.add('ready')
    guide()
    if(!onDemand()) activate()
    loadVehicle.hidden=activated || !vehicleVisible
  }
})
window.addEventListener('offline',offline)
window.addEventListener('online',()=>{if(dialog.open && !ready && !retry.hidden) connect()})
retry.onclick=connect
loadVehicle.onclick=activate
$('.close',dialog).onclick=()=>dialog.close()
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
dialog.addEventListener('close',()=>{
  document.documentElement.classList.remove('showing')
  dispose()
  restore?.focus({preventScroll:true})
  restore=null
})

export { start, dialog }
