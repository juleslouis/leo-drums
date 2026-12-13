import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { allLessons, getProduct, type Lesson as LessonT, type Product } from '../content/products'
import { DemoPlayer } from '../components/DemoPlayer'
import { Arrow, ArrowLeft, Check, File, Lock, Next, Play } from '../components/Icons'
import { Modal } from '../components/Modal'
import { Worksheet } from '../components/Worksheet'
import { Crumbs, DemoNote, ProductVisual, btn } from '../components/ui'
import { minutes, price } from '../lib/format'
import { actions, useStore } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'
import { Progress, courseProgress } from './Dashboard'
import NotFound from './NotFound'

function LockedCourse({ product }: { product: Product }) {
  return (
    <div className="container-x flex min-h-[60dvh] items-center py-16">
      <div className="mx-auto max-w-md text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ink-4 text-soft"><Lock size={22} /></span>
        <h1 className="mt-6 text-[28px] font-semibold tracking-tight">{product.name} n'est pas encore dans ta bibliothèque.</h1>
        <p className="mt-3 text-soft">Simule l'achat pour débloquer le cours dans l'espace de démonstration.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to={`/checkout/${product.slug}`} className={btn.primary}>Débloquer — {price(product.price)}</Link>
          <Link to={`/courses/${product.slug}`} className={btn.secondary}>Voir le programme</Link>
        </div>
      </div>
    </div>
  )
}

