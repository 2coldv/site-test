import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// SITE_BASE is the path the site is served from: "/site-test/" for the test copy,
// "/" for a site at the root of its own domain.
export default defineConfig({
  base: process.env.SITE_BASE ?? '/site-test/',
  plugins: [react()],
});
