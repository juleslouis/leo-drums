/**
 * IDENTITÉ DE MARQUE
 * ------------------------------------------------------------------
 * Change le nom, le logo, les réseaux et les mentions ici :
 * tout le site lit ces valeurs. Aucun nom n'est écrit en dur ailleurs.
 */

export const brand = {
  /** Nom affiché dans le header, le footer et les titres d'onglet. */
  name: 'LEO DRUMS',
  /** Forme courte (avatar, favicon textuel). */
  shortName: 'LD',
  /** Prénom du créateur, utilisé dans les textes. */
  creator: 'Léo',
  /** Phrase de signature, sous le logo dans le footer. */
  signature: 'Des cours de batterie pensés par un batteur.',

  /**
   * Logo : laisse `logoSrc` à null pour utiliser le logo typographique
   * intégré, ou mets un chemin vers un fichier placé dans /public
   * (ex. '/media/logo.svg').
   */
  logoSrc: null as string | null,
  /** Photo de profil affichée à côté du nom (capture du profil TikTok). */
  avatarSrc: '/media/leo/avatar.jpg' as string | null,

  socials: [
    { label: 'TikTok', handle: '@leowis42', url: 'https://www.tiktok.com/@leowis42' },
    { label: 'TikTok', handle: '@leo.wis', url: 'https://www.tiktok.com/@leo.wis' },
    { label: 'YouTube', handle: '@leowis42', url: 'https://www.youtube.com/@leowis42' },
    { label: 'Contact pro', handle: 'leowis.business@gmail.com', url: 'mailto:leowis.business@gmail.com' },
  ],

  /**
   * Chiffres publics vérifiés sur https://www.tiktok.com/@leowis42
   * le 13 décembre 2026. Mets-les à jour ici.
   */
  /** Compte principal @leowis42. */
  audience: {
    handle: 'leowis42',
    style: 'Covers POV en local de répétition et sur kit électronique',
    checkedAt: '13 décembre 2026',
    followers: 274_300,
    likes: 12_200_000,
    /** Playlist « 500k + » du profil. */
    videosOver500k: 23,
    /** Vidéo la plus vue parmi les épinglées (Babydoll). */
    topViews: 5_600_000,
    /** Échantillon : les 16 dernières vidéos publiées (hors épinglées). */
    recent: { videos: 16, totalViews: 878_569, average: 54_900, median: 5_200 },
    /** Collaboration de marque visible dans la bio. */
    partner: 'Donner (batterie électronique DED-100, code promo en bio)',
  },

  /** Second compte TikTok, vérifié le 13 décembre 2026. */
  secondAccount: {
    handle: 'leo.wis',
    url: 'https://www.tiktok.com/@leo.wis',
    followers: 94_600,
    likes: 3_900_000,
    topViews: 4_900_000,
    style: 'Covers tournés en extérieur, au coucher du soleil',
  },

  /** Mode démonstration : bandeau, paiements désactivés, mentions. */
  demo: {
    enabled: true,
    banner: 'Prototype de démonstration — aucun paiement réel, aucune donnée collectée.',
    bannerShort: 'Prototype de démo — paiements désactivés',
  },

  legal: {
    publisher: 'Projet LEO DRUMS — prototype non commercial',
    contact: 'https://github.com/juleslouis/leo-drums/issues',
    host: 'GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
  },
}

export type Brand = typeof brand
