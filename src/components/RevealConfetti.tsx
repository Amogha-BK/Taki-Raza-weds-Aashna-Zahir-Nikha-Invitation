import { useEffect, useRef } from 'react'

const COLORS = ['#172b49', '#435674', '#ae8748', '#d5b77d', '#fffcf2', '#c7ab75']
const DURATION = 3500

export default function RevealConfetti() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const context = canvas?.getContext('2d')
    if (!canvas || !context || motion.matches) return

    const { width, height } = canvas.getBoundingClientRect()
    const scale = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
    context.scale(scale, scale)

    const pieces = Array.from({ length: 150 }, (_, index) => {
      const burst = index < 50
      return {
        x: burst ? width / 2 + (Math.random() - 0.5) * 60 : Math.random() * width,
        y: burst ? height * 0.42 : -20 - Math.random() * height * 0.5,
        vx: (Math.random() - 0.5) * (burst ? 9 : 1.2),
        vy: burst ? -4 - Math.random() * 6 : 1.5 + Math.random() * 2,
        width: 5 + Math.random() * 5,
        height: 8 + Math.random() * 7,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.2,
        tilt: Math.random() * Math.PI * 2,
        flutter: 0.05 + Math.random() * 0.12,
        color: COLORS[index % COLORS.length],
        round: Math.random() < 0.22,
      }
    })

    const start = performance.now()
    let previous = start
    let frame = requestAnimationFrame(draw)

    function draw(now: number) {
      if (!context) return
      const elapsed = now - start
      context.clearRect(0, 0, width, height)
      if (elapsed >= DURATION || motion.matches) return
      const step = Math.min((now - previous) / (1000 / 60), 2)
      previous = now
      context.globalAlpha = Math.min(1, (DURATION - elapsed) / 1000)
      for (const piece of pieces) {
        piece.vy = Math.min(piece.vy + 0.07 * step, 3.2)
        piece.vx *= 0.985 ** step
        piece.x += (piece.vx + Math.sin(piece.tilt) * 0.6) * step
        piece.y += piece.vy * step
        piece.rotation += piece.spin * step
        piece.tilt += piece.flutter * step
        context.save()
        context.translate(piece.x, piece.y)
        context.rotate(piece.rotation)
        context.scale(1, Math.cos(piece.tilt))
        context.fillStyle = piece.color
        if (piece.round) {
          context.beginPath()
          context.arc(0, 0, piece.width / 2, 0, Math.PI * 2)
          context.fill()
        } else {
          context.fillRect(-piece.width / 2, -piece.height / 2, piece.width, piece.height)
        }
        context.restore()
      }
      frame = requestAnimationFrame(draw)
    }

    return () => cancelAnimationFrame(frame)
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] mx-auto h-[100dvh] w-full max-w-[430px]" />
}
