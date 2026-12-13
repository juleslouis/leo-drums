import { brand } from '../content/brand'
import { DemoNote } from '../components/ui'
import { usePageTitle } from '../lib/usePageTitle'

const SECTIONS = [
  {
    id: 'mentions',
    title: 'Mentions légales (démonstration)',
    body: [
      `Éditeur : ${brand.legal.publisher}.`,
      `Contact et signalement d’un problème (sécurité compris) : ${brand.legal.contact}`,
      `Hébergement : ${brand.legal.host}.`,
      'Ce site est un prototype destiné à illustrer un projet. Il ne constitue pas une offre commerciale.',
    ],
  },
  {
    id: 'cgv',
    title: 'Conditions de vente (démonstration)',
    body: [
      'Aucune vente n’est possible sur ce prototype : les paiements sont désactivés et aucun prestataire de paiement n’est connecté.',
      'Les prix affichés sont des hypothèses commerciales. Les conditions définitives (droit de rétractation pour les contenus numériques, remboursement, facturation, TVA) seront rédigées avant tout lancement.',
    ],
  },
  {
    id: 'confidentialite',
    title: 'Confidentialité',
    body: [
      'Ce prototype ne collecte aucune donnée personnelle : aucun formulaire n’est transmis, aucun traceur publicitaire ni outil de mesure d’audience n’est installé.',
      'La progression de l’espace élève et les commandes simulées sont stockées uniquement dans le stockage local de ton navigateur. Tu peux les effacer depuis l’espace élève (« Réinitialiser la démo ») ou en vidant les données du site.',
    ],
  },
  {
    id: 'contenus',
    title: 'Contenus et médias',
    body: [
      'Les cours présentés sont des concepts : ils n’ont pas encore été enregistrés.',
      'Les photos sont des captures des vidéos TikTok publiques de Léo (@leowis42). Les vidéos de la page d’accueil sont lues avec le lecteur officiel de TikTok : elles et leur musique restent hébergées par TikTok.',
      'Les lecteurs des leçons sont des démonstrations : les grooves sont des motifs originaux synthétisés dans le navigateur.',
    ],
  },
]

export default function Legal() {
  usePageTitle('Informations légales')
  return (
    <div className="container-x max-w-3xl pb-10 pt-14 md:pt-20">
      <p className="eyebrow">Informations</p>
      <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.2rem)] font-semibold tracking-[-0.03em]">Informations légales</h1>
      <DemoNote className="mt-8">Textes de démonstration, à faire valider avant toute mise en ligne commerciale.</DemoNote>
      <div className="mt-12 space-y-14">
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24">
            <h2 className="text-[22px] font-semibold tracking-tight">{s.title}</h2>
            <div className="mt-4 space-y-3 leading-relaxed text-soft">
              {s.body.map((b) => <p key={b}>{b}</p>)}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
