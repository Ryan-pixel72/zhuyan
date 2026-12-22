import { mountField } from './field.js'

const motion = matchMedia('(prefers-reduced-motion: reduce)')
const header = document.querySelector('header')
const topLink = header.querySelector('.detail-top')
function syncHeader() {
  topLink.hidden = scrollY < 120
  header.classList.toggle('scrolled', !topLink.hidden)
}
syncHeader()
addEventListener('scroll', syncHeader, {passive:true})
addEventListener('pageshow', syncHeader)

const viewer = document.querySelector('.viewer')
const main = document.querySelector('main')
const gallery = document.querySelector('.gallery')
const toggle = gallery.querySelector('.gallery-toggle')
const canHover = matchMedia('(any-hover: hover) and (any-pointer: fine)')
let paused = false
const originals = [...gallery.querySelectorAll('.frame:not([data-wrap])')]
const rows = [...gallery.querySelectorAll('.lane')]
const controllers = new Map()
// In an active document WebKit can request the full img srcset during
// cloneNode, before it sees the surrounding picture's mobile source.
const copyDocument = document.createElement('template').content.ownerDocument
const speed = 50 // CSS px/s, independent of screen size and refresh rate
const focusSelector = CSS.supports('selector(:focus-visible)') ? ':focus-visible' : ':focus'

// Give the first screen priority until ready or the first scroll.
const pending = new Set()
const phone = matchMedia('(max-width:749.98px)')
const previewSelector = 'picture source + img, img[data-preview]'
const readyPreviews = new WeakMap()
let loading = document.readyState !== 'complete'
let refineTimer, inView
// On a 3x phone a 283px tile can otherwise jump from 736px to the
// 1920px original. Paint the whole visible wall before fetching those.
function scheduleRefine() {
  clearTimeout(refineTimer)
  if (!loading && !document.hidden && !viewer.open) refineTimer = setTimeout(refine, 450)
}
function refine() {
  if (document.hidden || viewer.open) return
  const upgrades = []
  for (const img of gallery.querySelectorAll(previewSelector)) {
    if (phone.matches) {
      const r = img.getBoundingClientRect()
      if (!r.width || r.top >= innerHeight || r.bottom <= 0 || r.left > innerWidth - r.width / 4 || r.right < r.width / 4) continue
      if (!img.complete) return // its load event reschedules this pass
    }
    upgrades.push(img)
  }
  for (const img of upgrades) {
    inView?.unobserve(img)
    if (img.complete && img.currentSrc) readyPreviews.set(img, img.currentSrc)
    img.fetchPriority = 'low'
    if (img.hasAttribute('data-preview')) {
      img.srcset = img.dataset.srcset
      delete img.dataset.preview
    } else img.parentElement.querySelector('source').remove()
  }
}
gallery.addEventListener('load', e => {
  if (e.target.matches(previewSelector)) scheduleRefine()
}, true)
addEventListener('scroll', scheduleRefine, {passive:true})
document.addEventListener('visibilitychange', scheduleRefine)
viewer.addEventListener('close', scheduleRefine)
function flush() {
  if (!loading) return
  loading = false
  pending.forEach(img => loadFrame(img, 'low'))
  pending.clear()
  scheduleRefine()
}
if (loading) {
  addEventListener('load', flush, { once: true })
  addEventListener('scroll', flush, { once: true, passive: true })
  setTimeout(flush, 2200)
}
// Size each request for its rendered frame, including tall boards. Clones
// resolve to the same URL. Distant rows have no active image sources.
function loadFrame(img, priority, rect = img.getBoundingClientRect()) {
  if (!img.dataset.srcset) return
  if (loading && priority === 'low' && (rect.top >= innerHeight || rect.bottom <= 0 || rect.right <= 0 || rect.left >= innerWidth)) {
    pending.add(img)
    return
  }
  const size = Math.ceil(rect.width) + 'px'
  if (img.sizes !== size) img.sizes = size
  if (img.srcset) return
  img.fetchPriority = priority
  if (phone.matches && img.dataset.srcset.includes(',')) {
    img.dataset.preview = ''
    img.srcset = img.dataset.srcset.split(',')[0]
    inView?.observe(img)
  } else img.srcset = img.dataset.srcset
}
function prepareRow(row) {
  const box = row.getBoundingClientRect()
  const active = box.top < innerHeight && box.bottom > 0
  for (const img of row.querySelectorAll('img[data-srcset]')) {
    const r = img.getBoundingClientRect()
    if (r.right < box.left-100 || r.left > box.right+100) continue
    loadFrame(img, active && r.left < box.right && r.right > box.left ? 'high' : 'low', r)
  }
}
main.addEventListener('error', event => {
  const img = event.target
  const link = img.closest('.frame, .study-art')
  if (!link || img.tagName !== 'IMG' || img.src === link.href) return
  inView?.unobserve(img)
  img.closest('picture')?.querySelector('source')?.remove()
  delete img.dataset.preview
  img.removeAttribute('data-srcset')
  img.removeAttribute('srcset')
  img.src = link.href
}, true)

