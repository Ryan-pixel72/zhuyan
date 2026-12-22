// signoff.svg contains the outlines of the original BT Steinhart Bold wordmark
// re-set with the new copy. Sample the same outline on every browser.
function sample(image, columns, rows) {
  const mask = document.createElement('canvas')
  mask.width = columns * 4
  mask.height = rows * 4
  const ctx = mask.getContext('2d')
  ctx.drawImage(image, 0, 0, mask.width, mask.height)
  return ctx.getImageData(0, 0, mask.width, mask.height).data
}

export async function mount(root) {
  const image = root.querySelector('img')
  image.loading = 'eager'
  await image.decode()
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return root.classList.remove('dots-pending')
  canvas.setAttribute('aria-hidden', 'true')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const pointer = { x:0, y:0, until:0 }
  let width, height, pitch, scale, dots, visible = false, first = true
  let frame = 0, last = 0

  function layout() {
    const nextWidth = root.clientWidth, nextHeight = root.clientHeight
    const ratio = Math.min(devicePixelRatio || 1, 6400 / nextWidth)
    if (!nextWidth || !nextHeight || (width === nextWidth && height === nextHeight && scale === ratio)) return
    width = nextWidth
    height = nextHeight
    scale = ratio
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
    // 4px pitch and 2px diameter on desktop. Keep enough rows for small screens.
    pitch = Math.max(2, Math.round(Math.min(4, image.clientWidth / 300) * scale))
    const cols = Math.round(image.clientWidth * scale / pitch)
    const rows = Math.round(image.clientHeight * scale / pitch)
    // A one-pixel dot centred on a pixel boundary bleeds into its neighbours.
    const align = pitch <= 3 ? .5 : 0
    const left = Math.round((canvas.width - (cols - 1) * pitch) / 2 - align) + align
    const top = Math.round((image.offsetTop + image.clientHeight / 2) * scale - (rows - 1) * pitch / 2 - align) + align
    const pixels = sample(image, cols, rows)
    dots = Array.from({length:8}, () => [])
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const alpha = pixels[((row * 4 + 2) * cols * 4 + col * 4 + 2) * 4 + 3]
        if (!alpha) continue
        const x = left + col * pitch, y = top + row * pitch
        dots[alpha >> 5].push({
          x, y, homeX:x, homeY:y, vx:0, vy:0,
          ease:.04 + Math.random() * .04, recovery:.2 + Math.random() * .2,
          friction:.8 + Math.random() * .15
        })
      }
    }
    if (visible && !document.hidden) draw()
  }

  function wake() {
    if (visible && !frame && !document.hidden && !reduce.matches) frame = requestAnimationFrame(draw)
  }

  function draw(now = performance.now()) {
    cancelAnimationFrame(frame)
    frame = 0
    const initial = first && !reduce.matches
    first = false
    const dt = last ? Math.max(0, Math.min(3, (now - last) * .06)) : 1
    last = now
    const active = now < pointer.until && !reduce.matches
    const range = Math.min(Math.sqrt(3000 * scale), canvas.height * .45)
    const radius = pitch * (width < 720 ? .30 : .25)
    const opacity = width < 720 ? .62 : .4
    let moving = active
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#eee'
    // Batch dots by edge coverage instead of using one fill per particle.
    for (let i = 0; i < dots.length; i++) {
      ctx.globalAlpha = (i + 1) / dots.length * opacity
      ctx.beginPath()
      for (const p of dots[i]) {
        if (initial) {
          p.x = (Math.random() * 1.5 - .25) * canvas.width
          p.y = (Math.random() * 3 - 1) * canvas.height
        }
        if (active) {
          const dx = p.x - pointer.x, dy = p.y - pointer.y
          const distance = Math.hypot(dx, dy)
          if (distance < range) {
            const force = (1 - distance / range) * 150 * (.5 + Math.random()) / (distance || 1)
            p.vx += (dx * force + Math.random() - .5) * dt
            p.vy += (dy * force + Math.random() - .5) * dt
            p.ease = p.recovery
          }
        }
        if (p.x !== p.homeX || p.y !== p.homeY || p.vx || p.vy) {
          const friction = p.friction ** dt, pull = 1 - (1 - p.ease) ** dt
          p.vx *= friction
          p.vy *= friction
          p.x += p.vx * dt + (p.homeX - p.x) * pull
          p.y += p.vy * dt + (p.homeY - p.y) * pull
          if (reduce.matches || Math.abs(p.homeX-p.x) + Math.abs(p.homeY-p.y) + Math.abs(p.vx) + Math.abs(p.vy) < .25) {
            p.x = p.homeX
            p.y = p.homeY
            p.vx = p.vy = 0
          } else moving = true
        }
        ctx.moveTo(p.x + radius, p.y)
        ctx.arc(p.x, p.y, radius, 0, 2 * Math.PI)
      }
      ctx.fill()
    }
    if (moving) wake()
    else last = 0
  }

  function disturb(event) {
    if (!visible || reduce.matches) return
    const box = canvas.getBoundingClientRect()
    pointer.x = (event.clientX - box.left) * scale
    pointer.y = (event.clientY - box.top) * scale
    pointer.until = performance.now() + 100
    wake()
  }

  function sync() {
    if (visible && !document.hidden) {
      draw()
      root.classList.add('dots-ready')
      root.classList.remove('dots-pending')
    } else {
      cancelAnimationFrame(frame)
      frame = last = pointer.until = 0
    }
  }
  layout()
  root.append(canvas)
  canvas.addEventListener('pointermove', disturb, {passive:true})
  canvas.addEventListener('pointerdown', disturb, {passive:true})
  window.addEventListener('resize', layout, {passive:true})
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(root)
  reduce.addEventListener?.('change', sync)
  document.addEventListener('visibilitychange', sync)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  }).observe(root)
}
