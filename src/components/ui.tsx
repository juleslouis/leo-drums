import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { brand } from '../content/brand'
import { asset } from '../lib/asset'
import { grooves } from '../content/grooves'
import type { Product } from '../content/products'
import { DrumKit } from './DrumKit'
import { Plus } from './Icons'

/* ---------------- Logo ---------------- */
export function Logo({ className = '' }: { className?: string }) {
  if (brand.logoSrc) return <img src={asset(brand.logoSrc)} alt={brand.name} className={`h-6 w-auto ${className}`} />
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {brand.avatarSrc ? (
        <span className="relative block h-8 w-8 shrink-0 overflow-hidden rounded-full ring-1 ring-brass/70 ring-offset-2 ring-offset-ink">
          <img src={asset(brand.avatarSrc)} alt={brand.creator} width={32} height={32}
            className="h-full w-full scale-110 object-cover grayscale contrast-125 brightness-[1.35]" />
          <span className="absolute inset-0 bg-brass/10 mix-blend-overlay" />
        </span>
      ) : (
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="5.5" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1" />
          <circle cx="12" cy="12" r="2.4" fill="var(--color-brass)" />
        </svg>
      )}
      <span className="whitespace-nowrap text-[15px] font-semibold tracking-[0.14em]">{brand.name}</span>
    </span>
  )
}

/* ---------------- Boutons ---------------- */
const btnBase =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-out-soft disabled:opacity-50 disabled:pointer-events-none'
export const btn = {
  primary: `${btnBase} bg-paper text-ink hover:bg-white h-12 px-6 text-[15px] active:scale-[.98]`,
  secondary: `${btnBase} border border-line-2 text-paper hover:border-soft hover:bg-ink-3 h-12 px-6 text-[15px]`,
  ghost: `${btnBase} text-soft hover:text-paper h-10 px-3 text-sm`,
  small: `${btnBase} bg-paper text-ink hover:bg-white h-9 px-4 text-[13px]`,
}

