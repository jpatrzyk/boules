import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import svgr from 'vite-plugin-svgr';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'REACT_APP_');

  return {
    base: './',
    envPrefix: 'REACT_APP_',
    resolve: { tsconfigPaths: true },
    plugins: [
      react(),
      svgr(),
      VitePWA({
        filename: 'service-worker.js',
        injectRegister: false,
        includeAssets: ['app-icon-*.png'],
        manifestFilename: 'manifest.json',
        manifest: {
          name: env.REACT_APP_NAME,
          short_name: env.REACT_APP_NAME,
          description: env.REACT_APP_DESCRIPTION,
          lang: env.REACT_APP_DEFAULT_LOCALE,
          start_url: '.',
          display: 'standalone',
          theme_color: '#0788de',
          background_color: '#ffffff',
          icons: [
            { src: 'app-icon-192.png', type: 'image/png', sizes: '192x192' },
            { src: 'app-icon-512.png', type: 'image/png', sizes: '512x512' },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,png,json}'],
          cleanupOutdatedCaches: true,
        },
      }),
    ],
    server: { port: 3000 },
    build: { outDir: 'build' },
  };
});
