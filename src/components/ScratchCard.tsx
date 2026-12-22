import { useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'

const BRUSH_RADIUS = 26
const REVEAL_FRACTION = 0.45

export default function ScratchCard({ children, revealed, onReveal }: {
  children: ReactNode
  revealed: boolean
  onReveal: () => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stroke = useRef<{ id: number; x: number; y: number } | null>(null)
  const lastCheck = useRef(0)
  const [started, setStarted] = useState(false)

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { willReadFrequently: true })
    if (!canvas || !context || started || revealed) return

    const paint = () => {
      const { width, height } = canvas.getBoundingClientRect()
      if (!width || !height) return
      const scale = Math.min(window.devicePixelRatio || 1, 3)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)

      const coating = context.createLinearGradient(0, 0, width, height)
      coating.addColorStop(0, '#254231')
      coating.addColorStop(0.55, '#526d58')
      coating.addColorStop(1, '#365540')
      context.fillStyle = coating
      context.fillRect(0, 0, width, height)

      context.fillStyle = 'rgba(250, 248, 244, 0.48)'
      for (let index = 0; index < 53; index++) {
        const x = Math.random() * width
        const y = Math.random() * height
        const radius = index < 7 ? 2.5 : 0.9
        context.beginPath()
        context.arc(x, y, radius, 0, Math.PI * 2)
        context.fill()
      }

      context.strokeStyle = 'rgba(250, 248, 244, 0.45)'
      context.beginPath()
      context.roundRect(7, 7, width - 14, height - 14, 11)
      context.stroke()
      context.font = '600 14px Georgia, serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillStyle = '#faf8f4'
      context.fillText('✧  SCRATCH TO REVEAL  ✧', width / 2, height / 2)
    }

    paint()
    const observer = new ResizeObserver(paint)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [started, revealed])

  function checkCoverage(canvas: HTMLCanvasElement) {
    const pixels = canvas.getContext('2d')?.getImageData(0, 0, canvas.width, canvas.height).data
    if (!pixels) return
    let cleared = 0
    const stride = 32
    for (let alpha = 3; alpha < pixels.length; alpha += stride) {
      if (pixels[alpha] < 128) cleared++
    }
    if (cleared / Math.ceil(pixels.length / stride) >= REVEAL_FRACTION) onReveal()
  }

  function scratch(event: PointerEvent<HTMLCanvasElement>) {
    const canvas = event.currentTarget
    const context = canvas.getContext('2d')
    if (!context) return
    const bounds = canvas.getBoundingClientRect()
    const x = (event.clientX - bounds.left) * canvas.width / bounds.width
    const y = (event.clientY - bounds.top) * canvas.height / bounds.height
    const previous = stroke.current ?? { x, y }
    const scale = canvas.width / bounds.width
    const radius = BRUSH_RADIUS * scale
    const steps = Math.max(1, Math.ceil(Math.hypot(x - previous.x, y - previous.y) / (5 * scale)))

    context.save()
    context.resetTransform()
    context.globalCompositeOperation = 'destination-out'
    for (let step = 1; step <= steps; step++) {
      const brushX = previous.x + (x - previous.x) * step / steps
      const brushY = previous.y + (y - previous.y) * step / steps
      const brush = context.createRadialGradient(brushX, brushY, 0, brushX, brushY, radius)
      brush.addColorStop(0.6, '#000')
      brush.addColorStop(1, 'transparent')
      context.fillStyle = brush
      context.fillRect(brushX - radius, brushY - radius, radius * 2, radius * 2)
    }
    context.restore()
    stroke.current = { id: event.pointerId, x, y }
  }

  return (
    <>
      <div className="relative isolate h-[156px] overflow-hidden rounded-2xl bg-gradient-to-b from-ivory to-card shadow-[0_22px_44px_-18px_rgba(37,66,49,0.45)]">
        <div className="absolute inset-[6px] rounded-xl border border-sage/35" aria-hidden />
        <div className={`absolute inset-0 flex flex-col items-center justify-center ${revealed ? 'scratch-date-revealed' : ''}`} aria-hidden={!revealed}>
          {children}
        </div>
        <canvas
          ref={canvasRef}
          aria-hidden
          className={`absolute inset-0 h-full w-full touch-none cursor-grab active:cursor-grabbing ${revealed ? 'scratch-coating-revealed pointer-events-none' : ''}`}
          onPointerDown={(event) => {
            if (stroke.current || event.button !== 0) return
            event.currentTarget.setPointerCapture(event.pointerId)
            setStarted(true)
            scratch(event)
          }}
          onPointerMove={(event) => {
            if (stroke.current?.id !== event.pointerId || revealed) return
            scratch(event)
            if (performance.now() - lastCheck.current >= 120) {
              lastCheck.current = performance.now()
              checkCoverage(event.currentTarget)
            }
          }}
          onPointerUp={(event) => {
            if (stroke.current?.id !== event.pointerId) return
            stroke.current = null
            if (!revealed) checkCoverage(event.currentTarget)
          }}
          onLostPointerCapture={() => { stroke.current = null }}
        />
        {!started && !revealed && (
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="scratch-sheen absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            <svg className="scratch-hint absolute bottom-5 left-1/2 -ml-2.5 size-5 text-ivory" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.6a5 5 0 0 1-3.9-1.9L4.6 15a1.5 1.5 0 0 1 2.3-1.9L9 15" />
            </svg>
          </div>
        )}
      </div>
      <button type="button" disabled={revealed} onClick={onReveal} className="sr-only focus:not-sr-only focus:mt-3">
        Reveal wedding date
      </button>
    </>
  )
}
