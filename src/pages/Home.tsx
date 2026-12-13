import { Link } from 'react-router-dom'
import { brand } from '../content/brand'
import { home } from '../content/home'
import { products } from '../content/products'
import { tiktok } from '../content/tiktok'
import { TikTokEmbed, TikTokLink, TikTokMark } from '../components/TikTokEmbed'
import { Arrow, Check, Close } from '../components/Icons'
import { ProductCard } from '../components/ProductCard'
import { Accordion, MediaSlot, Reveal, SectionHead, btn } from '../components/ui'
import { asset } from '../lib/asset'
import { compact } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'

export default function Home() {
  usePageTitle()
  const { hero, philosophy, method, clips, transparency } = home
  const a = brand.audience
  const b = brand.secondAccount

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_30%,rgba(226,166,74,0.08),transparent_70%)]" />
        <div className="container-x relative grid items-center gap-12 pb-20 pt-12 md:grid-cols-[1.15fr_1fr] md:gap-16 md:pb-28 md:pt-20">
          <div>
            <div className="hero-in"><p className="eyebrow mb-6">{hero.eyebrow}</p></div>
            <div className="hero-in">
              <h1 className="h-display">
                {hero.title[0]}
                <br />
                <span className="text-soft">{hero.title[1]}</span>
              </h1>
            </div>
            <div className="hero-in">
              <p className="mt-7 max-w-[34rem] text-[18px] leading-relaxed text-soft">{hero.subtitle}</p>
            </div>
            <div className="hero-in">
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link to="/courses" className={btn.primary}>{hero.cta} <Arrow size={16} /></Link>
                <a href="#methode" className={btn.secondary}>{hero.secondary}</a>
              </div>
            </div>
            <div className="hero-in">
              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
                <div><dt className="eyebrow">Abonnés</dt><dd className="mt-1.5 text-xl font-semibold">{compact(a.followers + b.followers)}</dd></div>
                <div><dt className="eyebrow">J'aime</dt><dd className="mt-1.5 text-xl font-semibold">{compact(a.likes + b.likes)}</dd></div>
                <div><dt className="eyebrow">Comptes</dt><dd className="mt-1.5 text-xl font-semibold">2</dd></div>
              </dl>
              <a href="https://www.tiktok.com/@leowis42" target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mute transition-colors hover:text-paper">
                <TikTokMark className="h-3 w-3" /> @leowis42 + @leo.wis · chiffres au {a.checkedAt}
              </a>
            </div>
          </div>

          <div className="hero-in mx-auto w-full max-w-[360px]">
            <div className="relative">
              <div className="absolute -inset-6 rounded-[40px] bg-[radial-gradient(closest-side,rgba(226,166,74,0.12),transparent)]" />
              <div className="relative rounded-[30px] border border-line-2 bg-ink-3 p-2 shadow-2xl shadow-black/70">
                <TikTokEmbed video={tiktok.hero} autoPlay rounded="rounded-[22px]" className="border-0" />
              </div>
              <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
                {tiktok.hero.song} · {compact(tiktok.hero.views)} vues sur TikTok
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COURS */}
      <section className="container-x py-20 md:py-28">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHead eyebrow="Les cours" title="Trois parcours, du premier groove au cover filmé.">
              Chaque cours se suffit à lui-même. Le programme complet est visible avant l'achat.
            </SectionHead>
          </Reveal>
          <Reveal><Link to="/courses" className={btn.secondary}>Comparer les cours</Link></Reveal>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80} className="h-full"><ProductCard product={p} /></Reveal>
          ))}
        </div>
        <p className="mt-6 text-[13px] text-mute">Programmes présentés à titre de concept : les cours ne sont pas encore tournés.</p>
      </section>

      {/* PHILOSOPHIE */}
      <section className="border-y border-line bg-ink-2/40">
        <div className="container-x grid gap-12 py-20 md:grid-cols-2 md:gap-20 md:py-28">
          <Reveal className="order-2 md:order-1">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-line">
              <MediaSlot label={`Portrait de ${brand.creator} à la batterie`} hint="/public/media/portrait.jpg" src={philosophy.portrait} />
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{philosophy.caption}</p>
          </Reveal>
          <div className="order-1 flex flex-col justify-center md:order-2">
            <Reveal>
              <SectionHead eyebrow={philosophy.eyebrow} title={philosophy.title} />
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-soft">
                {philosophy.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
              <p className="mt-5 font-mono text-[11px] text-mute">— Texte proposé, à écrire avec {brand.creator}</p>
            </Reveal>
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
              {philosophy.principles.map((pr, i) => (
                <Reveal key={pr.title} delay={i * 80} className="h-full bg-ink-2 p-5">
                  <p className="font-semibold">{pr.title}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-soft">{pr.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DEUX COMPTES */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <img src={asset('/media/leo/sunset-golden.jpg')} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
        <div className="container-x relative">
          <Reveal>
            <p className="eyebrow mb-4">{home.accounts.eyebrow}</p>
            <h2 className="h-section max-w-3xl">{home.accounts.title[0]}<br /><span className="text-soft">{home.accounts.title[1]}</span></h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-soft">{home.accounts.text}</p>
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {[
              { handle: a.handle, url: 'https://www.tiktok.com/@leowis42', followers: a.followers, likes: a.likes, top: a.topViews, style: a.style, photo: '/media/leo/kit-zildjian.jpg', n: '01' },
              { handle: b.handle, url: b.url, followers: b.followers, likes: b.likes, top: b.topViews, style: b.style, photo: '/media/leo/sunset-field.jpg', n: '02' },
            ].map((acc, i) => (
              <Reveal key={acc.handle} delay={i * 90} className="h-full">
                <a href={acc.url} target="_blank" rel="noopener noreferrer"
                  className="group grid h-full overflow-hidden rounded-3xl border border-line bg-ink-2/80 backdrop-blur transition-colors hover:border-line-2 sm:grid-cols-[0.85fr_1fr]">
                  <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
                    <img src={asset(acc.photo)} alt={`Compte @${acc.handle}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <span className="absolute left-4 top-4 rounded-full bg-black/50 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-paper backdrop-blur">COMPTE {acc.n}</span>
                  </div>
                  <div className="flex flex-col p-6 md:p-7">
                    <p className="flex items-center gap-2 text-[20px] font-semibold tracking-tight"><TikTokMark /> @{acc.handle}</p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-soft">{acc.style}</p>
                    <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-line pt-5">
                      <div><dt className="eyebrow">Abonnés</dt><dd className="mt-1 text-[22px] font-semibold tracking-tight">{compact(acc.followers)}</dd></div>
                      <div><dt className="eyebrow">J'aime</dt><dd className="mt-1 text-[22px] font-semibold tracking-tight">{compact(acc.likes)}</dd></div>
                      <div><dt className="eyebrow">Record</dt><dd className="mt-1 text-[22px] font-semibold tracking-tight">{compact(acc.top)}</dd></div>
                    </dl>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <p className="eyebrow">Sur @leo.wis · au coucher du soleil</p>
            <p className="max-w-md text-[13px] leading-relaxed text-mute">{home.accounts.note}</p>
          </div>
          <div className="-mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
            {tiktok.second.map((v) => (
              <div key={v.id} className="w-[68vw] max-w-[300px] shrink-0 snap-start lg:w-auto lg:max-w-none">
                <TikTokEmbed video={v} />
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="truncate text-[14px] text-soft">{v.song} · {v.artist}</p>
                  <TikTokLink video={v} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MÉTHODE */}
      <section id="methode" className="container-x scroll-mt-24 py-20 md:py-28">
        <Reveal><SectionHead eyebrow={method.eyebrow} title={method.title}>Le fil rouge des trois cours. Simple à comprendre, et ça demande de la patience.</SectionHead></Reveal>
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {method.steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80} className="h-full">
              <li className="card relative h-full p-6">
                <span className="font-mono text-[12px] text-brass">{s.n}</span>
                <h3 className="mt-10 text-[22px] font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-soft">{s.text}</p>
                <div className="mt-6 flex gap-1" aria-hidden>
                  {[0, 1, 2, 3].map((k) => (
                    <span key={k} className={`h-1 flex-1 rounded-full ${k <= i ? 'bg-paper/70' : 'bg-ink-4'}`} />
                  ))}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* GALERIE */}
      <section aria-label="Photos" className="overflow-hidden">
        <div className="flex gap-3 px-5 sm:gap-4 sm:px-8 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <div className="flex shrink-0 animate-[marquee_60s_linear_infinite] gap-3 sm:gap-4 motion-reduce:animate-none">
            {[...home.gallery, ...home.gallery].map((g, i) => (
              <figure key={i} className={`relative shrink-0 overflow-hidden rounded-2xl border border-line ${g.wide ? 'aspect-[16/10] w-[78vw] max-w-[520px]' : 'aspect-[3/4] w-[46vw] max-w-[260px]'}`}>
                <img src={asset(g.src)} alt={g.alt} loading="lazy" className="h-full w-full object-cover saturate-[.9]" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/80">{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <p className="container-x mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Captures de vidéos TikTok de {brand.creator} · batterie acoustique et électronique</p>
      </section>

      {/* APERÇUS */}
      <section className="py-20 md:py-28">
        <div className="container-x mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <Reveal><SectionHead eyebrow={clips.eyebrow} title={clips.title} /></Reveal>
          <Reveal><p className="max-w-sm text-[13px] leading-relaxed text-mute">{clips.note}</p></Reveal>
        </div>
        <div className="container-x">
          <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
            {tiktok.clips.map((v) => (
              <div key={v.id} className="w-[68vw] max-w-[280px] shrink-0 snap-start lg:w-auto lg:max-w-none">
                <TikTokEmbed video={v} />
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="truncate text-[14px] text-soft">{v.song} · {v.artist}</p>
                  <TikTokLink video={v} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSPARENCE */}
      <section className="container-x py-20 md:py-28">
        <div className="card grid gap-10 p-8 md:grid-cols-2 md:p-14">
          <Reveal><SectionHead eyebrow={transparency.eyebrow} title={transparency.title} /></Reveal>
          <Reveal delay={80}>
            <ul className="space-y-4">
              {transparency.items.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[17px] text-soft">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line-2 text-mute"><Close size={11} /></span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 flex items-start gap-3 border-t border-line pt-6 text-[17px]">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-paper text-ink"><Check size={12} /></span>
              {transparency.closing}
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container-x scroll-mt-24 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr]">
          <Reveal><SectionHead eyebrow="FAQ" title="Questions fréquentes." /></Reveal>
          <Reveal delay={80}><Accordion items={home.faq} /></Reveal>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-ink-2 px-8 py-16 text-center grain md:py-24">
            <img src={asset(home.ctaPhoto)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-35" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_50%_100%,rgba(226,166,74,0.12),transparent)]" />
            <p className="eyebrow relative mb-5">Prêt à jouer</p>
            <h2 className="h-section relative mx-auto max-w-2xl">Choisis le morceau. On s'occupe de la méthode.</h2>
            <Link to="/courses" className={`${btn.primary} relative mt-9`}>{hero.cta} <Arrow size={16} /></Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
