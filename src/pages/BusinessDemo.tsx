import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { brand } from '../content/brand'
import { cadence, limits, nextSteps, partnership, ranges, scenarios, split } from '../content/business'
import { products } from '../content/products'
import { Info } from '../components/Icons'
import { asset } from '../lib/asset'
import { Reveal, SectionHead } from '../components/ui'
import { compact, number, percent, price, priceRound } from '../lib/format'
import { compute, type Inputs } from '../lib/revenue'
import { usePageTitle } from '../lib/usePageTitle'

type Key = keyof Inputs

const FIELDS: { key: Key; label: string; help: string; unit: string; fmt: (v: number) => string }[] = [
  { key: 'monthlyViews', label: 'Vues mensuelles', help: 'Total des vues TikTok sur un mois, tous comptes confondus.', unit: 'vues', fmt: (v) => number(v) },
  { key: 'clickRate', label: 'Taux de clic vers le site', help: 'Part des vues qui mènent à une visite (lien en bio, mention…).', unit: '%', fmt: percent },
  { key: 'conversionRate', label: 'Taux de conversion', help: 'Part des visiteurs qui achètent un cours.', unit: '%', fmt: percent },
  { key: 'averageCart', label: 'Panier moyen', help: 'Montant moyen dépensé par acheteur.', unit: '€', fmt: price },
]

function Field({ f, value, onChange }: { f: (typeof FIELDS)[number]; value: number; onChange: (v: number) => void }) {
  const r = ranges[f.key]
  const pct = Math.min(100, Math.max(0, ((value - r.min) / (r.max - r.min)) * 100))
  return (
    <div className="border-b border-line py-5 last:border-0">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <label htmlFor={f.key} className="block">
          <span className="block text-[15px] font-medium">{f.label}</span>
          <span className="mt-0.5 block text-[12.5px] leading-snug text-mute">{f.help}</span>
        </label>
        <div className="flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-line-2 bg-ink-3 pr-2.5 focus-within:border-soft">
          <input id={f.key} type="number" inputMode="decimal" value={value} min={0} max={limits[f.key]} step={r.step}
            onChange={(e) => {
              const v = Number(e.target.value.replace(',', '.'))
              if (Number.isFinite(v)) onChange(Math.min(limits[f.key], Math.max(0, v)))
            }}
            className="h-10 w-[112px] bg-transparent pl-3 text-right font-mono text-[14px] tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none" />
          <span className="font-mono text-[11px] text-mute">{f.unit}</span>
        </div>
      </div>
      <input type="range" aria-label={f.label} className="range mt-3" min={r.min} max={r.max} step={r.step}
        value={Math.min(r.max, Math.max(r.min, value))} onChange={(e) => onChange(Number(e.target.value))}
        style={{ ['--p' as string]: `${pct}%` }} />
    </div>
  )
}

function Chart({ current, mode, selected }: { current: Inputs & { label: string }; mode: 'monthly' | 'yearly'; selected: string }) {
  const rows = [
    ...scenarios.map((s) => ({ ...s, custom: s.id === selected })),
    ...(selected === 'custom' ? [{ ...current, id: 'current', custom: true }] : []),
  ]
  const data = rows.map((r) => ({ ...r, value: compute(r)[mode] }))
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className="space-y-5">
      {data.map((d) => {
        const res = compute(d)
        return (
          <div key={d.id}>
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <span className={`text-[14px] ${d.custom ? 'text-brass' : 'text-soft'}`}>{d.label}</span>
              <span className="font-mono text-[13px] tabular-nums">{priceRound(d.value)}</span>
            </div>
            <div className="h-9 overflow-hidden rounded-lg bg-ink-3">
              <div className={`flex h-full items-center rounded-lg px-3 transition-all duration-500 ease-out-soft ${d.custom ? 'bg-brass' : 'bg-paper/85'}`}
                style={{ width: `${Math.max(1.5, (d.value / max) * 100)}%` }}>
                <span className="truncate font-mono text-[10.5px] text-ink">
                  {(d.value / max) * 100 > 28 ? `${number(res.buyers)} acheteurs` : ''}
                </span>
              </div>
            </div>
            <p className="mt-1.5 font-mono text-[10.5px] text-mute">
              {compact(d.monthlyViews)} vues · {percent(d.clickRate)} clic · {percent(d.conversionRate)} conv. · {price(d.averageCart)}
            </p>
          </div>
        )
      })}
    </div>
  )
}

