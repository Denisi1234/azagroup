import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const distDir = resolve(root, 'dist');

mkdirSync(distDir, { recursive: true });

const staticEntries = [
  'assert',
  'assets',
  'client_logo',
  'send-enquiry.php',
  'robots.txt',
  'sitemap.xml',
  'site.webmanifest',
  'favicon.ico',
  'favicon-192.png',
  'apple-touch-icon.png',
  'google469631ee36b158f7.html',
  'track_mauzo-logo.png'
];

for (const entry of staticEntries) {
  const src = resolve(root, entry);
  const dest = resolve(distDir, entry);
  if (existsSync(src)) {
    cpSync(src, dest, { recursive: true, force: true });
  }
}

console.log('Static assets copied to dist/.');
