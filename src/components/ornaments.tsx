import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import peony from '../assets/peony.webp'

/* ---------- Pearls ---------- */
export function Pearl({ size = 6, glow = false, className = '' }: { size?: number; glow?: boolean; className?: string }) {
  return <span aria-hidden className={`pearl ${glow ? 'pearl-glow' : ''} ${className}`} style={{ width: size, height: size }} />
}

/* ---------- Leaf glyph ---------- */
const LEAF = 'M0 0C5-7 15-7 22 0C15 7 5 7 0 0Z'

function SageLeaf({ flip = false }: { flip?: boolean }) {
  return (
    <svg width="22" height="10" viewBox="-1 -6 26 12" aria-hidden style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
      <g transform="translate(24 0) rotate(180)">
        <path d={LEAF} transform="rotate(-14) scale(.9)" fill="#8fa08f" />
        <path d={LEAF} transform="translate(6 1) rotate(18) scale(.6)" fill="#6f8271" />
        <path d="M0 0 L21 0" stroke="#6f8271" strokeWidth=".5" transform="rotate(-14) scale(.9)" opacity=".6" />
      </g>
    </svg>
  )
}

function Hair({ w = 'w-14' }: { w?: string }) {
  return <span aria-hidden className={`h-px ${w} bg-gradient-to-r from-transparent via-sage/45 to-sage/45`} />
}
function HairR({ w = 'w-14' }: { w?: string }) {
  return <span aria-hidden className={`h-px ${w} bg-gradient-to-l from-transparent via-sage/45 to-sage/45`} />
}

export function LeafPearlDivider({ className = '', wide = false }: { className?: string; wide?: boolean }) {
  const w = wide ? 'w-20' : 'w-14'
  return (
    <div className={`flex items-center justify-center gap-1.5 ${className}`} aria-hidden>
      <Hair w={w} />
      <SageLeaf />
      <Pearl size={7} />
      <SageLeaf flip />
      <HairR w={w} />
    </div>
  )
}

