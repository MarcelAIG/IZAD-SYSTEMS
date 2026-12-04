import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {handleContactPayload} from './functions/api/contact';

function localContactApiPlugin(): Plugin {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }
        const chunks: Buffer[] = [];
        req.on('data', (chunk: Buffer) => chunks.push(chunk));
        req.on('end', async () => {
          try {
            const rawText = Buffer.concat(chunks).toString('utf8');
            const parsed = rawText ? JSON.parse(rawText) : null;
            const result = await handleContactPayload(parsed, {
              GHL_WEBHOOK_URL: process.env.GHL_WEBHOOK_URL,
              GHL_API_KEY: process.env.GHL_API_KEY,
              GHL_LOCATION_ID: process.env.GHL_LOCATION_ID,
              GHL_FIELD_SMS_MARKETING: process.env.GHL_FIELD_SMS_MARKETING,
              GHL_FIELD_SMS_NON_MARKETING: process.env.GHL_FIELD_SMS_NON_MARKETING,
              GHL_FIELD_CONSENT_TIMESTAMP: process.env.GHL_FIELD_CONSENT_TIMESTAMP,
              GHL_FIELD_CONSENT_SOURCE: process.env.GHL_FIELD_CONSENT_SOURCE,
              GHL_FIELD_CONSENT_TEXT_VERSION: process.env.GHL_FIELD_CONSENT_TEXT_VERSION,
            });
            res.statusCode = result.status;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result.body));
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                ok: false,
                configured: false,
                error: 'Malformed JSON body.',
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), localContactApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
