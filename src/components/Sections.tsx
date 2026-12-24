import { useEffect, useRef, useState, type ReactNode } from 'react'
import pin from '../assets/navy-map-pin.webp'
import ScratchCard from './ScratchCard'
import RevealConfetti from './RevealConfetti'
import { BotanicalDivider, BowDivider, DiamondDivider, EmbossBranch, Floral, Icon, LeafPearlDivider, Pearl, Petals, Reveal } from './ornaments'

const VENUE_NAME = 'Gandhi Hall'
const VENUE_ADDRESS = 'Sarkhej'
const WEDDING_DATE = '17 January 2027'
const WEDDING_TIME = '8:00 PM'
const TARGET = Date.parse('2027-01-17T20:00:00+05:30')
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${VENUE_NAME}, ${VENUE_ADDRESS}`)}`
const EVENT = {
  title: 'Nikah Ceremony — Taki Raza & Aashana',
  location: `${VENUE_NAME}, ${VENUE_ADDRESS}`,
  details: 'Join Taki Raza and Aashana for their Nikah at 8:00 PM.',
  start: new Date(TARGET).toISOString().replace(/[-:]/g, '').replace('.000', ''),
}

function Section({ children, className = '', 'aria-label': ariaLabel }: { children: ReactNode; className?: string; 'aria-label'?: string }) {
  return (
    <section aria-label={ariaLabel} className={`relative overflow-hidden px-7 py-20 text-center ${className}`}>
      {children}
    </section>
  )
}

function Title({ children }: { children: ReactNode }) {
  return (
    <Reveal className="relative z-10">
      <h2 className="text-[2.45rem] font-normal leading-tight text-forest">{children}</h2>
      <BowDivider className="mt-3" />
    </Reveal>
  )
}

function SectionBreak() {
  return (
    <div className="flex items-center justify-center gap-2 py-1" aria-hidden>
      <span className="h-px w-24 bg-gradient-to-r from-transparent to-hairline" />
      <Pearl size={5} />
      <span className="h-px w-24 bg-gradient-to-l from-transparent to-hairline" />
    </div>
  )
}

/* 2. HERO */
export function Hero() {
  return (
    <Section className="pb-4 pt-36">
      <EmbossBranch className="pointer-events-none absolute -left-6 -top-2 w-44 rotate-[100deg] opacity-95" />
      <Floral corner="tr" size={250} className="-right-8 -top-8" depth={0.05} />
      <Floral corner="bl" size={116} className="-bottom-9 -left-11" depth={0.025} />
      <Petals />

      <Reveal>
        <p dir="rtl" lang="ar" className="font-arabic text-[2rem] leading-[2] text-forest">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <div className="mt-2 flex items-center justify-center gap-2" aria-hidden>
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-sage/40" />
          <Pearl size={4} />
          <Pearl size={7} />
          <Pearl size={4} />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-sage/40" />
        </div>
      </Reveal>

      <Reveal delay={100}>
        <figure className="relative mx-auto mt-8 rounded-[22px] border border-hairline bg-ivory/70 p-1.5 shadow-[0_10px_30px_-18px_rgba(23,43,73,0.35)]">
          <div className="rounded-[17px] border border-sage/25 px-5 py-6">
            <p dir="rtl" lang="ar" className="font-arabic text-[1.7rem] leading-[2.1] text-forest">
              وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ
            </p>
            <p className="mt-3 text-[1.2rem] italic leading-relaxed text-forest/85">
              “And He placed love and mercy between the two of you.”❤️
            </p>
            <figcaption className="mt-2 text-base text-sage">
              Surah Ar-Rum (30:21)
            </figcaption>
          </div>
          {(['-left-[3px] -top-[3px]', '-right-[3px] -top-[3px]', '-left-[3px] -bottom-[3px]', '-right-[3px] -bottom-[3px]'] as const).map((p) => (
            <Pearl key={p} size={7} className={`absolute ${p}`} />
          ))}
        </figure>
      </Reveal>

      <Reveal className="mt-12">
        <p className="mx-auto max-w-[20rem] text-[1.15rem] leading-relaxed text-forest/85">
          In The Name of ALLAH, The Most Beneficent &amp; Merciful With The Blessings of 14 Masoomin (a.s) and his last Hujjat (a.t.f.s)
        </p>
        <p className="mx-auto mt-5 max-w-[20rem] text-[1.15rem] leading-relaxed text-forest/85">
          <span className="block">Late Mrs.Noorbanu ben Binete Bachu bhai Jafri</span>
          <span className="block">Late Mr.Mohammed Ali Jafar Bhai Sopariwala</span>
        </p>
        <p className="mx-auto mt-5 max-w-[20rem] text-[1.2rem] leading-[1.65] text-forest/85">
          With hearts full of love and joy, and a prayer for Allah's blessing on the life they begin together, joyfully invite you to celebrate the wedding of
        </p>
      </Reveal>

      <Reveal className="mt-8" delay={100}>
        <h1 className="font-names text-[clamp(1.9rem,10.5vw,3.15rem)] font-medium leading-[1.2] text-forest">
          <span className="block">
            Taki Raza
          </span>
          <span className="my-1 block font-serif text-[1.8rem] italic text-sage">&amp;</span>
          <span className="block">
            Aashana
          </span>
        </h1>
        <LeafPearlDivider className="mt-6" />
        <p className="mt-4 text-[1.6rem] italic tracking-wide text-forest/85">are getting married</p>
      </Reveal>
    </Section>
  )
}

