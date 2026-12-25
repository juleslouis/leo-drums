import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ScrollManager } from '../components/Layout'
import { TableBeat } from '../components/TableBeat'
import { Logo, btn } from '../components/ui'
import { brand } from '../content/brand'
import { firstBeat } from '../content/firstBeat'
import { asset } from '../lib/asset'
import { usePageTitle } from '../lib/usePageTitle'

/** Bouton de prévente : lien externe si elle est ouverte, sinon simple explication. */
function Preorder() {
  const [asked, setAsked] = useState(false)
  if (firstBeat.preorderUrl) {
    return <a href={firstBeat.preorderUrl} target="_blank" rel="noopener noreferrer" className={btn.primary}>Pre-order for {firstBeat.price}</a>
  }
  return (
    <div>
      <button type="button" onClick={() => setAsked(true)} className={btn.primary}>Pre-order for {firstBeat.price}</button>
      <p role="status" className="mt-3 min-h-[2.75rem] max-w-sm text-[14px] leading-relaxed text-soft">
        {asked ? 'Pre-orders aren’t open. This page is a mockup: nothing was charged, saved or sent.' : ''}
      </p>
    </div>
  )
}

export default function FirstBeat() {
  usePageTitle('First beat')
  useEffect(() => {
    document.documentElement.lang = 'en'
    return () => { document.documentElement.lang = 'fr' }
  }, [])
  const total = firstBeat.videos.reduce((a, v) => a + v.minutes, 0)

  return (
    <>
      <ScrollManager />
      <p className="border-b border-line bg-ink-2 px-5 py-2 text-center text-[12px] text-soft">{firstBeat.banner}</p>
      <header className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex" aria-label={`${brand.name}, home`}><Logo /></Link>
        <a href="https://www.tiktok.com/@leo.wis" target="_blank" rel="noopener noreferrer" className="text-[14px] text-soft hover:text-paper">@leo.wis</a>
      </header>

      <main>
        <section className="container-x grid gap-9 pb-16 pt-6 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16 md:pb-24">
          <div>
            <h1 className="h-display">{firstBeat.hero.title}</h1>
            <p className="mt-6 max-w-[32rem] text-[18px] leading-relaxed text-soft">{firstBeat.hero.text}</p>
            <div className="mt-8"><Preorder /></div>
          </div>
          <img src={asset('/media/leo/sunset-golden.jpg')} alt="Léo playing drums outdoors at sunset, filmed from his point of view"
            className="aspect-[4/3] w-full rounded-xl object-cover object-bottom md:aspect-[4/5]" />
        </section>

        <section className="border-y border-line bg-ink-2/60 py-14 md:py-20">
          <div className="container-x grid gap-10 md:grid-cols-[1fr_1.7fr] md:gap-16">
            <div>
              <h2 className="h-section">Try it now</h2>
              <p className="mt-5 max-w-sm text-[17px] leading-relaxed text-soft">This is the beat the course teaches. Press play, tap along on whatever is in front of you.</p>
            </div>
            <TableBeat />
          </div>
        </section>

        <section className="container-x py-16 md:py-24">
          <h2 className="h-section max-w-2xl">Five videos, about {total} minutes</h2>
          <ol className="mt-10 border-t border-line">
            {firstBeat.videos.map((v) => (
              <li key={v.title} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-line py-5 md:grid-cols-[1fr_1.4fr_auto] md:items-baseline">
                <h3 className="text-[19px] font-semibold tracking-tight">{v.title}</h3>
                <p className="col-span-2 row-start-2 leading-relaxed text-soft md:col-span-1 md:row-start-auto">{v.text}</p>
                <span className="col-start-2 row-start-1 text-[15px] text-mute md:col-start-auto md:row-start-auto">{v.minutes} min</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[14px] text-mute">Planned content. Lengths may change once it’s filmed.</p>
        </section>

        <section className="container-x pb-16 md:pb-24">
          <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
            {firstBeat.notes.map((n) => (
              <div key={n.q}>
                <dt className="text-[19px] font-semibold tracking-tight">{n.q}</dt>
                <dd className="mt-2 max-w-lg leading-relaxed text-soft">{n.a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-14"><Preorder /></div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="container-x flex flex-col gap-3 py-8 text-[12px] text-mute sm:flex-row sm:justify-between">
          <p>{brand.name}. Non-commercial prototype. Photo: {brand.creator} (@leo.wis), via TikTok.</p>
          <Link to="/legal" className="hover:text-paper">Legal notice (in French)</Link>
        </div>
      </footer>
    </>
  )
}