/* ---------------- Apparition au scroll ---------------- */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${inView ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/* ---------------- En-tête de section ---------------- */
export function SectionHead({ eyebrow, title, children, className = '' }: { eyebrow: string; title: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="h-section">{title}</h2>
      {children && <div className="mt-5 text-[17px] leading-relaxed text-soft">{children}</div>}
    </div>
  )
}

/* ---------------- FAQ ---------------- */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it, i) => {
        const on = open === i
        return (
          <div key={it.q}>
            <button type="button" onClick={() => setOpen(on ? null : i)} aria-expanded={on}
              className="flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-medium">
              {it.q}
              <Plus size={18} className={`shrink-0 text-mute transition-transform duration-300 ${on ? 'rotate-45' : ''}`} />
            </button>
            <div className={`grid transition-all duration-300 ease-out-soft ${on ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <p className="overflow-hidden pr-10 leading-relaxed text-soft">{it.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ---------------- Visuel produit ---------------- */
export function ProductVisual({ product, className = '', large = false, wide = false }: { product: Product; className?: string; large?: boolean; wide?: boolean }) {
  if (product.media.cover) {
    const src = asset(product.media.cover)
    const accentC = `hsl(${product.hue} 70% 62%)`
    return (
      <div className={`relative h-full w-full overflow-hidden bg-ink-3 ${className}`}>
        {wide ? (
          <>
            {/* Format large : fond flouté + image entière au centre, pour rester net */}
            <img src={src} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-2xl" />
            <div className="absolute inset-0 bg-ink/40" />
            <img src={src} alt="" loading="lazy" className="relative mx-auto h-full w-auto object-contain shadow-2xl shadow-black/60" />
          </>
        ) : (
          <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: product.media.focus ?? '50% 60%' }} />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2.5 rounded-full bg-black/45 px-3 py-1.5 backdrop-blur-md">
          <span className="font-mono text-[10px] tracking-[0.18em] text-paper">0{product.order}</span>
          <span className="flex gap-1">
            {[1, 2, 3].map((n) => (
              <span key={n} className="h-1 w-3 rounded-full" style={{ background: n <= product.levelRank ? accentC : 'rgba(242,239,233,.3)' }} />
            ))}
          </span>
        </div>
        {large && <span className="absolute bottom-4 right-5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/70">Photo · TikTok @leo.wis</span>}
      </div>
    )
  }
  const g = grooves[product.coverGroove]
  const accent = `hsl(${product.hue} 70% 60%)`
  return (
    <div className={`relative h-full w-full overflow-hidden bg-ink-3 grain ${className}`}>
      <div className="absolute inset-0" style={{ background: `radial-gradient(120% 80% at 80% 0%, hsl(${product.hue} 60% 45% / .18), transparent 60%)` }} />
      {/* lignes de grille rythmique */}
      <div className="absolute inset-x-0 bottom-0 flex h-[18%] items-end gap-[3px] px-5 pb-5 opacity-50">
        {Object.values(g.steps).slice(0, 1).flatMap((s) => s!.split('')).map((c, i) => (
          <span key={i} className="flex-1 rounded-sm" style={{ height: c === '-' ? '18%' : '100%', background: c === '-' ? 'var(--color-ink-4)' : accent, opacity: c === '-' ? 1 : 0.5 }} />
        ))}
      </div>
      <DrumKit className={`absolute ${large ? '-right-[6%] top-[4%] w-[62%]' : '-right-[14%] -top-[8%] w-[78%]'} opacity-45`} />
      <div className="absolute left-5 top-5 flex flex-col gap-2">
        <span className="font-mono text-[11px] tracking-[0.2em] text-soft">0{product.order} / 03</span>
        <span className="flex gap-1">
          {[1, 2, 3].map((n) => (
            <span key={n} className="h-1 w-4 rounded-full" style={{ background: n <= product.levelRank ? accent : 'var(--color-line-2)' }} />
          ))}
        </span>
      </div>
    </div>
  )
}

/* ---------------- Fil d'ariane simple ---------------- */
export function Crumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Fil d'ariane" className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
      {items.map((it, i) => (
        <span key={it.label} className="flex items-center gap-2">
          {i > 0 && <span className="text-line-2">/</span>}
          {it.to ? <Link to={it.to} className="hover:text-paper">{it.label}</Link> : <span className="text-soft">{it.label}</span>}
        </span>
      ))}
    </nav>
  )
}

/* ---------------- Badge démo ---------------- */
export function DemoNote({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-start gap-3 rounded-xl border border-dashed border-line-2 bg-ink-2/60 px-4 py-3 text-[13px] leading-relaxed text-soft ${className}`}>
      <span className="mt-[3px] rounded bg-ink-4 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-brass">Démo</span>
      <span>{children}</span>
    </div>
  )
}

/* ---------------- Emplacement média ---------------- */
export function MediaSlot({ label, hint, src, className = '' }: { label: string; hint: string; src?: string | null; className?: string }) {
  if (src) {
    return /\.(mp4|webm|mov)$/i.test(src) ? (
      <video src={asset(src)} autoPlay muted loop playsInline className={`h-full w-full object-cover ${className}`} />
    ) : (
      <img src={asset(src)} alt={label} className={`h-full w-full object-cover ${className}`} />
    )
  }
  return (
    <div className={`relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-ink-2 p-6 text-center grain ${className}`}>
      <div className="absolute inset-3 rounded-xl border border-dashed border-line-2" />
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.3" className="text-mute" aria-hidden>
        <rect x="3" y="5" width="18" height="14" rx="2.5" /><circle cx="9" cy="10" r="1.8" /><path d="m21 15-5-5-8 9" />
      </svg>
      <p className="text-[14px] font-medium text-soft">{label}</p>
      <p className="font-mono text-[10px] tracking-wide text-mute">{hint}</p>
    </div>
  )
}
