import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    hmr: true, // Enable Hot Module Replacement
    watch: {
      usePolling: false, // Disabling polling saves CPU
    }
  },
  build: {
    target: 'esnext', // Optimize for modern browsers
    minify: 'esbuild', // Faster minification
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Split vendor code into a separate chunk for better caching
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        }
      }
    }
  },
  optimizeDeps: {
    // Pre-bundle common dependencies for faster dev server startup
    include: ['react', 'react-dom']
  }
})
