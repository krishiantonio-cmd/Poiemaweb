import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://poiema.example.com',
  build: {
    inlineStylesheets: 'auto'
  }
});
