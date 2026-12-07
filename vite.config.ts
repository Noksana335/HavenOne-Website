import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

/**
 * Pages of the site. Each gets its own folder with a copy of index.html at
 * build time, so links like /about load directly on GitHub Pages (or any
 * plain static host) instead of returning a 404. Add new routes here too.
 */
const ROUTES = ['about', 'products', 'contact', 'faq', 'returns', 'privacy', 'terms'];

function staticRoutes(): Plugin {
  let outDir = 'dist';
  return {
    name: 'haven-one-static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      for (const route of ROUTES) {
        fs.mkdirSync(path.join(outDir, route), { recursive: true });
        fs.writeFileSync(path.join(outDir, route, 'index.html'), html);
      }
      // Unknown URLs: GitHub Pages serves 404.html, which loads the app's "Not found" page.
      fs.writeFileSync(path.join(outDir, '404.html'), html);
      // Tell GitHub Pages not to run Jekyll over the build output.
      fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
    },
  };
}

// BASE_PATH is the folder the site lives under.
//   "/"                    -> custom domain or a <username>.github.io repo
//   "/HavenOne-Website/"   -> https://<username>.github.io/HavenOne-Website/
// The GitHub Actions workflow sets this automatically; locally it defaults to "/".
const rawBase = process.env.BASE_PATH || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), staticRoutes()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    port: Number(process.env.PORT) || 5173,
  },
});