export default function BusinessDemo() {
  usePageTitle('Business demo')
  const [sel, setSel] = useState<string>('prudent')
  const [vals, setVals] = useState<Inputs>(() => {
    const { monthlyViews, clickRate, conversionRate, averageCart } = scenarios[0]
    return { monthlyViews, clickRate, conversionRate, averageCart }
  })
  const [mode, setMode] = useState<'monthly' | 'yearly'>('monthly')
  const r = useMemo(() => compute(vals), [vals])
  const calcRef = useRef<HTMLElement>(null)
  const [calcVisible, setCalcVisible] = useState(false)
  useEffect(() => {
    const el = calcRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setCalcVisible(e.isIntersecting), { rootMargin: '0px 0px -40% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const pick = (id: string) => {
    const s = scenarios.find((x) => x.id === id)!
    setSel(id)
    setVals({ monthlyViews: s.monthlyViews, clickRate: s.clickRate, conversionRate: s.conversionRate, averageCart: s.averageCart })
  }
  const update = (k: Key, v: number) => {
    setVals((x) => ({ ...x, [k]: v }))
    setSel('custom')
  }

  const estViews = cadence.videosPerMonth * cadence.avgViewsPerVideo
  const a = brand.audience
  const avgPrice = products.reduce((n, p) => n + p.price, 0) / products.length

  return (
    <div className="pb-10">
      {/* En-tête */}
      <section className="border-b border-line">
        <div className="container-x pb-14 pt-12 md:pb-20 md:pt-16">
          <div className="flex items-center gap-3">
            {brand.avatarSrc && (
              <img src={asset(brand.avatarSrc)} alt="" className="h-10 w-10 rounded-full object-cover grayscale contrast-125 brightness-[1.35] ring-1 ring-brass/70 ring-offset-2 ring-offset-ink" />
            )}
            <p className="eyebrow">Business demo · document de travail pour {brand.creator} (@leowis42)</p>
          </div>
          <h1 className="h-display mt-5 max-w-4xl">Ce que pourrait devenir l'activité.</h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-soft">
            Un simulateur pour discuter des ordres de grandeur, à partir d'hypothèses que l'on peut modifier ensemble.
            Rien ici n'est une prévision ni une garantie de revenus.
          </p>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: 'Abonnés · 2 comptes', v: `${compact(a.followers + brand.secondAccount.followers)}` },
              { k: "J'aime cumulés", v: compact(a.likes + brand.secondAccount.likes) },
              { k: 'Vidéos à +500 k vues', v: `${a.videosOver500k}` },
              { k: 'Record', v: `${compact(a.topViews)} vues` },
            ].map((s) => (
              <div key={s.k} className="bg-ink-2 p-5">
                <p className="eyebrow">{s.k}</p>
                <p className="mt-2 text-[22px] font-semibold tracking-tight">{s.v}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
            @leowis42 : {compact(a.followers)} abonnés · @leo.wis : {compact(brand.secondAccount.followers)} abonnés, record {compact(brand.secondAccount.topViews)} vues · Source : profils TikTok publics, relevés le {a.checkedAt} · collaboration de marque déjà en place : {a.partner}
          </p>
          <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-line p-5 text-[14px] text-soft sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="text-paper">Repère :</span> {cadence.videosPerMonth} vidéos/mois × {compact(cadence.avgViewsPerVideo)} vues (moyenne des {a.recent.videos} dernières vidéos)
              ≈ <span className="font-semibold text-paper">{number(estViews)} vues par mois</span>.
              <span className="mt-1 block text-[12px] text-mute">
                Médiane de ces vidéos : ≈ {compact(a.recent.median)} vues — la moyenne est tirée par quelques vidéos très vues. Rythme de publication non vérifié.
              </span>
            </p>
            <button type="button" onClick={() => update('monthlyViews', estViews)}
              className="shrink-0 rounded-full border border-line-2 px-4 py-2 text-[13px] text-paper hover:bg-ink-3">
              Utiliser ce repère
            </button>
          </div>
        </div>
      </section>

      {/* Calculateur */}
      <section ref={calcRef} className="container-x py-16 md:py-24">
        <SectionHead eyebrow="Simulateur" title="Calculateur de chiffre d'affaires." />

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Scénarios">
          {scenarios.map((s) => (
            <button key={s.id} type="button" role="tab" aria-selected={sel === s.id} onClick={() => pick(s.id)}
              className={`h-10 rounded-full px-5 text-[14px] transition-colors ${sel === s.id ? 'bg-paper text-ink' : 'border border-line-2 text-soft hover:text-paper'}`}>
              {s.label}
            </button>
          ))}
          <span className={`flex h-10 items-center rounded-full px-5 text-[14px] ${sel === 'custom' ? 'border border-brass text-brass' : 'border border-dashed border-line-2 text-mute'}`}>
            Personnalisé
          </span>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="card px-6 py-2">
            {FIELDS.map((f) => <Field key={f.key} f={f} value={vals[f.key]} onChange={(v) => update(f.key, v)} />)}
          </div>

          <div className="space-y-6">
            <div className="card p-6">
              <p className="eyebrow">Entonnoir mensuel</p>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[
                  { k: 'Vues', v: number(vals.monthlyViews) },
                  { k: 'Visiteurs', v: number(r.visitors) },
                  { k: 'Acheteurs', v: number(r.buyers) },
                ].map((s, i) => (
                  <div key={s.k} className="relative rounded-xl bg-ink-3 px-2 py-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-mute">{s.k}</p>
                    <p className="mt-1.5 text-[clamp(1rem,2.4vw,1.4rem)] font-semibold tabular-nums tracking-tight">{s.v}</p>
                    {i < 2 && <span className="absolute -right-2.5 top-1/2 z-10 -translate-y-1/2 text-mute">›</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="grid sm:grid-cols-2">
                <div className="border-b border-line p-6 sm:border-b-0 sm:border-r">
                  <p className="eyebrow">CA brut mensuel</p>
                  <p className="mt-2 text-[clamp(2rem,4vw,2.8rem)] font-semibold tabular-nums tracking-tight">{price(r.monthly)}</p>
                </div>
                <div className="p-6">
                  <p className="eyebrow">CA brut annuel théorique</p>
                  <p className="mt-2 text-[clamp(2rem,4vw,2.8rem)] font-semibold tabular-nums tracking-tight text-soft">{price(r.yearly)}</p>
                </div>
              </div>
              <div className="grid border-t border-line sm:grid-cols-2">
                <div className="border-b border-line p-6 sm:border-b-0 sm:border-r">
                  <p className="eyebrow flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-brass" />Part de {brand.creator} · {split.creator * 100} %</p>
                  <p className="mt-2 text-[22px] font-semibold tabular-nums">{price(r.creatorMonthly)} <span className="text-[13px] font-normal text-mute">/ mois</span></p>
                  <p className="mt-0.5 font-mono text-[12px] text-mute">{price(r.creatorYearly)} / an</p>
                </div>
                <div className="p-6">
                  <p className="eyebrow flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-paper" />Part du partenaire · {split.partner * 100} %</p>
                  <p className="mt-2 text-[22px] font-semibold tabular-nums">{price(r.partnerMonthly)} <span className="text-[13px] font-normal text-mute">/ mois</span></p>
                  <p className="mt-0.5 font-mono text-[12px] text-mute">{price(r.partnerYearly)} / an</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 rounded-2xl border border-dashed border-line-2 p-5 text-[13px] leading-relaxed text-soft">
              <Info size={18} className="mt-0.5 shrink-0 text-brass" />
              <p>
                Montants exprimés en <strong className="text-paper">chiffre d'affaires brut</strong>, avant frais de paiement, frais de plateforme,
                remboursements, impôts, TVA éventuelle, cotisations et autres charges. Les hypothèses sont illustratives : elles ne constituent
                ni une prévision, ni une promesse de revenus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Résumé collant sur mobile */}
      <div aria-hidden={!calcVisible} className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink/90 px-5 pb-[calc(env(safe-area-inset-bottom)+10px)] pt-2.5 backdrop-blur-xl transition-transform duration-300 lg:hidden ${calcVisible ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="flex items-center justify-between gap-4 text-[13px]">
          <div><p className="font-mono text-[10px] uppercase tracking-wider text-mute">CA brut / mois</p><p className="text-[17px] font-semibold tabular-nums">{price(r.monthly)}</p></div>
          <div className="text-right"><p className="font-mono text-[10px] uppercase tracking-wider text-mute">Part {brand.creator}</p><p className="text-[17px] font-semibold tabular-nums text-brass">{price(r.creatorMonthly)}</p></div>
        </div>
      </div>

      {/* Graphique */}
      <section className="container-x pb-16 md:pb-24">
        <div className="card p-6 md:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Comparaison des scénarios</p>
              <h2 className="mt-2 text-[26px] font-semibold tracking-tight">CA brut {mode === 'monthly' ? 'mensuel' : 'annuel théorique'}</h2>
            </div>
            <div className="flex rounded-full border border-line-2 p-1 text-[13px]">
              {(['monthly', 'yearly'] as const).map((m) => (
                <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m}
                  className={`rounded-full px-4 py-1.5 ${mode === m ? 'bg-paper text-ink' : 'text-soft'}`}>
                  {m === 'monthly' ? 'Mensuel' : 'Annuel'}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8"><Chart current={{ ...vals, label: 'Ton scénario' }} mode={mode} selected={sel} /></div>
        </div>
      </section>

      {/* Offres */}
      <section className="container-x pb-16 md:pb-24">
        <Reveal><SectionHead eyebrow="Gamme" title="Trois offres, trois prix à tester." /></Reveal>
        <div className="mt-10 overflow-hidden rounded-2xl border border-line">
          {products.map((p) => (
            <Link key={p.slug} to={`/courses/${p.slug}`} className="flex items-center gap-5 border-b border-line p-5 last:border-0 hover:bg-ink-2">
              <span className="font-mono text-[12px] text-mute">0{p.order}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{p.name}</span>
                <span className="block truncate text-[13px] text-mute">{p.level}</span>
              </span>
              <span className="font-mono tabular-nums">{price(p.price)}</span>
            </Link>
          ))}
          <div className="flex items-center justify-between bg-ink-2 p-5 text-[13px] text-mute">
            <span>Prix moyen de la gamme</span><span className="font-mono">{price(avgPrice)}</span>
          </div>
        </div>
      </section>

      {/* Partenariat */}
      <section className="container-x pb-16 md:pb-24">
        <Reveal><SectionHead eyebrow="Partenariat" title="Qui fait quoi.">Un partage 50/50 du chiffre d'affaires, avec des rôles clairs. Léo reste musicien ; le partenaire porte l'opérationnel.</SectionHead></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[partnership.creator, partnership.partner].map((side, i) => (
            <div key={side.title} className="card p-7">
              <p className="flex items-center gap-2 text-[19px] font-semibold"><span className={`h-2.5 w-2.5 rounded-full ${i ? 'bg-paper' : 'bg-brass'}`} />{side.title}</p>
              <ul className="mt-5 space-y-3 text-[15px] text-soft">
                {side.items.map((it) => <li key={it} className="border-t border-line pt-3">{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Étapes */}
      <section className="container-x">
        <Reveal><SectionHead eyebrow="Prochaines étapes" title="Valider avant de construire." /></Reveal>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {nextSteps.map((s, i) => (
            <li key={s.title} className="card p-6">
              <span className="font-mono text-[12px] text-brass">0{i + 1}</span>
              <p className="mt-6 text-[18px] font-semibold tracking-tight">{s.title}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
