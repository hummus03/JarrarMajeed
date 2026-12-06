import { defineConfig } from 'astro/config';

// `site` is read from src/site.config.ts so the domain is set in one place.
import { site } from './src/site.config.ts';

export default defineConfig({
  site: site.url,
  // If you host under a sub-path (e.g. https://user.github.io/portfolio/), set base: '/portfolio'.
  base: '/JarrarMajeed',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
