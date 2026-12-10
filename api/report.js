// Vercel serverless function: receives a report from the "Add a report" form
// and files it as a GitHub issue in this repository, for review.
//
// Environment variables (Vercel › Settings › Environment Variables):
//   GITHUB_TOKEN  fine-grained token with "Issues: Read and write" on this repo (required)
//   GITHUB_REPO   "owner/name" (optional, defaults to rdvneknc/compatcheck)

const REPO = process.env.GITHUB_REPO || 'rdvneknc/compatcheck';
const TYPES = ['printers', 'scanners', 'webcams', 'audio', 'capture-cards', 'controllers'];
const STATUSES = ['works', 'workaround', 'partial', 'broken'];
const LANGS = ['en', 'de', 'fr', 'es', 'it', 'ja', 'nl', 'pt', 'tr'];
const ALLOWED_ORIGINS = [/^https:\/\/(www\.)?compatcheck\.com$/, /^https:\/\/[a-z0-9-]+\.vercel\.app$/, /^http:\/\/localhost(:\d+)?$/];

const json = (status, data) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

/** Plain text, one line or many, without markdown tricks or @mentions. */
function clean(value, max, multiline = false) {
  let s = String(value ?? '').trim().slice(0, max);
  s = s.replace(/\r\n?/g, '\n');
  if (!multiline) s = s.replace(/\s+/g, ' ');
  s = s.replace(/@/g, '@​'); // never ping GitHub users
  s = s.replace(/[<>]/g, (c) => (c === '<' ? '&lt;' : '&gt;'));
  return s;
}

export async function POST(request) {
  const origin = request.headers.get('origin') || '';
  if (origin && !ALLOWED_ORIGINS.some((re) => re.test(origin))) return json(403, { ok: false, error: 'origin' });

  let form;
  try {
    form = await request.formData();
  } catch {
    return json(400, { ok: false, error: 'form' });
  }

  // Bot trap: a hidden field humans never fill in.
  if (form.get('website')) return json(200, { ok: true });

  const brand = clean(form.get('brand'), 60);
  const model = clean(form.get('model'), 80);
  const system = clean(form.get('system'), 80);
  const type = String(form.get('type') || '');
  const status = String(form.get('status') || '');
  const lang = String(form.get('lang') || 'en');
  const steps = clean(form.get('steps'), 3000, true);
  let link = String(form.get('link') || '').trim().slice(0, 300);

  if (!brand || !model || !system || !TYPES.includes(type) || !STATUSES.includes(status)) {
    return json(400, { ok: false, error: 'fields' });
  }
  if (link && !/^https?:\/\/[^\s<>"]+$/i.test(link)) link = '';

  const token = process.env.GITHUB_TOKEN;
  if (!token) return json(500, { ok: false, error: 'not-configured' });

  const title = `[Report] ${brand} ${model} — ${system}`.slice(0, 200);
  const body = [
    '**New device report** (from the website form, not yet verified)',
    '',
    '| Field | Value |',
    '|---|---|',
    `| Brand | ${brand} |`,
    `| Model | ${model} |`,
    `| Type | ${type} |`,
    `| System | ${system} |`,
    `| Status | ${status} |`,
    `| Language | ${LANGS.includes(lang) ? lang : 'en'} |`,
    `| Source | ${link || '—'} |`,
    '',
    '### What they did',
    '',
    steps ? steps.split('\n').map((l) => `> ${l}`).join('\n') : '_Nothing written (it just worked)._',
  ].join('\n');

  const res = await fetch(`https://api.github.com/repos/${REPO}/issues`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'compatcheck-report-form',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title, body }),
  });

  if (!res.ok) {
    console.error('GitHub issue failed', res.status, await res.text().catch(() => ''));
    return json(502, { ok: false, error: 'github' });
  }
  return json(200, { ok: true });
}

export function GET() {
  return json(405, { ok: false, error: 'method' });
}
