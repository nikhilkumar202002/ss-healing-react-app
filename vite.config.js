import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig(({ command, mode }) => {
  // The enquiry form needs VITE_API_BASE_URL (see .env.example). Warn instead of failing so
  // unrelated deploys still build; the form then shows a "temporarily unavailable" message.
  if (command === 'build') {
    const apiUrl = loadEnv(mode, process.cwd(), 'VITE_').VITE_API_BASE_URL || '';
    if (!apiUrl) {
      console.warn('\n[enquiry] VITE_API_BASE_URL is not set: the enquiry form will be unavailable in this build.\n');
    } else if (mode === 'production' && !apiUrl.startsWith('https://')) {
      console.warn(`\n[enquiry] VITE_API_BASE_URL should use HTTPS in production (got ${apiUrl}).\n`);
    }
  }

  const devEnv = loadEnv(mode, process.cwd(), 'VITE_');

  return {
    plugins: [react()],
    server: {
      // Dev only: forward /api/* to the local Laravel API (see .env.development).
      proxy: devEnv.VITE_API_PROXY_TARGET
        ? { '/api': { target: devEnv.VITE_API_PROXY_TARGET, changeOrigin: true } }
        : undefined,
    },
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
  };
});
