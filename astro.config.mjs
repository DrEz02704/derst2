import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Endereço real do site publicado (usado no sitemap e no RSS).
// Se o endereço mudar (renomear o projeto ou ligar domínio próprio),
// troque aqui e em public/robots.txt.
export default defineConfig({
  site: 'https://shy-night-b839.enzoferreira2704.workers.dev',
  integrations: [sitemap()],
});
