/**
 * CATALOGUE DES COURS
 * ------------------------------------------------------------------
 * Tout le contenu commercial et pédagogique des trois offres :
 * prix, textes, modules, leçons, FAQ et médias.
 *
 * - Les prix sont des hypothèses à tester, pas des prix validés.
 * - Les cours sont des CONCEPTS : rien n'a encore été tourné.
 * - Pour ajouter une vraie vidéo : place le fichier dans /public/media
 *   et renseigne `video: '/media/mon-fichier.mp4'` sur la leçon,
 *   ou `media.trailer` / `media.cover` sur le produit.
 */

import type { GrooveKey } from './grooves'

export type Lesson = {
  id: string
  title: string
  minutes: number
  summary: string
  /** Groove utilisé par le lecteur de démonstration. */
  groove: GrooveKey
  objectives: string[]
  /** Supports PDF (fictifs en mode démo). */
  resources?: string[]
  /** Leçon visible en aperçu sur la page de vente. */
  preview?: boolean
  /** Chemin d'une vraie vidéo, quand elle existera. */
  video?: string | null
}

export type Module = {
  id: string
  title: string
  summary: string
  lessons: Lesson[]
}

export type Product = {
  slug: string
  order: number
  name: string
  tagline: string
  price: number
  level: string
  levelRank: 1 | 2 | 3
  pace: string
  format: string
  description: string
  promise: string
  audience: string[]
  notFor: string[]
  benefits: { title: string; text: string }[]
  includes: string[]
  modules: Module[]
  faq: { q: string; a: string }[]
  /** Teinte d'accent (degrés HSL) propre au produit, très discrète. */
  hue: number
  coverGroove: GrooveKey
  media: { cover: string | null; trailer: string | null; /** Point focal de la photo (CSS object-position). */ focus?: string }
}

