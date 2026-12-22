import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import envelopeImg from '../assets/envelope.webp'
import splashBg from '../assets/splash-bg.webp'
import { BowDivider, LeafPearlDivider } from './ornaments'

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
const SOFT = 'cubic-bezier(0.65, 0, 0.35, 1)'
/* Staged reveal timeline (ms) */
const T = { ribbon: 650, flap: 1600, flapDur: 1400, card: 2800, fade: 4700, done: 5500 }

/* Flap geometry measured from the envelope photograph */
const FLAP_CLIP = 'polygon(1.5% 0, 98.5% 0, 50% 66.5%)'
const POCKET_CLIP = 'polygon(0 0, 1.5% 0, 50% 66.5%, 98.5% 0, 100% 0, 100% 100%, 0 100%)'

function WaxSeal() {
  const edge = useMemo(() => {
    const pts: string[] = []
    const n = 72
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2
      const r = 47 + Math.sin(a * 7) * 1.4 + Math.sin(a * 13 + 1) * 0.9 + Math.cos(a * 5) * 0.8
      pts.push(`${(50 + Math.cos(a) * r).toFixed(2)} ${(50 + Math.sin(a) * r).toFixed(2)}`)
    }
    return `M${pts.join('L')}Z`
  }, [])
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden>
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".35" stopColor="#f7f1e2" />
          <stop offset=".75" stopColor="#ebe1c9" />
          <stop offset="1" stopColor="#d3c7b1" />
        </radialGradient>
        <radialGradient id="waxInner" cx="60%" cy="65%" r="70%">
          <stop offset="0" stopColor="#fbf8f1" />
          <stop offset="1" stopColor="#ebe3d3" />
        </radialGradient>
        <filter id="sealShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#5a4a30" floodOpacity=".35" />
        </filter>
      </defs>
      <path d={edge} fill="url(#wax)" filter="url(#sealShadow)" />
      <circle cx="50" cy="50" r="36" fill="url(#waxInner)" />
      {/* debossed rim: dark top-left, light bottom-right */}
      <circle cx="50" cy="50" r="36" fill="none" stroke="#cbbfa8" strokeWidth="1.6" transform="translate(-.5 -.5)" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#ffffff" strokeWidth="1" transform="translate(.6 .6)" />
      <circle cx="50" cy="50" r="32.5" fill="none" stroke="#d9cfbd" strokeWidth=".4" strokeDasharray="1 1.6" />
      <g fontFamily="'Cormorant Garamond', serif" fontSize="25" fontWeight="500" textAnchor="middle">
        <text x="50.6" y="54.6" fill="#ffffff">M&amp;A</text>
        <text x="50" y="54" fill="#bfb29a">M&amp;A</text>
      </g>
      <g transform="translate(50 66)" stroke="#a9b3a2" strokeWidth=".8" fill="#b8c1b0">
        <path d="M0 5V-3" fill="none" />
        <path d="M0 2C-3 0-6 0-7 1C-5 3-2 3 0 2Z" />
        <path d="M0 2C3 0 6 0 7 1C5 3 2 3 0 2Z" />
        <path d="M0-1C-2-3-4-3-5-2C-4 0-2 0 0-1Z" />
        <path d="M0-1C2-3 4-3 5-2C4 0 2 0 0-1Z" />
      </g>
    </svg>
  )
}

function ChiffonDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <filter id="chiffon" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.015 0.7" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .3 0" result="streak" />
          <feComposite in="streak" in2="SourceGraphic" operator="in" result="s" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="s" />
          </feMerge>
        </filter>
        <linearGradient id="bandShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#748670" />
          <stop offset=".22" stopColor="#8d9e88" />
          <stop offset=".5" stopColor="#7f917b" />
          <stop offset=".78" stopColor="#8a9b85" />
          <stop offset="1" stopColor="#6a7d67" />
        </linearGradient>
        <linearGradient id="tailShadeL" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6a7d67" />
          <stop offset=".35" stopColor="#8b9c86" />
          <stop offset=".6" stopColor="#778a74" />
          <stop offset=".8" stopColor="#8fa08a" />
          <stop offset="1" stopColor="#748670" />
        </linearGradient>
        <linearGradient id="tailShadeR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6a7d67" />
          <stop offset=".4" stopColor="#8d9e88" />
          <stop offset=".7" stopColor="#82957f" />
          <stop offset="1" stopColor="#8a9b85" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function RibbonHalf({ side, open }: { side: 'left' | 'right'; open: boolean }) {
  const isLeft = side === 'left'
  const style: CSSProperties = {
    transition: `transform 1300ms ${EASE} ${T.ribbon}ms, opacity 1000ms ease-out ${T.ribbon + 400}ms`,
    transform: open ? `translateX(${isLeft ? '-60%' : '60%'}) rotate(${isLeft ? -5 : 5}deg)` : 'none',
    opacity: open ? 0 : 1,
    filter: 'drop-shadow(0 3px 3px rgba(60,70,50,.28))',
  }
  return (
    <div className="pointer-events-none absolute inset-0" style={style} aria-hidden>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        {isLeft ? (
          <g filter="url(#chiffon)" opacity=".9">
            {/* trailing tail sweeping off to the bottom-left */}
            <path d="M45 59C40 70 31 82 19 92C10 99 0 105-16 111L-16 124C-1 117 13 109 24 100C35 89 44 75 51 62Z" fill="url(#tailShadeL)" />
            <path d="M47 61C41 73 33 85 22 95C13 102 3 108-16 116" fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth=".8" />
            <path d="M45 59C40 70 31 82 19 92C10 99 0 105-16 111" fill="none" stroke="#617561" strokeOpacity=".5" strokeWidth=".3" />
            {/* band, gathered toward the knot */}
            <path d="M-4 50.5C12 51.5 30 51 46 54.5L46 62C30 65 12 64.5-4 65.5Z" fill="url(#bandShade)" />
            <path d="M-4 54C14 54.5 30 54.5 46 56.5M-4 58C14 58 32 58 46 58.5M-4 61.5C14 61.5 30 61.5 46 60.5" fill="none" stroke="#fff" strokeOpacity=".06" strokeWidth=".6" />
            <path d="M30 52.2C38 53 42 54 46 55M30 63.8C38 63 42 62.5 46 61.5" fill="none" stroke="#5f735f" strokeOpacity=".35" strokeWidth=".5" />
          </g>
        ) : (
          <g filter="url(#chiffon)" opacity=".9">
            <path d="M53 59C58 72 66 86 72 98C75 104 77 110 78 117L89 113C87 104 83 96 79 88C72 76 62 66 54 61Z" fill="url(#tailShadeR)" />
            <path d="M55 61C61 73 69 86 76 100C79 106 81 110 83 115" fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth=".8" />
            <path d="M89 113C87 104 83 96 79 88C72 76 62 66 54 61" fill="none" stroke="#617561" strokeOpacity=".5" strokeWidth=".3" />
            <path d="M104 50.5C88 51.5 70 51 54 54.5L54 62C70 65 88 64.5 104 65.5Z" fill="url(#bandShade)" />
            <path d="M104 54C86 54.5 70 54.5 54 56.5M104 58C86 58 68 58 54 58.5M104 61.5C86 61.5 70 61.5 54 60.5" fill="none" stroke="#fff" strokeOpacity=".06" strokeWidth=".6" />
            <path d="M70 52.2C62 53 58 54 54 55M70 63.8C62 63 58 62.5 54 61.5" fill="none" stroke="#5f735f" strokeOpacity=".35" strokeWidth=".5" />
          </g>
        )}
      </svg>
    </div>
  )
}

