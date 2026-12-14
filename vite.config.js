import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' permite publicar el sitio en una subcarpeta (GitHub Pages)
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    // Apollo y GraphQL hacen que el archivo final pase los 500 kB
    chunkSizeWarningLimit: 800,
  },
});
