// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import legacy from '@vitejs/plugin-legacy';

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    legacy({
      // Injects only polyfills missing in your target browsers (bundled locally, zero CDN)
      modernTargets: ['chrome >= 72', 'firefox >= 66', 'edge >= 80', 'safari >= 14.1'],
      modernPolyfills: true,
      renderLegacyChunks: false, // All target browsers support native ESM (<script type="module">)
    }),
  ],
  build: {
    // Minify every build while preserving function and class names for debugging.
    minify: true,
    esbuild: {
      keepNames: true,
    },
    // Down-levels ES2020+ syntax (?. / ?? / top-level await) to ES2019-safe syntax
    target: ['es2019', 'chrome72', 'firefox66', 'edge80', 'safari14.1'],
    cssTarget: ['chrome72', 'firefox66', 'edge80', 'safari14.1'],
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
}));
