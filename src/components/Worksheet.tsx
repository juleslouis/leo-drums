import { brand } from '../content/brand'
import { grooves } from '../content/grooves'
import type { Lesson, Product } from '../content/products'
import { StepGrid } from './DemoPlayer'
import { File } from './Icons'
import { DemoNote } from './ui'

/** Aperçu d'une fiche PDF fictive, construite à partir de la leçon. */
export function Worksheet({ product, lesson, name }: { product: Product; lesson: Lesson; name: string }) {
  const g = grooves[lesson.groove]
  const ladder = [g.bpm - 20, g.bpm - 10, g.bpm - 5, g.bpm]
  return (
    <div>
      <div className="rounded-2xl bg-paper p-6 text-ink sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-ink/15 pb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">{brand.name} · {product.name}</p>
            <p className="mt-2 text-[22px] font-semibold leading-tight tracking-tight">{name}</p>
            <p className="mt-1 text-[13px] text-ink/60">Leçon : {lesson.title}</p>
          </div>
          <File size={26} className="shrink-0 text-ink/40" />
        </div>

        <div className="mt-6 grid gap-8 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">Objectifs</p>
            <ul className="mt-3 space-y-2 text-[14px]">
              {lesson.objectives.map((o) => (
                <li key={o} className="flex gap-2.5"><span className="mt-1 h-3.5 w-3.5 shrink-0 rounded-[4px] border border-ink/40" />{o}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">Paliers de tempo</p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {ladder.map((b, i) => (
                <div key={b} className="rounded-lg border border-ink/15 p-2 text-center">
                  <p className="text-[15px] font-semibold">{b}</p>
                  <p className="font-mono text-[9px] text-ink/50">BPM · J{i * 2 + 1}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-ink p-4 text-paper">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Grille · {g.name} · 1 mesure</p>
          <StepGrid groove={lesson.groove} step={-1} />
        </div>

        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">Notes</p>
        <div className="mt-3 space-y-5">
          {[0, 1, 2].map((i) => <div key={i} className="h-px bg-ink/15" />)}
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <DemoNote className="flex-1">Fiche fictive générée pour la démonstration. Le vrai PDF sera téléchargeable ici.</DemoNote>
        <button type="button" disabled className="h-11 shrink-0 cursor-not-allowed rounded-full border border-line-2 px-5 text-[14px] text-mute">
          Télécharger le PDF
        </button>
      </div>
    </div>
  )
}
