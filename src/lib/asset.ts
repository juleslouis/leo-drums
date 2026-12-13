/**
 * Préfixe un chemin de média (ex. '/media/hero.mp4') avec le chemin de
 * base du site, pour qu'il fonctionne aussi sur GitHub Pages (/leo-drums/).
 */
export const asset = (path: string) =>
  /^(https?:)?\/\//.test(path) || !path.startsWith('/') ? path : `${import.meta.env.BASE_URL}${path.slice(1)}`
