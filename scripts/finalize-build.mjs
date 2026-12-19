import { cpSync, existsSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const tmpDir = resolve(root, '.build-tmp');

// Clean previous root bundles & legacy dist directory so only current build output exists
for (const stale of ['bundle', 'dist']) {
  const target = resolve(root, stale);
  if (existsSync(target)) {
    rmSync(target, { recursive: true, force: true });
  }
}

// Move compiled HTML entries to repository root so public_html works even on direct upload/clone
for (const page of ['index.html', 'services.html', 'contact.html']) {
  const srcHtml = resolve(tmpDir, 'pages', page);
  const destHtml = resolve(root, page);
  if (existsSync(srcHtml)) {
    cpSync(srcHtml, destHtml, { force: true });
  }
}

// Move compiled bundle/* assets to root/bundle/
const tmpBundle = resolve(tmpDir, 'bundle');
if (existsSync(tmpBundle)) {
  cpSync(tmpBundle, resolve(root, 'bundle'), { recursive: true, force: true });
}

// Clean temporary build folder
rmSync(tmpDir, { recursive: true, force: true });

console.log('Published compiled HTML and bundle/ to repository root.');
