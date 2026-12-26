import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { seoAssets } from './scripts/seo-assets.mjs'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), seoAssets()],
  base: '/data-portfolio/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (
            id.includes('/node_modules/react/') ||
            id.includes('/node_modules/react-dom/') ||
            id.includes('/node_modules/scheduler/')
          ) {
            return 'react-vendor'
          }
          if (
            id.includes('/node_modules/framer-motion/') ||
            id.includes('/node_modules/motion-dom/') ||
            id.includes('/node_modules/motion-utils/')
          ) {
            return 'motion-vendor'
          }
          return undefined
        }
      }
    }
  }
})
