import { defineConfig } from 'vite'

export default defineConfig({
  server: { port: 5173, open: false },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    cssMinify: true,
    rollupOptions: {
      output: {
        // Keep the vendor motion libraries out of the entry chunk so the
        // first paint never waits on GSAP.
        manualChunks: { motion: ['gsap', 'lenis'] }
      }
    }
  }
})
