import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// En production, le site est servi sur https://juleslouis.github.io/leo-drums/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/leo-drums/' : '/',
  plugins: [react(), tailwindcss()],
  server: { host: true, port: 5173 },
}))
