# Sécurité

LEO DRUMS est un **prototype statique** hébergé sur GitHub Pages :

- aucun serveur, aucune base de données, aucun compte utilisateur ;
- aucun paiement : le parcours d'achat est une simulation, les champs sont désactivés ;
- aucune donnée personnelle collectée ni envoyée ; la progression de démo reste dans le `localStorage` du navigateur, et elle est validée à la relecture ;
- aucune clé d'API ni secret dans le code ou l'historique git ;
- politique de sécurité du contenu (CSP) stricte : scripts du site uniquement, seul TikTok autorisé en iframe (lecteur officiel, chargé seulement au clic).

Limites connues, propres à GitHub Pages (pas d'en-têtes HTTP personnalisés) : pas de `frame-ancestors`
ni de `X-Frame-Options`, HSTS géré par GitHub. Le site ne contient aucune action sensible, donc le
risque de clickjacking est sans impact.

## Signaler un problème

Merci d'utiliser [le signalement privé de vulnérabilité](https://github.com/juleslouis/leo-drums/security/advisories/new)
plutôt qu'une issue publique.
