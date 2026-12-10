import { DEVICE_TYPES, LANGUAGES, PUBLISHED_LANGS } from '../config';
import { devices, devicePath, devicesOfType } from '../lib/devices';
import { absoluteUrl, localePath } from '../lib/i18n';

// One <url> per page and language, each listing all its language versions (hreflang).
export function GET() {
  const paths = [
    '/',
    '/devices/',
    '/about/',
    ...DEVICE_TYPES.filter((t) => devicesOfType(t).length > 0).map((t) => `/${t}/`),
    ...devices.map(devicePath),
  ];
  const urls = paths.flatMap((path) =>
    PUBLISHED_LANGS.map((lang) => {
      const links = PUBLISHED_LANGS.map((alt) => {
        const hl = LANGUAGES.find((l) => l.code === alt)!.hreflang;
        return `<xhtml:link rel="alternate" hreflang="${hl}" href="${absoluteUrl(localePath(alt, path))}"/>`;
      }).join('');
      const xdef = `<xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(localePath('en', path))}"/>`;
      return `<url><loc>${absoluteUrl(localePath(lang, path))}</loc>${links}${xdef}</url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
