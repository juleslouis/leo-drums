import { split, type Scenario } from '../content/business'

export type Inputs = Pick<Scenario, 'monthlyViews' | 'clickRate' | 'conversionRate' | 'averageCart'>

/**
 * Calcul du chiffre d'affaires brut.
 * visiteurs = vues × taux de clic
 * acheteurs = visiteurs × taux de conversion (arrondi à l'unité)
 * CA mensuel = acheteurs × panier moyen
 */
export const compute = (i: Inputs) => {
  const visitors = Math.round(i.monthlyViews * (i.clickRate / 100))
  const buyers = Math.round(visitors * (i.conversionRate / 100))
  const monthly = Math.round(buyers * i.averageCart * 100) / 100
  const yearly = Math.round(monthly * 12 * 100) / 100
  return {
    visitors,
    buyers,
    monthly,
    yearly,
    creatorMonthly: monthly * split.creator,
    partnerMonthly: monthly * split.partner,
    creatorYearly: yearly * split.creator,
    partnerYearly: yearly * split.partner,
  }
}
