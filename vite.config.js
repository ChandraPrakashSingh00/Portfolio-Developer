import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** Link previews (WhatsApp, LinkedIn, X) need absolute URLs, so flag a missing site URL at build time. */
function siteUrlCheck(mode) {
  return {
    name: 'site-url-check',
    apply: 'build',
    configResolved(config) {
      const { VITE_SITE_URL } = loadEnv(mode, config.root);
      if (!VITE_SITE_URL) {
        config.logger.warn(
          '\n⚠  VITE_SITE_URL is empty in .env — shared links will show no preview image. ' +
            'Set it to your live address (e.g. https://yourname.dev) before deploying.\n',
        );
      }
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), siteUrlCheck(mode)],
}));
