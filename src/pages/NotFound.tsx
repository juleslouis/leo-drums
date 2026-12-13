import { Link } from 'react-router-dom'
import { btn } from '../components/ui'
import { usePageTitle } from '../lib/usePageTitle'

export default function NotFound() {
  usePageTitle('Page introuvable')
  return (
    <div className="container-x flex min-h-[60dvh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-[12px] tracking-[0.2em] text-mute">404 · SILENCE</p>
      <h1 className="mt-4 text-[clamp(2rem,5vw,3rem)] font-semibold tracking-tight">Cette page a sauté une mesure.</h1>
      <p className="mt-3 text-soft">Elle n'existe pas, ou plus.</p>
      <Link to="/" className={`${btn.primary} mt-8`}>Retour à l'accueil</Link>
    </div>
  )
}
