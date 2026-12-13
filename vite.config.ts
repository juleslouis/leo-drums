import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * En-têtes de sécurité pour la version publiée. GitHub Pages ne permet pas
 * d'envoyer des en-têtes HTTP : on les pose en balises <meta> au build
 * (pas en dev, où Vite injecte du script en ligne pour le rechargement).
 * Seul TikTok est autorisé en iframe ; aucun script tiers, aucun appel réseau externe.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self'",
  'frame-src https://www.tiktok.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ')

const securityMeta: Plugin = {
  name: 'security-meta',
  apply: 'build',
  transformIndexHtml: (html) =>
    html.replace(
      '<meta charset="UTF-8" />',
      `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />\n    <meta name="referrer" content="strict-origin-when-cross-origin" />`,
    ),
}

// En production, le site est servi sur https://juleslouis.github.io/leo-drums/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/leo-drums/' : '/',
  plugins: [react(), tailwindcss(), securityMeta],
  server: { host: true, port: 5173 },
}))
