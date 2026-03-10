import path from 'path';
import tailwindcss from '@tailwindcss/vite';

import vue from '@vitejs/plugin-vue';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: '/quizzo/',

  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      // devOptions: { enabled: true },
      workbox: { globPatterns: ['**/*'] },
      includeAssets: ['**/*'],
      manifest: {
        id: '/quizzo/',
        name: 'Quizzo',
        short_name: 'Quizzo',
        description: 'The ultimate quiz app for entertainment!',
        theme_color: '#e5383b',
        icons: [
          {
            src: 'icon.png',
            sizes: '192x192',
            type: 'image/png',
          },
        ],
      },
    }),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
