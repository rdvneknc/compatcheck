import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://compatcheck.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
