# LEO DRUMS — prototype de démonstration

**Site en ligne : https://juleslouis.github.io/leo-drums/**

Prototype complet d'un business de cours de batterie en ligne autour de Léo (@leowis42) :
homepage, boutique, trois pages de vente, parcours d'achat simulé, espace élève navigable
et calculateur de chiffre d'affaires (`/business-demo`).

> **Mode démonstration.** Aucun paiement réel, aucun prestataire de paiement, aucune donnée
> personnelle collectée. Les cours sont des concepts : rien n'a encore été tourné.
> Les commandes simulées et la progression sont stockées uniquement dans le navigateur (localStorage).

---

## 1. Lancer le site

Prérequis : Node.js 20 ou plus récent.

Récupérer le projet :

```bash
git clone https://github.com/juleslouis/leo-drums.git
cd leo-drums
```

Sur ce Mac, Node a été installé sans droits admin dans `~/.local/node`. Pour l'utiliser dans un terminal :

```bash
export PATH="$HOME/.local/node/bin:$PATH"
```

Puis, dans le dossier du projet :

```bash
npm install
npm run dev
```

Le site s'ouvre sur <http://localhost:5173>. Pour le voir depuis un téléphone sur le même Wi-Fi,
utilise l'adresse « Network » affichée par Vite (ex. `http://192.168.x.x:5173`).

Version de production (fichiers statiques dans `dist/`, à héberger sur Netlify, Vercel, etc.) :

```bash
npm run build
npm run preview
```

Publier sur GitHub Pages (branche `gh-pages`) :

```bash
npm run deploy
```

Le site est servi sous `/leo-drums/` : c'est réglé dans `vite.config.ts` (`base`). Les chemins de médias
commençant par `/` (ex. `/media/hero.mp4`) sont préfixés automatiquement.

---

## 2. Parcours de démonstration conseillé (présentation à Léo)

1. **Accueil** `/` — univers, cours, philosophie, méthode, aperçus, FAQ.
2. **Boutique** `/courses` — les trois cours et le comparatif.
3. **Page de vente** `/courses/play-like-leo` — programme détaillé, aperçus de leçons, FAQ, achat.
4. **Commande** — « Acheter » → cocher la case de démo → « Simuler la commande » → confirmation.
5. **Espace élève** `/learn` — dernière leçon, progression, cours, fiches PDF, lecteur de leçon.
6. **Business demo** `/business-demo` — lien discret « Business demo » en bas du footer.
7. **Coffret débutant** `/kit` — page de test en anglais. Textes et lien de la liste d'attente (`waitlistUrl`, fermée par défaut) dans `src/content/kit.ts`.
8. **Mini-cours à 12 €** `/first-beat` — page en anglais avec un premier rythme jouable. Textes et lien de prévente (`preorderUrl`, fermé par défaut) dans `src/content/firstBeat.ts`.

Pour repartir de zéro : bouton « Réinitialiser la démo » en bas de l'espace élève.

---

## 3. Modifier les contenus

Tout le contenu est séparé du code, dans `src/content/` :

| Fichier | Contenu |
| --- | --- |
| `brand.ts` | Nom de marque, logo, réseaux sociaux, chiffres d'audience, bandeau démo, mentions |
| `products.ts` | Les 3 cours : prix, textes, public, bénéfices, modules, leçons, FAQ, médias |
| `home.ts` | Textes et médias de la page d'accueil, FAQ générale |
| `business.ts` | Scénarios du calculateur, partage 50/50, rôles, prochaines étapes |
| `tiktok.ts` | Vraies vidéos TikTok de Léo (lecteur officiel) : identifiants, titres, vues, images |
| `grooves.ts` | Patterns rythmiques des lecteurs de leçons (démo) |

### Changer le nom ou le logo

Dans `src/content/brand.ts` : modifie `name` (« LEO DRUMS »). Pour un logo image, place le
fichier dans `public/media/` et renseigne `logoSrc: '/media/logo.svg'`. Le favicon est
`public/favicon.svg`.

