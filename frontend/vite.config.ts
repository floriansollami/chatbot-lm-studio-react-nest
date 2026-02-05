import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // When run under Turborepo, Vite's default screen clearing can make logs
  // look like they "disappear".
  clearScreen: false,
  server: {
    // Some environments block binding to IPv6 loopback (::1). Force IPv4 localhost.
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
});