/* 3. PARENTS */
export function Parents() {
  return (
    <Section className="pb-36 pt-4">
      <Reveal>
        <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-4">
          <div>
            <p className="label-track">Son of</p>
            <p className="mt-3 text-[1.08rem] leading-[1.55] text-forest">
              Mrs. Naznin Ben Sopariwala
              <br />&amp; Mr. Hasan Ali Sopariwala
            </p>
          </div>
          <span className="h-full min-h-24 w-px bg-gradient-to-b from-transparent via-hairline to-transparent" aria-hidden />
          <div>
            <p className="label-track">Daughter of</p>
            <p className="mt-3 text-[1.08rem] leading-[1.55] text-forest">
              Mrs. Mansura Ben Bhimani
              <br />&amp; Mr. Zahir Abbas Bhimani
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-12" delay={80}>
        <p className="text-[1.22rem] leading-[1.75] text-forest/85">
          Together they begin their story,
          <br />
          and among family and friends
          <br />
          our joy is complete.
          <br />
          <span className="mt-3 inline-block italic text-forest">We await you with love —</span>
          <br />
          may your presence be one
          <br />
          of the loveliest memories of our day.
        </p>
      </Reveal>

      <Reveal className="mt-10">
        <BotanicalDivider />
      </Reveal>
      <Floral corner="bl" size={210} className="-bottom-6 -left-8" depth={0.04} />
      <Floral corner="br" size={120} className="-bottom-4 -right-6 opacity-80" depth={0.02} />
    </Section>
  )
}

/* 4. SAVE THE DATE */
function useCountdown() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, TARGET - now)
  return {
    done: diff === 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  }
}

