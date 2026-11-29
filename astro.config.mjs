// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://sketo44.github.io/muhailib-industrial-redesign/
export default defineConfig({
  site: 'https://sketo44.github.io',
  base: '/muhailib-industrial-redesign',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
  vite: { build: { assetsInlineLimit: 2048 } },
});
