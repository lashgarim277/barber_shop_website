import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The preview proxy serves the dev server from a rotating sandbox host, so the
// allowlist is extended from the environment instead of being hardcoded.
const sandboxHostDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN;

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: [
      'localhost',
      ...(sandboxHostDomain ? [`.${sandboxHostDomain}`] : []),
    ],
  },
});
