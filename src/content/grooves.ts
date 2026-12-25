/**
 * GROOVES DE DÉMONSTRATION
 * ------------------------------------------------------------------
 * Patterns originaux joués par le synthétiseur du navigateur
 * (aucune musique enregistrée, aucun morceau protégé).
 * Chaque ligne = 16 doubles-croches. "x" = coup, "-" = silence.
 * Ils servent d'illustration dans les lecteurs vidéo fictifs,
 * en attendant les vraies vidéos de Léo.
 */

export type Voice = 'crash' | 'ride' | 'hihat' | 'open' | 'tom1' | 'tom2' | 'snare' | 'floor' | 'kick'

export type Groove = {
  name: string
  bpm: number
  steps: Partial<Record<Voice, string>>
}

const raw = {
  rock: {
    name: 'Rock binaire',
    bpm: 96,
    steps: {
      hihat: 'x-x-x-x-x-x-x-x-',
      snare: '----x-------x---',
      kick: 'x-------x-x-----',
    },
  },
  basic: {
    name: 'Premier groove',
    bpm: 80,
    steps: {
      hihat: 'x---x---x---x---',
      snare: '--------x-------',
      kick: 'x-------x-------',
    },
  },
  quarters: {
    name: 'Noires au métronome',
    bpm: 70,
    steps: {
      hihat: 'x---x---x---x---',
      kick: 'x---------------',
    },
  },
  pop: {
    name: 'Pop moderne',
    bpm: 104,
    steps: {
      hihat: 'x-x-x-x-x-x-x-xo',
      snare: '----x-------x---',
      kick: 'x-----x-x-------',
    },
  },
  sixteenth: {
    name: 'Doubles-croches',
    bpm: 88,
    steps: {
      hihat: 'xxxxxxxxxxxxxxxx',
      snare: '----x-------x---',
      kick: 'x-----x---x-----',
    },
  },
  funk: {
    name: 'Funk ghost notes',
    bpm: 92,
    steps: {
      hihat: 'x-x-x-x-x-x-x-x-',
      snare: '----x--x-x--x--x',
      kick: 'x--x------x-----',
    },
  },
  halftime: {
    name: 'Half-time',
    bpm: 140,
    steps: {
      hihat: 'x-x-x-x-x-x-x-x-',
      snare: '--------x-------',
      kick: 'x-----x---x-----',
    },
  },
  ride: {
    name: 'Ride & accents',
    bpm: 112,
    steps: {
      ride: 'x-x-x-x-x-x-x-x-',
      snare: '----x-------x---',
      kick: 'x-x-----x-x-----',
    },
  },
  fill: {
    name: 'Break sur les toms',
    bpm: 96,
    steps: {
      crash: 'x---------------',
      snare: '--------xx------',
      tom1: '----------xx----',
      tom2: '------------xx--',
      floor: '--------------xx',
      kick: 'x---x-----------',
    },
  },
  disco: {
    name: 'Four on the floor',
    bpm: 118,
    steps: {
      open: '--x---x---x---x-',
      hihat: 'x---x---x---x---',
      snare: '----x-------x---',
      kick: 'x---x---x---x---',
    },
  },
  shuffle: {
    name: 'Shuffle',
    bpm: 84,
    steps: {
      hihat: 'x--x-xx--x-xx--x',
      snare: '----x-------x---',
      kick: 'x-------x-x-----',
    },
  },
  build: {
    name: 'Montée vers le refrain',
    bpm: 100,
    steps: {
      crash: 'x---------------',
      snare: 'x-x-x-x-xxxxxxxx',
      kick: 'x---x---x---x---',
    },
  },
  // Exercice de la page /first-beat : main droite, puis gauche, puis pied
  tableRight: { name: 'Main droite', bpm: 56, steps: { hihat: 'x-x-x-x-x-x-x-x-' } },
  tableHands: { name: 'Deux mains', bpm: 56, steps: { hihat: 'x-x-x-x-x-x-x-x-', snare: '----x-------x---' } },
  tableBeat: { name: 'Premier rythme', bpm: 56, steps: { hihat: 'x-x-x-x-x-x-x-x-', snare: '----x-------x---', kick: 'x-------x-------' } },
} satisfies Record<string, Groove>

export type GrooveKey = keyof typeof raw
export const grooves: Record<GrooveKey, Groove> = raw
