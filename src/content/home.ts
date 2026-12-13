/**
 * TEXTES DE LA PAGE D'ACCUEIL
 * ------------------------------------------------------------------
 * Tous les textes et médias de la homepage. Les médias à `null`
 * affichent une illustration de remplacement : renseigne un chemin
 * (ex. '/media/hero.mp4') pour afficher les vraies vidéos de Léo.
 */

import type { GrooveKey } from './grooves'

export const home = {
  hero: {
    eyebrow: 'Cours de batterie en ligne',
    title: ['Apprends la batterie.', 'Joue la musique que tu aimes.'],
    subtitle:
      'Des cours pratiques, des techniques et des décompositions de morceaux pour jouer avec assurance — pensés par un batteur, pour des batteurs.',
    cta: 'Découvrir les cours',
    secondary: 'Voir la méthode',
    /** Vidéo verticale (POV) ou photo du hero. null = illustration. */
    video: null as string | null,
    poster: null as string | null,
  },

  philosophy: {
    eyebrow: 'La philosophie',
    title: 'On apprend en jouant de la vraie musique.',
    /** Photo de Léo à la batterie. null = emplacement visuel. */
    portrait: null as string | null,
    paragraphs: [
      "Je joue de la batterie sur les morceaux que j'aime, et je les partage en POV. Beaucoup d'entre vous me demandent comment j'apprends une partie, comment je travaille un passage difficile, comment je filme.",
      "Ces cours répondent à ces questions, simplement. Pas de méthode miracle : de l'écoute, de la régularité, et une façon de travailler qui marche pour moi et que je t'explique en détail.",
    ],
    principles: [
      { title: 'Concret', text: 'Chaque leçon se termine par quelque chose à jouer.' },
      { title: 'Honnête', text: 'Pas de promesse de résultat : progresser demande du temps, et c’est normal.' },
      { title: 'Musical', text: 'La technique sert la musique, jamais l’inverse.' },
    ],
  },

  method: {
    eyebrow: 'La méthode',
    title: 'Quatre étapes, à chaque morceau.',
    steps: [
      { n: '01', title: 'Écouter', text: 'Repérer la structure, le tempo et les passages délicats avant de jouer.' },
      { n: '02', title: 'Décomposer', text: 'Séparer chaque partie, couche par couche, membre par membre.' },
      { n: '03', title: 'Ralentir', text: 'Boucler lentement, puis remonter le tempo par petits paliers.' },
      { n: '04', title: 'Assembler', text: 'Reconstruire le morceau entier et le jouer de bout en bout.' },
    ],
  },

  clips: {
    eyebrow: 'Aperçus',
    title: 'Un aperçu du format.',
    note: 'Aperçus fictifs : grooves originaux joués par le navigateur, en attendant les vraies vidéos de Léo.',
    items: [
      { title: 'Groove rock en couches', groove: 'rock', video: null },
      { title: 'Ghost notes, tout doucement', groove: 'funk', video: null },
      { title: 'Le break qui retombe sur le 1', groove: 'fill', video: null },
      { title: 'Half-time au ralenti', groove: 'halftime', video: null },
    ] as { title: string; groove: GrooveKey; video: string | null }[],
  },

  transparency: {
    eyebrow: 'Transparence',
    title: 'Ce que tu ne trouveras pas ici.',
    items: [
      'Des promesses du type « devenir pro en 30 jours ».',
      'Des compteurs de ventes ou des faux avis.',
      'Des comptes à rebours et des fausses promotions.',
      'Des méthodes « secrètes ».',
    ],
    closing:
      "Juste des cours clairs, au prix affiché, avec le programme complet visible avant l'achat.",
  },

  faq: [
    { q: 'Je débute complètement, par quoi commencer ?', a: 'Par Drum Cover Starter. Il part de zéro : écouter un morceau, compter, jouer un premier groove régulier.' },
    { q: 'Faut-il une batterie acoustique ?', a: 'Non. Une batterie électronique convient parfaitement, et une partie des exercices se fait sur un pad.' },
    { q: 'Les cours sont-ils déjà disponibles ?', a: 'Pas encore. Ce site est un prototype : les programmes sont des concepts présentés pour illustrer le projet.' },
    { q: 'Combien de temps ai-je accès aux cours ?', a: 'L’accès prévu est illimité, à ton rythme, sans abonnement.' },
    { q: 'Puis-je être remboursé ?', a: 'Une garantie satisfait ou remboursé est envisagée au lancement. Ses conditions exactes seront précisées sur la page de chaque cours.' },
    { q: 'Les vidéos utilisent-elles de la musique connue ?', a: "Les démonstrations s'appuient sur des parties originales. Tu appliques ensuite la méthode aux morceaux que tu aimes." },
  ],
}
