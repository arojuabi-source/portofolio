import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// PREVIEW_HOSTS (comma separated) is only used by the cloud preview;
// local development needs nothing.
const previewHosts = (process.env.PREVIEW_HOSTS ?? '')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean);

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
    allowedHosts: previewHosts.length > 0 ? previewHosts : undefined,
  },
});
