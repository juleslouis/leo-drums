import { Link } from 'react-router-dom'
import { brand } from '../content/brand'
import { home } from '../content/home'
import { products } from '../content/products'
import { tiktok } from '../content/tiktok'
import { TikTokEmbed, TikTokLink, TikTokMark } from '../components/TikTokEmbed'
import { Arrow } from '../components/Icons'
import { ProductCard } from '../components/ProductCard'
import { Accordion, btn } from '../components/ui'
import { asset } from '../lib/asset'
import { compact } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'

export default function Home() {
  usePageTitle()
  const { hero, method, clips, accounts } = home
  const a = brand.audience
  const b = brand.secondAccount

  return (
    <>
      {/* HERO */}
      <section className="container-x grid items-center gap-10 pb-16 pt-10 md:grid-cols-[1.2fr_1fr] md:gap-16 md:pb-24 md:pt-16">
        <div>
          <p className="flex items-center gap-3 text-[15px] text-soft">
            <img src={asset(brand.avatarSrc ?? '')} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
            {hero.kicker}
          </p>
          <h1 className="h-display mt-6">
            {hero.title[0]}
            <br />
            <span className="text-soft">{hero.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[18px] leading-relaxed text-soft">{hero.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/courses" className={btn.primary}>{hero.cta} <Arrow size={16} /></Link>
            <a href="#methode" className={btn.secondary}>{hero.secondary}</a>
          </div>
          <a href="https://www.tiktok.com/@leowis42" target="_blank" rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-[14px] text-mute transition-colors hover:text-paper">
            <TikTokMark className="h-3.5 w-3.5" />
            {compact(a.followers + b.followers)} abonnés et {compact(a.likes + b.likes)} j’aime sur mes deux comptes
          </a>
        </div>

        <div className="mx-auto w-full max-w-[340px]">
          <TikTokEmbed video={tiktok.hero} rounded="rounded-[22px]" />
          <div className="mt-3 flex items-center justify-between gap-3 text-[13px] text-mute">
            <span>{tiktok.hero.song} · {compact(tiktok.hero.views)} vues</span>
            <TikTokLink video={tiktok.hero} />
          </div>
        </div>
      </section>

      {/* COURS */}
      <section className="container-x py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="h-section">Trois cours, du premier groove au cover filmé.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-soft">Chacun marche tout seul, et tout le programme est visible avant d’acheter.</p>
          </div>
          <Link to="/courses" className={btn.secondary}>Comparer les cours</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {products.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* DEUX COMPTES */}
      <section className="border-y border-line bg-ink-2/50 py-16 md:py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <h2 className="h-section">{accounts.title}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-soft">{accounts.text}</p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {[
              { handle: a.handle, url: 'https://www.tiktok.com/@leowis42', followers: a.followers, top: a.topViews, photo: '/media/leo/kit-zildjian.jpg' },
              { handle: b.handle, url: b.url, followers: b.followers, top: b.topViews, photo: '/media/leo/sunset-field.jpg' },
            ].map((acc) => (
              <a key={acc.handle} href={acc.url} target="_blank" rel="noopener noreferrer"
                className="group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-line">
                <img src={asset(acc.photo)} alt={`Léo sur @${acc.handle}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <p className="flex items-center gap-2 text-[22px] font-semibold tracking-tight"><TikTokMark /> @{acc.handle}</p>
                  <p className="mt-1 text-[14px] text-paper/80">
                    {compact(acc.followers)} abonnés · meilleure vidéo à {compact(acc.top)} vues
                  </p>
                </div>
              </a>
            ))}
          </div>

          <p className="mt-12 text-[15px] text-soft">Quelques vidéos de @leo.wis :</p>
          <div className="-mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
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
          <p className="mt-6 max-w-xl text-[14px] leading-relaxed text-mute">{accounts.note}</p>
        </div>
      </section>

      {/* MÉTHODE */}
      <section id="methode" className="container-x grid scroll-mt-24 gap-10 py-16 md:grid-cols-[1fr_1.2fr] md:gap-16 md:py-24">
        <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-line">
          <img src={asset(method.portrait)} alt="Léo sur son kit électronique" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="h-section">{method.title}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-soft">{method.intro}</p>
          <div className="mt-8 space-y-6">
            {method.steps.map((s) => (
              <div key={s.title} className="border-l-2 border-line-2 pl-5">
                <h3 className="text-[19px] font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed text-soft">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTOS */}
      <section aria-label="Photos">
        <div className="flex snap-x gap-3 overflow-x-auto px-5 pb-3 sm:gap-4 sm:px-8">
          {home.gallery.map((g) => (
            <img key={g.src} src={asset(g.src)} alt={g.alt} title={g.alt} loading="lazy"
              className={`shrink-0 snap-start rounded-xl object-cover ${g.wide ? 'aspect-[16/10] w-[78vw] max-w-[480px]' : 'aspect-[3/4] w-[46vw] max-w-[240px]'}`} />
          ))}
        </div>
      </section>

      {/* VIDÉOS */}
      <section className="py-16 md:py-24">
        <div className="container-x mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <h2 className="h-section max-w-2xl">{clips.title}</h2>
          <p className="max-w-sm text-[13px] leading-relaxed text-mute">{clips.note}</p>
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

      {/* FAQ */}
      <section id="faq" className="container-x scroll-mt-24 py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
          <h2 className="h-section">Les questions qu’on me pose.</h2>
          <Accordion items={home.faq} />
        </div>
      </section>

      {/* FIN */}
      <section className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-line px-8 py-16 text-center md:py-24">
          <img src={asset(home.ctaPhoto)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-40" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
          <h2 className="h-section relative mx-auto max-w-2xl">Tu sais déjà quel morceau tu veux jouer ?</h2>
          <Link to="/courses" className={`${btn.primary} relative mt-8`}>{hero.cta} <Arrow size={16} /></Link>
        </div>
      </section>
    </>
  )
}