export const products: Product[] = [
  {
    slug: 'drum-cover-starter',
    order: 1,
    name: 'Drum Cover Starter',
    tagline: 'Les bases pour jouer tes premiers morceaux.',
    price: 19.9,
    level: 'Débutant',
    levelRank: 1,
    pace: '4 semaines à raison de 20 min par jour',
    format: 'Leçons vidéo courtes et progressives + fiches PDF',
    description:
      "Un parcours simple pour apprendre à écouter un morceau comme un batteur, comprendre ce qui s'y joue et le reproduire pas à pas. Pas besoin de savoir lire une partition : on part de l'oreille, du comptage et de la régularité.",
    promise:
      "À la fin du parcours, tu sais décomposer un morceau simple et le jouer du début à la fin, à ton tempo.",
    audience: [
      'Tu débutes, ou tu as une batterie (ou un pad) depuis peu.',
      "Tu aimes les vidéos POV et tu veux comprendre ce qui s'y passe.",
      'Tu veux une méthode claire plutôt que des tutos éparpillés.',
    ],
    notFor: [
      'Tu joues déjà des morceaux complets avec aisance.',
      'Tu cherches un cours de solfège approfondi.',
    ],
    benefits: [
      { title: 'Écouter autrement', text: "Repérer couplets, refrains et breaks pour ne plus se perdre dans un morceau." },
      { title: 'Décomposer', text: 'Une méthode par couches : charleston, grosse caisse, caisse claire, puis le reste.' },
      { title: 'Tenir le tempo', text: 'Des exercices courts au métronome pour un jeu régulier et posé.' },
      { title: 'Finir un morceau', text: 'Un premier cover complet, joué de bout en bout à ton rythme.' },
    ],
    includes: [
      '15 leçons vidéo de 7 à 12 minutes',
      '5 fiches PDF (une par module)',
      'Grilles de morceau vierges à imprimer',
      'Routine métronome sur 4 semaines',
      'Accès illimité, à ton rythme',
    ],
    modules: [
      {
        id: 'm1',
        title: 'Écouter un morceau comme un batteur',
        summary: 'Comprendre la structure avant de toucher les baguettes.',
        lessons: [
          { id: 'm1-l1', title: "La structure d'un morceau", minutes: 8, groove: 'basic', preview: true,
            summary: "Intro, couplet, refrain, pont : on apprend à repérer les grandes parties d'un morceau à l'oreille.",
            objectives: ['Nommer les sections d’un morceau', 'Les repérer sur une écoute', 'Noter une structure simple'],
            resources: ['Fiche — Structure d’un morceau'] },
          { id: 'm1-l2', title: 'Compter les temps et les mesures', minutes: 9, groove: 'quarters',
            summary: 'Compter « 1, 2, 3, 4 » sur la musique et savoir où tombe chaque mesure.',
            objectives: ['Trouver le premier temps', 'Compter les mesures d’une section', 'Taper la pulsation'] },
          { id: 'm1-l3', title: 'Repérer les changements', minutes: 7, groove: 'build',
            summary: 'Les signaux qui annoncent un refrain ou un break : montées, coupures, crashs.',
            objectives: ['Anticiper un changement de section', 'Repérer les crashs de transition'] },
        ],
      },
      {
        id: 'm2',
        title: 'Identifier les parties de batterie',
        summary: 'Qui joue quoi, et comment le reconnaître.',
        lessons: [
          { id: 'm2-l1', title: 'Grosse caisse, caisse claire, charleston', minutes: 10, groove: 'basic',
            summary: 'Les trois éléments qui portent 90 % des grooves, et le son de chacun.',
            objectives: ['Distinguer les trois sons principaux', 'Les situer sur le kit'],
            resources: ['Fiche — Les éléments du kit'] },
          { id: 'm2-l2', title: 'Reconnaître un groove de base', minutes: 9, groove: 'rock', preview: true,
            summary: 'Le groove rock binaire, présent dans une énorme partie de la musique que tu écoutes.',
            objectives: ['Reconnaître un binaire rock', 'Le jouer lentement'] },
          { id: 'm2-l3', title: 'Les breaks et transitions', minutes: 8, groove: 'fill',
            summary: 'Comprendre ce que fait le batteur entre deux parties, sans chercher à tout copier.',
            objectives: ['Identifier un break', 'Le simplifier pour le jouer'] },
        ],
      },
      {
        id: 'm3',
        title: 'Décomposer un morceau',
        summary: 'La méthode par couches, au cœur du parcours.',
        lessons: [
          { id: 'm3-l1', title: "D'abord la charleston", minutes: 8, groove: 'quarters',
            summary: 'On commence par la main droite : régulière, détendue, sans le reste.',
            objectives: ['Jouer une charleston régulière', 'Rester détendu'] },
          { id: 'm3-l2', title: 'Ajouter grosse caisse puis caisse claire', minutes: 11, groove: 'rock',
            summary: 'Chaque couche ajoutée une par une, jusqu’au groove complet.',
            objectives: ['Coordonner deux membres', 'Puis trois', 'Garder le tempo stable'],
            resources: ['Fiche — Méthode par couches'] },
          { id: 'm3-l3', title: 'Écrire sa grille de morceau', minutes: 9, groove: 'pop',
            summary: 'Une grille simple, sans solfège, pour garder la carte du morceau sous les yeux.',
            objectives: ['Remplir une grille', 'S’en servir pendant le travail'],
            resources: ['Grille de morceau vierge'] },
        ],
      },
      {
        id: 'm4',
        title: 'Rythme et régularité',
        summary: 'Jouer droit, c’est ce qui fait sonner un batteur.',
        lessons: [
          { id: 'm4-l1', title: 'Le métronome sans stress', minutes: 8, groove: 'quarters',
            summary: 'Régler le clic, se caler dessus, et l’utiliser comme un partenaire.',
            objectives: ['Choisir un tempo de travail', 'Jouer sur le clic'] },
          { id: 'm4-l2', title: 'Un pied régulier', minutes: 9, groove: 'disco',
            summary: 'Exercices dédiés à la grosse caisse, le membre souvent oublié.',
            objectives: ['Stabiliser la grosse caisse', 'Varier les placements simples'] },
          { id: 'm4-l3', title: 'Tenir un groove deux minutes', minutes: 10, groove: 'rock',
            summary: 'L’endurance tranquille : garder le même groove sans accélérer.',
            objectives: ['Tenir 2 minutes sans décrocher', 'Repérer quand on accélère'],
            resources: ['Routine métronome — 4 semaines'] },
        ],
      },
      {
        id: 'm5',
        title: 'Apprendre un morceau efficacement',
        summary: 'Mettre tout bout à bout, jusqu’au premier cover.',
        lessons: [
          { id: 'm5-l1', title: 'Une séance de 20 minutes', minutes: 7, groove: 'basic',
            summary: 'Comment organiser une séance courte qui fait vraiment progresser.',
            objectives: ['Structurer une séance', 'Savoir quand s’arrêter'] },
          { id: 'm5-l2', title: 'Ralentir sans se perdre', minutes: 9, groove: 'pop',
            summary: 'Travailler un morceau plus lentement, puis revenir au tempo réel.',
            objectives: ['Ralentir une piste', 'Remonter par paliers'] },
          { id: 'm5-l3', title: 'Ton premier cover complet', minutes: 12, groove: 'rock',
            summary: 'On assemble la structure, le groove et les transitions sur un morceau entier.',
            objectives: ['Jouer un morceau de bout en bout', 'Identifier ce qui reste à travailler'],
            resources: ['Fiche — Check-list du premier cover'] },
        ],
      },
    ],
    faq: [
      { q: 'Faut-il une vraie batterie ?', a: "Non. Une batterie électronique, un pad d'entraînement ou même des coussins suffisent pour une bonne partie des exercices. Une batterie aide pour les derniers modules." },
      { q: 'Faut-il savoir lire une partition ?', a: 'Non. Le parcours s’appuie sur l’écoute, le comptage et des grilles simples.' },
      { q: 'Combien de temps faut-il par jour ?', a: 'Le parcours est pensé pour environ 20 minutes par jour, mais tu avances à ton rythme.' },
      { q: 'Quels morceaux sont utilisés ?', a: "Les exercices utilisent des grooves originaux. Tu appliques ensuite la méthode aux morceaux de ton choix." },
    ],
    hue: 38,
    coverGroove: 'basic',
    media: { cover: '/media/leo/sunset-golden.jpg', trailer: null, focus: '50% 30%' },
  },

  {
    slug: 'play-like-leo',
    order: 2,
    name: 'Play Like Léo',
    tagline: 'Ma façon de travailler un morceau, de l’écoute à la prise.',
    price: 39.9,
    level: 'Débutant avancé',
    levelRank: 2,
    pace: '6 semaines à raison de 30 min par jour',
    format: 'Programme vidéo approfondi, démonstrations multi-angles',
    description:
      "Comment j'apprends un morceau pour une vidéo : ce que j'écoute en premier, comment je découpe une partie difficile, comment je la remonte au tempo. Tout est filmé sous plusieurs angles pour voir les mains, les pieds et le kit en même temps.",
    promise:
      'Une méthode de travail concrète, que tu peux appliquer à n’importe quel morceau qui te plaît.',
    audience: [
      'Tu joues déjà quelques grooves et tu veux passer aux vrais morceaux.',
      'Tu bloques sur les passages rapides ou les breaks.',
      'Tu veux comprendre comment je prépare mes covers.',
    ],
    notFor: [
      'Tu n’as jamais joué : commence plutôt par Drum Cover Starter.',
      'Tu cherches un cours de jazz ou de technique pure.',
    ],
    benefits: [
      { title: 'Une méthode, pas des astuces', text: 'Les mêmes étapes à chaque morceau, de la première écoute à la dernière prise.' },
      { title: 'Débloquer les passages durs', text: 'Isoler, ralentir, boucler, remonter : une routine précise pour chaque difficulté.' },
      { title: 'Plus de précision', text: 'Dynamique, ghost notes, placements de grosse caisse : ce qui fait sonner un groove.' },
      { title: 'Voir sous tous les angles', text: 'Vue POV, vue mains, vue pieds : tu vois exactement ce qui se joue.' },
    ],
    includes: [
      '15 leçons vidéo de 9 à 20 minutes',
      'Démonstrations filmées sous 3 angles',
      'Fiches de travail PDF pour chaque module',
      'Plans de progression par paliers de tempo',
      'Accès illimité, à ton rythme',
    ],
    modules: [
      {
        id: 'm1',
        title: 'Ma méthode pour apprendre un morceau',
        summary: 'Ce que je fais avant même de jouer.',
        lessons: [
          { id: 'm1-l1', title: 'La première écoute : ce que je note', minutes: 12, groove: 'pop', preview: true,
            summary: 'Les cinq choses que je repère systématiquement à la première écoute.',
            objectives: ['Repérer tempo et feel', 'Noter les sections', 'Identifier les passages durs'],
            resources: ['Fiche — Ma grille d’écoute'] },
          { id: 'm1-l2', title: 'Construire la carte du morceau', minutes: 14, groove: 'rock',
            summary: 'Une carte compacte, lisible en jouant, qui remplace la partition.',
            objectives: ['Construire une carte', 'La tester en jouant'] },
          { id: 'm1-l3', title: 'De l’écoute aux baguettes', minutes: 11, groove: 'halftime',
            summary: 'Passer du papier au kit dans la même séance, sans se décourager.',
            objectives: ['Jouer une première version', 'Prioriser le travail'] },
        ],
      },
      {
        id: 'm2',
        title: 'Travailler une partie difficile',
        summary: 'La routine que j’utilise quand ça coince.',
        lessons: [
          { id: 'm2-l1', title: 'Isoler deux mesures', minutes: 10, groove: 'fill',
            summary: 'Réduire le problème à sa plus petite taille.',
            objectives: ['Identifier le vrai point dur', 'L’isoler'] },
          { id: 'm2-l2', title: 'La boucle lente', minutes: 13, groove: 'sixteenth', preview: true,
            summary: 'Jouer en boucle, lentement, jusqu’à ce que ce soit ennuyeux. C’est bon signe.',
            objectives: ['Trouver le bon tempo lent', 'Boucler sans tension'] },
          { id: 'm2-l3', title: 'Remonter le tempo par paliers', minutes: 12, groove: 'sixteenth',
            summary: 'Des paliers de 4 à 5 BPM, et savoir revenir en arrière.',
            objectives: ['Planifier ses paliers', 'Valider un palier'],
            resources: ['Plan de paliers de tempo'] },
        ],
      },
      {
        id: 'm3',
        title: 'Reproduire les rythmes',
        summary: 'Les détails qui font la différence à l’écoute.',
        lessons: [
          { id: 'm3-l1', title: 'Ghost notes et dynamique', minutes: 15, groove: 'funk',
            summary: 'Jouer doux et fort dans le même groove.',
            objectives: ['Contrôler deux niveaux de nuance', 'Placer des ghost notes'] },
          { id: 'm3-l2', title: 'Les doubles-croches à la charleston', minutes: 13, groove: 'sixteenth',
            summary: 'Une main ou deux mains : quand et pourquoi.',
            objectives: ['Jouer des doubles régulières', 'Choisir le bon doigté'] },
          { id: 'm3-l3', title: 'Placer la grosse caisse', minutes: 12, groove: 'halftime',
            summary: 'Les placements qui donnent son caractère à un groove.',
            objectives: ['Lire un placement à l’oreille', 'Le reproduire précisément'],
            resources: ['Fiche — Placements de grosse caisse'] },
        ],
      },
      {
        id: 'm4',
        title: 'Précision et mise en place',
        summary: 'Jouer juste, pas seulement jouer les bonnes notes.',
        lessons: [
          { id: 'm4-l1', title: 'Jouer « dans » le temps', minutes: 11, groove: 'rock',
            summary: 'Devant, derrière, pile dessus : sentir où tu te places.',
            objectives: ['Entendre son placement', 'Le corriger'] },
          { id: 'm4-l2', title: 'S’enregistrer pour s’écouter', minutes: 10, groove: 'pop',
            summary: 'Avec un simple téléphone, et ce qu’il faut écouter.',
            objectives: ['Enregistrer une prise', 'L’analyser sans se juger'] },
          { id: 'm4-l3', title: 'Le break qui accélère', minutes: 12, groove: 'fill',
            summary: 'Le défaut le plus courant, et comment le corriger.',
            objectives: ['Repérer l’accélération', 'Retomber pile sur le 1'] },
        ],
      },
      {
        id: 'm5',
        title: 'Progresser sur tes morceaux préférés',
        summary: 'Appliquer la méthode à la musique que tu aimes.',
        lessons: [
          { id: 'm5-l1', title: 'Choisir un morceau à ta portée', minutes: 9, groove: 'ride',
            summary: 'Les critères pour choisir un morceau qui fait progresser sans décourager.',
            objectives: ['Évaluer un morceau', 'Choisir le prochain'] },
          { id: 'm5-l2', title: 'Simplifier sans dénaturer', minutes: 13, groove: 'shuffle',
            summary: 'Garder l’essentiel d’une partie quand la version originale est trop dure.',
            objectives: ['Identifier l’essentiel', 'Construire une version simplifiée'] },
          { id: 'm5-l3', title: 'Une partie complète, en multi-angle', minutes: 20, groove: 'halftime',
            summary: 'Je décortique une partie entière, sous trois angles, de l’écoute à la prise finale.',
            objectives: ['Voir la méthode appliquée de bout en bout'],
            resources: ['Fiche — Récapitulatif de la méthode'] },
        ],
      },
    ],
    faq: [
      { q: 'Quel niveau faut-il ?', a: 'Tu dois pouvoir tenir un groove rock simple au métronome. Si ce n’est pas encore le cas, Drum Cover Starter est fait pour ça.' },
      { q: 'Est-ce que vous apprenez des morceaux connus ?', a: "La méthode s'applique à tous les morceaux, mais les démonstrations utilisent des parties originales : on ne diffuse pas de musique protégée." },
      { q: 'C’est quoi « multi-angle » ?', a: 'Chaque démonstration est filmée en vue POV, vue mains et vue pieds, pour voir précisément ce qui se joue.' },
      { q: 'Je joue sur batterie électronique, ça marche ?', a: 'Oui, tout le programme fonctionne sur batterie acoustique ou électronique.' },
    ],
    hue: 200,
    coverGroove: 'funk',
    media: { cover: '/media/leo/sunset-sailor.jpg', trailer: null },
  },

  {
    slug: 'drum-cover-system',
    order: 3,
    name: 'The Drum Cover System',
    tagline: 'Préparer, jouer, enregistrer et filmer tes propres covers.',
    price: 59.9,
    level: 'Intermédiaire',
    levelRank: 3,
    pace: '8 semaines à raison de 30 à 45 min par jour',
    format: 'Programme complet : vidéo, fiches PDF, check-lists de tournage',
    description:
      "Le programme complet, de la préparation du morceau à la vidéo publiée. On travaille la partie de batterie, la régularité et la préparation d'une prise, puis l'installation du kit, le son et le cadrage d'un POV. L'objectif : des covers propres dont tu es fier, pas une recette pour devenir viral.",
    promise:
      'Un process complet et reproductible pour produire des covers de batterie soignés, à ton rythme.',
    audience: [
      'Tu joues déjà des morceaux et tu veux les enregistrer proprement.',
      'Tu veux filmer tes propres POV de batterie.',
      'Tu veux une méthode complète plutôt que des conseils dispersés.',
    ],
    notFor: [
      'Tu cherches une méthode pour « percer » ou gagner de l’argent : ce n’est pas le sujet.',
      'Tu débutes complètement : commence par Drum Cover Starter.',
    ],
    benefits: [
      { title: 'Préparer', text: 'Choisir un morceau, cartographier la partie, préparer ta piste de travail.' },
      { title: 'Jouer juste', text: 'Technique, régularité et endurance pour tenir un morceau de bout en bout.' },
      { title: 'Enregistrer', text: 'Installer ton kit, capter un son correct et synchroniser son et image.' },
      { title: 'Filmer', text: 'Placer la caméra, gérer la lumière et cadrer un POV propre.' },
    ],
    includes: [
      '21 leçons vidéo de 8 à 16 minutes',
      'Check-list de tournage et d’enregistrement',
      'Guide de setup (téléphone seul ou interface audio)',
      'Fiches de préparation de morceau',
      'Accès illimité, à ton rythme',
    ],
    modules: [
      {
        id: 'm1',
        title: 'Préparer un morceau',
        summary: 'Tout ce qui se passe avant la première prise.',
        lessons: [
          { id: 'm1-l1', title: 'Choisir le bon morceau', minutes: 10, groove: 'pop',
            summary: 'Niveau, envie, faisabilité : les questions à se poser.',
            objectives: ['Évaluer la difficulté', 'Choisir un morceau motivant'] },
          { id: 'm1-l2', title: 'Carte, tempo et repères', minutes: 13, groove: 'rock', preview: true,
            summary: 'Construire la carte complète du morceau et noter ses repères.',
            objectives: ['Mesurer le tempo', 'Construire la carte', 'Placer ses repères'],
            resources: ['Fiche — Préparation de morceau'] },
          { id: 'm1-l3', title: 'Musique et droits : les bases', minutes: 9, groove: 'quarters',
            summary: 'Ce qu’il faut savoir sur l’utilisation de musique dans une vidéo, expliqué simplement (sans conseil juridique).',
            objectives: ['Comprendre les règles des plateformes', 'Savoir où se renseigner'] },
        ],
      },
      {
        id: 'm2',
        title: 'Apprendre toutes les parties',
        summary: 'Couplets, refrains, breaks : le morceau entier.',
        lessons: [
          { id: 'm2-l1', title: 'Couplets et refrains', minutes: 14, groove: 'halftime',
            summary: 'Les grooves principaux et leurs variations.',
            objectives: ['Jouer chaque section', 'Repérer les variations'] },
          { id: 'm2-l2', title: 'Breaks et transitions', minutes: 15, groove: 'fill',
            summary: 'Les moments où l’on se perd, travaillés un par un.',
            objectives: ['Maîtriser chaque transition', 'Retomber sur le 1'] },
          { id: 'm2-l3', title: 'Assembler le morceau', minutes: 12, groove: 'build',
            summary: 'Du découpage au morceau entier.',
            objectives: ['Enchaîner les sections', 'Jouer sans s’arrêter'] },
        ],
      },
      {
        id: 'm3',
        title: 'Travail technique',
        summary: 'Les outils techniques au service du morceau.',
        lessons: [
          { id: 'm3-l1', title: 'L’échauffement de 10 minutes', minutes: 10, groove: 'sixteenth',
            summary: 'Une routine courte avant chaque séance.',
            objectives: ['S’échauffer efficacement', 'Prévenir les tensions'],
            resources: ['Routine d’échauffement'] },
          { id: 'm3-l2', title: 'Vitesse et endurance', minutes: 14, groove: 'sixteenth',
            summary: 'Gagner en vitesse sans se crisper.',
            objectives: ['Travailler la vitesse par paliers', 'Rester détendu'] },
          { id: 'm3-l3', title: 'Dynamique et son', minutes: 12, groove: 'funk',
            summary: 'Faire sonner son kit : frappe, nuances, équilibre.',
            objectives: ['Équilibrer les éléments', 'Contrôler les nuances'] },
        ],
      },
      {
        id: 'm4',
        title: 'Mise en place et régularité',
        summary: 'Tenir le morceau avec la musique, de bout en bout.',
        lessons: [
          { id: 'm4-l1', title: 'Le clic comme partenaire', minutes: 10, groove: 'quarters',
            summary: 'Travailler au clic sans jouer comme un robot.',
            objectives: ['Jouer au clic avec naturel'] },
          { id: 'm4-l2', title: 'Jouer par-dessus le morceau', minutes: 12, groove: 'pop',
            summary: 'Se caler sur l’enregistrement original.',
            objectives: ['Se caler sur une piste', 'Gérer le volume du casque'] },
          { id: 'm4-l3', title: 'Tenir de bout en bout', minutes: 13, groove: 'ride',
            summary: 'L’endurance et la concentration sur un morceau complet.',
            objectives: ['Jouer le morceau entier sans erreur majeure'] },
        ],
      },
      {
        id: 'm5',
        title: 'Préparer une performance',
        summary: 'Le jour de la prise.',
        lessons: [
          { id: 'm5-l1', title: 'Les prises : combien, comment', minutes: 10, groove: 'rock',
            summary: 'Organiser une session d’enregistrement réaliste.',
            objectives: ['Planifier ses prises', 'Savoir choisir la bonne'] },
          { id: 'm5-l2', title: 'Le trac du bouton rouge', minutes: 9, groove: 'basic',
            summary: 'Pourquoi on joue moins bien quand ça enregistre, et quoi faire.',
            objectives: ['Identifier ses réactions', 'Se préparer mentalement'] },
          { id: 'm5-l3', title: 'La check-list avant de filmer', minutes: 8, groove: 'quarters',
            summary: 'Les points à vérifier pour ne pas perdre une bonne prise.',
            objectives: ['Utiliser la check-list'],
            resources: ['Check-list de tournage'] },
        ],
      },
      {
        id: 'm6',
        title: 'Setup et enregistrement',
        summary: 'Le son et l’installation, sans jargon.',
        lessons: [
          { id: 'm6-l1', title: 'Installer et régler son kit', minutes: 15, groove: 'rock',
            summary: 'Hauteurs, angles, accordage de base : un kit confortable et qui sonne.',
            objectives: ['Régler son kit', 'Accorder simplement'] },
          { id: 'm6-l2', title: 'Le son : téléphone ou interface', minutes: 16, groove: 'disco',
            summary: 'Deux setups réalistes, du plus simple au plus complet.',
            objectives: ['Choisir son setup', 'Placer un micro'],
            resources: ['Guide de setup audio'] },
          { id: 'm6-l3', title: 'Synchroniser son et image', minutes: 11, groove: 'quarters',
            summary: 'Caler le son sur la vidéo dans un logiciel de montage gratuit.',
            objectives: ['Synchroniser une prise', 'Exporter proprement'] },
        ],
      },
      {
        id: 'm7',
        title: 'Filmer des POV de batterie',
        summary: 'Le cadrage qui a fait le style de mes vidéos.',
        lessons: [
          { id: 'm7-l1', title: 'Placer la caméra pour un POV', minutes: 14, groove: 'halftime', preview: true,
            summary: 'Hauteur, angle, objectif : ce qui rend un POV lisible et immersif.',
            objectives: ['Fixer la caméra', 'Trouver le bon angle'] },
          { id: 'm7-l2', title: 'Lumière simple et cadre propre', minutes: 11, groove: 'ride',
            summary: 'Une lumière correcte avec peu de matériel, et un cadre rangé.',
            objectives: ['Éclairer simplement', 'Soigner l’arrière-plan'] },
          { id: 'm7-l3', title: 'Publier avec régularité', minutes: 12, groove: 'pop',
            summary: 'Un rythme de publication tenable, plutôt que la course aux vues.',
            objectives: ['Définir un rythme réaliste', 'Garder le plaisir de jouer'],
            resources: ['Fiche — Planning de publication'] },
        ],
      },
    ],
    faq: [
      { q: 'Ce programme promet-il de devenir viral ?', a: 'Non. Il t’apprend à préparer, jouer et filmer des covers de qualité. Ce qu’il se passe ensuite dépend de beaucoup de facteurs que personne ne contrôle.' },
      { q: 'Quel matériel faut-il pour filmer ?', a: 'Un téléphone récent et un support suffisent pour commencer. Le module setup présente aussi une option avec interface audio.' },
      { q: 'Et les droits sur la musique ?', a: 'Une leçon explique les règles de base des plateformes. Ce n’est pas un conseil juridique : on t’indique où vérifier.' },
      { q: 'Faut-il avoir suivi les autres cours ?', a: 'Non, mais il faut savoir jouer des morceaux simples. Le niveau requis est indiqué au début.' },
    ],
    hue: 350,
    coverGroove: 'halftime',
    media: { cover: '/media/leo/sunset-field.jpg', trailer: null },
  },
]

export const getProduct = (slug: string | undefined) => products.find((p) => p.slug === slug)

export const lessonCount = (p: Product) => p.modules.reduce((n, m) => n + m.lessons.length, 0)

export const totalMinutes = (p: Product) =>
  p.modules.reduce((n, m) => n + m.lessons.reduce((k, l) => k + l.minutes, 0), 0)

export const allLessons = (p: Product) =>
  p.modules.flatMap((m) => m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleTitle: m.title })))
