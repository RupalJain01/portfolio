import { useEffect, useRef } from 'react'

// Animated "neural network" backdrop: drifting glow + a connected-node canvas.
export default function Background() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, raf, pts
    const init = () => {
      w = c.width = innerWidth; h = c.height = innerHeight
      const n = Math.min(70, Math.floor((w * h) / 22000))
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 }))
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      pts.forEach((p, i) => {
        if (!still) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1 }
        ctx.fillStyle = 'rgba(160,131,255,.7)'; ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill()
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y)
          if (d < 130) { ctx.strokeStyle = `rgba(91,134,255,${0.22 * (1 - d / 130)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke() }
        }
      })
      if (!still) raf = requestAnimationFrame(draw)
    }
    const onResize = () => { init(); if (still) draw() }
    init(); draw()
    addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', onResize) }
  }, [])
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora -left-[10%] -top-[15%] h-[55vw] w-[55vw] bg-blue/60" />
      <div className="aurora -bottom-[20%] -right-[10%] h-[50vw] w-[50vw] bg-violet/60" style={{ animationDelay: '-9s' }} />
      <div className="grid-bg" />
      <canvas ref={ref} className="absolute inset-0" />
    </div>
  )
}
