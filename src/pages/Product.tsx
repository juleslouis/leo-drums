import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { brand } from '../content/brand'
import { getProduct, lessonCount, products, totalMinutes, type Lesson } from '../content/products'
import { DemoPlayer } from '../components/DemoPlayer'
import { Arrow, Check, Clock, File, Layers, Lock, Play } from '../components/Icons'
import { Modal } from '../components/Modal'
import { ProductCard } from '../components/ProductCard'
import { Accordion, Crumbs, DemoNote, ProductVisual, Reveal, SectionHead, btn } from '../components/ui'
import { minutes, price } from '../lib/format'
import { useStore } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'
import NotFound from './NotFound'

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  usePageTitle(product ? product.name : 'Page introuvable')
  const { owned } = useStore()
  const [preview, setPreview] = useState<Lesson | null>(null)
  const [openModule, setOpenModule] = useState<string | null>('m1')

  if (!product) return <NotFound />
  const p = product
  const isOwned = owned.includes(p.slug)
  const previews = p.modules.flatMap((m) => m.lessons.filter((l) => l.preview).map((l) => ({ ...l, module: m.title })))
  const others = products.filter((x) => x.slug !== p.slug)
  const accent = `hsl(${p.hue} 70% 62%)`

  const BuyButton = ({ className = '' }: { className?: string }) =>
    isOwned ? (
      <Link to={`/learn/${p.slug}`} className={`${btn.primary} ${className}`}>Accéder au cours <Arrow size={16} /></Link>
    ) : (
      <Link to={`/checkout/${p.slug}`} className={`${btn.primary} ${className}`}>Acheter — {price(p.price)}</Link>
    )

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(50% 50% at 85% 10%, hsl(${p.hue} 60% 45% / .12), transparent 70%)` }} />
        <div className="container-x relative pb-16 pt-10 md:pb-24 md:pt-14">
          <Crumbs items={[{ label: 'Accueil', to: '/' }, { label: 'Cours', to: '/courses' }, { label: p.name }]} />
          <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <Reveal>
                <p className="eyebrow mb-5 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                  Cours 0{p.order} · {p.level}
                </p>
                <h1 className="text-[clamp(2.4rem,6vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.035em]">{p.name}</h1>
                <p className="mt-5 text-[21px] leading-snug text-paper/90">{p.tagline}</p>
                <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-soft">{p.description}</p>
              </Reveal>
              <Reveal delay={100}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <BuyButton />
                  <a href="#programme" className={btn.secondary}>Voir le programme</a>
                </div>
                <p className="mt-4 text-[13px] text-mute">Paiement unique · accès illimité · {isOwned ? 'déjà dans ta bibliothèque (démo)' : 'paiements désactivés en démo'}</p>
              </Reveal>
              <Reveal delay={160}>
                <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
                  {[
                    { k: 'Leçons', v: `${lessonCount(p)}` },
                    { k: 'Modules', v: `${p.modules.length}` },
                    { k: 'Vidéo', v: minutes(totalMinutes(p)) },
                    { k: 'Niveau', v: '●'.repeat(p.levelRank) + '○'.repeat(3 - p.levelRank) },
                  ].map((f) => (
                    <div key={f.k} className="bg-ink-2 p-4">
                      <dt className="eyebrow">{f.k}</dt>
                      <dd className="mt-1.5 text-[18px] font-semibold tracking-tight">{f.v}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
            <Reveal delay={80}>
              {p.media.trailer ? (
                <DemoPlayer groove={p.coverGroove} video={p.media.trailer} duration={60} title={`${p.slug}-trailer`} />
              ) : (
                <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-line lg:aspect-[5/6]">
                  <ProductVisual product={p} large />
                </div>
              )}
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
                {p.media.trailer ? 'Bande-annonce du cours' : `${brand.creator} en POV · la bande-annonce du cours prendra cette place`}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROMESSE */}
      <section className="container-x">
        <Reveal>
          <div className="card flex flex-col gap-4 p-7 md:flex-row md:items-center md:gap-10 md:p-10">
            <p className="eyebrow shrink-0">L'objectif</p>
            <p className="text-[clamp(1.3rem,2.6vw,1.9rem)] font-medium leading-snug tracking-tight">{p.promise}</p>
          </div>
        </Reveal>
      </section>

      {/* BÉNÉFICES */}
      <section className="container-x py-20 md:py-28">
        <Reveal><SectionHead eyebrow="Ce que tu vas apprendre" title="Ce que tu sauras faire." /></Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 70} className="h-full">
              <div className="card h-full p-6">
                <span className="font-mono text-[12px]" style={{ color: accent }}>0{i + 1}</span>
                <h3 className="mt-8 text-[19px] font-semibold tracking-tight">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-soft">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* POUR QUI */}
      <section className="border-y border-line bg-ink-2/40">
        <div className="container-x grid gap-12 py-20 md:grid-cols-2 md:py-24">
          <Reveal>
            <p className="eyebrow mb-4">Pour qui</p>
            <h2 className="text-[28px] font-semibold tracking-tight">Ce cours est fait pour toi si…</h2>
            <ul className="mt-7 space-y-4">
              {p.audience.map((a) => (
                <li key={a} className="flex gap-3 text-[16px] leading-relaxed text-soft">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-paper text-ink"><Check size={12} /></span>{a}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80}>
            <p className="eyebrow mb-4">En toute honnêteté</p>
            <h2 className="text-[28px] font-semibold tracking-tight">Ce n'est probablement pas pour toi si…</h2>
            <ul className="mt-7 space-y-4">
              {p.notFor.map((a) => (
                <li key={a} className="flex gap-3 text-[16px] leading-relaxed text-soft">
                  <span className="mt-1 h-5 w-5 shrink-0 rounded-full border border-line-2" />{a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* PROGRAMME */}
      <section id="programme" className="container-x scroll-mt-24 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <Reveal>
            <SectionHead eyebrow="Programme détaillé" title="Module par module.">
              {lessonCount(p)} leçons réparties en {p.modules.length} modules, environ {minutes(totalMinutes(p))} de vidéo au total. Rythme conseillé : {p.pace}.
            </SectionHead>
          </Reveal>
          <Reveal delay={80}>
            <div className="space-y-3">
              {p.modules.map((m, mi) => {
                const on = openModule === m.id
                const mins = m.lessons.reduce((n, l) => n + l.minutes, 0)
                return (
                  <div key={m.id} className={`overflow-hidden rounded-2xl border transition-colors ${on ? 'border-line-2 bg-ink-2' : 'border-line'}`}>
                    <button type="button" onClick={() => setOpenModule(on ? null : m.id)} aria-expanded={on}
                      className="flex w-full items-start gap-5 p-5 text-left md:p-6">
                      <span className="pt-1 font-mono text-[12px] text-mute">{String(mi + 1).padStart(2, '0')}</span>
                      <span className="flex-1">
                        <span className="block text-[18px] font-semibold tracking-tight">{m.title}</span>
                        <span className="mt-1 block text-[14px] text-soft">{m.summary}</span>
                      </span>
                      <span className="hidden shrink-0 pt-1 font-mono text-[11px] text-mute sm:block">{m.lessons.length} leçons · {minutes(mins)}</span>
                    </button>
                    <div className={`grid transition-all duration-300 ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <ul className="overflow-hidden">
                        {m.lessons.map((l) => (
                          <li key={l.id} className="flex items-center gap-4 border-t border-line px-5 py-4 md:px-6">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-4 text-mute">
                              {l.preview ? <Play size={12} /> : <Lock size={13} />}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-[15px] font-medium">{l.title}</span>
                              <span className="mt-0.5 block truncate text-[13px] text-mute">{l.summary}</span>
                            </span>
                            {l.preview ? (
                              <button type="button" onClick={() => setPreview(l)} className="shrink-0 rounded-full border border-line-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-paper hover:bg-paper hover:text-ink">
                                Aperçu
                              </button>
                            ) : (
                              <span className="shrink-0 font-mono text-[11px] text-mute">{l.minutes} min</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXEMPLES DE LEÇONS */}
      {previews.length > 0 && (
        <section className="container-x pb-20 md:pb-28">
          <Reveal><SectionHead eyebrow="Exemples de leçons" title="Regarde avant d'acheter." /></Reveal>
          <div className={`mt-12 grid gap-6 ${previews.length > 1 ? 'md:grid-cols-2' : 'max-w-3xl'}`}>
            {previews.map((l, i) => (
              <Reveal key={l.id} delay={i * 80}>
                <DemoPlayer groove={l.groove} video={l.video} duration={l.minutes * 60} title={l.id} />
                <p className="eyebrow mt-4">{l.module}</p>
                <h3 className="mt-1.5 text-[19px] font-semibold tracking-tight">{l.title}</h3>
                <p className="mt-1.5 leading-relaxed text-soft">{l.summary}</p>
              </Reveal>
            ))}
          </div>
          <DemoNote className="mt-8">Les leçons ne sont pas encore tournées : ces lecteurs illustrent le format, avec des grooves originaux joués par le navigateur.</DemoNote>
        </section>
      )}

      {/* FORMAT */}
      <section className="border-y border-line bg-ink-2/40">
        <div className="container-x grid gap-12 py-20 md:grid-cols-2 md:py-24">
          <Reveal>
            <SectionHead eyebrow="Format & ressources" title="Ce qui est inclus.">{p.format}.</SectionHead>
            <div className="mt-8 flex flex-wrap gap-3">
              {[{ i: <Clock size={15} />, t: p.pace }, { i: <Layers size={15} />, t: `${p.modules.length} modules` }, { i: <File size={15} />, t: 'Fiches PDF' }].map((x) => (
                <span key={x.t} className="flex items-center gap-2 rounded-full border border-line-2 px-3.5 py-2 text-[13px] text-soft">{x.i}{x.t}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ul className="divide-y divide-line rounded-2xl border border-line bg-ink-2">
              {p.includes.map((inc) => (
                <li key={inc} className="flex items-center gap-4 px-5 py-4 text-[16px]">
                  <Check size={16} className="shrink-0 text-brass" />{inc}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ + ACHAT */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <SectionHead eyebrow="FAQ" title="Questions sur ce cours." className="mb-10" />
            <Accordion items={p.faq} />
          </Reveal>
          <Reveal delay={80}>
            <div className="card sticky top-24 p-7">
              <p className="eyebrow">Cours 0{p.order}</p>
              <p className="mt-2 text-[22px] font-semibold tracking-tight">{p.name}</p>
              <p className="mt-6 text-[40px] font-semibold tracking-tight">{price(p.price)}</p>
              <p className="text-[13px] text-mute">Prix indicatif · paiement unique</p>
              <ul className="my-6 space-y-2.5 border-y border-line py-6 text-[14px] text-soft">
                <li className="flex gap-3"><Check size={15} className="mt-0.5 shrink-0" />{lessonCount(p)} leçons vidéo</li>
                <li className="flex gap-3"><Check size={15} className="mt-0.5 shrink-0" />Fiches PDF téléchargeables</li>
                <li className="flex gap-3"><Check size={15} className="mt-0.5 shrink-0" />Accès illimité, à ton rythme</li>
                <li className="flex gap-3"><Check size={15} className="mt-0.5 shrink-0" />Progression sauvegardée</li>
              </ul>
              <BuyButton className="w-full" />
              <p className="mt-4 text-center text-[12px] text-mute">Mode démo : aucun paiement ne sera effectué.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* AUTRES COURS */}
      <section className="container-x">
        <Reveal><SectionHead eyebrow="Les autres cours" title="Pour aller plus loin." className="mb-10" /></Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {others.map((o) => <ProductCard key={o.slug} product={o} />)}
        </div>
      </section>

      {/* Barre d'achat mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink/90 px-4 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 backdrop-blur-xl md:hidden">
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] text-soft">{p.name}</p>
            <p className="text-[17px] font-semibold">{price(p.price)}</p>
          </div>
          {isOwned ? (
            <Link to={`/learn/${p.slug}`} className={btn.small}>Accéder</Link>
          ) : (
            <Link to={`/checkout/${p.slug}`} className={`${btn.small} h-11 px-5`}>Acheter</Link>
          )}
        </div>
      </div>
      <div className="h-20 md:hidden" />

      <Modal open={!!preview} onClose={() => setPreview(null)} title={preview ? `Aperçu — ${preview.title}` : ''} wide>
        {preview && (
          <>
            <DemoPlayer groove={preview.groove} video={preview.video} duration={preview.minutes * 60} title={preview.id} autoPlay />
            <p className="mt-5 text-[17px] font-semibold">{preview.title}</p>
            <p className="mt-1.5 leading-relaxed text-soft">{preview.summary}</p>
          </>
        )}
      </Modal>
    </>
  )
}
