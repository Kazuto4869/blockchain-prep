import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: './',
  plugins: [react()],
  // The MCQ bank intentionally ships as one lazy JSON chunk, about 238 kB gzip.
  build: { chunkSizeWarningLimit: 3000 },
  test: { environment: 'jsdom', pool: 'threads' },
})
