import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import envelopeImg from '../assets/navy-envelope.webp'
import weddingFlorals from '../assets/ivory-rose-corner.webp'
import { BowDivider, LeafPearlDivider } from './ornaments'

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
const SOFT = 'cubic-bezier(0.65, 0, 0.35, 1)'
/* Staged reveal timeline (ms) */
const T = { ribbon: 650, flap: 1600, flapDur: 1400, card: 2800, fade: 4700, done: 5500 }

/* Flap geometry measured from the envelope photograph */
const FLAP_CLIP = 'polygon(0 0, 100% 0, 50% 66.5%)'
const POCKET_CLIP = 'polygon(0 0, 50% 66.5%, 100% 0, 100% 100%, 0 100%)'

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
          <stop offset=".35" stopColor="#e3bc73" />
          <stop offset=".75" stopColor="#b38442" />
          <stop offset="1" stopColor="#785123" />
        </radialGradient>
        <radialGradient id="waxInner" cx="60%" cy="65%" r="70%">
          <stop offset="0" stopColor="#d8ae66" />
          <stop offset="1" stopColor="#a67538" />
        </radialGradient>
        <filter id="sealShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#5a4a30" floodOpacity=".35" />
        </filter>
      </defs>
      <path d={edge} fill="url(#wax)" filter="url(#sealShadow)" />
      <circle cx="50" cy="50" r="36" fill="url(#waxInner)" />
      {/* debossed rim: dark top-left, light bottom-right */}
      <circle cx="50" cy="50" r="36" fill="none" stroke="#815827" strokeWidth="1.6" transform="translate(-.5 -.5)" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#ffffff" strokeWidth="1" transform="translate(.6 .6)" />
      <circle cx="50" cy="50" r="32.5" fill="none" stroke="#f3d59a" strokeWidth=".4" strokeDasharray="1 1.6" />
      <g fontFamily="'Cormorant Garamond', serif" fontSize="25" fontWeight="500" textAnchor="middle">
        <text x="50.6" y="54.6" fill="#ffffff">T&amp;A</text>
        <text x="50" y="54" fill="#653e18">T&amp;A</text>
      </g>
      <g transform="translate(50 66)" stroke="#8b622d" strokeWidth=".8" fill="#c39650">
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
          <stop offset="0" stopColor="#bda383" />
          <stop offset=".22" stopColor="#f5e6cc" />
          <stop offset=".5" stopColor="#e0c9a6" />
          <stop offset=".78" stopColor="#efddbd" />
          <stop offset="1" stopColor="#ae8d66" />
        </linearGradient>
        <linearGradient id="tailShadeL" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ae8d66" />
          <stop offset=".35" stopColor="#ead5b3" />
          <stop offset=".6" stopColor="#ceb18a" />
          <stop offset=".8" stopColor="#f5e5cb" />
          <stop offset="1" stopColor="#bda383" />
        </linearGradient>
        <linearGradient id="tailShadeR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ae8d66" />
          <stop offset=".4" stopColor="#f5e6cc" />
          <stop offset=".7" stopColor="#d6bb97" />
          <stop offset="1" stopColor="#efddbd" />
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
          <g filter="url(#chiffon)">
            {/* trailing tail sweeping off to the bottom-left */}
            <path d="M45 59C39 72 28 85 18 96L23 109C34 95 44 79 51 62Z" fill="url(#tailShadeL)" />
            <path d="M47 61C41 75 31 89 21 101" fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth=".8" />
            <path d="M45 59C39 72 28 85 18 96" fill="none" stroke="#957452" strokeOpacity=".5" strokeWidth=".3" />
            {/* band, gathered toward the knot */}
            <path d="M0 52.5C12 51.5 30 51 46 54.5L46 62C30 65 12 64.5 0 63.5Z" fill="url(#bandShade)" />
            <path d="M0 54C14 54.5 30 54.5 46 56.5M0 58C14 58 32 58 46 58.5M0 61.5C14 61.5 30 61.5 46 60.5" fill="none" stroke="#fff" strokeOpacity=".06" strokeWidth=".6" />
            <path d="M30 52.2C38 53 42 54 46 55M30 63.8C38 63 42 62.5 46 61.5" fill="none" stroke="#94714b" strokeOpacity=".35" strokeWidth=".5" />
          </g>
        ) : (
          <g filter="url(#chiffon)">
            <path d="M55 59C61 72 72 85 82 96L77 109C66 95 56 79 49 62Z" fill="url(#tailShadeR)" />
            <path d="M53 61C59 75 69 89 79 101" fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth=".8" />
            <path d="M55 59C61 72 72 85 82 96" fill="none" stroke="#957452" strokeOpacity=".5" strokeWidth=".3" />
            <path d="M100 52.5C88 51.5 70 51 54 54.5L54 62C70 65 88 64.5 100 63.5Z" fill="url(#bandShade)" />
            <path d="M100 54C86 54.5 70 54.5 54 56.5M100 58C86 58 68 58 54 58.5M100 61.5C86 61.5 70 61.5 54 60.5" fill="none" stroke="#fff" strokeOpacity=".06" strokeWidth=".6" />
            <path d="M70 52.2C62 53 58 54 54 55M70 63.8C62 63 58 62.5 54 61.5" fill="none" stroke="#94714b" strokeOpacity=".35" strokeWidth=".5" />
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
      <div ref={scene} className={`relative flex h-full w-full max-w-[430px] flex-col items-center justify-between overflow-hidden paper px-6 pb-[clamp(2.6rem,9.5vh,5.5rem)] pt-[clamp(2.7rem,14vh,8rem)] shadow-[0_0_60px_rgba(80,66,44,0.18)] ${artworkReady ? '' : '[&>*]:invisible'}`}>
        <div className="invitation-frame" aria-hidden />
        <img src={weddingFlorals} alt="" fetchPriority="high" className="splash-drift pointer-events-none absolute left-0 top-0 w-[51%] origin-top-left" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[51%] rotate-180" aria-hidden>
          <img src={weddingFlorals} alt="" className="splash-drift w-full origin-top-left" />
        </div>

        <p
          className="relative z-10 text-center text-[clamp(1.12rem,5.6vw,1.65rem)] font-medium leading-tight text-forest"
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
          className="group relative z-10 my-5 aspect-square w-[min(85vw,370px,54vh)] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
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
            style={{ background: 'linear-gradient(180deg,#1c2e49,#344b6d 45%,#273b59)' }}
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
                Taki Raza
                <br />
                <span className="font-serif italic text-sage" style={{ fontSize: '4.4cqw' }}>&amp;</span>
                <br />
                Aashana
              </p>
              <p className="mt-[2.5cqw] font-serif tracking-[0.2em] text-forest/75" style={{ fontSize: '3.4cqw' }}>
                17 · 01 · 2027
              </p>
            </div>
          </div>

          {/* embossed pocket (photo, minus the flap) */}
          <div className="absolute inset-0 z-10" style={{ filter: 'drop-shadow(0 -1px 1.5px rgba(90,74,50,.18))' }}>
            <div className="h-full w-full rounded-[3px] bg-card" style={{ clipPath: POCKET_CLIP }}>
              <img src={envelopeImg} alt="" draggable={false} fetchPriority="high" className="h-full w-full rounded-[3px] object-cover" />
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
                <img src={envelopeImg} alt="" draggable={false} className="h-full w-full rounded-t-[3px] object-cover" />
              </div>
            </div>
            {/* inside of the flap */}
            <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', filter: 'drop-shadow(0 -2px 3px rgba(90,74,50,.18))' }}>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg,#344b6d,#1c2e49)', clipPath: FLAP_CLIP }} />
            </div>
          </div>

          <div className="absolute inset-0 z-30">
            <RibbonHalf side="left" open={open} />
            <RibbonHalf side="right" open={open} />
          </div>

          {/* wax seal with soft halo */}
          <span
            className="absolute left-1/2 top-[58%] z-40 block aspect-square w-[25%]"
            style={{
              transition: `transform 900ms ${EASE}, opacity 800ms ease-out 150ms, filter 800ms ease-out 150ms`,
              transform: `translate(-50%,-50%) ${open ? 'scale(1.35)' : 'scale(1)'}`,
              opacity: open ? 0 : 1,
              filter: open ? 'blur(8px)' : 'none',
            }}
          >
            <span className="absolute -inset-[9%] rounded-full border border-gold/50 shadow-[0_0_14px_rgba(222,183,112,0.35)]" aria-hidden />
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