### Changer un prix ou un texte

Dans `src/content/products.ts`, modifie `price` (ex. `19.9`) ou les textes du cours.
Le nombre de leçons et la durée totale affichés sont calculés automatiquement à partir des leçons.

### Photos et vidéos de Léo

Les photos de `public/media/leo/` sont des captures de ses vidéos TikTok publiques. Les vidéos de
l'accueil sont lues avec le lecteur officiel TikTok (`src/content/tiktok.ts` : il suffit de changer
l'identifiant d'une vidéo). Les chiffres d'audience vérifiés sont dans `brand.ts` (`audience`).

### Remplacer d'autres visuels

Place les fichiers dans `public/media/`, puis renseigne le chemin :

- **Vidéo POV du hero** : `home.hero.video = '/media/hero.mp4'` (format vertical 9:16, sans son
  ou avec une piste originale).
- **Portrait** (section philosophie) : `home.philosophy.portrait = '/media/portrait.jpg'`.
- **Aperçus vidéo de la homepage** : `home.clips.items[].video`.
- **Couverture d'un cours** : `media.cover` dans `products.ts`.
- **Bande-annonce d'un cours** : `media.trailer`.
- **Vidéo d'une leçon** : propriété `video` de la leçon.

Tant qu'un champ vaut `null`, une illustration originale (batterie vue de dessus + grille
rythmique synthétisée dans le navigateur) est affichée et clairement signalée « Aperçu fictif ».

> N'utilise pas de musique commerciale dans les vidéos du site sans les droits nécessaires.

### Couleurs et typographies

Dans `src/index.css`, bloc `@theme` : noir `--color-ink`, blanc cassé `--color-paper`,
accent laiton `--color-brass`. Polices auto-hébergées : Inter Tight et JetBrains Mono.

---

## 4. Calculateur (`/business-demo`)

```
visiteurs  = vues mensuelles × taux de clic
acheteurs  = visiteurs × taux de conversion   (arrondi à l'unité)
CA mensuel = acheteurs × panier moyen
CA annuel  = CA mensuel × 12
Part Léo / partenaire = 50 % / 50 % du CA brut
```

| Scénario | Vues | Clic | Conv. | Panier | Acheteurs | CA mensuel | CA annuel |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Prudent | 600 000 | 0,3 % | 1 % | 29,90 € | 18 | 538,20 € | 6 458,40 € |
| Intermédiaire | 1 200 000 | 0,5 % | 2 % | 34,90 € | 120 | 4 188,00 € | 50 256,00 € |
| Ambitieux | 2 000 000 | 0,8 % | 3 % | 39,90 € | 480 | 19 152,00 € | 229 824,00 € |

Montants bruts, avant frais, remboursements, impôts, TVA éventuelle et autres charges.
Hypothèses illustratives : ni prévision, ni garantie de revenus.
Les scénarios et les bornes des curseurs se modifient dans `src/content/business.ts`.

---

## 5. Architecture technique

- React 19 + TypeScript + Vite + Tailwind CSS v4, React Router.
- Aucun backend, aucune clé API, aucun service tiers, aucun traceur.
- `src/components/` : composants réutilisables (lecteur de démo, batterie SVG, cartes, modale…).
- `src/pages/` : une page par route.
- `src/lib/store.ts` : état de démo (cours possédés, progression) dans le localStorage.
- `src/lib/drums.ts` : mini synthétiseur de batterie Web Audio (le son ne se déclenche qu'en
  cliquant sur « Son » dans un lecteur).
- `src/lib/revenue.ts` : formules du calculateur.

### Avant un vrai lancement

- Brancher un prestataire de paiement (Stripe, Lemon Squeezy, Gumroad…) à la place de `Checkout.tsx`.
- Brancher une plateforme de cours ou une authentification pour l'espace élève.
- Rédiger les vraies mentions légales, CGV (rétractation pour contenus numériques) et politique
  de confidentialité, et vérifier le régime de TVA.
- Retirer le bandeau démo : `brand.demo.enabled = false`.
