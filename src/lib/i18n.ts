import { DEFAULT_LANG, LANGUAGES, PUBLISHED_LANGS, SITE_URL, type Lang } from '../config';
import { ui, type UIKey } from '../i18n/ui';
import type { Localized } from '../data/devices';

/** Translate an interface string, filling {placeholders}. Falls back to English. */
export function t(lang: Lang, key: UIKey, vars: Record<string, string | number> = {}): string {
  const dict = ui[lang] as Record<UIKey, string>;
  let s = dict?.[key] ?? ui.en[key];
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

/** Pick a localized value, falling back to English. */
export function pick<T>(value: Localized<T> | undefined, lang: Lang): T | undefined {
  if (!value) return undefined;
  return value[lang] ?? value.en;
}

/** True when a localized value has a real (not fallback) translation for this language. */
export function hasTranslation<T>(value: Localized<T> | undefined, lang: Lang): boolean {
  return !!value && value[lang] !== undefined;
}

/** Site path for a language. `path` starts with "/". English has no prefix. */
export function localePath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === DEFAULT_LANG) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

/** hreflang alternates for a page that exists in every published language. */
export function alternates(path: string) {
  const list = PUBLISHED_LANGS.map((code) => ({
    hreflang: LANGUAGES.find((l) => l.code === code)!.hreflang,
    href: absoluteUrl(localePath(code, path)),
  }));
  list.push({ hreflang: 'x-default', href: absoluteUrl(localePath(DEFAULT_LANG, path)) });
  return list;
}

export function langName(code: Lang): string {
  return LANGUAGES.find((l) => l.code === code)!.name;
}

const dateLocales: Record<Lang, string> = {
  en: 'en-GB', de: 'de-DE', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', ja: 'ja-JP', nl: 'nl-NL', pt: 'pt-BR', tr: 'tr-TR',
};

/** "2025-09" -> "September 2025" in the page language. */
export function formatMonth(ym: string, lang: Lang): string {
  const [y, m] = ym.split('-').map(Number);
  return new Intl.DateTimeFormat(dateLocales[lang], { year: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, 1)),
  );
}

/** Device-type name for use inside a sentence (lowercase except where nouns stay capitalised). */
export function typeInSentence(lang: Lang, name: string): string {
  return lang === 'de' || lang === 'ja' ? name : name.toLocaleLowerCase(lang);
}
