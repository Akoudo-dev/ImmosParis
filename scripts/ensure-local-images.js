#!/usr/bin/env node
// Ensure-local-images: extract photo IDs from project files and download missing ones
// Usage: node scripts/ensure-local-images.js

const fs = require('fs');
const path = require('path');

const filesToScan = [
  path.join('src', 'lib', 'properties.ts'),
  path.join('src', 'app', 'page.tsx'),
  path.join('src', 'app', 'a-propos', 'page.tsx'),
];

const outDir = path.join(process.cwd(), 'public', 'images', 'unsplash');
fs.mkdirSync(outDir, { recursive: true });

function extractIds(content) {
  const re = /photo-[0-9a-zA-Z-]+/g;
  const m = content.match(re) || [];
  return m;
}

async function downloadForId(id) {
  const url = `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;
  const localBase = path.join(outDir, id);

  // If any file starting with id exists, consider it present
  const existing = fs.readdirSync(outDir).find((f) => f.startsWith(id + '.'));
  if (existing) {
    console.log(`Exists: ${existing}`);
    return;
  }

  console.log(`Downloading ${url}`);
  try {
    let res = await fetch(url);
    if (!res.ok && res.status === 404) {
      const stripped = url.split('?')[0];
      console.log(`Retrying without query params: ${stripped}`);
      res = await fetch(stripped);
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const ct = res.headers.get('content-type') || '';
    const ext = ct.includes('png') ? 'png' : ct.includes('webp') ? 'webp' : 'jpg';
    const buffer = Buffer.from(await res.arrayBuffer());
    const outPath = `${localBase}.${ext}`;
    fs.writeFileSync(outPath, buffer);
    console.log(`Saved → ${outPath}`);
  } catch (err) {
    console.error(`Failed to download ${id}:`, err.message || err);
  }
}

(async function main(){
  const ids = [];
  for (const f of filesToScan) {
    try {
      const p = path.join(process.cwd(), f);
      const content = fs.readFileSync(p, 'utf8');
      extractIds(content).forEach((id) => ids.push(id));
    } catch (err) {
      // ignore missing files
    }
  }
  const uniq = [...new Set(ids)];
  console.log(`Found ${uniq.length} unique image ids.`);
  for (const id of uniq) {
    // eslint-disable-next-line no-await-in-loop
    await downloadForId(id);
  }
  console.log('Done.');
})();
