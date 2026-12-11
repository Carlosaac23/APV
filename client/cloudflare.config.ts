import { defineConfig } from 'cf/config';

/**
 * Secret-like files were detected but not read or migrated: .env. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
  worker: {
    name: 'apv-frontend',
    compatibilityDate: '2026-05-02',
    compatibilityFlags: ['nodejs_compat'],
    observability: {
      enabled: true,
    },
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
});