// One translation for two identical sets. Each complete set includes its last
// gap. The second set takes the exact position of the first at the seam.
function mountRow(row, index) {
  const belt = row.firstElementChild
  const set = belt.firstElementChild
  const sign = row.dataset.direction === 'left' ? 1 : -1
  let animation, period, drag, ahead, visible = false, hovered = false, suppressClick = false
  // A viewport observer can't look past overflow:clip on Safari. While a
  // lane is on screen, fetch its next tile about two seconds before entry.
  function watchEdges() {
    if (!visible || !('IntersectionObserver' in window)) return
    ahead ??= new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) loadFrame(e.target, loading ? 'low' : 'auto')
    }, {root:row, rootMargin:'0px 100px'})
    for (const img of row.querySelectorAll('img[data-srcset]:not([srcset])')) ahead.observe(img)
  }
  const sync = () => {
    if (!animation) return
    if (paused || hovered || !visible || document.hidden || viewer.open || drag || row.classList.contains('focused')) animation.pause()
    else animation.play()
  }
  function prepare() {
    if (!belt.animate || motion.matches) {
      animation?.cancel()
      animation = null
      if (belt.children.length > 1) belt.lastElementChild.remove()
      row.classList.remove('loop')
      return
    }
    if (!row.classList.contains('loop')) {
      const copy = copyDocument.importNode(set, true)
      copy.setAttribute('aria-hidden','true')
      for (const link of copy.children) link.tabIndex = -1
      belt.append(copy)
      row.classList.add('loop')
      watchEdges()
    }
  }
  function layout() {
    if (!row.classList.contains('loop')) return
    if (!animation) row.scrollLeft = 0
    const width = set.getBoundingClientRect().width
    if (!width || (animation && Math.abs(period - width) < .01)) return
    // Align the first pair in landscape and a single frame on narrow screens.
    const first = set.firstElementChild.getBoundingClientRect()
    const second = set.children[1].getBoundingClientRect()
    const pair = second.right - first.left
    const inset = (row.clientWidth - (pair < row.clientWidth * .88 ? pair : first.width)) / 2
    const phase = animation ? animation.currentTime * speed / (1000 * period)
      : (1 - sign * (inset / width - (index % 2 ? .09 : 0))) % 1
    animation?.cancel()
    period = width
    animation = belt.animate(
      [{transform:'translateX(0)'},{transform:'translateX(-50%)'}],
      { duration: period / speed * 1000, iterations: Infinity, easing:'linear', direction:sign > 0 ? 'normal' : 'reverse' }
    )
    animation.currentTime = phase * period * 1000 / speed
    sync()
  }
  row.addEventListener('focusin', event => {
    if (!animation || !event.target.matches(focusSelector)) return
    const tile = event.target.getBoundingClientRect()
    const start = set.getBoundingClientRect().left
    // Keep the focused original visible, even at the start of a reversed loop.
    const position = Math.max(.01, tile.left - start + (tile.width - row.clientWidth) / 2)
    row.classList.add('focused')
    row.scrollLeft = 0
    animation.pause()
    animation.currentTime = ((period + sign * position) % period) / speed * 1000
  })
  row.addEventListener('focusout', () => {
    row.classList.remove('focused')
    queueMicrotask(sync)
  })
  // Only hover-capable pointers stop a lane. A tap or swipe on a hybrid
  // device should release the lane when the gesture ends.
  row.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch' || !canHover.matches) return
    hovered = true
    sync()
  })
  row.addEventListener('pointerdown', event => {
    suppressClick = false
    if (!animation || event.button !== 0 || !event.isPrimary) return
    drag = {id:event.pointerId, x:event.clientX, time:animation.currentTime}
    sync()
  })
  row.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId || !animation) return
    const dx = event.clientX - drag.x
    if (!suppressClick && Math.abs(dx) < 6) return
    if (!suppressClick) {
      suppressClick = true
      row.classList.add('dragging')
      row.setPointerCapture(event.pointerId)
    }
    const duration = period * 1000 / speed
    animation.currentTime = ((drag.time - sign * dx * 1000 / speed) % duration + duration) % duration
  })
  function release(event) {
    if (drag?.id !== event.pointerId) return
    row.classList.remove('dragging')
    drag = null
    sync()
  }
  row.addEventListener('pointerup',release)
  row.addEventListener('pointercancel',release)
  row.addEventListener('lostpointercapture',release)
  row.addEventListener('pointerleave', event => {
    if (hovered && event.pointerType !== 'touch') {
      hovered = false
      sync()
    }
    if (!row.hasPointerCapture(event.pointerId)) release(event)
  })
  row.addEventListener('click', event => {
    if (suppressClick && event.detail) event.preventDefault()
  })
  return {prepare, layout, sync, show(on) {
    visible = on
    sync()
    if (on) {
      prepareRow(row)
      watchEdges()
    } else ahead?.disconnect()
  }}
}

