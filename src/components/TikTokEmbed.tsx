import { useState } from 'react'
import { tiktokPlayer, tiktokUrl, type TikTokVideo } from '../content/tiktok'
import { asset } from '../lib/asset'
import { compact } from '../lib/format'
import { Play } from './Icons'

/**
 * Vraie vidéo TikTok de Léo, lue avec le lecteur officiel de TikTok.
 * Une capture de la vidéo s'affiche tant que le lecteur n'est pas lancé
 * (un clic suffit) : la page reste légère, surtout sur mobile.
 */
export function TikTokEmbed({ video, autoPlay = false, className = '', rounded = 'rounded-2xl' }: {
  video: TikTokVideo
  autoPlay?: boolean
  className?: string
  rounded?: string
}) {
  const [on, setOn] = useState(autoPlay)
  return (
    <div className={`group relative aspect-[9/16] overflow-hidden border border-line bg-black ${rounded} ${className}`}>
      <img src={asset(video.poster)} alt={`${video.song} — cover batterie de Léo`} loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-soft ${on ? '' : 'group-hover:scale-[1.04]'}`} />
      {on ? (
        <iframe src={tiktokPlayer(video.id)} title={`${video.song} — TikTok de Léo`} loading="lazy"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
          className="absolute inset-0 h-full w-full border-0" />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={`Lire ${video.song}`}
          className="absolute inset-0 flex flex-col justify-between p-4 text-left">
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/40" />
          <span className="relative flex items-center justify-between">
            <span className="rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-paper backdrop-blur">
              {compact(video.views)} vues
            </span>
            <TikTokMark />
          </span>
          <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-paper/95 text-ink shadow-2xl transition-transform duration-300 group-hover:scale-105">
            <Play size={20} />
          </span>
          <span className="relative">
            <span className="block text-[16px] font-semibold leading-tight">{video.song}</span>
            <span className="mt-0.5 block text-[13px] text-paper/70">{video.artist}</span>
          </span>
        </button>
      )}
    </div>
  )
}

export function TikTokMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" className={`text-paper/90 ${className}`} aria-label="TikTok" fill="currentColor">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.6c.27 0 .53.04.77.12V9.77a5.68 5.68 0 0 0-.77-.05 5.69 5.69 0 1 0 5.69 5.69V9.01a7.33 7.33 0 0 0 4.29 1.38V7.3a4.28 4.28 0 0 1-3.24-1.48Z" />
    </svg>
  )
}

export const TikTokLink = ({ video }: { video: TikTokVideo }) => (
  <a href={tiktokUrl(video.id, video.account)} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute transition-colors hover:text-paper">
    Voir sur TikTok ↗
  </a>
)
