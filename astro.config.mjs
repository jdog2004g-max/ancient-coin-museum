import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || 'https://ancient-coins.museum',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
