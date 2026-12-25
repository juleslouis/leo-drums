import { useState } from 'react'
import { firstBeat } from '../content/firstBeat'
import { grooves, type Voice } from '../content/grooves'
import { useGroove } from '../lib/drums'
import { Pause, Play } from './Icons'

const COUNT = ['1', '&', '2', '&', '3', '&', '4', '&']
const LIMBS: { voice: Voice; name: string }[] = [
  { voice: 'hihat', name: 'Right' },
  { voice: 'snare', name: 'Left' },
  { voice: 'kick', name: 'Foot' },
]
const SPEEDS = [{ label: 'Slow', bpm: 56 }, { label: 'Normal', bpm: 80 }]

/** Premier rythme à taper sur une table, un membre à la fois. Son synthétisé. */
export function TableBeat() {
  const [stage, setStage] = useState(0)
  const [bpm, setBpm] = useState(SPEEDS[0].bpm)
  const [playing, setPlaying] = useState(false)
  const current = firstBeat.stages[stage]
  const { step } = useGroove(current.groove, playing, true, bpm)
  const now = step < 0 ? -1 : Math.floor(step / 2)
  const steps = grooves[current.groove].steps

  return (
    <div>
      <div className="flex border-b border-line-2" role="group" aria-label="Exercise step">
        {firstBeat.stages.map((s, i) => (
          <button key={s.label} type="button" aria-pressed={i === stage} onClick={() => setStage(i)}
            className={`-mb-px min-h-12 flex-1 border-b-2 px-1 text-[15px] font-medium transition-colors sm:text-[17px] ${i === stage ? 'border-stick text-paper' : 'border-transparent text-mute hover:text-paper'}`}>
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-[3rem_repeat(8,minmax(0,1fr))] items-center gap-x-1 gap-y-2.5 sm:grid-cols-[4.5rem_repeat(8,minmax(0,1fr))] sm:gap-x-2" aria-hidden>
        <span />
        {COUNT.map((c, i) => (
          <span key={i} className={`text-center font-semibold ${c === '&' ? 'text-[15px]' : 'text-[22px]'} ${i === now ? 'text-stick' : c === '&' ? 'text-mute' : 'text-paper'}`}>{c}</span>
        ))}
        {LIMBS.map(({ voice, name }) => (
          <div key={voice} className="contents">
            <span className={`text-[14px] ${steps[voice] ? 'text-paper' : 'text-line-2'}`}>{name}</span>
            {COUNT.map((_, i) => {
              const hit = steps[voice]?.[i * 2] === 'x'
              return (
                <span key={i} className="flex h-10 items-center justify-center sm:h-14">
                  <span className={`rounded-full ${hit ? `h-7 w-7 sm:h-10 sm:w-10 ${i === now ? 'bg-stick' : 'bg-paper'}` : 'h-1 w-1 bg-line-2'}`} />
                </span>
              )
            })}
          </div>
        ))}
      </div>

      <p className="mt-6 min-h-[5.25rem] max-w-xl text-[17px] leading-relaxed text-soft sm:min-h-[3.5rem]" aria-live="polite">{current.text}</p>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button type="button" onClick={() => setPlaying((p) => !p)}
          className="inline-flex h-12 min-w-[9.5rem] items-center justify-center gap-2.5 rounded-full bg-stick px-6 text-[15px] font-semibold text-ink">
          {playing ? <Pause size={16} /> : <Play size={16} />}{playing ? 'Stop' : 'Play the beat'}
        </button>
        <div className="flex gap-1" role="group" aria-label="Speed">
          {SPEEDS.map((s) => (
            <button key={s.bpm} type="button" aria-pressed={bpm === s.bpm} onClick={() => setBpm(s.bpm)}
              className={`h-11 px-3 text-[15px] underline-offset-[6px] ${bpm === s.bpm ? 'text-paper underline decoration-stick decoration-2' : 'text-mute hover:text-paper'}`}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
