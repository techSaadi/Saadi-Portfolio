import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Allow requests from Netlify's development server
    allowedHosts: [
      'devserver-main--saadaliportfolio.netlify.app',
      'saadaliportfolio.netlify.app' // Also add your main domain if needed
    ]
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Add these additional build settings for better Netlify compatibility
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          icons: ['react-icons']
        }
      }
    }
  },
  // Add base URL configuration for Netlify
  base: '/'
})