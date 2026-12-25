#!/bin/sh
# Publie le site sur GitHub Pages (branche gh-pages).
# Usage : npm run deploy
set -e
cd "$(dirname "$0")/.."
npm run build
cp dist/index.html dist/404.html   # routes de l'application monopage
cp dist/index.html dist/kit.html   # /kit répond 200 : lien partageable
cp dist/index.html dist/first-beat.html   # idem pour /first-beat
touch dist/.nojekyll
NAME=$(git config user.name)
EMAIL=$(git config user.email)
REMOTE=$(git remote get-url origin)
SHA=$(git rev-parse --short HEAD)
cd dist
rm -rf .git
git init -q -b gh-pages
git -c user.name="$NAME" -c user.email="$EMAIL" add -A
git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy $SHA"
git push -q -f "$REMOTE" gh-pages
rm -rf .git
echo "Publié : https://juleslouis.github.io/leo-drums/"
