/**
 * VRAIES VIDÉOS DE LÉO (TikTok @leowis42)
 * ------------------------------------------------------------------
 * Lues avec le lecteur officiel de TikTok (embed) : la vidéo et sa
 * musique restent hébergées par TikTok. `poster` est une capture d'image
 * de la vidéo, affichée avant le chargement du lecteur.
 * Vues relevées le 13 décembre 2026.
 */

export type TikTokVideo = {
  id: string
  song: string
  artist: string
  views: number
  poster: string
  /** Format de la vidéo d'origine. */
  orientation: 'portrait' | 'landscape'
  /** Compte TikTok (par défaut leowis42). */
  account?: string
}

export const tiktok = {
  hero: {
    id: '7614247084140727575',
    song: 'Impostor syndrome',
    artist: 'Sidney Gish',
    views: 5_400_000,
    poster: '/media/leo/impostor.jpg',
    orientation: 'portrait',
  } as TikTokVideo,

  clips: [
    { id: '7637483104768101654', song: 'Babydoll', artist: 'Dominic Fike', views: 5_600_000, poster: '/media/leo/babydoll.jpg', orientation: 'landscape' },
    { id: '7617940600666475798', song: 'Unhappy', artist: 's0rrow', views: 3_900_000, poster: '/media/leo/unhappy.jpg', orientation: 'portrait' },
    { id: '7705861526263008545', song: 'Everlong', artist: 'Foo Fighters', views: 452_600, poster: '/media/leo/studio.jpg', orientation: 'landscape' },
    { id: '7706935012473441569', song: 'Come a little closer', artist: 'Cage the Elephant', views: 136_700, poster: '/media/leo/closer.jpg', orientation: 'portrait' },
  ] as TikTokVideo[],

  /** Second compte @leo.wis. */
  second: [
    { id: '7674670755233172768', song: 'Sailor song', artist: 'Gigi Perez', views: 4_900_000, poster: '/media/leo/sunset-sailor.jpg', orientation: 'portrait', account: 'leo.wis' },
    { id: '7680597233103883553', song: 'Just give me a reason', artist: 'P!nk', views: 3_900_000, poster: '/media/leo/sunset-golden.jpg', orientation: 'portrait', account: 'leo.wis' },
    { id: '7702504176479259936', song: "I can't handle change", artist: 'Roar', views: 1_300_000, poster: '/media/leo/sunset-field.jpg', orientation: 'portrait', account: 'leo.wis' },
  ] as TikTokVideo[],
}

/** URL du lecteur officiel TikTok. */
export const tiktokPlayer = (id: string, autoplay = true) =>
  `https://www.tiktok.com/player/v1/${id}?autoplay=${autoplay ? 1 : 0}&muted=1&loop=1&rel=0&music_info=1&description=0&controls=1&progress_bar=1&play_button=1&volume_control=1&fullscreen_button=0&timestamp=0&native_context_menu=0&closed_caption=0`

export const tiktokUrl = (id: string, account = 'leowis42') => `https://www.tiktok.com/@${account}/video/${id}`