rows.forEach((row,index) => controllers.set(row,mountRow(row,index)))
const sync = () => controllers.forEach(c => c.sync())
toggle.addEventListener('click', () => {
  paused = !paused
  toggle.toggleAttribute('data-paused', paused)
  toggle.querySelector('span').textContent = paused ? '继续滚动' : '暂停滚动'
  toggle.querySelector('path').setAttribute('d', paused ? 'M5 3 17 10 5 17Z' : 'M7 4v12M13 4v12')
  sync()
})
const layout = () => {
  toggle.hidden = motion.matches || !Element.prototype.animate
  // Insert all loop copies before measuring the first row.
  controllers.forEach(c => c.prepare())
  controllers.forEach(c => c.layout())
  for (const row of rows) {
    const b = row.getBoundingClientRect()
    if (b.top < innerHeight + 80 && b.bottom > -80) prepareRow(row)
  }
  scheduleRefine()
}
layout()
const video = gallery.querySelector('video[data-poster]')
if ('IntersectionObserver' in window) {
  // A preview can have finished loading offscreen. Promote it when the
  // moving lane brings it into view even if no other image has loaded.
  inView = new IntersectionObserver(entries => {
    if (entries.some(e => e.intersectionRatio >= .25)) scheduleRefine()
  }, {threshold:.25})
  const observer = new IntersectionObserver(entries => {
    for (const e of entries) controllers.get(e.target).show(e.isIntersecting)
  }, {rootMargin:'80px 0px'})
  rows.forEach(row => observer.observe(row))
  let near, distance = 180
  function preload(entries) {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue
      if (target === video) {
        video.poster = video.dataset.poster
        near.unobserve(video)
      } else loadFrame(target,'low')
    }
  }
  function watchFrames() {
    near?.disconnect()
    inView.disconnect()
    gallery.querySelectorAll(previewSelector).forEach(img => inView.observe(img))
    // Include the edges of clipped tracks on browsers supporting scrollMargin.
    near = new IntersectionObserver(preload, {rootMargin:distance+'px 0px',scrollMargin:'0px 120px'})
    gallery.querySelectorAll('img[data-srcset]').forEach(img => near.observe(img))
    if (video && !video.poster) near.observe(video)
  }
  watchFrames()
  // Only expand the buffer once the visitor is actually browsing the wall.
  addEventListener('scroll', () => {
    distance = 380
    watchFrames()
  }, {once:true, passive:true})
  // Also register loop copies made when reduced motion is turned off.
  motion.addEventListener?.('change', () => queueMicrotask(watchFrames))
} else {
  controllers.forEach(c => c.show(true))
  gallery.querySelectorAll('img[data-srcset]').forEach(img => loadFrame(img,'low'))
  if (video) video.poster = video.dataset.poster
}
addEventListener('resize',layout,{passive:true})
motion.addEventListener?.('change', layout)
document.addEventListener('visibilitychange', sync)
addEventListener('pageshow', sync)