function downloadIcs() {
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;')
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//wishnote.co.in//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:nikah-takiraza-aashana-20270117@wishnote.co.in',
    `DTSTAMP:${stamp}`,
    `DTSTART:${EVENT.start}`,
    `SUMMARY:${esc(EVENT.title)}`,
    `LOCATION:${esc(EVENT.location)}`,
    `DESCRIPTION:${esc(EVENT.details)}`,
    `URL:${MAP_URL}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    'DESCRIPTION:Nikah of Taki Raza & Aashana tomorrow',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'Nikah-TakiRaza-Aashana.ics'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}

export function SaveTheDate() {
  const t = useCountdown()
  const [dateRevealed, setDateRevealed] = useState(false)
  const pad = (n: number) => String(n).padStart(2, '0')
  const cells = [
    ['Days', t.days],
    ['Hours', t.hours],
    ['Minutes', t.minutes],
    ['Seconds', t.seconds],
  ] as const

  return (
    <Section aria-label="Save the date" className="min-h-svh bg-gradient-to-b from-transparent via-card/50 to-transparent pb-[clamp(10rem,26svh,15rem)] pt-[clamp(10rem,26svh,15rem)]">
      <Floral corner="tl" size={220} className="save-date-floral -left-8 -top-4" depth={0.05} />
      <Floral corner="br" size={220} className="save-date-floral save-date-floral-late -bottom-4 -right-8" depth={0.04} />
      <EmbossBranch className="pointer-events-none absolute -right-10 top-24 w-48 -scale-x-100 rotate-[30deg] opacity-80" flower={false} />

      <Reveal className="mx-auto max-w-[350px]">
        <ScratchCard revealed={dateRevealed} onReveal={() => setDateRevealed(true)}>
          <h2 className="label-track">Save the date</h2>
          <p className="mt-2 text-[clamp(1.45rem,7vw,1.75rem)] font-medium italic leading-tight text-forest">{WEDDING_DATE}</p>
          <p className="mt-2 text-[1.05rem] text-forest">{WEDDING_TIME} · {VENUE_NAME}</p>
        </ScratchCard>
      </Reveal>
      {dateRevealed && <RevealConfetti />}

      <div inert={!dateRevealed} className={`relative z-10 mx-auto grid max-w-[350px] transition-[grid-template-rows] duration-900 ease-out ${dateRevealed ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className={`min-h-0 overflow-hidden ${dateRevealed ? 'scratch-details-revealed' : 'invisible'}`}>
          <p className="label-track pt-8">The countdown begins</p>

          <div className="mt-4">
            {t.done ? (
              <div className="pop-in rounded-2xl border border-sage/40 bg-ivory/70 px-6 py-7">
                <div className="flex justify-center gap-1.5" aria-hidden>
                  <Pearl size={5} glow />
                  <Pearl size={8} glow />
                  <Pearl size={5} glow />
                </div>
                <p className="mt-3 font-script text-[2.6rem] leading-none text-forest">Today is the day!</p>
                <p className="mt-2 text-[1.05rem] italic text-forest/75">Alhamdulillah — we can't wait to celebrate with you.</p>
              </div>
            ) : (
              <div className="grid grid-cols-4 rounded-2xl border border-sage/40 bg-ivory/70 py-4 shadow-[0_14px_34px_-16px_rgba(23,43,73,0.35)]" role="timer" aria-live="off">
                {cells.map(([label, v]) => (
                  <div key={label} className="px-1 [&+&]:border-l [&+&]:border-hairline">
                    <p className="text-[2rem] font-medium leading-none tabular-nums text-forest">{label === 'Days' ? v : pad(v)}</p>
                    <p className="mt-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-sage">{label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6">
            <p className="text-[1.25rem] italic text-forest">We look forward to celebrating with you.</p>
            <button
              type="button"
              onClick={downloadIcs}
              className="mb-2 mt-5 inline-flex items-center gap-2 rounded-full border border-sage/70 bg-ivory/50 px-6 py-2.5 text-[1.08rem] font-medium text-forest transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ivory hover:shadow-[0_8px_20px_-10px_rgba(23,43,73,0.45)]"
            >
              <Icon.Calendar className="h-[18px] w-[18px] text-sage" />
              Add to calendar
            </button>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* 5. ORDER OF THE EVENING */
function useInView<T extends HTMLElement>(threshold = 0.3) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

function Milestone({ time, title, sub, icon, delay }: { time: string; title: string; sub: string; icon: ReactNode; delay: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.45)
  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'
  const anim = (d: number, from: string) => ({
    transition: `opacity 1s ${ease} ${delay + d}ms, transform 1.1s ${ease} ${delay + d}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'none' : from,
  })
  return (
    <div ref={ref} className={`relative grid grid-cols-[1fr_1.75rem_4.75rem] items-center py-8 ${inView ? 'in' : ''}`} style={{ '--d': `${delay + 500}ms` } as React.CSSProperties}>
      <div className="space-y-1 pr-3">
        <h3 className="text-[1.3rem] font-bold leading-snug text-forest/90" style={anim(0, 'translateX(-22px)')}>
          {title}
        </h3>
        <p className="text-[1.3rem] font-medium leading-snug text-forest" style={anim(140, 'translateX(-22px)')}>
          {time}
        </p>
        <p className="text-[0.92rem] text-sage" style={anim(280, 'translateX(-22px)')}>
          {sub}
          <span className="block">{VENUE_ADDRESS}</span>
        </p>
      </div>
      <span className="relative -left-[0.95rem] flex items-center justify-center" style={anim(200, 'scale(0)')}>
        {inView && <span className="pearl-ripple absolute h-4 w-4 rounded-full border border-sage/50" aria-hidden />}
        <Pearl size={16} glow />
      </span>
      <span className="relative flex justify-end text-forest" style={anim(350, 'translateY(10px)')}>
        <span className="absolute right-1 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9),transparent_70%)]" aria-hidden />
        <span className="float-soft relative">{icon}</span>
      </span>
    </div>
  )
}

export function Timeline() {
  const [lineRef, lineIn] = useInView<HTMLDivElement>(0.2)
  const items = [
    { time: WEDDING_TIME, title: 'Nikah Ceremony', sub: `${WEDDING_DATE} · ${VENUE_NAME}`, icon: <Icon.Arch className="draw-icon h-16 w-16" /> },
    { time: 'After Nikah Ceremony', title: 'Dinner', sub: VENUE_NAME, icon: <Icon.Cloche className="draw-icon h-16 w-16" /> },
  ]
  return (
    <Section className="pb-32" aria-label="Wedding events">
      <Floral corner="tl" size={128} className="-left-10 -top-5" depth={0.035} />
      <EmbossBranch className="pointer-events-none absolute -left-16 -top-14 w-32 rotate-[100deg] opacity-80" flower={false} />
      <EmbossBranch className="pointer-events-none absolute -right-16 -top-14 w-32 -scale-x-100 rotate-[-100deg] opacity-80" flower={false} />
      <Floral corner="br" size={170} className="-bottom-6 -right-8" depth={0.04} />
      <div ref={lineRef} className="relative text-left">
        <span
          className="absolute bottom-0 left-[calc(100%-6.5rem)] top-0 w-px origin-top bg-gradient-to-b from-transparent via-sage/45 to-transparent"
          style={{ transition: 'transform 1.8s cubic-bezier(0.22, 1, 0.36, 1)', transform: lineIn ? 'scaleY(1)' : 'scaleY(0)' }}
          aria-hidden
        />
        {items.map((it, i) => (
          <Milestone key={it.title} {...it} delay={i * 250} />
        ))}
      </div>
    </Section>
  )
}

/* 6. VENUE */
export function Venue() {
  return (
    <Section className="pb-28 pt-28">
      <Floral corner="tr" size={200} className="-right-8 -top-6" depth={0.05} />
      <Floral corner="bl" size={180} className="-bottom-4 -left-8" depth={0.04} />
      <Title>Where we meet</Title>

      <Reveal className="venue-reveal mt-10">
        <div className="relative mx-auto max-w-[19.5rem] rounded-b-[22px] rounded-t-[999px] border border-hairline bg-ivory/40 p-2 shadow-[0_24px_40px_-28px_rgba(23,43,73,0.45)]">
          <div className="rounded-b-[16px] rounded-t-[999px] border border-sage/25 bg-gradient-to-b from-ivory/80 to-card/40 px-6 pb-10 pt-12">
            <div className="venue-pin relative mx-auto w-44">
              <span className="venue-halo pointer-events-none absolute inset-[12%] rounded-full border border-gold/35" aria-hidden />
              <img src={pin} alt="Map pin adorned with ivory flowers" className="venue-pin-float relative w-full" />
            </div>
            <h3 className="venue-detail mt-3 text-[2.1rem] font-medium leading-tight text-forest">{VENUE_NAME}</h3>
            <p className="venue-detail mt-1 text-[1.12rem] tracking-wide text-forest/80">{VENUE_ADDRESS}</p>
            <div className="venue-detail">
              <a
                href={MAP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-sage px-7 py-3 text-[1.08rem] font-medium tracking-wide text-ivory shadow-[0_10px_22px_-10px_rgba(23,43,73,0.7),inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#304361] hover:shadow-[0_16px_28px_-12px_rgba(23,43,73,0.75)] active:translate-y-0"
              >
                <Icon.Pin className="h-[18px] w-[18px]" />
                View on map
              </a>
            </div>
          </div>
          <Floral corner="tl" size={106} className="-left-5 top-7" depth={0.025} />
          <Floral corner="br" size={106} className="-bottom-3 -right-5" depth={0.025} />
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <LeafPearlDivider />
        <p className="mt-4 text-[1.35rem] text-forest/90">We can't wait to see you</p>
      </Reveal>
    </Section>
  )
}

/* 7. SPECIAL NOTE */
export function SpecialNote() {
  return (
    <Section className="pt-32">
      <Floral corner="tl" size={200} className="-left-8 -top-6" depth={0.05} />
      <EmbossBranch className="pointer-events-none absolute left-1/2 top-1/2 w-[120%] -translate-x-1/2 -translate-y-1/2 rotate-12 opacity-50" />
      <Title>
        With love,
        <br />
        to our dear guests
      </Title>

      <Reveal className="mt-10">
        <blockquote className="relative rounded-[20px] border border-sage/40 bg-ivory/80 px-6 pb-7 pt-9 shadow-[0_14px_30px_-20px_rgba(23,43,73,0.45)]">
          <span className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-sage/40 bg-ivory text-sage">
            <Icon.HeartFill className="h-3.5 w-3.5" />
          </span>
          <p className="text-[1.45rem] italic leading-snug text-forest">
            “Please do join us for my Chachu’s wedding! ❤️”
          </p>
          <footer className="mx-auto mt-4 w-fit rounded-xl border border-gold/45 bg-gold/10 px-3 py-2 text-[1.1rem] font-bold leading-snug text-forest">
            Mohammed Hadi, Ayan Ali &amp; Hasnain
          </footer>
        </blockquote>
      </Reveal>

      <Reveal className="mt-10">
        <DiamondDivider />
        <p className="mt-6 text-[1.25rem] text-forest/90">Your presence makes our joy complete.</p>
        <div className="my-4 flex justify-center" aria-hidden>
          <span className="h-1.5 w-1.5 rotate-45 border border-sage/60" />
        </div>
        <p className="text-[1.25rem] text-forest/90">Your prayers and duas are the loveliest gift.</p>
        <DiamondDivider className="mt-6" />
      </Reveal>

      <Reveal className="mt-8">
        <p className="label-track">With best compliments from</p>
        <ul className="mt-2 space-y-1 text-[1.3rem] font-medium text-forest">
          <li>Late Mr. Rehmatullah Bhai Sopariwala</li>
          <li>Mr. Haider Bhai Sopariwala</li>
          <li>Mr. Shabbir Bhai Sopariwala</li>
          <li>Mr. Aliabbas Sopariwala</li>
          <li>Mr. Murtuza Sopariwala</li>
        </ul>
      </Reveal>
    </Section>
  )
}

export function RsvpContact() {
  return (
    <Section className="py-16">
      <Floral corner="tr" size={130} className="-right-8 -top-3" depth={0.03} />
      <Reveal>
        <p className="label-track">RSVP contact</p>
        <p className="mt-2 text-[1.35rem] font-medium text-forest">Mr. Hasan Ali Sopariwala</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          <a
            href="tel:+919913347940"
            className="inline-flex items-center gap-2 rounded-full border border-sage/50 bg-ivory/70 px-4 py-2 text-[1.05rem] font-medium tracking-[0.04em] text-forest [font-variant-numeric:lining-nums_tabular-nums] transition-all duration-300 hover:-translate-y-0.5 hover:border-sage hover:bg-ivory hover:shadow-[0_8px_18px_-10px_rgba(23,43,73,0.45)]"
          >
            <Icon.Phone className="h-4 w-4 text-sage" />
            99133 47940
          </a>
        </div>
        <address className="mx-auto mt-5 max-w-[20rem] text-[1.05rem] not-italic leading-relaxed text-forest/85">
          B-405, Al Fatima Residency, near Old Bhatta School, Juhapura, Sarkhej 380055
        </address>
      </Reveal>
    </Section>
  )
}

/* 9. FOOTER */
export function Footer() {
  return (
    <footer className="relative overflow-hidden px-7 pb-40 pt-10 text-center">
      <Petals />
      <Reveal>
        <BotanicalDivider />
        <p className="mx-auto mt-6 max-w-[17rem] font-script text-[2.1rem] leading-[1.2] text-forest">With all our love</p>
        <p className="mt-6 text-[0.8rem] tracking-[0.12em] text-sage">
          Made with love by{' '}
          <a href="https://wishnote.co.in" target="_blank" rel="noreferrer" className="underline decoration-sage/30 underline-offset-4 hover:text-forest">
            wishnote.co.in
          </a>
        </p>
      </Reveal>
      <Floral corner="bl" size={190} className="-bottom-6 -left-8" depth={0.03} />
      <Floral corner="br" size={190} className="-bottom-6 -right-8" depth={0.03} />
    </footer>
  )
}

export { SectionBreak }
