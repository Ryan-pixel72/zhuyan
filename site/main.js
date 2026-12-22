import {start,dialog} from './demo.js'
import {initWork} from './work.js'

const $=s=>document.querySelector(s)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const nav=[...document.querySelectorAll('.floating a')]
const sections=nav.map(link=>$(link.hash))
const bar=$('.floating')
const update=()=>{
  const end=scrollY+innerHeight>=document.documentElement.scrollHeight-3
  let active=0
  sections.forEach((el,i)=>{
    if(el.getBoundingClientRect().top<innerHeight*.34) active=i
  })
  if(end) active=sections.length-1
  nav.forEach((link,i)=>{
    if(i===active){if(!link.hasAttribute('aria-current'))link.setAttribute('aria-current','location')}
    else link.removeAttribute('aria-current')
  })
  bar.classList.toggle('compact',sections[0].getBoundingClientRect().bottom<innerHeight*.18)
}
let pending=false
function schedule(){
  if(pending)return
  pending=true
  requestAnimationFrame(()=>{pending=false;update()})
}
for(const type of ['scroll','resize','pageshow'])addEventListener(type,schedule,{passive:true})
initWork(motion)
update()

const root=document.documentElement
function deferUntilNear(section, className, margin) {
  const activate=()=>root.classList.remove(className)
  if(!('IntersectionObserver' in window)){activate();return}
  const visible=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting && !dialog.open){activate();visible.disconnect()}
  },{rootMargin:margin})
  visible.observe($(section))
  dialog.addEventListener('close',()=>{
    if(root.classList.contains(className)){visible.unobserve($(section));visible.observe($(section))}
  })
}
deferUntilNear('#contact','contact-away','360px 0px')
function readPortfolio(){
  if(dialog.open)return
  root.classList.remove('intro-only')
  removeEventListener('scroll',readPortfolio)
}
if(location.hash && location.hash!=='#home' || scrollY>0) readPortfolio()
else addEventListener('scroll',readPortfolio,{passive:true})
for(const link of document.querySelectorAll('a[href^="#"]:not([href="#home"])')){
  link.addEventListener('click',readPortfolio,{once:true})
}

$('[data-demo]').addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  start(e.currentTarget)
})
$('.copy').addEventListener('click',async()=>{
  const status=$('.methods small'),email=$('.address')
  try{
    await navigator.clipboard.writeText(email.textContent)
    status.textContent='邮箱已复制'
  }catch{
    const range=document.createRange()
    range.selectNodeContents(email)
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    status.textContent='已选中，请复制'
  }
  setTimeout(()=>status.textContent='',2400)
})
if('IntersectionObserver' in window && !motion.matches){
  const reveal=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue
      target.classList.add('appear')
      reveal.unobserve(target)
    }
  },{threshold:.06})
  document.querySelectorAll('.card, .history details, .methods').forEach((el,i)=>{
    el.style.setProperty('--delay',((i%3)*45)+'ms')
    reveal.observe(el)
  })
}

const light=$('#light')
if(light instanceof HTMLVideoElement){
  let visible=false
  const show=()=>{
    const play=visible&&!document.hidden&&!dialog.open&&!motion.matches
    if(!play){light.pause();return}
    if(!light.src){
      light.src=light.dataset.url
      light.muted=true
      light.playbackRate=.8
    }
    // Stay on the first frame if the device blocks autoplay.
    light.play().catch(()=>{})
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(([e])=>{visible=e.isIntersecting&&e.intersectionRatio>=.18;show()},{threshold:.18}).observe(light)
  }else{visible=true;show()}
  motion.addEventListener?.('change',show)
  document.addEventListener('visibilitychange',show)
  addEventListener('pageshow',show)
  new MutationObserver(show).observe(dialog,{attributes:true,attributeFilter:['open']})
  light.addEventListener('error',()=>{light.hidden=true})
}else{
  const startLight=()=>import('./light.js').then(m=>m.light(light)).catch(()=>{
    light.style.visibility='hidden'
    root.classList.remove('live-light')
  })
  motion.addEventListener?.('change',()=>root.classList.remove('live-light'),{once:true})
  if (motion.matches) root.classList.remove('live-light')
  else if ('IntersectionObserver' in window && location.hash && location.hash!=='#home') {
    const near=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){near.disconnect(); startLight()}
    })
    near.observe(light)
  } else if(!motion.matches) startLight()
}
