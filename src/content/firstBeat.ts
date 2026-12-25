import type { GrooveKey } from './grooves'

/**
 * PAGE DU MINI-COURS À 12 € (/first-beat), en anglais.
 * ------------------------------------------------------------------
 * Textes provisoires, à valider avec Léo. Le cours n'est pas tourné.
 *
 * `preorderUrl` : null tant que la page est une maquette. Le bouton
 * explique alors que rien n'est ouvert, et rien n'est payé ni collecté.
 * Une fois Léo d'accord, mettre ici l'adresse https de la page de paiement.
 */
export const firstBeat = {
  preorderUrl: null as string | null,
  price: '€12',
  banner: 'Project mockup: nothing is for sale and no data is collected.',

  hero: {
    title: 'Your first drum beat, on a table.',
    text: 'A short video course for people who have never played and don’t own drums. Two hands, one foot, something to tap on.',
  },

  /** L'exercice jouable de la page : le même rythme, un membre à la fois. */
  stages: [
    { groove: 'tableRight', label: 'Right hand', text: 'Tap eight times, evenly. Say the count out loud: one and two and three and four and.' },
    { groove: 'tableHands', label: 'Add the left', text: 'The left hand lands on 2 and 4, together with the right. That is the clap you hear in most pop songs.' },
    { groove: 'tableBeat', label: 'Add the foot', text: 'Your foot taps the floor on 1 and 3. If it falls apart, go back one step. Everybody’s does at first.' },
  ] as { groove: GrooveKey; label: string; text: string }[],

  videos: [
    { title: 'Sit, hold, tap', text: 'Pens, sticks or bare hands. How to let them bounce.', minutes: 6 },
    { title: 'Counting without thinking', text: 'Staying at one speed, first with a click, then without.', minutes: 8 },
    { title: 'Both hands', text: 'The move where most people get stuck, taken slowly.', minutes: 9 },
    { title: 'The foot joins in', text: 'The full beat, then four minutes of it without stopping.', minutes: 10 },
    { title: 'Play it over a song', text: 'How to find where “one” is, and what to do when you lose it.', minutes: 12 },
  ],

  notes: [
    { q: 'What you need', a: 'A table, a chair and a phone to watch on. Sticks are nice but not required. On a table, put a towel down first: it’s quieter and kinder to the table.' },
    { q: 'What it won’t teach you', a: 'Pedals, moving around a real kit, drum fills, reading music. If you can already play a basic beat, skip this one.' },
    { q: 'The music', a: 'The examples use original music. For the last video you choose your own song, with a few tips for picking an easy one.' },
    { q: 'How pre-orders would work', a: 'The course isn’t filmed yet. The plan is to film it once five people have pre-ordered, and to refund everyone if that doesn’t happen.' },
  ],
}
