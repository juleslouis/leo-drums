import { useEffect, useRef, useState } from 'react'
import { grooves, type GrooveKey, type Voice } from '../content/grooves'
import { asset } from '../lib/asset'
import { useGroove } from '../lib/drums'
import { clock } from '../lib/format'
import { DrumKit } from './DrumKit'
import { Mute, Pause, Play, Volume } from './Icons'

const LABELS: Record<Voice, string> = {
  crash: 'Crash', ride: 'Ride', hihat: 'Charleston', open: 'Charl. ouv.', tom1: 'Tom 1', tom2: 'Tom 2',
  snare: 'Caisse cl.', floor: 'Tom basse', kick: 'Gr. caisse',
}
const ORDER: Voice[] = ['crash', 'ride', 'open', 'hihat', 'tom1', 'tom2', 'snare', 'floor', 'kick']

export function StepGrid({ groove, step }: { groove: GrooveKey; step: number }) {
  const g = grooves[groove]
  const rows = ORDER.filter((v) => g.steps[v])
  return (
    <div className="w-full font-mono text-[10px]">
      {rows.map((v) => (
        <div key={v} className="flex items-center gap-2 py-[3px]">
          <span className="w-[68px] shrink-0 truncate text-mute">{LABELS[v]}</span>
          <div className="grid flex-1 grid-cols-16 gap-[3px]" style={{ gridTemplateColumns: 'repeat(16, minmax(0, 1fr))' }}>
            {g.steps[v]!.split('').map((c, i) => {
              const on = c !== '-'
              const now = i === step
              return (
                <span key={i}
                  className={`h-3 rounded-[3px] transition-colors duration-75 ${i % 4 === 0 ? 'ml-[2px]' : ''} ${
                    on ? (now ? 'bg-brass' : 'bg-paper/80') : now ? 'bg-line-2' : 'bg-ink-4'
                  }`} />
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

type Props = {
  groove: GrooveKey
  title?: string
  /** Durée simulée de la leçon, en secondes. */
  duration?: number
  video?: string | null
  vertical?: boolean
  autoPlay?: boolean
  /** Recommence automatiquement à la fin. */
  loop?: boolean
  onEnded?: () => void
  className?: string
}

export function DemoPlayer({ groove, title, duration = 90, video, vertical = false, autoPlay = false, loop = false, onEnded, className = '' }: Props) {
  const [playing, setPlaying] = useState(autoPlay)
  const [sound, setSound] = useState(false)
  const [t, setTState] = useState(0)
  const tRef = useRef(0)
  const setT = (v: number) => {
    tRef.current = v
    setTState(v)
  }
  const endRef = useRef(onEnded)
  endRef.current = onEnded
  const { step, hits, tick } = useGroove(groove, playing, sound)
  const g = grooves[groove]

  // Réinitialise quand la leçon change
  useEffect(() => {
    setT(0)
    setPlaying(autoPlay)
  }, [groove, title, duration, autoPlay])

  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    let raf = 0
    const loop_ = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      const n = tRef.current + dt
      if (n >= duration && loop) {
        tRef.current = 0
        setT(0)
        raf = requestAnimationFrame(loop_)
        return
      }
      if (n >= duration) {
        tRef.current = duration
        setT(duration)
        setPlaying(false)
        endRef.current?.()
        return
      }
      tRef.current = n
      setT(n)
      raf = requestAnimationFrame(loop_)
    }
    raf = requestAnimationFrame(loop_)
    return () => cancelAnimationFrame(raf)
  }, [playing, duration, loop])

  const toggle = () => {
    if (!playing && t >= duration) setT(0)
    setPlaying((p) => !p)
  }

  if (video) {
    return (
      <div className={`overflow-hidden rounded-2xl border border-line bg-black ${className}`}>
        <video src={asset(video)} controls playsInline className={`w-full ${vertical ? 'aspect-[9/16]' : 'aspect-video'} object-cover`} onEnded={onEnded} />
      </div>
    )
  }

  const pct = (t / duration) * 100

  return (
    <div className={`group relative overflow-hidden rounded-2xl border border-line bg-ink-2 grain ${className}`}>
      <div className={`relative ${vertical ? 'aspect-[9/16]' : 'aspect-[4/5] sm:aspect-video'}`}>
        {/* Scène */}
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Lecture'}
          className={`absolute inset-0 flex ${vertical ? 'flex-col' : 'flex-col sm:flex-row'} items-center justify-center gap-4 ${vertical ? 'px-3 pb-4 pt-12' : 'p-5 sm:p-8'} text-left`}>
          <DrumKit hits={hits} tick={tick} className={vertical ? 'w-full max-w-[340px]' : 'w-[72%] max-w-[320px] sm:w-[44%]'} />
          {vertical ? (
            <div className="w-full opacity-80">
              <StepGrid groove={groove} step={step} />
            </div>
          ) : (
            <div className="w-full sm:w-[48%]">
              <p className="eyebrow mb-3">Grille · {g.name}</p>
              <StepGrid groove={groove} step={step} />
            </div>
          )}
        </button>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full border border-line-2 bg-ink/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-soft backdrop-blur">
            Démo du format
          </span>
          {playing && (
            <span className="flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] text-paper backdrop-blur">
              <span className="rec-dot h-1.5 w-1.5 rounded-full bg-[#ff5a3c]" /> POV
            </span>
          )}
        </div>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] text-soft backdrop-blur">
          {g.bpm} BPM
        </span>

        {!playing && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/45 backdrop-blur-[1.5px]">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-paper text-ink shadow-2xl shadow-black/60 transition-transform duration-300 group-hover:scale-105">
              <Play size={22} />
            </span>
          </div>
        )}
      </div>

      {/* Contrôles */}
      <div className="flex items-center gap-3 border-t border-line bg-ink/60 px-3 py-2.5 backdrop-blur">
        <button type="button" onClick={toggle} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-paper hover:bg-ink-4"
          aria-label={playing ? 'Pause' : 'Lecture'}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <span className="shrink-0 whitespace-nowrap font-mono text-[11px] tabular-nums text-soft">
          {clock(t)} / {clock(duration)}
        </span>
        <input type="range" min={0} max={duration} step={0.1} value={t} aria-label="Position"
          onChange={(e) => setT(Number(e.target.value))}
          className="range flex-1" style={{ ['--p' as string]: `${pct}%` }} />
        <button type="button" onClick={() => setSound((s) => !s)}
          className={`flex h-8 shrink-0 items-center gap-1.5 rounded-full px-2.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
            sound ? 'bg-paper text-ink' : 'text-soft hover:bg-ink-4'
          }`}
          aria-pressed={sound} aria-label="Son du groove">
          {sound ? <Volume size={15} /> : <Mute size={15} />}
          <span className="hidden sm:inline">Son</span>
        </button>
      </div>
    </div>
  )
}
