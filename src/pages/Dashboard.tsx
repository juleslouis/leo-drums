import { Link } from 'react-router-dom'
import { allLessons, getProduct, lessonCount, products, totalMinutes } from '../content/products'
import { Arrow, Lock, Play } from '../components/Icons'
import { DemoNote, ProductVisual, btn } from '../components/ui'
import { minutes, price } from '../lib/format'
import { actions, useStore } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'

export function Progress({ value, className = '' }: { value: number; className?: string }) {
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-ink-4 ${className}`} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-brass transition-all duration-700 ease-out-soft" style={{ width: `${value}%` }} />
    </div>
  )
}

export const courseProgress = (slug: string, completed: Record<string, string[]>) => {
  const p = getProduct(slug)!
  const done = (completed[slug] ?? []).length
  const total = lessonCount(p)
  return { done, total, pct: total ? (done / total) * 100 : 0 }
}

export default function Dashboard() {
  usePageTitle('Espace élève')
  const { owned, completed, lastLesson } = useStore()
  const mine = products.filter((p) => owned.includes(p.slug))
  const locked = products.filter((p) => !owned.includes(p.slug))

  const last = lastLesson && owned.includes(lastLesson.slug) ? getProduct(lastLesson.slug) : mine[0]
  const lastL = last ? allLessons(last).find((l) => l.id === lastLesson?.lessonId) ?? allLessons(last)[0] : null

  const doneTotal = mine.reduce((n, p) => n + (completed[p.slug]?.length ?? 0), 0)
  const minsDone = mine.reduce((n, p) => n + allLessons(p).filter((l) => completed[p.slug]?.includes(l.id)).reduce((k, l) => k + l.minutes, 0), 0)

  return (
    <div className="container-x pb-24 pt-10 md:pt-14">
      <div>
        <p className="eyebrow">Espace élève · compte de démonstration</p>
        <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.4rem)] font-semibold tracking-[-0.03em]">Bienvenue dans ton espace.</h1>
      </div>

      {/* Continuer */}
      {last && lastL && (
        <div>
          <Link to={`/learn/${last.slug}/${lastL.id}`}
            className="group mt-10 grid overflow-hidden rounded-3xl border border-line bg-ink-2 transition-colors hover:border-line-2 md:grid-cols-[1.1fr_1fr]">
            <div className="relative aspect-[16/9] md:aspect-auto">
              <ProductVisual product={last} large wide />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-paper text-ink shadow-2xl transition-transform duration-300 group-hover:scale-105"><Play size={22} /></span>
              </span>
            </div>
            <div className="flex flex-col p-7 md:p-10">
              <p className="eyebrow">Dernière leçon consultée</p>
              <p className="mt-3 text-[14px] text-soft">{last.name} · {lastL.moduleTitle}</p>
              <h2 className="mt-1.5 text-[26px] font-semibold leading-tight tracking-tight">{lastL.title}</h2>
              <p className="mt-3 leading-relaxed text-soft">{lastL.summary}</p>
              <div className="mt-auto pt-8">
                {(() => {
                  const pr = courseProgress(last.slug, completed)
                  return (
                    <>
                      <div className="mb-2 flex justify-between font-mono text-[11px] text-mute"><span>Progression du cours</span><span>{pr.done}/{pr.total}</span></div>
                      <Progress value={pr.pct} />
                    </>
                  )
                })()}
                <span className={`${btn.primary} mt-6`}>Continuer <Arrow size={16} /></span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Stats */}
      <div>
        <dl className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {[
            { k: 'Cours', v: mine.length },
            { k: 'Leçons terminées', v: doneTotal },
            { k: 'Temps de vidéo vu', v: minutes(minsDone) },
          ].map((s) => (
            <div key={s.k} className="bg-ink-2 p-5">
              <dt className="eyebrow">{s.k}</dt>
              <dd className="mt-2 text-[22px] font-semibold tracking-tight">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Mes formations */}
      <section className="mt-16">
        <h2 className="text-[22px] font-semibold tracking-tight">Mes formations</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {mine.map((p) => {
            const pr = courseProgress(p.slug, completed)
            return (
              <Link key={p.slug} to={`/learn/${p.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-ink-2 transition-colors hover:border-line-2">
                <div className="aspect-[16/9]"><ProductVisual product={p} wide /></div>
                <div className="p-5">
                  <p className="text-[18px] font-semibold tracking-tight">{p.name}</p>
                  <p className="mt-1 text-[13px] text-mute">{p.modules.length} modules · {lessonCount(p)} leçons · {minutes(totalMinutes(p))}</p>
                  <div className="mt-5 mb-2 flex justify-between font-mono text-[11px] text-mute"><span>{Math.round(pr.pct)} %</span><span>{pr.done}/{pr.total} leçons</span></div>
                  <Progress value={pr.pct} />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {locked.length > 0 && (
        <section className="mt-16">
          <h2 className="text-[22px] font-semibold tracking-tight">Disponibles dans la boutique</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {locked.map((p) => (
              <Link key={p.slug} to={`/courses/${p.slug}`} className="flex items-center gap-5 rounded-2xl border border-line p-4 transition-colors hover:border-line-2 hover:bg-ink-2">
                <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl"><ProductVisual product={p} /></div>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 font-semibold"><Lock size={14} className="text-mute" />{p.name}</p>
                  <p className="mt-1 truncate text-[13px] text-mute">{p.tagline}</p>
                </div>
                <span className="shrink-0 text-[15px] font-medium">{price(p.price)}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <DemoNote className="mt-16">
        Espace de démonstration : la progression est enregistrée uniquement dans ce navigateur.{' '}
        <button type="button" onClick={() => actions.reset()} className="underline underline-offset-2 hover:text-paper">Réinitialiser la démo</button>
      </DemoNote>
    </div>
  )
}
