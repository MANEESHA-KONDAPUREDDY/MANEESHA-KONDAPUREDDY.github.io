// Copies the production build (dist/) to the repo root, which GitHub Pages serves.
// Run after `npm run build`. Removes the files of the old hand-written site.
import { cpSync, existsSync, rmSync, writeFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const here = resolve(import.meta.dirname, '..');
const dist = join(here, 'dist');
const root = resolve(here, '..');

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html missing: run `npm run build` first.');
  process.exit(1);
}

// Old site files and the previous build output.
for (const old of ['styles.css', 'script.js', 'assets', 'static']) {
  const p = join(root, old);
  if (existsSync(p)) {
    rmSync(p, { recursive: true, force: true });
    console.log('removed', old);
  }
}

for (const name of readdirSync(dist)) {
  cpSync(join(dist, name), join(root, name), { recursive: true, force: true });
  console.log('copied', name);
}

// Serve files as-is (no Jekyll processing).
writeFileSync(join(root, '.nojekyll'), '');
console.log('done: commit the repo root to publish.');
