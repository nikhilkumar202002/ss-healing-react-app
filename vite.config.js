import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // The site's own images live in public/assets, so keep Vite's bundles in a separate folder.
    assetsDir: 'static',
    chunkSizeWarningLimit: 1500,
  },
});
