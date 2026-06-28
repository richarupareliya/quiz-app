import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Keep Vite's dependency cache outside node_modules/.vite because that folder
// can stay locked on Windows after a failed dev-server run.
export default defineConfig({
  cacheDir: '.vite-cache',
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/dist*/**'],
    },
  },
})
