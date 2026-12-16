// Notify IndexNow (Bing, Yandex, Naver, Seznam, Yep; Bing's index also feeds ChatGPT/Copilot search)
// about device pages that changed in the latest commit. Runs only on Vercel production builds.
// Never fails the build.
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const KEY = '07916ac8bbba8899a2f146ecb3ae0cb9';
const HOST = 'compatcheck.com';

async function main() {
  if (process.env.VERCEL_ENV !== 'production') return console.log('[indexnow] skipped (not a production build)');
  let diff = '';
  try {
    diff = execSync('git diff HEAD~1 HEAD -- src/data', { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  } catch {
    return console.log('[indexnow] skipped (no git history available)');
  }
  // Every slug-like quoted string on added lines; intersected with real URLs below.
  const candidates = new Set();
  for (const line of diff.split('\n')) {
    if (!line.startsWith('+')) continue;
    for (const m of line.matchAll(/'([a-z0-9]+(?:-[a-z0-9]+)+)'/g)) candidates.add(m[1]);
  }
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  const all = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls = all.filter((u) => {
    const slug = u.replace(/\/$/, '').split('/').pop();
    return candidates.has(slug);
  });
  if (!urls.length) return console.log('[indexnow] no changed device pages');
  const body = { host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) };
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  });
  console.log(`[indexnow] submitted ${body.urlList.length} URLs: HTTP ${res.status}`);
}

main().catch((e) => console.log('[indexnow] error (ignored):', e?.message ?? e));
