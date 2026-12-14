// GitHub Pages only has one 404 page, for the whole site, so a visit straight to a page of this site (such as
// /portfolio2021-refresh/about) would not reach it. After the build, give each page its own folder with a copy of the app's
// index.html in it, and the app's router takes over from there.
import fs from 'node:fs';
import path from 'node:path';

const ROUTES = ['about', 'experience', 'projects', 'leadership', 'contact', 'history'];
const dist = path.resolve('dist');
const index = fs.readFileSync(path.join(dist, 'index.html'));

for (const route of ROUTES) {
  fs.mkdirSync(path.join(dist, route), { recursive: true });
  fs.writeFileSync(path.join(dist, route, 'index.html'), index);
}
console.log(`Made a folder for each of ${ROUTES.length} pages.`);
