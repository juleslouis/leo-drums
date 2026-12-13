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

  socials: [
    { label: 'TikTok', handle: '@leowis42', url: 'https://www.tiktok.com/@leowis42' },
    { label: 'TikTok (2e compte)', handle: 'à renseigner', url: null },
    { label: 'Instagram', handle: 'à venir', url: null },
    { label: 'YouTube', handle: 'à venir', url: null },
  ],

  /** Chiffres publics utilisés sur le site (sources : comptes TikTok). */
  audience: {
    mainAccountFollowers: 270_000,
    secondAccountFollowers: 75_000,
    avgViewsPerVideo: 45_000,
    videosOver5M: 7,
  },

  /** Mode démonstration : bandeau, paiements désactivés, mentions. */
  demo: {
    enabled: true,
    banner: 'Prototype de démonstration — aucun paiement réel, aucune donnée collectée.',
    bannerShort: 'Prototype de démo — paiements désactivés',
  },

  legal: {
    publisher: 'Projet LEO DRUMS — prototype non commercial',
    contact: 'contact@exemple.fr',
    host: 'Hébergement local (démonstration)',
  },
}

export type Brand = typeof brand
