import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';
import { htmlPartials } from './html-partials.js';
import { contentSecurityPolicy } from './csp-plugin.js';

const apiOrigin = process.env.VITE_API_ORIGIN ?? 'http://localhost:3000';

export default defineConfig({
  base: '/Web-program/',
  plugins: [
    htmlPartials(resolve(import.meta.dirname, 'partials')),
    contentSecurityPolicy(apiOrigin),
  ],
  build: {
    rolldownOptions: {
      input: {
        main: 'index.html',
        details: 'details.html',
        admin: 'admin.html',
        notFound: '404.html',
      },
    },
  },
  test: {
    environment: 'jsdom',
    coverage: {
      provider: 'v8',
      include: ['src/storage.ts', 'src/theme.ts', 'src/catalog-logic.ts', 'src/safe-url.ts'],
    },
  },
});
