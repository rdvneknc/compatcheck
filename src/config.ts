// Site-wide configuration for CompatCheck.

export const SITE_URL = 'https://compatcheck.com';
export const SITE_NAME = 'CompatCheck';

// Languages. English lives at the site root, every other language under /<code>/.
// Set `published: false` to keep a language out of the build, the menus and the sitemap.
export const LANGUAGES = [
  { code: 'en', name: 'English', hreflang: 'en', published: true },
  { code: 'de', name: 'Deutsch', hreflang: 'de', published: true },
  { code: 'fr', name: 'Français', hreflang: 'fr', published: true },
  { code: 'es', name: 'Español', hreflang: 'es', published: true },
  { code: 'it', name: 'Italiano', hreflang: 'it', published: true },
  { code: 'ja', name: '日本語', hreflang: 'ja', published: true },
  { code: 'nl', name: 'Nederlands', hreflang: 'nl', published: true },
  { code: 'pt', name: 'Português', hreflang: 'pt', published: true },
  { code: 'tr', name: 'Türkçe', hreflang: 'tr', published: true },
] as const;

export type Lang = (typeof LANGUAGES)[number]['code'];
export const DEFAULT_LANG: Lang = 'en';
export const PUBLISHED_LANGS = LANGUAGES.filter((l) => l.published).map((l) => l.code) as Lang[];

// Device categories. The slug is used in URLs in every language.
export const DEVICE_TYPES = ['printers', 'scanners', 'webcams', 'audio', 'capture-cards', 'controllers'] as const;
export type DeviceType = (typeof DEVICE_TYPES)[number];

// Operating systems we track. Order = display order.
export const SYSTEMS = [
  { id: 'windows-11', name: 'Windows 11' },
  { id: 'macos', name: 'macOS' },
  { id: 'linux', name: 'Linux' },
] as const;
export type SystemId = (typeof SYSTEMS)[number]['id'];

// Status of a device on one system, best to worst.
export const STATUSES = ['works', 'workaround', 'partial', 'broken'] as const;
export type Status = (typeof STATUSES)[number];

// Where the "Add a report" form sends its data. Set PUBLIC_REPORT_ENDPOINT in the
// hosting dashboard (for example a Formspree or Tally form URL). Without it, the
// form falls back to an email to REPORT_EMAIL.
export const REPORT_ENDPOINT = import.meta.env.PUBLIC_REPORT_ENDPOINT ?? '';
export const REPORT_EMAIL = 'reports@compatcheck.com';
