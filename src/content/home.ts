/**
 * TEXTES DE LA PAGE D'ACCUEIL
 * ------------------------------------------------------------------
 * Écrits à la première personne, avec la voix de Léo. À relire et
 * ajuster avec lui. Les vidéos TikTok sont dans tiktok.ts.
 */

export const home = {
  hero: {
    kicker: 'Léo, batteur sur TikTok',
    title: ['Tu me vois jouer en POV.', 'Ici, je t’explique comment.'],
    subtitle:
      "On me demande souvent comment j'apprends un morceau, comment je bosse un passage qui coince, comment je filme. J'ai tout mis dans trois cours, du premier groove jusqu'au cover que tu postes.",
    cta: 'Voir les cours',
    secondary: 'Comment je bosse',
  },

  method: {
    title: 'Comment je bosse un morceau',
    intro: "Que ce soit Babydoll ou un truc plus calme, je fais toujours un peu pareil.",
    /** Photo de Léo à la batterie. */
    portrait: '/media/leo/neon.jpg',
    steps: [
      { title: "J'écoute avant de jouer", text: "Le tempo, la structure, et les deux ou trois passages qui vont me poser problème. Souvent je l'écoute dix fois avant de m'asseoir." },
      { title: 'Je découpe', text: 'Couplet, refrain, break. Puis pieds d’abord, mains ensuite. Un bout à la fois.' },
      { title: 'Je ralentis', text: "Je boucle le passage difficile lentement, avec le métronome, et je remonte petit à petit. C'est là que ça se joue." },
      { title: 'Je remets tout ensemble', text: 'Le morceau en entier, du début à la fin. Et quand ça tourne, je filme.' },
    ],
  },

  clips: {
    title: 'Ceux que vous avez le plus regardés',
    note: 'Les vraies vidéos, lues avec le lecteur TikTok. Le son se règle dans le lecteur.',
  },

  /** Bande de photos (captures de vidéos de Léo). */
  gallery: [
    { src: '/media/leo/sunset-golden.jpg', alt: 'Just give me a reason, sur @leo.wis', wide: false },
    { src: '/media/leo/studio.jpg', alt: 'Everlong, au local de répétition', wide: true },
    { src: '/media/leo/sunset-field.jpg', alt: "I can't handle change, sur @leo.wis", wide: false },
    { src: '/media/leo/unhappy.jpg', alt: 'Unhappy', wide: false },
    { src: '/media/leo/kit-zildjian.jpg', alt: 'Le kit acoustique', wide: true },
    { src: '/media/leo/neon.jpg', alt: 'Le kit électronique', wide: false },
    { src: '/media/leo/babydoll.jpg', alt: 'Babydoll', wide: true },
    { src: '/media/leo/sunset-sailor.jpg', alt: 'Sailor song, sur @leo.wis', wide: false },
  ],

  ctaPhoto: '/media/leo/sunset-golden.jpg',

  /** Section « deux comptes ». */
  accounts: {
    title: 'Je suis parti de zéro. Deux fois.',
    text: "@leowis42, c'est le local de répète et le kit électronique. @leo.wis, c'est dehors, au coucher du soleil. Pas le même décor, mais la même façon de faire : un morceau que j'aime, bossé proprement, posté régulièrement.",
    note: "Je ne peux pas te promettre des vues, personne ne peut. Par contre je peux te montrer comment je travaille.",
  },

  faq: [
    { q: 'Je débute complètement, je commence par quoi ?', a: "Drum Cover Starter. On part vraiment de zéro : écouter un morceau, compter, tenir un premier groove." },
    { q: 'Il me faut une batterie acoustique ?', a: "Non. Je joue sur les deux, et une batterie électronique fait très bien le travail. Une partie des exercices se fait même sur un pad." },
    { q: 'Les cours sont déjà dispo ?', a: "Pas encore. Ce site est une maquette pour montrer à quoi ça pourrait ressembler. Rien n'est en vente." },
    { q: "J'y ai accès combien de temps ?", a: 'À vie, à ton rythme. Pas d’abonnement.' },
    { q: 'Tu joues des vrais morceaux dans les cours ?', a: "Sur TikTok, oui. Dans les cours, les démos sont des parties originales, pour une question de droits. Tu appliques ensuite la méthode aux morceaux que tu veux." },
  ],
}