function LessonList({ product, current, compact = false }: { product: Product; current?: string; compact?: boolean }) {
  const { completed } = useStore()
  const done = completed[product.slug] ?? []
  return (
    <div className="space-y-6">
      {product.modules.map((m, mi) => (
        <div key={m.id}>
          <p className="eyebrow mb-2 px-1">Module {mi + 1} · {m.title}</p>
          <ul className={compact ? '' : 'overflow-hidden rounded-2xl border border-line'}>
            {m.lessons.map((l) => {
              const isDone = done.includes(l.id)
              const isCur = current === l.id
              return (
                <li key={l.id} className={compact ? '' : 'border-b border-line last:border-0'}>
                  <Link to={`/learn/${product.slug}/${l.id}`}
                    className={`flex items-center gap-3 px-3 py-3 transition-colors ${compact ? 'rounded-xl' : 'px-4'} ${isCur ? 'bg-ink-4' : 'hover:bg-ink-3'}`}>
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${isDone ? 'bg-brass text-ink' : isCur ? 'bg-paper text-ink' : 'border border-line-2 text-mute'}`}>
                      {isDone ? <Check size={13} /> : isCur ? <Play size={10} /> : <span className="font-mono text-[10px]">{l.id.split('-l')[1]}</span>}
                    </span>
                    <span className={`min-w-0 flex-1 truncate text-[14px] ${isCur ? 'text-paper' : 'text-soft'}`}>{l.title}</span>
                    <span className="shrink-0 font-mono text-[11px] text-mute">{l.minutes} min</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}

/* ---------------- Vue d'ensemble d'un cours ---------------- */
export function CourseHome() {
  const { slug } = useParams()
  const product = getProduct(slug)
  usePageTitle(product ? product.name : 'Page introuvable')
  const { owned, completed } = useStore()
  const [sheet, setSheet] = useState<{ lesson: LessonT; name: string } | null>(null)
  if (!product) return <NotFound />
  if (!owned.includes(product.slug)) return <LockedCourse product={product} />

  const lessons = allLessons(product)
  const pr = courseProgress(product.slug, completed)
  const next = lessons.find((l) => !completed[product.slug]?.includes(l.id)) ?? lessons[0]
  const resources = lessons.flatMap((l) => (l.resources ?? []).map((r) => ({ name: r, lesson: l })))

  return (
    <div className="container-x pb-24 pt-8 md:pt-12">
      <Crumbs items={[{ label: 'Mes cours', to: '/learn' }, { label: product.name }]} />
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="overflow-hidden rounded-3xl border border-line">
            <div className="aspect-[21/9]"><ProductVisual product={product} large wide /></div>
          </div>
          <h1 className="mt-8 text-[clamp(2rem,4.5vw,3rem)] font-semibold tracking-[-0.03em]">{product.name}</h1>
          <p className="mt-2 text-[17px] text-soft">{product.tagline}</p>
          <div className="mt-8 rounded-2xl border border-line bg-ink-2 p-5">
            <div className="mb-2.5 flex justify-between font-mono text-[11px] text-mute">
              <span>Progression · {Math.round(pr.pct)} %</span><span>{pr.done}/{pr.total} leçons</span>
            </div>
            <Progress value={pr.pct} />
            <Link to={`/learn/${product.slug}/${next.id}`} className={`${btn.primary} mt-5 w-full sm:w-auto`}>
              {pr.done === 0 ? 'Commencer' : pr.done === pr.total ? 'Revoir le cours' : 'Continuer'} : {next.title} <Arrow size={16} />
            </Link>
          </div>
          <h2 className="mb-5 mt-14 text-[22px] font-semibold tracking-tight">Modules et leçons</h2>
          <LessonList product={product} />
        </div>

        <aside className="space-y-6">
          <div className="card p-6 lg:sticky lg:top-24">
            <p className="eyebrow">Supports PDF</p>
            <ul className="mt-4 space-y-2">
              {resources.map((r) => (
                <li key={r.name}>
                  <button type="button" onClick={() => setSheet({ lesson: r.lesson, name: r.name })}
                    className="flex w-full items-center gap-3 rounded-xl border border-line px-3.5 py-3 text-left text-[14px] transition-colors hover:border-line-2 hover:bg-ink-3">
                    <File size={17} className="shrink-0 text-brass" />
                    <span className="min-w-0 flex-1 truncate">{r.name}</span>
                    <span className="font-mono text-[10px] text-mute">PDF</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-line pt-5 text-[13px] leading-relaxed text-mute">
              {minutes(lessons.reduce((n, l) => n + l.minutes, 0))} de vidéo · rythme conseillé : {product.pace}.
            </div>
          </div>
        </aside>
      </div>
      <Modal open={!!sheet} onClose={() => setSheet(null)} title={sheet?.name ?? ''} wide>
        {sheet && <Worksheet product={product} lesson={sheet.lesson} name={sheet.name} />}
      </Modal>
    </div>
  )
}

/* ---------------- Lecteur de leçon ---------------- */
export function LessonPage() {
  const { slug, lessonId } = useParams()
  const product = getProduct(slug)
  const navigate = useNavigate()
  const { owned, completed } = useStore()
  const [sheet, setSheet] = useState<string | null>(null)
  const [ended, setEnded] = useState(false)
  const lessons = product ? allLessons(product) : []
  const idx = lessons.findIndex((l) => l.id === lessonId)
  const lesson = lessons[idx]
  usePageTitle(lesson ? lesson.title : 'Page introuvable')

  const canView = !!product && owned.includes(product.slug)
  useEffect(() => {
    if (slug && lessonId && canView) actions.visit(slug, lessonId)
    setEnded(false)
  }, [slug, lessonId, canView])

  if (!product) return <NotFound />
  if (!owned.includes(product.slug)) return <LockedCourse product={product} />
  if (!lesson) return <NotFound />

  const isDone = completed[product.slug]?.includes(lesson.id) ?? false
  const prev = lessons[idx - 1]
  const next = lessons[idx + 1]
  const mIndex = product.modules.findIndex((m) => m.id === lesson.moduleId)

  const goNext = () => {
    actions.markComplete(product.slug, lesson.id)
    if (next) navigate(`/learn/${product.slug}/${next.id}`)
    else navigate(`/learn/${product.slug}`)
  }

  return (
    <div className="container-x pb-24 pt-6 md:pt-10">
      <div className="flex items-center justify-between gap-4">
        <Link to={`/learn/${product.slug}`} className={`${btn.ghost} -ml-3`}><ArrowLeft size={16} /> {product.name}</Link>
        <span className="font-mono text-[11px] text-mute">Leçon {idx + 1} / {lessons.length}</span>
      </div>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0">
          <DemoPlayer groove={lesson.groove} video={lesson.video} duration={lesson.minutes * 60} title={lesson.id} onEnded={() => setEnded(true)} />

          {ended && (
            <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-line-2 bg-ink-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[14px] text-soft">Leçon terminée. On passe à la suite ?</p>
              <button type="button" onClick={goNext} className={btn.small}>{next ? 'Leçon suivante' : 'Terminer le cours'} <Next size={13} /></button>
            </div>
          )}

          <div className="mt-8">
            <p className="eyebrow">Module {mIndex + 1} · {lesson.moduleTitle}</p>
            <h1 className="mt-2 text-[clamp(1.7rem,3.5vw,2.4rem)] font-semibold leading-tight tracking-[-0.025em]">{lesson.title}</h1>
            <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-soft">{lesson.summary}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => actions.toggleComplete(product.slug, lesson.id)} aria-pressed={isDone}
              className={isDone ? `${btn.secondary} border-brass text-brass` : btn.secondary}>
              <Check size={16} /> {isDone ? 'Terminée' : 'Marquer comme terminée'}
            </button>
            <button type="button" onClick={goNext} className={btn.primary}>
              {next ? 'Leçon suivante' : 'Terminer le cours'} <Arrow size={16} />
            </button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="card p-6">
              <p className="eyebrow">Objectifs de la leçon</p>
              <ul className="mt-4 space-y-2.5 text-[15px] text-soft">
                {lesson.objectives.map((o) => <li key={o} className="flex gap-3"><Check size={15} className="mt-1 shrink-0 text-brass" />{o}</li>)}
              </ul>
            </div>
            <div className="card p-6">
              <p className="eyebrow">Supports</p>
              {lesson.resources?.length ? (
                <ul className="mt-4 space-y-2">
                  {lesson.resources.map((r) => (
                    <li key={r}>
                      <button type="button" onClick={() => setSheet(r)} className="flex w-full items-center gap-3 rounded-xl border border-line px-3.5 py-3 text-left text-[14px] hover:border-line-2 hover:bg-ink-3">
                        <File size={17} className="shrink-0 text-brass" /><span className="flex-1">{r}</span><span className="font-mono text-[10px] text-mute">PDF</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <button type="button" onClick={() => setSheet('Fiche de travail')} className="mt-4 flex w-full items-center gap-3 rounded-xl border border-line px-3.5 py-3 text-left text-[14px] hover:border-line-2 hover:bg-ink-3">
                  <File size={17} className="shrink-0 text-brass" /><span className="flex-1">Fiche de travail</span><span className="font-mono text-[10px] text-mute">PDF</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-8 flex justify-between gap-4 border-t border-line pt-6">
            {prev ? (
              <Link to={`/learn/${product.slug}/${prev.id}`} className="group min-w-0 text-left">
                <span className="eyebrow">← Précédente</span>
                <span className="mt-1 block truncate text-[14px] text-soft group-hover:text-paper">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link to={`/learn/${product.slug}/${next.id}`} className="group min-w-0 text-right">
                <span className="eyebrow">Suivante →</span>
                <span className="mt-1 block truncate text-[14px] text-soft group-hover:text-paper">{next.title}</span>
              </Link>
            )}
          </div>
          <DemoNote className="mt-8">Lecteur de démonstration : la durée et le groove illustrent le format. La vraie vidéo de la leçon prendra sa place.</DemoNote>
        </div>

        <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
          <div className="card p-4">
            {(() => {
              const pr = courseProgress(product.slug, completed)
              return (
                <div className="mb-5 px-1 pt-1">
                  <div className="mb-2 flex justify-between font-mono text-[11px] text-mute"><span>Progression</span><span>{pr.done}/{pr.total}</span></div>
                  <Progress value={pr.pct} />
                </div>
              )
            })()}
            <LessonList product={product} current={lesson.id} compact />
          </div>
        </aside>
      </div>

      <Modal open={!!sheet} onClose={() => setSheet(null)} title={sheet ?? ''} wide>
        {sheet && <Worksheet product={product} lesson={lesson} name={sheet} />}
      </Modal>
    </div>
  )
}
