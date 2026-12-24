import { useEffect, useRef } from 'react'

const GLYPHS = ['{ }', '</>', '01', 'λ', '()', '=>', '[ ]', '∑']

// Living backdrop: drifting glow, grid, and a code-and-neural network that reacts to the cursor.
export default function Background() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const m = { x: -999, y: -999 }
    let w, h, raf, pts
    const init = () => {
      w = c.width = innerWidth; h = c.height = innerHeight
      const n = Math.min(75, Math.floor((w * h) / 20000))
      pts = Array.from({ length: n }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, g: i % 6 === 0 ? GLYPHS[i % GLYPHS.length] : null }))
    }
    const draw = () => {
      const light = document.documentElement.dataset.theme === 'light'
      const dot = light ? '125,100,190' : '200,184,236', line = light ? '120,84,66' : '214,216,224'
      ctx.clearRect(0, 0, w, h)
      const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 220)
      g.addColorStop(0, `rgba(${line},.16)`); g.addColorStop(1, `rgba(${line},0)`)
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
      ctx.font = '13px monospace'
      pts.forEach((p, i) => {
        if (!still) {
          p.x += p.vx; p.y += p.vy
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1
          const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy)
          if (d < 110) { p.x += (dx / d) * 1.2; p.y += (dy / d) * 1.2 }
        }
        ctx.fillStyle = `rgba(${dot},${p.g ? .55 : .7})`
        if (p.g) ctx.fillText(p.g, p.x, p.y); else { ctx.beginPath(); ctx.arc(p.x, p.y, 1.7, 0, 7); ctx.fill() }
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y)
          if (d < 130) { ctx.strokeStyle = `rgba(${line},${.22 * (1 - d / 130)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke() }
        }
        const dm = Math.hypot(p.x - m.x, p.y - m.y)
        if (dm < 170) { ctx.strokeStyle = `rgba(${dot},${.5 * (1 - dm / 170)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(m.x, m.y); ctx.stroke() }
      })
      if (!still) raf = requestAnimationFrame(draw)
    }
    const onMove = (e) => { m.x = e.clientX; m.y = e.clientY }
    const onResize = () => { init(); if (still) draw() }
    init(); draw()
    addEventListener('resize', onResize); addEventListener('pointermove', onMove)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', onResize); removeEventListener('pointermove', onMove) }
  }, [])
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora -left-[10%] -top-[15%] h-[55vw] w-[55vw] bg-[#8a5f4a]/55" />
      <div className="aurora -bottom-[20%] -right-[10%] h-[50vw] w-[50vw] bg-blue/45" style={{ animationDelay: '-9s' }} />
      <div className="aurora left-[35%] top-[40%] h-[30vw] w-[30vw] bg-violet/25" style={{ animationDelay: '-4s' }} />
      <div className="grid-bg" />
      <canvas ref={ref} className="absolute inset-0" />
    </div>
  )
}
