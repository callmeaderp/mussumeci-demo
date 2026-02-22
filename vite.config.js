import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/mussumeci-demo/',
  plugins: [tailwindcss()],
  build: {
    outDir: 'dist',
  },
});
