import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Contact form → local mail API (npm run server / concurrently)
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      // Same-origin STLU calls during local development
      '/stlu': {
        target: 'https://stlu-001.sanketptt.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/stlu/, ''),
      },
    },
  },
});
