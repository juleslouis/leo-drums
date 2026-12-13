import { Link } from 'react-router-dom'
import { lessonCount, products, totalMinutes } from '../content/products'
import { Check } from '../components/Icons'
import { ProductCard } from '../components/ProductCard'
import { DemoNote, Reveal, SectionHead, btn } from '../components/ui'
import { minutes, price } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'

const ROWS: { label: string; get: (p: (typeof products)[number]) => string }[] = [
  { label: 'Niveau', get: (p) => p.level },
  { label: 'Leçons', get: (p) => `${lessonCount(p)} leçons · ${p.modules.length} modules` },
  { label: 'Vidéo', get: (p) => minutes(totalMinutes(p)) },
  { label: 'Rythme conseillé', get: (p) => p.pace },
  { label: 'Format', get: (p) => p.format },
]

const TOPICS: { label: string; in: number[] }[] = [
  { label: 'Structure et écoute d’un morceau', in: [1, 2, 3] },
  { label: 'Méthode de décomposition', in: [1, 2, 3] },
  { label: 'Régularité et métronome', in: [1, 2, 3] },
  { label: 'Travail des passages difficiles', in: [2, 3] },
  { label: 'Démonstrations multi-angles', in: [2] },
  { label: 'Préparation d’une performance', in: [3] },
  { label: 'Setup, son et enregistrement', in: [3] },
  { label: 'Filmer un POV de batterie', in: [3] },
]

export default function Courses() {
  usePageTitle('Les cours')
  return (
    <>
      <section className="container-x pb-16 pt-14 md:pt-20">
        <Reveal>
          <SectionHead eyebrow="Boutique" title={<>Les cours.<br /><span className="text-soft">Choisis ton point de départ.</span></>}>
            Trois programmes complémentaires. Paiement unique, accès illimité, pas d'abonnement.
          </SectionHead>
        </Reveal>
      </section>

      <section className="container-x">
        <div className="grid gap-5 md:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80} className="h-full"><ProductCard product={p} detailed /></Reveal>
          ))}
        </div>
        <DemoNote className="mt-6">
          Les prix affichés sont des hypothèses à tester. Les programmes sont des concepts : aucun cours n'a encore été enregistré.
        </DemoNote>
      </section>

      {/* COMPARATIF */}
      <section className="container-x pt-24 md:pt-32">
        <Reveal><SectionHead eyebrow="Comparer" title="Quel cours pour toi ?" /></Reveal>
        <Reveal delay={80}>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[720px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-line bg-ink-2">
                  <th className="w-[26%] p-5 font-normal text-mute" />
                  {products.map((p) => (
                    <th key={p.slug} className="p-5 align-top font-normal">
                      <span className="font-mono text-[11px] text-mute">0{p.order}</span>
                      <Link to={`/courses/${p.slug}`} className="mt-1 block text-[17px] font-semibold hover:underline">{p.name}</Link>
                      <span className="mt-1 block text-[20px] font-semibold">{price(p.price)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.label} className="border-b border-line">
                    <td className="p-5 text-mute">{r.label}</td>
                    {products.map((p) => <td key={p.slug} className="p-5 align-top text-soft">{r.get(p)}</td>)}
                  </tr>
                ))}
                {TOPICS.map((t) => (
                  <tr key={t.label} className="border-b border-line last:border-0">
                    <td className="p-5 text-soft">{t.label}</td>
                    {products.map((p) => (
                      <td key={p.slug} className="p-5">
                        {t.in.includes(p.order) ? <Check size={16} className="text-paper" /> : <span className="text-line-2">—</span>}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="p-5" />
                  {products.map((p) => (
                    <td key={p.slug} className="p-5"><Link to={`/courses/${p.slug}`} className={btn.small}>Voir le cours</Link></td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* GUIDE */}
      <section className="container-x pt-24 md:pt-32">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { q: 'Tu débutes ?', a: 'Commence par Drum Cover Starter. Il pose les bases sans prérequis.', to: products[0] },
            { q: 'Tu joues déjà des grooves ?', a: 'Play Like Léo t’apprend à travailler un vrai morceau, passage par passage.', to: products[1] },
            { q: 'Tu veux filmer tes covers ?', a: 'The Drum Cover System couvre tout, jusqu’au tournage du POV.', to: products[2] },
          ].map((g, i) => (
            <Reveal key={g.q} delay={i * 80}>
              <Link to={`/courses/${g.to.slug}`} className="card block h-full p-6 transition-colors hover:border-line-2 hover:bg-ink-3">
                <p className="text-[19px] font-semibold">{g.q}</p>
                <p className="mt-2 leading-relaxed text-soft">{g.a}</p>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-brass">→ {g.to.name}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
