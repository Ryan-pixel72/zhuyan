// A shallow, gently folding point surface behind the intro and end of the wall.
// Pre-bake the soft point once so the glow doesn't require a full-screen blur.
export function mountField(canvas, motion) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = 48
  const brush = sprite.getContext('2d')
  const light = brush.createRadialGradient(24,24,0,24,24,24)
  light.addColorStop(0,'#fff')
  light.addColorStop(.11,'#fff')
  light.addColorStop(.18,'rgba(240,240,255,.25)')
  light.addColorStop(.42,'rgba(230,230,255,.12)')
  light.addColorStop(1,'rgba(220,220,255,0)')
  brush.fillStyle = light
  brush.fillRect(0,0,48,48)

  let width, height, step, reach, frame = 0, previous = 0, time = 0
  let px = -500, py = -500, energy = 0
  const visible = new Set()
  const viewer = document.querySelector('.viewer')

  function paint() {
    // The opaque gallery covers most of the fixed field on tall screens.
    const bounds = visible.size === 1 && !motion.matches
      ? visible.values().next().value.getBoundingClientRect() : null
    const top = Math.max(0, bounds?.top ?? 0) - 12
    const bottom = Math.min(height, bounds?.bottom ?? height) + 12
    ctx.clearRect(0,0,width,height)
    const half = width / 2
    const center = height * .53
    const angle = time * .34
    for (let i = -reach; i <= reach; i++) {
      const u = i / reach
      const edge = Math.max(0,1 - u*u*u*u)
      const x0 = u * .54 * Math.min(width + 460, 1880) + Math.sin(angle)*width*.038
      const bend = Math.sin(u * 5.7 - angle)
      const phase = u * 11 + time * .42
      for (let j = -height * .69; j <= height * .69; j += step * .8) {
        const v = j / height
        const wave = Math.cos(phase + v * 3.4 + .62 * Math.sin(5*v - angle))
        const z = .57 * wave + .43 * Math.sin(3.2 * u - 4.8 * v + angle)
        const scale = 1 + z * .13 - .12 * u * u
        const x = half + x0 * scale + bend * 29 + Math.sin(v * 5 + angle + u*2) * 25
        const y = center + j * scale + wave * 13 + bend * 12
        if (x < -8 || x > width+8 || y < top || y > bottom) continue
        const dx = x-px, dy = y-py
        const near = energy * Math.max(0,1-(dx*dx + dy*dy)/26000)
        const intensity = .5 + .5 * Math.cos(phase - v * 3.6 + .64 * wave)
        const bright = intensity ** 3 * (.55 + .45 * Math.sin(phase*.61 - v * 5 + time*.4))
        const size = 7 + 8 * bright + 4 * near
        ctx.globalAlpha = Math.min(.85, edge * (.095 + .065 * wave + .42 * bright + .33*near*near))
        ctx.drawImage(sprite, x - size/2 + dx*near*.07, y - size/2 + dy*near*.07, size, size)
      }
    }
  }
  function draw(now) {
    if (now - previous > 1000/30 - 1) {
      time += Math.min(60,now - previous) / 1000
      previous = now
      energy *= .965
      paint()
    }
    frame = requestAnimationFrame(draw)
  }
  function sync() {
    const active = visible.size && !document.hidden && !viewer.open && !motion.matches
    if (active && !frame) frame = requestAnimationFrame(draw)
    if (!active && frame) {
      cancelAnimationFrame(frame)
      frame = 0
    }
    if (motion.matches) paint()
  }
  function resize() {
    width = canvas.clientWidth
    height = canvas.clientHeight
    if (!width || !height) return
    const ratio = Math.min(devicePixelRatio || 1, 2, 2688/width, 1920/height)
    canvas.width = Math.round(width*ratio)
    canvas.height = Math.round(height*ratio)
    ctx.setTransform(ratio,0,0,ratio,0,0)
    step = Math.max(14, height/76)
    reach = Math.ceil(Math.min(width+460,1880)*.54/step)
    paint()
  }
  resize()
  if (!('IntersectionObserver' in window)) return
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target)
      else visible.delete(entry.target)
    }
    sync()
  })
  document.querySelectorAll('.brief,.outro').forEach(el => observer.observe(el))
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas)
  else addEventListener('resize',resize,{passive:true})
  addEventListener('pointermove', event => {
    if (!frame) return
    px = event.clientX
    py = event.clientY
    energy = 1
  },{passive:true})
  new MutationObserver(sync).observe(viewer,{attributes:true,attributeFilter:['open']})
  document.addEventListener('visibilitychange',sync)
  motion.addEventListener?.('change',sync)
}
