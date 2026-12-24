import { useRef, useState } from 'react'
import { playVoice } from '../lib/drums'

const steadiness = (gaps: number[]) => {
  const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length
  const spread = Math.sqrt(gaps.reduce((a, g) => a + (g - avg) ** 2, 0) / gaps.length) / avg
  if (spread < 0.04) return 'Really steady.'
  if (spread < 0.09) return 'Pretty steady.'
  return 'A bit wobbly. Try slower.'
}

/** Pad d'entraînement dessiné, sur lequel on tape : mesure le tempo et la régularité. */
export function TapPad() {
  const times = useRef<number[]>([])
  const [count, setCount] = useState(0)
  const [result, setResult] = useState<{ bpm: number; text: string } | null>(null)

  const hit = () => {
    const now = performance.now()
    const prev = times.current
    // Après une pause de deux secondes, on repart de zéro
    const kept = prev.length && now - prev[prev.length - 1] > 2000 ? [] : prev
    times.current = [...kept, now].slice(-9)
    setCount((c) => c + 1)
    playVoice('snare', 0.6)
    const t = times.current
    if (t.length < 5) return setResult(null)
    const gaps = t.slice(1).map((x, i) => x - t[i])
    const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length
    setResult({ bpm: Math.round(60000 / avg), text: steadiness(gaps) })
  }

  const left = count > 0 && count % 2 === 0
  const right = count % 2 === 1
  const stick = (down: boolean, side: 'l' | 'r') => ({
    transform: `rotate(${(side === 'l' ? -1 : 1) * (down ? 0 : 7)}deg)`,
    transformOrigin: side === 'l' ? '70px 420px' : '330px 420px',
    transition: 'transform 90ms ease-out',
  })

  return (
    <div>
      <button type="button" aria-label="Tap the practice pad"
        onPointerDown={(e) => { if (e.button === 0) hit() }}
        onClick={(e) => { if (e.detail === 0) hit() }}
        className="block w-full touch-manipulation select-none rounded-3xl">
        <svg viewBox="0 0 400 420" className="w-full" aria-hidden>
          <circle cx="200" cy="196" r="180" fill="#17171a" stroke="#3a3a40" strokeWidth="2" />
          <circle cx="200" cy="196" r="150" fill="#3b3c41" />
          <circle cx="200" cy="196" r="150" fill="none" stroke="#54555c" strokeWidth="2" />
          <circle cx="200" cy="196" r="52" fill="none" stroke="#6a6b73" strokeWidth="2" />
          {count > 0 && <circle key={count} cx="200" cy="196" r="60" fill="none" stroke="#c8e63c" strokeWidth="3" className="hit-ring" />}
          <g style={stick(left, 'l')}>
            <path d="M64 418 L176 214 L181 217 L78 426 Z" fill="#b5d334" />
            <ellipse cx="181" cy="209" rx="5" ry="9" transform="rotate(29 181 209)" fill="#c8e63c" />
          </g>
          <g style={stick(right, 'r')}>
            <path d="M336 418 L224 214 L219 217 L322 426 Z" fill="#b5d334" />
            <ellipse cx="219" cy="209" rx="5" ry="9" transform="rotate(-29 219 209)" fill="#c8e63c" />
          </g>
        </svg>
      </button>
      <p className="mt-4 min-h-[3rem] text-center text-[15px] text-soft" aria-live="polite">
        {result ? <><span className="font-semibold text-paper">{result.bpm} BPM.</span> {result.text}</>
          : count ? 'Keep going, same speed…' : 'Tap the pad at a steady speed. Sound on.'}
      </p>
    </div>
  )
}
