// @ts-check
import { defineConfig } from 'astro/config';

// Adresse und Unterordner (z. B. /website_mama/) setzt GitHub Pages beim Veröffentlichen selbst.
export default defineConfig({
  trailingSlash: 'always',
});
