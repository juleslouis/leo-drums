import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProduct, lessonCount, totalMinutes } from '../content/products'
import { ArrowLeft, Check, Lock } from '../components/Icons'
import { DemoNote, ProductVisual, btn } from '../components/ui'
import { minutes, price } from '../lib/format'
import { actions, useStore } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'
import NotFound from './NotFound'

const STEPS = ['Récapitulatif', 'Paiement', 'Confirmation']

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] text-soft">{label}</span>
      <input disabled placeholder={placeholder}
        className="h-12 w-full cursor-not-allowed rounded-xl border border-line bg-ink-3 px-4 text-[15px] text-mute placeholder:text-mute/70" />
    </label>
  )
}

export default function Checkout() {
  const { slug } = useParams()
  const product = getProduct(slug)
  usePageTitle(product ? 'Commande' : 'Page introuvable')
  const navigate = useNavigate()
  const { owned } = useStore()
  const [loading, setLoading] = useState(false)
  const [agree, setAgree] = useState(false)

  if (!product) return <NotFound />
  const p = product
  const already = owned.includes(p.slug)

  const submit = () => {
    setLoading(true)
    setTimeout(() => {
      const order = actions.purchase(p.slug)
      navigate(`/checkout/${p.slug}/confirmation`, { state: { order } })
    }, 1400)
  }

  return (
    <div className="container-x pb-24 pt-8 md:pt-12">
      <Link to={`/courses/${p.slug}`} className={`${btn.ghost} -ml-3`}><ArrowLeft size={16} /> Retour au cours</Link>

      {/* Étapes */}
      <ol className="mt-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
        {STEPS.map((s, i) => (
          <li key={s} className={`flex items-center gap-3 ${i <= 1 ? 'text-paper' : 'text-mute'}`}>
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] ${i < 1 ? 'bg-paper text-ink' : i === 1 ? 'border border-paper' : 'border border-line-2'}`}>
              {i < 1 ? <Check size={12} /> : i + 1}
            </span>
            <span className={i === 1 ? '' : 'hidden sm:inline'}>{s}</span>
            {i < STEPS.length - 1 && <span className="h-px w-6 bg-line-2 sm:w-10" />}
          </li>
        ))}
      </ol>

      <h1 className="mt-8 text-[clamp(2rem,4vw,2.8rem)] font-semibold tracking-[-0.03em]">Finaliser la commande</h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        {/* Formulaire */}
        <div className="order-2 space-y-8 lg:order-1">
          <DemoNote>
            Les paiements sont <strong className="text-paper">désactivés</strong> : ce parcours est une simulation. Les champs ci-dessous sont
            verrouillés et aucune information n'est demandée ni enregistrée.
          </DemoNote>

          <section className="card p-6">
            <h2 className="text-[17px] font-semibold">Tes informations</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Prénom" placeholder="Désactivé en démo" />
              <Field label="E-mail" placeholder="Désactivé en démo" />
            </div>
          </section>

          <section className="card p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-[17px] font-semibold">Paiement</h2>
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-mute"><Lock size={12} /> Prestataire non connecté</span>
            </div>
            <div className="mt-5 space-y-4">
              <Field label="Carte" placeholder="Aucun moyen de paiement en démo" />
              <div className="grid grid-cols-2 gap-4">
                <Field label="Expiration" placeholder="—" />
                <Field label="Code" placeholder="—" />
              </div>
            </div>
          </section>

          <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-relaxed text-soft">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-4 w-4 accent-[var(--color-brass)]" />
            <span>Je comprends qu'il s'agit d'une démonstration et qu'aucun achat réel ne sera effectué.</span>
          </label>

          <button type="button" onClick={submit} disabled={!agree || loading} className={`${btn.primary} w-full`}>
            {loading ? (
              <><span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" /> Simulation en cours…</>
            ) : (
              <>Simuler la commande — {price(p.price)}</>
            )}
          </button>
          {already && <p className="text-center text-[13px] text-mute">Ce cours est déjà dans ta bibliothèque de démo. Tu peux quand même simuler la commande.</p>}
        </div>

        {/* Récapitulatif */}
        <aside className="order-1 lg:order-2">
          <div className="card overflow-hidden lg:sticky lg:top-24">
            <div className="aspect-[16/8]"><ProductVisual product={p} wide /></div>
            <div className="p-6">
              <p className="eyebrow">Récapitulatif</p>
              <p className="mt-2 text-[20px] font-semibold tracking-tight">{p.name}</p>
              <p className="mt-1 text-[14px] text-soft">{p.level} · {lessonCount(p)} leçons · {minutes(totalMinutes(p))}</p>
              <dl className="mt-6 space-y-3 border-t border-line pt-5 text-[14px]">
                <div className="flex justify-between"><dt className="text-soft">{p.name}</dt><dd>{price(p.price)}</dd></div>
                <div className="flex justify-between"><dt className="text-soft">Accès</dt><dd>Illimité</dd></div>
                <div className="flex justify-between text-mute"><dt>TVA</dt><dd>selon statut, à définir</dd></div>
                <div className="flex justify-between border-t border-line pt-4 text-[17px] font-semibold"><dt>Total</dt><dd>{price(p.price)}</dd></div>
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
