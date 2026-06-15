// vite.config.js — add this to your existing Vite frontend config
// so /api/* requests are proxied to the FastAPI backend in development.

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',   // FastAPI backend
        changeOrigin: true,
        // Remove if your FastAPI routes already include /api:
        // rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
