import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/config/site.js';

export default defineConfig({
  site: siteConfig.siteUrl,
  output: 'static',
  adapter: cloudflare({
    imageService: 'passthrough',
    accountId: '38cf1729861f3ce560421d694211f059',
    assets: { runWorkerFirst: false },
  }),
  integrations: [sitemap()],
  compressHTML: true,
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
});