export default function Envelope({ onOpen, onReveal, onDone }: { onOpen: () => void; onReveal: () => void; onDone: () => void }) {
  const scene = useRef<HTMLDivElement>(null)
  const [artworkReady, setArtworkReady] = useState(false)
  const [open, setOpen] = useState(false)
  const [fade, setFade] = useState(false)

  useEffect(() => {
    if (!scene.current) return
    let active = true
    const artwork = Array.from(scene.current.querySelectorAll('img'))
    void Promise.allSettled(artwork.map((img) => img.decode())).then(() => {
      if (active) setArtworkReady(true)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const t1 = setTimeout(() => setFade(true), T.fade)
    const t2 = setTimeout(onDone, T.done)
    const t3 = setTimeout(onReveal, T.fade + 150)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [open, onDone, onReveal])

  const handleOpen = () => {
    if (open) return
    setOpen(true)
    onOpen()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center"
      style={{ transition: `opacity 800ms ${SOFT}`, opacity: fade ? 0 : 1, pointerEvents: fade ? 'none' : 'auto' }}
    >
      <ChiffonDefs />
      <div ref={scene} className={`relative flex h-full w-full max-w-[430px] flex-col items-center justify-between overflow-hidden bg-parchment px-4 py-[max(1.75rem,4.5vh)] shadow-[0_0_60px_rgba(80,66,44,0.18)] ${artworkReady ? '' : '[&>*]:invisible'}`}>
        <img src={splashBg} alt="" aria-hidden fetchPriority="high" className="pointer-events-none absolute inset-0 splash-drift h-full w-full object-cover" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[26%] bg-[radial-gradient(ellipse_62%_70%_at_55%_45%,rgba(247,243,235,0.92),rgba(247,243,235,0.55)_55%,transparent_80%)]" />

        <p
          className="relative z-10 text-center text-[1.45rem] leading-[1.45] text-forest"
          style={{ transition: `opacity 700ms ease-out ${T.flap - 400}ms, transform 900ms ${EASE} ${T.flap - 400}ms`, opacity: open ? 0 : 1, transform: open ? 'translateY(-12px)' : 'none' }}
        >
          With all our love,
          <br />
          we invite you to share our joy
        </p>

        <button
          type="button"
          onClick={handleOpen}
          disabled={!artworkReady}
          aria-label="Open the invitation"
          className="group relative z-10 my-5 aspect-square w-[min(92vw,400px,54vh)] cursor-pointer select-none outline-none"
          style={{
            perspective: '1400px',
            containerType: 'inline-size',
            transition: `transform 1400ms ${EASE} ${T.flap}ms`,
            transform: open ? 'translateY(12%)' : 'none',
          }}
        >
          {/* liner seen inside the pocket, and the envelope's cast shadow */}
          <div
            className="absolute inset-0 rounded-[3px] shadow-[0_26px_40px_-18px_rgba(70,56,34,0.5),0_3px_8px_rgba(70,56,34,0.15)]"
            style={{ background: 'linear-gradient(180deg,#d9d0bf,#e8e1d3 45%,#efe9de)' }}
          />

          {/* inner card rising out */}
          <div
            className="absolute inset-x-[7%] top-[5%] z-[5] h-[82%] rounded-[3px] border border-hairline bg-ivory shadow-[0_-6px_18px_-8px_rgba(70,56,34,0.3)]"
            style={{ transition: `transform 1300ms ${EASE} ${T.card}ms`, transform: open ? 'translateY(-46%)' : 'none' }}
          >
            <div className="absolute inset-[3.5%] rounded-[2px] border border-sage/25" />
            <div className="relative flex flex-col items-center pt-[7%]">
              <p className="font-arabic text-forest/85" style={{ fontSize: '5.2cqw' }} dir="rtl" lang="ar">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <LeafPearlDivider className="mt-[2cqw] scale-[.7]" />
              <p className="mt-[2cqw] font-names font-medium leading-[1.05] text-forest" style={{ fontSize: '7.6cqw' }}>
                Mohammed Hadi
                <br />
                <span className="font-serif italic text-sage" style={{ fontSize: '4.4cqw' }}>&amp;</span>
                <br />
                Anam Fatema
              </p>
              <p className="mt-[2.5cqw] font-serif tracking-[0.2em] text-forest/75" style={{ fontSize: '3.4cqw' }}>
                28 · 01 · 2027
              </p>
            </div>
          </div>

          {/* embossed pocket (photo, minus the flap) */}
          <div className="absolute inset-0 z-10" style={{ filter: 'drop-shadow(0 -1px 1.5px rgba(90,74,50,.18))' }}>
            <div className="h-full w-full rounded-[3px] bg-card" style={{ clipPath: POCKET_CLIP }}>
              <img src={envelopeImg} alt="" draggable={false} fetchPriority="high" className="h-full w-full rounded-[3px] object-cover" style={{ filter: 'sepia(.16) saturate(1.15) brightness(1.03)' }} />
            </div>
          </div>

          {/* top flap: drops behind the card once it passes vertical */}
          <div
            className="absolute inset-0 origin-top"
            style={{
              transformStyle: 'preserve-3d',
              zIndex: open ? 1 : 20,
              transition: `transform ${T.flapDur}ms ${SOFT} ${T.flap}ms, z-index 0s linear ${T.flap + T.flapDur / 2}ms`,
              transform: open ? 'rotateX(-180deg)' : 'rotateX(0deg)',
            }}
          >
            <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', filter: 'drop-shadow(0 3px 3px rgba(90,74,50,.25))' }}>
              <div className="absolute inset-0 overflow-hidden bg-card" style={{ clipPath: FLAP_CLIP }}>
                <img src={envelopeImg} alt="" draggable={false} className="h-full w-full rounded-t-[3px] object-cover" style={{ filter: 'sepia(.16) saturate(1.15) brightness(1.03)' }} />
                <div className="absolute inset-x-0 top-[8%] flex flex-col items-center">
                  <p className="text-center font-names font-medium leading-[1.02] text-forest [text-shadow:0_1px_0_rgba(255,255,255,0.6)]" style={{ fontSize: '8cqw' }}>
                    <span className="block">Mohammed Hadi</span>
                    <span className="block" style={{ fontSize: '5.6cqw' }}>&amp;</span>
                    <span className="block">Anam Fatema</span>
                  </p>
                  <LeafPearlDivider className="mt-[1.8cqw] scale-[.8]" />
                  <p className="mt-[1.2cqw] font-serif font-medium tracking-[0.16em] text-forest/85" style={{ fontSize: '4.2cqw' }}>
                    28.01.2027
                  </p>
                </div>
              </div>
            </div>
            {/* inside of the flap */}
            <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', filter: 'drop-shadow(0 -2px 3px rgba(90,74,50,.18))' }}>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg,#ece5d8,#e2d9c8)', clipPath: FLAP_CLIP }} />
            </div>
          </div>

          <div className="absolute inset-0 z-30">
            <RibbonHalf side="left" open={open} />
            <RibbonHalf side="right" open={open} />
          </div>

          {/* wax seal with soft halo */}
          <span
            className="absolute left-1/2 top-[57.5%] z-40 block aspect-square w-[25%]"
            style={{
              transition: `transform 900ms ${EASE}, opacity 800ms ease-out 150ms, filter 800ms ease-out 150ms`,
              transform: `translate(-50%,-50%) ${open ? 'scale(1.35)' : 'scale(1)'}`,
              opacity: open ? 0 : 1,
              filter: open ? 'blur(8px)' : 'none',
            }}
          >
            <span className="absolute -inset-[9%] rounded-full border border-white/70 bg-white/10 shadow-[0_0_14px_rgba(255,255,255,0.6)]" aria-hidden />
            <span className={`absolute inset-[4%] rounded-full ${open ? '' : 'seal-breathe'}`} />
            <span className="relative block h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] group-active:scale-95">
              <WaxSeal />
            </span>
          </span>
        </button>

        <div className="relative z-10 flex flex-col items-center" style={{ transition: 'opacity 600ms ease-out', opacity: open ? 0 : 1 }}>
          <p className="text-[1.6rem] tracking-wide text-forest">Tap the seal to open</p>
          <BowDivider className="mt-1" />
        </div>
      </div>
    </div>
  )
}
