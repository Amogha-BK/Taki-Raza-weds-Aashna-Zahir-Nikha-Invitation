import { useCallback, useEffect, useState } from 'react'
import weddingSong from './assets/saja-hai-bait-e-ali-o-zahra.mp3'
import Envelope from './components/Envelope'
import { MusicButton, useMusic } from './components/Music'
import { Footer, Hero, Parents, RsvpContact, SaveTheDate, SectionBreak, SpecialNote, Timeline, Venue } from './components/Sections'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [overlay, setOverlay] = useState(true)
  const [revealed, setRevealed] = useState(false)
  const music = useMusic()

  useEffect(() => {
    document.title = 'Mohammed Hadi & Anam Fatema · 28.01.2027'
    document.body.style.overflow = overlay ? 'hidden' : ''
  }, [overlay])

  const handleOpen = useCallback(() => {
    music.play()
    setOpened(true)
    window.scrollTo(0, 0)
  }, [music])

  const handleDone = useCallback(() => setOverlay(false), [])
  const handleReveal = useCallback(() => setRevealed(true), [])

  return (
    <div className="min-h-screen">
      <audio
        ref={music.audio}
        src={weddingSong}
        preload="auto"
        loop
        onPlay={() => music.setPlaying(true)}
        onPause={() => music.setPlaying(false)}
        onError={() => music.setPlaying(false)}
      />
      <MusicButton playing={music.playing} onToggle={music.toggle} visible={opened} />

      <main
        className={`paper relative mx-auto max-w-[430px] overflow-hidden ${revealed ? 'is-open' : ''} shadow-[0_0_0_1px_rgba(216,209,197,0.6),0_30px_80px_-20px_rgba(80,66,44,0.28)]`}
        aria-hidden={overlay}
      >
        <Hero />
        <Parents />
        <SectionBreak />
          <SaveTheDate />
        <SectionBreak />
        <Timeline />
        <Venue />
        <SectionBreak />
        <SpecialNote />
        <SectionBreak />
        <RsvpContact />
        <Footer />
      </main>

      {overlay && <Envelope onOpen={handleOpen} onReveal={handleReveal} onDone={handleDone} />}
    </div>
  )
}
