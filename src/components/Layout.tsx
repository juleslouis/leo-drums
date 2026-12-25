import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { brand } from '../content/brand'
import { products } from '../content/products'
import { Close, Menu } from './Icons'
import { Logo, btn } from './ui'

const NAV = [
  { to: '/courses', label: 'Les cours' },
  { to: '/#methode', label: 'La méthode' },
  { to: '/#faq', label: 'FAQ' },
]

function DemoBar() {
  if (!brand.demo.enabled) return null
  return (
    <div className="relative z-50 border-b border-line bg-ink-2 text-center">
      <p className="container-x py-2 text-[12px] text-soft">
        <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-brass" />
        <span className="hidden sm:inline">{brand.demo.banner}</span>
        <span className="sm:hidden">{brand.demo.bannerShort}</span>
      </p>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { key } = useLocation()

  // Ferme le menu à chaque clic de navigation, même vers la page courante
  useEffect(() => setOpen(false), [key])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
    <header className={`sticky top-0 z-40 transition-colors duration-300 ${scrolled || open ? 'border-b border-line bg-ink/85 backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" aria-label={`${brand.name} — accueil`}><Logo /></Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to}
              className={({ isActive }) => `rounded-full px-4 py-2 text-[14px] transition-colors ${isActive && !n.to.includes('#') ? 'text-paper' : 'text-soft hover:text-paper'}`}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/learn" className="hidden rounded-full px-4 py-2 text-[14px] text-soft transition-colors hover:text-paper sm:inline-flex">
            Espace élève
          </Link>
          <Link to="/courses" className={btn.small}>Voir les cours</Link>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full text-paper hover:bg-ink-3 md:hidden">
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

    </header>
      {/* Menu mobile */}
    <div className={`fixed inset-0 z-30 bg-ink pt-[6.5rem] transition-all duration-300 md:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
      <nav className="container-x flex h-full flex-col overflow-y-auto pb-[calc(env(safe-area-inset-bottom)+2.5rem)]">
        {[...NAV, { to: '/learn', label: 'Espace élève' }].map((n, i) => (
          <Link key={n.to} to={n.to}
            className="border-b border-line py-5 text-[28px] font-semibold tracking-tight transition-all duration-500"
            style={{ transitionDelay: open ? `${i * 40}ms` : '0ms', transform: open ? 'none' : 'translateY(8px)', opacity: open ? 1 : 0 }}>
            {n.label}
          </Link>
        ))}
        <div className="mt-auto space-y-3">
          {products.map((p) => (
            <Link key={p.slug} to={`/courses/${p.slug}`} className="flex justify-between text-soft">
              <span>{p.name}</span>
              <span className="font-mono text-[13px] text-mute">0{p.order}</span>
            </Link>
          ))}
          <Link to="/courses" className={`${btn.primary} mt-4 w-full`}>Voir les cours</Link>
        </div>
      </nav>
    </div>
    </>
  )
}

function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-mute">{brand.signature}</p>
        </div>
        <div>
          <p className="eyebrow mb-4">Cours</p>
          <ul className="space-y-2.5 text-[14px] text-soft">
            {products.map((p) => (
              <li key={p.slug}><Link to={`/courses/${p.slug}`} className="hover:text-paper">{p.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Suivre {brand.creator}</p>
          <ul className="space-y-2.5 text-[14px] text-soft">
            {brand.socials.map((s) => (
              <li key={s.url}>
                {s.url ? (
                  <a href={s.url} {...(s.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="hover:text-paper">{s.label} <span className="text-mute">{s.handle}</span></a>
                ) : (
                  <span className="text-mute">{s.label} — {s.handle}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Informations</p>
          <ul className="space-y-2.5 text-[14px] text-soft">
            <li><Link to="/learn" className="hover:text-paper">Espace élève</Link></li>
            <li><Link to="/first-beat" className="hover:text-paper">Mini-cours à 12 € (en anglais)</Link></li>
            <li><Link to="/kit" className="hover:text-paper">Coffret débutant (en anglais)</Link></li>
            <li><Link to="/legal" className="hover:text-paper">Mentions légales (démo)</Link></li>
            <li><Link to="/legal#cgv" className="hover:text-paper">Conditions de vente (démo)</Link></li>
            <li><Link to="/legal#confidentialite" className="hover:text-paper">Confidentialité</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-3 py-6 text-[12px] text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {brand.name} · Prototype de démonstration, non commercial. Photos et vidéos : {brand.creator} (@leowis42), via TikTok.</p>
          <Link to="/business-demo" className="text-[12px] text-line-2 transition-colors hover:text-soft">
            Business demo
          </Link>
        </div>
      </div>
    </footer>
  )
}

export function ScrollManager() {
  const { key, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [key, hash]) // `key` change à chaque clic, même vers la page déjà affichée
  return null
}

export function Layout() {
  return (
    <>
      <ScrollManager />
      <DemoBar />
      <Header />
      <main><Outlet /></main>
      <Footer />
    </>
  )
}

/** Mise en page allégée pour l'espace élève et le paiement. */
export function AppLayout() {
  return (
    <>
      <ScrollManager />
      <DemoBar />
      <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center justify-between">
          <Link to="/" aria-label="Accueil"><Logo /></Link>
          <nav className="flex items-center gap-0.5 whitespace-nowrap text-[14px]">
            <NavLink to="/learn" end className={({ isActive }) => `rounded-full px-2.5 py-2 sm:px-4 ${isActive ? 'text-paper' : 'text-soft hover:text-paper'}`}>Mes cours</NavLink>
            <NavLink to="/courses" className="rounded-full px-2.5 py-2 text-soft hover:text-paper sm:px-4">Boutique</NavLink>
            <span className="ml-1.5 hidden h-8 w-8 sm:flex items-center justify-center rounded-full bg-ink-4 font-mono text-[11px] text-soft" title="Compte de démonstration">DÉ</span>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
    </>
  )
}
