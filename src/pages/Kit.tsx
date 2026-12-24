import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ScrollManager } from '../components/Layout'
import { TapPad } from '../components/TapPad'
import { Accordion, Logo, btn } from '../components/ui'
import { brand } from '../content/brand'
import { kit } from '../content/kit'
import { asset } from '../lib/asset'
import { usePageTitle } from '../lib/usePageTitle'

/** Bouton de liste d'attente : lien externe si elle est ouverte, sinon simple explication. */
function Waitlist({ className = '' }: { className?: string }) {
  const [asked, setAsked] = useState(false)
  if (kit.waitlistUrl) {
    return <a href={kit.waitlistUrl} target="_blank" rel="noopener noreferrer" className={`${btn.primary} ${className}`}>Join the waitlist</a>
  }
  return (
    <div className={className}>
      <button type="button" onClick={() => setAsked(true)} className={btn.primary}>Join the waitlist</button>
      <p role="status" className="mt-3 min-h-[2.75rem] max-w-sm text-[14px] leading-relaxed text-soft">
        {asked ? 'The waitlist is not open yet. This page is a mockup, so nothing was saved or sent.' : ''}
      </p>
    </div>
  )
}

export default function Kit() {
  usePageTitle('First song kit')
  // Seule page en anglais du site
  useEffect(() => {
    document.documentElement.lang = 'en'
    return () => { document.documentElement.lang = 'fr' }
  }, [])

  return (
    <>
      <ScrollManager />
      <p className="border-b border-line bg-ink-2 px-5 py-2 text-center text-[12px] text-soft">{kit.banner}</p>
      <header className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex" aria-label={`${brand.name}, home`}><Logo /></Link>
        <a href="https://www.tiktok.com/@leo.wis" target="_blank" rel="noopener noreferrer" className="text-[14px] text-soft hover:text-paper">@leo.wis</a>
      </header>

      <main>
        <section className="container-x grid items-center gap-10 pb-16 pt-8 md:grid-cols-[1.15fr_1fr] md:gap-16 md:pb-24 md:pt-12">
          <div>
            <h1 className="h-display">{kit.hero.title}</h1>
            <p className="mt-6 max-w-[34rem] text-[18px] leading-relaxed text-soft">{kit.hero.text}</p>
            <p className="mt-7 text-[17px]"><span className="text-[28px] font-semibold tracking-tight">{kit.price}</span> <span className="text-mute">planned price</span></p>
            <Waitlist className="mt-5" />
          </div>
          <div className="mx-auto w-full max-w-[400px]"><TapPad /></div>
        </section>

        <section className="border-y border-line bg-ink-2/50 py-16 md:py-24">
          <div className="container-x grid gap-10 md:grid-cols-[1fr_1.5fr]">
            <h2 className="h-section">What’s in the box</h2>
            <dl className="divide-y divide-line border-y border-line">
              {kit.box.map((b) => (
                <div key={b.title} className="py-6">
                  <dt className="text-[19px] font-semibold tracking-tight">{b.title}</dt>
                  <dd className="mt-1.5 max-w-xl leading-relaxed text-soft">{b.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="container-x grid items-center gap-10 py-16 md:grid-cols-[1fr_1.2fr] md:gap-16 md:py-24">
          <img src={asset('/media/leo/sunset-field.jpg')} alt="Léo playing drums in a field at sunset, seen from above" loading="lazy"
            className="aspect-[4/5] w-full rounded-2xl object-cover object-bottom" />
          <div>
            <h2 className="h-section">From the kitchen table to a full groove</h2>
            <ol className="mt-8 space-y-6">
              {kit.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2rem_1fr]">
                  <span className="text-[19px] font-semibold text-mute">{i + 1}</span>
                  <div>
                    <h3 className="text-[19px] font-semibold tracking-tight">{s.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-soft">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="container-x grid gap-10 pb-16 md:grid-cols-[1fr_1.5fr] md:pb-24">
          <h2 className="h-section">Questions</h2>
          <Accordion items={kit.faq} />
        </section>

        <section className="border-t border-line bg-ink-2/50 py-16 md:py-24">
          <div className="container-x">
            <h2 className="h-section max-w-2xl">Want one? The kit only gets made if enough people do.</h2>
            <Waitlist className="mt-8" />
          </div>
        </section>
      </main>

      <footer className="container-x flex flex-col gap-3 py-8 text-[12px] text-mute sm:flex-row sm:justify-between">
        <p>{brand.name}. Non-commercial prototype. Photo: {brand.creator} (@leo.wis), via TikTok.</p>
        <Link to="/legal" className="hover:text-paper">Legal notice (in French)</Link>
      </footer>
    </>
  )
}
