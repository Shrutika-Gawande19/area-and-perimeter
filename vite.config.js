import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    fs: {
      allow: [
        '.',
        'C:/Users/hp/.gemini/antigravity-ide/brain/85716da3-a847-48b2-be07-8533bfb2e24e'
      ]
    }
  },
  build: {
    outDir: 'dist'
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test-setup.js'
  }
})
