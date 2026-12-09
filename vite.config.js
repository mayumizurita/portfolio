import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
  build: {
    rollupOptions: {
      input: { main: resolve(__dirname, 'index.html'), onePage: resolve(__dirname, 'one-page.html') },
    },
  },
});
