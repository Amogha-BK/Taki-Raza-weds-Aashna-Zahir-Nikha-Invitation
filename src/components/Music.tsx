import { useCallback, useRef, useState } from 'react'
import { Icon } from './ornaments'

export function useMusic() {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)

  const play = useCallback(() => {
    void audio.current?.play().catch(() => setPlaying(false))
  }, [])

  const toggle = useCallback(() => {
    if (audio.current?.paused) play()
    else audio.current?.pause()
  }, [play])

  return { audio, playing, setPlaying, play, toggle }
}

export function MusicButton({ playing, onToggle, visible }: { playing: boolean; onToggle: () => void; visible: boolean }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? 'Pause music' : 'Play music'}
      aria-pressed={playing}
      className={`fixed top-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-sage/50 bg-ivory/70 text-forest shadow-[0_6px_20px_-6px_rgba(37,66,49,0.35)] backdrop-blur-md transition-all duration-700 ease-out hover:scale-105 active:scale-95 ${
        visible ? 'opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'
      }`}
      style={{ right: 'max(1rem, calc(50vw - 215px + 1rem))' }}
    >
      <span className="absolute inset-1 rounded-full border border-white/80" aria-hidden />
      {playing ? (
        <span className="flex h-4 items-end gap-[3px]" aria-hidden>
          {[0, 0.25, 0.5, 0.15].map((d, i) => (
            <span key={i} className="eq-bar block h-4 w-[2.5px] rounded-full bg-sage" style={{ animationDelay: `${d}s` }} />
          ))}
        </span>
      ) : (
        <Icon.Music className="h-5 w-5" />
      )}
    </button>
  )
}
