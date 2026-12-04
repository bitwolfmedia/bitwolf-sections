import { defineConfig } from 'astro/config';

// Internal gallery only: never deployed as a client site, so it loads fonts from Google at
// runtime for the font switcher instead of self-hosting them through the Fonts API.
export default defineConfig({
  server: { port: 4322 },
  devToolbar: { enabled: false },
});
