import { defineConfig, sharpImageService } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import UnoCSS from 'unocss/astro';

export default defineConfig({
  site: process.env.SITE_URL || 'https://crystaldavid.github.io',
  output: 'static',
  image: { service: sharpImageService({ avif: { quality: 76, effort: 6 }, webp: { quality: 95 } }) },
  devToolbar: { enabled: false },
  integrations: [UnoCSS({ configFile: 'configs/uno.config.ts', injectReset: true }), sitemap()],
  build: { inlineStylesheets: 'always' },
});
