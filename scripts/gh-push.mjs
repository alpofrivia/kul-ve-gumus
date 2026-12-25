import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const OWNER = process.env.GH_OWNER || 'alpofrivia';
const REPO = process.env.GH_REPO || 'kul-ve-gumus';
const BRANCH = process.env.GH_BRANCH || 'main';
const COMMIT_MSG = process.argv.slice(2).join(' ') || 'Update Kül ve Gümüş Android port & cross-save';

const GH_CMD = process.env.GH_BIN || path.join(
  os.homedir(),
  '.gemini', 'config', 'plugins', 'github', 'skills', 'github', 'scripts',
  process.platform === 'win32' ? 'gh.cmd' : 'gh'
);

const EXCLUDED_DIRS = new Set([
  'node_modules',
  'www',
  '.git',
  'ham-gorsel',
  'ham-muzik',
  'ham-ses',
  'story-workspace',
  'tools',
]);

const EXCLUDED_PREFIXES = [
  'android/app/build/',
  'android/build/',
  'android/.gradle/',
];

const EXCLUDED_EXACT = new Set([
  'android/local.properties',
  '.DS_Store',
  'Thumbs.db',
]);

const EXCLUDED_EXTS = new Set(['.keystore', '.jks', '.apk', '.log']);

function shouldInclude(relPosix) {
  if (EXCLUDED_EXACT.has(relPosix)) return false;
  for (const prefix of EXCLUDED_PREFIXES) {
    if (relPosix.startsWith(prefix)) return false;
  }
  const base = path.posix.basename(relPosix);
  if (EXCLUDED_EXACT.has(base)) return false;
  const ext = path.posix.extname(relPosix).toLowerCase();
  if (EXCLUDED_EXTS.has(ext)) return false;
  return true;
}

function walkFiles(dir, relPrefix = '') {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory() && EXCLUDED_DIRS.has(entry.name) && relPrefix === '') continue;
    if (entry.isDirectory() && entry.name === '.gradle') continue;
    const full = path.join(dir, entry.name);
    const rel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (EXCLUDED_PREFIXES.some((p) => (rel + '/').startsWith(p))) continue;
      results.push(...walkFiles(full, rel));
    } else if (entry.isFile()) {
      if (shouldInclude(rel)) {
        results.push({ full, rel });
      }
    }
  }
  return results;
}

function gitBlobSha(buf) {
  const header = Buffer.from(`blob ${buf.length}\0`, 'utf8');
  return crypto.createHash('sha1').update(header).update(buf).digest('hex');
}

function ghApi(endpoint, { method = 'GET', bodyObj = null } = {}) {
  const args = ['api', endpoint];
  let tmpFile = null;
  if (method !== 'GET') {
    args.push('-X', method);
  }
  if (bodyObj !== null) {
    tmpFile = path.join(os.tmpdir(), `gh_api_${process.pid}_${Date.now()}_${Math.random().toString(16).slice(2)}.json`);
    fs.writeFileSync(tmpFile, JSON.stringify(bodyObj), 'utf8');
    args.push('--input', tmpFile);
  }
  try {
    const out = execFileSync(GH_CMD, args, {
      encoding: 'utf8',
      maxBuffer: 25 * 1024 * 1024,
      shell: process.platform === 'win32',
    });
    return out.trim() ? JSON.parse(out) : null;
  } finally {
    if (tmpFile && fs.existsSync(tmpFile)) {
      fs.unlinkSync(tmpFile);
    }
  }
}

function main() {
  console.log(`Scanning workspace files for ${OWNER}/${REPO}@${BRANCH}...`);
  const files = walkFiles(rootDir);
  console.log(`Found ${files.length} files to sync.`);

  const ref = ghApi(`repos/${OWNER}/${REPO}/git/ref/heads/${BRANCH}`);
  const parentCommitSha = ref.object.sha;
  const parentCommit = ghApi(`repos/${OWNER}/${REPO}/git/commits/${parentCommitSha}`);
  const baseTreeSha = parentCommit.tree.sha;
  const remoteTree = ghApi(`repos/${OWNER}/${REPO}/git/trees/${baseTreeSha}?recursive=1`);

  const remoteMap = new Map();
  if (remoteTree && Array.isArray(remoteTree.tree)) {
    for (const item of remoteTree.tree) {
      if (item.type === 'blob') {
        remoteMap.set(item.path, { sha: item.sha, mode: item.mode });
      }
    }
  }

  const treeEntries = [];
  let uploaded = 0;
  let skipped = 0;

  for (const file of files) {
    const buf = fs.readFileSync(file.full);
    const localSha = gitBlobSha(buf);
    const mode = file.rel === 'android/gradlew' ? '100755' : '100644';
    const existing = remoteMap.get(file.rel);

    if (existing && existing.sha === localSha && existing.mode === mode) {
      skipped++;
      treeEntries.push({
        path: file.rel,
        mode,
        type: 'blob',
        sha: existing.sha,
      });
      continue;
    }

    const blobRes = ghApi(`repos/${OWNER}/${REPO}/git/blobs`, {
      method: 'POST',
      bodyObj: {
        content: buf.toString('base64'),
        encoding: 'base64',
      },
    });
    uploaded++;
    if (uploaded % 10 === 0 || buf.length > 500000) {
      console.log(`  [${uploaded}] uploaded ${file.rel} (${(buf.length / 1024).toFixed(1)} KB)`);
    }
    treeEntries.push({
      path: file.rel,
      mode,
      type: 'blob',
      sha: blobRes.sha,
    });
  }

  console.log(`Blobs summary: ${uploaded} uploaded, ${skipped} unchanged.`);

  if (uploaded === 0) {
    console.log('No changes detected — skipping commit.');
    return;
  }

  const newTree = ghApi(`repos/${OWNER}/${REPO}/git/trees`, {
    method: 'POST',
    bodyObj: { tree: treeEntries },
  });

  const newCommit = ghApi(`repos/${OWNER}/${REPO}/git/commits`, {
    method: 'POST',
    bodyObj: {
      message: COMMIT_MSG,
      tree: newTree.sha,
      parents: [parentCommitSha],
    },
  });

  ghApi(`repos/${OWNER}/${REPO}/git/refs/heads/${BRANCH}`, {
    method: 'PATCH',
    bodyObj: {
      sha: newCommit.sha,
      force: false,
    },
  });

  console.log(`Pushed commit ${newCommit.sha.slice(0, 8)} to https://github.com/${OWNER}/${REPO}/tree/${BRANCH}`);
}

main();