export function BotanicalDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-1.5 ${className}`} aria-hidden>
      <Hair w="w-16" />
      <Pearl size={4} />
      <SageLeaf />
      <Pearl size={8} />
      <SageLeaf flip />
      <Pearl size={4} />
      <HairR w="w-16" />
    </div>
  )
}

export function BowDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden>
      <Hair w="w-16" />
      <svg width="30" height="14" viewBox="0 0 30 14" fill="none" stroke="#6f8271" strokeWidth="1" strokeLinecap="round">
        <path d="M15 7C11 2 5 1 4 4s4 5 11 3" fill="#6f8271" fillOpacity=".18" />
        <path d="M15 7c4-5 10-6 11-3s-4 5-11 3" fill="#6f8271" fillOpacity=".18" />
        <path d="M15 7l-5 6M15 7l5 6" />
        <circle cx="15" cy="7" r="1.6" fill="#6f8271" />
      </svg>
      <HairR w="w-16" />
    </div>
  )
}

export function DiamondDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden>
      <Hair w="w-12" />
      <span className="h-1 w-1 rotate-45 bg-sage/40" />
      <span className="h-2 w-2 rotate-45 border border-sage/70" />
      <span className="h-1 w-1 rotate-45 bg-sage/40" />
      <HairR w="w-12" />
    </div>
  )
}

/* ---------- Blind-embossed botanical branch ---------- */
const BRANCH_LEAVES: [number, number, number, number][] = [
  [26, 166, -120, 1.1], [30, 160, -20, 1],
  [40, 140, -125, 1.15], [46, 134, -10, 1.05],
  [56, 116, -130, 1.1], [64, 110, -5, 1],
  [76, 96, -140, 1], [86, 90, 0, 1],
  [100, 76, -145, 0.95], [110, 70, -10, 0.9],
  [128, 56, -150, 0.85], [138, 50, -20, 0.8],
  [156, 38, -155, 0.7], [166, 32, -25, 0.65],
  [184, 20, -160, 0.55],
]

function Rosette({ x, y, r = 16 }: { x: number; y: number; r?: number }) {
  const petals = (n: number, rad: number, s: number, rot = 0) =>
    Array.from({ length: n }, (_, i) => (
      <ellipse key={`${rad}-${i}`} cx={0} cy={-rad} rx={s * 0.62} ry={s} transform={`rotate(${(360 / n) * i + rot})`} />
    ))
  return (
    <g transform={`translate(${x} ${y})`}>
      {petals(9, r * 0.62, r * 0.48)}
      {petals(7, r * 0.36, r * 0.36, 20)}
      {petals(5, r * 0.14, r * 0.24, 10)}
      <circle r={r * 0.12} />
    </g>
  )
}

export function EmbossBranch({ className = '', style, flower = true }: { className?: string; style?: CSSProperties; flower?: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className={`emboss ${className}`} style={style} aria-hidden>
      <g className="emboss-sway" fill="#f6f1e8" stroke="#ebe3d5" strokeWidth=".6">
        <path d="M8 196C30 150 52 112 96 78S170 26 196 8" fill="none" strokeWidth="2.2" stroke="#efe8dc" />
        <path d="M60 112c-14 6-26 2-34-6" fill="none" strokeWidth="1.4" stroke="#efe8dc" />
        {BRANCH_LEAVES.map(([x, y, a, s], i) => (
          <path key={i} d={LEAF} transform={`translate(${x} ${y}) rotate(${a}) scale(${s * 1.15})`} />
        ))}
        {flower && <Rosette x={22} y={104} r={15} />}
        <circle cx={150} cy={64} r={3} />
        <circle cx={158} cy={70} r={2.2} />
        <circle cx={118} cy={92} r={2.6} />
      </g>
    </svg>
  )
}

/* Large embossed peony relief for envelope folds */
export function EmbossPeonyRelief({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 200" className={`emboss ${className}`} style={style} aria-hidden>
      <g fill="#f3eee4" stroke="#e8dfd0" strokeWidth=".6">
        <path d="M100 196C96 160 92 130 100 100" fill="none" strokeWidth="2" stroke="#ebe3d5" />
        {[
          [98, 170, -150, 1.3], [102, 160, -30, 1.25], [96, 140, -160, 1.2], [103, 128, -20, 1.1],
          [70, 120, -200, 1], [130, 118, 20, 1], [60, 90, -220, 0.9], [140, 88, 40, 0.9],
        ].map(([x, y, a, s], i) => (
          <path key={i} d={LEAF} transform={`translate(${x} ${y}) rotate(${a}) scale(${s * 1.4})`} />
        ))}
        <Rosette x={100} y={78} r={30} />
        <Rosette x={56} y={56} r={13} />
        <Rosette x={146} y={54} r={12} />
      </g>
    </svg>
  )
}

/* ---------- Photographic floral corners ---------- */
type Corner = 'tl' | 'tr' | 'bl' | 'br'
const FLIP: Record<Corner, string> = { tr: 'scale(1,1)', tl: 'scale(-1,1)', br: 'scale(1,-1)', bl: 'scale(-1,-1)' }
const POS: Record<Corner, string> = { tr: 'top-0 right-0', tl: 'top-0 left-0', br: 'bottom-0 right-0', bl: 'bottom-0 left-0' }

const ORIGIN: Record<Corner, string> = { tr: '100% 0%', tl: '0% 0%', br: '100% 100%', bl: '0% 100%' }

export function Floral({ corner, size = 220, className = '', depth = 0.06 }: { corner: Corner; size?: number; className?: string; depth?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const offset = r.top + r.height / 2 - window.innerHeight / 2
      el.style.transform = `translate3d(0, ${(-offset * depth).toFixed(1)}px, 0)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [depth])

  // Stable pseudo-random sway timing per corner/size so clusters never move in lockstep
  const seed = (size * 7 + corner.charCodeAt(1) * 13) % 17
  const vars = {
    '--origin': ORIGIN[corner],
    '--sway-dur': `${6.5 + (seed % 5) * 0.7}s`,
    '--sway-delay': `${-(seed % 6)}s`,
    '--sway-dir': corner === 'tl' || corner === 'br' ? '-1' : '1',
  } as CSSProperties

  return (
    <div ref={ref} aria-hidden className={`floral pointer-events-none absolute ${POS[corner]} ${className}`} style={{ width: size, height: size, willChange: 'transform', ...vars }}>
      <div className="floral-bloom h-full w-full">
        <div className="floral-sway h-full w-full">
          <img
            src={peony}
            alt=""
            className="h-full w-full object-cover"
            style={{
              transform: FLIP[corner],
              WebkitMaskImage: 'radial-gradient(circle at 100% 0%, #000 34%, transparent 70%)',
              maskImage: 'radial-gradient(circle at 100% 0%, #000 34%, transparent 70%)',
            }}
          />
        </div>
      </div>
    </div>
  )
}

/* ---------- Drifting petals ---------- */
const PETALS = [
  { left: 8, dur: 14, delay: 0, size: 14, drift: 40, hue: '#f3d9d6' },
  { left: 22, dur: 18, delay: 4, size: 10, drift: -30, hue: '#f8ebe6' },
  { left: 38, dur: 16, delay: 9, size: 12, drift: 35, hue: '#f1d3cf' },
  { left: 55, dur: 20, delay: 2, size: 9, drift: -45, hue: '#faf1ec' },
  { left: 70, dur: 15, delay: 7, size: 13, drift: 30, hue: '#f3d9d6' },
  { left: 84, dur: 19, delay: 12, size: 11, drift: -35, hue: '#f8ebe6' },
  { left: 46, dur: 22, delay: 15, size: 8, drift: 25, hue: '#efcdc8' },
]

