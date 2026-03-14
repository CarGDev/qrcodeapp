import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
      '@src': '/src',
      '@components': '/src/components',
      '@templates': '/src/components/templates',
      '@atoms': '/src/components/atoms',
      '@molecules': '/src/components/molecules',
      '@constants': ['src/constants'],
      '@organisms': '/src/components/organisms',
      '@styles': '/src/styles',
      '@api': '/src/api',
      '@store': '/src/store',
      '@appTypes': '/src/types',
    },
  },
});
