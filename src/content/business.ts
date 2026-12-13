/**
 * HYPOTHÈSES DU CALCULATEUR (/business-demo)
 * ------------------------------------------------------------------
 * Scénarios purement illustratifs : ce ne sont pas des prévisions.
 * Les taux sont exprimés en pourcentage (0.3 = 0,3 %).
 */

export type Scenario = {
  id: string
  label: string
  monthlyViews: number
  clickRate: number
  conversionRate: number
  averageCart: number
}

export const scenarios: Scenario[] = [
  { id: 'prudent', label: 'Prudent', monthlyViews: 600_000, clickRate: 0.3, conversionRate: 1, averageCart: 29.9 },
  { id: 'intermediaire', label: 'Intermédiaire', monthlyViews: 1_200_000, clickRate: 0.5, conversionRate: 2, averageCart: 34.9 },
  { id: 'ambitieux', label: 'Ambitieux', monthlyViews: 2_000_000, clickRate: 0.8, conversionRate: 3, averageCart: 39.9 },
]

/** Répartition du chiffre d'affaires brut. */
export const split = { creator: 0.5, partner: 0.5 }

/** Bornes des curseurs (et limites dures des champs : voir `limits`). */
export const ranges = {
  monthlyViews: { min: 100_000, max: 5_000_000, step: 50_000 },
  clickRate: { min: 0.05, max: 3, step: 0.05 },
  conversionRate: { min: 0.1, max: 8, step: 0.1 },
  averageCart: { min: 9.9, max: 99.9, step: 1 },
}

/** Valeurs maximales acceptées dans les champs (évite les saisies absurdes). */
export const limits = {
  monthlyViews: 100_000_000,
  clickRate: 100,
  conversionRate: 100,
  averageCart: 1_000,
}

/**
 * Repère : vues mensuelles estimées.
 * Moyenne vérifiée des 16 dernières vidéos (TikTok, 13/12/2026)
 * × rythme de publication indiqué dans le brief (non vérifié).
 */
export const cadence = {
  videosPerMonth: 15, // une vidéo tous les deux jours
  avgViewsPerVideo: 54_900,
}

export const partnership = {
  creator: {
    title: 'Léo',
    items: [
      'Conçoit et tourne le contenu pédagogique',
      'Garde la main sur le ton, les choix et l’image',
      'Continue ses vidéos comme aujourd’hui',
      'Valide chaque produit avant sa sortie',
    ],
  },
  partner: {
    title: 'Partenaire',
    items: [
      'Site, boutique, paiement et espace élève',
      'Montage, mise en forme des cours et des PDF',
      'Service client, remboursements, facturation',
      'Analyse des chiffres et amélioration continue',
    ],
  },
}

export const nextSteps = [
  { title: 'Sonder l’audience', text: 'Une story ou une vidéo pour demander qui veut apprendre, et à quel niveau.' },
  { title: 'Liste d’attente', text: 'Une page simple pour mesurer l’intérêt réel avant de tourner quoi que ce soit.' },
  { title: 'Un premier cours', text: 'Tourner Drum Cover Starter en premier : le plus simple, le plus large.' },
  { title: 'Mesurer, ajuster', text: 'Clics, conversions, retours élèves : ajuster les prix et le contenu sur des chiffres réels.' },
]
