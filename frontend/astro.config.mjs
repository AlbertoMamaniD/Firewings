import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const rawSiteUrl = process.env.PUBLIC_SITE_URL?.trim();
const siteConfig = rawSiteUrl && /^https:\/\//.test(rawSiteUrl) ? { site: rawSiteUrl } : {};

export default defineConfig({
  ...siteConfig,
  output: 'static',
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
