import { Link, useLocation, useParams } from 'react-router-dom'
import { getProduct } from '../content/products'
import { Arrow, Check } from '../components/Icons'
import { DemoNote, btn } from '../components/ui'
import { price } from '../lib/format'
import { useStore } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'
import NotFound from './NotFound'

export default function Confirmation() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const { state } = useLocation() as { state?: { order?: string } }
  const { orders } = useStore()
  usePageTitle(product ? 'Commande confirmée' : 'Page introuvable')
  if (!product) return <NotFound />

  const order = state?.order ?? [...orders].reverse().find((o) => o.slug === product.slug)?.id ?? 'DEMO'

  return (
    <div className="container-x flex min-h-[70dvh] items-center py-16">
      <div className="mx-auto w-full max-w-xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-paper text-ink">
          <Check size={28} />
        </span>
        <p className="eyebrow mt-8">Commande simulée · n° {order}</p>
        <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-semibold leading-tight tracking-[-0.03em]">Bienvenue dans {product.name}.</h1>
        <p className="mx-auto mt-4 max-w-md text-[17px] leading-relaxed text-soft">
          Le cours est maintenant dans ton espace élève. Dans la version réelle, tu recevrais aussi un e-mail avec ta facture et ton accès.
        </p>

        <div className="card mt-10 p-6 text-left">
          <dl className="space-y-3 text-[14px]">
            <div className="flex justify-between"><dt className="text-soft">Cours</dt><dd>{product.name}</dd></div>
            <div className="flex justify-between"><dt className="text-soft">Montant</dt><dd>{price(product.price)}</dd></div>
            <div className="flex justify-between"><dt className="text-soft">Paiement</dt><dd className="text-brass">Simulé — aucun débit</dd></div>
          </dl>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to={`/learn/${product.slug}`} className={btn.primary}>Commencer le cours <Arrow size={16} /></Link>
          <Link to="/learn" className={btn.secondary}>Mon espace élève</Link>
        </div>
        <DemoNote className="mt-10 text-left">Aucune transaction n'a eu lieu. L'accès est enregistré uniquement dans ce navigateur.</DemoNote>
      </div>
    </div>
  )
}