// Images in the viewer follow the original order, never the loop copies.
const space = viewer.querySelector('.image-space')
const source = viewer.querySelector('.original')
const name = viewer.querySelector('.image-name')
const counter = viewer.querySelector('.counter')
let current = 0, touch
function display(index) {
  current = (index + originals.length) % originals.length
  const link = originals[current]
  const image = new Image()
  image.alt = link.getAttribute('aria-label').replace(/^查看完整画板 · /,'')
  image.draggable = false
  image.onload = () => {
    if (image.isConnected) {
      space.querySelector('.placeholder')?.remove()
      space.removeAttribute('aria-busy')
      syncZoom()
    }
  }
  image.onerror = () => {
    if (!image.isConnected) return
    space.removeAttribute('aria-busy')
    name.textContent = '图片加载失败，请尝试查看原图'
  }
  space.classList.remove('zoomed')
  space.setAttribute('aria-busy','true')
  space.replaceChildren(image)
  const preview = [...main.querySelectorAll('.study-view:not([hidden]):not(.is-detail) img, .frame img')].find(el =>
    ((el.complete && el.naturalWidth) || readyPreviews.has(el)) && el.closest('a').href === link.href)
  if (preview) {
    const placeholder = new Image()
    placeholder.alt = ''
    placeholder.className = 'placeholder'
    placeholder.src = preview.complete && preview.naturalWidth ? preview.currentSrc : readyPreviews.get(preview)
    space.append(placeholder)
  }
  image.fetchPriority = 'high'
  source.href = image.src = link.href
  name.textContent = image.alt
  counter.textContent = (current + 1) + ' / ' + originals.length
}
function syncZoom() {
  const image = space.querySelector('img')
  if (!image) return
  const canZoom = image.naturalWidth > space.clientWidth || image.naturalHeight > space.clientHeight
  image.classList.toggle('zoomable', canZoom)
  if (!canZoom) space.classList.remove('zoomed')
}
addEventListener('resize',syncZoom,{passive:true})
main.addEventListener('click', event => {
  const link = event.target.closest('.frame, .study-art')
  if (!link || !viewer.showModal || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const index = originals.findIndex(a => a.href === link.href)
  viewer.showModal()
  document.documentElement.classList.add('viewing')
  display(index)
  sync()
})
viewer.addEventListener('close', () => {
  document.documentElement.classList.remove('viewing')
  space.replaceChildren()
  sync()
})
viewer.querySelector('.close').onclick = () => viewer.close()
viewer.querySelector('.prev').onclick = () => display(current - 1)
viewer.querySelector('.next').onclick = () => display(current + 1)
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') display(current - 1)
  if (event.key === 'ArrowRight') display(current + 1)
})
space.addEventListener('click', event => {
  const img = event.target
  if (!img.classList.contains('zoomable')) return
  const bounds = img.getBoundingClientRect()
  const scale = Math.max(img.naturalWidth / bounds.width, img.naturalHeight / bounds.height)
  if (!space.classList.toggle('zoomed')) return
  space.scrollLeft = (event.clientX - bounds.left - bounds.width / 2) * scale + (img.naturalWidth - space.clientWidth) / 2
  space.scrollTop = (event.clientY - bounds.top - bounds.height / 2) * scale + (img.naturalHeight - space.clientHeight) / 2
})
space.addEventListener('touchstart', event => {
  touch = !space.classList.contains('zoomed') && event.touches.length === 1 ? event.touches[0] : null
}, {passive:true})
space.addEventListener('touchend', event => {
  if (!touch) return
  const dx = event.changedTouches[0].clientX - touch.clientX
  const dy = event.changedTouches[0].clientY - touch.clientY
  if (Math.abs(dx) > Math.max(48, Math.abs(dy)*1.3)) display(current + (dx < 0 ? 1 : -1))
  touch = null
}, {passive:true})

mountField(document.querySelector('#constellation'), motion)
