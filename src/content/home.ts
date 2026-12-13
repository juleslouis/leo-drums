/**
 * TEXTES DE LA PAGE D'ACCUEIL
 * ------------------------------------------------------------------
 * Tous les textes et médias de la homepage. Les médias à `null`
 * affichent un emplacement visuel. Les vidéos TikTok sont dans tiktok.ts.
 */

export const home = {
  hero: {
    eyebrow: 'Cours de batterie en ligne',
    title: ['Apprends la batterie.', 'Joue la musique que tu aimes.'],
    subtitle:
      'Des cours pratiques, des techniques et des décompositions de morceaux pour jouer avec assurance — pensés par un batteur, pour des batteurs.',
    cta: 'Découvrir les cours',
    secondary: 'Voir la méthode',
  },

  philosophy: {
    eyebrow: 'La philosophie',
    title: 'On apprend en jouant de la vraie musique.',
    /** Photo de Léo à la batterie. null = emplacement visuel. */
    portrait: '/media/leo/neon.jpg' as string | null,
    caption: 'Le kit électronique de Léo · capture TikTok',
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
    eyebrow: 'Sur TikTok',
    title: 'Ses covers les plus vus.',
    note: 'Vraies vidéos de Léo, lues avec le lecteur officiel de TikTok. Le son se règle dans le lecteur.',
  },

  /** Bande photo défilante (captures de vidéos de Léo). */
  gallery: [
    { src: '/media/leo/sunset-golden.jpg', alt: 'Just give me a reason · 3,9 M vues', wide: false },
    { src: '/media/leo/studio.jpg', alt: 'Everlong · local de répétition', wide: true },
    { src: '/media/leo/sunset-field.jpg', alt: "I can't handle change · 1,3 M vues", wide: false },
    { src: '/media/leo/unhappy.jpg', alt: 'Unhappy · 3,9 M vues', wide: false },
    { src: '/media/leo/kit-zildjian.jpg', alt: '505 · le kit acoustique', wide: true },
    { src: '/media/leo/neon.jpg', alt: 'Kit électronique Donner', wide: false },
    { src: '/media/leo/babydoll.jpg', alt: 'Babydoll · 5,6 M vues', wide: true },
    { src: '/media/leo/sunset-sailor.jpg', alt: 'Sailor song · 4,9 M vues', wide: false },
  ],

  ctaPhoto: '/media/leo/sunset-golden.jpg',

  /** Section « deux comptes ». */
  accounts: {
    eyebrow: 'Deux comptes',
    title: ['Je l’ai fait deux fois.', 'La méthode, je te la montre.'],
    text: "Un premier compte en local de répétition, un second en plein champ, au coucher du soleil. Deux univers différents, partis de zéro, avec la même façon de travailler : choisir un morceau, le décortiquer, le jouer proprement, et publier avec régularité.",
    note: 'Personne ne peut garantir des vues : ce qu’on t’apprend, c’est la méthode et le jeu, pas un chiffre.',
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
    { q: 'Faut-il une batterie acoustique ?', a: 'Non. Léo joue lui-même sur les deux : une batterie électronique convient parfaitement, et une partie des exercices se fait sur un pad.' },
    { q: 'Les cours sont-ils déjà disponibles ?', a: 'Pas encore. Ce site est un prototype : les programmes sont des concepts présentés pour illustrer le projet.' },
    { q: 'Combien de temps ai-je accès aux cours ?', a: 'L’accès prévu est illimité, à ton rythme, sans abonnement.' },
    { q: 'Puis-je être remboursé ?', a: 'Une garantie satisfait ou remboursé est envisagée au lancement. Ses conditions exactes seront précisées sur la page de chaque cours.' },
    { q: 'Les cours utilisent-ils de la musique connue ?', a: "Sur TikTok, Léo reprend des morceaux connus. Dans les cours, les démonstrations s'appuient sur des parties originales pour respecter les droits musicaux : tu appliques ensuite la méthode aux morceaux que tu aimes." },
  ],
}