export function Petals({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`petals pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal absolute -top-6"
          style={{ left: `${p.left}%`, '--dur': `${p.dur}s`, '--delay': `${p.delay}s`, '--drift': `${p.drift}px` } as CSSProperties}
        >
          <svg width={p.size} height={p.size * 1.25} viewBox="0 0 20 25" className="petal-spin">
            <path d="M10 0C16 5 20 12 17 19C15 23 12 25 10 25C8 25 5 23 3 19C0 12 4 5 10 0Z" fill={p.hue} />
            <path d="M10 3C11 10 11 17 10 23" stroke="#e2bdb7" strokeWidth=".6" fill="none" opacity=".6" />
          </svg>
        </span>
      ))}
    </div>
  )
}

/* ---------- Scroll reveal ---------- */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/* ---------- Fine-line icons ---------- */
type IconProps = { className?: string }
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export const Icon = {
  Arch: ({ className }: IconProps) => (
    <svg viewBox="0 0 64 64" className={className} {...base} strokeWidth={1.5} aria-hidden>
      <path d="M12 58V30c0-11 9-20 20-22 11 2 20 11 20 22v28" />
      <path d="M19 58V31c0-7 6-13 13-15 7 2 13 8 13 15v27" />
      <path d="M32 4v4M30 6h4" />
      <path d="M32 26l3 4-3 4-3-4z" fill="currentColor" fillOpacity=".12" />
      <path d="M8 58h48" />
      <path className="twinkle" d="M50 10v6M47 13h6" strokeWidth={1.2} />
      <path className="twinkle" style={{ animationDelay: '1.4s' }} d="M13 16v4M11 18h4" strokeWidth={1.1} />
    </svg>
  ),
  Rings: ({ className }: IconProps) => (
    <svg viewBox="0 0 64 64" className={className} {...base} strokeWidth={1.5} aria-hidden>
      <circle cx="24" cy="40" r="13" />
      <circle cx="40" cy="40" r="13" />
      <path d="M20 23l4-6 4 6-4 4z" />
      <path d="M50 12v8M46 16h8" />
    </svg>
  ),
  Cloche: ({ className }: IconProps) => (
    <svg viewBox="0 0 64 64" className={className} {...base} strokeWidth={1.5} aria-hidden>
      <path className="steam" d="M26 6c-2 2-2 4 0 6s2 4 0 6" />
      <path className="steam" style={{ animationDelay: '.6s' }} d="M33 4c-2 2-2 4 0 6s2 4 0 6" />
      <path className="steam" style={{ animationDelay: '1.2s' }} d="M40 6c-2 2-2 4 0 6s2 4 0 6" />
      <g className="cloche-lid">
        <circle cx="32" cy="25" r="2.5" />
        <path d="M12 46c0-11 9-19 20-19s20 8 20 19" />
        <path d="M20 40c1-4 4-7 7-8" opacity=".6" />
      </g>
      <path d="M6 46h52M10 50h44" />
    </svg>
  ),
  Calendar: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M12 13v4M10 15h4" />
    </svg>
  ),
  Pin: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  ),
  User: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
    </svg>
  ),
  Heart: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden>
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </svg>
  ),
  HeartFill: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="currentColor" d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </svg>
  ),
  Plane: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden>
      <path d="M21 3L3 10.5l7 2.5 2.5 7L21 3z" />
      <path d="M10 13l5-5" />
    </svg>
  ),
  Phone: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  ),
  WhatsApp: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z" />
    </svg>
  ),
  Google: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden>
      <path d="M20 12.2c0 4.6-3.2 7.8-8 7.8a8 8 0 1 1 5.4-13.9" />
      <path d="M12 12h8" />
    </svg>
  ),
  Download: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden>
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  ),
  Music: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden>
      <path d="M9 18V6l10-2v12" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
    </svg>
  ),
  Sprig: ({ className }: IconProps) => (
    <svg viewBox="0 0 40 20" className={className} aria-hidden>
      <path d="M20 18V6" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d={LEAF} transform="translate(20 14) rotate(-150) scale(.6)" fill="currentColor" />
      <path d={LEAF} transform="translate(20 14) rotate(-30) scale(.6)" fill="currentColor" />
      <path d={LEAF} transform="translate(20 9) rotate(-140) scale(.45)" fill="currentColor" />
      <path d={LEAF} transform="translate(20 9) rotate(-40) scale(.45)" fill="currentColor" />
      <circle cx="20" cy="5" r="1.6" fill="currentColor" />
    </svg>
  ),
}

/* Script name with unmistakable serif capitals for each word's initial */
export function ScriptName({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <span key={i}>
          {i > 0 && ' '}
          {/^[A-Z]/.test(word) ? (
            <>
              <span className="font-serif font-medium not-italic" style={{ fontSize: '0.9em', letterSpacing: '0.01em', marginRight: '0.04em' }}>
                {word[0]}
              </span>
              {word.slice(1)}
            </>
          ) : (
            word
          )}
        </span>
      ))}
    </>
  )
}
