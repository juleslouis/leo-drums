import type { Voice } from '../content/grooves'

/**
 * Batterie vue de dessus — la perspective d'un POV.
 * Illustration originale, utilisée dans les lecteurs de leçons (démo).
 */

type Piece = { v: Voice; cx: number; cy: number; r: number; cymbal?: boolean }

const PIECES: Piece[] = [
  { v: 'crash', cx: 92, cy: 112, r: 62, cymbal: true },
  { v: 'ride', cx: 318, cy: 122, r: 66, cymbal: true },
  { v: 'tom1', cx: 164, cy: 178, r: 38 },
  { v: 'tom2', cx: 246, cy: 174, r: 40 },
  { v: 'hihat', cx: 64, cy: 276, r: 50, cymbal: true },
  { v: 'snare', cx: 154, cy: 300, r: 48 },
  { v: 'floor', cx: 306, cy: 316, r: 56 },
]

const voiceOf = (v: Voice): Voice => (v === 'open' ? 'hihat' : v)

export function DrumKit({ hits = [], tick = 0, className = '' }: { hits?: Voice[]; tick?: number; className?: string }) {
  const hit = new Set(hits.map(voiceOf))
  const kick = hit.has('kick')

  return (
    <svg viewBox="0 0 380 420" className={className} role="img" aria-label="Batterie vue de dessus">
      {/* Grosse caisse : seul le bord supérieur est visible en POV */}
      <rect x="150" y="214" width="110" height="38" rx="14"
        className="transition-colors duration-150"
        fill={kick ? 'var(--color-brass)' : 'var(--color-ink-3)'}
        fillOpacity={kick ? 0.25 : 1}
        stroke={kick ? 'var(--color-brass)' : 'var(--color-line-2)'} strokeWidth="1.5" />
      <text x="205" y="237" textAnchor="middle" className="font-mono" fontSize="8" letterSpacing="1.5"
        fill={kick ? 'var(--color-brass)' : 'var(--color-mute)'}>KICK</text>

      {/* Pédales */}
      <rect x="186" y="370" width="38" height="34" rx="8" fill="var(--color-ink-3)"
        stroke={kick ? 'var(--color-brass)' : 'var(--color-line)'} strokeWidth="1.2" />
      <rect x="54" y="350" width="30" height="30" rx="7" fill="var(--color-ink-3)" stroke="var(--color-line)" strokeWidth="1.2" />

      {PIECES.map((p) => {
        const on = hit.has(p.v)
        return (
          <g key={p.v}>
            {p.cymbal ? (
              <>
                <circle cx={p.cx} cy={p.cy} r={p.r} fill={on ? 'var(--color-brass)' : 'var(--color-ink-2)'}
                  fillOpacity={on ? 0.16 : 1} stroke={on ? 'var(--color-brass)' : 'var(--color-line-2)'} strokeWidth="1.2"
                  className="transition-all duration-200" />
                {[0.78, 0.56, 0.36].map((k) => (
                  <circle key={k} cx={p.cx} cy={p.cy} r={p.r * k} fill="none"
                    stroke={on ? 'var(--color-brass)' : 'var(--color-line)'} strokeOpacity={on ? 0.6 : 1} strokeWidth="0.8" />
                ))}
                <circle cx={p.cx} cy={p.cy} r={p.r * 0.14} fill={on ? 'var(--color-brass)' : 'var(--color-line-2)'} />
              </>
            ) : (
              <>
                <circle cx={p.cx} cy={p.cy} r={p.r} fill="var(--color-ink-3)" stroke={on ? 'var(--color-brass)' : 'var(--color-line-2)'} strokeWidth="5" className="transition-colors duration-150" />
                <circle cx={p.cx} cy={p.cy} r={p.r - 5} fill={on ? 'var(--color-paper)' : 'var(--color-ink-4)'}
                  fillOpacity={on ? 0.9 : 1} className="transition-colors duration-150" />
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const a = (i / 6) * Math.PI * 2
                  return <circle key={i} cx={p.cx + Math.cos(a) * (p.r + 0.5)} cy={p.cy + Math.sin(a) * (p.r + 0.5)} r="2" fill="var(--color-mute)" />
                })}
              </>
            )}
            {on && (
              <circle key={tick} className="hit-ring" cx={p.cx} cy={p.cy} r={p.r} fill="none" stroke="var(--color-brass)" strokeWidth="1.5" />
            )}
          </g>
        )
      })}
    </svg>
  )
}
