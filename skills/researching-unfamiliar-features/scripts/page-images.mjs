#!/usr/bin/env node
// List the content images on a public web page and save them to a folder.
// Usage: node page-images.mjs PAGE_URL OUTPUT_DIR NAME_PREFIX
// Saves at most 12 images and prints one line for each: file, size, alt text, address.
// Skips SVGs, files under 8 KB (icons, logos), and files over 8 MB.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [pageUrl, outDir, prefix] = process.argv.slice(2);
if (!pageUrl || !outDir || !/^[a-z0-9-]+$/.test(prefix || '')) {
  console.error('Usage: node page-images.mjs PAGE_URL OUTPUT_DIR NAME_PREFIX (prefix: a-z, 0-9, -)');
  process.exit(2);
}
if (!/^https?:\/\//.test(pageUrl)) {
  console.error('PAGE_URL must start with http:// or https://');
  process.exit(2);
}

const MAX_IMAGES = 12;
const MIN_BYTES = 8 * 1024;
const MAX_BYTES = 8 * 1024 * 1024;
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };
const headers = {
  'user-agent': 'Mozilla/5.0 (compatible; page-images)',
  accept: 'text/html,image/png,image/jpeg,image/webp,image/gif;q=0.9,*/*;q=0.5',
};
const get = (url) => fetch(url, { headers, signal: AbortSignal.timeout(15000) });
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
  return m ? decode(m[2] ?? m[3]) : '';
};

let page;
try {
  page = await get(pageUrl);
} catch (e) {
  console.error(`Could not open the page: ${e.message}`);
  process.exit(1);
}
if (!page.ok) {
  console.error(`Could not open the page: HTTP ${page.status}`);
  process.exit(1);
}
const html = await page.text();

const found = new Map();
const add = (src, alt) => {
  if (!src || src.startsWith('data:')) return;
  try {
    const url = new URL(src, page.url);
    if (/^https?:$/.test(url.protocol) && !/\.svg$/i.test(url.pathname) && !found.has(url.href)) {
      found.set(url.href, alt);
    }
  } catch {}
};
for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
  const largest = (attr(tag, 'srcset') || attr(tag, 'data-srcset')).split(/,\s+/).pop().trim().split(/\s+/)[0];
  add(attr(tag, 'data-src') || largest || attr(tag, 'src'), attr(tag, 'alt'));
}

let saved = 0;
for (const [url, alt] of found) {
  if (saved >= MAX_IMAGES) break;
  try {
    const res = await get(url);
    const ext = EXT[(res.headers.get('content-type') || '').split(';')[0].trim()];
    if (!res.ok || !ext || Number(res.headers.get('content-length')) > MAX_BYTES) continue;
    const data = Buffer.from(await res.arrayBuffer());
    if (data.length < MIN_BYTES || data.length > MAX_BYTES) continue;
    mkdirSync(outDir, { recursive: true });
    const file = join(outDir, `${prefix}-${++saved}.${ext}`);
    writeFileSync(file, data);
    console.log(`${file}\t${Math.round(data.length / 1024)} KB\t${alt || '(no alt text)'}\t${url}`);
  } catch {}
}
if (!saved) {
  console.error(`No usable images: the page opened, with ${found.size} image tag(s) in its HTML. Try another page.`);
  process.exit(1);
}
