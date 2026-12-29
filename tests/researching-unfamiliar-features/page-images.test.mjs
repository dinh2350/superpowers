// Offline test for skills/researching-unfamiliar-features/scripts/page-images.mjs
// Usage: node tests/researching-unfamiliar-features/page-images.test.mjs
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = join(dirname(fileURLToPath(import.meta.url)), '../../skills/researching-unfamiliar-features/scripts/page-images.mjs');
const big = Buffer.alloc(20 * 1024, 1);
const pages = {
  '/page': ['text/html', `<img src="/shot.png?a=1&amp;b=2" alt="Billing &quot;page&quot;">
    <img src="/icon.png" alt="icon"><img src="/logo.svg"><img src="data:image/png;base64,AAAA">
    <img src="/fake.png" alt="not an image"><img src='/small.webp' srcset="/s.webp 1x, /large.webp 2x" alt='Plans'>`],
  '/empty': ['text/html', '<p>No images</p>'],
  '/shot.png': ['image/png', big],
  '/icon.png': ['image/png', Buffer.alloc(100)],
  '/fake.png': ['text/html', big],
  '/large.webp': ['image/webp', big],
};
const server = createServer((req, res) => {
  const hit = pages[req.url.split('?')[0]];
  res.writeHead(hit ? 200 : 403, { 'content-type': hit ? hit[0] : 'text/plain' });
  res.end(hit ? hit[1] : 'no');
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const tmp = mkdtempSync(join(tmpdir(), 'page-images-'));
const run = (...args) => new Promise((r) => execFile(process.execPath, [script, ...args], (e, out, err) => r({ code: e ? e.code : 0, out, err })));

try {
  const dir = join(tmp, 'ok');
  let r = await run(`${base}/page`, dir, 'acme');
  assert.equal(r.code, 0, r.err);
  assert.deepEqual(readdirSync(dir).sort(), ['acme-1.png', 'acme-2.webp']);
  assert.match(r.out, /Billing "page"/);
  assert.match(r.out, /large\.webp/);

  r = await run(`${base}/empty`, join(tmp, 'none'), 'acme');
  assert.equal(r.code, 1);
  assert.match(r.err, /No usable images/);
  assert.equal(existsSync(join(tmp, 'none')), false, 'no folder is left behind');

  r = await run(`${base}/missing`, tmp, 'acme');
  assert.equal(r.code, 1);
  assert.match(r.err, /HTTP 403/);

  assert.equal((await run(`${base}/page`, tmp, '../escape')).code, 2);
  assert.equal((await run('file:///etc/hosts', tmp, 'acme')).code, 2);
  console.log('PASS: page-images');
} finally {
  server.close();
  rmSync(tmp, { recursive: true, force: true });
}
