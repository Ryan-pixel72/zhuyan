// Scroll snapping is native on touch and trackpads. Mouse dragging stays on
// the strip, leaving page scroll and normal link activation untouched.
export function initWork(motion){
  const work=document.querySelector('#work')
  const rail=work.querySelector('#rail')
  const cards=[...rail.children]
  const prev=work.querySelector('.prev'),next=work.querySelector('.next')
  const progress=work.querySelector('.track span')
  const toggle=work.querySelector('.switch'),reset=work.querySelector('.reset')
  const shortcuts=[...document.querySelectorAll('.directory a')]
  let row=cards,expanded=false,category='',drag=null
  const behavior=()=>motion.matches?'auto':'smooth'
  const step=()=>row.length>1?row[1].offsetLeft-row[0].offsetLeft:rail.clientWidth
  function measure(){
    if(expanded)return
    const width=rail.scrollWidth,visible=rail.clientWidth
    const left=Math.min(Math.max(0,rail.scrollLeft),width-visible)
    prev.disabled=left<=1
    next.disabled=width-visible-left<=1
    progress.style.width=100*visible/width+'%'
    progress.style.transform='translateX('+100*left/visible+'%)'
  }
  const slide=dir=>rail.scrollBy({left:dir*step(),behavior:behavior()})
  prev.onclick=()=>slide(-1)
  next.onclick=()=>slide(1)
  rail.addEventListener('scroll',measure,{passive:true})
  addEventListener('resize',measure)
  rail.addEventListener('keydown',e=>{
    if(expanded||!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    const dir=e.key==='ArrowLeft'?-1:1
    const i=row.indexOf(e.target.closest('.card'))
    if(i<0){slide(dir);return}
    const card=row[i+dir]
    if(!card)return
    card.focus({preventScroll:true})
    rail.scrollTo({left:(i+dir)*step(),behavior:behavior()})
  })
  rail.addEventListener('dragstart',e=>e.preventDefault())
  rail.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&!e.button&&!expanded)
      drag={x:e.clientX,left:rail.scrollLeft,id:e.pointerId}
  })
  rail.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id||!e.buttons)return
    const dx=drag.x-e.clientX
    if(!rail.hasPointerCapture(e.pointerId)){
      if(Math.abs(dx)<6)return
      rail.setPointerCapture(e.pointerId)
      rail.classList.add('dragging')
    }
    rail.scrollLeft=drag.left+dx
  })
  function stop(){
    if(!drag)return
    drag=null
    if(!rail.classList.contains('dragging'))return
    const target=Math.round(rail.scrollLeft/step())*step()
    rail.classList.remove('dragging')
    rail.scrollTo({left:target,behavior:behavior()})
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(type,stop)
  rail.addEventListener('pointerleave',()=>{if(drag&&!rail.classList.contains('dragging'))drag=null})
  function view(key,grid=false){
    const shortcut=shortcuts.find(a=>a.dataset.category===key)
    category=shortcut?key:''
    expanded=grid
    work.classList.toggle('expanded',grid)
    toggle.setAttribute('aria-expanded',String(grid))
    toggle.querySelector('.switch-label').textContent=grid?'横向浏览':'全部作品'
    reset.hidden=!category
    if(category)reset.textContent=shortcut.lastChild.textContent.trim()+' ×'
    row=cards.filter(card=>{
      card.hidden=!!category&&!card.dataset.tags.split(' ').includes(category)
      return !card.hidden
    })
    reset.setAttribute('aria-label','取消分类筛选')
    rail.scrollLeft=0
    measure()
  }
  toggle.onclick=()=>{
    view('',!expanded)
    work.scrollIntoView({block:'start',behavior:'instant'})
  }
  reset.onclick=()=>{view('');toggle.focus({preventScroll:true})}
  document.querySelectorAll('a[href="#work"]').forEach(a=>a.addEventListener('click',e=>{
    if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey)view(a.dataset.category||'')
  }))

  // Keep the chosen card when returning from its detail page.
  const key='zy:last-project'
  rail.addEventListener('click',e=>{
    const card=e.target.closest('.card')
    if(!card||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    const state={category,expanded,path:card.pathname,left:rail.scrollLeft,top:card.getBoundingClientRect().top}
    try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}
  })
  let saved
  try{
    saved=JSON.parse(sessionStorage.getItem(key))
    sessionStorage.removeItem(key)
  }catch{}
  const fromDetail=saved&&location.hash==='#work'&&document.referrer===location.origin+saved.path
  const back=performance.getEntriesByType('navigation')[0]?.type==='back_forward'
  const card=cards.find(c=>c.pathname===saved?.path)
  if(card&&(back||fromDetail)){
    view(saved.category,saved.expanded)
    rail.scrollLeft=saved.left
    if(saved.expanded){
      addEventListener('pageshow',()=>{
        window.scrollBy({top:card.getBoundingClientRect().top-saved.top,behavior:'instant'})
      },{once:true})
    }
  }else measure()

  const cockpit=document.querySelector('#cockpit')
  const compact=matchMedia('(pointer:coarse) and (max-width: 950px)')
  const load=(card,priority='auto')=>{
    if(cockpit.open)return
    const img=card.querySelector('.art img')
    const emblem=card.querySelector('.emblem')
    if(emblem.dataset.src){
      emblem.src=emblem.dataset.src
      delete emblem.dataset.src
    }
    const original=img.dataset.src
    if(!original)return
    const mobile=compact.matches && img.dataset.mobile && img.clientWidth<=360
    const src=mobile?img.dataset.mobile:original
    if(img.getAttribute('src')===src)return
    img.fetchPriority=priority
    img.onerror=()=>{img.onerror=null;img.src=original+'?retry=1'}
    img.src=src
    if(!mobile) delete img.dataset.src
  }
  if(!('IntersectionObserver' in window)){cards.forEach(c=>load(c));return}
  const images=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting&&!cockpit.open){
      load(target)
      images.unobserve(target)
    }
  },{rootMargin:'240px 0px'})
  let primed=false
  function prime(){
    if(primed||cockpit.open)return
    primed=true
    cards.forEach(el=>images.observe(el))
    preloadNext()
  }
  function preloadNext(){
    if(expanded||cockpit.open)return
    const width=step(),from=Math.max(0,Math.floor(rail.scrollLeft/width))
    const count=Math.ceil(rail.clientWidth/width)
    row.slice(from,from+count).forEach((el,i)=>{
      load(el,i===0?'high':'auto')
    })
  }
  // No competition with the hero until intent or the first vertical scroll.
  const near=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting&&!cockpit.open){prime();near.disconnect()}
  },{rootMargin:'0px 0px -8px 0px'})
  near.observe(work)
  cockpit.addEventListener('close',()=>{
    if(!primed){near.unobserve(work);near.observe(work)}
    else cards.forEach(c=>{images.unobserve(c);images.observe(c)})
  })
  compact.addEventListener?.('change',()=>{
    if(primed)cards.forEach(c=>images.observe(c))
  })
  document.querySelectorAll('a[href="#work"]').forEach(a=>a.addEventListener('click',prime))
  rail.addEventListener('scroll',()=>{if(primed)preloadNext()},{passive:true})
}
