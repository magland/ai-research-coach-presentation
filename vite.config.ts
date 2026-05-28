import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Served from https://magland.github.io/ai-research-coach-presentation/
  base: '/ai-research-coach-presentation/',
  plugins: [react()],
})
