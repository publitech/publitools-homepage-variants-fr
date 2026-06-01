import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://publitools.ai',
  output: 'static',
  base: process.env.ASTRO_BASE || '/',
});
