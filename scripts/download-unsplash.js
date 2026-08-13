#!/usr/bin/env node
/*
Usage:
  node scripts/download-unsplash.js [--dir PATH] keyword1 keyword2 ...
  node scripts/download-unsplash.js [--dir PATH] https://images.unsplash.com/....jpg

Examples:
  node scripts/download-unsplash.js paris architecture
  node scripts/download-unsplash.js --dir public/images/unsplash paris

Notes:
- Requires Node 18+ (builtin fetch).
- Saves files to `public/images/unsplash` by default.
- For keywords, the script uses source.unsplash.com to fetch a random image for that keyword.
*/

const fs = require('fs');
const path = require('path');

async function main() {
  const raw = process.argv.slice(2);
  if (raw.length === 0) {
    console.error('Usage: node scripts/download-unsplash.js [--dir PATH] keywordOrUrl...');
    process.exit(1);
  }

  let outDir = path.join(process.cwd(), 'public', 'images', 'unsplash');
  let args = raw;
  if (raw[0] === '--dir') {
    if (!raw[1]) {
      console.error('Specify a directory after --dir');
      process.exit(1);
    }
    outDir = path.isAbsolute(raw[1]) ? raw[1] : path.join(process.cwd(), raw[1]);
    args = raw.slice(2);
  }

  if (args.length === 0) {
    console.error('No keywords or URLs provided.');
    process.exit(1);
  }

  await fs.promises.mkdir(outDir, { recursive: true });

  let idx = 1;
  for (const a of args) {
    try {
      let url = a.startsWith('http') ? a : `https://source.unsplash.com/1600x900/?${encodeURIComponent(a)}`;
      const tried = [url];
      console.log(`Downloading ${url}`);
      let res = await fetch(url);

      // If Unsplash returns 404 for an images.unsplash.com URL, retry without query params
      if (!res.ok && res.status === 404 && url.includes('images.unsplash.com') && url.includes('?')) {
        const stripped = url.split('?')[0];
        if (stripped !== url) {
          console.log(`Retrying without query params: ${stripped}`);
          tried.push(stripped);
          res = await fetch(stripped);
          url = stripped;
        }
      }

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const ct = res.headers.get('content-type') || '';
      const ext = ct.includes('png') ? 'png' : ct.includes('webp') ? 'webp' : 'jpg';
      const buffer = Buffer.from(await res.arrayBuffer());
      const filename = `${Date.now()}-${idx}.${ext}`;
      const outPath = path.join(outDir, filename);
      await fs.promises.writeFile(outPath, buffer);
      console.log(`Saved → ${outPath}`);
    } catch (err) {
      console.error(`Failed to download '${a}' (tried: ${a}):`, err.message || err);
    }
    idx++;
  }

  console.log('Finished.');
}

main();
