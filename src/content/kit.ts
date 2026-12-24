/**
 * PAGE DE TEST DU COFFRET DÉBUTANT (/kit), en anglais.
 * ------------------------------------------------------------------
 * Textes provisoires, à valider avec Léo.
 *
 * `waitlistUrl` : null tant que la page est une maquette. Le bouton
 * explique alors que la liste n'est pas ouverte, et rien n'est collecté.
 * Une fois Léo d'accord, mettre ici l'adresse https d'un formulaire
 * externe (Tally, Google Forms, Brevo...) : les boutons y mèneront.
 */
export const kit = {
  waitlistUrl: null as string | null,
  price: '€69',
  banner: 'Project mockup: nothing is for sale and no data is collected.',

  hero: {
    title: 'Your first song on drums. No drum kit needed.',
    text: 'A practice pad, a pair of sticks and a short video course. You learn one full groove on a table, quietly, then you play it along to music.',
  },

  box: [
    { title: 'Practice pad', text: 'A rubber pad that bounces like a real drum. It sits on a table or your knees, and it is quiet enough for a flat.' },
    { title: 'A pair of 5A sticks', text: 'The standard size most drummers start on. In green, like the ones in the sunset videos.' },
    { title: 'The “first song” course', text: 'Short videos in English, filmed from above so you see exactly what the hands do. Made to be watched with the pad in front of you.' },
  ],

  steps: [
    { title: 'Hold the sticks, find the bounce', text: 'Grip, posture, and letting the stick do half the work.' },
    { title: 'Count and keep time', text: 'Quarter notes, eighth notes, then the same thing with a click.' },
    { title: 'Build one groove', text: 'Right hand first, then the left, then your foot tapping the floor.' },
    { title: 'Play it with a song', text: 'You pick a song at the right speed and play the groove from start to finish.' },
  ],

  faq: [
    { q: 'I have never played anything. Is it for me?', a: 'Yes, that is who it is made for. If you already play in a band, you will find it too easy.' },
    { q: 'Can I really learn drums on a pad?', a: 'You can learn timing, grip, hand control and your first groove. A pad does not replace a full kit: moving around the drums and using the pedals comes later.' },
    { q: 'Will my neighbours hear it?', a: 'A pad is far quieter than a drum kit, but not silent. On a table, put a towel under it.' },
    { q: 'Which song will I learn?', a: 'The course teaches a groove that fits a lot of songs, with original music for the examples. You then choose the song you want to play.' },
    { q: 'When does it ship, and where?', a: 'Nothing is decided yet. The kit will only be made if enough people want it.' },
  ],
}
