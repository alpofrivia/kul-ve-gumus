import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'www');

const INCLUDE_FILES = ['index.html'];
const INCLUDE_DIRS = ['css', 'js', 'assets'];

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function dirSizeBytes(dir) {
  let total = 0;
  let files = 0;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = dirSizeBytes(full);
      total += sub.total;
      files += sub.files;
    } else if (entry.isFile()) {
      total += fs.statSync(full).size;
      files += 1;
    }
  }
  return { total, files };
}

if (fs.existsSync(outDir)) {
  fs.rmSync(outDir, { recursive: true, force: true });
}
fs.mkdirSync(outDir, { recursive: true });

for (const file of INCLUDE_FILES) {
  const src = path.join(rootDir, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required file: ${file}`);
  }
  fs.copyFileSync(src, path.join(outDir, file));
}

for (const dir of INCLUDE_DIRS) {
  const src = path.join(rootDir, dir);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required directory: ${dir}`);
  }
  copyDirRecursive(src, path.join(outDir, dir));
}

if (!fs.existsSync(path.join(outDir, 'index.html'))) {
  throw new Error('Build failed: www/index.html missing');
}

const stats = dirSizeBytes(outDir);
const mb = (stats.total / (1024 * 1024)).toFixed(2);
console.log(`Prepared www/: ${stats.files} files, ${mb} MB`);
