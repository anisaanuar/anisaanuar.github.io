import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// This site is served from a folder of the main site: https://anisaanuar.github.io/portfolio2021/refresh/ (the workflow
// copies this build to dist/portfolio2021/refresh). Change the folder here and in .github/workflows/deploy.yml together.
const BASE = '/portfolio2021/refresh/';

// The pictures, projects, resume and the 2021 originals are the main site's own files (the public folder one level up),
// reached with paths that start at the site's root (/images/..., /portfolio2021/...). In production they are really
// there; this lets the dev server hand them out as well.
const MAIN_PUBLIC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');
const TYPES = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.JPG': 'image/jpeg', '.png': 'image/png', '.PNG': 'image/png',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.mp4': 'video/mp4', '.html': 'text/html',
  '.css': 'text/css', '.js': 'text/javascript', '.gif': 'image/gif',
};
const mainSitePublic = {
  name: 'main-site-public',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = decodeURIComponent((req.url || '').split('?')[0]);
      if (url.startsWith(BASE) || !/^\/(images|projects|assets|portfolio2021|resume\.pdf)/.test(url)) return next();
      const file = path.join(MAIN_PUBLIC, url);
      if (!file.startsWith(MAIN_PUBLIC) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return next();
      res.setHeader('Content-Type', TYPES[path.extname(file)] || 'application/octet-stream');
      fs.createReadStream(file).pipe(res);
    });
  },
};

export default defineConfig({
  base: BASE,
  plugins: [react(), mainSitePublic],
});
